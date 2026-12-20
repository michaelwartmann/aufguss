/* World axes here are X, height, Z. The worker has already permuted cvel.
   This transparent diagnostic layer deliberately shows the section through
   the master and benches. Only points inside solver air cells are sampled. */
import * as T from "./vendor/three/three.module.min.js";
const V=(...v)=>new T.Vector3(...v);
const ramp=[[45,105,222],[48,195,223],[251,193,78],[240,64,43]];
function colour(q){
 const t=Math.max(0,Math.min(2.999,q/200)),i=Math.floor(t);
 return "rgb("+ramp[i].map((x,k)=>Math.round(x+(ramp[i+1][k]-x)*(t-i))).join(",")+")";
}
export class Section{
 constructor({xyz,cell,skinOptions},p,seats,skin){
  this.cell=cell;this.skin=skin;this.options=skinOptions;
  this.points=[];this.index=new Map();
  const origin=this.origin=V(Infinity,Infinity,Infinity);
  for(let i=0;i<xyz.length;i+=3){
   const v=V().fromArray(xyz,i);origin.min(v);this.points.push(v);
  }
  this.points.forEach((v,i)=>this.index.set(this.key(v),i));
  const stove=V(p.oven[0],0,p.oven[1]),d=V();
  for(const s of seats)d.add(V(s.x-stove.x,0,s.y-stove.z));
  if(d.length()<.001)d.set(1,0,0);
  this.axis=d.normalize();
  const ds=Math.min(cell[0],cell[2]),dy=cell[1];
  this.tiles=[];
  const span=Math.ceil(Math.max(...this.points.map(v=>v.distanceTo(stove)))/ds);
  for(let i=-span;i<=span;i++)for(let y=origin.y;y<p.h;y+=dy){
   const v=stove.clone().addScaledVector(d,i*ds);v.y=y;
   const id=this.lookup(v);if(id===undefined)continue;
   const corner=(a,b)=>v.clone().addScaledVector(d,a*ds*.475).add(V(0,b*dy*.475,0));
   this.tiles.push({v,id,corners:[corner(-1,-1),corner(1,-1),corner(1,1),corner(-1,1)]});
  }
  this.traces=[];this.time=null;
 }
 key(v){
  const [x,y,z]=this.cell,o=this.origin;
  return Math.round((v.x-o.x)/x)+","+Math.round((v.y-o.y)/y)+","+Math.round((v.z-o.z)/z);
 }
 lookup(v){return this.index.get(this.key(v));}
 velocity(i){return V().fromArray(this.field,5*i+2);}
 flux(i){
  return this.skin(this.field[i*5],this.water[i],this.velocity(i).length(),this.options).total;
 }
 seed(k,generation){
  // Deterministic subcell starts. No drift or velocity is added.
  const hash=n=>{const x=Math.sin(71.59*k+17.73*n+generation*53.1)*42567;return x-Math.floor(x);};
  const v=this.points[Math.floor(hash(0)*this.points.length)].clone();
  for(let j=0;j<3;j++)v.setComponent(j,v.getComponent(j)+(hash(j+1)-.5)*this.cell[j]*.78);
  return {v,tail:[],generation,life:2+4*hash(4)};
 }
 update({field,water,time},reduced){
  let dt=time-this.time;
  if(this.time===null||dt<0||dt>.6||reduced!==this.reduced){this.traces=[];dt=0;}
  this.time=time;this.field=field;this.water=water;this.reduced=reduced;
  for(const tile of this.tiles)tile.colour=colour(this.flux(tile.id));
  if(reduced)return;
  for(let k=0;k<Math.min(340,this.points.length);k++){
   const t=this.traces[k]??=this.seed(k,0);
   if(!dt)continue;
   t.tail.push(t.v.clone());if(t.tail.length>5)t.tail.shift();
   t.life-=dt;
   // Integrate in simulation seconds. Terminate rather than cross a solid cell.
   let id=this.lookup(t.v);
   for(let left=dt;left>1e-8&&id!==undefined;){
    const u=this.velocity(id),h=Math.min(left,.05,.4*Math.min(...this.cell)/Math.max(.001,u.length()));
    t.v.addScaledVector(u,h);left-=h;id=this.lookup(t.v);
   }
   if(id===undefined||t.life<=0)this.traces[k]=this.seed(k,t.generation+1);
  }
 }
}
export class FlowLayer extends Section{
 constructor(host,layout,p,seats){
  super(layout,p,seats,globalThis.AufgussPhysics2.skin);
  this.canvas=document.createElement("canvas");this.canvas.className="r37-flow";
  this.canvas.setAttribute("aria-hidden","true");host.append(this.canvas);
  this.ctx=this.canvas.getContext("2d");this.media=matchMedia("(prefers-reduced-motion: reduce)");
 }
 dispose(){this.canvas.remove();}
 draw(camera,state,playing=false){
  if(!state?.water)return;
  const c=this.canvas,w=c.clientWidth,h=c.clientHeight,ctx=this.ctx;
  if(!w||!h)return;
  const scale=Math.min(2,window.devicePixelRatio||1);
  const reduced=this.media.matches;
  // Freeze the entire diagnostic while playing under reduced motion.
  // Pausing, scrubbing or selecting the view takes a new sample.
  if(reduced&&playing)this.still??=state;
  else this.still=null;
  state=this.still||state;
  const key=[state.time,w,h,scale,reduced,...camera.matrixWorld.elements,...camera.projectionMatrix.elements].join("/");
  if(key===this.last)return;
  this.last=key;
  if(state.time!==this.time||reduced!==this.reduced)this.update(state,reduced);
  if(c.width!==Math.round(w*scale)||c.height!==Math.round(h*scale)){c.width=Math.round(w*scale);c.height=Math.round(h*scale);}
  ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h);
  const project=v=>{
   const a=v.clone().project(camera);
   if(Math.abs(a.z)>1)return null;
   return [(1+a.x)*w/2,(1-a.y)*h/2];
  };
  ctx.globalAlpha=.49;
  for(const t of this.tiles){
   const q=t.corners.map(project);if(q.includes(null))continue;
   ctx.fillStyle=t.colour;ctx.beginPath();ctx.moveTo(...q[0]);for(let i=1;i<4;i++)ctx.lineTo(...q[i]);ctx.closePath();ctx.fill();
  }
  const used=new Set(),gap=Math.max(18,Math.min(w,h)/19);
  ctx.lineCap=ctx.lineJoin="round";
  function arrow(v,u,ink,primary,tail=[]){
   const sp=u.length();if(sp<(primary ? .004 : .012))return;
   const a=project(v),b=project(v.clone().addScaledVector(u,.16/sp));if(!a||!b)return;
   const [x,y]=a;if(x<4||y<4||x>w-4||y>h-4)return;
   const dx=b[0]-x,dy=b[1]-y,len=Math.hypot(dx,dy);if(len<1.6)return;
   const key=Math.floor(x/gap)+","+Math.floor(y/gap);if(used.has(key))return;used.add(key);
   const size=Math.min(gap*.93,6+Math.sqrt(sp)*25),ux=dx/len,uy=dy/len;
   const head=primary?4.7:3.8;
   ctx.globalAlpha=primary?Math.min(1,.55+sp*12):.84;
   ctx.beginPath();
   if(primary)ctx.moveTo(x-ux*size*.5,y-uy*size*.5);
   else{
    let started=false;
    for(const v of tail){
     const pt=project(v);
     if(!pt||Math.hypot(pt[0]-x,pt[1]-y)>gap*1.6)continue;
     if(!started){ctx.moveTo(...pt);started=true;}else ctx.lineTo(...pt);
    }
    if(!started)ctx.moveTo(x-ux*size*.65,y-uy*size*.65);
   }
   const X=x+ux*(primary?size*.5:0),Y=y+uy*(primary?size*.5:0);
   ctx.lineTo(X,Y);
   for(const side of [-1,1]){ctx.moveTo(X,Y);ctx.lineTo(X-head*(ux+side*.65*uy),Y-head*(uy-side*.65*ux));}
   ctx.strokeStyle="#102031";ctx.lineWidth=primary?4:3.4;ctx.stroke();
   ctx.strokeStyle=ink;ctx.lineWidth=primary?2:1.75;ctx.stroke();
  }
  for(const t of this.tiles){
   const u=this.velocity(t.id),along=this.axis.clone().multiplyScalar(u.dot(this.axis));along.y=u.y;
   arrow(t.v,along,"#fff9e8",true);
  }
  for(const t of this.traces){
   const id=this.lookup(t.v);arrow(t.v,this.velocity(id),colour(this.flux(id)),false,t.tail);
  }
  ctx.globalAlpha=1;
 }
}
