/* Shared three.js room. All plan coordinates x/y -> world x/z; vertical -> world y. */
import * as T from "./vendor/three/three.module.min.js";
import { OrbitControls } from "./vendor/three/OrbitControls.js";
import { FlowLayer } from "./room-flow.mjs";
import { Crowd } from "./crowd3d.mjs";
import { Master } from "./master3d.mjs";
import { planStation } from "./choreography.mjs";
import { RitualProps } from "./props3d.mjs";
import { Atmosphere, woodTexture, tileTexture } from "./atmos3d.mjs";
const wood=[0xc0915a,0xb88a55,0xc99a62,0xb3824f],bench=[0xdcb27a,0xd2a76f,0xe0bb86];
const mat=(color,roughness=.83)=>new T.MeshStandardMaterial({color,roughness});
const shade=(r)=>Math.floor(Math.abs(Math.sin(r*81.78)*43758.54)%1*4);
// Fixed shot endpoints in room coordinates. Animation is evaluated from the
// compiled show time so seeking never starts a second, independent timeline.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const V=(x,y,z)=>new T.Vector3(x,y,z);
const rad=Math.PI/180;
function shot(focus,yaw,pitch,distance){
 const y=yaw*rad,p=pitch*rad;
 return {focus,eye:focus.clone().addScaledVector(V(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p)),distance)};
}
// A stationary medium frame for the complete stroke. Each recorded cloth
// vertex travels linearly between samples, so fitting the endpoints fits
// the whole path. Work in the actor's local space, once per shot plan.
function waveFrame(group,aspect,seats,lib,scale,oven){
 const first=group[0],m=first.stance,spread=first.action==="spread";
 // Bisect the actual headings of a continuous group, including wrap at ±180°.
 // Prefer the side with fewer tall benches in the foreground.
 const facing=Math.atan2(group.reduce((sum,s)=>sum+Math.sin(s.stance.yaw*rad),0),
  group.reduce((sum,s)=>sum+Math.cos(s.stance.yaw*rad),0))/rad;
 const focus=V(m.x,(spread?1.19:1.09)*scale,m.y);
 focus.addScaledVector(V(Math.sin(facing*rad),0,Math.cos(facing*rad)),.2*scale);
 function obstruction(offset){
  const a=(facing+offset)*rad;
  const dx=oven[0]-m.x,dz=oven[1]-m.y;
  let cost=dx*Math.sin(a)+dz*Math.cos(a)>0?4*Math.max(0,.95-Math.abs(dx*Math.cos(a)-dz*Math.sin(a))):0;
  for(const s of seats){
   const x=s.x-focus.x,z=s.y-focus.z;
   const along=x*Math.sin(a)+z*Math.cos(a),side=x*Math.cos(a)-z*Math.sin(a);
   if(along>.25&&along<5)cost+=Math.max(0,1.8-Math.abs(side))*Math.max(0,s.head-.35*along);
  }
  return cost;
 }
 const deviation=Math.max(...group.map(s=>Math.abs((s.stance.yaw-facing+540)%360-180)));
 const angle=Math.min(spread?58:36,Math.max(0,60-deviation));
 const yaw=facing+(obstruction(-angle)<obstruction(angle)?-angle:angle),pitch=spread?25:26;
 const eye=shot(V(0,0,0),yaw,pitch,1).eye;
 const right=V(Math.cos(yaw*rad),0,-Math.sin(yaw*rad)),up=eye.clone().cross(right);
 const ty=Math.tan(27*rad)*.88,tx=ty*Math.max(.1,aspect);
 let d=3.45*scale;
 const q=V(0,0,0);
 for(const s of group){
  const st=s.stance,c=Math.cos(st.yaw*rad),sn=Math.sin(st.yaw*rad);
  function fitPoint(x,y,z){
   q.set(st.x+(c*x+sn*z)*scale,y*scale,st.y+(c*z-sn*x)*scale).sub(focus);
   d=Math.max(d,q.dot(eye)+Math.max(Math.abs(q.dot(right))/tx,Math.abs(q.dot(up))/ty));
  }
  for(const x of [-.38,.38])for(const z of [-.3,.32]){
   fitPoint(x,-.045,z);fitPoint(x,2.06,z);
  }
  const id=s.techniqueId,variant=s.variant||(id==="propeller"?"fore":"default");
  const e=s.active&&lib?.meta.entries.find(v=>v.id===id&&v.variant===variant);
  if(e){
   const a=lib.data;
   for(let i=0;i<e.frames;i++){
    const start=e.offset+i*e.stride;
    for(let k=start+7;k<start+e.stride;k+=3)fitPoint(a[k]/1000,a[k+1]/1000,a[k+2]/1000);
   }
  }else{
   // Open fan or provisional framing while the replay is loading.
   const r=s.fanWave?1.24:1.65;
   for(let i=0;i<20;i++)for(const y of [.5,s.fanWave?2.16:2.55])
    fitPoint(r*Math.sin(i*Math.PI/10),y,r*Math.cos(i*Math.PI/10));
  }
 }
 return shot(focus,yaw,pitch,d+.04);
}
export function cameraPlan(record,p,b,aspect=1,seats=[],lib=null,scale=1){
 const segments=record?.segments||[],intro=segments.find(s=>s.action==="welcome"&&s.stance);
 const m=intro?.stance||record?.start,station=record?.station?.stance;
 const width=b.maxX-b.minX,depth=b.maxY-b.minY,roomR=Math.max(width,depth,p.h);
 const fit=Math.max(1,1/Math.max(.25,aspect));
 const wide=shot(V((b.minX+b.maxX)/2,p.h*.45,(b.minY+b.maxY)/2),39,34,roomR*1.58*fit);
 const frames={wide};
 if(m){
  const bearing=Math.atan2(p.oven[0]-m.x,p.oven[1]-m.y)/rad;
  const delta=(bearing-m.yaw+540)%360-180,sign=delta<0?-1:1;
  // Favor the side that separates the extended arm from the chest.
  const yaw=m.yaw-sign*clamp(76-Math.abs(delta),-27,30);
  const target=V(m.x,1.10,m.y).addScaledVector(V(Math.cos(yaw*rad),0,-Math.sin(yaw*rad)),.20*sign);
  const distance=Math.max(2.74,2.38*fit);
  // Elevate the close view when the sightline crosses a seated row.
  const behindRow=seats.some(seat=>{
   const dx=seat.x-target.x,dz=seat.y-target.z;
   const along=dx*Math.sin(yaw*rad)+dz*Math.cos(yaw*rad);
   const across=dx*Math.cos(yaw*rad)-dz*Math.sin(yaw*rad);
   return along>.4&&along<distance+.42&&Math.abs(across)<.95;
  });
  frames.welcome=shot(target,yaw,behindRow?29:12,distance);
 }
 if(station){
  const [x,z]=p.oven,base=V(station.x,1.03,station.y),stones=V(x,p.r2.oven.height,z);
  const focus=base.clone().lerp(stones,.34);focus.y=Math.max(1.03,stones.y+.13);
  // Look across the grip and stone bed, with enough elevation to see the water.
  const angle=station.yaw-record.station.side*88;
  const other=station.yaw+record.station.side*88;
  const nearest=val=>Math.abs(((val-39+540)%360)-180);
  const yaw=nearest(angle)<=nearest(other)?angle:other;
  frames.pour=shot(focus,yaw,26,Math.max(2.75,2.55*fit,base.distanceTo(stones)*2.3));
 }
 // Hold through the last active frame. Combine quick turns in place
 // into one envelope so the camera never whips around between guests.
 const holds=[];
 for(const s of segments){
  if(!s.stance)continue;
  if(s.action==="ladle-pick"&&station){
   const end=segments.find(x=>x.action==="ladle-stow"&&x.round===s.round&&x.start>s.start);
   if(end)holds.push({key:"pour",start:s.start,end:end.end});
  }else if(s.action==="close"){
   const m=s.stance,key="close"+holds.length;
   frames[key]=shot(V(m.x,1.08,m.y),m.yaw-30,15,Math.max(3,2.52*fit));
   holds.push({key,start:s.start,end:s.end});
  }else if(s.active||s.fanWave){
   const last=holds.at(-1),q=last?.group?.[0].stance;
   if(q&&(s.start-last.end<.01||(s.start-last.end<.85&&Math.hypot(s.stance.x-q.x,s.stance.y-q.y)<.38))){
    last.group.push(s);last.end=s.end;
   }else holds.push({key:"wave"+holds.length,start:s.start,end:s.end,group:[s]});
  }
 }
 const moves=[];
 let start=intro?.start===0?"welcome":"wide",current=start,until=start==="welcome"?intro.end:0;
 function move(to,a,z){
  if(current===to)return;
  if(z<=a){if(!z){start=current=to;return;}a=Math.max(moves.at(-1)?.end||0,z-1);}
  if(z>a)moves.push({from:current,to,start:a,end:z});
  current=to;
 }
 for(const h of holds){
  if(h.group)frames[h.key]=waveFrame(h.group,aspect,seats,lib,scale,p.oven);
  const gap=h.start-until;
  if(gap>=7.5&&current!=="wide"){
   // One second of room context, only during a change of position.
   const middle=(until+h.start)/2;
   move("wide",Math.max(until,middle-4.25),middle-.5);
   move(h.key,middle+.5,Math.min(h.start,middle+4.25));
  }else move(h.key,Math.max(until,h.start-4.5),h.start);
  until=h.end;
 }
 if(record?.duration>until+.6&&!current.startsWith("close")){
  const last=segments.at(-1)?.stance;
  if(last&&holds.length){
   frames.finish=shot(V(last.x,1.11,last.y),last.yaw-30,17,Math.max(3.35,2.65*fit));
   move("finish",until,Math.min(until+4,record.duration));
  }else move("wide",until,Math.min(until+4,record.duration));
 }
 return {frames,moves,start};

}
export function cameraAt(plan,t){
 let key=plan.start;
 for(const m of plan.moves){
  if(t<m.start)break;
  if(t>=m.end){key=m.to;continue;}
  const f=(t-m.start)/(m.end-m.start),u=f*f*f*(10+f*(-15+6*f));
  const a=plan.frames[m.from],b=plan.frames[m.to];
  // Spherical travel keeps the lens outside the subject during large turns.
  const offset=s=>s.eye.clone().sub(s.focus);
  const av=offset(a),bv=offset(b),da=av.length(),db=bv.length();
  const az=v=>Math.atan2(v.x,v.z),el=(v,d)=>Math.asin(v.y/d);
  const turn=az(bv)-az(av),yaw=az(av)+Math.atan2(Math.sin(turn),Math.cos(turn))*u;
  const focus=a.focus.clone().lerp(b.focus,u);
  return shot(focus,yaw/rad,(el(av,da)*(1-u)+el(bv,db)*u)/rad,da*(1-u)+db*u);
 }
 return plan.frames[key];
}

// Own the input listeners only for a Show. Pointer capture runs before
// OrbitControls; a touch cancels the director even when there is no drag.
export function followInput(canvas,media,change,initial=true){
 let active=!!initial&&!media?.matches;
 const set=value=>{active=!!value&&!media?.matches;change(active,!!media?.matches);};
 const interrupt=()=>{if(active)set(false);};
 const preference=()=>set(false);
 const events=["pointerdown","touchstart","wheel"];
 for(const name of events)canvas.addEventListener(name,interrupt,{capture:true,passive:true});
 media?.addEventListener?.("change",preference);
 if(!media?.addEventListener)media?.addListener?.(preference);
 set(active);
 return {get active(){return active;},set,interrupt,dispose(){
  for(const name of events)canvas.removeEventListener(name,interrupt,true);
  media?.removeEventListener?.("change",preference);
  if(!media?.removeEventListener)media?.removeListener?.(preference);
 }};
}

export class RoomView{
 constructor(host,C,{crowd=true,master=true,onError}={}){
  this.host=host;this.C=C;this.wantCrowd=crowd;this.wantMaster=master;this.onError=onError;this.renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"});this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));this.renderer.setClearColor(0x120d0a);this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.35;host.append(this.renderer.domElement);
  this.scene=new T.Scene();this.fillLight=new T.HemisphereLight(0xffd6a8,0x2a1a12,.95);this.scene.add(this.fillLight);let light=new T.DirectionalLight(0xffd2a0,.75);light.position.set(-2,6,3);this.scene.add(light);
  this.camera=new T.PerspectiveCamera(54,1,.045,100);this.controls=new OrbitControls(this.camera,this.renderer.domElement);this.controls.enableDamping=true;this.controls.maxPolarAngle=Math.PI*.49;this.controls.minDistance=.5;this.controls.maxDistance=32;this.view="orbit";
  this.resize=new ResizeObserver(()=>this.size());this.resize.observe(host);this.size();this.figureId="alyona";
 }
 size(){let w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h,false);if(this.field)this.fieldMaterial.uniforms.resolution.value=this.renderer.domElement.height;this.camera.aspect=w/h;this.camera.updateProjectionMatrix();if(this.record)this.composeShots();this.draw();}
 clear(){this.atmos?.dispose();this.atmos=null;this.clearFlow();this.shots=null;this.travel=null;this.lastAction=null;this.record=null;this.props?.dispose();this.props=null;this.master?.dispose();this.crowd?.dispose();this.field?.geometry.dispose();this.field?.material.dispose();this.master=this.crowd=this.field=null;if(this.room){this.room.traverse(o=>{if(o.isMesh){o.geometry?.dispose();for(let m of [].concat(o.material||[]))m.dispose?.();}});this.scene.remove(this.room);}this.room=null;}
 setPlan(input,{camera=this.view}={}){
  const C=this.C,p=C.normalize(input),v=C.validate(p);if(v.errors.length)throw Error(v.errors.join(", "));this.clear();this.p=p;this.room=new T.Group();this.scene.add(this.room);this.wallGroups=[];this.doors=[];
  // Wood grain and floor tiles are drawn once per view and shared by every room (none without a DOM, e.g. in checks).
  this.tex??=typeof document==="undefined"?{wood:[],bench:[],floor:null}:{wood:[1,2,3,4].map(woodTexture),bench:[5,6,7].map(woodTexture),floor:tileTexture()};
  const materials=wood.map((x,i)=>Object.assign(mat(x,.78),{map:this.tex.wood[i]??null})),boards=bench.map((x,i)=>Object.assign(mat(x,.7),{map:this.tex.bench[i]??null})),edge=mat(0x5c3e2a),metal=mat(0x2a2f2f,.42),stone=mat(0x585b59,.92),floor=Object.assign(mat(0xffffff,.55),{map:this.tex.floor}),glass=new T.MeshStandardMaterial({color:0x7daca9,transparent:true,opacity:.28,roughness:.2,depthWrite:false,side:T.DoubleSide});
  // Static boxes are batched by material per group, preserving cutaway walls independently.
  const batches=new Map(),box=(parent,x,y,z,w,h,d,m,rot=0)=>{if(w<=0||h<=0||d<=0)return;let key=parent.uuid+m.uuid,arr=batches.get(key)||{parent,m,a:[]};arr.a.push([x,y,z,w,h,d,rot]);batches.set(key,arr);};
  const shape=new T.Shape();p.pts.forEach((a,i)=>i?shape.lineTo(a[0],-a[1]):shape.moveTo(a[0],-a[1]));shape.closePath();let f=new T.Mesh(new T.ShapeGeometry(shape),floor);f.rotation.x=-Math.PI/2;this.room.add(f);
  for(let i=0;i<p.pts.length;i++){
   let w=C.wall(p.pts,i),g=new T.Group();g.position.set(w.a[0],0,w.a[1]);g.rotation.y=-Math.atan2(w.d[1],w.d[0]);this.room.add(g);this.wallGroups.push({g,w});let os=p.r2.openings.filter(o=>o.wall===i),xx=[0,w.L],yy=[0,p.h];for(let o of os){xx.push(Math.max(0,o.t*w.L-o.width/2),Math.min(w.L,o.t*w.L+o.width/2));yy.push(o.z,o.z+o.height);}for(let a=.16;a<w.L;a+=.16)xx.push(a);xx.sort((a,b)=>a-b);yy.sort((a,b)=>a-b);
   for(let j=1;j<xx.length;j++)for(let k=1;k<yy.length;k++){let x=(xx[j]+xx[j-1])/2,y=(yy[k]+yy[k-1])/2;if(os.some(o=>Math.abs(x-o.t*w.L)<o.width/2&&y>o.z&&y<o.z+o.height))continue;box(g,x,y,0,xx[j]-xx[j-1]-.004,yy[k]-yy[k-1],.10,materials[shade(i*113+j)]);}
   for(let o of os){let x=o.t*w.L,z=o.z+o.height/2;for(let d of [-1,1])box(g,x+d*o.width/2,z,0,.045,o.height+.06,.13,edge);box(g,x,o.z+o.height,0,o.width+.06,.052,.13,edge);
    if(o.kind==="window"){box(g,x,z,0,o.width-.06,o.height-.06,.03,glass);box(g,x,o.z,0,o.width,.055,.14,edge);}
    if(o.kind==="door"){let pivot=new T.Group();pivot.position.set(x-o.width/2,o.z,0);g.add(pivot);let leaf=new T.Mesh(new T.BoxGeometry(o.width-.045,o.height-.045,.06),glass);leaf.position.set(o.width/2,o.height/2,0);pivot.add(leaf);let handle=new T.Mesh(new T.BoxGeometry(.035,.18,.08),edge);handle.position.set(o.width-.12,o.height*.5,.07);pivot.add(handle);this.doors.push(pivot);}
    if(o.kind==="inlet"||o.kind==="outlet")for(let h=.03;h<o.height;h+=.06)box(g,x,o.z+h,0,o.width-.04,.022,.08,metal);
   }
  }
  for(const b of C.benches(p)){let rot=-Math.atan2(b.d[1],b.d[0]),dep=b.d1-b.d0,slats=Math.ceil(dep/.11);for(let k=0;k<slats;k++){let q=C.at(b,b.L/2,b.d0+(k+.5)*dep/slats);box(this.room,q[0],b.h-.035,q[1],b.L-.035,.07,dep/slats-.009,boards[k%3],rot);}for(let q0=.14;q0<b.L;q0+=.9){let q=C.at(b,q0,b.d1-.09);box(this.room,q[0],b.h/2-.035,q[1],.07,b.h-.07,.07,edge,rot);}}
  const [ox,oz]=p.oven,o=p.r2.oven;box(this.room,ox,o.height*.47,oz,o.width,o.height*.94,o.depth,metal);box(this.room,ox,o.height-.08,oz,o.width+.035,.08,o.depth+.035,metal);
  const rocks=new T.InstancedMesh(new T.IcosahedronGeometry(.09,0),stone,30),dummy=new T.Object3D();for(let i=0;i<30;i++){const r=Math.sqrt((i+.5)/30);dummy.position.set(ox+Math.sin(i*2.39)*o.width*.43*r,o.height-.025+(i%3)*.035,oz+Math.cos(i*2.39)*o.depth*.43*r);dummy.rotation.set(i,.7*i,.41*i);dummy.scale.set(1+.12*(i%3),.64+.1*(i%3),.87);dummy.updateMatrix();rocks.setMatrixAt(i,dummy.matrix);}this.room.add(rocks);
  for(let {parent,m,a} of batches.values()){let mesh=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,a.length);a.forEach(([x,y,z,w,h,d,r],i)=>{dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,r,0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);});parent.add(mesh);}
  const tiers=C.benches(p);this.seats=C.seats(p).map(s=>({...s,drop:s.seatH-(tiers.find(b=>b.wall===s.wall&&b.row===s.row-1)?.h||0)}));const upper=this.seats.filter(s=>s.row===2&&s.head<p.h-.08);this.guest=upper[Math.floor(upper.length/2)]||this.seats[Math.floor(this.seats.length/2)]||null;this.bounds=C.bounds(p.pts);
  this.atmos=new Atmosphere(this.scene,this.room,p,C);
  this.setStation(planStation(C,p));if(this.wantMaster){this.master=new Master(this.room,this.onError);this.master.onBeforeModelChange=()=>this.props?.detach();this.master.onModelReady=()=>{this.composeShots();if(this.lastAction)this.props?.update(this.lastTime,this.lastAction,this.master,this.record);this.draw();};this.master.load(this.figureId);}this.setCamera(camera);this.draw();
 }
 setStation(station){if(this.props&&JSON.stringify(this.props.station)===JSON.stringify(station))return;this.props?.dispose();this.props=new RitualProps(this.room,station);this.props.ceiling=this.p?.h;}
 setRecord(record){this.lastAction=null;this.lastTime=0;this.record=record;this.setStation(record?.station||null);this.props?.update(0,null,null,record);this.composeShots();}
 composeShots(){
  if(!this.isShow||!this.record||!this.bounds)return;
  this.travel=null;this.shots=cameraPlan(this.record,this.p,this.bounds,this.camera.aspect,this.seats,this.master?.lib,this.master?.root.scale.x);
  if(this.view==="guest")this.frameGuest();else this.directCamera(this.lastTime||0);
 }
 frameGuest(){
  // Retain a fixed seated eye. Center the angular span of both the master
  // and the stones so the off-center greeting stays visible from the bench.
  const m=this.record?.start;
  if(!m||!this.isShow||this.view!=="guest")return;
  const eye=this.camera.position,[x,z]=this.p.oven;
  const intro=this.record?.segments?.find(s=>s.action==="welcome");
  if(intro&&this.guest){
   // If the default bench looks directly along the arm, pick a nearby
   // seat on that tier with a more legible side view of the hand.
   const score=seat=>{
    const angle=Math.atan2(seat.x-m.x,seat.y-m.y)/rad;
    const separation=Math.abs(Math.sin((intro.stoveYaw-angle)*rad));
    const turn=Math.abs((angle-m.yaw+540)%360-180);
    // Corner seats can sit directly below the knees of a perpendicular tier.
    const corner=this.seats.some(o=>o.wall!==seat.wall&&o.seatH>=seat.seatH&&Math.hypot(o.x-seat.x,o.y-seat.y)<.64);
    return (corner?10:0)+3*Math.max(0,.60-separation)+Math.max(0,turn-36)/35+
      .03*Math.hypot(seat.x-this.guest.x,seat.y-this.guest.y);
   };
   const pick=this.seats.filter(s=>s.row===this.guest.row&&s.head<this.p.h-.08)
    .reduce((best,s)=>score(s)<score(best)?s:best,this.guest);
   if(pick!==this.guest){
    this.guest=pick;
    eye.set(pick.x+pick.n[0]*.1,Math.min(pick.head,this.p.h-.14),pick.y+pick.n[1]*.1);
   }
  }
  const a=V(m.x,1.15,m.y).sub(eye),b=V(x,1.03,z).sub(eye);
  const distance=a.length(),r=Math.max(.65,distance);
  const dir=a.clone().normalize().lerp(b.normalize(),.34).normalize();
  this.camera.lookAt(eye.clone().add(dir));
  const spread=a.angleTo(dir)+Math.atan2(1.15,r);
  this.camera.fov=clamp(2*Math.atan(Math.tan(Math.min(1.25,spread))/Math.max(.35,this.camera.aspect))/rad,54,92);
  this.camera.updateProjectionMatrix();
 }
 setAutomatic(on){
  this.travel=null;this.automatic=!!on&&this.isShow&&this.view==="orbit";
  if(this.automatic){
   // Remove residual manual damping before the next direct camera pose.
   const damping=this.controls.enableDamping;this.controls.enableDamping=false;
   this.controls.update();this.controls.enableDamping=damping;
   this.directCamera(this.lastTime||0);
  }
  this.draw();
 }
 // Interpolate camera time between solver snapshots on animation frames.
 // An explicit seek or a paused update takes the exact requested pose.
 cameraSample(t,rate=0){
  if(!this.automatic||!this.shots)return;
  const now=performance.now(),from=this.displayTime??t;
  if(rate>0&&t>from&&t-from<rate*.6){
   this.travel={from,to:t,now,ms:clamp((t-from)*1000/rate,24,135)};
  }else{
   this.travel=null;this.directCamera(t);
  }
 }
 cameraFrame(now){
  const q=this.travel;
  if(!q||!this.automatic)return;
  const u=clamp((now-q.now)/q.ms,0,1);
  this.directCamera(q.from+(q.to-q.from)*u);
  if(u>=1)this.travel=null;
 }
 directCamera(t){
  if(!this.automatic||this.view!=="orbit"||!this.shots)return;
  this.displayTime=t;const shot=cameraAt(this.shots,t);
  this.camera.position.copy(shot.eye);this.controls.target.copy(shot.focus);
  this.camera.lookAt(shot.focus);
 }
 setCharacter(id){this.figureId=id;this.master?.load(id);}
 setCamera(view){if(view==="guest")this.automatic=false;this.camera.fov=54;this.camera.updateProjectionMatrix();this.view=view==="guest"&&this.guest?"guest":"orbit";let b=this.bounds;if(!b)return;let x=(b.minX+b.maxX)/2,z=(b.minY+b.maxY)/2,r=Math.max(b.maxX-b.minX,b.maxY-b.minY,this.p.h);
  if(this.view==="guest"){let s=this.guest;this.camera.position.set(s.x+s.n[0]*.1,Math.min(s.head,this.p.h-.14),s.y+s.n[1]*.1);this.camera.lookAt(this.p.oven[0],1.22,this.p.oven[1]);this.controls.enabled=false;this.frameGuest();}
  else{this.controls.enabled=true;this.controls.target.set(x,this.p.h*.48,z);this.camera.position.set(x+r*.86,this.p.h*.65+r*.82,z+r*1.04);this.controls.update();this.directCamera(this.lastTime||0);}
  if(this.wantCrowd){this.crowd?.dispose();this.crowd=new Crowd(this.room,this.seats,this.view==="guest"?this.guest?.id:null,this.camera);}this.draw();
 }
 clearFlow(){
  this.flow?.dispose();this.flow=null;this.flowState=null;this.layout=null;
 }
 setLayout(layout){
  this.clearFlow();this.layout=layout;
  if(this.field){this.room.remove(this.field);this.field.geometry.dispose();this.field.material.dispose();}
  const xyz=layout.xyz.slice(),n=xyz.length/3,geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.BufferAttribute(xyz,3));
  geo.setAttribute("intensity",new T.BufferAttribute(new Float32Array(n),1));
  geo.setAttribute("heat",new T.BufferAttribute(new Float32Array(n),1));
  this.fieldBase=layout.xyz;this.fieldCell=layout.cell;
  // Stable offsets within each volume element. The actual scalar field and
  // probe positions stay on their original grid. Heat view bypasses jitter.
  let seed=1234567;
  const jitter=Float32Array.from(xyz,(_,k)=>{
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   return (seed/4294967296-.5)*.84*layout.cell[k%3];
  });
  geo.setAttribute("jitter",new T.BufferAttribute(jitter,3));
  this.fieldMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,
   uniforms:{scale:{value:Math.max(...layout.cell)},heatMode:{value:0},resolution:{value:this.renderer?.domElement?.height||600}},
   vertexShader:`
    attribute float intensity,heat;
    attribute vec3 jitter;
    varying float a,h;
    uniform float scale,resolution;
    uniform int heatMode;
    void main(){
     bool vapour=heatMode==0;
     vec3 centre=position+(vapour?jitter:vec3(0.));
     vec4 p=modelViewMatrix*vec4(centre,1.);
     gl_Position=projectionMatrix*p;
     float width=vapour?resolution*2.15:155.;
     gl_PointSize=clamp(scale*width/max(.2,-p.z),2.,vapour?240.:95.);
     h=heat;
     a=vapour?min(.11,intensity*22.):.075;
     if(a<.00015)gl_Position=vec4(2.,2.,2.,1.);
    }`,
   fragmentShader:`
    varying float a,h;
    uniform int heatMode;
    void main(){
     vec2 p=gl_PointCoord-.5;
     float q=exp(-dot(p,p)*14.)*(1.-smoothstep(.31,.5,length(p)));
     vec3 c=heatMode==1?mix(vec3(.12,.48,.76),vec3(1.,.35,.055),clamp(h,0.,1.)):vec3(.98,.94,.87);
     gl_FragColor=vec4(c,a*q);
    }`});
  this.field=new T.Points(geo,this.fieldMaterial);this.field.frustumCulled=false;this.room.add(this.field);
 }
 setFieldMode(mode){
  if(!this.field)return;
  this.field.visible=mode!=="off"&&mode!=="flow";
  this.fieldMaterial.uniforms.heatMode.value=mode==="heat"?1:0;
  if(mode==="flow"&&!this.flow)this.flow=new FlowLayer(this.host,this.layout,this.p,this.seats);
  if(this.flow){this.flow.canvas.hidden=mode!=="flow";this.flow.still=null;}
 }
 frameFlow(){
  if(!this.flow||this.view!=="orbit")return;
  const {tiles,axis}=this.flow;if(!tiles.length)return;
  const box=new T.Box3().setFromPoints(tiles.flatMap(t=>t.corners)),centre=box.getCenter(V(0,0,0));
  const span=box.getSize(V(0,0,0));
  const distance=Math.max(Math.hypot(span.x,span.z)*1.12/this.camera.aspect,span.y*1.72);
  this.controls.target.copy(centre);
  // View from across the stove, with a slight oblique angle to separate
  // the master and stones even when both sit on the same lateral axis.
  const side=V(-axis.z,0,axis.x),m=this.record?.station?.stance;
  if(m&&side.dot(V(m.x-this.p.oven[0],0,m.y-this.p.oven[1]))>0)side.negate();
  side.addScaledVector(axis,.45);side.y=.22;
  this.camera.position.copy(centre).addScaledVector(side.normalize(),distance*1.08);
  this.controls.update();
 }
 update(t,action,state,rate=0){this.lastTime=t;this.lastAction=action;this.atmos?.update(t,/^pour-/.test(action?.action||"")?1:0,action&&action.round&&!["welcome","air","close","clap"].includes(action.action)?1:0);this.cameraSample(t,rate);this.master?.set(action,this.props?.station);this.props?.update(t,action,this.master,this.record);if(state){this.flowState=state;for(let d of this.doors)d.rotation.y=state.door?-1.25:0;if(this.field&&state.field){let a=this.field.geometry.attributes.intensity,b=this.field.geometry.attributes.heat;for(let i=0;i<a.count;i++){a.array[i]=Math.max(0,state.field[i*5+1]);b.array[i]=(state.field[i*5]-40)/60;}a.needsUpdate=b.needsUpdate=true;const pos=this.field.geometry.attributes.position;for(let i=0;i<a.count;i++){for(let k=0;k<3;k++)pos.array[3*i+k]=this.fieldBase[3*i+k]+Math.max(-.22*this.fieldCell[k],Math.min(.22*this.fieldCell[k],state.field[i*5+2+k]*.09));}pos.needsUpdate=true;}this.crowd?.update(t,state.report.guests,action?.action==="clap");}this.draw();}
 draw(){if(!this.room)return;if(this.controls.enabled&&!this.automatic)this.controls.update();for(let {g,w} of this.wallGroups||[]){const d=(this.camera.position.x-w.a[0])*w.n[0]+(this.camera.position.z-w.a[1])*w.n[1];g.visible=this.view==="guest"||d>-.08;}this.crowd?.refresh();this.renderer.render(this.scene,this.camera);if(this.flow&&!this.flow.canvas.hidden)this.flow.draw(this.camera,this.flowState,this.flowPlaying);}
 dispose(){this.resize.disconnect();this.controls.dispose();this.clear();for(const t of this.tex?[...this.tex.wood,...this.tex.bench,this.tex.floor]:[])t?.dispose();this.renderer.dispose();this.renderer.domElement.remove();}
}
