/* The picture on the wall. Behind its frame lies Verdance, an island of the game Everglades, drawn by the
   game's own small engine. That engine and its data are in front/everglades/: they are not part of three.js and
   not under this repository's licence (NOTICE.txt there). This file is only the frame around them.

   Until a hand comes near, a still of the island hangs there and nothing of the engine is loaded. Under a hand
   the picture comes alive, in the same place. Touch it and you go through the frame, and then you are over the
   island and can look around, for as long as you like. The room waits as you left it. */
import * as THREE from "three";

const GAME="https://playeverglades.pages.dev", D=16, FOV=.62, INTO=3.3, HOME=1.7;
const mix=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp, part=(t,a,b)=>clamp((t-a)/(b-a),0,1), io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
/* The stills were taken from here (720 by 496 points, the engine's clock at `now`): the live picture starts as the same one. */
const STILL={w:720,h:496,now:20,x:5,y:-6,z:-3.4,r:180,yaw:.44,pit:.34}, LENS=STILL.h/2/Math.tan(FOV/2);
/* Where the flight ends: nearer and further round, further away on a tall screen. */
const over=(w,h)=>({x:0,y:-3,z:0,r:140*Math.max(1,Math.min(1.65,1.2*h/w)),yaw:STILL.yaw+1.15,pit:.27,sx:w<h?-.12:0,sy:w<h?.16:-.04});

export async function makeIsland({up,room,fits,dialog,cam,lens,R,look,place,night,render,wake,done}){
  const tex=async n=>{ const t=await new THREE.TextureLoader().loadAsync(up+"everglades/still-"+n+".webp"); t.colorSpace=THREE.NoColorSpace; t.anisotropy=8; return t; };
  const [day,dark]=await Promise.all([tex("day"),tex("night")]);
  const uni={day:{value:day},dark:{value:dark},live:{value:day},alive:{value:0},n:{value:0},fit:{value:new THREE.Vector2(1,1)},size:{value:new THREE.Vector2(1,1)},shade:{value:1}};
  // the engine's colours are finished ones: nothing here may touch them but the shadow of the frame
  const glass=new THREE.ShaderMaterial({uniforms:uni,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader:"varying vec2 u; uniform sampler2D day,dark,live; uniform float alive,n,shade; uniform vec2 fit,size; void main(){ vec2 s=(u-.5)*fit+.5; vec3 c=alive>.5?texture2D(live,u).rgb:mix(texture2D(day,s).rgb,texture2D(dark,s).rgb,n); vec2 e=vec2(u.x,1.-u.y)*size-.085; float d=max(1.-smoothstep(0.,.42,e.y),(1.-smoothstep(0.,.26,min(e.x,size.x-.17-e.x)))*.7); gl_FragColor=vec4(c*(1.-shade*.42*d*d),1.); }"});

  /* ---- the engine ---- */
  const cv=document.createElement("canvas"); cv.className="isle"; cv.tabIndex=-1;
  let s=null, asked=null, hover=false, seen=-1; const pose={...STILL};
  /** A hand is near: get everything ready. True when the island can run here. */
  function near(){ return asked??=(async()=>{
    await new Promise((ok,no)=>{ const e=document.createElement("script"); e.src=up+"everglades/island.js"; e.onload=ok; e.onerror=()=>no(Error("no engine")); document.head.append(e); });
    small(); room.append(cv); const got=await self.EG.Live(cv,{dpr:1.5}); if(!got) return false;
    // its own clock stops: the room's drives it, so the two always show the same moment
    got.dead=got.paused=true; got.now=STILL.now; const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.NoColorSpace; t.generateMipmaps=false; t.minFilter=THREE.LinearFilter; uni.live.value=t;
    s=got; for(const y of [STILL.yaw,STILL.yaw+.4,STILL.yaw+.8,STILL.yaw+1.15]){ await new Promise(r=>setTimeout(r)); s.island(y); } // the blocks sorted for the way ahead
    wake(); return true; })().catch(e=>{ console.warn("The island stays a picture:",e.message); return false; }); }
  function small(){ const p=place(); cv.style.cssText=`width:${Math.round(p.w*p.k)}px;height:${Math.round(p.h*p.k)}px`; }
  /* Draws the island so that what the still shows stands `at` a place on the canvas: its middle x, y and how many times larger than the still. */
  function draw(c,x,y,f){ const w=s.W, h=s.H; Object.assign(s.cam,c,{fov:2*Math.atan(h/2/f),sx:(x-w/2)/(w/2)+(c.sx||0),sy:(h/2-y)/(h/2)+(c.sy||0)}); s.time=night(); s.draw(); }
  const cover=(w,h)=>LENS*Math.max(w/STILL.w,h/STILL.h);
  /** In its frame. Says whether it moved. */
  function inFrame(dt){
    if(!s||on) return false; const n=night(), turn=n!==seen, shade=uni.shade.value; if(!hover&&shade===1&&!(turn&&uni.alive.value)) return false; seen=n; uni.shade.value=Math.min(1,shade+dt/.3);
    if(hover){ s.now+=dt; const k=1-Math.exp(-dt*3); pose.yaw+=(STILL.yaw+look.x*.16-pose.yaw)*k; pose.pit+=(STILL.pit+look.y*.06-pose.pit)*k; }
    draw(pose,s.W/2,s.H/2,cover(s.W,s.H)); uni.live.value.needsUpdate=true; uni.alive.value=1; return true; }

  /* ---- through the frame, and back ---- */
  let on=false, dir=0, u=0, creep=0, began=0, hurry=false, view=null, goal=null, eye=null, slow=[], idle=0; const v=new THREE.Vector3(), straight=new THREE.Quaternion();
  function go(){ if(on) return; const p=place(); on=true; dir=1; u=creep=0; hurry=false; began=performance.now(); slow=[]; idle=0;
    view={w:p.W,h:innerHeight,py:p.eye+room.getBoundingClientRect().top,from:cam.position.clone(),turn:cam.quaternion.clone()}; goal=over(view.w,view.h); eye={...goal};
    dialog.classList.remove("here"); dialog.showModal(); dialog.focus(); history.pushState({aloft:true},""); R.setSize(view.w,view.h,false); cam.near=.08;
    near().then(ok=>{ if(!on||dir<0) return; /* you have turned round meanwhile */ if(!ok) return void(location.href=GAME); wide(); }); }
  function wide(){ if(cv.parentNode!==dialog){ dialog.prepend(cv); cv.style.cssText="clip-path:inset(50%)"; s.size(); } if(hurry) u=1; }
  /** Back to the room. From the browser's own Back button, the page's button or Escape: all the same way. */
  function home(){ if(!on||dir<0) return; dir=-1; { const y=pose.yaw+Math.atan2(Math.sin(eye.yaw-pose.yaw),Math.cos(eye.yaw-pose.yaw)); eye.yaw=goal.yaw=y; } dialog.classList.remove("here"); if(history.state?.aloft) history.back(); if(!s) creep=Math.min(creep,.999); wake(); }
  function landed(){ if(!on) return; on=false; dir=0; if(s){ small(); room.append(cv); s.size(); seen=-1; hover=false; draw(pose,s.W/2,s.H/2,cover(s.W,s.H)); uni.live.value.needsUpdate=true; uni.alive.value=1; } if(dialog.open) dialog.close(); done(); }
  // still loading: Escape turns round, a second click (many people click twice) means "straight there" once it can be
  const skip=leave=>{ if(performance.now()-began<150) return; if(dir>0&&u<1){ if(s&&cv.parentNode===dialog) u=1; else if(leave) home(); else hurry=true; } else if(dir<0) u=creep=0; };

  /* What you see of the picture: its opening in the wood, and the picture's own plane a little behind it. */
  const px=(x,y,z)=>{ v.set(x,y,z).project(cam); return [(v.x+1)/2*view.w,(1-v.y)/2*view.h]; };
  const quad=(p,z)=>[px(p.x-p.ow/2,p.y+p.oh/2,z),px(p.x+p.ow/2,p.y+p.oh/2,z),px(p.x+p.ow/2,p.y-p.oh/2,z),px(p.x-p.ow/2,p.y-p.oh/2,z)];
  function both(a,b){ let out=a; for(let i=0;i<4&&out.length;i++){ const [x0,y0]=b[i], [x1,y1]=b[(i+1)%4], side=([x,y])=>(x1-x0)*(y-y0)-(y1-y0)*(x-x0), last=out; out=[]; last.forEach((q,j)=>{ const p=last[(j+last.length-1)%last.length], sp=side(p), sq=side(q); if(sp>=0!==sq>=0){ const t=sp/(sp-sq); out.push([mix(p[0],q[0],t),mix(p[1],q[1],t)]); } if(sq>=0) out.push(q); }); } return out; }

  /** One frame of the way there, of the stay, or of the way back. */
  function step(dt){
    const p=place(), ready=s&&cv.parentNode===dialog; if(fits()&&(view.w!==room.clientWidth||view.h!==innerHeight)){ view.w=room.clientWidth; view.h=innerHeight; R.setSize(view.w,view.h,false); const g=over(view.w,view.h); goal.r=g.r; goal.sy=g.sy; }
    if(ready) u=clamp(u+dir*dt/(dir>0?INTO:HOME),0,1); else creep=dir>0?creep+(1-creep)*(1-Math.exp(-dt*.55)):Math.max(0,creep-dt*2.2); // still loading: lean in, slowly
    if(dir<0&&u<=0){ if(ready) creep=Math.max(0,creep-dt*3); if(creep<=0) return landed(); }
    // to the frame
    const lean=creep*.16, near=mix(lean,1,Math.pow(part(u,0,.40),1.9)), f=p.k*D, d=.96*Math.min(p.ow*f/view.w,p.oh*f/view.h), over_=near>=1&&ready; uni.shade.value=dir<0&&ready?0:ready?1-part(u,0,.05):1;
    v.set(p.x,p.y-(view.py-view.h/2)*d/f,.03+d); cam.position.lerpVectors(view.from,v,near); cam.quaternion.slerpQuaternions(view.turn,straight,io(clamp(near*3,0,1))); cam.updateMatrixWorld(); lens(f,view.py,view.w,view.h);
    if(!over_) render(dt);
    if(!ready) return;
    // and over the island
    const m=io(part(u,.10,1)), a=px(p.x,p.y,.03), b=px(p.x+p.w/2,p.y+p.h/2,.03), f0=cover((b[0]-a[0])*2,(a[1]-b[1])*2), f1=view.h/2/Math.tan(FOV/2), c={};
    s.now+=dt; if(u>=1){ idle+=dt; goal.yaw+=dt*.022*part(idle,1.5,4); } { const k=1-Math.exp(-dt*7); for(const q in goal) eye[q]+=(goal[q]-eye[q])*k; }
    for(const q of ["x","y","z","r","yaw","pit"]) c[q]=mix(pose[q],eye[q],m); c.sx=eye.sx*m; c.sy=eye.sy*m; c.r*=1+.14*Math.sin(Math.PI*m);
    if(dir>0&&u<.05) cv.style.clipPath="inset(50%)"; else { const seen=over_?null:both(quad(p,.03),quad(p,.45)); cv.style.clipPath=seen?`polygon(${seen.map(([x,y])=>x.toFixed(1)+"px "+y.toFixed(1)+"px").join()})`:"none"; }
    draw(c,mix(a[0],view.w/2,m),mix(a[1],view.h/2,m),Math.exp(mix(Math.log(f0),Math.log(f1),m)));
    if(dir>0&&u>.9) dialog.classList.add("here");
  }
  /* A slow device gets fewer pixels, not fewer frames. */
  function watch(ms){ if(!s||u<=.42||ms>400) return; slow.push(ms); if(slow.length<30) return; const mid=slow.sort((a,b)=>a-b)[15]; slow=[]; if(mid>24&&s.dpr>.7){ s.dpr=Math.max(.7,s.dpr*.78); s.size(); } }

  /* ---- hands ---- */
  const held=new Map(); let wide0=0; const above=p=>clamp(p,Math.asin(27/goal.r),1.15) /* over the clouds, never in them */, spin=(x,y)=>{ goal.yaw-=x; goal.pit=above(goal.pit+y); idle=0; }, zoom=k=>{ const r=over(view.w,view.h).r; goal.r=clamp(goal.r*k,r*.72,r*1.45); goal.pit=above(goal.pit); idle=0; };
  const free=()=>on&&dir>0&&u>.9;
  cv.addEventListener("pointerdown",e=>{ if(!free()) return; cv.setPointerCapture(e.pointerId); held.set(e.pointerId,[e.clientX,e.clientY]); wide0=0; cv.classList.add("held"); });
  cv.addEventListener("pointermove",e=>{ const o=held.get(e.pointerId); if(!o||!free()) return; const n=held.size, k=3.2/Math.max(520,Math.min(view.w,view.h)); spin((e.clientX-o[0])*k/n,(e.clientY-o[1])*k*.7/n); held.set(e.pointerId,[e.clientX,e.clientY]); if(n===2){ const [[a,b],[c,d]]=[...held.values()], l=Math.hypot(a-c,b-d); if(wide0) zoom(wide0/l); wide0=l; } });
  for(const n of ["pointerup","pointercancel"]) cv.addEventListener(n,e=>{ held.delete(e.pointerId); wide0=0; if(!held.size) cv.classList.remove("held"); });
  dialog.addEventListener("wheel",e=>{ e.preventDefault(); if(free()) zoom(Math.exp(clamp(e.deltaY,-120,120)*.0011)); },{passive:false});
  dialog.addEventListener("click",e=>{ if(e.target.closest("button")) home(); else if(!e.target.closest("a")&&(u<1||dir<0)) skip(); });
  dialog.addEventListener("keydown",e=>{ if(!free()) return; const k={ArrowLeft:[.16,0],ArrowRight:[-.16,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[e.key]; if(k){ e.preventDefault(); spin(...k); } else if(e.key==="+"||e.key==="=") zoom(.88); else if(e.key==="-") zoom(1.14); });
  dialog.addEventListener("cancel",e=>{ e.preventDefault(); if(u>=1&&dir>0) home(); else skip(true); });
  dialog.addEventListener("close",()=>{ if(on){ if(history.state?.aloft) history.back(); landed(); } }); // the browser may close it without asking
  const popped=()=>{ if(on) home(); }; addEventListener("popstate",popped); if(history.state?.aloft) history.replaceState(null,"");

  return {glass,near,go,step,inFrame,watch,get on(){ return on; }, get stay(){ return u>=1&&dir>0; }, get ready(){ return !!s; },
    hover(h){ hover=h; if(h) near(); wake(); }, night(n){ uni.n.value=n; },
    fit(w,h){ const a=w/h, b=STILL.w/STILL.h; uni.fit.value.set(a>b?1:a/b,a>b?b/a:1); uni.size.value.set(w,h); if(s&&!on){ small(); s.size(); if(uni.alive.value){ draw(pose,s.W/2,s.H/2,cover(s.W,s.H)); uni.live.value.needsUpdate=true; } } },
    end(){ removeEventListener("popstate",popped); if(on){ on=false; if(dialog.open) dialog.close(); } cv.remove(); }, stats:()=>({on,u,dpr:s?.dpr,size:s&&[s.cv.width,s.cv.height],eye,now:s?.now})};
}
