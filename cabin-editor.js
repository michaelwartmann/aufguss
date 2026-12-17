/* R2 mobile cabin editor. Uses existing AufgussPlan storage if supplied; draft only until Save. */
(function(root,factory){const api=factory(root.AufgussCabin,root.AufgussCabinBridge);root.AufgussCabinEditor=api;})(window,function(C,B){
"use strict";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clone=x=>JSON.parse(JSON.stringify(x));
function mapSVG(p,lang,mode="none",selected=null){
 const tr=(en,de)=>lang==="de"?de:en,bb=C.bounds(p.pts),W=Math.max(.5,bb.maxX-bb.minX),H=Math.max(.5,bb.maxY-bb.minY),s=Math.min(300/W,244/H),ox=180-(bb.minX+bb.maxX)*s/2,oy=148-(bb.minY+bb.maxY)*s/2;
 const xy=(x,y)=>[ox+x*s,oy+y*s],pt=a=>xy(a[0],a[1]).join(","),poly=a=>a.map(pt).join(" ");
 const out=['<svg viewBox="0 0 360 296" role="img" aria-label="'+esc(tr("Floor plan; coordinate edits below","Grundriss; Koordinaten unten bearbeitbar"))+'" data-ox="'+ox+'" data-oy="'+oy+'" data-scale="'+s+'">','<defs><pattern id="r2grid" width="'+(s*.5)+'" height="'+(s*.5)+'" patternUnits="userSpaceOnUse"><path d="M0 0H'+s*.5+'V'+s*.5+'" fill="none" stroke="#B7A58D" stroke-opacity=".35" stroke-width="1"/></pattern></defs>','<rect width="360" height="296" fill="#EEE5D7"/><rect width="360" height="296" fill="url(#r2grid)"/>','<polygon points="'+poly(p.pts)+'" fill="#F9F4E8" stroke="#745B45" stroke-width="3"/>'];
 if(!C.validate(p).errors.length){
  for(const b of C.benches(p)){let a=[C.at(b,0,b.d0),C.at(b,b.L,b.d0),C.at(b,b.L,b.d1),C.at(b,0,b.d1)];out.push('<polygon points="'+poly(a)+'" fill="'+(["#E9D1AA","#D9AC79","#BB814D","#99603B"][b.row-1]||"#BB814D")+'" stroke="#BA9A73" stroke-width=".8" opacity=".86"/>');}
  const ov=p.r2.oven,[x,y]=xy(p.oven[0]-ov.width/2,p.oven[1]-ov.depth/2);out.push('<rect x="'+x+'" y="'+y+'" width="'+ov.width*s+'" height="'+ov.depth*s+'" rx="5" fill="#35443D" stroke="#172C26"/><text x="'+(x+ov.width*s/2)+'" y="'+(y+ov.depth*s/2+4)+'" text-anchor="middle" fill="#FFF8E8" font-size="10" font-weight="700">'+tr("Stove","Ofen")+'</text>');
  
  for(const a of p.r2.openings){const w=C.wall(p.pts,a.wall),d=a.t*w.L,aa=xy(...C.at(w,d-a.width/2,0)),bb=xy(...C.at(w,d+a.width/2,0)),col={door:"#45634F",window:"#4A8A9B",inlet:"#366D72",outlet:"#9B4227"}[a.kind];
   out.push('<path d="M'+aa.join(" ")+' L'+bb.join(" ")+'" fill="none" stroke="#EEE5D7" stroke-width="7"/><path d="M'+aa.join(" ")+' L'+bb.join(" ")+'" fill="none" stroke="'+col+'" stroke-width="5" stroke-dasharray="'+(a.kind==="inlet"||a.kind==="outlet"?"3 2":"none")+'"/>');}
  for(const seat of C.seats(p)){let [x,y]=xy(seat.x,seat.y);out.push('<circle cx="'+x+'" cy="'+y+'" r="4.3" fill="#356D72" stroke="#FFF8E8" stroke-width="1.1"/>');}
  const m=p.r2.master||C.suggestStance(p);if(m){const [x,y]=xy(m.x,m.y),a=(m.yaw||0)*Math.PI/180,dx=Math.sin(a)*16,dy=Math.cos(a)*16;out.push('<circle cx="'+x+'" cy="'+y+'" r="10" fill="#29483D" stroke="#fff" stroke-width="2"/><path d="M'+x+' '+y+' L'+(x+dx)+' '+(y+dy)+'" stroke="#29483D" stroke-width="3" stroke-linecap="round"/><circle cx="'+(x+dx)+'" cy="'+(y+dy)+'" r="3" fill="#29483D"/>');}
 }
 for(let i=0;i<p.pts.length;i++){const a=p.pts[i],b=p.pts[(i+1)%p.pts.length],q=xy(a[0],a[1]),m=xy((a[0]+b[0])/2,(a[1]+b[1])/2);out.push('<circle cx="'+q[0]+'" cy="'+q[1]+'" r="5" fill="'+(selected===i?"#9B4227":"#745B45")+'" stroke="#FFF" stroke-width="1.5"/><rect x="'+(m[0]-12)+'" y="'+(m[1]-9)+'" width="24" height="18" rx="5" fill="#FFF8E8" stroke="#A88C70"/><text x="'+m[0]+'" y="'+(m[1]+4)+'" text-anchor="middle" fill="#232C26" font-size="11" font-weight="700">W'+(i+1)+'</text>');}
 out.push('<path d="M18 275H'+(18+s)+'" stroke="#232C26" stroke-width="2"/><text x="18" y="289" font-size="10" fill="#232C26">1 m</text></svg>');return out.join("");
}
function mount(host,opts={}){
 const lang=opts.lang==="de"?"de":"en",tr=(en,de)=>lang==="de"?de:en,PL=opts.store||window.AufgussPlan,fmt=(n,d=1)=>Number.isFinite(n)?n.toLocaleString(lang,{maximumFractionDigits:d,minimumFractionDigits:d}):"—";
 let id=opts.id===null?null:(opts.id||PL?.currentId?.()||null),entry=id?PL?.cabins?.().find(c=>c.id===id):null,name=entry?.name||tr("New sauna","Neue Sauna"),p=C.normalize(opts.plan||entry?.plan||C.preset("finnish")),dirty=false,mode="none",tierWall="all",message="",error="",expanded=new Set(),selected=null,stale=!!p.r2.stale;
 let flowCatalog=null,dead=false;
 const presetNames={aufguss:tr("Aufguss sauna · 3 tiers","Aufguss-Sauna · 3 Reihen"),finnish:tr("Finnish · 2 tiers","Finnisch · 2 Reihen"),event:tr("Event · 3 tiers","Event · 3 Reihen"),panorama:tr("Panorama","Panorama")};
 host.classList.add("r2");
 function seal(){p.r2.legacyKey=C.key(p);p=C.seal(p);}
 function changed(){dirty=true;error="";message="";seal();render();}
 function tierSync(){p.rows=p.r2.tiers.length;p.topH=p.r2.tiers.at(-1)?.height||1.2;}
 const label=(title,id,v,min,max,step=.05)=>'<label>'+esc(title)+'<input type="number" step="'+step+'" min="'+min+'" max="'+max+'" id="'+id+'" data-edit="'+id+'" value="'+esc(Number.isFinite(v)?+v.toFixed(3):"")+'"></label>';
 const select=(title,id,values,value)=>'<label>'+esc(title)+'<select id="'+id+'" data-edit="'+id+'">'+values.map(([k,n])=>'<option value="'+esc(k)+'" '+(String(k)===String(value)?"selected":"")+'>'+esc(n)+'</option>').join("")+'</select></label>';
 const detail=(id,title,body,open=false)=>'<details data-panel="'+id+'" '+(expanded.has(id)||open&&expanded.size===0?"open":"")+'><summary>'+esc(title)+'</summary>'+body+'</details>';
 const codeNames={
 "polygon":tr("Invalid polygon","Ungültiger Grundriss"),"room-dimensions":tr("Room dimensions outside model range","Raumgröße außerhalb Modellbereich"),"short-wall":tr("Wall shorter than 15 cm","Wand kürzer als 15 cm"),"self-intersection":tr("Walls intersect","Wände schneiden sich"),"ceiling":tr("Ceiling outside model range","Deckenhöhe außerhalb Modellbereich"),"oven-outside":tr("Stove is outside","Ofen außerhalb"),"oven-dimensions":tr("Invalid stove dimensions","Ofenmaße ungültig"),"stove-power":tr("Invalid nameplate power","Ofenleistung ungültig"),"oven-near-wall":tr("Stove envelope near a wall — check on site","Ofen nahe Wand — vor Ort prüfen"),"tiers":tr("Tier heights/depths invalid or not ascending","Bankmaße ungültig oder nicht aufsteigend"),"opening":tr("Opening dimensions invalid","Öffnungsmaße ungültig"),"openings":tr("Too many openings","Zu viele Öffnungen"),"opening-edge":tr("Opening extends beyond its wall","Öffnung ragt über Wand hinaus"),"door-at-bench":tr("Door shares a bench wall","Tür an Bankwand – prüfen"),"ach":tr("Invalid air exchange","Luftwechsel ungültig"),"master-outside":tr("Master is outside","Wedelposition außerhalb"),"legacy-geometry-changed":tr("Legacy edits invalidated detail metadata; check before saving","Alte Bearbeitung: Zusatzdaten neu prüfen")
 };
 function render(){
  if(dead)return;
  const foc=document.activeElement?.id,scroll=host.querySelector(".r2-scroll")?.scrollTop||0;
  let v=C.validate(p),s=null;if(!v.errors.length){try{s=C.stats(p)}catch(e){v.errors.push(e.message);}}
  const nums=s?'<div class="r2-metrics"><div class="r2-metric"><span class="r2-value">'+fmt(s.area)+' m²</span><small>'+tr("Floor area","Grundfläche")+'</small></div><div class="r2-metric"><span class="r2-value">'+fmt(s.volume)+' m³</span><small>'+tr("Cabin volume","Kabinenvolumen")+'</small></div><div class="r2-metric"><span class="r2-value">'+s.seats+'</span><small>'+tr("Approx. seats","Plätze (geschätzt)")+'</small></div><div class="r2-metric"><span class="r2-value">'+fmt(s.clear===null?NaN:s.clear*100,0)+' cm</span><small>'+tr("Top bench head clearance","Kopf–Decke oben")+'</small></div></div>':"";
  const lists=PL?.cabins?.()||[],tierSet=tierWall==="all"?p.r2.tiers:(p.r2.wallTiers[tierWall]||p.r2.tiers),tierOpts=[["all",tr("All bench walls","Alle Bankwände")],...p.pts.map((a,i)=>[""+i,"W"+(i+1)]).filter((_,i)=>p.pts[i][2])];
  if(!tierOpts.some(x=>x[0]===tierWall))tierWall="all";
  const walls=p.pts.map((x,i)=>'<div class="r2-seat"><div class="r2-seathead"><b>W'+(i+1)+' · '+fmt(Math.hypot(x[0]-p.pts[(i+1)%p.pts.length][0],x[1]-p.pts[(i+1)%p.pts.length][1]))+' m</b><label style="display:flex;align-items:center;gap:6px"><input type="checkbox" data-bench="'+i+'" '+(x[2]?"checked":"")+'>'+tr("Bench","Bank")+'</label></div><div class="r2-grid">'+label("X (m)","vx-"+i,x[0],-20,20)+label("Y (m)","vy-"+i,x[1],-20,20)+'</div><div class="r2-grid"><button data-split="'+i+'" type="button">'+tr("Split wall","Wand teilen")+'</button><button data-remove="'+i+'" type="button" '+(p.pts.length<=3?"disabled":"")+'>'+tr("Remove corner","Ecke löschen")+'</button></div></div>').join("");
  const tiers=tierSet.map((t,i)=>'<div class="r2-seat"><h3>'+tr("Tier","Reihe")+' '+(i+1)+'</h3><div class="r2-grid">'+label(tr("Seat height (m)","Sitzhöhe (m)"),"th-"+i,t.height,.15,p.h,.05)+label(tr("Depth (m)","Tiefe (m)"),"td-"+i,t.depth,.25,1.2,.05)+'</div></div>').join("");
  const opens=p.r2.openings.map((o,i)=>'<div class="r2-seat"><div class="r2-seathead"><b>'+tr("Opening","Öffnung")+' '+(i+1)+'</b><button type="button" data-del-opening="'+i+'">'+tr("Remove","Entfernen")+'</button></div><div class="r2-grid">'+select(tr("Type","Typ"),"ok-"+i,[["door",tr("Door","Tür")],["window",tr("Window","Fenster")],["inlet",tr("Supply","Zuluft")],["outlet",tr("Exhaust","Abluft")]],o.kind)+select(tr("Wall","Wand"),"ow-"+i,p.pts.map((_,j)=>[j,"W"+(j+1)]),o.wall)+label(tr("Centre along wall (%)","Mitte an Wand (%)"),"ot-"+i,o.t*100,0,100,1)+label(tr("Width (m)","Breite (m)"),"ob-"+i,o.width,.1,10)+label(tr("Lower edge (m)","Unterkante (m)"),"oz-"+i,o.z,0,p.h)+label(tr("Height (m)","Höhe (m)"),"oh-"+i,o.height,.08,p.h)+'</div></div>').join("");
  const m=p.r2.master||s?.master,ctx=opts.rules&&s?B.context(p,opts.rules):null;
  const envelopeRows=s&&flowCatalog?[["propeller","fore",tr("Helicopter forehand","Helicopter Vorhand")],["propeller","back",tr("Helicopter backhand","Helicopter Rückhand")],["family-flight","generic",tr("Flight example · hypothetical","Flugbeispiel · hypothetisch")]].map(([id,v,n])=>{const fit=B.techniqueFit(p,flowCatalog,id,v);return '<div class="r2-seathead"><span>'+esc(n)+'</span><span class="r2-chip">'+(fit.status==="model-fits"?tr("Envelope fits model","Hülle passt im Modell"):fit.status==="review"?tr("Review","Prüfen"):tr("Unknown","Unbekannt"))+'</span></div>';}).join(""):"";

  const showMap=p.pts.length>=3&&p.pts.every(x=>x.slice(0,2).every(Number.isFinite));
  host.innerHTML='<h1>'+tr("Your sauna","Deine Sauna")+'</h1><p class="r2-sub">'+tr("One room for design, rehearsal and air experiments.","Eine Kabine für Planung, Probe und Luftversuch.")+'</p>'+
   '<div class="r2-section">'+(lists.length?select(tr("Saved cabin","Gespeicherte Kabine"),"room",[["",tr("New draft","Neuer Entwurf")],...lists.map(x=>[x.id,x.name])],id||""):"")+'<label>'+tr("Name","Name")+'<input id="room-name" data-edit="room-name" value="'+esc(name)+'" maxlength="80"></label><h2>'+tr("Start from a preset","Mit Vorlage starten")+'</h2><p class="r2-sub">'+tr("Presets open a new draft; your saved room is untouched.","Vorlagen öffnen einen neuen Entwurf; gespeicherte Kabinen bleiben erhalten.")+'</p><div class="r2-btns">'+Object.entries(presetNames).map(([k,n])=>'<button class="r2-preset" data-preset="'+k+'" type="button">'+n+'<small>'+({aufguss:"6,5 × 6,5 m",finnish:"3,2 × 3,4 m",event:"6 × 5 m",panorama:"5 × 4,2 m"}[k])+'</small></button>').join("")+'</div></div>'+
   '<div class="r2-columns"><div><div class="r2-section"><div class="r2-seathead"><h2>'+tr("Floor plan","Grundriss")+'</h2><span class="r2-chip">'+(dirty?tr("Draft","Entwurf"):tr("Room","Kabine"))+'</span></div>'+
   '<div class="r2-map">'+(showMap?mapSVG(p,lang,mode,selected):"")+'</div><div class="r2-legend"><span><i class="r2-key" style="background:#BB814D"></i>'+tr("Benches","Bänke")+'</span><span><i class="r2-key" style="background:#356D72"></i>'+tr("Seats","Plätze")+'</span><span><i class="r2-key" style="background:#29483D"></i>'+tr("Master / stove","Wedler / Ofen")+'</span><span><i class="r2-key" style="background:#4A8A9B"></i>'+tr("Window","Fenster")+'</span></div>'+
   '<div class="r2-grid">'+label(tr("Ceiling (m)","Decke (m)"),"height",p.h,1.8,5)+select(tr("Tap plan to place","Im Plan setzen"),"mode",[["none",tr("No placement","Keine Platzierung")],["oven",tr("Stove","Ofen")],["master",tr("Master","Wedler")]],mode)+'</div>'+
   nums+(stale?'<p class="r2-banner">'+esc(codeNames["legacy-geometry-changed"])+'</p>':"")+
   (v.errors.length?'<p class="r2-banner" role="alert">'+v.errors.map(x=>esc(codeNames[x]||x)).join(" · ")+'</p>':"")+(v.warnings.length?'<p class="r2-note">'+v.warnings.map(x=>esc(codeNames[x]||x)).join(" · ")+'</p>':"")+
   detail("shape",tr("Walls and exact coordinates","Wände & genaue Koordinaten"),'<p class="r2-sub">'+tr("Numbered walls run from this corner to the next. Delete openings and per-wall overrides before changing topology.","Nummerierte Wände laufen von dieser Ecke zur nächsten. Vor Änderung der Wandanzahl Öffnungen und Wand-Sondermaße entfernen.")+'</p><div class="r2-list">'+walls+'</div>')+
   detail("tiers",tr("Bench tiers","Bankreihen"),select(tr("Apply to","Gilt für"),"tier-wall",tierOpts,tierWall)+'<p class="r2-sub">'+tr("Heights from floor; depths run from the top wall toward the room.","Höhen ab Boden; Tiefen von der obersten Bank in den Raum.")+'</p><div class="r2-list">'+tiers+'</div><div class="r2-row"><button data-tier-add type="button" '+(tierSet.length>=4?"disabled":"")+'>'+tr("Add tier","Reihe ergänzen")+'</button><button data-tier-remove type="button" '+(tierSet.length<=1?"disabled":"")+'>'+tr("Remove top tier","Oberste Reihe entfernen")+'</button>'+(tierWall!=="all"?'<button data-tier-reset type="button">'+tr("Use common tiers","Gemeinsame Reihen")+'</button>':"")+'</div>')+'</div></div>'+
   '<div><div class="r2-section"><h2>'+tr("Stove and air exchange","Ofen & Luftwechsel")+'</h2>'+
   detail("oven",tr("Stove type and size","Ofentyp & Maße"),'<div class="r2-grid">'+select(tr("Type","Typ"),"oven-type",[["unknown",tr("Unknown","Unbekannt")],["electric",tr("Electric","Elektrisch")],["wood",tr("Wood","Holz")],["gas",tr("Gas","Gas")]],p.r2.oven.type)+label(tr("Nameplate (kW)","Nennleistung (kW)"),"kw",p.kw,0,150,1)+label("X (m)","oven-x",p.oven[0],-20,20)+label("Y (m)","oven-y",p.oven[1],-20,20)+label(tr("Width (m)","Breite (m)"),"oven-w",p.r2.oven.width,.2,3)+label(tr("Depth (m)","Tiefe (m)"),"oven-d",p.r2.oven.depth,.2,3)+label(tr("Height (m)","Höhe (m)"),"oven-h",p.r2.oven.height,.2,p.h)+'</div>')+
   detail("open",tr("Door, glazing and vents","Tür, Fenster & Lüftung"),'<div class="r2-list">'+opens+'</div><button data-add-opening type="button" class="r2-full">'+tr("Add opening","Öffnung hinzufügen")+'</button>')+
   label(tr("Assumed air changes / hour (h⁻¹)","Angenommener Luftwechsel (h⁻¹)"),"ach",p.r2.ach,0,30,.5)+'<p class="r2-sub">'+tr("Model parameter; not a ventilation design recommendation.","Modellparameter, keine Lüftungsempfehlung.")+'</p></div>'+
   '<div class="r2-section"><h2>'+tr("Master position","Wedelposition")+'</h2>'+(m?'<div class="r2-grid">'+label("X (m)","master-x",m.x,-20,20)+label("Y (m)","master-y",m.y,-20,20)+label(tr("Facing (° from +Y)","Blickrichtung (° ab +Y)"),"master-yaw",m.yaw||0,-360,360,5)+'</div>':"")+'<button data-stance type="button">'+tr("Find open standing area","Freie Standfläche suchen")+'</button>'+
   (s?'<p class="r2-note">'+tr("Estimated free radius","Geschätzter freier Radius")+' '+fmt(s.stanceRadius,2)+' m · '+tr("Farthest seat from master","Fernster Platz vom Wedler")+' '+fmt(s.masterReach)+' m. '+tr("Not a clearance approval.","Keine Freigabe.")+'</p>':"")+
   (envelopeRows?detail("envelope",tr("Movement envelope examples","Bewegungshüllen – Beispiele"),envelopeRows+'<p class="r2-sub">'+tr("Conservative model check only; not a clearance approval.","Nur konservativer Modellcheck; keine Freigabe.")+'</p>'):"")+(ctx?.waterEstimateMl!=null?'<p class="r2-sub">'+tr("Existing planner water estimate","Bisherige Planer-Wasserschätzung")+' ≈ '+fmt(ctx.waterEstimateMl/1000,2)+' l. '+tr("Heuristic, not a limit or recommendation.","Faustformel, keine Grenze oder Empfehlung.")+'</p>':"")+'</div></div></div>'+
   '<div class="r2-section"><div class="r2-btns"><button class="r2-primary" data-save type="button" '+(v.errors.length?"disabled":"")+'>'+tr("Save cabin","Kabine speichern")+'</button><button data-use type="button" '+(v.errors.length?"disabled":"")+'>'+tr("Save & use for plan","Speichern & für Aufguss")+'</button></div><p role="status" class="r2-sub">'+esc(message)+'</p>'+(error?'<p role="alert" class="r2-banner">'+esc(error)+'</p>':"")+'</div>';
  if(foc&&host.querySelector("#"+CSS.escape(foc)))host.querySelector("#"+CSS.escape(foc)).focus({preventScroll:true});const list=host.querySelector(".r2-scroll");if(list)list.scrollTop=scroll;
  opts.onDraft?.(clone(p));
 }
 function keepPanels(){expanded=new Set([...host.querySelectorAll("details[open]")].map(x=>x.dataset.panel));}
 function activeTiers(){if(tierWall==="all")return p.r2.tiers;if(!p.r2.wallTiers[tierWall])p.r2.wallTiers[tierWall]=clone(p.r2.tiers);return p.r2.wallTiers[tierWall];}
 function confirmDiscard(){return !dirty||window.confirm(tr("Discard the unsaved draft?","Ungespeicherten Entwurf verwerfen?"));}
 function save(use){
  seal();const v=C.validate(p);if(v.errors.length){error=v.errors.map(x=>codeNames[x]||x).join(" · ");render();return;}
  if(!name.trim()){error=tr("Give the room a name.","Gib der Kabine einen Namen.");render();return;}
  try{
   if(PL){if(!id){const c=PL.addCabin(name.trim());id=c.id;}else PL.renameCabin(id,name.trim());PL.save(C.toLegacy(p),id);PL.setCurrent(id);
    const persisted=PL.cabins().find(c=>c.id===id);if(!persisted||C.key(persisted.plan)!==C.key(p)||persisted.plan.r2?.legacyKey!==p.r2.legacyKey)throw Error(tr("Storage could not be verified.","Speichern konnte nicht geprüft werden."));}
   opts.onSave?.({id,name:name.trim(),plan:clone(p),use});if(use){if(!opts.onUse&&PL){let s=JSON.parse(localStorage.getItem("aufguss.settings")||"{}");s.cabin=id;localStorage.setItem("aufguss.settings",JSON.stringify(s));}}
   dirty=false;stale=false;message=use?tr("Saved and selected for the plan.","Gespeichert und für den Aufguss gewählt."):tr("Saved on this device.","Auf diesem Gerät gespeichert.");error="";render();if(use&&opts.onUse)opts.onUse(id,clone(p));
  }catch(e){error=e.message;render();}
 }
 function change(e){
  const el=e.target,k=el.dataset.edit;keepPanels();
  if(el.dataset.bench!==undefined){const i=+el.dataset.bench;p.pts[i][2]=el.checked?1:0;changed();return;}
  if(!k)return;const x=el.value,n=Number(x);if(el.type==="number"&&(x===""||!Number.isFinite(n))){error=tr("Enter a number.","Zahl eingeben.");render();return;}
  if(k==="room"){if(!confirmDiscard()){render();return;}const ent=PL.cabins().find(c=>c.id===x);id=ent?.id||null;p=C.normalize(ent?.plan||C.preset("finnish"));name=ent?.name||tr("New sauna","Neue Sauna");dirty=false;stale=!!p.r2.stale;tierWall="all";render();return;}
  if(k==="mode"){mode=x;return;}
  if(k==="tier-wall"){tierWall=x;render();return;}
  if(k==="room-name"){name=x;changed();return;}
  if(k==="height")p.h=n;else if(k==="ach")p.r2.ach=n;else if(k==="kw")p.kw=n;else if(k==="oven-type")p.r2.oven.type=x;else if(k==="oven-x")p.oven[0]=n;else if(k==="oven-y")p.oven[1]=n;else if(k==="oven-w")p.r2.oven.width=n;else if(k==="oven-d")p.r2.oven.depth=n;else if(k==="oven-h")p.r2.oven.height=n;
  else if(k.startsWith("master-")){p.r2.master=clone(p.r2.master||C.suggestStance(p)||{x:0,y:0,yaw:0});p.r2.master[k.slice(7)]=n;}
  else if(/^v[xy]-/.test(k)){const i=+k.slice(3);p.pts[i][k[1]==="x"?0:1]=n;selected=i;}
  else if(/^t[hd]-/.test(k)){const i=+k.slice(3);activeTiers()[i][k[1]==="h"?"height":"depth"]=n;tierSync();}
  else if(/^o[kwtbzh]-/.test(k)){const i=+k.slice(3),o=p.r2.openings[i],field={k:"kind",w:"wall",t:"t",b:"width",z:"z",h:"height"}[k[1]];o[field]=field==="kind"?x:field==="t"?n/100:n;}
  changed();
 }
 function click(e){
  const b=e.target.closest("button");keepPanels();
  if(!b){const svg=e.target.closest(".r2-map svg");if(svg&&mode!=="none"){const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse()),x=+( (q.x-Number(svg.dataset.ox))/Number(svg.dataset.scale)).toFixed(2),y=+((q.y-Number(svg.dataset.oy))/Number(svg.dataset.scale)).toFixed(2);
    if(!C.inside(p.pts,x,y)){error=tr("Choose a point inside.","Punkt innerhalb wählen.");render();return;}if(mode==="oven")p.oven=[x,y];else p.r2.master={x,y,yaw:p.r2.master?.yaw||0};changed();}return;}
  if(b.dataset.preset){if(!confirmDiscard())return;id=null;p=C.preset(b.dataset.preset);name=presetNames[b.dataset.preset];dirty=true;stale=false;selected=null;tierWall="all";message=tr("New preset draft.","Neuer Vorlagenentwurf.");render();return;}
  if(b.hasAttribute("data-save")||b.hasAttribute("data-use")){save(b.hasAttribute("data-use"));return;}
  if(b.hasAttribute("data-stance")){const m=C.suggestStance(p);if(!m){error=tr("No open standing area found.","Keine freie Standfläche gefunden.");render();return;}p.r2.master=m;}
  else if(b.hasAttribute("data-add-opening")){if(p.r2.openings.length>=16)return;const w=C.wall(p.pts,0);p.r2.openings.push({kind:"door",wall:0,t:.5,width:Math.min(.8,w.L*.8),z:0,height:Math.min(1.9,p.h)});}
  else if(b.dataset.delOpening!==undefined)p.r2.openings.splice(+b.dataset.delOpening,1);
  else if(b.hasAttribute("data-tier-add")){const a=activeTiers();if(a.length<4)a.push({height:+Math.min(p.h-.05,a.at(-1).height+.38).toFixed(2),depth:.55});tierSync();}
  else if(b.hasAttribute("data-tier-remove")){const a=activeTiers();if(a.length>1)a.pop();tierSync();}
  else if(b.hasAttribute("data-tier-reset"))delete p.r2.wallTiers[tierWall];
  else if(b.dataset.split!==undefined||b.dataset.remove!==undefined){
   if(p.r2.openings.length||Object.keys(p.r2.wallTiers).length){error=tr("Remove openings and wall tier overrides first to avoid changing their wall reference.","Zuerst Öffnungen und Wand-Sondermaße entfernen, damit Wandbezüge erhalten bleiben.");render();return;}
   if(b.dataset.split!==undefined&&p.pts.length<24){let i=+b.dataset.split,a=p.pts[i],q=p.pts[(i+1)%p.pts.length];p.pts.splice(i+1,0,[(a[0]+q[0])/2,(a[1]+q[1])/2,a[2]]);}else if(b.dataset.remove!==undefined&&p.pts.length>3)p.pts.splice(+b.dataset.remove,1);
  }else return;
  changed();
 }
 host.addEventListener("change",change);host.addEventListener("click",click);render();
 if(window.AufgussTowelFlow)window.AufgussTowelFlow.load().then(c=>{if(!dead){flowCatalog=c;keepPanels();render();}}).catch(()=>{});
 return {get draft(){return clone(p);},get dirty(){return dirty;},canLeave:confirmDiscard,save:()=>save(false),stop(){dead=true;host.removeEventListener("change",change);host.removeEventListener("click",click);},setPlan(plan){p=C.normalize(plan);dirty=false;render();}};
}
return {mount,mapSVG};
});
