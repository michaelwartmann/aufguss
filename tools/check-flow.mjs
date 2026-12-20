import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {createRun} from "../rehearsal-sim.mjs";
import {Section} from "../room-flow.mjs";
const req=createRequire(import.meta.url),C=req("../cabin.js"),P=req("../physics2.js"),F=req("../towelflow.js");
const cat=F.catalog(req("../assets/data/towelflow-v1.json"));
const p=C.preset("aufguss");
const record={duration:7,segments:[{start:0,end:3,pourMl:125},{start:3,end:7,active:true,techniqueId:"propeller",variant:"fore",stance:{x:3.2,y:1.75,yaw:0}}]};
const run=createRun(C,P,cat,p,record,{maxCells:1800,h0:6});
const section=new Section(run.layout(),p,C.seats(p),P.skin);
assert(section.tiles.length>60);
const r=run.room;
section.update(run.snapshot(),false);
assert(section.traces.length===340);
const v=section.traces[10].v.clone();
run.advanceTo(.1);section.update(run.snapshot(),false);
const u=section.velocity(section.lookup(v));
assert(v.addScaledVector(u,.1).distanceTo(section.traces[10].v)<1e-6);
for(let i=2;i<=60;i++){
 run.advanceTo(i/10);section.update(run.snapshot(),false);
 for(const t of section.traces)assert(section.lookup(t.v)!==undefined&&t.tail.length<=5);
}
for(let i=0;i<r.N;i++){
 assert.equal(section.lookup(section.points[i]),i);
 assert.equal(section.water[i],Math.fround(r.W[i]));
 assert.deepEqual(section.velocity(i).toArray(),[r.cvel[0][i],r.cvel[2][i],r.cvel[1][i]].map(Math.fround));
 const expected=P.skin(r.T[i],r.W[i],r.speed[i],r.opt).total;
 assert(Math.abs(section.flux(i)-expected)<.01);
}
assert(Math.max(...section.water)>r.opt.baseVapor);
assert(section.traces.some(t=>t.tail.length===5));
section.update(run.snapshot(),true);assert.equal(section.traces.length,0);
section.update(run.snapshot(),false);assert(section.traces.every(t=>!t.tail.length));
console.log("PASS Flow ·",r.N,"air cells,",section.tiles.length,"section tiles, velocity, moisture, guest flux, advection, reduced motion");
