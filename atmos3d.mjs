/* R3.8 atmosphere: warm sauna light, wood grain, tiled floor, glowing stove,
   LED strips under the benches. Purely visual; no effect on the solver.
   Procedural canvas textures only (no downloads, works offline). */
import * as T from "./vendor/three/three.module.min.js";

const rand=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
function canvas(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return [c,c.getContext("2d")];}

/** Light, nearly white plank with darker grain; the material colour tints it. */
export function woodTexture(seed=1){
 const [c,g]=canvas(64,512),r=rand(seed);
 g.fillStyle="#f4ede4";g.fillRect(0,0,64,512);
 // long fibres
 for(let i=0;i<46;i++){
  const x0=r()*64,a=.04+r()*.12,amp=1+r()*3,f=.004+r()*.01,ph=r()*7;
  g.strokeStyle=`rgba(${90+r()*40|0},${55+r()*25|0},${30+r()*15|0},${a})`;g.lineWidth=.6+r()*1.8;
  g.beginPath();for(let y=0;y<=512;y+=8){const x=x0+amp*Math.sin(y*f+ph);y?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();
 }
 // one knot sometimes, with fibres bending round it
 if(r()<.55){const kx=12+r()*40,ky=60+r()*390,kr=3+r()*4;
  for(let k=5;k>0;k--){g.strokeStyle=`rgba(80,45,22,${.08+.05*(5-k)})`;g.lineWidth=1.2;g.beginPath();g.ellipse(kx,ky,kr*k*.6,kr*k*1.7,0,0,7);g.stroke();}
  g.fillStyle="rgba(70,38,18,.55)";g.beginPath();g.ellipse(kx,ky,kr*.8,kr*1.6,0,0,7);g.fill();}
 // soft edge shading so neighbouring planks read apart
 const e=g.createLinearGradient(0,0,64,0);e.addColorStop(0,"rgba(60,30,10,.22)");e.addColorStop(.08,"rgba(60,30,10,0)");e.addColorStop(.92,"rgba(60,30,10,0)");e.addColorStop(1,"rgba(60,30,10,.25)");
 g.fillStyle=e;g.fillRect(0,0,64,512);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}
/** Dark slate tiles, 2×2 per texture repeat. */
export function tileTexture(){
 const [c,g]=canvas(256,256),r=rand(77);
 g.fillStyle="#2c2724";g.fillRect(0,0,256,256);
 for(let j=0;j<2;j++)for(let i=0;i<2;i++){
  const b=52+r()*14|0;g.fillStyle=`rgb(${b+8},${b+2},${b-4})`;g.fillRect(i*128+3,j*128+3,122,122);
  for(let k=0;k<260;k++){g.fillStyle=`rgba(${r()<.5?255:0},${r()<.5?240:0},${r()<.5?220:0},${r()*.05})`;g.fillRect(i*128+3+r()*122,j*128+3+r()*122,2+r()*5,1+r()*3);}
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/.6,1/.6);t.anisotropy=4;return t;
}
/** Soft round glow sprite texture. */
function glowTexture(){
 if(typeof document==="undefined")return null;
 const [c,g]=canvas(128,128),q=g.createRadialGradient(64,64,0,64,64,64);
 q.addColorStop(0,"rgba(255,255,255,1)");q.addColorStop(.25,"rgba(255,255,255,.55)");q.addColorStop(.6,"rgba(255,255,255,.12)");q.addColorStop(1,"rgba(255,255,255,0)");
 g.fillStyle=q;g.fillRect(0,0,128,128);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}

export class Atmosphere{
 /** scene: lights live here; room: meshes (disposed with the room). */
 constructor(scene,room,p,C){
  this.scene=scene;this.room=room;this.objects=[];
  const add=(o,parent=room)=>{parent.add(o);this.objects.push(o);return o;};
  const [ox,oz]=p.oven,o=p.r2.oven,top=o.height;
  // Light: the stove is the main source; a warm lamp under the ceiling.
  this.stove=add(new T.PointLight(0xff8a3a,3.2,Math.max(7,p.h*3),1.5),scene);this.stove.position.set(ox,top+.7,oz);
  this.ceiling=add(new T.PointLight(0xffc98a,2.6,10,1.3),scene);
  const B=C.bounds(p.pts);this.ceiling.position.set((B.minX+B.maxX)/2,p.h-.15,(B.minY+B.maxY)/2);
  // Glowing stones: a few embers among the rocks + a soft glow sprite over the bed.
  const ember=new T.MeshBasicMaterial({color:0xff5a1a,toneMapped:false});
  this.embers=add(new T.InstancedMesh(new T.IcosahedronGeometry(.028,0),ember,14));
  const d=new T.Object3D(),r=rand(5);
  for(let i=0;i<14;i++){const a=r()*7,rr=Math.sqrt(r());d.position.set(ox+Math.sin(a)*o.width*.36*rr,top-.035+r()*.03,oz+Math.cos(a)*o.depth*.36*rr);d.scale.setScalar(.6+r()*.8);d.updateMatrix();this.embers.setMatrixAt(i,d.matrix);}
  this.glowTex=glowTexture();
  const glowMat=new T.SpriteMaterial({map:this.glowTex,color:0xff7b33,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending});
  this.glow=add(new T.Sprite(glowMat));this.glow.position.set(ox,top+.05,oz);this.glow.scale.set(o.width*2.2,o.width*1.2,1);
  // Heater jacket: vertical steel ribs and a red element glow at the bottom.
  const rib=new T.MeshStandardMaterial({color:0x1d2121,roughness:.35,metalness:.6});
  const ribs=add(new T.InstancedMesh(new T.BoxGeometry(.018,top*.8,.018),rib,40));let n=0;
  for(const [sx,sz,len,along] of [[0,1,o.width,"x"],[0,-1,o.width,"x"],[1,0,o.depth,"z"],[-1,0,o.depth,"z"]]){
   const k=Math.max(2,Math.floor(len/.07));for(let i=1;i<k&&n<40;i++){const u=-len/2+i*len/k;
    d.position.set(ox+(along==="x"?u:sx*(o.width/2+.006)),top*.45,oz+(along==="z"?u:sz*(o.depth/2+.006)));d.scale.set(1,1,1);d.updateMatrix();ribs.setMatrixAt(n++,d.matrix);}}
  ribs.count=n;
  const hot=new T.MeshBasicMaterial({color:0xff3d12,toneMapped:false,transparent:true,opacity:.85});
  for(const [sx,sz] of [[0,1],[0,-1],[1,0],[-1,0]]){const m=add(new T.Mesh(new T.PlaneGeometry(sx?o.depth*.7:o.width*.7,.035),hot));
   m.position.set(ox+sx*(o.width/2+.012),.16,oz+sz*(o.depth/2+.012));m.rotation.y=sx?Math.sign(sx)*Math.PI/2:sz<0?Math.PI:0;}
  // LED strips under the front edge of every bench tier.
  const led=new T.MeshBasicMaterial({color:0xffb45e,toneMapped:false});
  const ledGlow=new T.MeshBasicMaterial({map:this.glowTex,color:0xff9a40,transparent:true,opacity:.35,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});
  for(const b of C.benches(p)){
   const a=C.at(b,b.L/2,b.d1-.05),rot=-Math.atan2(b.d[1],b.d[0]);
   const s=add(new T.Mesh(new T.BoxGeometry(b.L-.1,.012,.012),led));s.position.set(a[0],b.h-.085,a[1]);s.rotation.y=rot;
   // a soft wash on the riser below
   const w=add(new T.Mesh(new T.PlaneGeometry(b.L-.05,.5),ledGlow));const f=C.at(b,b.L/2,b.d1+.015);
   w.position.set(f[0],b.h-.3,f[1]);w.lookAt(f[0]+b.n[0],b.h-.3,f[1]+b.n[1]);
  }
  this.t=0;
 }
 /** heat: 0..1 how strongly the stove is steaming right now (makes the glow pulse). */
 update(t,steaming=0,dim=0){
  const fl=.9+.06*Math.sin(t*7.3)+.04*Math.sin(t*13.1+1.3);
  // The ceiling lamp eases down during a round (as many sauna masters do) and back up for welcome/airing.
  this.dim=(this.dim??dim)+(dim-(this.dim??dim))*.08;this.ceiling.intensity=2.6*(1-.55*this.dim);
  this.stove.intensity=3.2*fl*(1-.35*steaming);
  this.glow.material.opacity=.55*fl*(1-.5*steaming);
 }
 dispose(){
  for(const o of this.objects){o.removeFromParent();o.geometry?.dispose();if(o.material){o.material.map=null;o.material.dispose();}o.dispose?.();}
  this.glowTex?.dispose();this.objects.length=0;
 }
}
