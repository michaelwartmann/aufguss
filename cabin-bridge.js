/* Integration seam for compose(), library, and Physics 2. Never changes stored settings implicitly. */
(function(root,factory){const api=typeof module==="object"&&module.exports?factory(require("./cabin.js")):factory(root.AufgussCabin);if(typeof module==="object"&&module.exports)module.exports=api;else root.AufgussCabinBridge=api;})(typeof window!=="undefined"?window:globalThis,function(C){
"use strict";
function context(plan,rules={}){
 const s=C.stats(plan),clearance=s.clear===null?null:s.clear<.2?"tight":s.clear>.4?"roomy":"normal",reach=s.reach===null?null:s.reach<2?"near":s.reach>4?"far":"mid";
 const factor=clearance&&rules.clearanceFactor&&rules.clearanceFactor[clearance]||1;
 // Exact existing planner heuristic, not a physical limit nor a recommended dose.
 const waterEstimateMl=Number.isFinite(rules.waterPerM3)?rules.waterPerM3*(Math.round(s.volume*10)/10)*factor:null;
 return {stats:s,clearance,reach,waterEstimateMl,master:s.master,source:"existing-planner-heuristic"};
}
function techniqueFit(plan,catalog,id,variant){
 const p=catalog?.get(id,variant);return p?{...C.fit(plan,p.envelope),provenance:p.provenance}: {status:"unknown",reasons:["no-motion-envelope"]};
}
function reviewPlan(cabin,plan,catalog){
 const results=[];for(const [pi,phase] of (plan?.phases||[]).entries())for(const [si,step] of (phase.steps||[]).entries())if(step.kind==="tech")results.push({phase:pi,step:si,id:step.chosen,fit:techniqueFit(cabin,catalog,step.chosen),candidates:(step.candidates||[]).map(id=>({id,fit:techniqueFit(cabin,catalog,id)}))});
 return results;
}
/* Phase-consistent scenario schedule, not the existing show's animation substitutions.
   If a move has no profile emit explicit unsupported event; no family guessed for it.
   Exact phase lengths, pour ml from structured step; short Abschlag is undefined in plan data.
   Airing only opens door if caller explicitly maps settings and room has a door. */
function schedule(plan,{airingAvailable=false}={}){
 let at=0,events=[],issues=[];
 for(const p of plan?.phases||[]){const dt=Math.max(0,Number(p.dur)*60);if(!Number.isFinite(dt))throw Error("phase duration invalid");
  const steps=p.steps||[],pour=steps.filter(s=>s.kind==="pour"),techs=steps.filter(s=>s.kind==="tech"),ab=steps.some(s=>s.kind==="abShort");
  if(p.type==="airing"){events.push({time:at,kind:"stop"});if(airingAvailable)events.push({time:at,kind:"door",seconds:Math.min(dt,60)});}
  let cursor=at,allocated=0,abTime=ab?Math.min(15,dt*.2):0,pourTime=pour.length?Math.min(20,dt*.35):0;
  if(pour.length){for(const x of pour)if(Number.isFinite(x.ml)&&x.ml>0)events.push({time:cursor,kind:"pour",ml:x.ml});else issues.push("pour lacks structured ml");cursor+=pourTime;}
  const waveTime=Math.max(0,dt-pourTime-abTime),per=techs.length?waveTime/techs.length:0;
  for(const s of techs){events.push({time:cursor,kind:"technique",id:s.chosen,duration:per});cursor+=per;}
  if(ab){events.push({time:at+dt-abTime,kind:"unsupported",why:"short-abschlag-unidentified",duration:abTime});issues.push("No specific short Abschlag technique in structured plan.");}
  events.push({time:at+dt,kind:"stop"});at+=dt;
 }
 if(Number.isFinite(plan?.total)&&Math.abs(at-plan.total*60)>.1)issues.push("Phase sum differs from plan.total.");
 // stable same-time order: prior stop before next phase's pour/start.
 return {events,seconds:at,issues};
}
// Caller advances to target in bounded chunks (e.g. 0.1–0.5 s per frame).
// Missing tracks stop motion and log, not silently mapped to a similar move.
function runner(room,scenario,catalog,{tempo=1,gain=room.opt.forceGain,variants={}}={}){
 let cursor=0;const issues=[...scenario.issues],events=scenario.events;
 function apply(e){
  if(e.kind==="stop"||e.kind==="unsupported"){room.stopMotion();return;}
  if(e.kind==="pour"){room.pour(e.ml);return;}
  if(e.kind==="door"){if(room.door.length)room.openDoor(e.seconds);else issues.push("Door event omitted: no modeled door.");return;}
  if(e.kind==="technique"){const p=catalog?.get(e.id,variants[e.id]);if(!p||!room.stance){room.stopMotion();issues.push("No replay or stance: "+e.id);}else room.setMotion(p,{tempo,gain});}
 }
 return {issues,advanceTo(t){if(!Number.isFinite(t)||t<room.t-1e-8||t>scenario.seconds+1e-8)throw Error("Invalid scenario time");while(cursor<events.length&&events[cursor].time<=t+1e-8){const e=events[cursor++];if(e.time>room.t+1e-8)room.advance(e.time-room.t);apply(e);}if(t>room.t+1e-8)room.advance(t-room.t);return room.report();}};
}
return {context,techniqueFit,reviewPlan,schedule,runner};
});
