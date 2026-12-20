/* R3.4 · pure cue data. All times are show seconds; no media/network side effects.
   The per-master welcome lines are editable independently of animation and audio. */
import { isPourStage } from "./ritual.mjs";

export const WELCOME_LINES={
 alyona:[
  {t:0,text_de:"Herzlich willkommen zum Aufguss!",text_en:"Welcome to the infusion!"},
  {t:4,text_de:"Heute gibt es {n} Runden, mit {scent}.",text_en:"Today we have {n} rounds, with {scent}."},
  {t:9,text_de:"Wer sich unwohl fühlt, kann jederzeit rausgehen.",text_en:"If you feel uncomfortable, you can leave at any time."},
  {t:15,text_de:"Handtuch unter den ganzen Körper, Füße auf die Bank.",text_en:"Towel under your whole body, feet on the bench."},
  {t:20,text_de:"Dann geht’s los – lehnt euch zurück und genießt.",text_en:"Here we go – lean back and enjoy."}
 ],
 keledi:[
  {t:0,text_de:"欢迎！ Herzlich willkommen zum Aufguss!",text_en:"欢迎！ Welcome to the infusion!"},
  {t:4,text_de:"Heute gibt es {n} Runden, mit {scent}.",text_en:"Today we have {n} rounds, with {scent}."},
  {t:9,text_de:"Wer sich unwohl fühlt, kann jederzeit rausgehen.",text_en:"If you feel uncomfortable, you can leave at any time."},
  {t:15,text_de:"Handtuch unter den ganzen Körper, Füße auf die Bank.",text_en:"Towel under your whole body, feet on the bench."},
  {t:20,text_de:"Macht es euch gemütlich. Los geht’s!",text_en:"Make yourselves comfortable. Let's begin!"}
 ],
 henrik:[
  {t:0,text_de:"Herzlich willkommen zum Aufguss.",text_en:"Welcome to the infusion."},
  {t:5,text_de:"{n} Runden. Heute mit {scent}.",text_en:"{n} rounds. Today with {scent}."},
  {t:8.5,text_de:"Ihr könnt jederzeit raus.",text_en:"You can leave at any time."},
  {t:12,text_de:"",text_en:""},
  {t:18,text_de:"Dann geht’s los. Genießt die Ruhe.",text_en:"Let's begin. Enjoy the quiet."}
 ],
 zawadi:[
  {t:0,text_de:"Karibuni! Schön, dass ihr da seid.",text_en:"Karibuni! Good to see you all."},
  {t:4,text_de:"Heute gibt’s {n} Runden mit {scent}.",text_en:"Today we have {n} rounds with {scent}."},
  {t:9,text_de:"Hört auf euren Körper. Ihr könnt jederzeit rausgehen.",text_en:"Listen to your body. You can leave at any time."},
  {t:15,text_de:"Bitte legt ein Handtuch unter den ganzen Körper, auch unter die Füße auf der Bank.",text_en:"Please keep a towel under your whole body, including your feet on the bench."},
  {t:20,text_de:"Ganz oben kommt die Wärme zuerst an.",text_en:"The top bench gets the heat first."}
 ],
 kojo:[
  {t:0,text_de:"Akwaaba! Schön, euch zu sehen!",text_en:"Akwaaba! Good to see you!"},
  {t:4,text_de:"{n} Runden mit {scent}. Seid ihr bereit?",text_en:"{n} rounds with {scent}. Ready?"},
  {t:9,text_de:"Ihr bestimmt euer Tempo. Ihr könnt jederzeit rausgehen.",text_en:"Go at your own pace. You can leave at any time."},
  {t:15,text_de:"Auf der Bank bitte das Handtuch unter den ganzen Körper, bis zu den Füßen!",text_en:"On the bench, towel under your whole body, right down to your feet!"},
  {t:20,text_de:"Tief ein und aus. Jetzt bin ich dran!",text_en:"Breathe in and out. My turn!"}
 ],
 thiago:[
  {t:0,text_de:"Bem-vindos! Schön, dass ihr da seid!",text_en:"Bem-vindos! Great to have you here!"},
  {t:4,text_de:"{n} Runden, heute mit {scent}.",text_en:"{n} rounds, today with {scent}."},
  {t:9,text_de:"Wenn ihr euch unwohl fühlt, dürft ihr jederzeit raus.",text_en:"If you feel uncomfortable, you can leave any time."},
  {t:15,text_de:"Handtuch unter den Körper, Füße auf die Bank.",text_en:"Towel under your whole body, feet on the bench."},
  {t:20,text_de:"Los geht’s – viel Spaß!",text_en:"Here we go – enjoy!"}
 ]
};
export const EVENT_NAMES=Object.freeze(["pour","ice_smash","ladle","towel_unfold","wave_start","clap","round_end","finale"]);
export const MUSIC_SLOTS=Object.freeze({
 welcome:"assets/audio/music-welcome.mp3",
 pour:"assets/audio/music-pour.mp3",
 waving:"assets/audio/music-waving.mp3",
 finale:"assets/audio/music-finale.mp3"
});
// One song per round, from the round's first pour until the next round's pour (the last one runs on
// into the finale). A song that is shorter than its round leaves the rest of the round quiet;
// rounds after the last song start again with the first.
export const ROUND_SONGS=Object.freeze({
 "song-1":"assets/audio/song-1.mp3",
 "song-2":"assets/audio/song-2.mp3",
 "song-3":"assets/audio/song-3.mp3"
});
export function roundMusic(sheet,duration,songs=ROUND_SONGS){
 const names=Object.keys(songs),starts=(sheet?.music||[]).filter(m=>m.slot==="pour");
 if(!names.length||!starts.length)return sheet;
 const end=Number.isFinite(duration)?duration:Math.max(...sheet.music.map(m=>m.end));
 return{...sheet,music:starts.map((m,i)=>({key:"song-"+(i+1),slot:names[i%names.length],start:m.start,end:starts[i+1]?.start??end}))};
}
const scentLabel=(id,lang,scents)=>scents?.find(x=>x.id===id)?.[lang]||(lang==="de"?"einem Duft":"a scent");
export function subtitleAt(action,master,lang,plan,scents,lines=WELCOME_LINES){
 if(action?.action!=="welcome"||!Number.isFinite(action.local)||action.local<0||action.local>=action.duration)return "";
 const list=lines[master]||lines.alyona||[];
 // Authored at 25s, proportionally fit custom intro durations without modifying the plan.
 const t=action.local*25/Math.max(.001,action.duration);
 const line=list.filter(x=>Number.isFinite(x.t)&&x.t>=0&&x.t<=t).sort((a,b)=>a.t-b.t).at(-1);
 const first=plan?.phases?.find(x=>x.type==="round");
 const n=plan?.rounds||plan?.phases?.filter(x=>x.type==="round").length||0;
 return String(line?.[lang==="de"?"text_de":"text_en"]||"").replace(/\{n\}/g,String(n)).replace(/\{scent\}/g,scentLabel(first?.scentId,lang,scents));
}

const visibleWave=s=>s?.stance&&["spread","show","direct"].includes(s.action)&&(s.active||s.fanWave);
const sameWave=(a,b)=>visibleWave(a)&&visibleWave(b)&&a.held===b.held&&a.techniqueId===b.techniqueId&&a.variant===b.variant;
export function buildCueSheet(record){
 const events=[],music=[],segments=record?.segments||[];let finale=false;
 const emit=(event,s,t)=>events.push({event,t,segmentId:s.id,round:s.round??null,phase:s.phase??null});
 const lastPour=new Map();
 for(const s of segments)if(s.round!=null&&isPourStage(s.action))lastPour.set(s.round,s.end);
 for(let i=0;i<segments.length;i++){
  const s=segments[i],prev=segments[i-1],next=segments[i+1],type=s.phaseType;
  if(!finale&&(type==="abFinal"||type==="closing")){emit("finale",s,s.start);finale=true;}
  if(s.pourMl>0&&s.stance)emit("pour",s,s.start);
  if(s.action==="ice-smash"&&s.stance)emit("ice_smash",s,s.start);
  if(s.action==="ladle-pick"&&s.stance)emit("ladle",s,s.start+s.duration*.5);
  if(s.action==="towel-unfold"&&s.stance)emit("towel_unfold",s,s.start);
  if(visibleWave(s)&&(!sameWave(prev,s)||prev.end!==s.start))emit("wave_start",s,s.start);
  if(s.action==="clap")emit("clap",s,s.start);
  if(s.round!=null&&next?.round!==s.round)emit("round_end",s,s.end);
  let slot=null;
  if(type==="intro"||type==="opening")slot="welcome";
  else if(type==="abFinal"||type==="closing")slot="finale";
  else if(s.round!=null){slot=s.start<(lastPour.get(s.round)??-1)?"pour":"waving";}
  if(slot){
   const last=music.at(-1),key=s.round==null?slot:slot+"-"+s.round;
   if(last?.key===key&&Math.abs(last.end-s.start)<1e-7)last.end=s.end;
   else music.push({key,slot,start:s.start,end:s.end});
  }
 }
 events.sort((a,b)=>a.t-b.t);return{events,music};
}
export function musicAt(sheet,t){return sheet?.music?.find(s=>s.start<=t&&t<s.end)||null;}
// Advance only on actual continuous playback. Pauses and scrubs rebase without
// emitting past events. Same-time redraws and repeated snapshots never duplicate.
export class CueClock{
 constructor(sheet,emit){this.events=sheet?.events||[];this.emit=emit;this.last=-1e-8;}
 seek(t){this.last=Number.isFinite(t)?t:0;}
 advance(t,playing){
  if(!Number.isFinite(t))return;
  if(!playing||t<this.last-1e-8){this.seek(t);return;}
  if(t>this.last){for(const cue of this.events)if(cue.t>this.last&&cue.t<=t)this.emit?.(cue);this.last=t;}
 }
}
