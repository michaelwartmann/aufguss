/* node tools/check-music.mjs — round songs: spans, file presence, one decoded song at a time. */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { ROUND_SONGS, roundMusic, musicAt } from "../show-cues.mjs";
import { ShowAudio } from "../show-audio.mjs";
for(const p of Object.values(ROUND_SONGS))assert(existsSync(new URL("../"+p,import.meta.url)),p+" missing");
const sheet={events:[],music:[{slot:"welcome",start:0,end:25},{slot:"pour",start:25,end:47},{slot:"waving",start:47,end:177},{slot:"pour",start:177,end:196},{slot:"waving",start:196,end:328},{slot:"pour",start:328,end:348},{slot:"waving",start:348,end:480},{slot:"finale",start:480,end:600},{slot:"pour",start:600,end:610}]};
const r=roundMusic(sheet,620);
assert.deepEqual(r.music.map(m=>[m.slot,m.start,m.end]),[["song-1",25,177],["song-2",177,328],["song-3",328,600],["song-1",600,620]]);
assert.equal(musicAt(r,10),null);
assert.equal(musicAt(r,500).slot,"song-3");
assert.equal(roundMusic({music:[{slot:"welcome",start:0,end:5}]},5).music[0].slot,"welcome");
// memory: fake WebAudio, play song-1 then song-2 — only song-2 stays decoded
let started=[];const ctx={state:"running",currentTime:0,destination:{},resume:async()=>{},decodeAudioData:async b=>({duration:100,b}),createGain:()=>({gain:{value:1},connect(){},disconnect(){}}),createBufferSource:()=>({connect(){},disconnect(){},start(w,o){started.push(o);},stop(){}})};
const a=new ShowAudio({makeContext:()=>ctx,request:async u=>({ok:true,headers:{get:()=>"audio/mpeg"},arrayBuffer:async()=>new ArrayBuffer(8)})});
await a.enable();a.setSheet(r);a.sync(30,true,1);await new Promise(s=>setTimeout(s,10));a.sync(180,true,1);await new Promise(s=>setTimeout(s,10));
assert.deepEqual([...a.buffers.keys()].map(u=>u.split("/").pop()),["song-2.mp3"]);assert.equal(started.length,2);assert(Math.abs(started[0]-5)<1e-9&&Math.abs(started[1]-3)<1e-9);
console.log("PASS music: 3 round songs present, spans per round incl. wrap-around, one decoded song at a time");
