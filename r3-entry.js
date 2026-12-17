/* Lazy shared scene: Start, Gestalten and Techniken do not load three.js. */
(function(root){
 let loading;function load(){return loading||(loading=import("./room3d-ui.mjs").catch(e=>{loading=null;throw e;}));}
 function mount(method,host,opts){
  let instance=null,dead=false,paused=false,pending=opts.plan;load().then(m=>{if(dead)return;instance=m[method](host,{...opts,plan:pending});if(paused)instance.pause();}).catch(e=>{if(!dead){host.textContent=(opts.lang==="de"?"3D konnte nicht geladen werden: ":"3D could not load: ")+e.message;}});
  return {setPlan(p){pending=p;instance?.setPlan?.(p);},pause(){paused=true;instance?.pause();},resume(){paused=false;instance?.resume();},stop(){dead=true;instance?.stop();}};
 }
 root.AufgussR3={mountPhysics:(h,o)=>mount("mountPhysics",h,o),mountShow:(h,plan,o)=>mount("mountShow",h,{...o,plan}),mountCabin:(h,o)=>mount("mountCabin",h,o)};
})(window);
