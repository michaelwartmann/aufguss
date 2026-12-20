/* Offline classic worker; R2 modules remain authoritative. */
importScripts("cabin.js","towelflow.js","physics2.js");
let run=null,runId=0;
const sim=import("./rehearsal-sim.mjs");
self.onmessage=async({data:d})=>{
 try{
  if(d.type==="init"){
   runId=d.id;const id=d.id;run=null;
   const [{createRun},catalog]=await Promise.all([sim,AufgussTowelFlow.load()]);if(id!==runId)return;
   run=createRun(AufgussCabin,AufgussPhysics2,catalog,d.cabin,d.record,d.options);
   const layout=run.layout(),s=run.snapshot();postMessage({type:"ready",id,...s,layout},[s.field.buffer,s.water.buffer,layout.xyz.buffer]);
  }else if(d.id===runId&&run&&d.type==="advance"){
   run.advanceTo(d.target,36);const s=run.snapshot();postMessage({type:"state",id:runId,...s},[s.field.buffer,s.water.buffer]);
  }
 }catch(e){postMessage({type:"error",id:d.id,message:e.message});}
};
