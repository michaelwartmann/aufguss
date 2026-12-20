// Run with Node 22+ from the repository root. Actual GLB skinning and
// camera projection. The Node bitmap substitute does not test GPU output.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import * as T from "../vendor/three/three.module.min.js";
import {GLTFLoader} from "../vendor/three/GLTFLoader.js";
import {bindAufguss} from "../fig3d/motion.mjs";
import {HEIGHT,BIND_H,sampleMotion} from "../master3d.mjs";
import {subtitleAt} from "../show-cues.mjs";
import {compile,at} from "../choreography.mjs";
import {cameraAt,cameraPlan} from "../room3d.mjs";
const req=createRequire(import.meta.url),C=req("../cabin.js"),F=req("../towelflow.js");
const read=x=>readFileSync(new URL("../"+x,import.meta.url)),text=x=>read(x).toString();
const json=x=>JSON.parse(text(x)),catalog=F.catalog(json("assets/data/towelflow-v1.json"));
const bytes=read("fig3d/room-motion-v1.bin");
const lib={meta:json("fig3d/room-motion-v1.json"),data:new Int16Array(bytes.buffer,bytes.byteOffset,bytes.byteLength/2),
 fore:json("fig3d/propeller-fore.json"),back:json("fig3d/propeller-back.json")};
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1024,height:1024,close(){}});
function glb(id){
 const b=read("fig3d/"+id+".glb"),size=b.readUInt32LE(12);
 assert.equal(b.toString("ascii",0,4),"glTF");assert.equal(b.readUInt32LE(8),b.length);
 const j=JSON.parse(b.toString("utf8",20,20+size)),skin=j.skins[0],a=j.accessors[skin.inverseBindMatrices];
 assert.equal(a.count,20);assert.equal(a.type,"MAT4");assert.equal(a.componentType,5126);
 const start=28+size+(j.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0);
 const triangles=j.meshes.flatMap(m=>m.primitives).reduce((n,p)=>n+j.accessors[p.indices].count/3,0);
 return {j,skin,triangles,bind:b.subarray(start,start+1280),b};
}
const ref=glb("alyona"),html=text("figur3d.html"),ui=text("room3d-ui.mjs"),fig=text("figur3d.js");
const roster=JSON.parse(fig.match(/const ALL = (\[.*?\]);/)[1]);
assert.deepEqual(roster,["henrik","thiago","kojo","alyona","zawadi","keledi"]);
assert.equal(Object.keys(HEIGHT).length,6);
for(const id of roster){
 assert(html.includes('data-fig="'+id+'"')&&ui.includes('["'+id+'",'));
 assert(fig.includes(id+": "+HEIGHT[id]));
}
req("../pose-engine.js");
for(const [id,label,height] of [["kojo","Kojo Mensah [KOH-joh MEN-sah]",1.81],["zawadi","Zawadi Juma [zah-WAH-dee JOO-mah]",1.72]]){
 assert.equal(HEIGHT[id],height);assert(html.includes(label)&&ui.includes(label));
 assert(!globalThis.PoseEngine.KITS[id]&&!text("lab.html").includes('value="'+id+'"'));
 assert(!text("app.js").match(/const HUMAN_FIGS = .*;/)[0].includes(id));
 const g=glb(id);assert(g.triangles>=27000&&g.triangles<=33000);
 assert.deepEqual(g.j.nodes.slice(0,20),ref.j.nodes.slice(0,20));
 assert.deepEqual(g.skin.joints,ref.skin.joints);assert.equal(g.skin.skeleton,ref.skin.skeleton);
 assert(g.bind.equals(ref.bind));assert(g.j.images.every(i=>i.bufferView!==undefined&&!i.uri));
 const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(g.b).buffer,"");
 const drive=bindAufguss(scene),skins=[];scene.traverse(o=>{if(o.isSkinnedMesh)skins.push(o);});
 assert(skins.length);const v=new T.Vector3();
 for(const frame of [...lib.fore.frames,...lib.back.frames]){
  drive(frame);for(const s of skins){
   s.skeleton.update();assert.equal(s.skeleton.bones.length,20);
   assert(s.skeleton.boneMatrices.every(Number.isFinite));
   for(let i=0;i<s.geometry.index.count;i+=113){
    s.getVertexPosition(s.geometry.index.getX(i),v);assert(Number.isFinite(v.lengthSq()));
   }
  }
 }
 console.log(id,g.triangles,"triangles,",g.b.length,"bytes, identical 20 joints and bind bytes, both Helicopters passed");
}
const plan={rounds:2,total:25/60+6+1+.25,phases:[{type:"intro",dur:25/60},...["towel","both"].map(tool=>({type:"round",dur:3,tool,scentId:"mint",steps:[{kind:"pour",ml:125},{kind:"tech",chosen:"propeller"},{kind:"tech",chosen:"delphin"}]})),{type:"abFinal",dur:1,steps:[{kind:"tech",chosen:"delphin"}]},{type:"closing",dur:.25}]};
const V=new T.Vector3(),cam=new T.PerspectiveCamera(54,1,.045,100);
let points=0,peak=0,shots=0,maxAngle=0;
let directGuests=0;
function aim(f,aspect){
 cam.aspect=aspect;cam.updateProjectionMatrix();cam.position.copy(f.eye);cam.lookAt(f.focus);cam.updateMatrixWorld(true);
}
function measure(s,scl,paths){
 const st=s.stance,world=new T.Matrix4().makeRotationY(st.yaw*Math.PI/180);
 world.scale(new T.Vector3(scl,scl,scl)).setPosition(st.x,0,st.y);
 const proj=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).multiply(world);
 for(const xyz of paths)for(let k=0;k<xyz.length;k+=3){
  V.fromArray(xyz,k).applyMatrix4(proj);points++;
  peak=Math.max(peak,Math.abs(V.x),Math.abs(V.y));
  assert(peak<.90&&Math.abs(V.z)<1,s.techniqueId+" outside safe frame");
 }
}
const replay=lib.meta.entries.map(e=>({e,paths:Array.from({length:e.frames},(_,i)=>
 sampleMotion(lib,e.id,e.variant,e.period*i/e.frames).cloth.map(c=>c.xyz)).flat()}));
const aspects=[.72,.85,1.08,1.65];
for(const name of ["aufguss","finnish","event","panorama"]){
 const p=C.preset(name),b=C.bounds(p.pts),seats=C.seats(p);
 const rec=compile(C,p,plan,catalog,{allowSide:true,allowClipped:true});
 for(const id of ["henrik","kojo","zawadi"]){
  assert.match(subtitleAt(at(rec,10),id,"de",plan,[]),/jederzeit/);
  assert.match(subtitleAt(at(rec,10),id,"en",plan,[]),/leave at any time/);
 }
 for(const aspect of aspects)for(const h of Object.values(HEIGHT)){
  const scale=h/BIND_H,program=cameraPlan(rec,p,b,aspect,seats,lib,scale);
  const wide=program.frames.wide;
  for(const [i,m] of program.moves.entries()){
   assert(m.start<m.end);if(i)assert(m.start>=program.moves[i-1].end);
   if(m.to==="wide"&&program.moves[i+1])assert(program.moves[i+1].start-m.end<=1.001);
  }
  for(const s of rec.segments.filter(s=>s.active||s.fanWave)){
   const f=cameraAt(program,s.start);shots++;
   assert.equal(cameraAt(program,s.end-.0001),f);
   assert(f.eye.distanceTo(f.focus)<wide.eye.distanceTo(wide.focus));
   aim(f,aspect);
   maxAngle=Math.max(maxAngle,Math.abs((Math.atan2(f.eye.x-s.stance.x,f.eye.z-s.stance.y)*180/Math.PI-s.stance.yaw+540)%360-180));
   if(name==="aufguss"&&aspect>=.85&&s.action==="direct"){
    const visible=seats.filter(a=>{V.set(a.x,a.head,a.y).project(cam);return Math.abs(V.x)<.98&&Math.abs(V.y)<.98&&Math.abs(V.z)<1;});
    if(visible.length>=2)directGuests++;
   }
   if(s.active)measure(s,scale,replay.find(({e})=>e.id===s.techniqueId&&e.variant===(s.variant||"default")).paths);
  }
  if(name==="aufguss")for(const {e,paths} of replay){
   const s={...rec.segments.find(s=>s.active),techniqueId:e.id,variant:e.variant,start:0,end:e.period};
   const one=cameraPlan({segments:[s]},p,b,aspect,seats,lib,scale);
   aim(cameraAt(one,0),aspect);measure(s,scale,paths);
  }
 }
}
console.log(shots,"wave frames,",points,"projected cloth vertices,",replay.length,"clips, max NDC",peak.toFixed(4),"maximum camera angle from front",maxAngle.toFixed(2),"direct shots with guests",directGuests);
// The spread faces the only occupied wall. A front view puts that row behind the lens.
assert(maxAngle<=60);assert(directGuests>0);
console.log("PASS R3.6 · six masters, DE/EN exits, 2D isolation, medium framing at four aspects across four rooms.");
