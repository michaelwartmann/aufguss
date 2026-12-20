/* Aufguss Studio R2 — compatible extension of AufgussPlan v2.
   Plan coordinates [x,y] in floor metres, z = up. No storage side effects here. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.AufgussCabin=api;})(typeof window!=="undefined"?window:globalThis,function(){
"use strict";
const copy=x=>JSON.parse(JSON.stringify(x)),clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),n=(v,d)=>Number.isFinite(+v)&&v!==null&&v!==""?+v:d;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function area(P){return P.reduce((s,p,i)=>{const q=P[(i+1)%P.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2;}
function inside(P,x,y){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
function segDist(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1),0,1);return dist(p,[a[0]+t*dx,a[1]+t*dy]);}
function wall(P,i){const a=P[i],b=P[(i+1)%P.length],L=dist(a,b);if(L<1e-8)throw Error("zero-length wall");const d=[(b[0]-a[0])/L,(b[1]-a[1])/L],s=Math.sign(area(P));return {a,b,L,d,n:[-s*d[1],s*d[0]]};}
function at(w,t,d){return [w.a[0]+w.d[0]*t+w.n[0]*d,w.a[1]+w.d[1]*t+w.n[1]*d];}
function projected(w,p){const x=p[0]-w.a[0],y=p[1]-w.a[1];return [x*w.d[0]+y*w.d[1],x*w.n[0]+y*w.n[1]];}
function key(p){return JSON.stringify([p.pts,p.oven,p.h,p.rows,p.topH,p.kw]);}
function tierDefaults(rows,top){return Array.from({length:rows},(_,i)=>({height:+(top*(i+1)/rows).toFixed(3),depth:.55}));}
function extension(p){
 let e=p.r2&&p.r2.schema===1&&p.r2.legacyKey===key(p)?copy(p.r2):null;
 if(e)return e;
 const rows=clamp(Math.round(n(p.rows,3)),1,4),top=n(p.topH,1.2);
 return {schema:1,legacyKey:key(p),tiers:tierDefaults(rows,top),wallTiers:{},oven:{type:"unknown",width:.54,depth:.54,height:.9},openings:[],ach:2,master:null,stale:!!p.r2};
}
function normalize(p){
 if(!p||!Array.isArray(p.pts))throw Error("no floor plan");
 const q=copy(p);q.v=2;q.pts=q.pts.map(p=>[n(p[0],NaN),n(p[1],NaN),p[2]?1:0]);
 q.h=n(q.h,2.4);q.rows=clamp(Math.round(n(q.rows,3)),1,4);q.topH=n(q.topH,1.2);q.kw=n(q.kw,9);
 q.oven=Array.isArray(q.oven)?[n(q.oven[0],NaN),n(q.oven[1],NaN)]:[NaN,NaN];
 q.r2=extension(q);return q;
}
// Check polygon including collinear touches, before building any grid.
const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function intersects(a,b,c,d){let o=[orient(a,b,c),orient(a,b,d),orient(c,d,a),orient(c,d,b)],ep=1e-8;if(o[0]*o[1]<0&&o[2]*o[3]<0)return true;return Math.abs(o[0])<ep&&segDist(c,a,b)<ep||Math.abs(o[1])<ep&&segDist(d,a,b)<ep||Math.abs(o[2])<ep&&segDist(a,c,d)<ep||Math.abs(o[3])<ep&&segDist(b,c,d)<ep;}
function bounds(P){return {minX:Math.min(...P.map(x=>x[0])),maxX:Math.max(...P.map(x=>x[0])),minY:Math.min(...P.map(x=>x[1])),maxY:Math.max(...P.map(x=>x[1]))};}
function validate(p){
 let E=[],W=[];const P=p.pts||[],e=p.r2||{};
 if(P.length<3||P.length>24||P.some(a=>!a.slice(0,2).every(Number.isFinite)))return {errors:["polygon"],warnings:W};
 const b=bounds(P);
 if(Math.abs(area(P))<.5||b.maxX-b.minX>20||b.maxY-b.minY>20||Math.min(b.maxX-b.minX,b.maxY-b.minY)<.5)E.push("room-dimensions");
 for(let i=0;i<P.length;i++){if(dist(P[i],P[(i+1)%P.length])<.15)E.push("short-wall");for(let j=i+2;j<P.length;j++){if(i===0&&j===P.length-1)continue;if(intersects(P[i],P[(i+1)%P.length],P[j],P[(j+1)%P.length]))E.push("self-intersection");}}
 if(!(p.h>=1.8&&p.h<=5))E.push("ceiling");if(!(p.kw>=0&&p.kw<=150))E.push("stove-power");
 if(!p.oven||!inside(P,...p.oven))E.push("oven-outside");
 const o=e.oven||{},ow=o.width,od=o.depth,oh=o.height;
 if(!(ow>=.2&&ow<=3&&od>=.2&&od<=3&&oh>=.2&&oh<p.h))E.push("oven-dimensions");
 if(p.oven&&Number.isFinite(ow)&&Number.isFinite(od)){
  // conservative circle fully in polygon, also handles a concave notch cutting stove footprint
  if(P.some((a,i)=>segDist(p.oven,a,P[(i+1)%P.length])<Math.hypot(ow/2,od/2)))W.push("oven-near-wall");
 }
 const tierOK=ts=>Array.isArray(ts)&&ts.length>=1&&ts.length<=4&&ts.every((t,i)=>t.height>.1&&t.height<p.h&&t.depth>=.25&&t.depth<=1.2&&(!i||t.height>ts[i-1].height+.05));
 if(!tierOK(e.tiers)||Object.values(e.wallTiers||{}).some(ts=>!tierOK(ts)))E.push("tiers");
 if(!Array.isArray(e.openings)||e.openings.length>16)E.push("openings");
 else for(const a of e.openings){if(!["door","window","inlet","outlet"].includes(a.kind)||!Number.isInteger(a.wall)||a.wall<0||a.wall>=P.length||!(a.t>=0&&a.t<=1)||!(a.width>0&&a.height>.05&&a.z>=0&&a.z+a.height<=p.h+.001)){E.push("opening");continue;}
 const L=dist(P[a.wall],P[(a.wall+1)%P.length]);if(a.t*L-a.width/2<-.001||a.t*L+a.width/2>L+.001)E.push("opening-edge");if(P[a.wall][2]&&a.kind==="door")W.push("door-at-bench");}
 if(!(e.ach>=0&&e.ach<=30))E.push("ach");
 if(e.stale)W.push("legacy-geometry-changed");
 if(e.master&&(![e.master.x,e.master.y,e.master.yaw].every(Number.isFinite)||!inside(P,e.master.x,e.master.y)))E.push("master-outside");
 return {errors:[...new Set(E)],warnings:[...new Set(W)]};
}
function benches(p){
 const out=[];p.pts.forEach((v,i)=>{if(!v[2])return;let w=wall(p.pts,i),ts=(p.r2.wallTiers||{})[i]||p.r2.tiers,d0=0;
 for(let j=ts.length-1;j>=0;j--){const t=ts[j],d1=d0+t.depth;out.push({...w,wall:i,row:j+1,top:j===ts.length-1,h:t.height,d0,d1});d0=d1;}
 });return out;
}
function benchContains(b,p,pad=0){const [t,d]=projected(b,p);return t>=-pad&&t<=b.L+pad&&d>=b.d0-pad&&d<=b.d1+pad;}
function ovenContains(p,xy,pad=0){const o=p.r2.oven;return Math.abs(xy[0]-p.oven[0])<=o.width/2+pad&&Math.abs(xy[1]-p.oven[1])<=o.depth/2+pad;}
function seats(p){
 const out=[],tiers=benches(p);
 for(const b of tiers){const usable=b.L-.4,nn=Math.max(0,Math.floor(usable/.6));for(let i=0;i<nn;i++){
  const q=at(b,.2+(i+.5)*usable/nn,(b.d0+b.d1)/2);
  // At a corner, keep the upper bench. A lower seat underneath it
  // would also generate a heat probe inside the neighbouring tier.
  if(tiers.some(t=>t.wall!==b.wall&&t.h>b.h+.01&&benchContains(t,q,.18)))continue;
  if(!inside(p.pts,...q)||ovenContains(p,q,.22))continue;
  const knees=[q[0]+.33*b.n[0],q[1]+.33*b.n[1]];
  if(out.some(x=>Math.abs(x.seatH-b.h)<.1&&(
   dist([x.x,x.y],q)<.48||dist([x.x+.33*x.n[0],x.y+.33*x.n[1]],knees)<.48)))continue;
  out.push({id:"w"+(b.wall+1)+"-r"+b.row+"-"+(i+1),wall:b.wall,row:b.row,top:b.top,x:q[0],y:q[1],seatH:b.h,head:b.h+.78,n:b.n});
 }}return out;
}
function clearance(p,xy,above=0){
 if(!inside(p.pts,...xy))return -1;let d=Math.min(...p.pts.map((a,i)=>segDist(xy,a,p.pts[(i+1)%p.pts.length])));
 // Distance to the oven box and bench slabs projected to the floor. With `above` (the lowest point the towel reaches),
 // only obstacles that rise into that height count: the stove plus a hand's width, a seated guest's head plus a hand's width.
 // (Claude, R3: a helicopter above 1.5 m passes over the heads on the lower bench, as it does in a real sauna.)
 let o=p.r2.oven;if((o.height||.9)+.15>above){const ox=Math.max(0,Math.abs(xy[0]-p.oven[0])-o.width/2),oy=Math.max(0,Math.abs(xy[1]-p.oven[1])-o.depth/2);d=Math.min(d,Math.hypot(ox,oy));}
 for(const b of benches(p)){if(b.h+.78+.15<=above)continue;const [t,v]=projected(b,xy);d=Math.min(d,Math.hypot(Math.max(0,-t,t-b.L),Math.max(0,b.d0-v,v-b.d1)));}
 return d;
}
function suggestStance(p){
 const b=bounds(p.pts);let best=null;
 for(let y=b.minY+.15;y<b.maxY;y+=.25)for(let x=b.minX+.15;x<b.maxX;x+=.25){const c=clearance(p,[x,y]);if(c>.20&&(!best||c>best.radius))best={x:+x.toFixed(2),y:+y.toFixed(2),radius:c,yaw:0};}
 if(best){const S=seats(p);if(S.length){const a=S.reduce((a,s)=>[a[0]+s.x/S.length,a[1]+s.y/S.length],[0,0]);best.yaw=Math.round(Math.atan2(a[0]-best.x,a[1]-best.y)*180/Math.PI);}}return best;
}
function stats(input){
 const p=normalize(input),v=validate(p);if(v.errors.length)throw Error(v.errors.join(", "));
 const B=benches(p),S=seats(p),A=Math.abs(area(p.pts)),top=B.length?Math.max(...B.map(b=>b.h)):null;
 const master=p.r2.master||suggestStance(p),clear=top===null?null:p.h-top-.9;
 return {area:A,volume:A*p.h,seatList:S,seats:S.length,top,clear,
 reach:S.length?Math.max(...S.map(s=>dist([s.x,s.y],p.oven))):null,
 master,masterReach:master&&S.length?Math.max(...S.map(s=>dist([s.x,s.y],[master.x,master.y]))):null,
 stanceRadius:master?clearance(p,[master.x,master.y]):null,warnings:v.warnings};
}
function fit(input,envelope,stance){
 const p=normalize(input);if(!envelope||!Number.isFinite(envelope.radius)||!Number.isFinite(envelope.high))return {status:"unknown",reasons:["no-motion-envelope"]};
 stance=stance||p.r2.master||suggestStance(p);if(!stance)return {status:"unknown",reasons:["no-stance"]};
 const gap=clearance(p,[stance.x,stance.y],envelope.low)-envelope.radius,ceiling=p.h-envelope.high,floor=envelope.low;
 const reasons=[];if(gap<.10)reasons.push("horizontal-envelope");if(ceiling<.10)reasons.push("ceiling-envelope");if(floor<.02)reasons.push("floor-envelope");
 return {status:reasons.length?"review":"model-fits",reasons,gap,ceiling,floor,stance}; // NEVER a certified clearance or permission to perform.
}
function seal(p){const q=copy(p);q.r2.schema=1;q.r2.legacyKey=key(q);delete q.r2.stale;return q;}
function preset(id){
 const config={finnish:{w:3.2,d:3.4,h:2.4,ts:[{height:.5,depth:.55},{height:1.05,depth:.65}],kw:9,oven:[.6,.65],kind:"electric"},
 event:{w:6,d:5,h:2.8,ts:[{height:.45,depth:.65},{height:.9,depth:.65},{height:1.4,depth:.7}],kw:24,oven:[1.05,.95],kind:"electric"},
 // Aufguss-Sauna (Claude, R3): a spa infusion sauna, 6.5 × 6.5 m, 3 m high, three tiers on the back wall, free-standing
 // stove in front of the guests with room behind it — so the whole procedure fits: wave from behind the stove, walk the benches.
 aufguss:{w:6.5,d:6.5,h:3,ts:[{height:.45,depth:.6},{height:.9,depth:.6},{height:1.35,depth:.6}],kw:24,oven:[3.25,2.4],kind:"electric"},
 panorama:{w:5,d:4.2,h:2.6,ts:[{height:.55,depth:.65},{height:1.15,depth:.75}],kw:15,oven:[.8,.85],kind:"electric"}}[id];if(!config)throw Error("unknown preset");
 const {w,d,h,ts,kw,oven,kind}=config;
 let P=[[0,0,0],[w,0,0],[w,d,1],[0,d,0]];
 // For event: far and right wall seating, away from door, corner overlap handled in seat model.
 if(id==="event")P[1][2]=1;
 const openings=[{kind:"door",wall:0,t:.82,width:.8,z:0,height:1.9},{kind:"inlet",wall:3,t:.20,width:.20,z:1.2,height:.2},{kind:"outlet",wall:1,t:.5,width:.2,z:.15,height:.2}];
 if(id==="panorama")openings.push({kind:"window",wall:1,t:.5,width:2.6,z:.7,height:1.45});
 const p={v:2,pts:P,oven,h,rows:ts.length,topH:ts.at(-1).height,kw,r2:{schema:1,tiers:ts,wallTiers:{},oven:{type:kind,width:id==="event"?.85:id==="aufguss"?.7:.6,depth:id==="event"?.85:id==="aufguss"?.7:.6,height:.9},openings,ach:2,master:null}};
 p.r2.master=suggestStance(p);return seal(p);
}
function openingPoint(p,o,offset=.15){return [...at(wall(p.pts,o.wall),wall(p.pts,o.wall).L*o.t,offset),o.z+o.height/2];}
function toLegacy(p){const q=seal(p); // shared data is authoritative; old 3D reads approximate common tiers, never remove ext.
 return q;}
return {normalize,validate,seal,preset,stats,benches,seats,inside,area,bounds,wall,at,projected,benchContains,ovenContains,openingPoint,clearance,suggestStance,fit,toLegacy,key,tierDefaults};
});
