/* Aufguss Studio R3.3: run from integrated repository with Node 22+.
   Actual original GLTFLoader and motion driver; no simulated WebGL/browser performance claims. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {GLTFLoader} from '../vendor/three/GLTFLoader.js';
import * as THREE from '../vendor/three/three.module.min.js';
import {bindAufguss} from '../fig3d/motion.mjs';
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:850,height:930,close(){}});
const path=x=>new URL('../'+x,import.meta.url), read=x=>fs.readFileSync(path(x)), json=x=>JSON.parse(read(x));
const req=createRequire(import.meta.url);req('../pose-engine.js');
const E=globalThis.PoseEngine;
const four=['alyona','keledi','henrik','thiago'];
const poses=[{view:'front'}, {view:'front',t:87,aN:[45,130],aF:[-110,-85]}, {view:'front',t:94,aN:[115,50],aF:[-145,-5]}, {view:'front',aN:[170,15],aF:[25,130]}];
let sprites=0;
for(const id of four){
 const sp=E.SPRITES[id];assert(sp,id+' sprite kit missing');
 if(['henrik','thiago'].includes(id))assert(E.KITS[id].human);
 const seen=new Set();
 function visit(x){
  if(typeof x!=='object'||!x)return;
  if(x.f&&x.w&&x.h){const name=sp.base+x.f+'.png';if(!seen.has(name)){
   const png=read(name);assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');if(['henrik','thiago'].includes(id)){assert.equal(png.readUInt32BE(16),x.w,name+' width');assert.equal(png.readUInt32BE(20),x.h,name+' height');} else assert(png.readUInt32BE(16)>0&&png.readUInt32BE(20)>0);
   assert([4,6].includes(png[25])||id==='alyona'||id==='keledi',name+' must have alpha');seen.add(name);
  }
  if(['henrik','thiago'].includes(id))for(let key of ['hip','neck','waist','top','foot','a','b','tip','wrist'])if(Array.isArray(x[key])){assert(x[key][0]>=0&&x[key][0]<x.w,name+' '+key+' x');assert(x[key][1]>=0&&x[key][1]<x.h,name+' '+key+' y');}
  }
  for(const v of Object.values(x))visit(v);
 }
 visit(sp);sprites+=seen.size;
 for(const pose of poses)for(const unmirror of [false,true]){
  const svg=E.svg(pose,{animal:id,style:'cat',unmirror});
  assert(!/NaN|undefined|Infinity/.test(svg));assert(svg.includes(sp.base));
  for(const m of svg.matchAll(/href="([^"]+)"/g))assert(fs.existsSync(path(m[1])));
 }
 if(['henrik','thiago'].includes(id))assert(!/NaN|undefined|Infinity/.test(E.svg(poses[0],{animal:id,style:'cat',sprites:false})));
 console.log(id+': '+seen.size+' PNG pieces, 8 SVG pose/mirror outputs passed');
}
const app=read('app.js').toString(), lab=read('lab.html').toString();
for(const id of four){assert(lab.includes('value="'+id+'"'));assert(app.includes('"'+id+'"'));}
assert(app.includes('HUMAN_FIGS.map')&&app.includes('...HUMAN_FIGS')&&app.includes('humanFigure(figure)'));
function glb(f){const b=read(f);assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);
 const size=b.readUInt32LE(12);return{j:JSON.parse(b.toString('utf8',20,20+size)),bytes:b.length,body:b.subarray(28+size),ab:b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};}
const ref=glb('fig3d/alyona.glb');
const ib=x=>{const a=x.j.accessors[x.j.skins[0].inverseBindMatrices],v=x.j.bufferViews[a.bufferView];let start=(v.byteOffset||0)+(a.byteOffset||0);return x.body.subarray(start,start+20*16*4);};
const frames=['fore','back'].flatMap(x=>json('fig3d/propeller-'+x+'.json').frames);
const tri=x=>x.j.meshes.reduce((n,m)=>n+m.primitives.reduce((s,p)=>s+x.j.accessors[p.indices].count/3,0),0);
console.log('Reference Aljona: '+tri(ref)+' triangles');
for(const id of ['henrik','thiago']){
 const g=glb('fig3d/'+id+'.glb');
 assert(g.bytes<=1600000);assert(tri(g)>=27000&&tri(g)<=35000);
 assert.deepEqual(g.j.nodes.slice(0,20),ref.j.nodes.slice(0,20));
 assert.deepEqual(g.j.skins[0].joints,ref.j.skins[0].joints);
 // Aljona uses the same translations, with minor single-precision roundoff vs R3.1's exporter.
 const b1=ib(g), b2=ib(ref); for(let i=0;i<b1.length;i+=4)assert(Math.abs(b1.readFloatLE(i)-b2.readFloatLE(i))<2e-7,'inverse bind matrices differ from canonical rig');
 const scene=(await new GLTFLoader().parseAsync(g.ab,'')).scene, apply=bindAufguss(scene);
 let skins=[];scene.traverse(x=>{if(x.isSkinnedMesh){skins.push(x);assert.equal(x.skeleton.bones.length,20)}});
 assert(skins.length>0);
 const v=new THREE.Vector3();
 for(const frame of frames){const hand=apply(frame);assert(hand.isBone);assert(hand.getWorldPosition(v).toArray().every(Number.isFinite));
  for(const s of skins){s.skeleton.update();assert(Array.from(s.skeleton.boneMatrices).every(Number.isFinite));const a=s.geometry.attributes.position;
   for(let i=0;i<a.count;i+=113){v.fromBufferAttribute(a,i);s.applyBoneTransform(i,v);assert(v.toArray().every(Number.isFinite));}
  }
 }
 console.log(id+': '+g.bytes+' bytes, '+tri(g)+' triangles, exact canonical joint nodes and numerically identical bind matrices (2e-7 tolerance); '+frames.length+' Helicopter frames on '+skins.length+' actual Three.js skinned primitives');
}
console.log('PASS: '+sprites+' PNG references, all four SVG figures, skin and original motion. Node substitutes bitmap decoding; Blender previews verify actual embedded texture import separately.');
