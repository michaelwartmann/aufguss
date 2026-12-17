/* node tools/check-r2.cjs [report.json] — deterministic model checks, NOT validation. */
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),{performance}=require("node:perf_hooks");
const C=require("../cabin.js"),F=require("../towelflow.js"),P=require("../physics2.js"),B=require("../cabin-bridge.js"),data=require("../assets/data/towelflow-v1.json"),cat=F.catalog(data);
let tests=0;const ok=(v,m)=>{assert.ok(v,m);tests++;},near=(a,b,t,m)=>ok(Math.abs(a-b)<=t,m||a+" != "+b);
ok(data.profiles.length===26,"profile coverage");ok(new Set(data.profiles.filter(p=>p.id!=="family-flight").map(p=>p.id)).size===24,"24 actual technique IDs");
ok(!cat.get("missing"),"no hidden substitutes");ok(cat.get("family-flight","generic").provenance==="hypothetical-family-only");
let fore=cat.get("propeller","fore"),back=cat.get("propeller","back"),a=F.sample(fore,.35,{yaw:0}),b=F.sample(fore,.35,{yaw:90}),c=F.sample(fore,.35/1.2,{tempo:1.2});
near(a.netForce[0],-b.netForce[1],1e-8);near(a.netForce[1],b.netForce[0],1e-8);near(a.q*1.2,c.q,1e-8);near(a.netForce[0]*1.44,c.netForce[0],1e-8);ok(Math.abs(fore.summary.meanQ-back.summary.meanQ)>.01);
const presets={};for(const id of ["finnish","event","panorama"]){let p=C.preset(id),s=C.stats(p);ok(!C.validate(p).errors.length,id);ok(s.volume>0&&s.seats>0&&s.master);presets[id]={volume:s.volume,seats:s.seats,stance:s.master,fit:C.fit(p,fore.envelope)};}
near(presets.finnish.volume,26.112,1e-8);near(presets.event.volume,84,1e-8);
let legacy={v:2,pts:[[0,0,0],[3,0,0],[3,3,1],[0,3,0]],oven:[.5,.5],h:2.4,rows:3,kw:9,topH:1.2};let lp=C.normalize(legacy);ok(lp.r2.openings.length===0);near(C.stats(lp).volume,21.6,1e-8);
let stale=C.preset("finnish");stale.h=2.2;ok(C.normalize(stale).r2.stale);ok(C.normalize(stale).r2.openings.length===0);
let bad=C.normalize(legacy);bad.pts=[[0,0,0],[3,3,0],[3,0,1],[0,3,0]];ok(C.validate(bad).errors.length>0);
let concave=C.normalize({...legacy,pts:[[0,0,0],[4,0,0],[4,2,0],[2,2,0],[2,4,1],[0,4,0]]});near(C.stats(concave).area,12,1e-8);let rc=new P.Room(concave);ok(rc.g.N<rc.g.nx*rc.g.ny*rc.g.nz);
near(P.satPressure(100),101418,130);near(P.satPressure(0),611.2,2);near(P.dewPoint(90,P.satPressure(50)/(461.5*363.15)),50,.02);
ok(P.skin(80,.01,.3).lat===0);ok(P.skin(80,.08,.3).lat>0);
let p=C.preset("finnish");let closed=JSON.parse(JSON.stringify(p));closed.r2.ach=0;closed=C.seal(closed);
let quiescent=new P.Room(closed,{airTemp:65,floorTemp:65,heaterFraction:0,thermalTau:1e9,vaporTau:1e9,buoyancy:0});let mass=quiescent.mass();quiescent.advance(10);near(quiescent.mass(),mass,1e-8);ok(Math.max(...quiescent.speed)<1e-10);near(Math.max(...quiescent.T),65,1e-8);
let conservation=new P.Room(closed,{heaterFraction:0,thermalTau:1e9,vaporTau:1e9});conservation.pour(125,.65,4);conservation.advance(10);let q=conservation.report();near(q.budget.evaporated,.08125,1e-9);near(q.budget.notVaporized,.04375,1e-9);near(q.budget.pourError,0,1e-10);near(q.budget.massError,0,1e-10);near(q.budget.tagMass,q.budget.evaporated-q.budget.condensed,1e-8);ok(q.diagnostics.projectionResidual<1e-9);
let vented=new P.Room(p);vented.pour(125);vented.openDoor(10);vented.advance(10);ok(vented.tagMass()<conservation.tagMass());near(vented.report().budget.massError,0,1e-9);
const results=[];
function trial(id,profile,opts={},yaw=null,dt=30){let room=new P.Room(C.preset(id),opts);room.pour(125);if(profile)room.setMotion(profile,{stance:yaw===null?room.stance:{...room.stance,yaw}});let t=performance.now();room.advance(dt);let elapsed=performance.now()-t,r=room.report(),top=r.benches.at(-1),v=r.guests.filter(g=>g.current);
 near(r.budget.massError,0,1e-8);near(r.budget.pourError,0,1e-8);ok(r.diagnostics.projectionResidual<1e-8);ok(r.guests.every(g=>!g.current||Number.isFinite(g.current.flux.total)));ok(r.spread===null||r.spread>=0&&r.spread<=1.000001);ok(r.budget.tagMass>=0&&r.budget.tagMass<=r.budget.evaporated+1e-8);
 const record={cabin:id,motion:profile?profile.id+"|"+profile.variant:"none",opts,yaw,seconds:dt,cells:r.grid.cells,grid:[r.grid.dx,r.grid.dy,r.grid.dz],topArrival:top?.vaporTime??null,topPeak:top?.peak??null,topMeanDuration:top?top.above/top.count:null,spread:r.spread,tagG:r.budget.tagMass*1000,maxVaporPartial:r.diagnostics.maxVaporPartial,maxTreeCorrection:r.diagnostics.maxTreeCorrection,projectionResidual:r.diagnostics.projectionResidual,limiterHits:r.diagnostics.limiterHits,droppedForceFraction:r.source?.droppedForceFraction??0,msPerSimSecond:elapsed/dt,seatFlux:v.map(g=>g.current.flux.total)};
 results.push(record);return record;}
let control=trial("finnish",null),helicopter=trial("finnish",fore),sail=trial("finnish",cat.get("shovel")),backTrial=trial("finnish",back);
let rotated=trial("finnish",fore,{},(presets.finnish.stance.yaw+90)%360);
ok(control.seatFlux.some((v,i)=>Math.abs(v-helicopter.seatFlux[i])>1e-4),"movement changes modeled field");
ok(rotated.seatFlux.some((v,i)=>Math.abs(v-helicopter.seatFlux[i])>1e-4),"yaw changes field");
let repeat=trial("finnish",fore);near(repeat.topPeak,helicopter.topPeak,1e-10);
trial("finnish",fore,{forceGain:.3});trial("finnish",fore,{forceGain:1.2});trial("finnish",fore,{cell:.28,maxCells:4000});trial("event",null);trial("event",fore);trial("panorama",fore);
let ctx=B.context(p,{waterPerM3:30,clearanceFactor:{normal:1,tight:.8,roomy:1.1}});ok(ctx.waterEstimateMl>0);ok(B.techniqueFit(p,cat,"missing").status==="unknown");
let phases={total:.2,phases:[{type:"round",dur:.1,steps:[{kind:"pour",ml:10},{kind:"tech",chosen:"propeller"}]},{type:"round",dur:.1,steps:[{kind:"tech",chosen:"unknown"}]}]};
let sched=B.schedule(phases);near(sched.seconds,12,1e-9);let rr=new P.Room(p),run=B.runner(rr,sched,cat);run.advanceTo(12);near(rr.t,12,1e-6);ok(run.issues.some(x=>x.includes("unknown")));near(rr.report().budget.poured,.01,1e-8);ok(!rr.motionEnabled);
const report={tests,sourceRevision:data.sourceRevision,node:process.version,presets,results,notes:"125 ml illustrative input, same assumptions, no empirical calibration; all results model-only. Timings host Node, not phone."};
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({tests,sourceRevision:data.sourceRevision,presets:Object.fromEntries(Object.entries(presets).map(([k,v])=>[k,{volume:v.volume,seats:v.seats,fit:v.fit.status}])),results:results.map(({seatFlux,...r})=>r)},null,2));
