/* Aufguss Studio R2. Replay-derived patch loads; no network except optional local JSON fetch. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.AufgussTowelFlow=api;})(typeof window!=="undefined"?window:globalThis,function(){
"use strict";
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),mod=(x,m)=>((x%m)+m)%m;
function catalog(data){
 if(!data||data.version!==1||!Array.isArray(data.profiles))throw Error("Unsupported towel flow data");
 const index=new Map(),profiles=data.profiles;
 for(const p of profiles){if(!(p.period>0)||p.frames.length<2||p.frames.some(f=>!f.length||f.some(g=>g.length!==8||!g.every(Number.isFinite))))throw Error("Invalid profile: "+p.id);index.set(p.id+"|"+p.variant,p);}
 return {profiles,sourceRevision:data.sourceRevision,omitted:data.omitted,
  get(id,variant){return index.get(id+"|"+(variant|| (id==="propeller"?"fore":"default")))||null;},
  // No substitution for missing IDs; explicit example can be selected in UI.
  familyExample(f){return f==="sail"?index.get("shovel|default"):f==="spin"?index.get("propeller|fore"):f==="flight"?index.get("family-flight|generic"):null;}};
}
let pending;
function load(url="assets/data/towelflow-v1.json"){if(url!=="assets/data/towelflow-v1.json")return fetch(url).then(r=>{if(!r.ok)throw Error("flow asset "+r.status);return r.json();}).then(catalog);
 return pending||(pending=fetch(url).then(r=>{if(!r.ok)throw Error("flow asset "+r.status);return r.json();}).then(catalog).catch(e=>{pending=null;throw e;}));}
function sample(p,t,opts={}){
 if(!p)return {groups:[],q:0,netForce:[0,0,0],envelope:null};
 const tempo=clamp(Number.isFinite(opts.tempo)?opts.tempo:1,.75,1.25),gain=clamp(Number.isFinite(opts.gain)?opts.gain:1,0,2);
 const yaw=(opts.yaw||0)*Math.PI/180,c=Math.cos(yaw),s=Math.sin(yaw),ox=opts.x||0,oy=opts.y||0;
 const r=mod(t*tempo/p.period,1)*p.frames.length,i=Math.floor(r),f=r-i,a=p.frames[i],b=p.frames[(i+1)%p.frames.length],groups=[];
 let q=0,netForce=[0,0,0];
 for(let k=0;k<a.length;k++){
  const A=a[k],B=b[k]||A,g=A.map((x,j)=>x+(B[j]-x)*f);
  // local right/up/forward -> world floor x/y & height z. yaw + clockwise from floor +y toward +x.
  const kf=tempo*tempo*gain,fx=(c*g[3]+s*g[5])*kf,fy=(-s*g[3]+c*g[5])*kf,fz=g[4]*kf;
  const Q=g[6]*tempo;
  groups.push({x:ox+c*g[0]+s*g[2],y:oy-s*g[0]+c*g[2],z:g[1],fx,fy,fz,q:Q,a:g[7]});
  q+=Q;netForce[0]+=fx;netForce[1]+=fy;netForce[2]+=fz;
 }
 return {groups,q,netForce,envelope:p.envelope,provenance:p.provenance};
}
return {catalog,load,sample};
});
