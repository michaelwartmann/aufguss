/* Aufguss Studio R3 — deterministic cabin route and rehearsal compiler.
   All clearances are approximate model geometry; never an operational safety assessment. */
import { BENCH, stationFor, stationGap, world, POUR_STEPS, waterSplit, toolChoice, smooth } from "./ritual.mjs";
const hypot=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],unit=a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)},clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),yaw=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI;
const centroid=a=>a.length?a.reduce((s,p)=>[s[0]+p[0]/a.length,s[1]+p[1]/a.length],[0,0]):null;
const length=p=>p.slice(1).reduce((s,q,i)=>s+hypot(q,p[i]),0);
const pt=s=>[s.x,s.y],stance=(p,y)=>({x:p[0],y:p[1],yaw:y});
class Heap{constructor(){this.a=[];}push(v){let a=this.a,i=a.length;a.push(v);while(i){let j=(i-1)>>1;if(a[j][0]<=v[0])break;a[i]=a[j];i=j;}a[i]=v;}pop(){let a=this.a,r=a[0],v=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&a[j+1][0]<a[j][0])j++;if(a[j][0]>=v[0])break;a[i]=a[j];i=j;}a[i]=v;}return r;}}
export function navigation(C,input,{cell=.13,radius=.26,station=null}={}){
 const p=C.normalize(input),v=C.validate(p);if(v.errors.length)throw Error(v.errors.join(", "));
 const b=C.bounds(p.pts),nx=Math.ceil((b.maxX-b.minX)/cell),ny=Math.ceil((b.maxY-b.minY)/cell),N=nx*ny,walk=new Uint8Array(N);
 const seats=C.seats(p),doors=p.r2.openings.filter(o=>o.kind==="door").map(o=>{const w=C.wall(p.pts,o.wall);return{w,t:o.t*w.L,width:o.width};});
 // Conservative body-only walking footprint; the reserved door approach and guest feet are separate from R2 envelope.
 function free(x,y){
  if(C.clearance(p,[x,y])<radius||stationGap(station,[x,y])<radius)return false;
  for(const d of doors){let[t,dep]=C.projected(d.w,[x,y]);if(Math.abs(t-d.t)<d.width/2+radius&&dep<.28+radius&&dep>=0)return false;}
  return true;
 }
 const xy=i=>[b.minX+(i%nx+.5)*cell,b.minY+((i/nx|0)+.5)*cell];
 const nodes=[];for(let i=0;i<N;i++){const[x,y]=xy(i);if(free(x,y)){walk[i]=1;nodes.push(i);}}
 function line(a,b){let n=Math.max(1,Math.ceil(hypot(a,b)/.04));for(let i=0;i<=n;i++){let f=i/n;if(!free(a[0]*(1-f)+b[0]*f,a[1]*(1-f)+b[1]*f))return false;}return true;}
 function nearest(a){let best=-1,d=Infinity;for(let i of nodes){let q=xy(i),l=hypot(a,q);if(l<d){best=i;d=l;}}return best;}
 function path(a,b){
  if(!a||!b||!free(...a)||!free(...b))return null;if(line(a,b))return [a,b];let A=nearest(a),B=nearest(b);if(A<0||B<0||!line(a,xy(A))||!line(b,xy(B)))return null;
  let g=new Float64Array(N).fill(Infinity),prev=new Int32Array(N).fill(-1),seen=new Uint8Array(N),heap=new Heap();g[A]=0;heap.push([hypot(xy(A),xy(B)),A]);
  while(heap.a.length){let[,i]=heap.pop();if(seen[i])continue;seen[i]=1;if(i===B)break;let x=i%nx,y=i/nx|0;
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;let X=x+dx,Y=y+dy;if(X<0||X>=nx||Y<0||Y>=ny)continue;let j=Y*nx+X;if(!walk[j]||seen[j]||(dx&&dy&&(!walk[y*nx+X]||!walk[Y*nx+x])))continue;
    let cost=g[i]+Math.hypot(dx,dy)*cell;if(cost<g[j]){g[j]=cost;prev[j]=i;heap.push([cost+hypot(xy(j),xy(B)),j]);}
   }
  }
  if(!seen[B])return null;let raw=[b];for(let i=B;i!==-1;i=prev[i])raw.push(xy(i));raw.push(a);raw.reverse();let clean=[a];for(let i=0;i<raw.length-1;){let j=raw.length-1;while(j>i+1&&!line(raw[i],raw[j]))j--;if(!line(raw[i],raw[j]))return null;clean.push(raw[j]);i=j;}return clean;
 }
 return {p,seats,nodes:nodes.map(xy),free,line,path,nearest,cell,radius,station};
}
// Pick a reachable near-edge stance and reserve a real rectangular prop bench.
// Candidates are tested against the full footprint, including the reserved door approach.
export function planStation(C,input,base=navigation(C,input)){
 const p=base.p,oven=p.oven,o=p.r2.oven,center=centroid(base.seats.map(pt))||centroid(p.pts);
 const start=p.r2.master&&base.free(p.r2.master.x,p.r2.master.y)?pt(p.r2.master):select(base.nodes,q=>hypot(q,[oven[0],oven[1]+1]));
 const candidates=[];
 const near=[...base.nodes];
 for(let axis=0;axis<2;axis++)for(let sign of [-1,1])for(let gap of [.30,.34,.38,.42])for(let offset of [0,.08,-.08,.14,-.14]){
  const q=oven.slice();q[axis]+=sign*((axis?o.depth:o.width)/2+gap);q[1-axis]+=offset;
  if(base.free(...q))near.push(q);
 }
 for(let q of near){
  let dx=Math.abs(q[0]-oven[0]),dy=Math.abs(q[1]-oven[1]),edge=Math.hypot(Math.max(0,dx-o.width/2),Math.max(0,dy-o.depth/2));
  if(edge<.27||edge>.43||Math.min(dx,dy)>.16)continue;
  const st=stance(q,yaw(q,oven));
  for(let side of [1,-1]){
   const station=stationFor(p,st,side),b=station.bench;let ok=true;
   // .10 m geometry margin; door opening approach tested separately by base.free.
   for(let i=0;i<=7;i++)for(let j=0;j<=15;j++){const x=b.width*(i/7-.5),z=b.depth*(j/15-.5);
    const w=world(st,[b.x+x,0,b.z+z]),xy=[w[0],w[2]];
    if(C.clearance(p,xy)<.10){ok=false;break;}
    for(const door of p.r2.openings.filter(o=>o.kind==="door")){
     const wall=C.wall(p.pts,door.wall),[t,d]=C.projected(wall,xy);
     if(Math.abs(t-door.t*wall.L)<door.width/2+.35&&d>=0&&d<.85){ok=false;break;}
    }
   }
   if(!ok||stationGap(station,q)<base.radius+.025||!start||!base.path(start,q))continue;
   candidates.push({station,score:edge+.12*hypot(start,q)+.15*hypot(center,q)});
  }
 }
 candidates.sort((a,b)=>a.score-b.score);
 let fallback=null,bestMiss=Infinity;
 for(let {station} of candidates){
  const n=navigation(C,p,{station});if(!n.free(station.stance.x,station.stance.y))continue;
  // Do not block a previously reachable reference position or cut off guest banks.
  const approach=n.free(...start)?start:n.nodes.reduce((best,q)=>!best||hypot(q,start)<hypot(best,start)?q:best,null);
  if(!approach||!n.path(approach,pt(station.stance)))continue;
  const refs=[];for(const bank of groupSeats(C,p,base.seats)){
   const q=select(base.nodes,v=>hypot(v,C.at(bank.w,bank.t,bank.front+.65)));
   if(q&&base.path(start,q))refs.push(q);
  }
  const miss=refs.filter(q=>!n.nodes.some(v=>hypot(v,q)<.75&&n.path(approach,v))).length;
  if(!miss)return station; if(miss<bestMiss){fallback=station;bestMiss=miss;}
 }
 return fallback;
}
function groupSeats(C,p,seats){
 const by=new Map();for(const s of seats){let i=Number(s.id.split("-").at(-1)),key=s.wall+":"+i;let g=by.get(key)||{id:key,wall:s.wall,ids:[],seats:[]};g.ids.push(s.id);g.seats.push(s);by.set(key,g);}
 return [...by.values()].map(g=>{const w=C.wall(p.pts,g.wall),c=centroid(g.seats.map(pt)),[t]=C.projected(w,c);const front=Math.max(...C.benches(p).filter(b=>b.wall===g.wall).map(b=>b.d1));return {...g,w,c,t,front};}).sort((a,b)=>a.wall-b.wall||a.t-b.t);
}
function profile(catalog,id,variant){return catalog?.get(id,variant)||null}
function fitAt(C,p,pr,xy,look,station=null){
 if(!pr)return {status:"unknown",reasons:["no-motion-envelope"]};
 const f=C.fit(p,pr.envelope,stance(xy,look));
 if(station&&pr.envelope.low<BENCH.highest+.10&&stationGap(station,xy)<pr.envelope.radius+.10){f.status="review";f.reasons.push("prop-bench-envelope");}
 return f;
}
function select(candidates,score){let best=null,z=Infinity;for(const x of candidates){let q=score(x);if(q<z){best=x;z=q;}}return best;}
export function compile(C,input,plan,catalog,options={}){
 const opt={start:"auto",direction:"auto",style:"standard",allowSide:false,allowClipped:false,showMoment:false,repeatPass:false,variant:"fore",pace:.85,...options};
 const base=navigation(C,input),station=planStation(C,input,base),nav=station?navigation(C,input,{station}):base,p=nav.p,seats=nav.seats,groups=groupSeats(C,p,seats),issues=[],segments=[],rounds=[];
 const center=centroid(seats.map(pt))||centroid(p.pts),oven=p.oven,vec=unit(sub(center,oven)),left=[-vec[1],vec[0]];
 const roomStart=p.r2.master&&nav.free(p.r2.master.x,p.r2.master.y)?pt(p.r2.master):select(nav.nodes,q=>hypot(q,[oven[0]+vec[0],oven[1]+vec[1]]));
 // The parked ladle rises above the table. Reserve the entire sweep of the
 // tallest rig, including fingertips, before choosing the welcome stance.
 let greetingStart=roomStart,armRoom=1;
 if(roomStart&&station&&plan.phases?.[0]?.type==="intro"){
  const gap=q=>Math.min(...["bucket","ladle"].map(key=>{
   const [x,,z]=station.points[key];return hypot(q,[x,z]);
  }));
  if(gap(roomStart)<1.16){
   // Stay connected to the specified start. Prefer enough lateral room
   // for the greeting, without changing the saved cabin or later waypoints.
   const score=q=>hypot(q,roomStart)+2*Math.max(0,.78-C.clearance(p,q));
   const candidates=nav.nodes.filter(q=>gap(q)>=1.16&&hypot(q,roomStart)<1.65)
    .map(q=>({q,cost:score(q)})).sort((a,b)=>a.cost-b.cost);
   greetingStart=candidates.find(({q})=>nav.line(roomStart,q))?.q||roomStart;
   if(gap(greetingStart)<1.16){
    const free=nav.nodes.filter(q=>nav.line(roomStart,q));
    greetingStart=select([roomStart,...free],q=>-gap(q))||roomStart;
    armRoom=clamp((gap(greetingStart)-.52)/.64,0,1);
   }
  }
 }
 let loc=greetingStart,heading=loc?yaw(loc,center):0,clock=0,round=0;
 const actualDir=C.area(p.pts)>0?"cw":"ccw"; // plan +y is down on the floor-map; positive shoelace = clockwise on map.
 function get(id){return profile(catalog,id,id==="propeller"?opt.variant:undefined);}
 function addIssue(code,detail={}){issues.push({code,...detail});}
 if(!loc)addIssue("no-floor");
 if(!station)addIssue("no-prop-station");
 if(!groups.length)addIssue("no-seats");
 if(p.r2.stale)addIssue("stale-cabin");
 if(plan.rounds&&![2,3].includes(plan.rounds))addIssue("round-count",{count:plan.rounds});
 const isNearStove=q=>{const o=p.r2.oven,dx=Math.max(0,Math.abs(q[0]-oven[0])-o.width/2),dy=Math.max(0,Math.abs(q[1]-oven[1])-o.depth/2),d=Math.hypot(dx,dy);return d>=nav.radius-.01&&d<=.61;};
 const pourSpot=station?pt(station.stance):select(nav.nodes.filter(isNearStove),q=>roomStart&&nav.path(roomStart,q)?hypot(q,oven)+.1*hypot(q,roomStart):Infinity);
 const behind=select(nav.nodes.filter(q=>isNearStove(q)&&dot(sub(q,oven),vec)<-.25&&Math.abs(dot(sub(q,oven),left))<.32),q=>Math.abs(dot(sub(q,oven),left))+.25*hypot(q,oven)+(pourSpot&&nav.path(pourSpot,q)?0:Infinity));
 const side=select(nav.nodes.filter(isNearStove),q=>pourSpot&&nav.path(pourSpot,q)?Math.abs(dot(sub(q,oven),vec))+.1*hypot(q,oven):Infinity);
 const chooseSpread=pr=>{let candidates=nav.nodes.filter(q=>isNearStove(q)&&dot(sub(q,oven),vec)<-.25&&Math.abs(dot(sub(q,oven),left))<.32);
   const score=q=>{const f=fitAt(C,p,pr,q,yaw(q,center),station);return (!pourSpot||!nav.path(pourSpot,q)?Infinity:0)+(f.status==="model-fits"?0:5)+hypot(q,oven)+Math.abs(dot(sub(q,oven),left))*.4;};
   let best=select(candidates,score);if(best)return {q:best,side:false};
   if(opt.allowSide){best=select(nav.nodes.filter(q=>isNearStove(q)&&Math.abs(dot(sub(q,oven),vec))<.72),score);if(best)return {q:best,side:true};}return null;};
 function groupSpot(g,pr,from){
  const candidates=[];for(let offset of [.48,.67,.87,1.05,1.26,1.50])for(let along of [0,.16,-.16,.33,-.33,.60,-.60,.9,-.9]){
   let q=C.at(g.w,clamp(g.t+along,.15,g.w.L-.15),g.front+offset);if(!nav.free(...q))continue;
   // Position must face this bank, with a clear line almost to its front edge (not through another bank).
   let edge=C.at(g.w,g.t,g.front+.05);let valid=true;
   for(let k=0;k<8;k++){let f=k/8,x=q[0]*(1-f)+edge[0]*f,y=q[1]*(1-f)+edge[1]*f;if(!C.inside(p.pts,x,y)||C.ovenContains(p,[x,y],.08)||stationGap(station,[x,y])<.06){valid=false;break;}}if(!valid)continue;
   const look=yaw(q,g.c),fit=fitAt(C,p,pr,q,look,station);candidates.push({q,look,fit});
  }
  candidates.sort((a,b)=>(a.fit.status==="model-fits"?0:8)-(b.fit.status==="model-fits"?0:8)+hypot(a.q,from)-hypot(b.q,from));
  for(let c of candidates){let path=nav.path(from,c.q);if(path)return {...c,path};}return null;
 }
 function orderGroups(from,pr){
  if(!groups.length)return [];
  let arr=groups.slice(),startIndexes=[...arr.keys()];
  const right=[vec[1],-vec[0]],lscore=g=>dot(sub(g.c,center),right);
  let min=Math.min(...arr.map(lscore)),max=Math.max(...arr.map(lscore)); // right positive relative master facing audience
  const sideStarts=opt.start==="left"?startIndexes.filter(i=>lscore(arr[i])<=min+.55):opt.start==="right"?startIndexes.filter(i=>lscore(arr[i])>=max-.55):startIndexes;
  // evaluate only geometric perimeter ordering (start candidate limited), then find standing positions once.
  const dirs=opt.direction==="auto"?[actualDir,actualDir==="cw"?"ccw":"cw"]:[opt.direction];
  let best=null,score=Infinity;
  for(let d of dirs)for(let start of sideStarts){let sign=d===actualDir?1:-1;let order=arr.map((_,k)=>arr[(start+sign*k+arr.length*2)%arr.length]);let cost=hypot(from,order[0].c)+order.slice(1).reduce((v,g,i)=>v+hypot(g.c,order[i].c),0);if(cost<score-1e-8){score=cost;best={order,d};}}
  return best||{order:arr,d:actualDir};
 }
 function rowActions(ph,time){
  let a=[],pos=loc,y=heading,served=[],fanServed=[],attempted=[],unassigned=[],held=null,startLoc=loc;
  const walkTo=(q,look)=>{if(!pos||!q)return false;const path=nav.path(pos,q);if(!path)return false;let len=length(path);if(len>.035)a.push({action:"walk",held,path,stance:stance(pos,y),endStance:stance(q,look),min:len/opt.pace+.35,weight:0});pos=q;y=look;return true;};
  const idle=(action,sec,extra={})=>a.push({action,held,stance:pos?stance(pos,y):null,min:sec,weight:0,...extra});
  function wave(action,id,targetIds=[],look=y){
   if(held==="fan"){
    // Authored fan arc is visual only, never masquerades as a measured towel force.
    const pr={envelope:{radius:1.02,low:.92,high:2.08}},fit=pos?fitAt(C,p,pr,pos,look,station):{status:"unknown",reasons:["no-stance"]};
    const show=!!pos&&(fit.status==="model-fits"||opt.allowClipped&&!fit.reasons.includes("prop-bench-envelope"));
    if(fit.status!=="model-fits")addIssue("fan-clearance",{round,targets:targetIds});
    a.push({action,held,stance:pos?stance(pos,look):null,techniqueId:null,sourceStatus:"fan-visual-only",fanWave:show,active:false,period:2.2,targets:targetIds,fit,min:2.2,weight:show?(action==="spread"?2:1.5):.2});y=look;return show&&fit.status==="model-fits";
   }
   const pr=get(id),fit=pos?fitAt(C,p,pr,pos,look,station):{status:"unknown",reasons:["no-stance"]},allowed=!!pr&&!!pos&&(fit.status==="model-fits"||opt.allowClipped&&!fit.reasons.includes("prop-bench-envelope"));
   let sourceStatus=!pr?"unavailable":fit.status==="model-fits"?"replay":allowed?"clipped-experiment":"blocked-clearance";
   if(sourceStatus!=="replay")addIssue(sourceStatus,{round,technique:id||null,targets:targetIds,fit:fit.reasons});
   const period=pr?.period||2; a.push({action,held,stance:pos?stance(pos,look):null,techniqueId:id||null,variant:pr?.variant||null,sourceStatus,active:allowed,period,targets:targetIds,fit,min:Math.max(period,2),weight:allowed?(action==="spread"?2:action==="direct"?1.5:1):.2});y=look;
   return allowed;
  }
  const steps=ph.steps||[],pour=steps.filter(s=>s.kind==="pour"),tech=steps.filter(s=>s.kind==="tech"&&s.chosen).map(s=>s.chosen);
  if(ph.type==="round"){
   const tool=toolChoice(ph.tool);
   if(pour.length!==1)addIssue("pour-count",{round,count:pour.length});
   const stationLook=station?.stance.yaw??(pourSpot?yaw(pourSpot,oven):0);
   const toStation=()=>station&&walkTo(pourSpot,stationLook);
   const takeTool=t=>{if(!toStation())return false;idle(t+"-pick",1.8);held=t;if(t==="towel")idle("towel-unfold",2.6);return true;};
   const stowTool=()=>{if(!held)return true;if(!toStation()){addIssue("prop-return-blocked",{round});return false;}idle(held+"-stow",2.4);held=null;return true;};
   if(pour.length&&!pourSpot)addIssue("no-pour-stance",{round});
   if(pour.length&&station&&toStation()){
    for(const s of pour){if(Number.isFinite(s.ml)&&s.ml>0&&s.ml<=3000){
     const [a,b]=waterSplit(s.ml);
     for(const [name,sec] of POUR_STEPS)idle(name,sec,{...(name==="pour-first"?{pourMl:a}:name==="pour-second"?{pourMl:b}:{}),scentId:ph.scentId||null});
    }else{addIssue("invalid-pour",{round});idle("rest",3);}}
   }else if(pour.length){addIssue("pour-not-rehearsed",{round});idle("rest",3);}
   if(opt.style==="nordic"){idle("rest",2,{weight:5,sourceStatus:"convection"});idle("clap",2);return{actions:a,pos,y,served,attempted,unassigned,order:null,tool};}
   // Without a station, do not animate imaginary attachments or water.
   if(!station||!takeTool(tool==="fan"?"fan":"towel")){
    addIssue("props-not-reached",{round});idle("rest",2,{weight:1});return {actions:a,pos,y,served,attempted,unassigned:seats.map(s=>s.id),order:null,tool};
   }
   if(tool!=="towel")addIssue("fan-visual-only",{round});
   let spreadId=tech[0],showId=opt.showMoment&&tech.length>=3?tech[1]:opt.showMoment&&tech.length>=2?tech[0]:null;let directIds=tech.slice(showId&&tech.length>=3?2:1),directId=directIds[0];
   let ordering=null;
   for(let pass=0;pass<(opt.repeatPass?2:1);pass++){
   const spread=chooseSpread(held==="fan"?{envelope:{radius:1.02,low:.92,high:2.08}}:get(spreadId));
   if(!spread||!walkTo(spread.q,yaw(spread.q,center))){addIssue("behind-stove-blocked",{round});idle("spread",3,{active:false,techniqueId:held==="fan"?null:spreadId,sourceStatus:"no-stance"});}
   else{
    if(spread.side)addIssue("side-of-stove-alternative",{round});
    let bank=[...new Set(groups.map(g=>g.wall))];if(!bank.length)bank=[-1];
    for(let w of bank){const targets=groups.filter(g=>g.wall===w),target=centroid(targets.map(g=>g.c))||center;wave("spread",spreadId,targets.flatMap(g=>g.ids),yaw(spread.q,target));}
   }
   if(showId&&pass===0){let pr=held==="fan"?{envelope:{radius:1.02,low:.92,high:2.08}}:get(showId),show=select(nav.nodes,q=>{let f=fitAt(C,p,pr,q,yaw(q,center),station);return (f.status==="model-fits"?0:10)+hypot(q,pos||q)-C.clearance(p,q)*.3;});if(show&&walkTo(show,yaw(show,center)))wave("show",showId);else addIssue("show-stance-blocked",{round});}
   if(held!=="fan"&&tech.length<2)addIssue("direct-technique-missing",{round});
   ordering=orderGroups(pos||roomStart||center,get(tech.length>=2?directIds[0]:null));
   let passIndex=0;for(const g of ordering.order||[]){
    directId=directIds[passIndex++%Math.max(1,directIds.length)];
    if(!pos||(held!=="fan"&&tech.length<2)){unassigned.push(...g.ids);continue;}
    const cand=groupSpot(g,held==="fan"?{envelope:{radius:1.02,low:.92,high:2.08}}:get(directId),pos);if(!cand||!walkTo(cand.q,cand.look)){unassigned.push(...g.ids);addIssue("group-unreachable",{round,targets:g.ids});continue;}
    attempted.push(...g.ids);if(wave("direct",directId,g.ids,cand.look)&&cand.fit.status==="model-fits"){(held==="fan"?fanServed:served).push(...g.ids);}else unassigned.push(...g.ids);
   }
   }
   if(tool==="both"&&stowTool()&&takeTool("fan")){
    const fanOrdering=ordering||orderGroups(pos||roomStart||center,null);
    for(const g of fanOrdering.order||[]){
     const cand=groupSpot(g,{envelope:{radius:1.02,low:.92,high:2.08}},pos);
     if(!cand||!walkTo(cand.q,cand.look)){addIssue("group-unreachable",{round,targets:g.ids});continue;}
     attempted.push(...g.ids);if(wave("direct",null,g.ids,cand.look))fanServed.push(...g.ids);
    }
   }
   stowTool();
   if(tool!=="fan")for(let id of new Set(tech)){if(!a.some(q=>q.techniqueId===id))addIssue("unused-technique",{round,technique:id});}
   if(steps.some(s=>s.kind==="abShort"))addIssue("short-ab-no-id",{round});
   idle("clap",2);return {actions:a,pos,y,served,attempted,unassigned,order:ordering?.d,tool,fanServed};
  }
  if(ph.type==="abFinal"&&opt.style==="nordic"){idle("rest",0,{sourceStatus:"convection"});return{actions:a,pos,y,served,attempted,unassigned,order:null};}
  if(ph.type==="abFinal"&&tech.length){
   // Finish is separate from round: direct at each reachable group, preserving selected technique.
   if(!station||!walkTo(pt(station.stance),station.stance.yaw)){addIssue("props-not-reached",{round:"finale"});idle("rest",1,{weight:1});return {actions:a,pos,y,served,attempted,unassigned,order:null};}
   idle("towel-pick",1.8);held="towel";idle("towel-unfold",2.6);
   let od=orderGroups(pos||roomStart||center,get(tech[0]));
   for(const g of od.order||[]){if(!pos)continue;let q=groupSpot(g,get(tech[0]),pos);if(q&&walkTo(q.q,q.look)){if(wave("direct",tech[0],g.ids,q.look))served.push(...g.ids);else unassigned.push(...g.ids);}else{addIssue("group-unreachable",{round:"finale",targets:g.ids});unassigned.push(...g.ids);}}
   if(walkTo(pt(station.stance),station.stance.yaw)){idle("towel-stow",2.4);held=null;}else addIssue("prop-return-blocked",{round:"finale"});
   return{actions:a,pos,y,served,attempted,unassigned,order:od.d};
  }
  if(ph.type==="intro"){
   const delta=pos?((yaw(pos,oven)-y+540)%360)-180:0;
   // Fix the presenting side once; no mid-sweep flips across a yaw seam.
   idle("welcome",0,{welcomeScale:armRoom,stoveYaw:y+delta,guestYaw:y,showSide:delta<0?-1:1});
  }
  else if(ph.type==="airing"){const door=p.r2.openings.find(o=>o.kind==="door");idle("air",0,{door:!!door});if(!door)addIssue("no-door");}
  else idle(ph.type==="closing"?"close":"rest",0);
  return{actions:a,pos,y,served,attempted,unassigned,order:null};
 }
 for(let i=0;i<(plan.phases||[]).length;i++){
  const ph=plan.phases[i],dur=Math.max(0,Number(ph.dur)*60);if(!Number.isFinite(dur))throw Error("Invalid phase duration");if(ph.type==="round")round++;
  const start=clock,baseLoc=loc,baseHeading=heading,res=rowActions(ph,dur);let acts=res.actions,min=acts.reduce((s,x)=>s+x.min,0);
  if(!acts.length)acts=[{action:"rest",stance:loc?stance(loc,heading):null,min:0,weight:1}];
  if(min>dur+1e-7){addIssue("phase-too-short",{round,phase:i,needed:min,available:dur});acts=[{action:"rest",stance:baseLoc?stance(baseLoc,baseHeading):null,min:dur,weight:0,sourceStatus:"blocked-time"}];if(ph.type==="round"){res.served=[];res.fanServed=[];res.attempted=[];res.unassigned=seats.map(s=>s.id);}res.pos=baseLoc;res.y=baseHeading;}
  const weight=acts.reduce((s,q)=>s+(q.weight||0),0),extra=Math.max(0,dur-acts.reduce((s,q)=>s+q.min,0));let at=start;
  for(let k=0;k<acts.length;k++){let ac=acts[k],end=k===acts.length-1?start+dur:at+ac.min+(weight?extra*(ac.weight||0)/weight:(k===acts.length-1?extra:0));
   if(end-at>1e-8)segments.push({...ac,id:segments.length,phase:i,phaseType:ph.type,round:ph.type==="round"?round:null,title:ph.title||ph.type,text:ph.text||"",start:at,end,duration:end-at});at=end;}
  loc=res.pos;heading=res.y;clock=start+dur;
  if(ph.type==="round")rounds.push({round,order:res.order,served:[...new Set(res.served)],attempted:res.attempted,unassigned:opt.style==="nordic"?[]:[...new Set(res.unassigned)],occupied:seats.length,nordic:opt.style==="nordic",tool:res.tool||toolChoice(ph.tool),fanServed:[...new Set(res.fanServed||[])]});
 }
 if(Number.isFinite(plan.total)&&Math.abs(clock-plan.total*60)>.1)addIssue("resolved-duration",{total:clock,declared:plan.total*60});
 return {segments,duration:clock,rounds,issues,station,start:greetingStart?stance(greetingStart,yaw(greetingStart,center)):null,geometryKey:C.key(p),options:opt};
}
export function at(compiled,t){
 const s=compiled.segments.find(q=>t>=q.start-1e-8&&t<q.end-1e-8)||compiled.segments.at(-1);if(!s)return {action:"rest",stance:compiled.start,local:0};
 let local=clamp(t-s.start,0,s.duration),q=s.stance;
 if(s.action==="welcome"&&q){
  // Turn gently toward the real stove during the pointing beat and face guests again.
  const u=local/Math.max(.001,s.duration),turn=smooth((u-.23)/.10)*(1-smooth((u-.50)/.11));
  const delta=((s.stoveYaw-s.guestYaw+540)%360)-180;
  const look=s.guestYaw+delta*.32*turn;
  q={...q,yaw:look};
 }
 if(s.path&&s.path.length>1){
  const len=length(s.path),target=len*clamp(local/Math.max(.001,s.duration-.35),0,1);let passed=0;
  for(let i=1;i<s.path.length;i++){let a=s.path[i-1],b=s.path[i],d=hypot(a,b);if(target<=passed+d||i===s.path.length-1){let u=clamp((target-passed)/Math.max(d,1e-8),0,1);q=stance([a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])],u>.98&&i===s.path.length-1?s.endStance.yaw:yaw(a,b));break;}passed+=d;}
 }
 return {...s,stance:q,local};
}
