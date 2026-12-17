/* Adult, fully wrapped guests; instanced geometry, deterministic per-seat variation. */
import * as T from "./vendor/three/three.module.min.js";
const hash=s=>{let h=2166136261;for(let c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const skin=[0xc58968,0x985e42,0xe5b69a,0xb58165,0x775039,0xd7a482],hair=[0x362b24,0x564133,0x80563c,0xaaa19a,0x20201f,0x9e7547],wrap=[0xd5d3c7,0xa9b8a5,0xa5adbc,0xc0a895,0x879c99,0xe5d6bd,0x8e8178];
const v=new T.Vector3(),q=new T.Quaternion(),m=new T.Matrix4(),sc=new T.Vector3(),up=new T.Vector3(0,1,0),c=new T.Color(),end=new T.Vector3(),rot=new T.Quaternion();
export class Crowd{
 constructor(parent,seats,omit=null){
  this.seats=seats.filter(s=>s.id!==omit).map(s=>{let h=hash(s.id);return {...s,h,size:.89+(h%22)/100,width:.85+((h>>>5)%36)/100,pose:(h>>>11)%4,skin:skin[h%skin.length],hair:hair[(h>>>3)%hair.length],wrap:wrap[(h>>>7)%wrap.length],hat:(h>>>12)%7,react:(h>>>15)%3};});
  const n=Math.max(1,this.seats.length*30),mat=new T.MeshStandardMaterial({roughness:.94});
  this.mesh=new T.InstancedMesh(new T.SphereGeometry(1,8,5),mat,n);this.cubes=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat,n);
  this.mesh.frustumCulled=this.cubes.frustumCulled=false;parent.add(this.mesh,this.cubes);this.parent=parent;this.update(0,[]);
 }
 update(t,report=[],clap=false){
  let i=0,j=0;const heat=new Map(report.map(g=>[g.id,Math.max(0,(g.current?.flux.total||0)-(g.baseline||0))]));
  for(const s of this.seats){
   let a=Math.atan2(s.n[0],s.n[1]),cs=Math.cos(a),sn=Math.sin(a),z=s.size,w=s.width,b=s.seatH,breath=.007*Math.sin(t*1.7+s.h),hot=(heat.get(s.id)||0)>110,lean=s.pose===3?-.10:0;
   function place(x,y,d){return new T.Vector3(s.x+(x*cs+d*sn)*z,b+y*z,s.y+(-x*sn+d*cs)*z);}
   const ball=(x,y,d,rx,ry,rz,col,box=false)=>{v.copy(place(x,y,d));sc.set(rx*w*z,ry*z,rz*z);q.setFromAxisAngle(up,a);m.compose(v,q,sc);const mesh=box?this.cubes:this.mesh,k=box?j++:i++;mesh.setMatrixAt(k,m);mesh.setColorAt(k,c.setHex(col));};
   const limb=(A,B,r,col)=>{const a0=place(...A),b0=place(...B);v.copy(a0).add(b0).multiplyScalar(.5);end.copy(b0).sub(a0);q.setFromUnitVectors(up,end.clone().normalize());sc.set(r*z,end.length()/2+r*.45,r*z);m.compose(v,q,sc);this.mesh.setMatrixAt(i,m);this.mesh.setColorAt(i++,c.setHex(col));};
   ball(0,.019,0,.49,.032,.48,0xbab5a5,true); // sitting towel
   ball(0,.13,0,.235,.14,.21,s.wrap);
   ball(0,.39+breath,lean,.205,.285,.15,s.wrap); // opaque torso wrap
   ball(0,.61,lean,.105,.10,.10,s.skin);
   let hy=.765-(hot&&s.react===1?.085:0),hz=lean+(hot&&s.react===1?.075:0);
   ball(0,hy,hz,.112,.14,.108,s.skin);ball(0,hy+.067,hz-.028,.117,.091,.111,s.hair);
   ball(0,hy-.008,hz+.105,.024,.027,.02,s.skin);
   for(let x of [-.045,.045])ball(x,hy+.021,hz+.098,.012,.007,.006,0x413b35);
   if(s.hat===1||s.hat===2)ball(0,hy+.14,hz-.013,.147,.10,.148,s.hat===1?0xb7b5aa:0xcacbc1);
   if(s.hat===3)ball(0,hy-.045,hz-.08,.122,.187,.079,s.hair);
   if(s.hat===4)ball(0,hy+.14,hz-.016,.12,.105,.11,0xe6e1d5);
   for(let d of [-1,1]){
    let hip=[.104*d,.14,.045],k=s.pose===2?[.14*d,.43,.255]:s.pose===0?[.23*d,.12,.23]:[.125*d,.07,.29];
    let foot=s.pose===2?[.12*d,.055,.34]:s.pose===0?[-.07*d,.075,.29]:[.13*d,-.37,.35];
    limb(hip,k,.106,s.wrap);limb(k,foot,.065,s.skin);ball(foot[0],foot[1]-.015,foot[2]+.045,.073,.043,.105,s.skin);
    let sh=[.205*d,.52+breath,lean],el=[.27*d,.30,.095],hand=[.15*d,.19,.235];
    if(hot&&s.react!==1){el=[.20*d,.44,.19];hand=[.04*d,hy-.055,hz+.143];}
    else if(clap){el=[.23*d,.35,.15];hand=[(.035+.073*Math.abs(Math.sin(t*8)))*d,.42,.29];}
    else if((t+s.h%17)%23<1.6&&d===1){el=[.28,.53,.15];hand=[.08,hy+.055,hz+.12];}
    else if(s.pose===3){el=[.28*d,.25,-.11];hand=[.30*d,.09,-.10];}
    limb(sh,el,.065,s.skin);limb(el,hand,.052,s.skin);ball(...hand,.052,.065,.044,s.skin);
   }
   if(hot&&s.react===2)ball(0,hy-.09,hz+.16,.135,.10,.020,s.wrap,true);
  }
  this.mesh.count=i;this.cubes.count=j;for(const mesh of [this.mesh,this.cubes]){mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}
 }
 dispose(){for(const mesh of [this.mesh,this.cubes]){mesh.geometry.dispose();this.parent.remove(mesh);}this.mesh.material.dispose();}
}
