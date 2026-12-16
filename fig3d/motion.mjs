// Lab coordinates in metres, +Y up, +Z front. R is positive X in bind pose.
const sub=(a,b)=>a.map((x,i)=>x-b[i]), mul=(a,s)=>a.map(x=>x*s), dot=(a,b)=>a.reduce((r,x,i)=>r+x*b[i],0), unit=a=>mul(a,1/Math.hypot(...a)), cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],id=[0,0,0,1];
const conj=q=>[-q[0],-q[1],-q[2],q[3]];
function product(a,b){let v=cross(a,b);return [...v.map((x,i)=>x+a[3]*b[i]+b[3]*a[i]),a[3]*b[3]-dot(a.slice(0,3),b)]}
const rotate=(q,v)=>product(product(q,[...v,0]),conj(q)).slice(0,3);
function swing(a,b){
 a=unit(a);b=unit(b);
 if(dot(a,b)<-.9999999)return [...unit(cross(a,Math.abs(a[0])<.9?X:Y)),0];
 return unit([...cross(a,b),1+dot(a,b)]);
}
function orient(a,x,b,y){
 let q=swing(a,b),v=rotate(q,x),n=unit(b);
 const phi=Math.atan2(dot(n,cross(v,y)),dot(v,y)-dot(n,v)*dot(n,y));
 return unit(product([...mul(n,Math.sin(phi/2)),Math.cos(phi/2)],q));
}
export function localPose(f){
 let out={},world={};
 function set(k,parent,pos,q){
  world[k]={pos,q};let p=world[parent],c=p?conj(p.q):id;
  out[k]={position:p?rotate(c,sub(pos,p.pos)):pos,quaternion:product(c,q)};
 }
 const hip=sub(f.legs.R.hip,f.legs.L.hip),axis=sub(f.arms.R.sh,f.arms.L.sh),up=sub(f.chest,f.root);
 const spine=orient(Y,X,up,axis),pelvis=orient(X,Y,hip,Y);
 set('root',null,f.root,pelvis);set('chest','root',f.chest,spine);
 set('neck','chest',f.neck,orient(Y,X,sub(f.head,f.neck),axis));
 let gaze=unit(axis).map((x,i)=>.42*x+.58*X[i]);
 set('head','neck',f.head,orient(Y,X,unit(sub(f.head,f.neck)).map((x,i)=>.53*x+.47*Y[i]),gaze));
 for(let S of ['R','L']){
  let s=S==='R'?1:-1,k=x=>x+'_'+S,a=f.arms[S],l=f.legs[S],d=[.78*s,-Math.sqrt(1-.78**2),0];
  const arm=(b,e)=>product(swing(rotate(spine,d),sub(e,b)),spine);
  set(k('sh'),'chest',a.sh,arm(a.sh,a.el));set(k('el'),k('sh'),a.el,arm(a.el,a.wr));
  let hand=orient(d,Z,sub(a.hd,a.wr),a.thumb);
  set(k('wr'),k('el'),a.wr,hand);set(k('hd'),k('wr'),a.hd,hand);
  let u=mul(Y,-1);
  set(k('hip'),'root',l.hip,swing(u,sub(l.knee,l.hip)));
  set(k('knee'),k('hip'),l.knee,swing(u,sub(l.ankle,l.knee)));
  let foot=orient([.1*s,-.32,1],Y,sub(l.toe,l.ankle),Y);
  set(k('ankle'),k('knee'),l.ankle,foot);set(k('toe'),k('ankle'),l.toe,foot);
 }
 return out;
}
// Call once after GLTFLoader.loadAsync(). Use either this or an AnimationMixer.
export function bindAufguss(scene){
 const bones={};scene.traverse(o=>{if(o.isBone)bones[o.name]=o});
 return frame=>{
  for(let [name,v] of Object.entries(localPose(frame))){
   const b=bones[name];if(!b)throw Error('Missing bone '+name);
   b.position.fromArray(v.position);b.quaternion.fromArray(v.quaternion);
  }
  scene.updateMatrixWorld(true);return bones.hd_R;
 };
}
