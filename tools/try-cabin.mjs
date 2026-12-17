// Try a cabin: how many guests get a direct wave, where does the master stand (dev tool).
import { createRequire } from "node:module";
import { compile } from "../choreography.mjs";
const req=createRequire(import.meta.url),C=req("../cabin.js"),F=req("../towelflow.js"),cat=F.catalog(req("../assets/data/towelflow-v1.json"));
const plan={rounds:3,total:10,phases:[{type:"intro",dur:0.5},...Array.from({length:3},()=>({type:"round",dur:3,steps:[{kind:"pour",ml:125},{kind:"tech",chosen:"propeller"},{kind:"tech",chosen:"delphin"},{kind:"tech",chosen:"slap"}]})),{type:"airing",dur:.5}]};
export function report(cab,opts={}){const c=compile(C,cab,plan,cat,{allowSide:true,allowClipped:false,...opts});
 const iss={};for(const i of c.issues)iss[i.code]=(iss[i.code]||0)+1;
 return {seats:C.seats(C.normalize(cab)).length,rounds:c.rounds.map(r=>`${r.served.length}/${r.occupied} att ${r.attempted.length}`),active:c.segments.filter(s=>s.active).length,issues:iss};}
if(process.argv[2]){console.log(JSON.stringify(report(C.preset(process.argv[2])),null,0));}
