/* Aufguss Studio R3.4 · Node 22+ · node tools/check-r34.mjs from integrated repo.
   Real compiled choreography/GLTFLoader/skin transforms; injected bitmap decoder
   and WebAudio/fetch doubles, not an actual browser audio or WebGL test. */
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { createRequire } from "node:module";
import * as T from "../vendor/three/three.module.min.js";
import { GLTFLoader } from "../vendor/three/GLTFLoader.js";
import { bindAufguss, localPose } from "../fig3d/motion.mjs";
import { Master, authoredPose, HEIGHT, BIND_H } from "../master3d.mjs";
import { compile, at } from "../choreography.mjs";
import { WELCOME_LINES, EVENT_NAMES, MUSIC_SLOTS, subtitleAt, buildCueSheet, musicAt, CueClock } from "../show-cues.mjs";
import { ShowAudio } from "../show-audio.mjs";
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1000,height:1094,close(){}});
const req=createRequire(import.meta.url),C=req("../cabin.js"),F=req("../towelflow.js"),catalog=F.catalog(req("../assets/data/towelflow-v1.json"));
const file=x=>new URL("../"+x,import.meta.url),buf=x=>read(file(x));
const masters=["alyona","keledi","henrik","thiago","zawadi","kojo"];
const plan={rounds:2,total:25/60+6+1+0.25,phases:[{type:"intro",dur:25/60},...["towel","both"].map((tool,i)=>({type:"round",dur:3,tool,scentId:i===1?"mint":"lemon",steps:[{kind:"pour",ml:125+i*10},{kind:"tech",chosen:"propeller"},{kind:"tech",chosen:"delphin"}]})),{type:"abFinal",dur:1,steps:[{kind:"tech",chosen:"delphin"}]},{type:"closing",dur:.25}]};
const opt={allowSide:true,allowClipped:true};
const near=(x,y,e=1e-8)=>Math.abs(x-y)<e;
const sample=(rec,t)=>{const a=at(rec,t);return authoredPose(a.action,a.local,null,false,a);};
for(const name of ["aufguss","finnish","event","panorama"]){
 const rec=compile(C,C.preset(name),plan,catalog,opt);
 const welcome=rec.segments[0];assert.equal(welcome.action,"welcome");assert.equal(welcome.duration,25);assert(near(rec.duration,plan.total*60));assert(!welcome.active&&!welcome.held&&!welcome.pourMl);
 if(welcome.stance){
  const before=sample(rec,0),open=sample(rec,4),point=sample(rec,10),bow=sample(rec,22),end=sample(rec,24.99);
  assert(open.arms.R.hd[0]>before.arms.R.hd[0]+.035);
  assert(open.arms.L.hd[0]<before.arms.L.hd[0]-.035);
  assert(Math.hypot(...point.arms.R.hd.map((v,i)=>v-before.arms.R.hd[i]))>.04||
         Math.hypot(...point.arms.L.hd.map((v,i)=>v-before.arms.L.hd[i]))>.04);
  assert(bow.head[2]>before.head[2]+.12);
  assert(near(end.head[2],before.head[2]));
  assert(near(at(rec,0).stance.yaw,at(rec,24.99).stance.yaw));
  for(let i=0;i<101;i++)for(const p of Object.values(localPose(sample(rec,24.99*i/100)))){
   assert(p.position.every(Number.isFinite));assert(p.quaternion.every(Number.isFinite));assert(near(Math.hypot(...p.quaternion),1,1e-5));
  }
 }
 console.log(name+": 25-second welcome; bounded, finite, deterministic pose / neutral return");
}
const rec=compile(C,C.preset("aufguss"),plan,catalog,opt),scents=[{id:"lemon",de:"Zitrone",en:"lemon"}];
for(const id of masters){
 const lines=WELCOME_LINES[id];assert(lines.length>=3&&lines[0].t===0);
 for(let i=0;i<lines.length;i++){assert(typeof lines[i].text_de==="string"&&typeof lines[i].text_en==="string");if(i)assert(lines[i].t>lines[i-1].t);}
 for(const lang of ["de","en"]){
  const txt=subtitleAt(at(rec,6),id,lang,plan,scents);assert(txt.includes("2"));assert(txt.includes(lang==="de"?"Zitrone":"lemon"));assert(!/[{}]/.test(txt));
  assert.equal(subtitleAt(at(rec,25),id,lang,plan,scents),"");
  assert(subtitleAt({action:"welcome",local:6.6,duration:27},id,lang,plan,scents));
 }
}
assert.equal(subtitleAt(at(rec,14),"henrik","en",plan,scents),"");
console.log("All 6 editable bilingual subtitle schedules; scent/round expansion; blank interval and no leak after intro");
function glb(x){const b=buf(x),size=b.readUInt32LE(12);assert.equal(b.toString("ascii",0,4),"glTF");assert.equal(b.readUInt32LE(8),b.length);
 return{j:JSON.parse(b.toString("utf8",20,20+size)),bytes:b.length,body:b.subarray(28+size),ab:b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};}
const ref=glb("fig3d/alyona.glb"),tri=x=>x.j.meshes.reduce((n,m)=>n+m.primitives.reduce((s,p)=>s+x.j.accessors[p.indices].count/3,0),0);
const ib=x=>{const a=x.j.accessors[x.j.skins[0].inverseBindMatrices],v=x.j.bufferViews[a.bufferView];let start=(v.byteOffset||0)+(a.byteOffset||0);return x.body.subarray(start,start+20*16*4);};
assert.equal(tri(ref),29880);assert.deepEqual(HEIGHT,{alyona:1.76,keledi:1.68,henrik:1.95,thiago:1.84,zawadi:1.72,kojo:1.81});
for(const id of masters){
 const g=glb("fig3d/"+id+".glb");
 if(["henrik","thiago","zawadi","kojo"].includes(id)){
  assert(tri(g)>=27000&&tri(g)<=35000&&g.bytes<1600000);assert.deepEqual(g.j.nodes.slice(0,20),ref.j.nodes.slice(0,20));
  assert.deepEqual(g.j.skins[0].joints,ref.j.skins[0].joints);
  const a=ib(g),b=ib(ref);for(let i=0;i<a.length;i+=4)assert(near(a.readFloatLE(i),b.readFloatLE(i),2e-7));
 }
 const scene=(await new GLTFLoader().parseAsync(g.ab,"")).scene,root=new T.Group(),bones={},skins=[];
 root.add(scene);root.scale.setScalar(HEIGHT[id]/BIND_H);
 scene.traverse(o=>{if(o.isBone)bones[o.name]=o;if(o.isSkinnedMesh)skins.push(o);});
 assert.equal(Object.keys(bones).length,20);assert(skins.length&&skins.every(s=>s.skeleton.bones.length===20));
 const master=Object.create(Master.prototype);Object.assign(master,{root,bones,apply:bindAufguss(scene),cloths:[],mat:new T.MeshStandardMaterial()});
 for(let i=0;i<101;i++){
  const a=at(rec,24.99*i/100);master.set(a,rec.station);assert(!master.replay&&!master.ritual);
  for(const s of skins){s.skeleton.update();assert(Array.from(s.skeleton.boneMatrices).every(Number.isFinite));
   for(let j=0;j<s.geometry.attributes.position.count;j+=337)assert(s.getVertexPosition(j,new T.Vector3()).toArray().every(Number.isFinite));}
 }
 const poseAt=t=>{master.set(at(rec,t),rec.station);return bones.hd_R.getWorldPosition(new T.Vector3()).toArray();};
 const first=poseAt(4);poseAt(22);assert.deepEqual(poseAt(4),first);
 console.log(id+": "+tri(g)+" triangles, 20-joint real skin; 101 welcome samples and backward seek");
}
const sheet=buildCueSheet(rec),events=sheet.events;
assert.deepEqual([...new Set(events.map(e=>e.event))].sort(),[...EVENT_NAMES].sort());
assert(events.every((e,i)=>e.t>=0&&e.t<=rec.duration&&(!i||e.t>=events[i-1].t)));
const segments=rec.segments,forEvent=k=>events.filter(e=>e.event===k);
assert.deepEqual(forEvent("pour").map(e=>[e.t,e.segmentId]),segments.filter(s=>s.pourMl>0&&s.stance).map(s=>[s.start,s.id]));
assert.equal(forEvent("pour").length,4);assert.equal(forEvent("ice_smash").length,2);
assert(forEvent("ladle").every(e=>{const s=segments[e.segmentId];return s.action==="ladle-pick"&&near(e.t,s.start+s.duration*.5);}));
assert.deepEqual(forEvent("round_end").map(e=>e.t),[1,2].map(n=>segments.filter(s=>s.round===n).at(-1).end));
assert.equal(forEvent("finale").length,1);assert(forEvent("wave_start").every(e=>segments[e.segmentId].active||segments[e.segmentId].fanWave));
assert.equal(musicAt(sheet,0).slot,"welcome");assert.equal(musicAt(sheet,25).slot,"pour");assert.equal(musicAt(sheet,rec.duration),null);
assert.deepEqual([...new Set(sheet.music.map(s=>s.slot))].sort(),Object.keys(MUSIC_SLOTS).sort());
const nordic=buildCueSheet(compile(C,C.preset("aufguss"),plan,catalog,{...opt,style:"nordic"}));assert(!nordic.events.some(e=>e.round!=null&&e.event==="wave_start"));
const short=structuredClone(plan);short.phases[1].dur=.05;const blocked=buildCueSheet(compile(C,C.preset("aufguss"),short,catalog,opt));assert(!blocked.events.some(e=>e.round===1&&["pour","ice_smash","ladle","wave_start","towel_unfold"].includes(e.event)));
const seen=[],clock=new CueClock(sheet,e=>seen.push(e));clock.seek(0);
for(let t=0;t<rec.duration;t+=.25){clock.advance(t,true);clock.advance(t,true);}clock.advance(rec.duration,true);assert.deepEqual(seen,events);
seen.length=0;clock.seek(50);clock.advance(160,false);clock.advance(30,false);clock.advance(31,true);assert.deepEqual(seen,events.filter(e=>e.t>30&&e.t<=31));
clock.seek(0);seen.length=0;clock.advance(rec.duration,true);assert.deepEqual(seen,events);
console.log(events.length+" exact show cues, four phase slots; blocked/Nordic, duplicate samples, pause, forward/reverse seek, replay");
const requests=[],starts=[],stops=[],pending=[];
const ctx={state:"running",currentTime:0,destination:{},resume:async()=>{},close:async()=>{},decodeAudioData:async bytes=>({duration:120,name:bytes.name}),createGain:()=>({gain:{value:0},connect(){},disconnect(){}}),
 createBufferSource:()=>({connect(){},disconnect(){},start(when,offset){starts.push({name:this.buffer.name,offset});},stop(){stops.push(this.buffer.name);this.onended?.();}})};
const request=async url=>{const name=url.split("/").at(-1);requests.push(name);if(name==="ice_smash.mp3")return{ok:false};if(name==="ladle.mp3")await new Promise(r=>pending.push(r));return{ok:true,headers:{get:()=>"audio/mpeg"},arrayBuffer:async()=>({name})};};
const audio=new ShowAudio({makeContext:()=>ctx,request});const tick=()=>new Promise(r=>setImmediate(r));
audio.setSheet(sheet);audio.sync(3,true,1);await audio.effect({event:"pour"});await tick();assert.equal(requests.length,0);assert(!audio.context);
assert(await audio.enable());audio.sync(3,true,1);await audio.effect({event:"pour"});await tick();assert(starts.some(x=>x.name==="music-welcome.mp3"&&x.offset===3));assert(starts.some(x=>x.name==="pour.mp3"));
await audio.effect({event:"ice_smash"});await audio.effect({event:"ice_smash"});assert.equal(requests.filter(x=>x==="ice_smash.mp3").length,1);assert(!starts.some(x=>x.name==="ice_smash.mp3"));
const pendingEffect=audio.effect({event:"ladle"});await tick();audio.pause();pending[0]();await pendingEffect;assert(!starts.some(x=>x.name==="ladle.mp3"));
let n=starts.length;audio.sync(30,true,4);await audio.effect({event:"pour"},16);await tick();assert.equal(starts.length,n);
audio.sync(30,true,1);await tick();assert(starts.some(x=>x.name==="music-pour.mp3"&&x.offset===5));
audio.sync(31,true,1,{musicAllowed:false});assert(stops.includes("music-pour.mp3"));assert(!audio.track);
audio.disable();n=requests.length;audio.sync(3,true,1);await audio.effect({event:"clap"});assert.equal(requests.length,n);
assert.equal(await audio.load("https://example.com/audio.mp3"),null);audio.dispose();
const bad=new ShowAudio({makeContext:()=>{throw Error("no audio")},request});assert.equal(await bad.enable(),false);
console.log("Opt-in WebAudio double: no network before enabling, optional missing MP3, seek/pause cancellation, phase offset, fast playback mute, YouTube exclusion and audio unavailable");
const app=buf("app.js").toString(),ui=buf("room3d-ui.mjs").toString();assert(app.includes("const intro = 25 / 60"));
assert(ui.includes("Ton an?")&&ui.includes("aufguss:cue")&&ui.includes("aria-pressed")&&ui.includes("data-subtitle")&&ui.includes("cueClock?.seek"));
console.log("PASS R3.4 (headless logic and real Three.js skin; WebAudio mocked, no real-browser render/audio/latency claim).");
