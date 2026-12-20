/* Aufguss Studio R3.5. Run with Node 22+ in the integrated repository.
   Uses real Three.js skin and projection math. No WebGL context is required. */
import assert from "node:assert/strict";
import { readFileSync as read } from "node:fs";
import { createRequire } from "node:module";
import * as T from "../vendor/three/three.module.min.js";
import { GLTFLoader } from "../vendor/three/GLTFLoader.js";
import { bindAufguss, localPose } from "../fig3d/motion.mjs";
import { Master, HEIGHT, BIND_H, authoredPose } from "../master3d.mjs";
import { compile, at, navigation } from "../choreography.mjs";
import { world } from "../ritual.mjs";
import { RoomView, cameraAt, cameraPlan, followInput } from "../room3d.mjs";
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1000,height:1094,close(){}});
const req=createRequire(import.meta.url),C=req("../cabin.js"),F=req("../towelflow.js"),catalog=F.catalog(req("../assets/data/towelflow-v1.json"));
const file=x=>new URL("../"+x,import.meta.url);
const plan={rounds:2,total:25/60+6+1+.25,phases:[{type:"intro",dur:25/60},...["towel","both"].map((tool,i)=>({type:"round",dur:3,tool,scentId:i===1?"mint":"lemon",steps:[{kind:"pour",ml:125+i*10},{kind:"tech",chosen:"propeller"},{kind:"tech",chosen:"delphin"}]})),{type:"abFinal",dur:1,steps:[{kind:"tech",chosen:"delphin"}]},{type:"closing",dur:.25}]};
const opt={allowSide:true,allowClipped:true},V=a=>new T.Vector3(...a),dist=(a,b)=>V(a).distanceTo(V(b)),finite=x=>x.toArray().every(Number.isFinite);
function scene(p,rec){
 const v=Object.create(RoomView.prototype);
 Object.assign(v,{C,scene:new T.Scene(),camera:new T.PerspectiveCamera(54,1.08,.045,100),
  controls:{enabled:true,target:new T.Vector3(),update(){v.camera.lookAt(this.target)}},
  isShow:true,view:"orbit",wantMaster:false,wantCrowd:true,renderer:{render(){v.camera.updateMatrixWorld(true)}}});
 v.setPlan(p);v.setRecord(rec);return v;
}
const entries=[];
for(const name of ["aufguss","finnish","event","panorama"]){
 const p=C.preset(name),saved=JSON.stringify(p),rec=compile(C,p,plan,catalog,opt),seg=rec.segments[0];
 assert.equal(JSON.stringify(p),saved);assert.equal(seg.duration,25);assert.equal(seg.action,"welcome");
 assert(rec.station&&seg.stance&&seg.welcomeScale===1);assert.deepEqual(rec.start,seg.stance);
 const nav=navigation(C,p,{station:rec.station});assert(nav.free(rec.start.x,rec.start.y));
 assert(Math.abs(rec.duration-60*plan.total)<1e-6);
 const walk=rec.segments.find(s=>s.action==="walk");
 assert(walk&&dist(walk.path[0],[seg.stance.x,seg.stance.y])<1e-7);
 assert(rec.segments.filter(s=>s.pourMl>0).length===4);
 const v=scene(p,rec);entries.push({name,v,rec,p});
 const point=at(rec,10),pose=authoredPose("welcome",10,null,false,point);
 const raised=point.showSide>0?"R":"L",other=raised==="R"?"L":"R",arm=pose.arms[raised];
 assert(dist(arm.sh,arm.wr)>.60&&dist(arm.sh,arm.hd)>.67);
 assert(Math.abs(arm.hd[1]-pose.chest[1])<.115);assert(pose.arms[other].hd[1]<.93);
 const a=V(world(point.stance,arm.sh)),d=V(world(point.stance,arm.hd)).sub(a).setY(0).normalize();
 const stove=new T.Vector3(p.oven[0],0,p.oven[1]).sub(a).setY(0).normalize();
 assert(d.dot(stove)>.9,name+" must reach toward oven");
 for(const t of [4,16]){
  const pose=authoredPose("welcome",t,null,false,at(rec,t));
  assert(pose.arms.R.hd[0]-pose.arms.L.hd[0]>1.35);
  for(const a of Object.values(pose.arms))assert(a.hd[1]>1.32&&a.hd[1]<1.55);
 }
 let minMargin=Infinity,previous;
 for(let i=0;i<500;i++){
  const t=i/20,act=at(rec,t),pose=authoredPose("welcome",t,null,false,act);
  for(const b of Object.values(localPose(pose))){assert(b.position.every(Number.isFinite));assert(Math.abs(Math.hypot(...b.quaternion)-1)<1e-6);}
  for(const side of ["R","L"]){
   const limb=pose.arms[side];
   assert(Math.abs(dist(limb.sh,limb.el)-.335)<1e-6&&Math.abs(dist(limb.el,limb.wr)-.275)<1e-6);
   if(previous)assert(dist(limb.hd,previous.arms[side].hd)<.065,"discontinuous hand trajectory");
   // Segment-to-cylinder planar check, deliberately ignoring height. Use
   // the tallest scale, a 7 cm arm/fingertip envelope and parked prop radii.
   for(const [u,w] of [["sh","el"],["el","wr"],["wr","hd"]]){
    const x=k=>V(world(act.stance,limb[k].map(a=>a*HEIGHT.henrik/BIND_H))).setY(0);
    const line=new T.Line3(x(u),x(w));
    for(const [key,r] of [["bucket",.175],["ladle",.10]]){
     const prop=V(rec.station.points[key]).setY(0);
     const margin=line.closestPointToPoint(prop,true,new T.Vector3()).distanceTo(prop)-r-.07;
     minMargin=Math.min(minMargin,margin);assert(margin>0,name+" arm intersects "+key);
    }
   }
  }
  previous=pose;
 }
 const pick=rec.segments.find(s=>s.action==="pour-first"),wave=rec.segments.find(s=>s.active||s.fanWave);
 assert(pick&&wave);
 for(const aspect of [.85,1.08,1.65]){
  v.camera.aspect=aspect;v.camera.updateProjectionMatrix();v.composeShots();
  const shots=v.shots,far=shots.frames.wide;
  assert(cameraAt(shots,10)===shots.frames.welcome);
  assert(cameraAt(shots,pick.start)===shots.frames.pour);
  const medium=cameraAt(shots,wave.start);
  assert(medium.eye.distanceTo(medium.focus)<far.eye.distanceTo(far.focus));
  for(const f of ["welcome","pour"])assert(shots.frames[f].eye.distanceTo(shots.frames[f].focus)<far.eye.distanceTo(far.focus));
  for(const move of shots.moves){
   for(const t of [move.start,move.end]){
    const A=cameraAt(shots,t-.001),B=cameraAt(shots,t+.001);
    assert(A.eye.distanceTo(B.eye)<.00001&&A.focus.distanceTo(B.focus)<.00001);
   }
   for(let i=0;i<=80;i++){
    const f=cameraAt(shots,move.start+(move.end-move.start)*i/80);
    assert(finite(f.eye)&&finite(f.focus)&&f.eye.distanceTo(f.focus)>1.5);
   }
  }
  for(const mode of ["guest","auto"]){
   v.setAutomatic(false);v.setCamera(mode==="guest"?"guest":"orbit");v.setAutomatic(mode==="auto");
   v.update(4,at(rec,4));const initial=v.camera.position.clone();
   for(const t of [4,10,16]){
    const act=at(rec,t),po=authoredPose("welcome",t,null,false,act);v.update(t,act);
    if(aspect===1.08){
     v.scene.updateMatrixWorld(true);
     const eye=v.camera.position;
     for(const q of [po.arms.R.hd,po.arms.L.hd,po.head]){
      const ray=V(world(act.stance,q)).sub(eye);
      const rc=new T.Raycaster(eye,ray.clone().normalize(),0,ray.length()-.05);
      assert(!rc.intersectObjects([...v.crowd.batches.values()]).length,name+" "+mode+" crowd occlusion");
     }
    }
    for(const height of Object.values(HEIGHT)){
     const proj=q=>V(world(act.stance,q.map(x=>x*height/BIND_H))).project(v.camera);
     for(const q of [po.arms.R.hd,po.arms.L.hd,[0,1.91,0]]){
      const xy=proj(q);assert(Math.abs(xy.x)<.995&&Math.abs(xy.y)<.995&&xy.z<1,name+" "+mode+" "+aspect+" clipped at "+t+": "+xy.toArray());
     }
     if(t===10)assert(Math.abs(proj(po.arms[raised].hd).x-proj(po.chest).x)>.11,name+" foreshortened");
    }
   }
   v.update(pick.start,at(rec,pick.start));if(mode==="guest")assert(initial.equals(v.camera.position));
   else {
    assert(v.camera.position.distanceTo(initial)>.1);
    const stones=V(rec.station.stone).project(v.camera);assert(Math.abs(stones.x)<.85&&Math.abs(stones.y)<.85);
    v.update(10,point);assert(initial.distanceTo(v.camera.position)<1e-7);
    v.setAutomatic(false);v.update(wave.start,at(rec,wave.start));assert(initial.distanceTo(v.camera.position)<1e-7);
   }
  }
 }
 console.log(name+": 500 welcome poses, minimum conservative prop margin "+(100*minMargin).toFixed(1)+" cm; guest and automatic camera projections at 3 aspect ratios");
}
// Carry the actual GLBs through the new pose, checking knuckles and skinned
// extremities against the physical station across all four built-in presets.
for(const [id,height] of Object.entries(HEIGHT)){
 const bytes=read(file("fig3d/"+id+".glb")),ab=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
 const scene=(await new GLTFLoader().parseAsync(ab,"")).scene,root=new T.Group(),bones={},skins=[];
 root.add(scene);root.scale.setScalar(height/BIND_H);scene.traverse(o=>{if(o.isBone)bones[o.name]=o;if(o.isSkinnedMesh)skins.push(o);});
 assert.equal(Object.keys(bones).length,20);assert(skins.length>0);
 const m=Object.create(Master.prototype);Object.assign(m,{root,bones,apply:bindAufguss(scene),cloths:[],mat:new T.MeshStandardMaterial()});
 for(const {rec,name} of entries){
  for(const t of [0,2,4,6,8,9,10,11,12,13,14,15,16,17,18,19,22,24.99,10]){
   const action=at(rec,t);m.set(action,rec.station);assert(!m.ritual&&!m.replay);
   for(const side of ["R","L"]){
    const bone=bones["hd_"+side].getWorldPosition(new T.Vector3());
    assert(bone.distanceTo(V(world(action.stance,m.pose.arms[side].hd.map(x=>x*height/BIND_H))))<1e-6);
   }
   for(const mesh of skins){
    mesh.skeleton.update();const q=new T.Vector3(),pts=rec.station.points;
    const stride=[10,16].includes(t)?1:41;
    for(let i=0;i<mesh.geometry.attributes.position.count;i+=stride){
     mesh.getVertexPosition(i,q).applyMatrix4(mesh.matrixWorld);assert(finite(q));
     if(q.y<.7||q.y>1.46)continue;
     for(const [key,r] of [["ladle",.10],["bucket",.175]]){
      const p=pts[key];assert(Math.hypot(q.x-p[0],q.z-p[2])>r,name+" "+id+" mesh vs "+key);
     }
    }
   }
  }
 }
 console.log(id+": 20 joints and actual skinned GLB positions verified, including all vertices at 10 and 16 s");
}
class Target{
 constructor(){this.listeners=new Map();}
 addEventListener(type,fn){this.listeners.set(type,fn);}
 removeEventListener(type,fn){assert.equal(this.listeners.get(type),fn);this.listeners.delete(type);}
 fire(type){this.listeners.get(type)?.();}
}
const surface=new Target(),media=new Target(),changes=[];
media.matches=false;
const {v,rec}=entries[0];v.setCamera("orbit");v.update(10,at(rec,10));
const control=followInput(surface,media,(on,reduced)=>{changes.push([on,reduced]);v.setAutomatic(on);});
assert(control.active);
for(const type of ["pointerdown","wheel","touchstart"]){
 control.set(true);v.update(10,at(rec,10));const eye=v.camera.position.clone();
 surface.fire(type);assert(!control.active&&!v.automatic);v.update(65,at(rec,65));assert(eye.equals(v.camera.position));
}
control.set(true);media.matches=true;media.fire("change");assert(!control.active);
control.set(true);assert(!control.active);media.matches=false;media.fire("change");assert(!control.active);
control.set(true);assert(control.active);control.dispose();assert.equal(surface.listeners.size+media.listeners.size,0);
media.matches=true;const reduced=followInput(surface,media,on=>assert(!on));assert(!reduced.active);reduced.dispose();
const shots=v.shots,mid=shots.moves[0].start+1;v.directCamera(mid);v.cameraSample(mid+.10,1);
const blend=v.travel;assert(blend);v.cameraFrame(blend.now+blend.ms/2);assert(Math.abs(v.displayTime-mid-.05)<1e-6);
v.setAutomatic(false);v.cameraFrame(blend.now+blend.ms);assert(!v.travel);
const blank=cameraPlan({segments:[]},v.p,v.bounds);assert.equal(cameraAt(blank,0),blank.frames.wide);
for(const {v} of entries)v.clear();
console.log("PASS R3.5: input cancellation, reduced motion at load and runtime, cleanup, camera interpolation, seek and fallback. Headless Three.js; browser WebGL and device performance untested.");
