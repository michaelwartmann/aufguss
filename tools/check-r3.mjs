/* Run from integrated repo: node tools/check-r3.mjs. No network, no browser. */
import assert from "node:assert/strict";
import { readFileSync as read, statSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { compile, navigation, at } from "../choreography.mjs";
import { createRun } from "../rehearsal-sim.mjs";
import { videoId } from "../music-rehearsal.mjs";
import { sampleMotion, authoredPose } from "../master3d.mjs";
import { localPose } from "../fig3d/motion.mjs";
import { RoomView } from "../room3d.mjs";
import * as T from "../vendor/three/three.module.min.js";
const R=fileURLToPath(new URL("../",import.meta.url)),req=createRequire(import.meta.url),C=req("../cabin.js"),F=req("../towelflow.js"),P=req("../physics2.js"),cat=F.catalog(req("../assets/data/towelflow-v1.json"));
const json=p=>JSON.parse(read(resolve(R,p))),buf=read(resolve(R,"fig3d/room-motion-v1.bin")),meta=json("fig3d/room-motion-v1.json");
const lib={meta,data:new Int16Array(buf.buffer,buf.byteOffset,buf.byteLength/2),fore:json("fig3d/propeller-fore.json"),back:json("fig3d/propeller-back.json")};
const plan={rounds:2,total:7,phases:[{type:"intro",dur:0.5},...Array.from({length:2},()=>({type:"round",dur:3,steps:[{kind:"pour",ml:125},{kind:"tech",chosen:"propeller"},{kind:"tech",chosen:"delphin"},{kind:"tech",chosen:"plate"}]})),{type:"airing",dur:.5}]};
const checkPose=f=>{for(let v of Object.values(localPose(f))){assert(v.position.every(Number.isFinite));assert(v.quaternion.every(Number.isFinite));assert(Math.abs(Math.hypot(...v.quaternion)-1)<1e-4);}};
let checks=0;
for(let e of meta.entries){
 const p=cat.get(e.id,e.variant);assert(p);assert.equal(p.period,e.period);assert.equal(p.frames.length,e.frames);assert.equal(e.stride,7+e.dims.reduce((n,[x,y])=>n+x*y*3,0));assert(e.offset+e.frames*e.stride<=lib.data.length);
 for(let i=0;i<e.frames;i++){let s=sampleMotion(lib,e.id,e.variant,(i+.37)*e.period/e.frames);checkPose(s.frame);assert(s.cloth.every(c=>c.xyz.every(Number.isFinite)&&c.xyz.length===c.cols*c.rows*3));checks++;}
}
assert.equal(meta.entries.length,cat.profiles.filter(p=>p.id!=="family-flight").length);assert.equal(meta.sourceRevision,cat.sourceRevision);assert.equal(meta.entries.at(-1).offset+meta.entries.at(-1).frames*meta.entries.at(-1).stride,lib.data.length);
for(let a of ["walk","pour","rest"])for(let i=0;i<24;i++)checkPose(authoredPose(a,i/7));
console.log("Motion:",meta.entries.length,"source profiles,",checks,"interpolated skin / cloth frames");
function glb(f){let b=read(resolve(R,"fig3d",f+".glb"));assert.equal(b.toString("ascii",0,4),"glTF");assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);let j=JSON.parse(b.toString("utf8",20,20+b.readUInt32LE(12)));return{j,bytes:b.length};}
const canonical=glb("alyona").j;
for(let id of ["henrik","thiago"]){let {j,bytes}=glb(id);assert.equal(j.skins[0].joints.length,20);for(let n of j.skins[0].joints){assert.equal(j.nodes[n].name,canonical.nodes[n].name);assert.deepEqual(j.nodes[n].translation,canonical.nodes[n].translation);}let tri=j.meshes[0].primitives.reduce((n,p)=>n+j.accessors[p.indices].count/3,0);assert(tri<55000);assert(bytes<=1600000);console.log(id,tri,"triangles",bytes,"bytes");}
const bytes=["henrik.glb","thiago.glb","room-motion-v1.bin","room-motion-v1.json"].reduce((n,a)=>n+statSync(resolve(R,"fig3d",a)).size,0);assert(bytes<6e6);console.log("Combined R3 motion data and R3.1 masters:",bytes,"bytes");
for(let name of ["finnish","event","panorama"]){
 let cabin=C.preset(name),nav=navigation(C,cabin);
 for(let direction of ["cw","ccw"])for(let start of ["left","right"]){
  const c=compile(C,cabin,plan,cat,{direction,start,allowSide:true,allowClipped:true});assert.equal(c.duration,420);assert(c.segments.length);let last=null;for(let s of c.segments){if(last){assert(Math.abs(last.end-s.start)<1e-6);let end=at(c,last.end-1e-7).stance;if(end&&s.stance)assert(Math.hypot(end.x-s.stance.x,end.y-s.stance.y)<.04,"discontinuous positions");}
   if(s.path){for(let i=1;i<s.path.length;i++)assert(nav.line(s.path[i-1],s.path[i]));}if(s.active)assert(cat.get(s.techniqueId,s.variant));last=s;}
  for(let r of c.rounds){assert(r.served.length<=r.occupied);assert.equal(r.order,direction);}
 }
 const standard=compile(C,cabin,plan,cat),nordic=compile(C,cabin,plan,cat,{style:"nordic"});assert(!nordic.segments.some(s=>s.active));assert.equal(nordic.segments.filter(s=>s.pourMl).length,4);assert(!standard.segments.some(s=>s.active&&s.fit?.status!=="model-fits"));if(name==="finnish")assert(standard.issues.some(x=>["behind-stove-blocked","blocked-clearance","group-unreachable"].includes(x.code)));
 // Headless scene building: real three.js geometry & instancing, no WebGL claim.
 let view=Object.create(RoomView.prototype);Object.assign(view,{C,scene:new T.Scene(),camera:new T.PerspectiveCamera(),controls:{enabled:true,target:new T.Vector3(),update(){}},view:"orbit",wantMaster:false,wantCrowd:true,draw(){}});view.setPlan(cabin,{camera:"orbit"});view.crowd.update(4,C.seats(cabin).map(s=>({...s,baseline:100,current:{flux:{total:330}}})),true);
 let tri=0,draw=0;view.room.traverse(o=>{if(o.isMesh){draw++;tri+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);}});assert(view.crowd.mesh.count>0);assert(view.crowd.mesh.count<=view.crowd.mesh.instanceMatrix.count);assert(tri<140000);assert(draw<200);console.log(name,"headless geometry:",Math.round(tri),"triangles,",draw,"mesh submissions; seats",view.seats.length);view.clear();
}
const f=C.preset("finnish"),blocked=compile(C,f,plan,cat,{allowSide:true,allowClipped:false}),clipped=compile(C,f,plan,cat,{allowSide:true,allowClipped:true});assert(clipped.segments.some(x=>x.active));assert(!blocked.segments.some(x=>x.active&&x.fit?.status!=="model-fits"));const rpt=compile(C,f,plan,cat,{allowSide:true,allowClipped:true,repeatPass:true});assert(rpt.segments.filter(s=>s.action==="spread").length>clipped.segments.filter(s=>s.action==="spread").length);
const missing=structuredClone(plan);missing.phases[1].steps[1].chosen="not-a-technique";let miss=compile(C,f,missing,cat,{allowSide:true,allowClipped:true});assert(miss.issues.some(i=>i.code==="unavailable"));assert(!miss.segments.some(s=>s.techniqueId==="not-a-technique"&&s.active));
let short=structuredClone(plan);short.phases[1].dur=.04;assert(compile(C,f,short,cat,{allowSide:true,allowClipped:true}).issues.some(q=>q.code==="phase-too-short"));
let testRecord={duration:9,segments:[{start:0,end:3,duration:3,action:"pour",pourMl:125},{start:3,end:7,duration:4,action:"spread",active:true,techniqueId:"propeller",variant:"fore",stance:{x:1.75,y:1.15,yaw:0}},{start:7,end:9,duration:2,action:"air",door:true}]};const run=createRun(C,P,cat,f,testRecord,{maxCells:900});while(run.room.t<9-1e-7)run.advanceTo(9,8);const snap=run.snapshot(),r=snap.report;assert(Math.abs(r.budget.massError)<1e-7);assert(Math.abs(r.budget.pourError)<1e-7);assert(r.budget.poured===.125);assert.equal(run.room.events.filter(e=>e.kind==="pour").length,1);assert.equal(run.room.events.filter(e=>e.kind==="door").length,1);assert(snap.field.every(Number.isFinite));assert.equal(run.layout().xyz.length,r.grid.cells*3);
let off=structuredClone(testRecord);off.segments[1].active=false;const no=createRun(C,P,cat,f,off,{maxCells:900});while(no.room.t<9-1e-7)no.advanceTo(9,12);assert(snap.field.some((x,i)=>Math.abs(x-no.snapshot().field[i])>1e-5));console.log("Solver: real wave vs convection differ; mass residual",r.budget.massError,"kg");
for(let s of ["https://youtu.be/dQw4w9WgXcQ","https://www.youtube.com/watch?v=dQw4w9WgXcQ"])assert.equal(videoId(s),"dQw4w9WgXcQ");
for(let s of ["https://youtube.com.evil.invalid/watch?v=dQw4w9WgXcQ","javascript:alert(1)","https://www.youtube.com/watch?v=bad","http://youtu.be/dQw4w9WgXcQ"])assert.equal(videoId(s),null);
console.log("R3 checks passed (geometry, data, route, solver events, links). Browser/WebGL performance and physical validation not tested.");
