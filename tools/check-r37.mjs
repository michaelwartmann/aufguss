// Run from the repository root with Node 22+. Geometry budgets exclude the room.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync as read} from "node:fs";
import * as T from "../vendor/three/three.module.min.js";
import {Crowd} from "../crowd3d.mjs";
import {RoomView} from "../room3d.mjs";
import {WELCOME_LINES} from "../show-cues.mjs";
const req=createRequire(import.meta.url),C=req("../cabin.js"),P=req("../physics2.js");
const p=C.preset("event"),seats=C.seats(p);
assert.equal(seats.length,36);
assert.deepEqual(new P.Room(p,{maxCells:900}).report().guests.map(g=>g.id),seats.map(s=>s.id));
for(const a of seats){
 assert(!C.benches(p).some(b=>b.wall!==a.wall&&b.h>a.seatH+.01&&C.benchContains(b,[a.x,a.y],.18)));
}
const group=new T.Group(),camera=new T.PerspectiveCamera();
const row=Array.from({length:45},(_,i)=>({id:"seat"+i,x:i*.64,seatH:.45,head:1.23,y:0,n:[0,1],character:i%8}));
camera.position.set(2,1.3,18);
const crowd=new Crowd(group,row,null,camera);
const reading=({id})=>({id,baseline:150,current:{flux:{total:350}}});
const heat=row.map(reading).reverse();
function measure(){
 let tri=0,calls=0,near=0;
 for(const [key,m] of crowd.batches){
  assert(m.isInstancedMesh&&m.count<=m.instanceMatrix.count);
  if(!m.count)continue;
  calls++;tri+=m.geometry.index.count*m.count/3;
  if(key.startsWith("nearhead"))near+=m.count;
  assert(m.instanceMatrix.array.every(Number.isFinite));
  assert(m.geometry.attributes.position.array.every(Number.isFinite));
 }
 console.log({tri,calls,near});
 assert(tri<180000&&calls<=47&&near<=8);return near;
}
crowd.update(2,heat);assert.equal(measure(),0);
camera.position.set(2.24,1.3,1);crowd.refresh();assert.equal(measure(),8);
function matrix(k,i=0){
 const m=crowd.batches.get("near"+k);assert(i<m.count);
 const a=new T.Matrix4();m.getMatrixAt(i,a);return a.elements;
}
const roof=matrix("hand"),bow=matrix("head2");
assert.equal(crowd.batches.get("nearcloth").count,1);
crowd.update(2,[]);
assert.notDeepEqual(matrix("hand"),roof);
assert.notDeepEqual(matrix("head2"),bow);
assert.equal(crowd.batches.get("nearcloth").count,0);
const cool=matrix("hand",1);
crowd.update(2,[reading(row[4])]);
assert.deepEqual(matrix("hand",1),cool);
assert.equal(crowd.batches.get("nearcloth").count,1);
let wipe=false;
for(let t=0;t<5;t+=.1){
 crowd.update(t,[]);const low=matrix("hand",3)[13];
 crowd.update(t,heat);wipe||=matrix("hand",3)[13]>low+.4;
}
assert(wipe);
crowd.update(2,heat,true);const clap=matrix("hand");
assert.equal(crowd.batches.get("nearcloth").count,0);
crowd.update(2.1,heat,true);assert.notDeepEqual(matrix("hand"),clap);
crowd.dispose();assert.equal(group.children.length,0);
const pov=new Crowd(group,seats,seats[0].id);
assert(!pov.seats.some(s=>s.id===seats[0].id));pov.dispose();
const view=Object.assign(Object.create(RoomView.prototype),{room:group});
const layout={cell:[.2,.3,.4],xyz:new Float32Array(60)};
view.setLayout(layout);
const jitter=view.field.geometry.attributes.jitter.array;
assert(new Set(jitter).size===60&&jitter.every((v,i)=>Math.abs(v)<.43*layout.cell[i%3]));
view.setLayout(layout);assert.deepEqual(view.field.geometry.attributes.jitter.array,jitter);
assert(layout.xyz.every(v=>v===0));view.setFieldMode("heat");
assert.equal(view.fieldMaterial.uniforms.heatMode.value,1);
for(const id of ["zawadi","kojo"]){
 const bytes=read("fig3d/"+id+".glb");
 const gltf=JSON.parse(bytes.toString("utf8",20,20+bytes.readUInt32LE(12)));
 assert(gltf.samplers.length&&gltf.samplers.every(s=>s.minFilter===9987));
 assert(WELCOME_LINES[id].some(s=>/Handtuch.*Füß/.test(s.text_de)&&/towel.*feet/i.test(s.text_en)));
}
console.log("PASS R3.7 · seat probes, 45 guests, both detail levels, five reactions, steam, cues and mipmaps");
