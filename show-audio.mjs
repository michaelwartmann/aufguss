/* R3.4 · opt-in local audio. No external service, autoplay on page load,
   or fetch before the explicit sound button. Missing files are silent.
   Use WebAudio after a user gesture, with an injectable context/fetch for headless tests. */
import { MUSIC_SLOTS, ROUND_SONGS, EVENT_NAMES, musicAt } from "./show-cues.mjs";
const eventNames=new Set(EVENT_NAMES);
const audioRoot=new URL("assets/audio/",import.meta.url);
function localURL(path){
 try{const u=new URL(path,import.meta.url);return u.origin===audioRoot.origin&&u.pathname.startsWith(audioRoot.pathname)&&u.protocol===audioRoot.protocol&&/\.mp3$/i.test(u.pathname)?u.href:null;}catch{return null;}
}
export class ShowAudio{
 constructor({tracks=MUSIC_SLOTS,makeContext=()=>new (globalThis.AudioContext||globalThis.webkitAudioContext)(),request=(url)=>fetch(url),onStatus=()=>{}}={}){
  this.tracks={...MUSIC_SLOTS,...ROUND_SONGS,...tracks};this.makeContext=makeContext;this.request=request;this.onStatus=onStatus;
  this.enabled=false;this.context=null;this.buffers=new Map();this.effects=new Set();this.track=null;this.epoch=0;this.sheet=null;this.want=null;this.disposed=false;
 }
 setSheet(sheet){this.pause();this.sheet=sheet;}
 async enable(){
  if(this.disposed)return false;
  this.enabled=true;
  try{this.context??=this.makeContext();await this.context.resume?.();if(!this.enabled||this.disposed)return false;this.onStatus(true);return true;}
  catch{this.enabled=false;this.onStatus(false);return false;}
 }
 disable(){this.enabled=false;this.pause();this.onStatus(false);}
 pause(){this.epoch++;this.want=null;this.stopMusic();for(const node of this.effects){try{node.stop();}catch{} }this.effects.clear();}
 stopMusic(){if(this.track?.node)try{this.track.node.stop();}catch{}this.track=null;}
 async load(path){
  const url=localURL(path);if(!this.enabled||!this.context||!url)return null;
  if(!this.buffers.has(url))this.buffers.set(url,(async()=>{try{
   const r=await this.request(url);if(!r.ok||r.headers?.get?.("content-type")?.includes("text/html"))return null;
   return await this.context.decodeAudioData(await r.arrayBuffer());
  }catch{return null;}})());
  return this.buffers.get(url);
 }
 source(buffer,volume,offset=0){
  const c=this.context,node=c.createBufferSource(),gain=c.createGain();node.buffer=buffer;gain.gain.value=volume;node.connect(gain);gain.connect(c.destination);
  node.onended=()=>{this.effects.delete(node);try{node.disconnect();gain.disconnect();}catch{}};
  node.start(0,offset);return node;
 }
 async effect(cue,rate=1){
  if(!this.enabled||rate!==1||!eventNames.has(cue.event)||this.context?.state!=="running")return;
  const epoch=this.epoch,stamp=this.context.currentTime;
  const buffer=await this.load("assets/audio/"+cue.event+".mp3");
  // A slow/missing file must not make an old sound fire after pause, seek or restart.
  if(!buffer||!this.enabled||epoch!==this.epoch||this.context.state!=="running"||this.context.currentTime-stamp>1.5)return;
  try{this.effects.add(this.source(buffer,.8));}catch{}
 }
 sync(t,playing,rate,{musicAllowed=true}={}){
  if(!this.enabled||!playing||rate!==1||this.context?.state!=="running"){if(this.want||this.track||this.effects.size)this.pause();return;}
  const span=musicAllowed?musicAt(this.sheet,t):null;
  this.want={t,span};
  if(!span){this.stopMusic();return;}
  const path=this.tracks[span.slot];if(!path||!localURL(path)){this.stopMusic();return;}
  if(this.track?.span===span){
   if(this.track.loading||this.track.silent)return;
   const predicted=this.track.offset+this.context.currentTime-this.track.started;
   // Let the song run freely: a show that renders a little slower than real time must not
   // restart it every few seconds. Pause, seek and rate changes re-sync it anyway.
   if(Math.abs(predicted-(t-span.start))<12)return;
  }
  this.stopMusic();const epoch=this.epoch,state={span,loading:true};this.track=state;
  // A decoded song takes 30-70 MB; keep only the one that is playing (effects stay cached).
  const keep=localURL(path);for(const u of [...this.buffers.keys()])if(u!==keep&&!eventNames.has(u.split("/").pop().replace(/\.mp3$/i,"")))this.buffers.delete(u);
  this.load(path).then(buffer=>{
   if(!this.enabled||epoch!==this.epoch||this.track!==state||this.want?.span!==span)return;
   const offset=Math.max(0,this.want.t-span.start);state.loading=false;
   if(!buffer||offset>=buffer.duration){state.silent=true;return;}
   try{state.node=this.source(buffer,.38,offset);state.offset=offset;state.started=this.context.currentTime;}catch{state.silent=true;}
  });
 }
 dispose(){this.disposed=true;this.disable();try{this.context?.close?.()?.catch?.(()=>{});}catch{}this.buffers.clear();}
}
