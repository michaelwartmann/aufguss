/* One R2 solver, with event boundaries shared by animation and numerical replay. */
export function createRun(C,P,catalog,cabin,record,options={}){
 const room=new P.Room(C.normalize(cabin),options);let entered=-1,index=0;
 const segments=record.segments;
 function advanceTo(target,maxSteps=24){
  target=Math.min(record.duration,Math.max(room.t,target));let n=0;
  while(room.t<target-1e-8&&n<maxSteps){
   while(index<segments.length&&room.t>=segments[index].end-1e-8)index++;
   const s=segments[index];if(!s)break;
   if(entered!==index){
    room.stopMotion();if(s.pourMl)room.pour(s.pourMl);
    if(s.door&&room.door.length)room.openDoor(Math.min(60,s.duration));
    if(s.active&&s.stance){const p=catalog.get(s.techniqueId,s.variant);if(p)room.setMotion(p,{stance:s.stance});}
    entered=index;
   }
   // Fixed R2 time step (only split at real event boundaries); a seek resolves to the next model step.
   const dt=Math.min(room.opt.dt,s.end-room.t);
   if(dt<1e-8)break;room.step(dt);n++;
  }
  return room.t;
 }
 function layout(){const g=room.g,xyz=new Float32Array(room.N*3);for(let i=0;i<room.N;i++)xyz.set([g.xs[i],g.zs[i],g.ys[i]],3*i);return{xyz,cell:[g.dx,g.dz,g.dy],skinOptions:{skinTemp:room.opt.skinTemp,h0:room.opt.h0,hSpeed:room.opt.hSpeed}};}
 function snapshot(){let field=new Float32Array(room.N*5);for(let i=0;i<room.N;i++)field.set([room.T[i],room.tag[i],room.cvel[0][i],room.cvel[2][i],room.cvel[1][i]],i*5);return{time:room.t,field,water:Float32Array.from(room.W),report:room.report(),door:room.doorLeft>0};}
 return{room,advanceTo,layout,snapshot};
}
