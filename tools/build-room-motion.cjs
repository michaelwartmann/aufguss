/* Run from repo root: node tools/build-towelflow.cjs [repo root (default .)] [output file]
   Replays ORIGINAL authored cloth offline; no analysis of external videos. */
"use strict";
const fs=require("node:fs"),path=require("node:path");
const repo=path.resolve(process.argv[2]||"."),out=path.resolve(process.argv[3]||path.join(repo,"fig3d"));
global.window=global; require(path.join(repo,"techniques.js"));require(path.join(repo,"demo.js"));
const {execFileSync}=require("node:child_process");
const rev=execFileSync("git",["-C",repo,"rev-parse","HEAD"],{encoding:"utf8"}).trim();
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k);
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mag=a=>Math.hypot(...a),unit=a=>mul(a,1/(mag(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const lerp=(a,b,u)=>add(a,mul(sub(b,a),u)),avg=(a)=>mul(a.reduce(add,[0,0,0]),1/a.length);
const rho=.95,cd=1.2,round=x=>Math.round(x*1e4)/1e4;
const finite=a=>a.every(Number.isFinite);
class Headless extends global.TechniqueDemo {resize(){} draw(){}}
function demoSource(t,d){
 const inst=new Headless({style:{},getContext:()=>({})},{...t,demo:d});
 // Keep the 240 Hz integration used in demo.js. Warm for two nominal periods beyond constructor.
 const f=d.speed||1,period=(d.kind==="comb"||d.double?2:1)/f;
 let step=()=>inst.tick(1/60);return {period,step,cloths:()=>inst.cloths.filter(Boolean),mirror:!!d.mirror,warm:Math.ceil(2*period*60),hands:()=>inst.hands};
}
function trackSource(variant){
 const b=JSON.parse(fs.readFileSync(path.join(repo,"fig3d/propeller-"+variant+".json"))),w=JSON.parse(fs.readFileSync(path.join(repo,"fig3d/propeller-"+variant+"-wrist.json")));
 if(b.frames.length!==w.frames.length)throw Error("track length mismatch");
 const n=b.frames.length,rate=w.turnsPerSecond;
 let phase=0;
 function sample(){
  let q=(((phase%1)+1)%1)*n,i=Math.floor(q),j=(i+1)%n,u=q-i;
  return {g:lerp(b.frames[i].arms.R.hd,b.frames[j].arms.R.hd,u),e:unit(lerp(w.frames[i].driveEdge,w.frames[j].driveEdge,u)),o:unit(lerp(w.frames[i].driveOutward,w.frames[j].driveOutward,u))};
 }
 const cl=new global.AufgussCloth(4,12,.375,1);const s=sample();
 cl.place(i=>add(add(s.g,mul(s.o,Math.floor(i/4)/11)),mul(s.e,(i%4)*.125)));
 function step(){
  for(let k=0;k<4;k++){phase+=rate/240;let s=sample();
   cl.pin.clear();cl.pin.set(cl.idx(0,0),s.g);cl.pin.set(cl.idx(1,0),add(s.g,mul(s.e,.07)));cl.pin.set(cl.idx(0,1),add(s.g,mul(s.o,cl.h/(cl.rows-1))));
   for(const [i,p] of cl.pin){cl.q[i]=cl.p[i].slice();cl.p[i]=p.slice();}
   cl.step(1/240,.9995);
  }
 }
 return {period:1/rate,step,cloths:()=>[cl],mirror:false,warm:Math.ceil(4*60/rate),hands:()=>({R:sample().g,L:null}),phase:()=>phase};
}

// Capture actual visual cloth at the same sample instants and warmup as the R2 profiles.
// mm signed int16, first 6 values hands R/L, final 1 value track phase in [0,10000).
const cat=JSON.parse(fs.readFileSync(path.join(repo,"assets/data/towelflow-v1.json")));
let values=[],entries=[];
const techs=new Map(global.AUFGUSS_TECHNIQUES.map(t=>[t.id,t]));
for(const p of cat.profiles){
 if(p.id==="family-flight")continue;
 const t=techs.get(p.id); if(!t?.demo)continue;
 const source=p.id==="propeller"?trackSource(p.variant):demoSource(t,t.demo.variants?t.demo.variants[Number(p.variant)].demo:t.demo);
 const frames=p.frames.length;for(let i=0;i<source.warm;i++)source.step();
 const cloths=source.cloths(),dims=cloths.map(c=>[c.cols,c.rows]),stride=7+cloths.reduce((n,c)=>n+c.p.length*3,0);
 const offset=values.length;let carry=0,stepsTotal=0;
 const vec=v=>v?v.map((x,i)=>Math.round(x*1000*(source.mirror&&i===0?-1:1))):[32767,32767,32767];
 for(let j=0;j<frames;j++){carry+=source.period*60/frames;const k=Math.max(1,Math.floor(carry+1e-8));carry-=k;
  for(let i=0;i<k;i++)source.step();stepsTotal+=k;
  const h=source.hands()||{},r=h.Rl||h.R,l=h.Ll||h.L;
  values.push(...vec(source.mirror?l:r),...vec(source.mirror?r:l));
  values.push(source.phase?Math.round((((source.phase()%1)+1)%1)*10000)%10000:0);
  for(const cl of source.cloths())for(const v of cl.p)values.push(...vec(v));
 }
 if(values.length-offset!==frames*stride)throw Error("stride "+p.id);
 if(Math.abs(stepsTotal/60-p.period)>.00011)throw Error("period mismatch "+p.id);
 entries.push({id:p.id,variant:p.variant,period:p.period,frames,dims,stride,offset,provenance:p.provenance});
}
if(values.some(x=>!Number.isFinite(x)||x<-32768||x>32767))throw Error("out of range");
fs.mkdirSync(out,{recursive:true});let bin=Buffer.alloc(values.length*2);values.forEach((v,i)=>bin.writeInt16LE(v,i*2));
fs.writeFileSync(path.join(out,"room-motion-v1.bin"),bin);
fs.writeFileSync(path.join(out,"room-motion-v1.json"),JSON.stringify({version:1,sourceRevision:cat.sourceRevision,units:"mm int16 little-endian; phase/10000; 32767 missing hand",entries}));
console.log(entries.length,"profiles",bin.length,"bytes");
