/* R3.7. Local +Z looks into the room. All lengths are metres above the seat.
   Shared materials and a small canvas atlas for the eight faces. Each
   rigid part is batched across the cabin. No additional downloads. */
import * as T from "./vendor/three/three.module.min.js";

const cast=[
 // skin, hair, wrap, width, stature, shoulders, gesture
 [0xc88059,0xddd4c6,0x788466,1.12,1.02,.185,"roof"],
 [0x965132,0x321f1d,0x97a979,.90,1,.161,"wipe"],
 [0xb47149,0x302424,0xb9583d,1.03,1.06,.185,"bow"],
 [0xe19b74,0x856451,0xee9658,1.15,.95,.165,"wipe"],
 [0xf0b089,0x8c4126,0xebd9b8,.89,.97,.16,"cloth"],
 [0x7d432f,0x92847d,0x7c96b1,1.09,1.05,.184,"wipe"],
 [0xd39573,0xbbafa4,0x5c9390,.94,.94,.163,"roof"],
 [0xd28a5d,0x483027,0x97a275,.96,1.02,.18,"bow"]
];
const V=(...a)=>new T.Vector3(...a),Y=V(0,1,0),tau=Math.PI*2;
const color=h=>new T.Color(h);
const hash=s=>{let h=2166136261;for(let c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const ramp=x=>T.MathUtils.smoothstep(x,0,1);

// A hand-drawn equirectangular strip per character. Features occupy only
// the forward arc. The back is a continuous skin colour under the hair.
function portraits(){
 if(typeof document==="undefined")return null;
 const canvas=document.createElement("canvas");
 canvas.width=512;canvas.height=1024;
 const ctx=canvas.getContext("2d");
 ctx.scale(.5,.5);
 cast.forEach(([skin,hair],i)=>{
  ctx.save();ctx.translate(512,i*256);ctx.scale(1.65,1);
  const female=[1,3,4,6].includes(i),old=i===0||i===6,smile=i===3||i===7;
  const ink="#321b18",base="#"+color(skin).getHexString(),locks="#"+color(hair).getHexString();
  function ellipse(x,y,w,h,fill){
   ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,tau);ctx.fill();
  }
  function line(a,b,c,d,e,f,w,stroke){
   ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo(c,d,e,f);
   ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.lineCap="round";ctx.stroke();
  }
  function glow(x,y,r,fill){
   const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,fill);g.addColorStop(1,"transparent");
   ellipse(x,y,r,r,g);
  }
  ctx.fillStyle=base;ctx.fillRect(-315,0,630,256);
  glow(0,81,75,"#ffcf902d");
  if(i===0||i===2||i===5){
   for(let j=0;j<48;j++){
    const x=(j-23.5)*3,y=185-.013*x*x;
    line(x,y,x*.94,y+24,x*.83,y+62,6,locks);
    line(x,y,x*.94,y+20,x*.87,y+51,1,j%3?"#130b082b":"#fff7dd45");
   }
  }
  if(old)for(let y of [65,74])line(-33,y,0,y+5,33,y,1.3,"#69392a50");
  for(let sign of [-1,1]){
   ctx.save();ctx.scale(sign,1);
   glow(52,151,35,"#c34b354d");glow(37,114,31,"#35131661");
   line(18,103,34,89,60,101,female?5:8,old?"#87776a":locks);
   const iris=i===4||i===6?"#415442":"#513327";
   if(i===5||i===3){
    line(18,122,36,111,55,121,4,ink);
   }else{
    ctx.beginPath();ctx.moveTo(17,124);ctx.quadraticCurveTo(32,106,55,120);
    ctx.quadraticCurveTo(39,135,17,124);ctx.fillStyle="#f1dfca";ctx.fill();
    ellipse(35,121,7,7,iris);ellipse(35,121,4.7,5,ink);ellipse(33,119,1.9,1.8,"white");
    line(17,124,32,106,56,119,3.7,ink);
    if(female)line(45,115,52,119,60,115,2.5,ink);
   }
   line(22,131,36,137,47,131,1.6,"#642e264c");
   if(old||smile)line(55,125,61,126,65,130,1.5,"#60292371");
   if(i===4)for(let k=0;k<23;k++)ellipse(15+k*2,143+8*Math.sin(k*57),1,1,"#94412b89");
   line(7,155,13,157,15,153,3,"#532119a1");
   ctx.restore();
  }
  glow(0,148,13,"#ffe3bd77");
  ellipse(0,184,24,7,female?"#a34740":"#8a4538");
  if(smile){
   line(-31,174,0,211,31,174,9,ink);
   line(-28,174,0,195,28,174,7,"#ffefd9");
  }else line(-27,178,0,190,27,i===1?173:178,3,ink);
  if(i===0||i===2||i===5)for(let s of [-1,1])line(s*3,167,s*25,165,s*34,181,9,locks);
  ctx.restore();
 });
 ctx.fillStyle="white";ctx.fillRect(0,2000,44,48);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 map.minFilter=T.LinearMipmapLinearFilter;return map;
}

// Weld each ring around its seam except on the texture seam. Ring entries
// are [height, half width, half depth, forward offset, shade].
function sculpt(detail){
 const pos=[],rgb=[],uv=[],indices=[];
 function loft(rows,tint,n=detail?16:9,warp=null,face=-1){
  const first=pos.length/3,step=n+(face>=0?1:0);
  rows.forEach(([y,w,r,z=0,k=1],j)=>{
   for(let i=0;i<step;i++){
    const u=i/n,a=tau*(u-.5),s=Math.sin(a),c=Math.cos(a);
    const p=[w*s,y,z+r*c],col=color(tint).multiplyScalar(k);
    warp?.(p,a,j,col);pos.push(...p);rgb.push(col.r,col.g,col.b);
    if(face<0)uv.push(.01,.01);
    else uv.push(u,1-(face+.5-y/.26)/8);
    if(j){
     const x=first+(j-1)*step+i,b=x-i+(i+1)%step;
     if(i<n)indices.push(x,b,x+step,b,b+step,x+step);
    }
   }
  });
 }
 function oval(x,y,z,w,h,d,tint,n=detail?10:6,rings=detail?6:4,tilt=0){
  const rows=Array.from({length:rings+1},(_,j)=>{
   const a=Math.PI*(j/rings-.5);return [h*Math.sin(a),w*Math.cos(a),d*Math.cos(a),z,.9+.1*Math.sin(a)];
  });
  loft(rows,tint,n,p=>{const [a,b]=p;p[0]=x+a*Math.cos(tilt)-b*Math.sin(tilt);p[1]=y+b*Math.cos(tilt)+a*Math.sin(tilt);});
 }
 function build(){
  const g=new T.BufferGeometry();
  for(const [name,arr,size] of [["position",pos,3],["color",rgb,3],["uv",uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(arr,size));
  g.setIndex(indices);g.computeVertexNormals();return g;
 }
 return {loft,oval,build};
}
function head(i,near){
 const [skin,hair]=cast[i],{loft,oval,build}=sculpt(near);
 const hat=[0,4,7].includes(i),beard=i===0,cap=[0xc4b49f,0,0,0,0x53634c,0,0,0xdfc9a4][i];
 const jaw=i===0||i===3?1.12:i===1||i===4?.91:1;
 loft([[-.115,.018,.024,.044],[-.103,.056*jaw,.054,.032],[-.077,.066*jaw,.076,.013],[-.036,.084,.093,.003],[.008,.088,.096],[.046,.089,.092,-.002],[.087,.077,.081,-.009],[.112,.045,.054,-.009],[.123,.001,.001]],
  0xffffff,near?24:14,(p,a,j)=>{if(j===3)p[2]+=.018*Math.pow(Math.max(0,Math.cos(a)),36);},i);
 for(const d of [-1,1])oval(.085*d,-.013,0,.014,.026,.015,skin,6,4);
 if(i!==5){
  loft([[-.065,.077,.085,-.015],[.01,.098,.106,-.009],[.071,.09,.095,-.01],[.113,.063,.072,-.011],[.136,0,0]],hair,near?20:10,
   (p,a,j)=>{p[1]+=[.14,.078,.034,.01,0][j]*Math.min(1,Math.max(0,(Math.cos(a)-.07)*1.8));});
 }
 if(hat){
  loft([[.021,.096,.109],[.013,.145,.151],[.024,.146,.152],[.04,.132,.14],[.114,.088,.098],[.17,.045,.049],[.182,0,0]],cap,near?26:12,
   (p,a,j,c)=>{p[1]+=.015+.008*Math.sin(3*a+.7*i)+.021*Math.cos(a);p[0]+=.035*p[1]*(i-3);if(j===1)c.multiplyScalar(.65);});
  if(near)for(let k=0;k<9;k++)oval(.017*Math.sin(k*.7),.208+.023*Math.cos(k*.7),0,.007,.008,.008,cap,5,3);
 }else if(i===3){
  for(let k=0;k<4;k++)oval(.008*k,.07+k*.033,-.034,.133-.006*k,.079,.13, k%2?0x7487a1:0x899cb0,near?16:9,near?7:4,(k%2?1:-1)*.34);
  oval(.05,.202,-.04,.072,.062,.078,0x8d9eb3);
 }
 if(i!==3&&i!==5){
  const curls=i===1||i===6;
  for(let k=0;k<(near?16:8);k++){
   const a=tau*k/(near?16:8),f=Math.cos(a);
   const r=curls?.045:hat?.022:.035;
   const h=hat?-.012+.06*f:i===2?.069+.019*f:.068+.042*f;
   oval(.088*Math.sin(a),h+.011*Math.sin(17*k),.086*f-.014,r,r*(1.15+.25*Math.sin(k*3)),r,
    color(hair).multiplyScalar(.82+.35*Math.cos(17*k)),near?8:5,near?5:3,.6*Math.sin(a));
  }
  if(curls||i===2)for(let k=0;k<(near?14:5);k++){
   const a=2.4*k,r=.064*Math.sqrt(k/(near?14:5));
   oval(r*Math.sin(a),.128-.29*r+.012*Math.sin(7*k),r*Math.cos(a)-.01,.047,.044,.058,
    color(hair).multiplyScalar(1+.25*Math.sin(7*k)),near?8:5,near?5:3,-.54);
  }
 }
 if(beard)for(let k=-4;k<=4;k++)oval(.019*k,-.106+.004*k*k,.071-.0027*k*k,.023,.052,.034,hair,near?8:5,near?5:3,-.11*k);
 return build();
}
function body(i,near){
 const [skin,,cloth,width,,shoulder]=cast[i],{loft,oval,build}=sculpt(near);
 const wrapped=[1,3,4,6].includes(i),full=i===0||i===3;
 function folds(p,a,j,c){
  const fold=Math.sin(9*a+.48*j)+.6*Math.cos(14*a-.23*j);
  p[2]+=.006*fold;p[1]+=.008*Math.sin(2*a+.5*j);
  c.multiplyScalar(.94+.095*fold);
 }
 // Continuous drape, two woven stripes, a folded edge and a hem across the shins.
 loft([[.012,.17,.18,.005,.58],[.034,.215,.257,.067],[.067,.229,.285,.089],
 [.084,.23,.287,.089],[.10,.229,.287,.089],[.15,.22,.266,.091],
 [.207,.215,.246,.089],[.241,.204,.207,.059],[.246,.16,.108,0,.72],[.236,0,0,0,.65]],cloth,near?32:14,
 (p,a,j,c)=>{
  folds(p,a,j,c);p[0]*=width;
  const front=Math.max(0,Math.cos(a));
  p[1]-=Math.pow(front,.35)*[.07,.108,.103,.098,.098,.073,0,0,0,0][j];
  if(j===2||j===3)c.lerp(color(0xffefd6),.68);
  if(j>0&&j<7){
   p[2]+=.082*front+.027*front*Math.sin(a*4)**2;
   if(front>0)p[2]+=.15*(Math.pow(front,.20)-front**3);
   p[0]*=1+.17*front;
  }
 });
 const waist=(full?.177:.149)*width;
 loft([[.123,waist,.116],[.267,waist,.123,.012],[.326,waist,.122,.01],
 [.407,.167*width,.119,.008],[.481,.179*width,.123,.004],[.508,(wrapped?.172:.19)*width,.12],
 [.539,shoulder*width,.089],[.56,.128,.077],[.582,.066,.059],[.608,.052,.052],
 [.704,.049,.048,.009]],skin,near?22:12,(p,a,j,c)=>{
  if(j===7)p[1]+=.009*Math.cos(a)**2;
  if(j===6||j===8)c.multiplyScalar(.85);
  if(!wrapped&&j===4)p[2]+=.014*Math.abs(Math.sin(2*a));
 });
 if(wrapped){
  loft([[.147,.188,.161,.014],[.246,.181,.144,.012],[.315,waist/width+.009,.135,.011],
   [.405,.181,.142,.014],[.477,.19,.148,.014],[.486,.194,.15,.014],[.51,.19,.142,.012],[.514,.166,.117,.01,.75]],
   cloth,near?30:14,(p,a,j,c)=>{folds(p,a,j,c);p[0]*=width;p[1]+=.021*Math.sin(a+.4);if(j===5)c.multiplyScalar(1.24);});
 }else{
  loft([[.208,.197,.145,.01],[.234,.199,.15,.01],[.254,.194,.143,.01],[.26,.152,.113,0]],cloth,near?24:12,
   (p,a,j,c)=>{folds(p,a,j,c);p[0]*=width;p[1]+=.015*Math.sin(a);});
 }
 return build();
}
function limb(part,near){
 const {loft,oval,build}=sculpt(near),n=near?12:7;
 // Limb axes run down the unit Y axis, with radius in metres.
 if(part==="hand"){
  oval(0,.026,0,.037,.054,.021,0xffffff,n,near?6:4);
  if(near){
   for(let j=0;j<4;j++)oval(.017*(j-1.5),.084,0,.009,.046-.005*Math.abs(j-1),.01,0xffffff,6,4,.028*(1.5-j));
  }else oval(0,.081,0,.033,.043,.015,0xffffff,6,4);
  oval(.032,.042,.007,.013,.037,.014,0xffffff,6,4,-.54);
 }else if(part==="foot"){
  oval(0,.029,.035,.047,.039,.096,0xffffff,n,near?6:4);
  if(near)for(let k=-2;k<=2;k++)oval(k*.017,.02,.119-.003*k,.011,.014,.026,0xffffff,5,4);
 }else if(part==="cloth"){
  loft([[-.129,.065,.012],[-.086,.096,.014],[-.015,.082,.021],[.055,.042,.016],[.062,0,0]],0xf8ebd3,n,
   (p,a,j,c)=>{p[2]+=.014*Math.cos(a*4+.2*j);c.multiplyScalar(.88+.1*Math.sin(a*4));});
 }else{
  const outline=part==="upper"?[[-.26,0],[-.16,.048],[.035,.065],[.29,.063],[.61,.056],[.94,.044],[1.08,.031],[1.14,0]]:
   part==="lower"?[[-.14,0],[-.055,.038],[.19,.052],[.44,.044],[.87,.028],[1,.026],[1.08,0]]:
   [[-.15,0],[-.01,.066],[.14,.073],[.36,.068],[.66,.047],[.91,.033],[1,.036],[1.06,0]];
  loft(outline.map(([y,w])=>[y,w,.94*w]),0xffffff,n);
 }
 return build();
}
const stick=(a,b,r)=>{
 const axis=b.clone().sub(a),length=axis.length();
 return new T.Matrix4().compose(a,new T.Quaternion().setFromUnitVectors(Y,axis.normalize()),V(r,length,r));
};
const pose=(p,x=0,y=0,z=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(x,y,z,"YXZ")).setPosition(p);
const mix=(a,b,t)=>a.clone().lerp(b,t);

export class Crowd{
 constructor(parent,seats,omit=null,camera=null){
  this.parent=parent;this.camera=camera;
  this.seats=seats.map((s,k)=>{
   // Offset consecutive tiers so the same face never forms a column.
   const index=Number(s.id.split("-").at(-1))||k;
   const h=hash(s.id),id=s.character??((index*5+(s.row||0)*2+(s.wall||0)*3)%8);
   return {...s,h,id:s.id,character:id,size:cast[id][4]*(s.character!=null?1:.97+.01*(h%7))};
  }).filter(s=>s.id!==omit);
  this.atlas=portraits();
  this.skin=new T.MeshStandardMaterial({roughness:.92,vertexColors:true});
  this.face=new T.MeshStandardMaterial({roughness:.9,vertexColors:true,map:this.atlas});
  this.batches=new Map();
  this.update(0,[]);
 }
 batch(key,create,material=this.skin){
  if(!this.batches.has(key)){
   const mesh=new T.InstancedMesh(create(),material,Math.max(1,this.seats.length*2));
   mesh.name="Guests / "+key;mesh.count=0;mesh.frustumCulled=false;
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
   this.batches.set(key,mesh);this.parent.add(mesh);
  }
  return this.batches.get(key);
 }
 update(t,report=[],clap=false){
  this.last=[t,report,clap];
  const heat=new Map(report.map(g=>[g.id,Math.max(0,(g.current?.flux?.total??g.baseline)-g.baseline)||0]));
  for(const mesh of this.batches.values())mesh.count=0;
  const eye=this.camera?.position;
  const close=new Set();
  if(eye){
   this.lastEye=eye.clone();
   const ranked=this.seats.map(s=>[s,Math.hypot(s.x-eye.x,s.head-eye.y,s.y-eye.z)]).filter(a=>a[1]<3.8);
   ranked.sort((a,b)=>a[1]-b[1]);for(const [s] of ranked.slice(0,8))close.add(s);
  }
  for(const s of this.seats){
   const i=s.character,near=close.has(s),lod=near?"near":"far";
   const [skin,,cloth,width,,shoulder,reaction]=cast[i],phase=s.h%113;
   const root=pose(V(s.x,s.seatH,s.y),0,Math.atan2(...s.n)).scale(V(s.size,s.size,s.size));
   const put=(batch,local,tint)=>{
    batch.setMatrixAt(batch.count,local.premultiply(root));
    if(tint!==undefined)batch.setColorAt(batch.count,color(tint));
    batch.count++;
   };
   const part=(key,m,tint=skin)=>put(this.batch(lod+key,()=>limb(key,near)),m,tint);
   this.cubes=this.batch("seat",()=>new T.BoxGeometry(1,1,1),
    this.pad??=new T.MeshStandardMaterial({roughness:1}));
   put(this.cubes,pose(V(0,.009,0)).scale(V(.50,.018,.49)),0xead8bb);
   put(this.cubes,pose(V(0,-(s.drop??.45)/s.size+.006,.428)).scale(V(.48,.012,.26)),0xead8bb);
   const hot=ramp(((heat.get(s.id)||0)-22-s.h%24)/92);
   const f=clap?0:hot,down=reaction==="bow"?f:0;
   const wipe=reaction==="wipe"?f*ramp(.4+1.1*Math.sin(t*1.55+phase)):0;
   const roof=reaction==="roof"?f:0,clothUp=reaction==="cloth"?f:0;
   const breath=.005*Math.sin(t*1.55+phase);
   const lean=(i===5?-.14:i===2?.11:.015)+down*.18+roof*.084+breath;
   const pivot=pose(V(0,.19,0),lean).multiply(new T.Matrix4().makeTranslation(0,-.19,0));
   const local=(x,y,z)=>V(x,y,z).applyMatrix4(pivot);
   const headAt=local(0,.764+breath,.019);
   const turn=(.086*Math.sin(.63*t+phase)+(i%3-1)*.075)*(1-f);
   const skull=pose(headAt,lean+.48*down+.14*roof+(i===5?-.16:0),turn,(i===1?-.13:i===3?.08:0)*(1-f));
   const faceAt=(x,y,z)=>V(x,y,z).applyMatrix4(skull);
   put(this.batch(lod+"body"+i,()=>body(i,near)),pivot.clone());
   put(this.batch(lod+"head"+i,()=>head(i,near),this.face),skull.clone());
   const clothPos=faceAt(0,-.056,.133);
   if(clothUp>.02)part("cloth",pose(mix(V(0,.242,.267),clothPos,clothUp),lean+.14).scale(V(1,clothUp,1)),0xffffff);
   for(const d of [-1,1]){
    const crossed=i===1||i===6,wide=i===0||i===2||i===5;
    const knee=V(d*(crossed?.07:wide?.127:.101),.044,.29);
    const ankle=V(d*(crossed?-.045:wide?.176:.087),-(s.drop??.45)/s.size+.061,.376+(crossed?.056*d:.011*d));
    part("shin",stick(knee,ankle,width));
    part("foot",pose(ankle.clone().add(V(0,-.046,0)),0,.19*d));
    const sh=local((shoulder-.008)*width*d,.49+breath,0);
    const back=i===5&&!clap;
    let wrist=back?V(.246*d,.106,-.115):V((wide?.155:.103)*d,.259,.232+.011*d);
    let fingers=back?V(.15*d,-.73,.67):V(-.59*d,-.16,.83);
    if(clap){
     const gap=.023+.115*Math.abs(Math.sin(t*(7.3+.15*(s.h%8))+phase));
     wrist=V(d*gap,.422+breath,.29);fingers=V(0,.86,.51);
    }else if(roof||clothUp){
     wrist=mix(wrist,faceAt(.091*d,-.088,.118+clothUp*.04),f);
     fingers.lerp(V(-.7*d,.67,.29),f);
    }else if(wipe&&d===1){
     wrist.lerp(faceAt(.078,.054,.105),wipe);
     fingers.lerp(V(-1,.11,.08),wipe);
    }else if(down){
     wrist.lerp(V(.098*d,.183,.411),down);fingers.lerp(V(-.23*d,-1,.1),down);
    }
    const raised=clap?1:Math.max(roof,clothUp,d===1?wipe:0);
    wrist.z+=.105*Math.sin(Math.PI*raised);
    const elbow=mix(back?V(.259*d,.298,-.146):V(.233*width*d,.316,.112),
     V(.205*d,clap?.30:.473,.214),raised);
    if(down)elbow.lerp(V(.163*d,.274,.261),down);
    part("upper",stick(sh,elbow,width));
    part("lower",stick(elbow,wrist,width));
    const hand=new T.Quaternion().setFromUnitVectors(Y,fingers.normalize());
    const roll=clap?d*1.57:raised*.48*d+(1-raised)*d*1.12;
    hand.multiply(new T.Quaternion().setFromAxisAngle(Y,roll));
    part("hand",new T.Matrix4().compose(wrist,hand,V(width,1,1)));
   }
  }
  for(const mesh of this.batches.values()){
   mesh.visible=mesh.count>0;mesh.instanceMatrix.needsUpdate=true;
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
   mesh.boundingSphere=null;
  }
  this.mesh=[...this.batches.values()].find(m=>m.count&&m.name.includes("body"));
 }
 refresh(){
  if(this.camera&&this.lastEye?.distanceToSquared(this.camera.position)>.04)this.update(...this.last);
 }
 dispose(){
  for(const mesh of this.batches.values()){mesh.removeFromParent();mesh.geometry.dispose();mesh.dispose();}
  this.batches.clear();this.atlas?.dispose();this.skin.dispose();this.face.dispose();this.pad?.dispose();
 }
}
