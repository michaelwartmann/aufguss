/* Run from integrated repo: node tools/check-r32.mjs.
   Tests real Three.js GLB skin/prop transforms, not WebGL rendering; Node image decode stub. */
import assert from "node:assert/strict";
import { readFileSync as read, statSync } from "node:fs";
import { createRequire } from "node:module";
import * as T from "../vendor/three/three.module.min.js";
import { GLTFLoader } from "../vendor/three/GLTFLoader.js";
import { bindAufguss, localPose } from "../fig3d/motion.mjs";
import { Master, HEIGHT, BIND_H, authoredPose } from "../master3d.mjs";
import { RoomView } from "../room3d.mjs";
import { compile, navigation, at, planStation } from "../choreography.mjs";
import { ritualState, handTargets, stationGap, world, POUR_STEPS } from "../ritual.mjs";
import { createRun } from "../rehearsal-sim.mjs";
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:850,height:930,close(){}});
const req=createRequire(import.meta.url),C=req("../cabin.js"),F=req("../towelflow.js"),P=req("../physics2.js"),cat=F.catalog(req("../assets/data/towelflow-v1.json"));
globalThis.AufgussCabin=C;globalThis.AufgussTowelFlow=F;
const {scenario}=await import("../room3d-ui.mjs");
const file=x=>new URL("../"+x,import.meta.url),json=x=>JSON.parse(read(file(x))),buf=read(file("fig3d/room-motion-v1.bin"));
const lib={meta:json("fig3d/room-motion-v1.json"),data:new Int16Array(buf.buffer,buf.byteOffset,buf.byteLength/2),fore:json("fig3d/propeller-fore.json"),back:json("fig3d/propeller-back.json")};
const phases=tools=>tools.map((tool,i)=>({type:"round",dur:3,tool,scentId:i===1?"mint":"lemon",steps:[{kind:"pour",ml:125+i*10},{kind:"tech",chosen:"propeller"},{kind:"tech",chosen:"delphin"}]}));
const plan=tools=>({rounds:tools.length,total:tools.length*3,phases:phases(tools)});
const opt={allowSide:true,allowClipped:true};
const near=(a,b,tol=1e-5)=>Math.hypot(...a.map((v,i)=>v-b[i]))<tol;
let nPose=0;
for(const name of ["aufguss","finnish","event","panorama"]){
 const p=C.preset(name),rec=compile(C,p,plan(["towel","fan","both"]),cat,opt),st=rec.station;
 assert(st, name+" needs a prop station");assert.deepEqual(st,planStation(C,p));assert(rec.duration===540);
 for(let i=0;i<=10;i++)for(let j=0;j<=20;j++){const b=st.bench,w=world(st.stance,[b.x+b.width*(i/10-.5),0,b.z+b.depth*(j/20-.5)]);assert(C.clearance(p,[w[0],w[2]])>=.099);for(let o of p.r2.openings.filter(o=>o.kind==="door")){let w0=C.wall(p.pts,o.wall),[t,d]=C.projected(w0,[w[0],w[2]]);assert(!(Math.abs(t-o.t*w0.L)<o.width/2+.35&&d>=0&&d<.85));}}
 const nav=navigation(C,p,{station:st});
 for(let s of rec.segments){if(s.path){for(let i=1;i<s.path.length;i++)assert(nav.line(s.path[i-1],s.path[i]));}if(s.stance)assert(stationGap(st,[s.stance.x,s.stance.y])>=nav.radius-1e-8);
  if(s.held==="fan")assert(!s.active&&!s.techniqueId,"fan must not be a towel force");
  for(let f of [0,.16,.35,.5,.60,.62,.67,.72,.74,.85,.98]){
   const a=at(rec,s.start+s.duration*f),h=handTargets(a,st);if(!h)continue;
   const pose=authoredPose(a.action,a.local,h.hands,true);
   for(let v of Object.values(localPose(pose))){assert(v.position.every(Number.isFinite));assert(v.quaternion.every(Number.isFinite));assert(Math.abs(Math.hypot(...v.quaternion)-1)<1e-5);}
   for(let [side,target] of Object.entries(h.hands))assert(near(pose.arms[side].hd,target,.018),`${name}, ${a.action}, ${side}: unreachable grip`);
   nPose++;
  }
 }
 for(let r=1;r<=3;r++){
  const seg=rec.segments.filter(s=>s.round===r),water=seg.filter(s=>s.pourMl),expected=125+(r-1)*10;
  if(rec.issues.some(i=>i.code==="phase-too-short"&&i.round===r)){assert.equal(water.length,0);continue;}
  assert.deepEqual(seg.filter(s=>POUR_STEPS.some(q=>q[0]===s.action)).map(s=>s.action),POUR_STEPS.map(q=>q[0]));
  assert.equal(water.length,2);assert.equal(water[0].action,"pour-first");assert.equal(water[1].action,"pour-second");assert(Math.abs(water.reduce((v,s)=>v+s.pourMl,0)-expected)<1e-9);
  assert(seg.some(s=>s.action==="ice-smash"&&!s.pourMl));
  assert(seg.some(s=>s.action=== (r===2?"fan-stow":"towel-stow")));
  if(r===3)assert(seg.some(s=>s.action==="fan-stow")&&seg.some(s=>s.action==="towel-stow"));
 }
 console.log(name+": station, door/bench clearance, body paths, ritual order, volume and tool choices");
}
const p=C.preset("aufguss"),rec=compile(C,p,plan(["towel","fan","both"]),cat,opt);
for(let r of rec.rounds)assert(rec.segments.some(s=>s.round===r.round&&s.action==="ice-smash"));
const nordic=compile(C,p,plan(["both","fan"]),cat,{...opt,style:"nordic"});assert.equal(nordic.segments.filter(s=>s.pourMl).length,4);assert(!nordic.segments.some(s=>s.active||s.held||s.fanWave));
const strict=compile(C,C.preset("finnish"),plan(["towel","fan"]),cat,{allowSide:true});assert(!strict.segments.some(s=>s.active&&s.fit.status!=="model-fits"));assert(!strict.segments.some(s=>s.fanWave&&s.fit.status!=="model-fits"));
const short=plan(["both","towel"]);short.phases[0].dur=.05;let sr=compile(C,p,short,cat,opt);assert(sr.issues.some(i=>i.code==="phase-too-short"&&i.round===1));assert(!sr.segments.some(s=>s.round===1&&(s.pourMl||s.held)));
let tight=C.preset("finnish");tight.pts=[[0,0,0],[1.55,0,0],[1.55,2.4,1],[0,2.4,0]];tight.oven=[.55,.55];tight.r2.openings=[];tight.r2.master=null;tight=C.seal(tight);
const tr=compile(C,tight,plan(["towel","fan"]),cat,opt);assert(!tr.station);assert(tr.issues.some(i=>i.code==="no-prop-station"));assert(!tr.segments.some(s=>s.pourMl||s.active||s.held));
console.log("Authored rig:",nPose,"sampled poses, finite normalized quaternions; Nordic, short, strict and no-station cases passed.");
// Exactly the same timeline drives both the scene and solver.
const lab=scenario(p,cat,"propeller","fore",125,true,true,false,false,"both");
assert.equal(lab.segments.filter(s=>s.pourMl).length,2);assert(lab.segments.some(s=>s.action==="ice-smash"));assert(lab.segments.some(s=>s.action==="direct"&&s.held==="fan"));assert(lab.segments.some(s=>s.action==="direct"&&s.active));
const run=createRun(C,P,cat,p,lab,{maxCells:500});while(run.room.t<lab.duration-1e-7)run.advanceTo(lab.duration,100);
const events=run.room.events.filter(e=>e.kind==="pour"),water=lab.segments.filter(s=>s.pourMl);assert.equal(events.length,2);events.forEach((e,i)=>{assert(Math.abs(e.time-water[i].start)<1e-6);assert.equal(e.ml,water[i].pourMl);});
const budget=run.room.report().budget;assert(Math.abs(budget.poured-.125)<1e-10);assert(Math.abs(budget.massError)<1e-7);assert(Math.abs(budget.pourError)<1e-7);
console.log("Physik:",lab.duration.toFixed(2),"s; pour boundaries",events.map(e=>e.time.toFixed(3)+" s / "+e.ml+" ml").join(", "),"; mass residual",budget.massError,"kg");
// Headless real geometry and skin, actual knuckle parenting for all characters.
const view=Object.create(RoomView.prototype);Object.assign(view,{C,scene:new T.Scene(),camera:new T.PerspectiveCamera(),controls:{enabled:true,target:new T.Vector3(),update(){}},view:"orbit",wantMaster:false,wantCrowd:true,draw(){}});
view.setPlan(p);view.setRecord(rec);
const propCount=()=>{let tris=0,draw=0;view.props.root.traverse(o=>{if(o.isMesh){tris+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);draw++;}});return{tris,draw};};
const prop=propCount();assert(prop.tris<12000);assert(prop.draw<100);console.log("Prop mesh budget:",prop.tris,"triangles,",prop.draw,"mesh submissions (all props, including hidden states).");
for(const id of ["alyona","keledi","henrik","thiago","zawadi","kojo"]){
 const b=read(file("fig3d/"+id+".glb")),ab=b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),g=await new GLTFLoader().parseAsync(ab,"");
 const root=new T.Group();root.scale.setScalar(HEIGHT[id]/BIND_H);view.room.add(root);root.add(g.scene);const bones={},skins=[];g.scene.traverse(o=>{if(o.isBone)bones[o.name]=o;if(o.isSkinnedMesh)skins.push(o);});assert.equal(Object.keys(bones).length,20);assert(skins.every(s=>s.skeleton.bones.length===20));
 const master=Object.create(Master.prototype);Object.assign(master,{root,bones,apply:bindAufguss(g.scene),lib,cloths:[],mat:new T.MeshStandardMaterial()});
 const seek=(stage,frac,r=1)=>{let s=rec.segments.find(s=>s.action===stage&&s.round===r),t=s.start+s.duration*frac,a=at(rec,t);master.set(a,rec.station);view.props.update(t,a,master,rec);return{t,a};};
 for(const [stage,f,r,item] of [["ladle-pick",.85,1,"ladle"],["pour-first",.35,1,"ladle"],["ice-pick",.82,1,"ice"],["ice-place",.65,1,"ice"],["ice-smash",.3,1,"ladle"],["towel-pick",.82,1,"towel"],["fan-pick",.82,2,"fan"],["direct",.55,2,"fan"]]){
  const {t,a}=seek(stage,f,r),o=view.props.items[item],state=ritualState(rec,a,t);
  assert(o.visible,stage+" "+id);assert(o.parent.isBone,stage+" must be parented to actual joint");assert(["hd_R","hd_L"].includes(o.parent.name));assert(near(o.getWorldPosition(new T.Vector3()).toArray(),o.parent.getWorldPosition(new T.Vector3()).toArray()));
  if(stage==="pour-first"){assert(view.props.steam.visible);assert(view.props.stream.visible);}
  if(stage==="ice-smash"){assert(view.props.scent.visible);assert(!state.placed);assert(!view.props.stream.visible);}
  for(let skin of skins){skin.skeleton.update();assert(Array.from(skin.skeleton.boneMatrices).every(Number.isFinite));let a=skin.geometry.attributes.position;for(let i=0;i<a.count;i+=257){let v=skin.getVertexPosition(i,new T.Vector3());assert(v.toArray().every(Number.isFinite));}}
 }
 seek("towel-unfold",.83);assert(view.props.openCloth.visible);
 seek("spread",.52);assert(master.replay&&master.cloths.some(c=>c.visible));assert(!view.props.items.towel.visible&&!view.props.openCloth.visible);
 const a=seek("pour-first",.35),first=view.props.items.ladle.matrixWorld.toArray();seek("fan-stow",.85,2);seek("pour-first",.35);assert(near(first,view.props.items.ladle.matrixWorld.toArray(),1e-8),"backward seek grip differs");
 seek("ladle-stow",.93);assert.equal(view.props.items.ladle.parent,view.props.root);
 view.props.detach();root.removeFromParent();console.log(id+": actual GLB skin / bone parenting, unfold, replay, effects and reverse seek passed");
}
view.clear();
console.log("PASS R3.2 — no browser/WebGL, safety validation, or real-device FPS claim.");
