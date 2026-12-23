/* Aufguss-Labor — 2D cross-section of a sauna cabin: air flow, heat, vapour, felt heat.
   Stable-fluids style solver (semi-Lagrangian advection + Jacobi pressure projection) on a
   coarse grid. Educational model, tuned loosely against wall-sensor readings; NOT validated
   CFD and NOT safety advice. UMD: browser global AufgussLabor or require(). */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.AufgussLabor=api;})(typeof window!=="undefined"?window:globalThis,function(){
"use strict";
const Rv=461.5,Lv=2.2564e6,cp=1007,atm=101325,G=9.81;
const clamp=(x,a,b)=>x<a?a:x>b?b:x;
function psat(t){ // Pa, Magnus-type fit, good to ~1% from 0 to 120 °C
 return 610.94*Math.exp(17.625*t/(t+243.04));}
function dewPoint(pv){if(pv<=1)return -40;const a=Math.log(pv/610.94);return 243.04*a/(17.625-a);}
const ratio=p=>.622*clamp(p,0,atm*.95)/(atm-clamp(p,0,atm*.95));
/** Heat flow into skin, W/m². t °C, q vapour g/m³, speed m/s. Same idea as physics2.skin(). */
function skinFlux(t,q,speed,skinT=37){
 const h=5+7*Math.sqrt(Math.max(0,speed)),pv=q/1000*Rv*(t+273.15);
 const conv=h*(t-skinT),lat=Lv*h/cp*Math.max(0,ratio(pv)-ratio(psat(skinT)));
 return {h,conv,lat,total:conv+lat,dew:dewPoint(pv)};
}
function rh(t,q){return 100*q/1000*Rv*(t+273.15)/psat(t);}
function vapourFor(t,rhPct){return rhPct/100*psat(t)/(Rv*(t+273.15))*1000;}

const DEFAULT={W:5,H:2.7,depth:3,nx:100,ny:54,
 tFloor:42,tCeil:88,profileExp:.75,rhStart:12.8,sensorX:2.0,sensorY:1.6,
 thermalTau:110,vapourTau:170,airDrag:.15,pressureIters:40,
 ladle:.3,flashSeconds:3.5,steamTemp:104,plume:22,towelGrip:9,towelReach:.2,people:12,skinArea:1.8};

function createSim(o={}){
 const P={...DEFAULT,...o},NX=P.nx,NY=P.ny,dx=P.W/NX,N=NX*NY;
 const id=(i,j)=>i+j*NX;
 const f=()=>new Float32Array(N);
 let u=f(),v=f(),u0=f(),v0=f(),T=f(),T0=f(),Q=f(),Q0=f(),p=f(),div=f(),drag=f();
 const solid=new Uint8Array(N),Tp=new Float32Array(NY);
 for(let j=0;j<NY;j++)Tp[j]=P.tFloor+(P.tCeil-P.tFloor)*Math.pow((j+.5)/NY,P.profileExp);
 // Geometry (metres, y up). Stove left, three bench tiers right.
 const stove={x0:.25,x1:.95,y1:.85};
 const tiers=[{x0:3.0,y:.45},{x0:3.6,y:.9},{x0:4.2,y:1.35}];
 const rect=(x0,x1,y0,y1,fn)=>{for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=(i+.5)*dx,y=(j+.5)*dx;if(x>=x0&&x<x1&&y>=y0&&y<y1)fn(id(i,j));}};
 rect(stove.x0,stove.x1,0,stove.y1,k=>solid[k]=1);
 for(const t of tiers)rect(t.x0,P.W,0,t.y,k=>solid[k]=1);
 // Guests: one per tier, sitting at the front edge. Bodies are porous (drag), not walls.
 const guests=tiers.map((t,n)=>{const x=t.x0+.3;return {n,x,seat:t.y,head:[x-.2,t.y+.78],chest:[x-.3,t.y+.42],headPos:[x-.02,t.y+.78],flux:0,headFlux:0,air:0,dew:0,speed:0,rh:0,peak:0,dose:0};});
 for(const g of guests){rect(g.x-.17,g.x+.15,g.seat,g.seat+.62,k=>drag[k]=2.5);rect(g.headPos[0]-.1,g.headPos[0]+.1,g.headPos[1]-.12,g.headPos[1]+.12,k=>drag[k]=2.5);}
 // The guests are the big heat sink: each 2D guest stands for a row of people along the depth.
 const body=[];for(let k=0;k<N;k++)if(drag[k]>0&&!solid[k])body.push(k);
 const areaPerCell=P.people*P.skinArea/Math.max(1,body.length);
 const qBase=vapourFor(P.tFloor+(P.tCeil-P.tFloor)*Math.pow(P.sensorY/P.H,P.profileExp),P.rhStart);
 function reset(){u.fill(0);v.fill(0);p.fill(0);
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=id(i,j);T[k]=Tp[j];Q[k]=qBase;}
  S.time=0;S.pours=[];S.poured=0;S.vapour=0;S.condensed=0;for(const g of guests){g.peak=0;g.dose=0;}}
 // Bilinear sample that only uses fluid cells.
 function sample(F,x,y){
  let fx=x/dx-.5,fy=y/dx-.5;fx=clamp(fx,0,NX-1.001);fy=clamp(fy,0,NY-1.001);
  const i=fx|0,j=fy|0,a=fx-i,b=fy-j;let s=0,w=0;
  const add=(ii,jj,ww)=>{const k=id(ii,jj);if(!solid[k]&&ww>0){s+=F[k]*ww;w+=ww;}};
  add(i,j,(1-a)*(1-b));add(i+1,j,a*(1-b));add(i,j+1,(1-a)*b);add(i+1,j+1,a*b);
  return w>1e-6?s/w:NaN;
 }
 function sampleOr(F,x,y,fb){const r=sample(F,x,y);return r===r?r:fb;}
 function advect(dst,src,dt){
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=id(i,j);if(solid[k]){dst[k]=src[k];continue;}
   const x=(i+.5)*dx-dt*u[k],y=(j+.5)*dx-dt*v[k];dst[k]=sampleOr(src,x,y,src[k]);}
 }
 function project(){
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=id(i,j);if(solid[k]){div[k]=0;continue;}
   const uR=i<NX-1&&!solid[k+1]?u[k+1]:-u[k],uL=i>0&&!solid[k-1]?u[k-1]:-u[k];
   const vT=j<NY-1&&!solid[k+NX]?v[k+NX]:-v[k],vB=j>0&&!solid[k-NX]?v[k-NX]:-v[k];
   div[k]=-.5*dx*(uR-uL+vT-vB);}
  for(let it=0;it<P.pressureIters;it++){
   for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=id(i,j);if(solid[k])continue;
    const pc=p[k],pr=i<NX-1&&!solid[k+1]?p[k+1]:pc,pl=i>0&&!solid[k-1]?p[k-1]:pc,
     pt=j<NY-1&&!solid[k+NX]?p[k+NX]:pc,pb=j>0&&!solid[k-NX]?p[k-NX]:pc;
    p[k]=(div[k]+pr+pl+pt+pb)*.25;}
  }
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=id(i,j);if(solid[k]){u[k]=v[k]=0;continue;}
   const pc=p[k],pr=i<NX-1&&!solid[k+1]?p[k+1]:pc,pl=i>0&&!solid[k-1]?p[k-1]:pc,
    pt=j<NY-1&&!solid[k+NX]?p[k+NX]:pc,pb=j>0&&!solid[k-NX]?p[k-NX]:pc;
   u[k]-=.5*(pr-pl)/dx;v[k]-=.5*(pt-pb)/dx;}
 }
 // Towel: a segment [a,b] now and [pa,pb] one step ago. Cells near it are pulled to its speed.
 let towel=null,towelPrev=null,grip=1;
 function setTowel(a,b,g=1){towelPrev=towel;towel={a,b};grip=g;}
 function applyTowel(dt){
  if(!towel||!towelPrev)return;const K=10,r=P.towelReach;
  for(let s=0;s<=K;s++){const t=s/K;
   const x=towel.a[0]+(towel.b[0]-towel.a[0])*t,y=towel.a[1]+(towel.b[1]-towel.a[1])*t;
   const px=towelPrev.a[0]+(towelPrev.b[0]-towelPrev.a[0])*t,py=towelPrev.a[1]+(towelPrev.b[1]-towelPrev.a[1])*t;
   let vx=(x-px)/dt,vy=(y-py)/dt;const sp=Math.hypot(vx,vy);if(sp>14){vx*=14/sp;vy*=14/sp;}
   const i0=Math.max(0,((x-r)/dx)|0),i1=Math.min(NX-1,((x+r)/dx)|0),j0=Math.max(0,((y-r)/dx)|0),j1=Math.min(NY-1,((y+r)/dx)|0);
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=id(i,j);if(solid[k])continue;
    const d=Math.hypot((i+.5)*dx-x,(j+.5)*dx-y);if(d>r)continue;
    const w=clamp(dt*P.towelGrip*grip*(1-d/r),0,.9);u[k]+=(vx-u[k])*w;v[k]+=(vy-v[k])*w;}
  }
 }
 function pour(litres=P.ladle){S.pours.push({t:S.time,left:litres*1000});S.poured+=litres;}
 const cellVol=dx*dx*P.depth;
 const stoveTop=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=(i+.5)*dx,y=(j+.5)*dx;if(x>stove.x0+.05&&x<stove.x1-.05&&y>stove.y1&&y<stove.y1+.15)stoveTop.push(id(i,j));}
 function step(dt){
  // sources
  let steam=0;for(const s of S.pours){const rate=Math.min(s.left,dt*1000*P.ladle/P.flashSeconds*1.6);s.left-=rate;steam+=rate;}
  S.pours=S.pours.filter(s=>s.left>1e-3);S.steaming=steam/dt;
  for(const k of stoveTop){if(steam>0){Q[k]+=steam/(stoveTop.length*cellVol);T[k]+=(P.steamTemp-T[k])*Math.min(1,dt*3);}
   else{const j=(k/NX)|0;T[k]+=(Tp[j]+P.plume-T[k])*Math.min(1,dt*.8);}}
  // forces: buoyancy relative to the resting profile, so the calm room stays calm
  const sdecay=Math.exp(-dt*P.airDrag);
  for(let j=0;j<NY;j++){const tp=Tp[j];for(let i=0;i<NX;i++){const k=id(i,j);if(solid[k])continue;
   const b=G*((T[k]-tp)/(tp+273.15)+.608*(Q[k]-qBase)/1000);
   v[k]+=dt*b;const dd=Math.exp(-dt*drag[k]);u[k]*=sdecay*dd;v[k]*=sdecay*dd;}}
  applyTowel(dt);
  // advect momentum, project, advect scalars
  let t;advect(u0,u,dt);advect(v0,v,dt);t=u;u=u0;u0=t;t=v;v=v0;v0=t;
  project();
  advect(T0,T,dt);advect(Q0,Q,dt);t=T;T=T0;T0=t;t=Q;Q=Q0;Q0=t;
  // relaxation: heater/walls hold the profile, ventilation + condensation remove vapour
  const aT=dt/P.thermalTau;
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=id(i,j);if(solid[k])continue;T[k]+=(Tp[j]-T[k])*aT;}
  // Skin takes heat (convection) and vapour (condensation) out of the air around the guests.
  const C=1.0*cp*cellVol;let cond=0;S.bodyHeat=0;
  for(const k of body){const sp=Math.hypot(u[k],v[k]),fl=skinFlux(T[k],Q[k],sp);
   const a=1-Math.exp(-fl.h*areaPerCell/C*dt);S.bodyHeat+=fl.total*areaPerCell;T[k]+=(37-T[k])*a;
   if(fl.lat>0){const g=Math.min((Q[k]-qBase)*cellVol,fl.lat/Lv*areaPerCell*dt*1000);if(g>0){Q[k]-=g/cellVol;cond+=g;}}}
  S.vapour=Math.max(0,S.vapour-cond);S.condensed+=cond;
  // Vapour bookkeeping: semi-Lagrangian advection is not conservative, so the excess vapour
  // field is rescaled to the budget: what was poured minus what ventilation/condensation removed.
  S.vapour=(S.vapour+steam)*Math.exp(-dt/P.vapourTau);
  let ex=0;for(let k=0;k<N;k++)if(!solid[k])ex+=(Q[k]-qBase)*cellVol;
  if(ex>1&&S.vapour>0){const fac=S.vapour/ex;for(let k=0;k<N;k++)if(!solid[k])Q[k]=qBase+(Q[k]-qBase)*fac;}
  S.time+=dt;
  for(const g of guests){const at=([x,y])=>{const tt=sampleOr(T,x,y,Tp[(y/dx)|0]),qq=sampleOr(Q,x,y,qBase),sp=Math.hypot(sampleOr(u,x,y,0),sampleOr(v,x,y,0));return {tt,qq,sp,fl:skinFlux(tt,qq,sp)};};
   const h=at(g.head),c=at(g.chest);g.headFlux=h.fl.total;g.flux=.6*h.fl.total+.4*c.fl.total;g.air=h.tt;g.dew=h.fl.dew;g.speed=h.sp;g.rh=rh(h.tt,h.qq);
   g.peak=Math.max(g.peak,g.flux);g.dose+=Math.max(0,g.flux-300)*dt/1000;}
 }
 function sensor(x=S.sensorPos[0],y=S.sensorPos[1]){const t=sampleOr(T,x,y,NaN),q=sampleOr(Q,x,y,qBase);return {t,rh:rh(t,q),dew:dewPoint(q/1000*Rv*(t+273.15))};}
 function meanRH(){let s=0,n=0;for(let k=0;k<N;k++)if(!solid[k]){s+=rh(T[k],Q[k]);n++;}return s/n;}
 const S={P,NX,NY,dx,N,id,solid,drag,Tp,qBase,stove,tiers,guests,time:0,pours:[],poured:0,vapour:0,condensed:0,bodyHeat:0,steaming:0,sensorPos:[P.sensorX,P.sensorY],
  get u(){return u;},get v(){return v;},get T(){return T;},get Q(){return Q;},
  reset,step,pour,setTowel,sample:(F,x,y)=>sampleOr(F,x,y,0),sensor,meanRH};
 reset();return S;
}
/* Waving techniques: hand path + towel direction as a function of time. Returns towel segment and grip.
   xm = where the sauna master stands. Grip is lower on the return stroke (towel turned edge-on). */
const TECHNIQUES={
 faecheln(t,xm){const w=2*Math.PI/1.3,ph=Math.sin(w*t),fwd=Math.cos(w*t)>0;
  const hx=xm+.42*ph,hy=1.95;const lean=.45*ph;return {a:[hx,hy],b:[hx+.85*Math.sin(lean),hy-.85*Math.cos(lean)],grip:fwd?1:.08,hand:[hx,hy]};},
 propeller(t,xm){const ang=t*2*Math.PI/.85,cx=xm,cy=2.0,L=.55;
  return {a:[cx-L*Math.cos(ang),cy-L*Math.sin(ang)],b:[cx+L*Math.cos(ang),cy+L*Math.sin(ang)],grip:.7,hand:[cx,cy]};},
 abschlagen(t,xm){const T=2.2,s=(t%T)/T;let ang;let g;
  if(s<.55){ang=Math.PI*.62-Math.PI*.12*(s/.55);g=.15;} // lift slowly, towel up behind
  else if(s<.7){const e=(s-.55)/.15;ang=Math.PI*.5-Math.PI*.78*e*e*(3-2*e);g=1;} // slam forward-down to the guests
  else{ang=-Math.PI*.28+Math.PI*.9*((s-.7)/.3);g=.15;}
  const hx=xm+.25,hy=1.7;return {a:[hx,hy],b:[hx+1.0*Math.cos(ang),hy+1.0*Math.sin(ang)],grip:g,hand:[hx,hy]};},
 ruhe(t,xm){const hx=xm+.15,hy=1.2;return {a:[hx,hy],b:[hx+.05,hy-.75],grip:0,hand:[hx,hy]};}
};
/* Readings Michael asked to compare with: read off the sensor overlay in Bogdan Albu's
   "Sauna Aufguss Show | Full Freestyle Performance" (Flow Aufguss Academy, GusBox Freestyle 2026).
   [overlay time s, °C, % rel. humidity]. Read by eye from paused frames — about ±0.5 %. */
const BOGDAN=[[10,73.3,12.8],[80,73.1,18.4],[150,73.6,20.6],[230,73.5,17.5],[310,73.0,21.3],[401,72.7,22.2],[460,72.3,21.4],[530,72.2,23.7],[610,72.5,26.9],[690,72.2,24.5]];
/* A 12-minute, three-round plan shaped like his show: several ladles per round, waving between. */
const BOGDAN_PLAN={duration:720,pours:[20,32,44,56,275,287,299,490,502,514,526,538],
 waving:[[90,230,"faecheln"],[330,470,"propeller"],[575,680,"abschlagen"]]};
return {createSim,TECHNIQUES,BOGDAN,BOGDAN_PLAN,skinFlux,rh,psat,dewPoint,vapourFor,DEFAULT};
});
