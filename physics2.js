/* Aufguss Studio R2 — coarse room-scale air / heat / vapour transport demonstrator.
   CommonJS or browser globals. Numerics are educational, NOT validated CFD or safety advice. */
(function(root,factory){const api=typeof module==="object"&&module.exports?factory(require("./cabin.js"),require("./towelflow.js")):factory(root.AufgussCabin,root.AufgussTowelFlow);if(typeof module==="object"&&module.exports)module.exports=api;else root.AufgussPhysics2=api;})(typeof window!=="undefined"?window:globalThis,function(C,F){
"use strict";
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),rho=.95,cp=1007,Rv=461.5,atm=101325,Lv=2.2564e6;
const DEFAULT=Object.freeze({cell:.35,maxCells:2800,dt:.1,pressureIterations:36,eddy:.018,eddySpeed:.035,drag:.6,buoyancy:.55,jetRadius:.38,jetLength:.75,forceGain:.65,airTemp:90,floorTemp:42,baseVapor:.022,ambientTemp:22,ambientVapor:.009,thermalTau:150,vaporTau:180,flashFraction:.65,flashSeconds:4,doorACH:20,heaterFraction:.08,skinTemp:38,h0:5,hSpeed:7,windowU:3,arrivalVapor:.002,arrivalHeat:100,holdSeconds:.5});
function satPressure(t){ // Pa; IAPWS Wagner-Pruss for liquid above freezing
 if(t<0)return 611.21*Math.exp((18.678-t/234.5)*t/(257.14+t));
 const T=clamp(t+273.15,273.16,647.095),tc=647.096,x=1-T/tc;
 return 22.064e6*Math.exp(tc/T*(-7.85951783*x+1.84408259*x**1.5-11.7866497*x**3+22.6807411*x**3.5-15.9618719*x**4+1.80122502*x**7.5));
}
const satT=Array.from({length:321},(_,i)=>satPressure(i-40));
function sat(t){const j=clamp(t+40,0,satT.length-1.00001),i=Math.floor(j);return satT[i]+(satT[i+1]-satT[i])*(j-i);}
function satDensity(t){return Math.min(sat(t),atm*.999)/(Rv*(t+273.15));}
function dewPoint(t,w){const p=Math.max(0,w*Rv*(t+273.15));if(p<satT[0])return -40;if(p>satT.at(-1))return 280;let a=0,b=satT.length-1;while(b-a>1){let i=(a+b)>>1;if(satT[i]<p)a=i;else b=i;}return a-40+(p-satT[a])/(satT[b]-satT[a]||1);}
const humidityRatio=p=>.622*clamp(p,0,atm*.95)/(atm-clamp(p,0,atm*.95));
function skin(t,w,speed,opt=DEFAULT){const skinT=opt.skinTemp,h=opt.h0+opt.hSpeed*Math.sqrt(Math.max(0,speed)),pv=w*Rv*(t+273.15);
 const conv=h*(t-skinT),lat=Lv*h/cp*Math.max(0,humidityRatio(pv)-humidityRatio(satPressure(skinT)));
 return {h,conv,lat,total:conv+lat,dryEquivalent:skinT+(conv+lat)/h,dew:dewPoint(t,w),speed};
}
function options(o={}){const v={...DEFAULT,...o};for(const k of Object.keys(DEFAULT)){if(!Number.isFinite(v[k]))throw Error("Nonfinite parameter "+k);}
 const ranges={cell:[.18,.85],maxCells:[200,8000],dt:[.02,.16],pressureIterations:[8,120],eddy:[0,.12],eddySpeed:[0,.2],drag:[0,3],buoyancy:[0,1],jetRadius:[.15,.85],jetLength:[0,1.5],forceGain:[0,2],airTemp:[45,115],floorTemp:[15,100],baseVapor:[0,.08],ambientTemp:[-5,40],ambientVapor:[0,.03],thermalTau:[1,1e9],vaporTau:[1,1e9],flashFraction:[0,1],flashSeconds:[.5,20],doorACH:[0,80],heaterFraction:[0,.5],skinTemp:[30,42],h0:[1,15],hSpeed:[0,20],windowU:[0,8],arrivalVapor:[.0001,.02],arrivalHeat:[10,1000],holdSeconds:[.1,3]};
 for(const [k,[a,b]] of Object.entries(ranges))if(v[k]<a||v[k]>b)throw Error("Parameter out of range: "+k);
 if(v.floorTemp>v.airTemp)throw Error("floorTemp > airTemp");v.maxCells=Math.floor(v.maxCells);v.pressureIterations=Math.floor(v.pressureIterations);return v;
}
function grid(p,opt){
 const B=C.bounds(p.pts),W=B.maxX-B.minX,D=B.maxY-B.minY,H=p.h;let h=opt.cell,nx,ny,nz;
 do{nx=Math.max(2,Math.ceil(W/h));ny=Math.max(2,Math.ceil(D/h));nz=Math.max(2,Math.ceil(H/h));if(nx*ny*nz<=opt.maxCells)break;h*=1.08;}while(true);
 const dx=W/nx,dy=D/ny,dz=H/nz,V=dx*dy*dz,sy=nx,sz=nx*ny;
 const lattice=new Int32Array(nx*ny*nz);lattice.fill(-1);let xs=[],ys=[],zs=[],ijk=[],ob=[];
 const benches=C.benches(p);
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const x=B.minX+(i+.5)*dx,y=B.minY+(j+.5)*dy,z=(k+.5)*dz;
  if(!C.inside(p.pts,x,y)||(C.ovenContains(p,[x,y])&&z<p.r2.oven.height))continue;
  const idx=xs.length;lattice[i+j*sy+k*sz]=idx;xs.push(x);ys.push(y);zs.push(z);ijk.push([i,j,k]);
  // Bench slats represented as porous drag only; not full obstacles.
  ob.push(benches.some(b=>Math.abs(z-b.h)<dz*.65&&C.benchContains(b,[x,y]))?1:0);
 }
 const N=xs.length;if(!N)throw Error("No air cells");
 const lookup=(i,j,k)=>i<0||j<0||k<0||i>=nx||j>=ny||k>=nz?-1:lattice[i+j*sy+k*sz];
 const edges=[],neighbors=Array.from({length:N},()=>[]),den=new Float64Array(N);
 for(let a=0;a<N;a++){const [i,j,k]=ijk[a];for(let axis=0;axis<3;axis++){
  let b=lookup(i+(axis===0),j+(axis===1),k+(axis===2));if(b<0)continue;
  let d=[dx,dy,dz][axis],A=V/d,g=A/d;edges.push({a,b,axis,d,A,g});neighbors[a].push([b,g]);neighbors[b].push([a,g]);den[a]+=g;den[b]+=g;
 }}
 // Precompute component IDs; coarse masks may disconnect a thin corridor.
 const component=new Int32Array(N);component.fill(-1);let components=0;
 for(let a=0;a<N;a++)if(component[a]<0){let q=[a];component[a]=components;for(let i=0;i<q.length;i++)for(const [b] of neighbors[q[i]])if(component[b]<0){component[b]=components;q.push(b);}components++;}
 const nearest=(x,y,z)=>{let i=Math.floor((x-B.minX)/dx),j=Math.floor((y-B.minY)/dy),k=Math.floor(z/dz),v=lookup(i,j,k);if(v>=0)return v;
  let min=Infinity,id=-1;
  for(let k0=Math.max(0,k-2);k0<=Math.min(nz-1,k+2);k0++)for(let j0=Math.max(0,j-2);j0<=Math.min(ny-1,j+2);j0++)for(let i0=Math.max(0,i-2);i0<=Math.min(nx-1,i+2);i0++){const q=lookup(i0,j0,k0);if(q<0)continue;const d=(xs[q]-x)**2+(ys[q]-y)**2+(zs[q]-z)**2;if(d<min){min=d;id=q;}}
  return id;};
 const adj=Array.from({length:N},()=>[]);for(let i=0;i<edges.length;i++){const e=edges[i];adj[e.a].push([e.b,i]);adj[e.b].push([e.a,i]);}
 const parent=new Int32Array(N);parent.fill(-2);const parentEdge=new Int32Array(N);parentEdge.fill(-1);const tree=[];for(let a=0;a<N;a++){if(parent[a]!==-2)continue;parent[a]=-1;const queue=[a];for(let j=0;j<queue.length;j++){let i=queue[j];tree.push(i);for(const [b,e] of adj[i])if(parent[b]===-2){parent[b]=i;parentEdge[b]=e;queue.push(b);}}}
 const counts=[new Uint8Array(N),new Uint8Array(N),new Uint8Array(N)];for(const e of edges){counts[e.axis][e.a]++;counts[e.axis][e.b]++;}
 return {B,nx,ny,nz,dx,dy,dz,V,N,xs,ys,zs,ijk,ob,lattice,lookup,edges,neighbors,den,component,components,nearest,counts,parent,parentEdge,tree,volume:N*V};
}
function kernel(g,x,y,z,r,component=null){
 const [dx,dy,dz]=[g.dx,g.dy,g.dz],B=g.B;
 const i0=Math.max(0,Math.floor((x-r-B.minX)/dx)),i1=Math.min(g.nx-1,Math.floor((x+r-B.minX)/dx));
 const j0=Math.max(0,Math.floor((y-r-B.minY)/dy)),j1=Math.min(g.ny-1,Math.floor((y+r-B.minY)/dy));
 const k0=Math.max(0,Math.floor((z-r)/dz)),k1=Math.min(g.nz-1,Math.floor((z+r)/dz));
 let p=[],sum=0;for(let k=k0;k<=k1;k++)for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){let q=g.lookup(i,j,k);if(q<0||(component!==null&&g.component[q]!==component))continue;let d=((g.xs[q]-x)**2+(g.ys[q]-y)**2+(g.zs[q]-z)**2)/(r*r);if(d>1)continue;const w=(1-d)**2;p.push([q,w]);sum+=w;}
 return sum?p.map(([i,w])=>[i,w/sum]):[];
}
function probeKernel(g,x,y,z){let q=g.nearest(x,y,z); if(q<0)return [];let r=Math.max(g.dx,g.dy,g.dz)*1.25,ww=kernel(g,x,y,z,r,g.component[q]);return ww.length?ww:[[q,1]];}
const sample=(field,weights)=>weights.reduce((a,[i,w])=>a+field[i]*w,0);
class Room {
 constructor(plan,opts={}){
  this.p=C.normalize(plan);const check=C.validate(this.p);if(check.errors.length)throw Error(check.errors.join(", "));
  this.opt=options(opts);this.stats=C.stats(this.p);this.g=grid(this.p,this.opt);this.N=this.g.N;this.edges=this.g.edges;
  const A=()=>new Float64Array(this.N),E=()=>new Float64Array(this.edges.length);
  this.T=A();this.W=A();this.tag=A();this.base=A();this.pressure=A();this.div=A();this.out=A();
  this.vel=E();this.mix=E();this.cvel=[A(),A(),A()];this.force=[A(),A(),A()];this.next=[A(),A(),A()];this.speed=A();
  this.motion=null;this.motionEnabled=false;this.stance=this.stats.master;this.tempo=1;this.events=[];
  this.pourQueue=[];this.doorLeft=0;
  let o=this.p.oven,oz=this.p.r2.oven.height;
  this.stove=probeKernel(this.g,o[0],o[1],Math.min(this.p.h-.1,oz+.25));
  const plume=new Map(),g=this.g,q=g.nearest(o[0],o[1],Math.min(this.p.h-.15,oz+.4));
  for(const [h,m] of [[.28,.45],[.65,.35],[1,.20]]){const z=Math.min(this.p.h-.12,oz+h);for(const [i,w] of kernel(g,o[0],o[1],z,Math.max(.7,g.dx*1.6,g.dy*1.6,g.dz*1.6),q>=0?g.component[q]:null))plume.set(i,(plume.get(i)||0)+m*w);}
  const weight=[...plume.values()].reduce((a,b)=>a+b,0);this.plume=weight?[...plume].map(([i,w])=>[i,w/weight]):this.stove;
  this.open=this.p.r2.openings.map(o=>({o,where:probeKernel(this.g,...C.openingPoint(this.p,o,Math.max(.15,this.g.dx/2)))}));
  this.vent=this.open.filter(x=>x.o.kind==="inlet"||x.o.kind==="outlet");
  this.door=this.open.filter(x=>x.o.kind==="door");
  this.windows=this.open.filter(x=>x.o.kind==="window");
  this.probes=this.stats.seatList.map(s=>({...s,valid:s.head<this.p.h,weights:s.head<this.p.h?probeKernel(this.g,s.x,s.y,s.head):[]}));
  this.reset();
 }
 reset(){
  const o=this.opt,g=this.g;
  for(let i=0;i<this.N;i++){this.base[i]=o.floorTemp+(o.airTemp-o.floorTemp)*(g.zs[i]/this.p.h)**.8;this.T[i]=this.base[i];this.W[i]=Math.min(o.baseVapor,satDensity(this.T[i]));}
  this.tag.fill(0);this.vel.fill(0);this.pressure.fill(0);this.div.fill(0);this.speed.fill(0);for(const v of this.cvel)v.fill(0);
  this.t=0;this.pourQueue=[];this.doorLeft=0;this.motionEnabled=false;this.motionStart=0;this.pourAt=null;this.events=[];this.flow={q:0,netForce:[0,0,0],groups:[]};this.projectionResidual=0;this.maxTreeCorrection=0;this.preProjectionResidual=0;this.limiterHits=0;this.droppedForce=0;this.forceTotal=0;this.maxVaporPartial=0;this.totalSteps=0;this.maxCourant=0;
  this.budget={initial:this.mass(),poured:0,evaporated:0,notVaporized:0,ventNet:0,wallRemoved:0,condensed:0};this.energy={heater:0,vaporSensible:0,bulkCondensation:0,restore:0,vent:0,window:0};
  this.history=this.probes.map(p=>{const f=this.readProbe(p);return {id:p.id,baseline:f?.flux.total??null,peak:f?.flux.total??null,peakDry:f?.flux.dryEquivalent??null,arrival:null,vaporArrival:null,aboveSeconds:0,excessDose:0,heatHold:0,vaporHold:0};});
 }
 mass(){let m=0;for(let i=0;i<this.N;i++)m+=this.W[i]*this.g.V;return m;}
 tagMass(){let m=0;for(const x of this.tag)m+=x*this.g.V;return m;}
 setMotion(profile,{stance=this.stance,tempo=1,gain=this.opt.forceGain}={}){
  if(profile&&(!stance||!C.inside(this.p.pts,stance.x,stance.y)))throw Error("Select an interior master stance");
  this.motion=profile;this.stance=stance;this.tempo=clamp(tempo,.75,1.25);this.gain=clamp(gain,0,2);this.motionStart=this.t;this.motionEnabled=!!profile;
 }
 stopMotion(){this.motionEnabled=false;}
 pour(ml,fraction=this.opt.flashFraction,seconds=this.opt.flashSeconds){
  if(!Number.isFinite(ml)||ml<=0||ml>3000||!Number.isFinite(fraction)||fraction<0||fraction>1||!Number.isFinite(seconds)||seconds<.5||seconds>30)throw Error("Invalid scenario pour");
  // 1 ml ~ 1 g, room-temperature liquid. A scenario input, not a recommended amount.
  let kg=ml/1000;this.pourQueue.push({remaining:kg*fraction,rate:kg*fraction/seconds});
  this.budget.poured+=kg;this.budget.notVaporized+=kg*(1-fraction);if(this.pourAt===null)this.pourAt=this.t;
  this.events.push({time:this.t,kind:"pour",ml,fraction,seconds});
 }
 openDoor(seconds=10){if(!this.door.length)throw Error("No door location in this cabin");if(!Number.isFinite(seconds)||seconds<=0||seconds>60)throw Error("Invalid door duration");this.doorLeft=seconds;this.events.push({time:this.t,kind:"door",seconds});}
 cellVelocity(){
  const {cvel,edges,vel,speed,N,g}=this;for(const a of cvel)a.fill(0);
  for(let i=0;i<edges.length;i++){const e=edges[i],u=vel[i];cvel[e.axis][e.a]+=u;cvel[e.axis][e.b]+=u;}
  for(let i=0;i<N;i++){for(let k=0;k<3;k++)cvel[k][i]/=g.counts[k][i]||1;speed[i]=Math.hypot(cvel[0][i],cvel[1][i],cvel[2][i]);}
 }
 // Spatially distributed force with explicit downstream broadening. Re-normalize only within
 // each kernel. Missing/blocked kernel weight is dropped, not teleported out to arbitrary neighbours.
 deposit(groups){
  const g=this.g,o=this.opt,p=this.p,fs=this.force;
  for(let a of fs)a.fill(0);let lost=0,total=0;
  for(const a of groups){const M=Math.hypot(a.fx,a.fy,a.fz);if(M<1e-8)continue;total+=M;
   if(a.z<0||a.z>=p.h||!C.inside(p.pts,a.x,a.y)||C.ovenContains(p,[a.x,a.y])&&a.z<p.r2.oven.height){lost+=M;continue;}
   const q=g.nearest(a.x,a.y,a.z);if(q<0){lost+=M;continue;}const u=[a.fx/M,a.fy/M,a.fz/M],local=this.cvel[0][q]*u[0]+this.cvel[1][q]*u[1]+this.cvel[2][q]*u[2];
   const patchSpeed=Math.max(.2,a.q/Math.max(.001,a.a)),rel=clamp(1-local/patchSpeed,0,1.3)**2;
   for(const [s,w] of [[0,.60],[.5,.27],[1,.13]]){
    const l=o.jetLength*s,x=a.x+u[0]*l,y=a.y+u[1]*l,z=a.z+u[2]*l;
    if(z<0||z>=p.h||!C.inside(p.pts,x,y)||(C.ovenContains(p,[x,y])&&z<p.r2.oven.height)){lost+=M*w;continue;}
    const r=Math.max(o.jetRadius,Math.max(g.dx,g.dy,g.dz)*.95)+.25*l;
    const entries=kernel(g,x,y,z,r,g.component[q]);
    if(!entries.length){lost+=M*w;continue;}
    for(const [i,k] of entries){fs[0][i]+=a.fx*rel*w*k/(rho*g.V);fs[1][i]+=a.fy*rel*w*k/(rho*g.V);fs[2][i]+=a.fz*rel*w*k/(rho*g.V);}
   }
  }
  this.droppedForce+=lost;this.forceTotal+=total;return total?lost/total:0;
 }
 project(){
  const {g,edges,vel,pressure:p,div}=this;div.fill(0);p.fill(0);
  for(let i=0;i<edges.length;i++){let e=edges[i],q=vel[i]*e.A;div[e.a]+=q;div[e.b]-=q;}
  for(let it=0;it<this.opt.pressureIterations;it++){ // alternating GS ordering, Neumann closed boundary
   for(let ii=0;ii<g.N;ii++){let a=it%2?g.N-1-ii:ii,dd=g.den[a];if(!dd)continue;let s=0;for(const [b,w] of g.neighbors[a])s+=p[b]*w;p[a]=(s-div[a])/dd;}
  }
  div.fill(0);for(let i=0;i<edges.length;i++){let e=edges[i];vel[i]-=(p[e.b]-p[e.a])/e.d;let q=vel[i]*e.A;div[e.a]+=q;div[e.b]-=q;}
  let pre=0;for(const a of div)pre=Math.max(pre,Math.abs(a)/g.V);this.preProjectionResidual=pre;
  // Correct the small residual on a spanning tree (exact volume balance; numerical not physical).
  for(let j=g.tree.length-1;j>=0;j--){const a=g.tree[j],b=g.parent[a];if(b<0)continue;const i=g.parentEdge[a],e=edges[i],corr=(e.a===a?-1:1)*div[a]/e.A;vel[i]+=corr;div[b]+=div[a];div[a]=0;this.maxTreeCorrection=Math.max(this.maxTreeCorrection,Math.abs(corr));}
  let max=0;for(const a of div)max=Math.max(max,Math.abs(a)/g.V);this.projectionResidual=max;return max;
 }
 transport(dt){
  const {g,edges,vel,mix,out,T,W,tag,speed,opt}=this;out.fill(0);
  for(let i=0;i<edges.length;i++){const e=edges[i],q=vel[i]*e.A,k=opt.eddy+opt.eddySpeed*(speed[e.a]+speed[e.b])/2,df=mix[i]=k*e.g;out[e.a]+=Math.max(q,0)+df;out[e.b]+=Math.max(-q,0)+df;}
  let max=0;for(const a of out)max=Math.max(max,a*dt/g.V);this.maxCourant=Math.max(this.maxCourant,max);
  const ns=Math.max(1,Math.ceil(max/.72)),fac=dt/ns/g.V;
  if(ns>50)throw Error("Transport timestep bound exceeded");
  const [dT,dW,dP]=this.next;
  for(let n=0;n<ns;n++){
   dT.fill(0);dW.fill(0);dP.fill(0);
   for(let i=0;i<edges.length;i++){let {a,b,A}=edges[i],q=vel[i]*A,df=mix[i],u=q>=0?a:b;
    let t=(q*T[u]+df*(T[a]-T[b]))*fac,w=(q*W[u]+df*(W[a]-W[b]))*fac,p=(q*tag[u]+df*(tag[a]-tag[b]))*fac;
    dT[a]-=t;dT[b]+=t;dW[a]-=w;dW[b]+=w;dP[a]-=p;dP[b]+=p;
   }
   for(let i=0;i<g.N;i++){T[i]+=dT[i];W[i]+=dW[i];tag[i]+=dP[i];}
  }
 }
 exchange(entries,Q,dt){ // local balanced scalar exchange, not through-flow CFD
  if(!entries.length||Q<=0)return;const {opt,g,T,W,tag,budget,energy}=this;
  for(const [i,w] of entries){let f=1-Math.exp(-Q*dt*w/g.V),dW=(opt.ambientVapor-W[i])*f,dT=(opt.ambientTemp-T[i])*f;
   W[i]+=dW;tag[i]*=1-f;T[i]+=dT;budget.ventNet+=dW*g.V;energy.vent+=dT*rho*cp*g.V;}
 }
 sources(dt){
  const {opt:o,g,T,W,tag,budget:b,energy:E}=this;
  for(let i=0;i<g.N;i++){
   let dT=(this.base[i]-T[i])*(1-Math.exp(-dt/o.thermalTau));T[i]+=dT;E.restore+=dT*rho*cp*g.V;
   const remove=Math.max(0,W[i]-o.ambientVapor)*(1-Math.exp(-dt/o.vaporTau));if(remove>0){tag[i]*=(1-remove/W[i]);W[i]-=remove;b.wallRemoved+=remove*g.V;}
  }
  const heatJ=this.p.kw*1000*o.heaterFraction*dt;
  for(const [i,w] of this.stove){T[i]+=heatJ*w/(rho*cp*g.V);E.heater+=heatJ*w;}
  let inject=0;for(const p of this.pourQueue){const m=Math.min(p.remaining,p.rate*dt);p.remaining-=m;inject+=m;}this.pourQueue=this.pourQueue.filter(p=>p.remaining>1e-10);
  if(inject>0){for(const [i,w] of this.plume){const dm=inject*w;W[i]+=dm/g.V;tag[i]+=dm/g.V;b.evaporated+=dm;let j=dm*1850*(100-T[i]);T[i]+=j/(rho*cp*g.V);E.vaporSensible+=j;}}
  const ACH=this.p.r2.ach,Q=ACH*g.volume/3600;
  if(this.vent.length)for(const v of this.vent)this.exchange(v.where,Q/this.vent.length,dt);
  else if(Q){ // location unknown: spatially uniform scalar turnover
   const f=1-Math.exp(-ACH*dt/3600);for(let i=0;i<g.N;i++){let dw=(o.ambientVapor-W[i])*f,dT=(o.ambientTemp-T[i])*f;W[i]+=dw;tag[i]*=1-f;T[i]+=dT;b.ventNet+=dw*g.V;E.vent+=dT*rho*cp*g.V;}
  }
  if(this.doorLeft>0){const t=Math.min(dt,this.doorLeft);for(const d of this.door)this.exchange(d.where,o.doorACH*g.volume/3600/this.door.length,t);this.doorLeft=Math.max(0,this.doorLeft-dt);}
  for(const x of this.windows){let UA=o.windowU*x.o.width*x.o.height;for(const [i,w] of x.where){let dT=(o.ambientTemp-T[i])*(1-Math.exp(-UA*w*dt/(rho*cp*g.V)));T[i]+=dT;E.window+=dT*rho*cp*g.V;}}
  // Local bulk saturation: solve equilibrium with retained latent heat (not a wall sink).
  for(let i=0;i<g.N;i++){
   if(W[i]>satDensity(T[i])){let a=0,b0=W[i];for(let j=0;j<24;j++){let m=(a+b0)/2;if(W[i]-m>satDensity(T[i]+Lv*m/(rho*cp)))a=m;else b0=m;}
    let c=(a+b0)/2;if(c>0){tag[i]*=1-c/W[i];W[i]-=c;T[i]+=Lv*c/(rho*cp);b.condensed+=c*g.V;E.bulkCondensation+=c*g.V*Lv;}
   }
   this.maxVaporPartial=Math.max(this.maxVaporPartial,W[i]*Rv*(T[i]+273.15)/atm);
   if(!Number.isFinite(T[i])||!Number.isFinite(W[i])||W[i]<-1e-9||tag[i]<-1e-9||T[i]<-50||T[i]>280)throw Error("Outside educational solver bounds; reduce scenario input.");
  }
 }
 step(dt=this.opt.dt){
  if(!Number.isFinite(dt)||dt<=0||dt>this.opt.dt+1e-8)throw Error("step dt outside bound");
  const {opt:o,g,edges,vel,T,W,force,cvel}=this;
  this.cellVelocity();
  this.flow=this.motionEnabled?F.sample(this.motion,this.t-this.motionStart,{x:this.stance.x,y:this.stance.y,yaw:this.stance.yaw,tempo:this.tempo,gain:this.gain}):{groups:[],q:0,netForce:[0,0,0]};
  this.deposit(this.flow.groups);
  // Cell velocity -> face smoothing approximates momentum diffusion; no turbulence closure/RANS.
  for(let i=0;i<edges.length;i++){
   const e=edges[i],a=e.a,b=e.b,k=e.axis;
   let buoy=0;if(k===2){
    // Relative to the pre-infusion stratification/humidity, a Boussinesq-like relaxation.
    const deltaT=(T[a]+T[b]-this.base[a]-this.base[b])/2,deltaW=(W[a]+W[b])/2-o.baseVapor;
    buoy=o.buoyancy*9.81*(deltaT/(o.airTemp+273.15)+.61*deltaW/rho);
   }
   const push=(force[k][a]+force[k][b])/2,drag=o.drag+(g.ob[a]+g.ob[b])*.7;
   const smooth=(cvel[k][a]+cvel[k][b])/2;
   let u=(vel[i]+dt*(push+buoy)+(smooth-vel[i])*Math.min(.2,dt*.8))*Math.exp(-drag*dt);
   if(Math.abs(u)>4){u=clamp(u,-4,4);this.limiterHits++;}
   vel[i]=u;
  }
  this.project();this.cellVelocity();this.transport(dt);this.sources(dt);this.t+=dt;this.totalSteps++;
  this.updateMetrics(dt);
 }
 advance(seconds){if(!Number.isFinite(seconds)||seconds<0||seconds>600)throw Error("Invalid advance");let n=Math.floor(seconds/this.opt.dt+1e-8);for(let i=0;i<n;i++)this.step();let r=seconds-n*this.opt.dt;if(r>1e-7)this.step(r);return this;}
 readProbe(p){if(!p.weights.length)return null;const t=sample(this.T,p.weights),w=sample(this.W,p.weights),u=sample(this.speed,p.weights),tag=sample(this.tag,p.weights);return {T:t,W:w,speed:u,tag,flux:skin(t,w,u,this.opt)};}
 updateMetrics(dt){
  for(let i=0;i<this.probes.length;i++){const p=this.probes[i],m=this.history[i],f=this.readProbe(p);if(!f)continue;
   m.peak=Math.max(m.peak,f.flux.total);m.peakDry=Math.max(m.peakDry,f.flux.dryEquivalent);
   const ex=Math.max(0,f.flux.total-m.baseline);m.excessDose+=ex*dt;if(ex>=this.opt.arrivalHeat){m.aboveSeconds+=dt;m.heatHold+=dt;}else m.heatHold=0;
   if(f.tag>=this.opt.arrivalVapor)m.vaporHold+=dt;else m.vaporHold=0;
   if(m.arrival===null&&m.heatHold+1e-9>=this.opt.holdSeconds)m.arrival=Math.max(0,this.t-m.heatHold);
   if(this.pourAt!==null&&m.vaporArrival===null&&m.vaporHold+1e-9>=this.opt.holdSeconds)m.vaporArrival=Math.max(0,this.t-m.vaporHold-this.pourAt);
  }
 }
 report(){
  const guests=this.probes.map((p,i)=>({...p,weights:undefined,current:this.readProbe(p),...this.history[i]}));let valid=guests.filter(g=>g.current);
  const bench={};for(const g of valid){let r=bench[g.row]||(bench[g.row]={row:g.row,count:0,arrived:0,vaporArrived:0,peak:0,time:null,vaporTime:null,dose:0,above:0});
   r.count++;r.peak=Math.max(r.peak,g.peak);r.dose+=g.excessDose;r.above+=g.aboveSeconds;
   if(g.arrival!==null){r.arrived++;r.time=r.time===null?g.arrival:Math.min(r.time,g.arrival);}if(g.vaporArrival!==null){r.vaporArrived++;r.vaporTime=r.vaporTime===null?g.vaporArrival:Math.min(r.vaporTime,g.vaporArrival);}}
  const total=valid.reduce((s,g)=>s+g.excessDose,0),ss=valid.reduce((s,g)=>s+g.excessDose**2,0),spread=ss>1e-9?total*total/(valid.length*ss):null;
  const b={...this.budget,mass:this.mass(),tagMass:this.tagMass(),pending:this.pourQueue.reduce((a,p)=>a+p.remaining,0)};
  b.massError=b.mass-(b.initial+b.evaporated+b.ventNet-b.wallRemoved-b.condensed);
  b.pourError=b.poured-b.evaporated-b.notVaporized-b.pending;
  return {time:this.t,guests,benches:Object.values(bench).sort((a,b)=>a.row-b.row),spread,energy:{...this.energy},budget:b,grid:{nx:this.g.nx,ny:this.g.ny,nz:this.g.nz,cells:this.N,volume:this.g.volume,geometricVolume:this.stats.volume,dx:this.g.dx,dy:this.g.dy,dz:this.g.dz,components:this.g.components},source:this.motion?{id:this.motion.id,variant:this.motion.variant,provenance:this.motion.provenance,active:this.motionEnabled,q:this.flow.q,netForce:this.flow.netForce,droppedForceFraction:this.forceTotal?this.droppedForce/this.forceTotal:0}:null,diagnostics:{projectionResidual:this.projectionResidual,preProjectionResidual:this.preProjectionResidual,maxTreeCorrection:this.maxTreeCorrection,maxCourant:this.maxCourant,limiterHits:this.limiterHits,maxVaporPartial:this.maxVaporPartial}};
 }
 slice(axis="z",value=this.p.h-.4){ // horizontal or vertical section along exact grid; mask preserved
  const g=this.g,axisId={x:0,y:1,z:2}[axis];if(axisId===undefined)throw Error("bad slice");
  const ij=[g.nx,g.ny,g.nz],d=[g.dx,g.dy,g.dz],b=[g.B.minX,g.B.minY,0],k=clamp(Math.floor((value-b[axisId])/d[axisId]),0,ij[axisId]-1),A=[0,1,2].filter(a=>a!==axisId),w=ij[A[0]],h=ij[A[1]],rows=[];
  for(let j=0;j<h;j++){const row=[];for(let i=0;i<w;i++){let loc=[0,0,0];loc[axisId]=k;loc[A[0]]=i;loc[A[1]]=j;const q=g.lookup(...loc);row.push(q<0?null:{T:this.T[q],W:this.W[q],tag:this.tag[q],u:this.cvel[A[0]][q],v:this.cvel[A[1]][q]});}rows.push(row);}
  return {rows,w,h,axis,value:b[axisId]+(k+.5)*d[axisId],width:w*d[A[0]],height:h*d[A[1]],origin:[b[A[0]],b[A[1]]],axes:A};
 }
}
return {Room,DEFAULT,satPressure,satDensity,dewPoint,skin,options};
});
