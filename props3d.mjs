/* R3.2 procedural low-poly props. No textures, network, or new rig.
   Seekable state derives from the compiled record; ownership uses actual hd_R / hd_L bones. */
import * as T from "./vendor/three/three.module.min.js";
import { mergeGeometries } from "./vendor/three/BufferGeometryUtils.js";
import { ritualState, LADLE_REACH } from "./ritual.mjs";
const V=a=>new T.Vector3(...a),Y=new T.Vector3(0,1,0),Z=new T.Vector3(0,0,1);
const material=(color,roughness=.78,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
const mesh=(parent,geometry,m,x=0,y=0,z=0)=>{let o=new T.Mesh(geometry,m);o.position.set(x,y,z);parent.add(o);return o;};
const box=(p,m,w,h,d,x,y,z)=>mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z);
const cylinder=(p,m,r1,r2,h,x,y,z,n=12)=>mesh(p,new T.CylinderGeometry(r1,r2,h,n),m,x,y,z);
const torus=(p,m,r,t,x,y,z)=>{let o=mesh(p,new T.TorusGeometry(r,t,5,20),m,x,y,z);o.rotation.x=Math.PI/2;return o;};
const lathe=(p,m,points,x,y,z)=>mesh(p,new T.LatheGeometry(points.map(a=>new T.Vector2(...a)),18),m,x,y,z);
const quat=(dir,up=[0,1,0])=>{let z=V(dir).normalize(),x=V(up).cross(z);if(x.lengthSq()<1e-6)x=new T.Vector3(1,0,0).cross(z);x.normalize();let y=z.clone().cross(x).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));};
// Batch each rigid item by material (while preserving its moving group and grip).
// Do not merge the individually consumed ice balls, dynamic fabric or particles.
function batchRigid(group,exclude=new Set()){
 const bins=new Map();for(let obj of group.children){if(!obj.isMesh||exclude.has(obj))continue;let a=bins.get(obj.material)||[];a.push(obj);bins.set(obj.material,a);}
 for(let [m,objects] of bins){if(objects.length<2)continue;
  const copies=objects.map(o=>{o.updateMatrix();let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrix);if(!g.getAttribute("uv"))g.setAttribute("uv",new T.BufferAttribute(new Float32Array(g.getAttribute("position").count*2),2));return g;});
  let geo=mergeGeometries(copies,false);copies.forEach(g=>g.dispose());if(!geo)continue;
  for(let o of objects){o.removeFromParent();o.geometry.dispose();}mesh(group,geo,m);
 }
}
const rgb={eucalyptus:0xbfe9d9,mint:0xc2eadc,pine:0xc8dcba,lemon:0xffe9b1,orange:0xffd5a5,lavender:0xe9d5fa};
const hash=i=>((Math.sin(i*12.9898+78.233)*43758.5453)%1+1)%1;
function makePoints(parent,n,color,scale,opacity=.92){
 const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(new Float32Array(n*3),3));geo.setAttribute("alpha",new T.BufferAttribute(new Float32Array(n),1));geo.setAttribute("size",new T.BufferAttribute(new Float32Array(n),1));
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tint:{value:new T.Color(color)},scale:{value:scale},opacity:{value:opacity}},vertexShader:`attribute float alpha;attribute float size;varying float a;uniform float scale;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(scale*size/max(.25,-p.z),2.,180.);a=alpha;}`,fragmentShader:`varying float a;uniform vec3 tint;uniform float opacity;void main(){float r=length(gl_PointCoord-.5);float q=exp(-r*r*11.)*(1.-smoothstep(.3,.5,r));gl_FragColor=vec4(tint,opacity*a*q);}`});
 const o=new T.Points(geo,mat);o.frustumCulled=false;o.visible=false;parent.add(o);return o;
}
function writePoints(o,fn){const {position,alpha,size}=o.geometry.attributes;for(let i=0;i<position.count;i++){let [x,y,z,a,s]=fn(i,position.count);position.setXYZ(i,x,y,z);alpha.setX(i,a);size.setX(i,s);}position.needsUpdate=alpha.needsUpdate=size.needsUpdate=true;}
export class RitualProps{
 constructor(parent,station){
  this.parent=parent;this.station=station;this.root=new T.Group();this.root.name="R3.2 prop station";parent.add(this.root);this.held=[];this.items={};
  if(!station)return;
  const wood=material(0xa87242),light=material(0xe0b17b),slat=material(0xc89155),band=material(0x454947,.4),metal=material(0x9ba9a5,.32,{metalness:.48}),water=material(0x8db3b5,.23,{metalness:.12}),ceramic=material(0x7d9889,.46),ice=material(0xccedf1,.28,{metalness:.05}),linen=material(0xf3eddf,.94,{side:T.DoubleSide}),fanMat=material(0x537a73,.81,{side:T.DoubleSide}),fanEdge=material(0x294e4a),b=station.bench;
  const base=new T.Group();base.name="Service bench";base.position.set(station.stance.x,0,station.stance.y);base.rotation.y=station.stance.yaw*Math.PI/180;this.root.add(base);
  for(let i=0;i<5;i++)box(base,i%2?light:slat,b.width/5-.007,.055,b.depth,b.x-b.width/2+(i+.5)*b.width/5,b.top-.0275,b.z);
  for(let x of [-1,1])for(let z of [-1,1])box(base,wood,.065,b.top-.05,.065,b.x+x*(b.width/2-.055),(b.top-.05)/2,b.z+z*(b.depth/2-.07));
  for(let z of [-1,1])box(base,wood,b.width-.04,.065,.065,b.x,.25,b.z+z*(b.depth/2-.065));
  for(let x of [-1,1])box(base,wood,.052,.065,b.depth-.1,b.x+x*(b.width/2-.055),.25,b.z);
  const item=(name)=>{let g=new T.Group();this.root.add(g);g.name=name;this.items[name]=g;return g;};
  let bucket=item("bucket");bucket.position.fromArray(station.points.bucket);
  lathe(bucket,wood,[[0,.013],[.122,.013],[.154,.256],[.143,.256],[.112,.03],[0,.03]],0,0,0);
  for(let i=0;i<14;i++){let a=i*2*Math.PI/14,o=box(bucket,i%2?light:slat,.012,.22,.015,.136*Math.cos(a),.13,.136*Math.sin(a));o.rotation.y=-a;}
  torus(bucket,band,.135,.009,0,.063,0);torus(bucket,band,.150,.01,0,.218,0);torus(bucket,light,.152,.013,0,.252,0);
  cylinder(bucket,water,.135,.135,.009,0,.198,0,20);
  let handle=mesh(bucket,new T.TorusGeometry(.164,.008,6,20,Math.PI),band,0,.205,0);handle.rotation.z=Math.PI; // handle folded down
  let bowl=item("bowl");bowl.position.fromArray(station.points.bowl);lathe(bowl,ceramic,[[0,.007],[.09,.007],[.137,.045],[.15,.095],[.143,.105],[.132,.089],[.10,.045],[0,.035]],0,0,0);torus(bowl,light,.146,.006,0,.097,0);
  const iceGeo=new T.IcosahedronGeometry(.063,1);this.iceBalls=Array.from({length:5},(_,i)=>mesh(bowl,iceGeo,ice));
  this.ball=item("ice");mesh(this.ball,iceGeo,ice);this.ball.visible=false;
  this.frags=new T.InstancedMesh(new T.IcosahedronGeometry(.022,0),ice,7);this.root.add(this.frags);this.frags.visible=false;
  const ladle=item("ladle");
  let shaft=cylinder(ladle,wood,.015,.019,.61,0,0,.15);shaft.rotation.x=Math.PI/2;
  let grip=cylinder(ladle,light,.023,.023,.16,0,0,-.045);grip.rotation.x=Math.PI/2;
  let cap=cylinder(ladle,band,.021,.021,.03,0,0,-.133);cap.rotation.x=Math.PI/2;
  lathe(ladle,metal,[[0,-.05],[.061,-.044],[.083,-.005],[.088,.025],[.08,.025],[.071,-.001],[.051,-.032],[0,-.035]],0,0,LADLE_REACH);
  torus(ladle,metal,.084,.006,0,.025,LADLE_REACH);this.cup=new T.Object3D();this.cup.position.set(0,.01,LADLE_REACH);ladle.add(this.cup);
  const towel=item("towel");
  for(let i=0;i<3;i++){box(towel,linen,.245,.023,.19,0,i*.022+.013,0);box(towel,fanMat,.012,.002,.18,.085,i*.022+.026,0);}
  const fan=item("fan");
  let shaftFan=cylinder(fan,wood,.025,.025,.24,0,0,.03);shaftFan.rotation.x=Math.PI/2;
  const seg=16,verts=[0,0,.105],idx=[];for(let i=0;i<=seg;i++){let a=-1.05+2.10*i/seg;verts.push(.49*Math.sin(a),.028*Math.cos(a*3),.105+.49*Math.cos(a));if(i<seg)idx.push(0,i+1,i+2);}
  const leafGeo=new T.BufferGeometry();leafGeo.setAttribute("position",new T.Float32BufferAttribute(verts,3));leafGeo.setIndex(idx);leafGeo.computeVertexNormals();mesh(fan,leafGeo,fanMat);
  for(let i=0;i<=8;i++){let a=-1.05+2.1*i/8,rib=box(fan,i===0||i===8?fanEdge:light,.011,.014,.49,.245*Math.sin(a),.021,.105+.245*Math.cos(a));rib.rotation.y=a;}
  for(let i=0;i<seg;i++){let a=-1.05+2.10*i/seg,c=-1.05+2.10*(i+1)/seg,A=new T.Vector3(.49*Math.sin(a),.028*Math.cos(a*3),.105+.49*Math.cos(a)),B=new T.Vector3(.49*Math.sin(c),.028*Math.cos(c*3),.105+.49*Math.cos(c)),edge=box(fan,fanEdge,.017,.024,A.distanceTo(B),0,0,0);edge.position.copy(A.clone().add(B).multiplyScalar(.5));edge.quaternion.setFromUnitVectors(Z,B.sub(A).normalize());}
  const clothGeo=new T.BufferGeometry(),cols=13,rows=9,cidx=[];for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){let k=j*cols+i;cidx.push(k,k+1,k+cols,k+1,k+cols+1,k+cols);}clothGeo.setIndex(cidx);clothGeo.setAttribute("position",new T.BufferAttribute(new Float32Array(cols*rows*3),3));this.openCloth=mesh(this.root,clothGeo,linen);this.openCloth.frustumCulled=false;this.openCloth.visible=false;this.cols=cols;this.rows=rows;
  for(let g of [base,bucket,bowl,ladle,towel,fan])batchRigid(g,new Set(this.iceBalls));
  this.steam=makePoints(this.root,150,0xfffaf2,230,.85);this.scent=makePoints(this.root,60,0xc3e6cf,200,.7);this.stream=makePoints(this.root,32,0xc1f2ff,35,1);
  this.update(0,null,null,null);
 }
 park(obj,xyz,dir=null,visible=true){if(!obj)return;this.root.add(obj);obj.position.fromArray(xyz);obj.quaternion.copy(dir?quat(dir):new T.Quaternion().setFromAxisAngle(Y,this.station.stance.yaw*Math.PI/180));obj.scale.setScalar(1);obj.visible=visible;}
 attach(obj,master,hand,dir,up=[0,1,0]){
  const bone=master?.bones?.["hd_"+hand];
  if(!bone){obj.visible=false;return false;}
  bone.add(obj);obj.position.set(0,0,0);
  let inv=bone.getWorldQuaternion(new T.Quaternion()).invert(),desired=master.root.getWorldQuaternion(new T.Quaternion()).multiply(quat(dir,up));
  obj.quaternion.copy(inv.multiply(desired));obj.scale.set(1,1,1).divide(bone.getWorldScale(new T.Vector3()));obj.visible=true;obj.updateMatrixWorld(true);this.held.push(obj);return true;
 }
 detach(){for(let obj of this.held)this.root.add(obj);this.held.length=0;}
 update(t,action,master,record){
  if(!this.station)return;
  const st=this.station,points=st.points,r=ritualState(record,action,t),a=action?.action,primary=st.side===1?"R":"L",secondary=primary==="R"?"L":"R",targets=master?.ritual;
  this.detach();
  const ladle=this.items.ladle,fan=this.items.fan,towel=this.items.towel,ball=this.ball;
  this.park(ladle,points.ladle,[0,-1,0]);this.park(fan,[points.fan[0],points.fan[1]+.11,points.fan[2]],[0,1,.05]);
  const angle=st.stance.yaw*Math.PI/180;fan.quaternion.copy(quat([0,1,0],[Math.cos(angle)*st.side,0,-Math.sin(angle)*st.side]));this.park(towel,points.towel);this.park(ball,st.stone,null,false);
  // Only include the fan when selected, or in the designer preview.
  fan.visible=!record||record.segments.some(s=>s.held==="fan"||s.action==="fan-pick");
  if(r.ladle)this.attach(ladle,master,primary,targets?.ladleDir||[0,0,1],a?.startsWith("pour-")?[.45,.89,0]:[0,1,0]);
  if(r.fan)this.attach(fan,master,primary,targets?.fanDir||[0,1,0],a==="walk"?[1,0,0]:[0,1,0]);
  if(r.ice)this.attach(ball,master,secondary,[0,0,1]);
  else if(r.placed)this.park(ball,[st.stone[0],st.stone[1]+.063,st.stone[2]]);
  let count=record?Math.max(1,record.segments.filter(s=>s.action==="ice-place").length):3;
  let remaining=Math.min(5,Math.max(0,count-r.used-(r.ice?1:0)));
  this.iceBalls.forEach((b,i)=>{b.visible=i<remaining;const a=(i-1)*Math.PI*2/4;b.position.set(i===0?0:Math.cos(a)*.078,i===0?.13:.07,i===0?0:Math.sin(a)*.078);});
  this.openCloth.visible=false;
  if(r.towel){
   if(master?.replay)towel.visible=false;
   else if(r.open>.045&&master?.bones?.hd_R&&master?.bones?.hd_L){
    towel.visible=false;const R=master.bones.hd_R.getWorldPosition(new T.Vector3()),L=master.bones.hd_L.getWorldPosition(new T.Vector3()),P=this.openCloth.geometry.attributes.position,f=r.open;
    for(let j=0;j<this.rows;j++)for(let i=0;i<this.cols;i++){let u=i/(this.cols-1),v=j/(this.rows-1),p=L.clone().lerp(R,u);p.y-=v*(.65*f+.035)+Math.sin(u*Math.PI)*.035*f;p.z+=Math.sin(u*4*Math.PI+v*3+t*4)*.035*v*f;this.root.worldToLocal(p);P.setXYZ(j*this.cols+i,p.x,p.y,p.z);}P.needsUpdate=true;this.openCloth.geometry.computeVertexNormals();this.openCloth.visible=true;
   }else this.attach(towel,master,primary,[0,0,1]);
  }
  const elapsed=s=>s?t-s.start:Infinity,waterAge=elapsed(r.water),scentAge=elapsed(r.smash);
  this.frags.visible=scentAge>=0&&scentAge<1.6;
  if(this.frags.visible){const d=new T.Object3D();for(let i=0;i<7;i++){const a=i*2.39,v=.11+.06*hash(i);d.position.set(st.stone[0]+Math.cos(a)*v*scentAge,st.stone[1]+Math.max(.018,.19*scentAge-.24*scentAge*scentAge),st.stone[2]+Math.sin(a)*v*scentAge);d.rotation.set(i+scentAge,i*2,scentAge*2);d.scale.setScalar(Math.max(.02,1-scentAge/1.6));d.updateMatrix();this.frags.setMatrixAt(i,d.matrix);}this.frags.instanceMatrix.needsUpdate=true;}
  const puff=(o,age,lifetime,seed)=>{o.visible=age>=0&&age<lifetime;if(!o.visible)return;writePoints(o,(i,n)=>{let birth=hash(i+seed)*.35,d=age-birth,v=Math.max(0,d),angle=hash(i+11)*Math.PI*2,spread=.06+.27*v,alpha=d<0?0:Math.max(0,1-v/(lifetime-.15))*Math.min(1,.17+v*3),radius=spread*hash(i*3+9);return[st.stone[0]+Math.cos(angle)*radius,st.stone[1]+.06+v*(.36+.19*hash(i+3)),st.stone[2]+Math.sin(angle)*radius,alpha,.42+.45*v];});};
  // Steam: a fast hiss column off the stones that slows, swells and rolls out under the ceiling.
  const ceil=this.ceiling??2.4,rise=Math.max(.6,ceil-st.stone[1]-.12);
  const billow=(o,age,lifetime,seed,amount)=>{o.visible=age>=0&&age<lifetime;if(!o.visible)return;writePoints(o,(i,n)=>{
   const birth=hash(i+seed)*1.1,v=Math.max(0,age-birth),life=lifetime-1.2,u=Math.min(1,v/life),
    h=rise*(1-Math.exp(-v*(1.6+hash(i+3))))+.04,          // decelerating climb
    out=.05+.9*Math.max(0,h/rise-.55)*(.6+hash(i+5))+.08*v, // spreads once it meets the ceiling
    ang=hash(i+11)*Math.PI*2+v*(.35+hash(i+2)*.4)*(hash(i)<.5?-1:1),
    alpha=age<birth?0:amount*Math.min(1,v*4)*Math.pow(1-u,1.6)*(.55+.45*hash(i+17));
   return[st.stone[0]+Math.cos(ang)*out,st.stone[1]+h,st.stone[2]+Math.sin(ang)*out,alpha,.35+1.25*Math.sqrt(u)+.3*hash(i+21)];});};
  billow(this.steam,waterAge,5.2,7,.7);
  this.scent.material.uniforms.tint.value.set(rgb[r.smash?.scentId]||0xd8e9c5).lerp(new T.Color(0xffffff),.45);billow(this.scent,scentAge,4.2,57,.32);
  this.stream.visible=(a==="pour-first"||a==="pour-second")&&r.progress<.74&&ladle.visible&&r.ladle;
  if(this.stream.visible){const cup=this.root.worldToLocal(this.cup.getWorldPosition(new T.Vector3())),end=V(st.stone);
   writePoints(this.stream,(i,n)=>{let f=((i/n+t*2.4)%1),p=cup.clone().lerp(end,f);p.x+=.018*Math.sin(i*9.1)*f;p.z+=.015*Math.cos(i*12.1)*f;p.y+=.045*Math.sin(f*Math.PI);return[p.x,p.y,p.z,.8,1.2+hash(i)*.45];});}
 }
 dispose(){this.detach();let geometries=new Set(),mats=new Set();this.root.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(let m of [].concat(o.material))mats.add(m);});geometries.forEach(x=>x.dispose());mats.forEach(x=>x.dispose());this.root.removeFromParent();}
}
