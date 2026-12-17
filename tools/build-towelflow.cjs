/* Run from repo root: node tools/build-towelflow.cjs [repo root (default .)] [output file]
   Replays ORIGINAL authored cloth offline; no analysis of external videos. */
"use strict";
const fs=require("node:fs"),path=require("node:path");
const repo=path.resolve(process.argv[2]||"."),out=path.resolve(process.argv[3]||path.join(repo,"assets/data/towelflow-v1.json"));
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
 let step=()=>inst.tick(1/60);return {period,step,cloths:()=>inst.cloths.filter(Boolean),mirror:!!d.mirror,warm:Math.ceil(2*period*60)};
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
 return {period:1/rate,step,cloths:()=>[cl],mirror:false,warm:Math.ceil(4*60/rate)};
}
// Positions and velocity are measured by finite differencing REPLAYED geometry, not hand speed.
// Two triangles per quad; group 2x2 sections per cloth. Normals are orientation-invariant in F.
function sample(src,prev,dt,env){
 let groups=[];
 for (const [ci,cl] of src.cloths().entries()){
  const gg=Array.from({length:4},()=>({pos:[0,0,0],F:[0,0,0],q:0,a:0,w:0}));
  const P=cl.p,old=prev[ci]; if(!old)continue;
  for(let r=0;r<cl.rows;r++)for(let c=0;c<cl.cols;c++){let p=P[cl.idx(c,r)];if(!finite(p))throw Error("nonfinite cloth");env.radius=Math.max(env.radius,Math.hypot(p[0],p[2]));env.low=Math.min(env.low,p[1]);env.high=Math.max(env.high,p[1]);}
  for(let r=0;r<cl.rows-1;r++)for(let c=0;c<cl.cols-1;c++){
   const ids=[cl.idx(c,r),cl.idx(c+1,r),cl.idx(c+1,r+1),cl.idx(c,r+1)];
   let g=gg[(r*2>=cl.rows-1?2:0)+(c*2>=cl.cols-1?1:0)];
   for(let tri of [[ids[0],ids[1],ids[2]],[ids[0],ids[2],ids[3]]]){
    let p=tri.map(i=>P[i]),a=cross(sub(p[1],p[0]),sub(p[2],p[0])),A=mag(a)/2;if(A<1e-10)continue;
    let n=unit(a),v=mul(sub(avg(p),avg(tri.map(i=>old[i]))),1/dt),vn=dot(v,n);
    let F=mul(n,.5*rho*cd*A*vn*Math.abs(vn)),q=A*Math.abs(vn),pos=avg(p),weight=A*Math.max(.1,Math.abs(vn));
    g.pos=add(g.pos,mul(pos,weight));g.w+=weight;g.F=add(g.F,F);g.q+=q;g.a+=A;
   }
  }
  for(const g of gg){let p=mul(g.pos,1/(g.w||1)),F=g.F;if(src.mirror){p[0]*=-1;F[0]*=-1;}groups.push([...p,...F,g.q,g.a].map(round));}
 }
 return groups;
}
const snap=s=>s.cloths().map(cl=>cl.p.map(p=>p.slice()));
function create(id,family,variant,src,provenance){
 for(let i=0;i<src.warm;i++)src.step();
 const env={radius:0,low:Infinity,high:0},n=Math.max(24,Math.round(src.period*30)),frames=[];let carry=0,stepsTotal=0;
 for(let j=0;j<n;j++){
  const prev=snap(src);carry+=src.period*60/n;const k=Math.max(1,Math.floor(carry+1e-8));carry-=k;
  for(let i=0;i<k;i++)src.step(); stepsTotal+=k;
  frames.push(sample(src,prev,k/60,env));
 }
 if(!frames[0].length)return null;
 const period=stepsTotal/60;
 let meanQ=0,peakQ=0,meanForce=0,peakForce=0,maxGroupForce=0;
 for(const f of frames){let q=f.reduce((a,g)=>a+g[6],0),F=mag(f.reduce((a,g)=>add(a,g.slice(3,6)),[0,0,0]));meanQ+=q/n;peakQ=Math.max(peakQ,q);meanForce+=F/n;peakForce=Math.max(peakForce,F);for(const g of f)maxGroupForce=Math.max(maxGroupForce,mag(g.slice(3,6)));}
 return {id,family,variant,provenance,period:round(period),envelope:Object.fromEntries(Object.entries(env).map(([k,v])=>[k,round(v)])),summary:{meanQ:round(meanQ),peakQ:round(peakQ),meanNetForce:round(meanForce),peakNetForce:round(peakForce),maxGroupForce:round(maxGroupForce)},frames};
}
let profiles=[],omitted=[];
for(const t of global.AUFGUSS_TECHNIQUES.filter(t=>t.demo)){
 if(t.id==="propeller"){for(const v of ["fore","back"])profiles.push(create(t.id,t.family,v,trackSource(v),"michael-motion+wrist+verlet"));continue;}
 if(t.demo.kind==="fan"){omitted.push({id:t.id,why:"non-towel fan"});continue;}
 const ds=t.demo.variants?t.demo.variants.map((v,i)=>[String(i),v.demo]):[["default",t.demo]];
 for(const [v,d] of ds){try{let p=create(t.id,t.family,v,demoSource(t,d),"authored-demo+verlet");if(p)profiles.push(p);else omitted.push({id:t.id,why:"no cloth"});}catch(e){omitted.push({id:t.id,why:e.message});console.warn(t.id,e.message);}}
}
// No flight demo exists in current data. An optional labeled thought experiment only;
// one ballistic arc through a fixed vertical plane, no hidden mapping to the 26 flight IDs.
const flight={id:"family-flight",family:"flight",variant:"generic",provenance:"hypothetical-family-only",period:2,envelope:{radius:1.55,low:.8,high:2.55},frames:[]};
for(let i=0;i<60;i++){
 const t=i/30,active=t<.8,eta=active?t/.8:0;
 // simplified isolated released sheet, reference trajectory chosen for demonstration, NOT a tracked loop
 const v=active?[0,3.8-9.81*t,1.3]:[0,0,0],p=[0,active?1.55+3.8*t-4.905*t*t:1.3,active?.4+1.3*t:.4],n=unit([0,Math.sin(eta*Math.PI),Math.cos(eta*Math.PI)]),vn=dot(v,n),A=.32;
 const F=mul(n,.5*rho*cd*A*vn*Math.abs(vn));flight.frames.push([[...p,...F,A*Math.abs(vn),A].map(round)]);
}
flight.summary={meanQ:round(flight.frames.reduce((s,f)=>s+f[0][6],0)/60),peakQ:Math.max(...flight.frames.map(f=>f[0][6])),meanNetForce:round(flight.frames.reduce((s,f)=>s+mag(f[0].slice(3,6)),0)/60),peakNetForce:Math.max(...flight.frames.map(f=>mag(f[0].slice(3,6)))),maxGroupForce:Math.max(...flight.frames.map(f=>mag(f[0].slice(3,6))))};
profiles.push(flight);
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify({version:1,sourceRevision:rev,units:"x-right,y-up,z-forward; N; m3/s; m2",rho,cd,profiles,omitted}));
console.log(profiles.map(p=>[p.id,p.variant,p.period,p.summary.meanQ,p.summary.peakQ,p.envelope.high].join(" ")).join("\n"));console.log("omitted",omitted,"bytes",fs.statSync(out).size);
