/* The same room, built. room.js loads this after the drawn page is up and only where it can run well; the
   drawing stays underneath and is the page wherever this does not run.

   The style sheet stays in charge of the layout: every thing is built at the size and place its drawn twin
   has on the page, so one room fits every screen and the words never have to move.
   Units: the window is always 5.2 wide. The wall is z 0, the viewer is at z 16, the shelf comes forward.
   Only the garden outside moves by itself (garden.js). Touch nothing for a while and its wind drops, and then
   nothing is drawn at all until you are back. */
import * as THREE from "three";
import {makeMedal,onlyReflects,studio,GOLD} from "./medal.js";
import METTLE from "./mettle.json";
import {makeGarden} from "./garden.js";
import {makeIsland} from "./island.js";
import {makePot} from "./pot.js";

const D=16, EYE=2.6, WINDOW=5.2, WALL=.55;
const mix=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp;
const ease={ io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, out:t=>1-Math.pow(1-t,3), in:t=>t*t*t, sine:t=>.5-.5*Math.cos(Math.PI*t) };
const part=(t,a,b)=>clamp((t-a)/(b-a),0,1);
/* The room is built in small pieces, with room for a tap or a scroll between them. */
const breathe=()=>new Promise(r=>setTimeout(r));

/* A canvas as a texture. */
function paint(w,h,draw,data){
  const c=document.createElement("canvas"); c.width=w; c.height=h; draw(c.getContext("2d"),w,h);
  const t=new THREE.CanvasTexture(c); if(!data) t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t;
}
/* The same grain every time: a room should not change between two visits. */
function dice(seed){ return ()=>{ seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
/* A soft dark shape. shadowBlur is the one blur every browser has. */
function soft(g,blur,alpha,path){ g.save(); g.shadowColor=`rgba(0,0,0,${alpha})`; g.shadowBlur=blur; g.shadowOffsetX=4000; g.fillStyle="#000"; g.translate(-4000,0); g.beginPath(); path(g); g.fill(); g.restore(); }

function rounded(w,h,r,b=r){ // centred on x, standing on y 0; r above, b below
  const s=new THREE.Shape(), x=w/2; s.moveTo(-x+b,0); s.lineTo(x-b,0); if(b) s.absarc(x-b,b,b,-Math.PI/2,0); s.lineTo(x,h-r); if(r) s.absarc(x-r,h-r,r,0,Math.PI/2);
  s.lineTo(-x+r,h); if(r) s.absarc(-x+r,h-r,r,Math.PI/2,Math.PI); s.lineTo(-x,b); if(b) s.absarc(-x+b,b,b,Math.PI,Math.PI*1.5); return s;
}
const slab=(shape,depth,bevel=.03,curve=10)=>{ const g=new THREE.ExtrudeGeometry(shape,{depth:Math.max(.001,depth-2*bevel),bevelThickness:bevel,bevelSize:bevel,bevelOffset:-bevel,bevelSegments:3,curveSegments:curve}); g.translate(0,0,bevel); return g; };
const box=(w,h,d,b=.03)=>{ const g=slab(rounded(w,h,Math.min(b*1.4,h/2-.001,w/2-.001)),d,b,4); g.translate(0,-h/2,-d/2); return g; };

/* Where Mettle's own medal stands on a page of this size: [left, top, width], between the sizes it was measured at. */
export function medalBox(w,h){
  const find=(a,v)=>{ let i=0; while(i<a.length-2&&v>=a[i+1]) i++; return [i,clamp((v-a[i])/(a[i+1]-a[i]),0,1)]; }, [i,s]=find(METTLE.wide,w), [j,t]=find(METTLE.high,h), at=(a,b)=>METTLE.box[a][b];
  return [0,1,2].map(n=>mix(mix(at(i,j)[n],at(i,j+1)[n],t),mix(at(i+1,j)[n],at(i+1,j+1)[n],t),s));
}

export async function build({room,up,lit,weekday,leave,near:soon,appDark}){
  const $=s=>room.querySelector(s), html=document.documentElement;
  // A browser can make the page a point for a moment (a hidden frame, a picture of the whole page: 1 by 1). Nothing is ever laid out for that.
  const fits=()=>room.clientWidth>=50&&innerHeight>=50, present=async()=>{ while(!fits()) await new Promise(r=>setTimeout(r,200)); };
  await present();
  const small=Math.min(innerWidth,innerHeight)<600;
  const canvas=document.createElement("canvas"); canvas.className="built"; canvas.setAttribute("aria-hidden","true");
  // A computer that would draw this without its graphics card is better off with the drawing.
  const gl=canvas.getContext("webgl2",{antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:"high-performance",failIfMajorPerformanceCaveat:true});
  if(!gl) return null;
  const R=new THREE.WebGLRenderer({canvas,context:gl,antialias:true});
  R.outputColorSpace=THREE.SRGBColorSpace; R.toneMapping=THREE.NeutralToneMapping; R.toneMappingExposure=1;
  R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFShadowMap; R.shadowMap.autoUpdate=false;
  let ratio=Math.min(devicePixelRatio||1,2);

  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(30,1,1,900);

  /* ---- what things are made of ---- */
  const wallTint=[new THREE.Color("#f9d06a"),new THREE.Color("#4d5080")], woodTint=[new THREE.Color("#ffffff"),new THREE.Color("#c9b3b0")], paintTint=[new THREE.Color("#fff8ea"),new THREE.Color("#a9aed0")];
  const plaster=paint(256,256,(g,w,h)=>{ const r=dice(7); g.fillStyle="#808080"; g.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){ const x=r()*w,y=r()*h,a=4+r()*16,v=r()<.5?0:255; for(const ox of [-w,0,w]) for(const oy of [-h,0,h]){ if(x+ox<-20||x+ox>w+20||y+oy<-20||y+oy>h+20) continue; const q=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,a); q.addColorStop(0,`rgba(${v},${v},${v},.10)`); q.addColorStop(1,`rgba(${v},${v},${v},0)`); g.fillStyle=q; g.fillRect(x+ox-a,y+oy-a,2*a,2*a); } } },true);
  plaster.wrapS=plaster.wrapT=THREE.RepeatWrapping; plaster.repeat.set(.3,.3);
  const grain=paint(1024,256,(g,w,h)=>{ const r=dice(3); g.fillStyle="#b87446"; g.fillRect(0,0,w,h);
    for(let i=0;i<260;i++){ const y=r()*h, a=.03+r()*.10, dark=r()<.6; g.strokeStyle=dark?`rgba(94,48,22,${a})`:`rgba(236,176,120,${a})`; g.lineWidth=.6+r()*2.6; g.beginPath(); const k=r()*9, f=1+r()*2|0; for(let x=0;x<=w;x+=16) g.lineTo(x,y+Math.sin(x/w*Math.PI*2*f+k)*(1+k*.5)); g.stroke(); }
    for(let i=0;i<4;i++){ const x=(i+.3+r()*.4)*w/4, y=r()*h; for(let q=7;q>0;q--){ g.strokeStyle=`rgba(80,38,16,${.05+.03*(7-q)})`; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,q*5.5,q*1.9,0,0,7); g.stroke(); } } });
  grain.wrapS=grain.wrapT=THREE.RepeatWrapping;
  const m={
    wall:new THREE.MeshStandardMaterial({color:wallTint[0].clone(),roughness:.96,bumpMap:plaster,bumpScale:1.1,dithering:true}),
    paint:new THREE.MeshStandardMaterial({color:paintTint[0].clone(),roughness:.5,dithering:true}),
    wood:new THREE.MeshStandardMaterial({color:0xffffff,map:grain,roughness:.55,dithering:true}),
    dark:new THREE.MeshStandardMaterial({color:0x5a3521,roughness:.6}),
    brass:onlyReflects(new THREE.MeshStandardMaterial({color:GOLD,metalness:1,roughness:.32})),
    steel:onlyReflects(new THREE.MeshStandardMaterial({color:0xaab4bc,metalness:1,roughness:.30})),
    steelDark:onlyReflects(new THREE.MeshStandardMaterial({color:0x4a5359,metalness:1,roughness:.38})),
    globe:new THREE.MeshStandardMaterial({color:0xf0e8d8,roughness:.18,emissive:0xffb45e,emissiveIntensity:0}),
    plate:new THREE.MeshStandardMaterial({color:0xfff8ea,roughness:.45,emissive:0xb9b4d8,emissiveIntensity:0}),
    rocker:new THREE.MeshStandardMaterial({color:0x6b4328,roughness:.4,emissive:0xffb765,emissiveIntensity:0}),
  };
  const multiply=(map,z=0)=>new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2-z,polygonOffsetUnits:-2-z});

  /* ---- light ---- */
  const hemi=new THREE.HemisphereLight(0xffffff,0xffffff,1), sun=new THREE.DirectionalLight(0xffffff,1), front=new THREE.DirectionalLight(0xffffff,1), lamp=new THREE.PointLight(0xffa552,0,0,2);
  sun.castShadow=true; sun.shadow.mapSize.set(small?1024:2048,small?1024:2048); sun.shadow.radius=3; sun.shadow.bias=-.0006; sun.shadow.normalBias=small?.05:.03;
  lamp.castShadow=!small; lamp.shadow.mapSize.set(512,512); lamp.shadow.radius=6; lamp.shadow.bias=-.004; lamp.shadow.autoUpdate=false; lamp.shadow.camera.near=.3; lamp.shadow.camera.far=16;
  scene.add(hemi,sun,sun.target,front,front.target,lamp);

  /* Metal is only as good as what it can see. These two small rooms are what the medal reflects: the bright
     window, the warm wall it is standing in front of, the dark of the room behind you, the lamp at night. */
  function surroundings(night,left){
    const s=new THREE.Scene(), bright=(c,k)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide});
    const put=(w,h,x,y,z,c,k)=>{ const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),bright(c,k)); p.position.set(x*left,y,z); p.lookAt(0,0,0); s.add(p); };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{a:{value:new THREE.Color(night?0x3b3f74:0xb59364)},b:{value:new THREE.Color(night?0x1a120e:0x4a321c)}},
      vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader:"varying vec3 p; uniform vec3 a,b; void main(){ float h=smoothstep(-.55,.75,p.y+.18*p.x); gl_FragColor=vec4(mix(b,a,h)*(p.z>0.?.62:1.),1.); }"})));
    if(night){ // the lamp close by, the moon's window, a faint second glow so no side is dead
      put(4.2,4.4,.4,1.6,8,"#ffb877",1.8); put(1.4,1.4,6,.2,4,"#ffc07a",40); put(2.4,8,-6.4,2,7,"#7f98ee",2.4); put(8,3,1,9.5,5,"#ffb978",1.9); put(9,1.2,0,-7,7,"#6b3b1e",.7);
    } else { // the big window behind you, in four panes, and the wall's own warmth from below
      for(const x of [-1.45,1.45]) for(const y of [-1.9,1.9]) put(2.7,3.6,-5.0+x,3.6+y,8,"#fffaf2",3.6);
      put(.45,9,2.6,3,8.5,"#fff4dc",2.8); put(1.1,9,7.5,2,5,"#fff4dc",3.6); put(8,3.4,-1.5,9.5,5,"#fff8ea",3.6); put(6,.6,1.5,8.2,8.2,"#ffffff",3.2); put(12,2.4,0,-7.5,7,"#e8b878",1.1); put(.7,8,-10,1,1,"#ffffff",6);
    }
    const g=new THREE.PMREMGenerator(R), t=g.fromScene(s,.012).texture; g.dispose(); s.traverse(o=>{ o.geometry?.dispose(); o.material?.dispose(); }); return t;
  }
  await present(); const left=$(".medal").getBoundingClientRect().left<innerWidth/2?1:-1, seen=[]; for(const n of [false,true]){ await breathe(); seen.push(surroundings(n,left)); }

  // the seven letters are in Mettle's own font, out of Mettle's own folder
  if(METTLE.font) await new FontFace("Minted",`url(${up}${METTLE.font})`).load().then(f=>document.fonts.add(f),()=>{});
  const medal=await makeMedal(R,{...METTLE.weeks[weekday%METTLE.weeks.length],won:METTLE.won},breathe); scene.add(medal.pivot); await breathe();
  const pot=makePot(); scene.add(pot.all); await breathe();
  const garden=await makeGarden({R,small,breathe}); scene.add(garden.all); await breathe();

  /* Window glass: nothing to see from the front, the sky in it as it swings open. */
  const glass=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{tint:{value:new THREE.Color()}},
    vertexShader:"varying vec3 n,p; varying vec2 u; void main(){ u=uv; vec4 w=modelMatrix*vec4(position,1.); p=cameraPosition-w.xyz; n=mat3(modelMatrix)*vec3(0.,0.,1.); gl_Position=projectionMatrix*viewMatrix*w; }",
    fragmentShader:"varying vec3 n,p; varying vec2 u; uniform vec3 tint; void main(){ float f=pow(1.-abs(dot(normalize(n),normalize(p))),2.2), s=u.x*.9+u.y, b=smoothstep(.62,.66,s)*(1.-smoothstep(.98,1.02,s))+.6*smoothstep(1.08,1.10,s)*(1.-smoothstep(1.17,1.19,s)); gl_FragColor=vec4(tint*(b*(.045+f*.3)+f*.13),1.); }"});

  /* ---- the room, built to the page's measures ---- */
  let set=null, L=null;
  function measure(){
    const at=e=>{ let x=0,y=0,n=e; while(n&&n!==room){ x+=n.offsetLeft; y+=n.offsetTop; n=n.offsetParent; } return {x,y,w:e.offsetWidth,h:e.offsetHeight}; };
    const W=room.clientWidth, H=room.offsetHeight, win=at($(".window")), sill=at($(".sill")), med=at($(".medal")), pic=at($(".postcard")), sw=at($(".switch")), pt=at($(".pot")), low=at($(".sill.low"));
    const k=win.w/WINDOW, shelf=sill.y, eye=shelf-EYE*k, strip=sill.h*.6/k, depth=D*strip/(EYE+strip), thick=sill.h*.4/k*(D-depth)/D;
    const X=(px,z=0)=>(px-W/2)/k*(D-z)/D, Y=(px,z=0)=>(eye-px)/k*(D-z)/D, S=(px,z=0)=>px/k*(D-z)/D;
    return {pt,low:Y(H)-5,step:low.h?low:null,W,H,k,eye,win,sill,med,pic,sw,depth,thick,X,Y,S,wide:W/k+9,high:Y(0)+5};
  }
  function drop(o){ o.traverse(n=>{ n.geometry?.dispose(); if(n.userData.own){ n.material.map?.dispose(); n.material.dispose(); } }); scene.remove(o); }
  function own(mesh){ mesh.userData.own=true; return mesh; }

  function furnish(){
    if(set) drop(set); set=new THREE.Group(); scene.add(set);
    L=measure(); const {X,Y,S,win,pic,sw,med,depth,thick}=L, add=(g,mat,x=0,y=0,z=0,cast=true,get=true,to=set)=>{ const o=new THREE.Mesh(g,mat); o.position.set(x,y,z); o.castShadow=cast; o.receiveShadow=get; to.add(o); return o; };
    const wx=X(win.x+win.w/2), wh=S(win.h), base=-EYE, in0=.17, ow=WINDOW-2*in0, oh=wh-in0, side=X(med.x+med.w/2)<wx?-1:1;
    L.wx=wx; L.base=base; L.side=side; L.pane={x:wx,y:base,w:ow,h:oh};

    // the wall, with a real hole in it
    const wall=new THREE.Shape(); wall.moveTo(-L.wide/2,L.low); wall.lineTo(L.wide/2,L.low); wall.lineTo(L.wide/2,L.high); wall.lineTo(-L.wide/2,L.high); wall.closePath();
    const hole=new THREE.Path(); hole.moveTo(wx-ow/2,base-.03); hole.lineTo(wx-ow/2,base+oh); hole.lineTo(wx+ow/2,base+oh); hole.lineTo(wx+ow/2,base-.03); hole.closePath(); wall.holes.push(hole);
    const wg=new THREE.ExtrudeGeometry(wall,{depth:WALL,bevelEnabled:false}); wg.translate(0,0,-WALL); add(wg,m.wall);
    // the window: a frame on the wall, and a sash with its bars deeper in
    const fr=new THREE.Shape(), a=WINDOW/2, r0=.16; fr.moveTo(-a,0); fr.lineTo(-a,wh-r0); fr.absarc(-a+r0,wh-r0,r0,Math.PI,Math.PI/2,true); fr.lineTo(a-r0,wh); fr.absarc(a-r0,wh-r0,r0,Math.PI/2,0,true); fr.lineTo(a,0); fr.lineTo(ow/2,0); fr.lineTo(ow/2,oh); fr.lineTo(-ow/2,oh); fr.lineTo(-ow/2,0); fr.closePath();
    add(slab(fr,.16,.035),m.paint,wx,base,0);
    // two leaves that open outwards, each on its own hinges
    L.leaves=[-1,1].map(s=>{ const g=new THREE.Group(), lw=ow/2-.004, bar=(w,h,x,y,d=.14)=>add(box(w,h,d,.02),m.paint,-s*x,y,0,true,true,g); g.position.set(wx+s*ow/2,base,-.3); set.add(g); g.userData.s=s;
      bar(.1,oh,.05,oh/2); bar(.065,oh,lw-.0325,oh/2); bar(lw,.1,lw/2,oh-.05); bar(lw,.13,lw/2,.065); bar(lw,.12,lw/2,oh*.73);
      const pane=add(new THREE.PlaneGeometry(lw,oh),glass,-s*lw/2,oh/2,0,false,false,g); pane.renderOrder=0;
      if(s>0){ L.latch=add(box(.05,.34,.05,.018),m.brass,-lw+.034,oh*.34,.1,true,true,g); add(box(.09,.12,.03,.012),m.brass,-lw+.034,oh*.34,.075,false,true,g); } return g; });
    for(const s of [-1,1]) add(box(.05,oh,WALL,.01),m.paint,wx+s*(ow/2-.024),base+oh/2,-WALL/2); add(box(ow,.05,WALL,.01),m.paint,wx,base+oh-.024,-WALL/2);
    garden.lay({wx,base,pane:L.pane,k:L.k,view:{w:L.W,h:innerHeight}});

    // the shelf: its top is what you look down on, its rounded edge is what you see
    const plank=(d,thick,y)=>{ const s=new THREE.Shape(), r=Math.min(.07,thick/2.2), b=-thick; s.moveTo(-WALL,0); s.lineTo(d-r,0); s.absarc(d-r,-r,r,Math.PI/2,0,true); s.lineTo(d,b+r); s.absarc(d-r,b+r,r,0,-Math.PI/2,true); s.lineTo(-WALL,b); s.closePath();
      const g=new THREE.ExtrudeGeometry(s,{depth:L.wide,bevelEnabled:false,curveSegments:6}); g.rotateY(-Math.PI/2); g.translate(L.wide/2,0,0);
      // lay the grain along the shelf, over the edge and down
      const p=g.attributes.position, uv=g.attributes.uv; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)/7.5,(p.getZ(i)-p.getY(i))/1.9); uv.needsUpdate=true;
      add(g,m.wood,0,y,0); }; plank(depth,thick,base);
    // the pot: on the same shelf where the page is wide, on a second one below it where it is not
    { let d=depth, y=base; if(L.step){ const s=L.step, strip=s.h*.6/L.k, deep=(s.y-L.eye)/L.k; d=D*strip/(deep+strip); y=Y(s.y); plank(d,s.h*.4/L.k*(D-d)/D,y); }
      const z=d*.56, u=S(L.pt.h,z)/2.3, x=X(L.pt.x+L.pt.w*.40,z); pot.all.position.set(x,y,z); pot.all.scale.setScalar(u); const reach=(X(L.W-Math.max(12,L.W-L.pic.x-L.pic.w),z)-x)/u; pot.reach(reach); L.pot={x,y,z,u,d,reach,mid:new THREE.Vector3(X(L.pt.x+L.pt.w/2,z),Y(L.pt.y+L.pt.h/2,z),z)};
      const wide=9*u, t=own(new THREE.Mesh(new THREE.PlaneGeometry(wide,d),multiply(paint(512,128,(g,w,h)=>{ const sx=w/wide, sz=h/d; if(L.step){ const q=g.createLinearGradient(0,0,0,h*.5); q.addColorStop(0,"rgba(50,20,0,.30)"); q.addColorStop(1,"rgba(50,20,0,0)"); }
        soft(g,.30*u*sz,.62,c=>c.ellipse(w/2-3.0*u*sx,z*sz,.50*u*sx,.34*u*sz,0,0,7)); })))); t.rotation.x=-Math.PI/2; t.position.set(x+3.0*u,y+.005,d/2); t.renderOrder=1; set.add(t);
      // what the pot takes from the wall: the light comes from the window's side, so this falls to the other one, like that of the picture
      const c=own(new THREE.Mesh(new THREE.PlaneGeometry(4.6*u,4.4*u),multiply(paint(138,132,(g,a,b)=>{ const q=a/4.6; soft(g,13,.24,p=>p.rect(1.78*q,2.72*q,1.0*q,.86*q)); soft(g,16,.17,p=>p.ellipse(2.62*q,2.12*q,.74*q,.46*q,.2,0,7)); }),1))); c.position.set(x+.30*u,y+1.35*u,.007); c.renderOrder=2; set.add(c);
      L.blobs=pot.shadow().map(s=>{ const o=own(new THREE.Mesh(new THREE.PlaneGeometry(1,1),multiply(paint(64,64,(g,a)=>soft(g,9,.6,p=>p.arc(a/2,a/2,a*.26,0,7)))))); o.rotation.x=-Math.PI/2; o.renderOrder=2; set.add(o); return o; }); }

    // the switch by the picture: a plate and the rocker that turns with it
    if(sw.w){ const w=S(sw.w-8), h=S(sw.h-2), x=X(sw.x+sw.w/2), y=Y(sw.y+sw.h/2); add(box(w,h,.09,.03),m.plate,x,y,.045); L.rock=add(box(w*.42,h*.56,.12,.025),m.rocker,x,y,.1); }

    // the frame, and the island behind it (island.js)
    { const w=S(pic.w), h=S(pic.h), g=new THREE.Group(); g.position.set(X(pic.x+pic.w/2),Y(pic.y+pic.h/2),0); set.add(g);
      const f=rounded(w,h,.06,.06), t=.17, q=new THREE.Path(); q.moveTo(-w/2+t,t); q.lineTo(-w/2+t,h-t); q.lineTo(w/2-t,h-t); q.lineTo(w/2-t,t); q.closePath(); f.holes.push(q);
      add(slab(f,.46,.035),m.wood,0,-h/2,0,true,true,g).geometry.attributes.uv.array.forEach((v,i,a)=>a[i]=v*.16);
      L.photo={x:X(pic.x+pic.w/2),y:Y(pic.y+pic.h/2),w:w-t,h:h-t,ow:w-2*t,oh:h-2*t}; isle.fit(w-t,h-t); add(new THREE.PlaneGeometry(w-t,h-t),isle.glass,0,0,.03,false,false,g); }

    // the medal's stand, and the place on it
    { const z=depth*.6, w=S(med.w,z), x=X(med.x+med.w/2,z), rad=w*.476; L.stand={x,z,r:rad};
      const g=new THREE.Group(); g.position.set(x,base,z); set.add(g);
      const bh=.17*rad, by=.11*rad; add(box(1.5*rad,bh,.62*rad,.03),m.wood,0,by+bh/2,0,true,true,g).geometry.attributes.uv.array.forEach((v,i,a)=>a[i]=v*.22);
      for(const s of [-1,1]){ add(box(.2*rad,by+.02,.5*rad,.02),m.dark,s*.55*rad,by/2,0,true,true,g); const p=add(box(.13*rad,1.15*rad,.09*rad,.02),m.dark,s*.34*rad,by+.62*rad,-.24*rad,true,true,g); p.rotation.x=-.2; p.rotation.z=s*.14; }
      // its shadow on the wall is there for as long as it is
      L.cast=own(new THREE.Mesh(new THREE.PlaneGeometry(4*rad,4*rad),multiply(paint(128,128,(c,a)=>{ soft(c,26,.42,p=>p.arc(a/2,a/2,a*.235,0,7)); soft(c,10,.22,p=>p.arc(a/2,a/2,a*.225,0,7)); }),1))); L.cast.position.set(x*D/(D-z)*.985,base+by+rad*.86,.006); L.cast.renderOrder=2; set.add(L.cast);
      medal.pivot.scale.setScalar(rad); L.rest=new THREE.Vector3(x,base+by+bh*.62+rad*.985,z+.03); L.lean=-.12; }

    // the lamp, in the gap beside the medal
    { const z=depth*.5, inner=side<0?med.x+med.w:med.x, edge=side<0?win.x:win.x+win.w, gap=Math.abs(edge-inner)/L.k; let px=(inner+edge)/2-(gap<.8?side*-.0+side*(.34-gap/2)*L.k*-1:0);
      const r=.27, x=X(px,z), g=new THREE.Group(); g.position.set(x,base,z); set.add(g);
      const prof=[[0,0],[.2,0],[.215,.015],[.215,.05],[.19,.07],[.075,.085],[.055,.11],[.055,.2],[.09,.225],[.12,.25],[.12,.27],[0,.27]].map(([a,b])=>new THREE.Vector2(a,b));
      add(new THREE.LatheGeometry(prof,40),m.brass,0,0,0,true,true,g);
      L.globe=add(new THREE.SphereGeometry(r,40,28),m.globe,0,.25+r*.94,0,false,false,g); L.lamp=new THREE.Vector3(x,base+.25+r*.94,z);
      L.glow=own(new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap,color:0xffa24d,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}))); L.glow.userData.own=false; L.glow.scale.setScalar(5.2); L.glow.position.copy(L.lamp).z+=.3; set.add(L.glow); }

    shade(add); sunbeams();
    // light goes where the things are
    sun.target.position.set(wx+side*1.4,base+.4,.6); sun.target.updateMatrixWorld();
    const c=sun.shadow.camera, half=Math.max(4.6,Math.abs(L.stand.x-wx)+2); c.left=-half; c.right=half; c.top=5; c.bottom=-4; c.near=1; c.far=34; c.updateProjectionMatrix();
    front.target.position.set(0,base+1,0); front.target.updateMatrixWorld(); front.position.set(-side*4.5,5,9);
    lamp.position.copy(L.lamp);
  }

  /* Soft shade that no light in here would give for its price: under the shelf, round everything that hangs on
     the wall or stands on the wood. Painted once, to the page's measures. */
  const glowMap=paint(128,128,(g,w)=>{ const q=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2); q.addColorStop(0,"rgba(255,255,255,.5)"); q.addColorStop(.16,"rgba(255,255,255,.26)"); q.addColorStop(.4,"rgba(255,255,255,.08)"); q.addColorStop(1,"rgba(255,255,255,0)"); g.fillStyle=q; g.fillRect(0,0,w,w); });
  function shade(){
    const {W,H,k,X,Y,win,sill,pic,sw,med,depth,wx,base,stand}=L, f=Math.min(.5,700/Math.max(W,H)), mg=3*k; // px on the page to px on this canvas
    const map=paint(Math.ceil((W+2*mg)*f),Math.ceil((H+2*mg)*f),(g,w,h)=>{ g.setTransform(1,0,0,1,0,0);
      const r=(e,x,y,grow=0)=>c=>c.rect((e.x+mg+x-grow)*f,(e.y+mg+y-grow)*f,(e.w+2*grow)*f,(e.h+2*grow)*f);
      soft(g,26*k/100*f*2,.30,r(win,0,.05*k,.03*k)); soft(g,60*k/100*f*2,.16,r(win,0,.16*k,.1*k));
      soft(g,20*k/100*f*2,.42,r(pic,.03*k,.1*k)); soft(g,60*k/100*f*2,.24,r(pic,.08*k,.3*k)); if(sw.w) soft(g,8*k/100*f*2,.4,r({x:sw.x+4,y:sw.y+1,w:sw.w-8,h:sw.h-2},.01*k,.04*k));
      const y0=(sill.y+mg)*f, y1=(sill.y+sill.h*.5+mg)*f, u=k*f; // under the shelf, and in the corner behind it
      let q=g.createLinearGradient(0,y0-u*.6,0,y0); q.addColorStop(0,"rgba(60,25,0,0)"); q.addColorStop(1,"rgba(60,25,0,.26)"); g.fillStyle=q; g.fillRect(0,y0-u*.6,w,u*.6);
      q=g.createLinearGradient(0,y1,0,y1+u*2.6); q.addColorStop(0,"rgba(58,24,0,.50)"); q.addColorStop(.22,"rgba(58,24,0,.27)"); q.addColorStop(1,"rgba(58,24,0,.05)"); g.fillStyle=q; g.fillRect(0,y0,w,h-y0);
      if(L.step){ const a=(L.step.y+mg)*f, b=(L.step.y+L.step.h*.5+mg)*f; q=g.createLinearGradient(0,b,0,b+u*2.2); q.addColorStop(0,"rgba(58,24,0,.42)"); q.addColorStop(.25,"rgba(58,24,0,.2)"); q.addColorStop(1,"rgba(58,24,0,0)"); g.fillStyle=q; g.fillRect(0,a,w,h-a); }
      q=g.createRadialGradient(w*.5,(L.eye+mg)*f,Math.min(w,h)*.42,w*.5,(L.eye+mg)*f,Math.hypot(w,h)*.62); q.addColorStop(0,"rgba(70,28,0,0)"); q.addColorStop(1,"rgba(70,28,0,.24)"); g.fillStyle=q; g.fillRect(0,0,w,h);
      g.clearRect((win.x+mg+.17*k)*f,(win.y+mg+.17*k)*f,(win.w-.34*k)*f,(win.h-.17*k)*f); // not over what is outside
    });
    const p=own(new THREE.Mesh(new THREE.PlaneGeometry((W+2*mg)/k,(H+2*mg)/k),multiply(map))); p.position.set(0,(Y(-mg)+Y(H+mg))/2,.003); p.renderOrder=1; set.add(p); L.shade=p;
    // on the wood
    const wide=W/k+2, top=paint(1024,128,(g,w,h)=>{ const sx=w/wide, sz=h/depth, e=(x,z,a,b,bl,al)=>soft(g,bl*sz,al,c=>c.ellipse((x+wide/2)*sx,z*sz,a*sx,b*sz,0,0,7));
      const q=g.createLinearGradient(0,0,0,h*.5); q.addColorStop(0,"rgba(50,20,0,.42)"); q.addColorStop(1,"rgba(50,20,0,0)"); g.fillStyle=q; g.fillRect(0,0,(wx-WINDOW/2+wide/2)*sx,h*.5); g.fillRect((wx+WINDOW/2+wide/2)*sx,0,w,h*.5);
      e(stand.x,stand.z,.8*stand.r,.36*stand.r,.24,.6); e(L.lamp.x,L.lamp.z,.24,.24,.16,.55); });
    const t=own(new THREE.Mesh(new THREE.PlaneGeometry(wide,depth),multiply(top))); t.rotation.x=-Math.PI/2; t.position.set(0,base+.004,depth/2); t.renderOrder=1; set.add(t);
  }

  /* The sun you can see: for every point of the picture, how much of the light that came through the four panes
     it looks through. Twelve steps along the way are enough, because the steps are shaken. */
  const air=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,
    uniforms:{pane:{value:new THREE.Vector4()},cross:{value:0},ray:{value:new THREE.Vector3()},tint:{value:new THREE.Color("#ffe7ae")},power:{value:0},deep:{value:2.6}},
    vertexShader:"varying vec3 w; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",
    fragmentShader:`varying vec3 w; uniform vec4 pane; uniform float cross,power,deep; uniform vec3 ray,tint;
      float slot(float v,float a,float b,float s){ return smoothstep(a-s,a+s,v)*(1.-smoothstep(b-s,b+s,v)); }
      void main(){ vec3 d=normalize(w-cameraPosition); d/=-d.z; float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), sum=0.;
        for(int i=0;i<12;i++){ float t=(float(i)+n)/12.*deep-(deep-w.z); vec3 p=w+d*t; vec3 o=p-ray*(p.z/ray.z); float s=.05+p.z*.10; vec2 q=o.xy-pane.xy;
          float x=slot(q.x,-pane.z*.5+.1,-.06,s)+slot(q.x,.06,pane.z*.5-.1,s), y=slot(q.y,.13,cross-.06,s)+slot(q.y,cross+.06,pane.w-.1,s); sum+=x*y*smoothstep(.1,1.,p.z)*(1.-smoothstep(1.3,2.6,p.z))*exp(-p.z*.15); }
        gl_FragColor=vec4(tint*(sum/12.*power+(n-.5)/255.),1.); }`.replaceAll("cross","bar_")});
  air.uniforms.bar_=air.uniforms.cross; delete air.uniforms.cross;
  function sunbeams(){ const p=own(new THREE.Mesh(new THREE.PlaneGeometry(L.wide,L.high-L.low),air)); p.userData.own=false; p.position.set(0,(L.high+L.low)/2,L.stand.z-.45*L.stand.r); p.renderOrder=5; // behind the medal: light in front of metal only makes it pale
    set.add(p);
    air.uniforms.pane.value.set(L.pane.x,L.pane.y,L.pane.w,L.pane.h); air.uniforms.bar_.value=L.pane.h*.73; }

  /* Dust. It hangs still until you stir the air. */
  const N=small?26:54, dust={at:new Float32Array(N*3),go:new Float32Array(N*3)}, dustG=new THREE.BufferGeometry(); dustG.setAttribute("position",new THREE.BufferAttribute(dust.at,3)); { const r=dice(5), s=new Float32Array(N); for(let i=0;i<N;i++) s[i]=.4+r()*.9; dustG.setAttribute("big",new THREE.BufferAttribute(s,1)); }
  const dustM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{size:{value:1},tint:{value:new THREE.Color()}},
    vertexShader:"attribute float big; uniform float size; varying float a; void main(){ vec4 q=viewMatrix*vec4(position,1.); a=big; gl_Position=projectionMatrix*q; gl_PointSize=size*big*11./-q.z; }",
    fragmentShader:"uniform vec3 tint; varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(tint*smoothstep(.5,.08,d)*a,1.); }"});
  const dustP=new THREE.Points(dustG,dustM); dustP.frustumCulled=false; dustP.renderOrder=6; scene.add(dustP);
  function sprinkle(){ const r=dice(5); for(let i=0;i<N;i++){ dust.at[i*3]=L.wx+L.side*(r()*4.6-1.6); dust.at[i*3+1]=L.base+.2+r()*3.6; dust.at[i*3+2]=.3+r()*2.2; } dustG.attributes.position.needsUpdate=true; }

  /* ---- the die and what flies off ---- */
  const die=new THREE.Group(); { const prof=[[0,0],[.86,0],[.93,.05],[.95,.12],[.95,.5],[.9,.56],[.62,.62],[.6,.7],[.6,2.6],[.55,2.66],[0,2.66]].map(([a,b])=>new THREE.Vector2(a,b)); const b=new THREE.Mesh(new THREE.LatheGeometry(prof,64),m.steel); b.rotation.x=Math.PI/2; die.add(b);
    const grip=new THREE.InstancedMesh(new THREE.BoxGeometry(.05,.05,1.5),m.steelDark,36), mt=new THREE.Matrix4(); for(let i=0;i<36;i++){ const a=i/36*Math.PI*2; grip.setMatrixAt(i,mt.makeRotationZ(a).setPosition(Math.cos(a)*.6,Math.sin(a)*.6,1.6)); } die.add(grip); die.traverse(o=>{ o.castShadow=true; }); die.visible=false; scene.add(die); }
  // the ring of light Mettle sends out when it strikes one
  const ring=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:paint(256,256,(g,w)=>{ const q=g.createRadialGradient(w/2,w/2,w*.30,w/2,w/2,w*.49); q.addColorStop(0,"rgba(255,236,176,0)"); q.addColorStop(.66,"rgba(255,232,164,.42)"); q.addColorStop(.8,"rgba(255,246,214,1)"); q.addColorStop(1,"rgba(255,220,140,0)"); g.fillStyle=q; g.fillRect(0,0,w,w); }),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false})); ring.visible=false; scene.add(ring);
  const CH=small?12:22, chips=new THREE.InstancedMesh(new THREE.BoxGeometry(.075,.028,.012),new THREE.MeshBasicMaterial({color:0xffcf62,toneMapped:false}),CH), chip=[]; chips.frustumCulled=false; chips.visible=false; scene.add(chips);
  { const r=dice(21); for(let i=0;i<CH;i++){ const a=i/CH*Math.PI*2+r()*.3; chip.push({a,out:3.2+r()*3.6,up:1.2+r()*2.6,fwd:.6+r()*2.4,spin:8+r()*16,s:.6+r()*.9}); } }

  /* Mettle's own ground, before its page is there, with the soft shadow under its medal. It lies behind the medal and
     in front of the room. */
  const system=matchMedia("(prefers-color-scheme:dark)"), rgb=h=>new THREE.Vector3(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{a:{value:new THREE.Vector3()},b:{value:new THREE.Vector3()},shade:{value:new THREE.Vector4()},spot:{value:new THREE.Vector3()},size:{value:new THREE.Vector2(1,1)},depth:{value:0},on:{value:0},set:{value:0},side:{value:new THREE.Vector3()},col:{value:0}},
    vertexShader:"uniform float depth; varying vec2 u; void main(){ u=vec2(position.x*.5+.5,.5-position.y*.5); gl_Position=vec4(position.xy,depth,1.); }",
    fragmentShader:`varying vec2 u; uniform vec3 a,b,spot,side; uniform vec4 shade; uniform vec2 size; uniform float on,set,col; // col: Mettle is a column this wide, 0 for the whole window
      void main(){ vec3 c=mix(a,b,clamp(length((u-vec2(.5,0.))/vec2(1.2,.7)),0.,1.)); vec2 r=vec2(.80,.14)*spot.z, p=u*size-spot.xy; float f=length(p/r), d=f*(f-1.)/max(length(p/(r*r)),1e-4); // how many px a point is outside the ellipse; Mettle blurs its edge by 15
        c=mix(c,shade.rgb,shade.a*set*(1.-smoothstep(-28.,28.,d))); float o=abs(u.x-.5)*size.x-col*.5; if(col>0.&&o>0.) c=mix(side,shade.rgb,shade.a*.13*exp(-o/24.)); float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); gl_FragColor=vec4(c+(n-.5)/255.,on); }`})); ground.frustumCulled=false; ground.renderOrder=9; ground.visible=false; scene.add(ground);
  let shop=null, shopDark=null; const furnishShop=()=>{ if(shopDark===system.matches) return; shopDark=system.matches; shop?.dispose(); shop=studio(R,shopDark); ground.material.uniforms.shade.value.fromArray(METTLE.shade[shopDark?"dark":"light"]); };
  furnishShop(); await breathe();

  /* ---- the camera ---- */
  const look={x:0,y:0,tx:0,ty:0}, shake={t:0,at:0}, aim=new THREE.Vector3(), eyeAt=new THREE.Vector3();
  const isle=await makeIsland({up,room,fits,dialog:document.querySelector(".aloft"),cam,lens,R,look,place:()=>({...L.photo,k:L.k,W:L.W,eye:L.eye}),night:()=>night,render:dt=>{ garden.tick(dt,breeze); R.render(scene,cam); },wake,done:landed}); await breathe();
  // f: the length of the lens in px. py and px: where on the page the eye looks straight ahead. No tilt, so nothing leans.
  function lens(f,py,w,h,px=w/2){ const full=2*Math.max(py,h-py), side=2*Math.max(px,w-px); cam.fov=THREE.MathUtils.radToDeg(2*Math.atan(full/2/f)); cam.aspect=side/full; cam.setViewOffset(side,full,side/2-px,full/2-py,w,h); cam.updateProjectionMatrix(); garden.lens(f*ratio); }
  function frame(){ // the page's own flat wall, seen from one spot
    const {W,H,k,eye}=L; R.setPixelRatio(ratio); R.setSize(W,H,false); dustM.uniforms.size.value=ratio*Math.max(2.4,L.k*.045); cam.near=1; lens(k*D,eye,W,H);
  }

  /* ---- day and night ---- */
  let strike=null, leap=null, night=lit()?0:1, target=night, wearing=-1;
  const C=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),t), sunRay=new THREE.Vector3();
  function light(){
    const n=night, dusk=Math.sin(Math.PI*n), out=ease.sine(part(n,0,.62)), on=ease.out(part(n,.6,.78)), s=L.side;
    m.wall.color.copy(wallTint[0]).lerp(wallTint[1],out); m.wood.color.copy(woodTint[0]).lerp(woodTint[1],out); m.paint.color.copy(paintTint[0]).lerp(paintTint[1],out);
    hemi.color.copy(C("#fff6e4","#7480c8",out)); hemi.groundColor.copy(C("#ffdf9c","#2b2a50",out)); hemi.intensity=mix(2.6,1.25,out);
    front.color.copy(C("#fff1d2","#8b98e6",out)); front.intensity=mix(.8,.42,out);
    // the sun goes down behind the hills, the moon is up when it has gone
    const moon=part(n,.55,1), sunset=part(n,0,.5); sun.color.copy(moon>0?new THREE.Color("#9fb4ff"):C("#fff0cc","#ff8a3c",sunset)); sun.intensity=moon>0?1.5*moon:mix(12,0,ease.in(sunset));
    const rise=moon>0?.95:mix(.92,.34,sunset); sunRay.set(s*2.05,-rise*1.55,1).normalize(); sun.position.copy(sun.target.position).addScaledVector(sunRay,-18);
    air.uniforms.ray.value.copy(sunRay); air.uniforms.tint.value.copy(sun.color); air.uniforms.power.value=moon>0?.07*moon:(small?.5:.66)*(1-ease.in(sunset))+dusk*.02;
    lamp.intensity=on*46; m.globe.emissiveIntensity=on*2.6; L.glow.material.opacity=on*.85; m.plate.emissiveIntensity=out*.55; m.rocker.emissiveIntensity=out*.5; // a switch you can find in the dark
    dustM.uniforms.tint.value.copy(sun.color).multiplyScalar(moon>0?.12*moon:.34*(1-sunset));
    garden.light(out); glass.uniforms.tint.value.copy(C("#dff1ff","#5c6cb4",out)); isle.night(out);
    L.shade.material.opacity=mix(1,.8,out); L.cast.userData.full=mix(1,.55,out); if(!strike) L.cast.material.opacity=L.cast.userData.full; if(L.rock) L.rock.rotation.x=mix(-.16,.16,part(n,.1,.3));
    const w=n<.5?0:1; if(w!==wearing){ wearing=w; for(const x of [m.brass,m.steel,m.steelDark,m.globe,...medal.metals]) x.envMap=seen[w]; }
    pot.wear(seen[w],out); const dip=.35+.65*Math.abs(2*n-1); medal.glow(dip*(w?1.25:1)); m.brass.envMapIntensity=m.steel.envMapIntensity=dip; m.globe.envMapIntensity=.4*dip;
    R.shadowMap.needsUpdate=true;
  }

  /* ---- the medal's rest, and what a hand does to it ---- */
  let near=0, nearTo=0, tip={x:0,y:0}, arrive=null;
  const P=new THREE.Vector3(), hold=new THREE.Vector3(), normal=new THREE.Vector3(), q=new THREE.Vector3();
  function resting(now){
    const e=ease.sine(near), a=medal.pivot; let rock=0, hop=0;
    if(arrive){ const t=(now-arrive.t)/1000; if(t>1.1) arrive=null; else { const d=Math.exp(-4.2*t); rock=Math.sin(t*13)*.09*d; hop=arrive.back?0:0; } }
    a.position.copy(L.rest); a.position.y+=e*.10*L.stand.r+hop; a.position.z+=e*.22*L.stand.r;
    a.rotation.set(L.lean+e*(.10-tip.y*.20),e*tip.x*.42+look.x*.05,rock);
  }

  /* Picked up, turned, struck, turned back. In front the medal is the week so far, silver, as Mettle's first page
     shows it. Its back is blank until the die has been: then it is that week won, in gold. Then it turns once more
     and is silver again exactly where Mettle's own medal stands, with Mettle's page round it. The viewer steps
     sideways with it, in front of the place where it lands, so it is seen straight there, as in the app; the wall
     keeps its place on the page meanwhile. Times in seconds; the die lands at HIT. */
  const HIT=1.06, STOP=.085, GONE=2.94, FLY=[HIT+.82,GONE-STOP-.10], AWAY=7.2;
  function striking(now){
    let t=(now-strike.t)/1000; const s=strike, a=medal.pivot, rad=L.stand.r;
    if(!s.hit&&t>=HIT){ s.hit=true; medal.struck(true); shake.t=1; shake.at=now; chips.visible=true; }
    const past=t-HIT; if(past>0) t=past<STOP?HIT:t-STOP; // everything stops for a blink when it lands
    const lift=ease.io(part(t,.06,.62)), dip=Math.sin(Math.PI*part(t,0,.16))*.05, turn=ease.io(part(t,.14,.92))*Math.PI*3, back=part(t,HIT,HIT+.42), right=ease.io(part(t,HIT+.18,HIT+.58)), go=part(t,...FLY), fly=ease.sine(ease.sine(go)), show=ease.io(part(t,HIT+.20,HIT+.78))*(1-fly); // held to the window for a moment, so the light runs over the gold; it is also the swing before the turn
    // held up in the middle of the page, near enough to see the edge
    const z=AWAY, half=Math.min(L.W,L.H*1.4)/L.k/2*(D-z)/D, size=Math.min(1.12,half*.74/rad); hold.set(mix(L.stand.x*(D-z)/D,0,.72),(s.py-s.h*.47)/L.k*(D-z)/D,z);
    P.copy(s.from).lerp(hold,lift); P.y+=Math.sin(Math.PI*lift)*.35-dip;
    const tilt=mix(0,-.62,ease.sine(part(t,.62,.95)))*(1-right), kick=back>0?Math.exp(-7*back)*Math.sin(back*15)*.75:0;
    a.rotation.set(mix(s.lean,0,lift)+tilt-right*(1-fly)*.17+fly*REST.x,turn-left*.30*show+mix(s.yaw,0,lift)+(back>0?Math.sin(back*9)*.10*Math.exp(-5*back):0)+fly*(Math.PI+REST.y),0);
    normal.set(0,Math.sin(-tilt),Math.cos(tilt));
    P.addScaledVector(normal,-kick*rad); const [bx,by,bw]=s.box, wx=(bx+bw/2-s.w/2)/L.k, wy=(s.py-by-bw/2)/L.k, end=bw/2/SPAN*(D-z)/(D*L.k); P.lerp(q.set(wx,wy,z),fly); a.position.copy(P); a.scale.setScalar(mix(rad*mix(1,size,lift),end,fly)); const r=rad*size;
    s.eye.set(wx*fly,wy*fly); lens(L.k*D,s.py-wy*fly*L.k,s.w,s.h,s.w/2+wx*fly*L.k);
    if(go>0&&!s.home){ s.home=true; medal.visit(shop,shopDark); ground.visible=true; const u=ground.material.uniforms, e=cam.projectionMatrix.elements, g=METTLE.ground.findLast(g=>s.w>=g.from), [a,b,side=a]=g[shopDark?"dark":"light"]; u.a.value.copy(rgb(a)); u.b.value.copy(rgb(b)); u.side.value.copy(rgb(side)); u.col.value=g.col; u.size.value.set(s.w,s.h); u.spot.value.set(bx+bw/2,by+bw*.96,bw/2); u.depth.value=(e[14]-e[10]*(D-4.4))/(D-4.4); }
    if(go>0){ ground.material.uniforms.on.value=ease.sine(part(go,.02,.62)); ground.material.uniforms.set.value=ease.sine(part(go,.6,1)); front.intensity=s.front*(1-part(go,.1,.6)); lamp.intensity=s.lamp*(1-part(go,.1,.6)); }
    // the die: comes down the medal's own axis, leaves faster than you can look at it
    const down=part(t,.76,HIT), upw=ease.out(part(t,HIT,HIT+.34)); die.visible=t>.76&&upw<1; if(die.visible){ const far=t<HIT?(1-ease.in(down))*9:upw*11; die.position.copy(P).addScaledVector(normal,(far+.09)*r); die.scale.setScalar(r*.98); die.quaternion.setFromUnitVectors(q.set(0,0,1),normal); }
    { const c=part(t,HIT,HIT+.42); ring.visible=c>0&&c<1; if(ring.visible){ ring.position.copy(P).addScaledVector(normal,.02*r); ring.quaternion.setFromUnitVectors(q.set(0,0,1),normal); ring.scale.setScalar(r*mix(1,2.5,ease.out(c))); ring.material.opacity=.9*Math.pow(1-c,1.6); } }
    L.cast.material.opacity=(1-lift)*L.cast.userData.full;
    medal.heat(s.hit?Math.exp(-4.6*Math.max(0,t-HIT)):0);
    if(chips.visible){ const c=Math.max(0,t-HIT), mt=new THREE.Matrix4(), e=new THREE.Euler(), k=new THREE.Quaternion(), v=new THREE.Vector3(), o=new THREE.Vector3(), u=new THREE.Vector3(0,normal.z,-normal.y);
      chip.forEach((h,i)=>{ v.copy(hold); v.x+=Math.cos(h.a)*(r+h.out*c*.9); v.addScaledVector(u,Math.sin(h.a)*(r+h.out*c*.9)); v.addScaledVector(normal,h.fwd*c); v.y+=h.up*c-7.5*c*c; e.set(h.spin*c,h.spin*c*.7,h.a); o.setScalar(h.s*r*clamp(1.5-c*1.6,0,1)); chips.setMatrixAt(i,mt.compose(v,k.setFromEuler(e),o)); }); chips.instanceMatrix.needsUpdate=true; if(c>.95) chips.visible=false; }
    R.shadowMap.needsUpdate=true;
  }
  const REST={x:.10,y:-.14}, SPAN=1.035; // how Mettle's medal leans before a hand is near, and the air round it in its picture

  /* Out of the window. It opens, you go over the sill and down along the flowers, past the oak, to an acorn: and
     there Oakling opens, on the same picture. If the room and the app keep different hours, the sun goes up or
     down on the way. Times in seconds. */
  const OUT=3.5, HOLD=.12;
  function takeOff(go){ const top=room.getBoundingClientRect().top; flight={t:performance.now(),py:L.eye+top,from:cam.position.clone(),turn:cam.quaternion.clone(),n:night,to:appDark()?1:0,go,w:L.W,h:innerHeight,spot:pane}; arrive=null; near=nearTo=0; swing=null;
    R.setSize(flight.w,flight.h,false); html.classList.add("flying"); pin(true); garden.plant(2.2); garden.burst(); flight.air=air.uniforms.power.value; }
  function flying(now){ const s=flight, t=(now-s.t)/1000, x=part(t,.16,OUT), p=1-Math.pow(1-Math.pow(x,1.75),2.7);
    L.latch.rotation.z=ease.out(part(t,0,.16))*1.5; open(ease.out(part(t,.10,1.05)));
    const at=garden.fly(p,s.py,s.from); cam.near=.08; cam.position.copy(at.at); cam.rotation.set(at.pitch,-at.yaw,at.roll,"YXZ"); if(t<.8) cam.quaternion.slerp(s.turn,1-ease.io(t/.8)); lens(at.f,at.py,s.w,s.h);
    air.uniforms.power.value=s.air*(1-part(t,.2,.75)); garden.light(mix(s.n,s.to,ease.sine(part(t,.9,OUT-.55))));
    const inside=at.at.z>-1.6; if(set.visible!==inside){ set.visible=medal.pivot.visible=dustP.visible=inside; } if(inside&&t<1.1) R.shadowMap.needsUpdate=true;
  }
  /* The pot (pot.js). By itself it plays its round, and a hand near it makes the gourd and the slimes look up. Touched,
     the gourd shoots, and what it hits comes at you and sticks to the glass. That is the last picture: in the game
     it slides down again (front/way-back.html), and there is the isle. */
  let potTime=2.2, called=0, calledTo=0;
  function potted(now,dt){ potTime+=dt*breeze; called+=(calledTo-called)*(1-Math.exp(-dt*7));
    if(leap) pot.leap((now-leap.t)/1000,leap.glass); else pot.at(potTime,1,called);
    pot.shadow().forEach((s,i)=>{ const o=L.blobs[i], u=L.pot.u, up=1/(1+2.2*Math.max(0,s.y)); o.visible=s.x<L.pot.reach+.2&&up>.25; o.position.set(L.pot.x+s.x*u,L.pot.y+.007,L.pot.z+s.z*u); o.scale.set(3.1*s.r*u*(2-up),2.5*s.r*u*(2-up),1); o.material.opacity=up; }); }
  function jump(go){ const w=L.W, h=innerHeight, py=L.eye+room.getBoundingClientRect().top, f=L.k*D, far=4; // far: how near your eyes the glass is
    const wide=w/2/f, high=Math.max(py,h-py)/f, size=far*1.4*Math.hypot(wide/.55,h/2/f/.33), u=L.pot.u;
    leap={t:performance.now(),go,spot:jar,w,h,glass:{x:-L.pot.x/u,y:((py-h/2)/f*far-L.pot.y)/u,z:(D-far-L.pot.z)/u,s:size/u,face:Math.min(w,h*1.2)*.84/f/(.1875*size)}}; arrive=null; near=nearTo=calledTo=0;
    html.classList.add("leaping"); pin(true); R.setSize(w,h,false); lens(f,py,w,h); cancelAnimationFrame(raf); raf=0; last=0; easy=false; hand=performance.now(); tick(hand); }
  /* The last picture, for the app to start from (front/way-back.html). box: the place in it that is the app's own. */
  function shot(s,box,dark){ const c=document.createElement("canvas"), k=Math.min(1,1500/s.w,(1.6*s.w)/canvas.width); c.width=Math.round(canvas.width*k); c.height=Math.round(canvas.height*k); c.getContext("2d").drawImage(canvas,0,0,c.width,c.height); return {at:Date.now(),w:s.w,h:s.h,box,dark,pic:c.toDataURL("image/jpeg",.92)}; }
  const open=a=>{ for(const g of L.leaves) g.rotation.y=-g.userData.s*a*1.47; };

  /* ---- drawing ---- */
  let on=false, seenNow=true, last=0, raf=0, slow=[], stir=0, breeze=1, hand=0, easy=false, rested=false, halted=false; const LULL=40, spot=$(".medal"), pane=$(".window"), card=$(".postcard"), jar=$(".pot"), dial=$(".switch"), v=new THREE.Vector3(), ray=new THREE.Ray();
  // what you press stays on what you see, however far you lean
  const follow=(e,at,x,y)=>{ v.copy(at).project(cam); e.style.transform=`translate(${((v.x+1)/2*L.W-x).toFixed(1)}px,${((1-v.y)/2*L.H-y).toFixed(1)}px)`; };
  const hole={}, nook={}; // where the opening and the pot are on the page now, counted from below
  function around(to,x0,x1,y0,y1,z0,z1){ let a=1e9,b=1e9,c=-1e9,d=-1e9; for(const x of [x0,x1]) for(const y of [y0,y1]) for(const z of [z0,z1]){ v.set(x,y,z).project(cam); const X=(v.x+1)/2*L.W, Y=(v.y+1)/2*L.H; a=Math.min(a,X); b=Math.min(b,Y); c=Math.max(c,X); d=Math.max(d,Y); } to.x=Math.max(0,Math.floor(a)-2); to.y=Math.max(0,Math.floor(b)-2); to.w=Math.ceil(c)+2-to.x; to.h=Math.ceil(d)+2-to.y; }
  function opening(){ const p=L.pane, q=L.pot, u=q.u; around(hole,p.x-p.w/2,p.x+p.w/2,p.y,p.y+p.h,0,-WALL); around(nook,q.x-1.15*u,q.x+(q.reach+.5)*u,q.y-.02,q.y+2.6*u,q.z-.9*u,q.z+1.0*u); }
  function wake(){ hand=performance.now(); easy=false; if(on&&seenNow&&!raf&&!document.hidden){ last=0; raf=requestAnimationFrame(tick); } }
  function tick(now){
    raf=0; if(easy&&last&&now-last<24){ raf=requestAnimationFrame(tick); return; } // a breeze needs only half the frames
    const past=last?Math.min(.3,(now-last)/1000):1/60, dt=Math.min(.05,past); if(last&&!easy) watch(now-last); last=now;
    if(isle.on){ isle.watch(past*1000); isle.step(dt); if(isle.on&&!document.hidden) raf||=requestAnimationFrame(tick); return; }
    const f=1-Math.exp(-dt*6.5); look.x+=(look.tx-look.x)*f; look.y+=(look.ty-look.y)*f; near+=(nearTo-near)*(1-Math.exp(-dt*9));
    if(night!==target){ night=target>night?Math.min(target,night+dt/1.05):Math.max(target,night-dt/.8); light(); }
    if(strike) striking(now); else if(!flight) resting(now);
    if(!flight) potted(now,dt);
    breeze+=(((halted||now-hand>LULL*1000)&&!strike&&!flight&&!leap?0:1)-breeze)*(1-Math.exp(-dt*(breeze<.5?1.6:.9))); if(breeze<.02) breeze=0;
    if(swing!==null){ const t=(now-swing)/900; open(.42*(1-ease.io(clamp(t,0,1)))); L.latch.rotation.z=1.5*(1-part(t,.8,1)); R.shadowMap.needsUpdate=true; if(t>1) swing=null; }
    // look round: the viewer steps a little aside, the eyes stay on the middle of the wall
    let sx=0,sy=0,sr=0; if(shake.t>0){ const e=Math.max(0,1-(now-shake.at)/520), a=e*e, w=(now-shake.at)/1000; sx=Math.sin(w*83)*.16*a; sy=Math.sin(w*97+1)*.20*a; sr=Math.sin(w*61)*.012*a; if(!e) shake.t=0; }
    const act=strike??leap, calm=act?1-ease.io(part((now-act.t)/1000,0,.6)):1; eyeAt.set(look.x*2.3*calm+sx,look.y*.95*calm+sy,D); aim.set(look.x*.32*calm+sx*.4,look.y*.12*calm+sy*.4,0); if(flight) flying(now); else { cam.position.copy(eyeAt); cam.up.set(sr,1,0); cam.lookAt(aim); if(strike){ cam.position.x+=strike.eye.x; cam.position.y+=strike.eye.y; } }
    garden.mixUp(); garden.tick(flight?past:dt,breeze); // in flight by the clock on the wall: on a slow device, too, the acorn is up when you land
    // stirred air settles
    if(stir>.002){ const r=dust.go; for(let i=0;i<N;i++){ const j=i*3, ph=i*2.399; dust.at[j]+=(r[j]+Math.sin(now*.0007+ph)*.05*stir)*dt; dust.at[j+1]+=(r[j+1]+Math.cos(now*.0006+ph)*.05*stir-.008*stir)*dt; for(let c=0;c<3;c++) r[j+c]*=1-dt*1.1; if(dust.at[j+1]<L.base+.05) dust.at[j+1]+=3.6; } stir*=Math.exp(-past*1.1); dustG.attributes.position.needsUpdate=true; }
    if(near>.001||strike||arrive) R.shadowMap.needsUpdate=true;
    lamp.shadow.needsUpdate=R.shadowMap.needsUpdate&&night>.5; // by day it is off, and its shadow is the dearest thing in the room
    const lively=!strike&&!flight&&!leap&&isle.inFrame(dt);
    // only the garden and the pot move: only the window and the pot are drawn again
    if(easy&&rested){ R.setScissorTest(true); for(const h of [hole,nook]){ R.setScissor(h.x,h.y,h.w,h.h); R.render(scene,cam); } R.setScissorTest(false); }
    else { R.render(scene,cam); if(easy) opening(); } rested=easy;
    if(flight&&!flight.gone&&now-flight.t>=(OUT+HOLD)*1000){ flight.gone=true; const b=garden.box; flight.go(shot(flight,[b.x,b.y,b.w,b.h],!!flight.to)); }
    if(strike&&!strike.gone&&now-strike.t>=GONE*1000){ strike.gone=true; const [x,y,w]=strike.box; strike.go(shot(strike,[x,y,w,w],shopDark)); }
    if(leap&&!leap.gone&&now-leap.t>=(pot.STUCK+.22)*1000){ leap.gone=true; leap.go(shot(leap,[0,0,leap.w,leap.h])); }
    if(!strike&&!flight&&!leap){ follow(jar,L.pot.mid,L.pt.x+L.pt.w/2,L.pt.y+L.pt.h/2); follow(spot,L.rest,L.med.x+L.med.w/2,L.med.y+L.med.h*.46); if(L.rock) follow(dial,L.rock.position,L.sw.x+L.sw.w/2,L.sw.y+L.sw.h/2); }
    const busy=strike&&!strike.gone||leap&&!leap.gone||flight||lively||swing!==null||arrive||shake.t>0||night!==target||Math.abs(look.tx-look.x)+Math.abs(look.ty-look.y)>.0015||Math.abs(nearTo-near)>.002||Math.abs(calledTo-called)>.002||stir>.03;
    if(!busy&&!easy){ look.x=look.tx; look.y=look.ty; near=nearTo; called=calledTo; stir=0; rested=false; } easy=!busy; if((busy||!strike&&!leap&&(breeze>0||garden.flying))&&seenNow&&!document.hidden) raf=requestAnimationFrame(tick);
  }
  /* A slow device shows less before it stutters: fewer pixels first, then no moving shadow, then the drawing. */
  let given=0;
  function watch(ms){ if(ms>400||document.hidden) return; slow.push(ms); if(slow.length<24) return; const mid=slow.sort((a,b)=>a-b)[12]; slow=[]; if(mid<24||strike||flight||leap) return;
    given++; if(ratio>1){ ratio=Math.max(1,ratio-.5); frame(); } else if(lamp.castShadow){ lamp.castShadow=false; } else if(mid>55&&given>3){ html.dataset.drawn="too slow: "+Math.round(mid)+" ms a picture"; end(); } }

  /* ---- hands ---- */
  function point(x,y){ const b=room.getBoundingClientRect(), nx=clamp((x-b.left)/b.width*2-1,-1,1), ny=clamp((y-b.top)/Math.min(b.height,innerHeight)*2-1,-1,1); const dx=nx-look.tx, dy=-ny-look.ty; look.tx=nx; look.ty=-ny;
    const g=Math.min(.6,Math.hypot(dx,dy)); if(g>.01){ stir=Math.min(1,stir+g*1.4); for(let i=0;i<N;i++){ const j=i*3; dust.go[j]+=dx*(.35+.5*(i%5)/5); dust.go[j+1]+=dy*(.3+.4*(i%3)/3); dust.go[j+2]+=dx*.1*((i%7)/3.5-1); } }
    const c=spot.getBoundingClientRect(); tip.x=clamp((x-c.left)/c.width*2-1,-1.2,1.2); tip.y=clamp((y-c.top)/c.height*2-1,-1.2,1.2);
    const w=pane.getBoundingClientRect(); if(x>w.left&&x<w.right&&y>w.top&&y<w.bottom){ v.set((x-b.left)/L.W*2-1,1-(y-b.top)/L.H*2,.5).unproject(cam); ray.origin.copy(cam.position); ray.direction.copy(v).sub(cam.position).normalize(); garden.touch(ray,g*2.4); }
    const f=card.getBoundingClientRect(); if(x>f.left-70&&x<f.right+70&&y>f.top-70&&y<f.bottom+70) isle.near(); // nearly touched
    wake(); }
  let held=null, flight=null, swing=null;
  const away=new AbortController(), on_=(e,n,f,o)=>e.addEventListener(n,f,{signal:away.signal,...o});
  on_(room,"pointermove",e=>{ if(under()) return; if(e.pointerType==="mouse") point(e.clientX,e.clientY); else if(held){ look.tx=clamp(held.lx-(e.clientX-held.x)/L.W*2.2,-1,1); look.ty=clamp(held.ly+(e.clientY-held.y)/L.H*1.4,-1,1); stir=Math.min(1,stir+.05); wake(); } });
  on_(room,"pointerdown",e=>{ if(e.pointerType!=="mouse") held={x:e.clientX,y:e.clientY,lx:look.tx,ly:look.ty}; });
  for(const n of ["pointerup","pointercancel"]) on_(window,n,e=>{ if(e.pointerType!=="mouse"&&held){ held=null; look.tx=look.ty=0; nearTo=calledTo=0; wake(); } });
  on_(room,"pointerleave",e=>{ if(e.pointerType==="mouse"&&!under()){ look.tx=look.ty=0; wake(); } });
  for(const e of [spot,$(".mettle .btn")]){ on_(e,"pointerenter",()=>{ if(strike) return; if(e!==spot){ tip.x=0; tip.y=0; } nearTo=1; wake(); }); on_(e,"pointerleave",()=>{ nearTo=0; wake(); }); }
  on_(card,"pointerenter",e=>{ if(e.pointerType==="mouse") isle.hover(true); }); on_(card,"pointerleave",()=>isle.hover(false)); for(const n of ["pointerdown","focus"]) on_(card,n,()=>isle.near());
  for(const e of [jar,$(".overgrowth .btn")]){ on_(e,"pointerenter",()=>{ soon(jar.href); if(under()) return; calledTo=1; wake(); }); on_(e,"pointerleave",()=>{ calledTo=0; wake(); }); }
  for(const e of [spot,pane,card,jar]) on_(e,"dragstart",e=>e.preventDefault());
  for(const e of [pane,$(".oakling .btn")]) on_(e,"pointerenter",()=>soon(pane.href));

  /* Touching the medal. Any other way to open a link (a new tab, the keyboard's button) stays a link. */
  const plain=e=>e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey, under=()=>strike??flight??leap;
  const now_=()=>{ const a=under(); if(a&&!a.gone){ a.gone=true; leave(a.spot.href); } };
  on_(spot,"click",e=>{ if(plain(e)) return; e.preventDefault(); if(under()) return now_(); soon(spot.href);
    medal.struck(false); furnishShop(); const w=L.W, h=innerHeight, box=medalBox(w,h); strike={t:performance.now(),spot,go:view=>leave(spot.href,view),from:medal.pivot.position.clone(),lean:medal.pivot.rotation.x,yaw:medal.pivot.rotation.y,w,h,py:L.eye+room.getBoundingClientRect().top,box,eye:new THREE.Vector2(),front:front.intensity,lamp:lamp.intensity}; arrive=null;
    html.classList.add("striking"); pin(true); R.setSize(w,h,false); cancelAnimationFrame(raf); raf=0; last=0; easy=false; hand=performance.now(); tick(hand); });
  on_(pane,"click",e=>{ if(plain(e)) return; e.preventDefault(); if(under()) return now_(); soon(pane.href); takeOff(view=>leave(pane.href,view)); hand=performance.now(); cancelAnimationFrame(raf); raf=0; last=0; easy=false; tick(performance.now()); });
  on_(jar,"click",e=>{ if(plain(e)) return; e.preventDefault(); if(under()) return now_(); soon(jar.href); jump(view=>leave(jar.href,view)); });
  on_(card,"click",e=>{ if(plain(e)) return; e.preventDefault(); if(under()||isle.on) return; html.classList.add("flying"); arrive=swing=null; near=nearTo=0; isle.go(); cancelAnimationFrame(raf); raf=0; last=0; easy=false; tick(performance.now()); });
  // a second touch, anywhere, or Escape, means "just open it"
  on_(document,"click",e=>{ const a=under(); if(a&&!a.gone&&performance.now()-a.t>150&&!a.spot.contains(e.target)){ e.preventDefault(); now_(); } },{capture:true});
  on_(document,"keydown",e=>{ if(e.key==="Escape"&&under()){ e.preventDefault(); now_(); } });
  const stay=e=>e.preventDefault(), pin=on=>{ for(const n of ["wheel","touchmove"]) document[on?"addEventListener":"removeEventListener"](n,stay,{passive:false}); }; // the page does not slide away under a flight

  /* Back from the island: the room as it was. */
  function landed(){ html.classList.remove("flying"); look.x=look.y=look.tx=look.ty=0; if(!relay()) frame(); light(); hand=performance.now(); easy=rested=false; if(!raf) wake(); }
  function settle(back){ if(isle.on) return wake(); const home=flight, was=strike, hit=leap; strike=flight=leap=null; called=calledTo=0; pin(false); if(hit){ html.classList.remove("leaping"); pot.home(); frame(); } if(was){ medal.home(); ground.visible=false; wearing=-1; light(); frame(); }
    if(home){ html.classList.remove("flying"); set.visible=medal.pivot.visible=dustP.visible=true; L.latch.rotation.z=0; open(0); garden.home(); light(); frame(); swing=performance.now(); }
    near=nearTo=0; held=null; die.visible=chips.visible=ring.visible=false; L.cast.material.opacity=L.cast.userData.full; shake.t=0; medal.struck(false); medal.heat(0); look.x=look.y=look.tx=look.ty=0; medal.pivot.scale.setScalar(L.stand.r); html.classList.remove("striking"); arrive={t:performance.now(),back}; R.shadowMap.needsUpdate=true; wake(); }

  let size=""; // the only way to a new layout: for a page that is really there, and has another size than before
  function relay(){ const s=room.clientWidth+"x"+room.offsetHeight; if(s===size||!fits()) return false; size=s; furnish(); frame(); sprinkle(); wearing=-1; light(); medal.pivot.scale.setScalar(L.stand.r); return true; }
  const resized=new ResizeObserver(()=>{ if(!under()&&!isle.on&&relay()) wake(); });
  const visible=new IntersectionObserver(([e])=>{ seenNow=e.isIntersecting; if(seenNow) wake(); });
  function end(){ on=false; pin(false); isle.end(); told(false); cancelAnimationFrame(raf); away.abort(); resized.disconnect(); visible.disconnect(); html.classList.remove("built3d","striking","flying","leaping"); spot.style.transform=dial.style.transform=jar.style.transform=""; canvas.remove(); R.dispose(); }
  on_(canvas,"webglcontextlost",e=>{ e.preventDefault(); html.dataset.drawn="the graphics card stopped"; end(); }); on_(document,"visibilitychange",wake);
  on_(window,"pageshow",e=>{ if(e.persisted) settle(true); });
  // in the flat page the frame repeats the link below it; here it does more than the link, so everyone gets to it
  function told(yes){ if(yes){ card.removeAttribute("aria-hidden"); card.setAttribute("role","button"); card.setAttribute("aria-label",card.dataset.fly); card.tabIndex=0; } else { card.setAttribute("aria-hidden","true"); card.removeAttribute("role"); card.removeAttribute("aria-label"); card.tabIndex=-1; } }
  const still=matchMedia("(prefers-reduced-motion:reduce)"); on_(still,"change",()=>still.matches&&end());

  /* Everything is prepared before anything is shown, so the first touch finds it ready. */
  await present(); relay(); resting(performance.now()); potted(performance.now(),0); pot.shown(true); die.visible=chips.visible=ring.visible=ground.visible=true; medal.struck(true); medal.all(true); medal.heat(.5); garden.showAll(true); cam.position.set(0,0,D); cam.lookAt(0,0,0);
  room.prepend(canvas); await breathe(); await R.compileAsync(scene,cam);
  // a graphics card does most of its preparing when it first draws a thing: so a few things at a time, unseen
  { const all=[]; scene.traverse(o=>{ if(o.isMesh||o.isPoints||o.isSprite) all.push(o); }); for(const o of all) o.layers.disableAll(); for(let i=0;i<all.length;i+=3){ for(const o of all.slice(i,i+3)) o.layers.enable(0); await breathe(); R.shadowMap.needsUpdate=lamp.shadow.needsUpdate=true; R.render(scene,cam); } } die.visible=chips.visible=ring.visible=ground.visible=false; medal.struck(false); medal.all(false); medal.heat(0);
  on=true; R.shadowMap.needsUpdate=true; tick(performance.now()); resized.observe(room); visible.observe(canvas);
  return {show(){ html.classList.add("built3d"); told(true); arrive={t:performance.now()}; stir=.4; wake(); }, light(){ target=lit()?0:1; wake(); }, still(on){ halted=on; wake(); }, end, stats:()=>({...R.info.render,ratio,programs:R.info.programs?.length,breeze,easy,waiting:garden.waiting,flight:!!flight,isle:isle.stats()})};
}
