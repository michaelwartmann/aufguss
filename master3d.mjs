import * as T from "./vendor/three/three.module.min.js";
import { GLTFLoader } from "./vendor/three/GLTFLoader.js";
import { handTargets } from "./ritual.mjs";
import { bindAufguss } from "./fig3d/motion.mjs";
// Body heights (Michael, 18 Dec 2026): Henrik 1.95 m, Thiago ~1.84, Kojo 1.81, Aljona 1.76, Zawadi 1.72, Kē Lèdí ~1.68. All GLBs are built at ~1.875 m.
export const HEIGHT={alyona:1.76,keledi:1.68,henrik:1.95,thiago:1.84,zawadi:1.72,kojo:1.81},BIND_H=1.875;
const get=async u=>{let r=await fetch(new URL(u,import.meta.url));if(!r.ok)throw Error(u+" "+r.status);return r;};
let shared;
export function motionLibrary(){return shared||(shared=Promise.all([get("fig3d/room-motion-v1.json").then(r=>r.json()),get("fig3d/room-motion-v1.bin").then(r=>r.arrayBuffer()),...["fore","back"].map(v=>get("fig3d/propeller-"+v+".json").then(r=>r.json()))]).then(([meta,bin,fore,back])=>({meta,data:new Int16Array(bin),fore,back})).catch(e=>{shared=null;throw e;}));}
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,f)=>a+(b-a)*f;
const blend=(a,b,f)=>typeof a==="number"?mix(a,b,f):Array.isArray(a)?a.map((v,i)=>blend(v,b[i],f)):a&&typeof a==="object"?Object.fromEntries(Object.keys(a).map(k=>[k,blend(a[k],b[k],f)])):a;
function solve(sh,hd,pole){
 let dir=unit(sub(hd,sh)),wr=sub(hd,mul(dir,.08)),d=Math.max(.065,Math.min(.609,Math.hypot(...sub(wr,sh))));wr=add(sh,mul(dir,d));hd=add(wr,mul(dir,.08));
 let a=(.335**2-.275**2+d*d)/(2*d),h=Math.sqrt(Math.max(0,.335**2-a*a)),p=unit(sub(pole,mul(dir,dot(pole,dir)))),el=add(add(sh,mul(dir,a)),mul(p,h));let thumb=unit(sub([0,0,1],mul(dir,dir[2])));if(Math.hypot(...thumb)<.5)thumb=[1,0,0];return{sh,el,wr,hd,thumb};
}
// Keep the elbow below the shoulder-to-wrist line during an invitation.
// Interpolate arm direction separately from reach so the elbow never folds
// back into a hand-on-hip pose halfway between keyframes.
function welcomeArm(sh,side,w){
 const {open,second,point,bow,sign,ang,room}=w;
 const invite=Math.max(open,second),indicate=side===sign?point:0;
 const lift=Math.max(invite,indicate),ease=lift*room;
 const az=indicate>0?Math.max(.32,Math.min(1.97,Math.abs(ang)+.075)):1.01;
 const out=[side*Math.sin(az),0,Math.cos(az)];
 const resting=unit([side*.123,-1,.088+.15*bow]);
 const raised=unit([out[0],indicate>0?-.135:(second>0?-.20:-.25),out[2]]);
 const dir=unit(blend(resting,raised,ease));
 const length=mix(.596,indicate>0?.607:.565,ease);
 const wrist=add(sh,mul(dir,length));
 const pole=[side*.15,-.30-ease,-1+ease*.91];
 const bend=unit(sub(pole,mul(dir,dot(pole,dir))));
 const along=(.335**2-.275**2+length**2)/(2*length);
 const el=add(add(sh,mul(dir,along)),mul(bend,Math.sqrt(Math.max(0,.335**2-along**2))));
 // The GLBs already carry an open hand. Aim the finger axis beyond the
 // wrist and roll its broad surface upward without changing grip bones.
 const hand=unit(blend(dir,unit([out[0],indicate>0?.16:.23,out[2]]),ease));
 const hd=add(wrist,mul(hand,.08));
 const normal=unit([-.34*side*ease,.86*ease,1-.45*ease]);
 const thumb=unit(sub(normal,mul(hand,dot(normal,hand))));
 return {sh,el,wr:wrist,hd,thumb};
}
export function authoredPose(action,t,hands=null,reach=false,detail=null){
 const walk=action==="walk",pour=action==="pour",phase=t*6,bob=walk?.023*(1-Math.cos(2*phase)):0;let root=[0,.97+bob,0],chest=[0,1.49+bob,pour?.09:0],neck=[0,1.57+bob,pour?.12:0],head=[0,1.71+bob,pour?.16:0],arms={},legs={};
 // The welcome is a seekable authored gesture, not a measured motion/air source.
 // Normalized beats: open hands, indicate the stove, relaxed address, small bow.
 let welcome=null;
 if(action==="welcome"){
  const u=Math.max(0,Math.min(1,t/Math.max(.001,detail?.duration||25)));
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
  const pulse=(a,b,c,d)=>smooth((u-a)/(b-a))*(1-smooth((u-c)/(d-c)));
  const open=pulse(.02,.13,.20,.29),point=pulse(.29,.375,.46,.56),second=pulse(.565,.63,.695,.78),bow=pulse(.78,.85,.89,.98);
  const ang=(((detail?.stoveYaw??0)-(detail?.stance?.yaw??0)+540)%360-180)*Math.PI/180;
  const sign=detail?.showSide??(ang>=0?1:-1);
  welcome={open,point,second,bow,sign,ang,room:Math.max(0,Math.min(1,detail?.welcomeScale??1))};
  // Gentle 10–14° bow through torso, pelvis remains planted on the feet.
  chest=add(chest,[0,-.026*bow,.112*bow]);neck=add(neck,[0,-.038*bow,.135*bow]);head=add(head,[0,-.051*bow,.166*bow]);
 }
 // Modest weight shift / knee flexion for reaching the actual objects.
 if(reach&&hands){
  let shift=[0,0,0];
  for(let n=0;n<12;n++){
   for(let side of ["R","L"]){const v=hands[side];if(!v)continue;
    const sign=side==="R"?1:-1,d=sub(v,[sign*.19+shift[0],chest[1]+shift[1],chest[2]+shift[2]]),len=Math.hypot(...d);
    if(len>.642)shift=add(shift,mul(d,(len-.642)*.76/len));
   }
   shift[0]=Math.max(-.27,Math.min(.27,shift[0]));shift[1]=Math.max(-.39,Math.min(.025,shift[1]));shift[2]=Math.max(-.24,Math.min(.24,shift[2]));
  }
  chest=add(chest,shift);neck=add(neck,shift);head=add(head,shift);root=add(root,[shift[0]*.37,Math.min(0,shift[1])*.86,shift[2]*.27]);
 }
 for(let side of ["R","L"]){const s=side==="R"?1:-1,sh=[s*.19+chest[0],chest[1],chest[2]],swing=walk?.14*Math.sin(phase)*s:0;let hd=hands?.[side]|| (pour?[s*.22,1.19+(s===1?.06*Math.sin(t*2):0),.49]:[s*.29,.96+bob,swing]);
  arms[side]=welcome?welcomeArm(sh,s,welcome):solve(sh,hd,[s*.7,-1,.16]);
  const z=walk?-.14*Math.sin(phase)*s:0,ay=.08+(walk?.075*Math.max(0,Math.sin(phase)*s):0);let hip=[s*.1+root[0],root[1],root[2]],ankle=[s*.105,ay,z],knee=[s*.105,.53+bob,.05+z*.55];
  if(reach){let d=sub(ankle,hip),l=Math.hypot(...d),v=unit(d),pole=unit(sub([0,0,1],mul(v,v[2]))),mid=add(hip,mul(d,.5));knee=add(mid,mul(pole,Math.sqrt(Math.max(.002,.455**2-(l/2)**2))));}
  legs[side]={hip,knee,ankle,toe:[s*.12,ay-.048,z+.15]};}
 return {root,chest,neck,head,arms,legs};
}
export function sampleMotion(lib,id,variant,t){
 const e=lib.meta.entries.find(e=>e.id===id&&e.variant===(variant|| (id==="propeller"?"fore":"default")));if(!e)return null;
 const r=((t/e.period%1)+1)%1*e.frames,i=Math.floor(r),f=r-i,a=e.offset+i*e.stride,b=e.offset+(i+1)%e.frames*e.stride,D=lib.data,read=j=>mix(D[a+j],D[b+j],f)/1000;
 let hands={};for(let k=0;k<2;k++)if(D[a+k*3]!==32767&&D[b+k*3]!==32767)hands[k===0?"R":"L"]=[read(k*3),read(k*3+1),read(k*3+2)];
 let frame=null;if(id==="propeller"){
  let A=D[a+6]/10000,B=D[b+6]/10000;if(B<A-.5)B+=1;if(B>A+.5)B-=1;let p=((mix(A,B,f)%1)+1)%1,track=lib[variant==="back"?"back":"fore"].frames,r=p*track.length,k=Math.floor(r);frame=blend(track[k%track.length],track[(k+1)%track.length],r-k);
 }
 let pos=7,cloth=e.dims.map(([cols,rows])=>{let xyz=new Float32Array(cols*rows*3);for(let n=0;n<xyz.length;n++)xyz[n]=read(pos++);return{cols,rows,xyz};});return{frame:frame||authoredPose("wave",t,hands),cloth,entry:e};
}
// Cloth points are stored row by row (index = y*cols + x).
// Rebuild this when the grid changes, not just the point count: 4x12 and 8x6 both have 48 points,
// and a stale index tears the towel into spikes.
export function clothIndex({cols,rows}){const idx=[];for(let y=0;y<rows-1;y++)for(let x=0;x<cols-1;x++){const k=y*cols+x;idx.push(k,k+1,k+cols,k+1,k+cols+1,k+cols);}return idx;}
function disposeObject(o){o.traverse(x=>{if(x.isMesh){x.geometry?.dispose();for(let m of [].concat(x.material||[])){for(let v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose?.();}}});}
export class Master{
 constructor(parent,onError){this.root=new T.Group();parent.add(this.root);this.epoch=0;this.onError=onError;this.cloths=[];this.mat=new T.MeshStandardMaterial({color:0xf2eee3,side:T.DoubleSide,roughness:.88});this.loader=new GLTFLoader();this.library=motionLibrary().then(x=>(this.lib=x,this.lastAction&&this.set(this.lastAction),this.onModelReady?.())).catch(e=>onError?.(e));}
 async load(id){let token=++this.epoch;try{const g=await this.loader.loadAsync(new URL("fig3d/"+id+".glb",import.meta.url).href);if(token!==this.epoch){disposeObject(g.scene);return;}if(this.model){this.onBeforeModelChange?.();this.root.remove(this.model);disposeObject(this.model);}this.model=g.scene;this.root.scale.setScalar((HEIGHT[id]||BIND_H)/BIND_H);this.bones={};g.scene.traverse(o=>{if(o.isBone)this.bones[o.name]=o;});this.apply=bindAufguss(g.scene);this.root.add(g.scene);if(this.lastAction)this.set(this.lastAction);this.onModelReady?.();}catch(e){this.onError?.(e);}}
 set(action,station=this.station){this.station=station;this.lastAction=action;this.root.visible=!!action?.stance;if(!action?.stance)return;let {x,y,yaw}=action.stance;this.root.position.set(x,0,y);this.root.rotation.y=yaw*Math.PI/180;
  const sample=action.active&&this.lib?sampleMotion(this.lib,action.techniqueId,action.variant,action.local):null,targets=sample?null:handTargets(action,station),pose=sample?.frame||authoredPose(action.action,action.local||0,targets?.hands,!!targets,action);this.ritual=targets;this.pose=pose;this.apply?.(pose);this.root.updateMatrixWorld(true);this.replay=!!sample;
  const clothes=sample?.cloth||[];while(this.cloths.length<clothes.length){let mesh=new T.Mesh(new T.BufferGeometry(),this.mat);mesh.frustumCulled=false;this.root.add(mesh);this.cloths.push(mesh);}
  this.cloths.forEach((m,i)=>{const s=clothes[i];m.visible=!!s;if(!s)return;let g=m.geometry;if(m.userData.grid!==s.cols+"x"+s.rows){m.userData.grid=s.cols+"x"+s.rows;g.dispose();g=m.geometry=new T.BufferGeometry();g.setIndex(clothIndex(s));g.setAttribute("position",new T.BufferAttribute(s.xyz,3));}else{g.getAttribute("position").array.set(s.xyz);g.getAttribute("position").needsUpdate=true;}g.computeVertexNormals();});

 }
 dispose(){this.epoch++;this.onBeforeModelChange?.();if(this.model)disposeObject(this.model);for(let m of this.cloths)m.geometry.dispose();this.mat.dispose();this.root.removeFromParent();}
}
