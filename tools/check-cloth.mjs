/* Run from repo: node tools/check-cloth.mjs. The drawn towel must stay one smooth sheet in every move,
   also right after switching from any other move (4x12 and 8x6 towels have the same point count). */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "../vendor/three/three.module.min.js";
import { Master } from "../master3d.mjs";
const dir=new URL("../fig3d/",import.meta.url),rd=n=>JSON.parse(readFileSync(new URL(n,dir))),bin=readFileSync(new URL("room-motion-v1.bin",dir));
const lib={meta:rd("room-motion-v1.json"),data:new Int16Array(bin.buffer,bin.byteOffset,bin.byteLength/2),fore:rd("propeller-fore.json"),back:rd("propeller-back.json")};
globalThis.fetch=()=>new Promise(()=>{});
const m=new Master(new T.Group(),()=>{});m.lib=lib;
let worst=0,n=0;
const show=(e,f)=>m.set({stance:{x:0,y:0,yaw:0},active:true,action:"direct",techniqueId:e.id,variant:e.variant,local:f*e.period/e.frames},null);
const edge=e=>{for(const mesh of m.cloths){if(!mesh.visible)continue;const P=mesh.geometry.getAttribute("position").array,I=mesh.geometry.index.array;
 for(let i=0;i<I.length;i+=3)for(let j=0;j<3;j++){const a=3*I[i+j],b=3*I[i+(j+1)%3],d=Math.hypot(P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2]);worst=Math.max(worst,d);assert(d<.34,`${e.id}: towel edge ${d.toFixed(2)} m`);}}n++;};
for(const a of lib.meta.entries)for(const b of lib.meta.entries){show(a,0);show(b,0);edge(b);}
for(const e of lib.meta.entries)for(let f=0;f<e.frames;f++){show(e,f);edge(e);}
console.log(`PASS cloth: ${lib.meta.entries.length} moves and every switch between them, ${n} towels, longest edge ${worst.toFixed(2)} m`);
