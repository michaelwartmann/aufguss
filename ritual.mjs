/* R3.2 shared prop coordinates, event labels and seekable ownership.
   All coordinates in metres; local +X right, +Z toward stove. */
export const BENCH={width:.44,depth:.98,top:.72,highest:1.44};
export const toolChoice=v=>["towel","fan","both"].includes(v)?v:"towel";
export const mix=(a,b,u)=>a+(b-a)*u;
export const smooth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
export function world(st,xyz){let a=st.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),[x,y,z]=xyz;return[st.x+c*x+s*z,y,st.y-s*x+c*z];}
export function local(st,xyz){let a=st.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=xyz[0]-st.x,z=xyz[2]-st.y;return[c*x-s*z,xyz[1],s*x+c*z];}
export function stationFor(p,st,side){
 const x=.73*side,top=BENCH.top,oven=p.r2.oven;
 // Stones near the master rather than unreachable stove centre.
 const a=st.yaw*Math.PI/180,vec=[Math.sin(a),Math.cos(a)],dist=Math.hypot(p.oven[0]-st.x,p.oven[1]-st.y);
 const edge=Math.min(Math.abs(oven.width/(2*(vec[0]||1e-9))),Math.abs(oven.depth/(2*(vec[1]||1e-9))));
 const stoneLocal=[0,oven.height+.045,dist-edge+.085],stone=world(st,stoneLocal);
 return {stance:st,side,bench:{x,z:-.18,...BENCH},stone,
  points:{bucket:world(st,[x,top,-.40]),bowl:world(st,[x-side*.07,top,-.03]),towel:world(st,[x,top,.23]),fan:world(st,[x+side*.13,top,-.18]),ladle:world(st,[x-side*.10,top+.56,-.40])}};
}
export function stationGap(station,xy){if(!station)return Infinity;const [x,,z]=local(station.stance,[xy[0],0,xy[1]]),b=station.bench;return Math.hypot(Math.max(0,Math.abs(x-b.x)-b.width/2),Math.max(0,Math.abs(z-b.z)-b.depth/2));}
export const POUR_STEPS=[
 ["ladle-pick",1.3],["scoop-first",1.9],["lift-first",1.3],["pour-first",2.0],
 ["ice-pick",1.7],["ice-place",1.8],["smash-lift",.9],["ice-smash",1.0],
 ["scoop-second",2.0],["lift-second",1.3],["pour-second",2.5],["ladle-stow",1.8]
];
export function waterSplit(ml){const first=ml*.25;return [first,ml-first];}
export const isPourStage=s=>POUR_STEPS.some(q=>q[0]===s);
export function ritualState(record,action,t){
 const a=action?.action,round=action?.round??0;
 let used=0,placed=false,smash=null,water=null;
 for(const s of record?.segments||[]){if(s.start>t+1e-8)break;
  if(s.action==="ice-place"&&t>=s.end-1e-8){used++;placed=true;}
  if(s.action==="ice-smash"){placed=false;smash=s;}
  if(s.pourMl)water=s;
 }
 const progress=action?.duration?Math.max(0,Math.min(1,(action.local||0)/action.duration)):0;
 const ladle=["pour-first","scoop-first","lift-first","ice-pick","ice-place","smash-lift","ice-smash","scoop-second","lift-second","pour-second"].includes(a)||a==="ladle-pick"&&progress>=.50||a==="ladle-stow"&&progress<.67;
 const ice=(a==="ice-pick"&&progress>=.62)||(a==="ice-place"&&progress<1);
 const tool=action?.held||null;
 let towel=tool==="towel",fan=tool==="fan";
 if(a==="towel-pick")towel=progress>=.60;
 if(a==="fan-pick")fan=progress>=.60;
 if(a==="towel-stow")towel=progress<.72;
 if(a==="fan-stow")fan=progress<.72;
 return {round,progress,ladle,ice,used,placed,smash,water,towel,fan,open:a==="towel-unfold"?smooth(progress):towel&&a!=="towel-pick"&&a!=="towel-stow"?1:a==="towel-stow"?1-smooth(progress):0};
}

// Hand targets in the unchanged Aufguss skeleton's local frame.
// Ladle shape is measured from the knuckle grip to cup centre, not wrist.
export const LADLE_REACH=.43;
const arrMix=(a,b,u)=>a.map((v,i)=>mix(v,b[i],u));
const unit3=a=>{let n=Math.hypot(...a)||1;return a.map(x=>x/n);};
const plus=(a,b)=>a.map((v,i)=>v+b[i]),minus=(a,b)=>a.map((v,i)=>v-b[i]),scale=(a,s)=>a.map(v=>v*s);
export function handTargets(action,station){
 if(!action||!station)return null;
 const a=action.action,u=Math.max(0,Math.min(1,(action.local||0)/Math.max(.001,action.duration||1))),f=smooth(u),s=station.side,P=s===1?"R":"L",Q=s===1?"L":"R";
 const front=[s*.24,1.14,.20],rest=[s*.29,.97,.03],other=[-s*.29,.97,.03],stone=local(station.stance,station.stone);
 const ladleRest=local(station.stance,station.points.ladle),bucket=local(station.stance,station.points.bucket),bowl=local(station.stance,station.points.bowl),folded=plus(local(station.stance,station.points.towel),[0,.045,0]),fan=plus(local(station.stance,station.points.fan),[0,.11,0]);
 const down=[0,-1,0],forward=[0,-.18,.984],raise=[0,.18,.984],tilt=[0,-.56,.828],neutralDir=[0,-.22,.976];
 function spec(cup,dir){dir=unit3(dir);return {h:minus(cup,scale(dir,LADLE_REACH)),dir};}
 const scoop=spec(plus(bucket,[0,.19,0]),down),cupAt=plus(stone,[0,.24,0]),ready=spec(cupAt,forward),impact=spec(cupAt,tilt),hold={h:front,dir:neutralDir},park={h:ladleRest,dir:down},low=spec(plus(stone,[0,.055,0]),tilt),
  raised=spec(plus(stone,[0,.41,-.09]),raise),iceGrip=plus(bowl,[0,.13,0]),iceHold=[-s*.16,1.18,.38],icePut=plus(stone,[0,.063,0]);
 const lerp=(i,j,t)=>({h:arrMix(i.h,j.h,smooth(t)),dir:unit3(arrMix(i.dir,j.dir,smooth(t)))});
 let ladle=hold,secondary=other,primary=rest,fanDir=[0,.92,.39],fanAcross=[1,0,0],use=false;
 if(isPourStage(a)){
  use=true;
  switch(a){
   case "ladle-pick": ladle=u<.5?lerp({h:rest,dir:down},park,u/.5):lerp(park,hold,(u-.5)/.5);break;
   case "scoop-first":ladle=lerp(hold,scoop,Math.min(1,u/.75));break;
   case "lift-first":ladle=u<.75?lerp(scoop,ready,u/.75):lerp(ready,impact,(u-.75)/.25);break;
   case "pour-first":ladle=u<.74?impact:lerp(impact,hold,(u-.74)/.26);break;
   case "ice-pick":secondary=u<.62?arrMix(other,iceGrip,smooth(u/.62)):arrMix(iceGrip,iceHold,smooth((u-.62)/.38));break;
   case "ice-place":secondary=arrMix(iceHold,icePut,f);break;
   case "smash-lift":secondary=arrMix(icePut,other,smooth(u/.45));ladle=u<.72?lerp(hold,raised,u/.72):lerp(raised,low,(u-.72)/.28);break;
   case "ice-smash":ladle=lerp(low,hold,Math.min(1,u/.9));break;
   case "scoop-second":ladle=lerp(hold,scoop,Math.min(1,u/.75));break;
   case "lift-second":ladle=u<.75?lerp(scoop,ready,u/.75):lerp(ready,impact,(u-.75)/.25);break;
   case "pour-second":ladle=u<.74?impact:lerp(impact,hold,(u-.74)/.26);break;
   case "ladle-stow":ladle=u<.67?lerp(hold,park,u/.67):lerp(park,{h:rest,dir:down},(u-.67)/.33);break;
  }
  primary=ladle.h;
 }
 const openP=[s*.33,1.04,.34],openQ=[-s*.33,1.04,.34],towelHold=[s*.22,1.12,.28];
 if(a==="towel-pick"){use=true;primary=u<.6?arrMix(rest,folded,smooth(u/.6)):arrMix(folded,towelHold,smooth((u-.6)/.4));}
 if(a==="towel-unfold"){use=true;primary=arrMix(towelHold,openP,f);secondary=arrMix(other,openQ,f);}
 if(action.held==="towel"&&!action.active&&!["towel-stow","towel-unfold"].includes(a)){use=true;primary=a==="walk"?[s*.15,1.05,.20]:openP;secondary=a==="walk"?[-s*.15,1.05,.20]:openQ;}
 if(a==="towel-stow"){use=true;
  primary=u<.72?u<.36?arrMix(openP,towelHold,smooth(u/.36)):arrMix(towelHold,folded,smooth((u-.36)/.36)):arrMix(folded,rest,smooth((u-.72)/.28));
  secondary=arrMix(openQ,other,smooth(u/.36));}
 if(a==="fan-pick"){use=true;primary=u<.6?arrMix(rest,fan,smooth(u/.6)):arrMix(fan,front,smooth((u-.6)/.4));}
 if(action.held==="fan"&&!["fan-pick","fan-stow"].includes(a)){
  use=true;primary=front;if(a==="walk"){primary=[s*.18,1.04,.14];fanDir=[0,1,0];fanAcross=[0,0,1];}
  if(action.fanWave){
   let phase=(action.local||0)*Math.PI*2/2.2,arc=Math.sin(phase);
   primary=[s*.28+.27*arc,1.31+.12*Math.cos(phase),.38+.10*Math.sin(phase*2)];
   fanDir=unit3([.62*arc,.76,.48+.17*Math.cos(phase)]);
   fanAcross=unit3([1,-.38*arc,0]);
  }
 }
 if(a==="fan-stow"){use=true;primary=u<.72?arrMix(front,fan,smooth(u/.72)):arrMix(fan,rest,smooth((u-.72)/.28));}
 if(!use)return null;
 return {hands:{[P]:primary,[Q]:secondary},primary:P,secondary:Q,ladleDir:ladle.dir,fanDir,fanAcross};
}
