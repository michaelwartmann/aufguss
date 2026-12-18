/* Shared three.js room. All plan coordinates x/y -> world x/z; vertical -> world y. */
import * as T from "./vendor/three/three.module.min.js";
import { OrbitControls } from "./vendor/three/OrbitControls.js";
import { Crowd } from "./crowd3d.mjs";
import { Master } from "./master3d.mjs";
import { planStation } from "./choreography.mjs";
import { RitualProps } from "./props3d.mjs";
const wood=[0xb97948,0xb47b51,0xc58b57,0xbe8250],bench=[0xd5a66f,0xcb9964,0xd7b182];
const mat=(color,roughness=.83)=>new T.MeshStandardMaterial({color,roughness});
const shade=(r)=>Math.floor(Math.abs(Math.sin(r*81.78)*43758.54)%1*4);
export class RoomView{
 constructor(host,C,{crowd=true,master=true,onError}={}){
  this.host=host;this.C=C;this.wantCrowd=crowd;this.wantMaster=master;this.onError=onError;this.renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"});this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));this.renderer.setClearColor(0x282e2c);this.renderer.outputColorSpace=T.SRGBColorSpace;this.renderer.toneMapping=T.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.3;host.append(this.renderer.domElement);
  this.scene=new T.Scene();this.scene.add(new T.HemisphereLight(0xffead5,0x645b55,2.1));let light=new T.DirectionalLight(0xffe0b0,2.4);light.position.set(-2,6,3);this.scene.add(light);
  this.camera=new T.PerspectiveCamera(54,1,.045,100);this.controls=new OrbitControls(this.camera,this.renderer.domElement);this.controls.enableDamping=true;this.controls.maxPolarAngle=Math.PI*.49;this.controls.minDistance=.5;this.controls.maxDistance=32;this.view="orbit";
  this.resize=new ResizeObserver(()=>this.size());this.resize.observe(host);this.size();this.figureId="alyona";
 }
 size(){let w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.renderer.setSize(w,h,false);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.draw();}
 clear(){this.lastAction=null;this.record=null;this.props?.dispose();this.props=null;this.master?.dispose();this.crowd?.dispose();this.field?.geometry.dispose();this.field?.material.dispose();this.master=this.crowd=this.field=null;if(this.room){this.room.traverse(o=>{if(o.isMesh){o.geometry?.dispose();for(let m of [].concat(o.material||[]))m.dispose?.();}});this.scene.remove(this.room);}this.room=null;}
 setPlan(input,{camera=this.view}={}){
  const C=this.C,p=C.normalize(input),v=C.validate(p);if(v.errors.length)throw Error(v.errors.join(", "));this.clear();this.p=p;this.room=new T.Group();this.scene.add(this.room);this.wallGroups=[];this.doors=[];
  const materials=wood.map(x=>mat(x)),boards=bench.map(x=>mat(x)),edge=mat(0x72513a),metal=mat(0x313838,.42),stone=mat(0x626765),floor=mat(0xa08263),glass=new T.MeshStandardMaterial({color:0x7daca9,transparent:true,opacity:.28,roughness:.2,depthWrite:false,side:T.DoubleSide});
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
  this.seats=C.seats(p);const upper=this.seats.filter(s=>s.row===2&&s.head<p.h-.08);this.guest=upper[Math.floor(upper.length/2)]||this.seats[Math.floor(this.seats.length/2)]||null;this.bounds=C.bounds(p.pts);
  this.setStation(planStation(C,p));if(this.wantMaster){this.master=new Master(this.room,this.onError);this.master.onBeforeModelChange=()=>this.props?.detach();this.master.onModelReady=()=>{if(this.lastAction)this.props?.update(this.lastTime,this.lastAction,this.master,this.record);this.draw();};this.master.load(this.figureId);}this.setCamera(camera);this.draw();
 }
 setStation(station){if(this.props&&JSON.stringify(this.props.station)===JSON.stringify(station))return;this.props?.dispose();this.props=new RitualProps(this.room,station);}
 setRecord(record){this.lastAction=null;this.lastTime=0;this.record=record;this.setStation(record?.station||null);this.props?.update(0,null,null,record);}
 setCharacter(id){this.figureId=id;this.master?.load(id);}
 setCamera(view){this.view=view==="guest"&&this.guest?"guest":"orbit";let b=this.bounds;if(!b)return;let x=(b.minX+b.maxX)/2,z=(b.minY+b.maxY)/2,r=Math.max(b.maxX-b.minX,b.maxY-b.minY,this.p.h);
  if(this.view==="guest"){let s=this.guest;this.camera.position.set(s.x+s.n[0]*.1,Math.min(s.head,this.p.h-.14),s.y+s.n[1]*.1);this.camera.lookAt(this.p.oven[0],1.22,this.p.oven[1]);this.controls.enabled=false;}
  else{this.controls.enabled=true;this.controls.target.set(x,this.p.h*.48,z);this.camera.position.set(x+r*.86,this.p.h*.65+r*.82,z+r*1.04);this.controls.update();}
  if(this.wantCrowd){this.crowd?.dispose();this.crowd=new Crowd(this.room,this.seats,this.view==="guest"?this.guest?.id:null);}this.draw();
 }
 setLayout(layout){if(this.field){this.room.remove(this.field);this.field.geometry.dispose();this.field.material.dispose();}let xyz=layout.xyz.slice(),n=xyz.length/3,geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(xyz,3));geo.setAttribute("intensity",new T.BufferAttribute(new Float32Array(n),1));geo.setAttribute("heat",new T.BufferAttribute(new Float32Array(n),1));this.fieldBase=layout.xyz;this.fieldCell=layout.cell;this.fieldMaterial=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{scale:{value:Math.max(...layout.cell)*155},heatMode:{value:0}},vertexShader:`attribute float intensity;attribute float heat;varying float a;varying float h;uniform float scale;uniform int heatMode;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(scale/max(.2,-p.z),2.,95.);h=heat;a=heatMode==1?.075:clamp(intensity*65.,0.,.48);}`,fragmentShader:`varying float a;varying float h;uniform int heatMode;void main(){vec2 p=gl_PointCoord-.5;float q=exp(-dot(p,p)*18.)*(1.0-smoothstep(.32,.5,length(p)));vec3 c=heatMode==1?mix(vec3(.12,.48,.76),vec3(1.,.35,.055),clamp(h,0.,1.)):vec3(.98,.94,.87);gl_FragColor=vec4(c,a*q);}`});this.field=new T.Points(geo,this.fieldMaterial);this.field.frustumCulled=false;this.room.add(this.field);}
 setFieldMode(mode){if(this.field){this.field.visible=mode!=="off";this.fieldMaterial.uniforms.heatMode.value=mode==="heat"?1:0;}}
 update(t,action,state){this.lastTime=t;this.lastAction=action;this.master?.set(action,this.props?.station);this.props?.update(t,action,this.master,this.record);if(state){for(let d of this.doors)d.rotation.y=state.door?-1.25:0;if(this.field&&state.field){let a=this.field.geometry.attributes.intensity,b=this.field.geometry.attributes.heat;for(let i=0;i<a.count;i++){a.array[i]=Math.max(0,state.field[i*5+1]);b.array[i]=(state.field[i*5]-40)/60;}a.needsUpdate=b.needsUpdate=true;const pos=this.field.geometry.attributes.position;for(let i=0;i<a.count;i++){for(let k=0;k<3;k++)pos.array[3*i+k]=this.fieldBase[3*i+k]+Math.max(-.22*this.fieldCell[k],Math.min(.22*this.fieldCell[k],state.field[i*5+2+k]*.09));}pos.needsUpdate=true;}this.crowd?.update(t,state.report.guests,action?.action==="clap");}this.draw();}
 draw(){if(!this.room)return;if(this.controls.enabled)this.controls.update();for(let {g,w} of this.wallGroups||[]){const d=(this.camera.position.x-w.a[0])*w.n[0]+(this.camera.position.z-w.a[1])*w.n[1];g.visible=this.view==="guest"||d>-.08;}this.renderer.render(this.scene,this.camera);}
 dispose(){this.resize.disconnect();this.controls.dispose();this.clear();this.renderer.dispose();this.renderer.domElement.remove();}
}
