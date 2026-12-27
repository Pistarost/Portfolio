/* The garden outside the window. It is Oakling's own garden (GardenScene.tsx and field.ts in its repository):
   the same shapes, the same colours, the same rule for what is how far away. Oakling draws it flat; here every
   plant is a cut-out standing at its real distance, so you can fly through it.

   Two gardens lie one behind the other. The near one, seen from the room, is what a year of words looks like: rows of
   flowers in front, and behind them drifts, bands of one colour each. Come near, and a drift opens into its flowers.
   Behind its oak is the one you get on your first day: an acorn, fourteen seeds, a path. The flight ends where
   that one looks exactly as Oakling draws it on the screen it opens with.

   Units are the room's. U is one unit of Oakling's drawings. */
import * as THREE from "three";
import OAKLING from "./oakling.json"; // read off the running app by tools/renew.mjs

const U=1/50, GROUND=-4.4, FIELD=[-7.6,-36.4], OAK=-38, EYE=16;
const mix=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp, part=(t,a,b)=>clamp((t-a)/(b-a),0,1), sine=t=>.5-.5*Math.cos(Math.PI*t), TAU=Math.PI*2;
const dice=seed=>()=>{ seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };

/* ---- colours: Oakling's globals.css, day and night, as lightness, chroma and hue ---- */
const TINT=OAKLING.tint;
function rgb(l,c,h){ l/=100; const a=c*Math.cos(h*Math.PI/180), b=c*Math.sin(h*Math.PI/180), L=(l+.3963377774*a+.2158037573*b)**3, M=(l-.1055613458*a-.0638541728*b)**3, S=(l-.0894841775*a-1.2914855480*b)**3;
  return [4.0767416621*L-3.3077115913*M+.2309699292*S,-1.2684380046*L+2.6097574011*M-.3413193965*S,-.0041960863*L-.7034186147*M+1.7076147010*S].map(v=>clamp(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055,0,1)); }
const tint=(n,night)=>{ const t=TINT[n]; return night?rgb(t[3],t[4],t[5]):rgb(t[0],t[1],t[2]); };
/* A drift is its flower's colour with some of the meadow in it, mixed as Oakling's style sheet mixes it. */
const DRIFTS=[["yellow",1,.84],["coral",0,.77],["pale",2,.70],["yellow",1,.62]];
const drifted=(n,share,night)=>{ const lab=t=>{ const [l,c,h]=night?t.slice(3):t, a=h*Math.PI/180; return [l,c*Math.cos(a),c*Math.sin(a)]; }, p=lab(TINT[n]), m=lab(TINT.meadow1), [l,a,b]=p.map((v,i)=>mix(m[i],v,share)); return rgb(l,Math.hypot(a,b),Math.atan2(b,a)*180/Math.PI); };
const vec=(n,night)=>new THREE.Vector3(...tint(n,night));

/* ---- the drawing kit: Oakling's paths, painted onto one sheet ---- */
const draw=(g,d,fill,stroke,w)=>{ const p=new Path2D(d); if(fill){ g.fillStyle=fill; g.fill(p); } if(stroke){ g.strokeStyle=stroke; g.lineWidth=w; g.stroke(p); } };
const put=(g,x,y,rot,s,f)=>{ g.save(); g.translate(x,y); g.rotate(rot*Math.PI/180); g.scale(s,s); f(); g.restore(); };
const disc=(g,x,y,r,fill,stroke,w)=>{ g.beginPath(); g.arc(x,y,r,0,7); if(fill){ g.fillStyle=fill; g.fill(); } if(stroke){ g.strokeStyle=stroke; g.lineWidth=w; g.stroke(); } };
const oval=(g,x,y,a,b,fill,stroke,w,rot=0)=>{ g.beginPath(); g.ellipse(x,y,a,b,rot,0,7); g.fillStyle=fill; g.fill(); if(stroke){ g.strokeStyle=stroke; g.lineWidth=w; g.stroke(); } };
const stem=(g,c,h,w)=>{ const d=`M0 0c-.6-${h*.4} .6-${h*.7} 0-${h}`; draw(g,d,null,c.ink,w+2.6); draw(g,d,null,c.moss,w); };
const leaf=(g,c,x,y,rot,s,fill=c.leaf)=>put(g,x,y,rot,s,()=>{ draw(g,"M0 0C-3-1-6-2-5.5-5.5-8.5-6.5-8.5-10-5.5-11-8.5-13-6.5-17-3.2-16.2-3.4-19.5-1.2-22 0-22.5 1.2-22 3.4-19.5 3.2-16.2 6.5-17 8.5-13 5.5-11 8.5-10 8.5-6.5 5.5-5.5 6-2 3-1 0 0Z",fill,c.ink,1.8/s); g.globalAlpha=.45; draw(g,"M0 0V-18",null,c.ink,1.8/s); g.globalAlpha=1; });
const acorn=(g,c,x,y,s)=>put(g,x,y,0,s,()=>{ const w=1.6/s; draw(g,"M-4.2-1h8.4c.4 1.2.6 2.3.6 3.3 0 3-2.2 5.4-4.4 6.4-.3.2-.7.2-1 0C-2.8 7.7-4.8 5.3-4.8 2.3c0-1 .2-2.1.6-3.3z",c.gold,c.ink,w); draw(g,"M0-7c3.9 0 7 1.6 7 3.4 0 1.3-.7 2.3-1.7 2.8H-5.3C-6.3-1.3-7-2.3-7-3.6-7-5.4-3.9-7 0-7z",c.wood,c.ink,w); draw(g,"M0-7v-2.6",null,c.ink,w); });
const KINDS=[["bloom","coral"],["tulip","yellow"],["daisy","pale"],["spike","violet"],["bloom","pink"],["tulip","red"],["daisy","lilac"],["spike","blue"]];
function blossom(g,c,kind,fill){ const k=1.5;
  if(kind==="tulip") return draw(g,"M-6.5 1C-7.5-5-6-8-5-10l3.2 3.6L0-11l1.8 4.6L5-10c1 2 2.5 5 1.5 11C5 5-5 5-6.5 1z",fill,c.ink,k);
  if(kind==="daisy"){ for(let i=0;i<8;i++) put(g,0,0,i*45,1,()=>oval(g,0,-5.6,2.7,4.5,fill,c.ink,k*.8)); return disc(g,0,0,3.4,c.gold,c.ink,k); }
  if(kind==="spike"){ for(const [x,y,r] of [[0,5,4],[-3.2,0,3.7],[3.2,-1,3.7],[-1.8,-6,3.1],[2,-8,2.7],[0,-12.5,2.1]]) disc(g,x,y,r,fill,c.ink,k*.8); return; }
  for(let i=0;i<5;i++){ const a=i/5*TAU-Math.PI/2; disc(g,Math.cos(a)*5.4,Math.sin(a)*5.4,4.4,fill,c.ink,k); } disc(g,0,0,3.3,c.gold,c.ink,k); }
const CROWN=[[100,92,22],[84,104,16],[116,104,16],[100,112,14]]; // the oak after a year of lessons: its fourth stage of seven
/* name: how far the drawing reaches from its foot (left, right, below, above), how many pixels a unit gets, the drawing */
const CELLS={
  ...Object.fromEntries(KINDS.map(([kind,fill],i)=>["flower"+i,[14,14,3,45,6,(g,c)=>{ stem(g,c,21,2.4); leaf(g,c,0,-5,i%2?-62:62,.42); put(g,0,-24.5,0,1.12,()=>blossom(g,c,kind,c[fill])); }]])),
  oak:[45,45,5,111,4.4,(g,c)=>{ oval(g,0,0,43,3.4,c.shade); g.translate(-100,-177); draw(g,"M97 178c1-18 1-42 0-66h6c-1 24-1 48 0 66z",c.wood,c.ink,2.4);
    for(const [x,y,r] of CROWN) disc(g,x,y,r,c.ink,c.ink,5); for(const [x,y,r] of CROWN) disc(g,x,y,r,c.leaf); g.globalAlpha=.3; disc(g,94,86,9,c.white); g.globalAlpha=1; draw(g,"M95 105c2-4 6-6 10-6",null,c.moss,2.4); }],
  acorn:[34,34,5,38,6,(g,c)=>{ oval(g,0,0,16,3.4,c.shade); g.translate(-100,-177); draw(g,"M78 176c6-14 38-14 44 0z",c.wood,c.ink,2.4); acorn(g,c,100,164,1.6); }],
  sprout:[15,15,2,28,6,(g,c)=>{ stem(g,c,13,2.4); leaf(g,c,0,-11,-52,.55); leaf(g,c,0,-11,50,.6); }],
  seed:[11,11,2,9,6,(g,c)=>{ draw(g,"M-9 0c2-7 16-7 18 0z",c.wood,c.ink,1.8); oval(g,0,-5.4,2.8,1.9,c.sand,c.ink,1.8); }],
  // a piece of a drift: heads of flowers along its upper edge
  ...Object.fromEntries(DRIFTS.map((_,i)=>["drift"+i,[25,25,3,21,3,(g,c)=>{ g.fillStyle=c["drift"+i]; g.beginPath(); g.moveTo(-25,3); g.lineTo(-25,-13); let x=-25; for(const [w,y] of [[11,-14.5],[14,-13],[9,-14],[16,-13]]){ const m=x+w/2; g.quadraticCurveTo(x+w*.1,-13-w*.52,m,-13.5-w*.42); x+=w; g.quadraticCurveTo(x-w*.1,-13-w*.52,x,y); } g.lineTo(25,3); g.fill(); }]])),
  ...Object.fromEntries(DRIFTS.map((_,i)=>["end"+i,[25,25,3,21,3,(g,c)=>{ g.fillStyle=c["drift"+i]; g.beginPath(); g.moveTo(-25,3); g.lineTo(-25,-13); g.quadraticCurveTo(-24,-18.5,-17,-18); g.quadraticCurveTo(-10,-17.5,-9,-13); g.quadraticCurveTo(-6,-16.5,2,-14.5); g.quadraticCurveTo(9,-13,10,-8.5); g.quadraticCurveTo(19,-9,20,-2); g.quadraticCurveTo(23,-1,23,3); g.fill(); }]])), // and its end by the path
  tuft:[9,9,2,14,6,(g,c)=>draw(g,"M-4 0l-3-9M0 0l.5-12M4 0l3-8",null,c.tuft,2.4)],
  fern:[19,18,2,28,5,(g,c)=>{ draw(g,"M0 0c-3-8-9-13-17-13 1 4 3 6 6 7-2 0-3 1-4 2 5 4 10 5 15 4z",c.moss,c.ink,1.6); draw(g,"M0 0c3-8 9-12 16-11-1 4-3 5-6 6 2 0 3 1 4 2-4 4-9 4-14 3z",c.moss,c.ink,1.6); draw(g,"M0 0c-5-8-5-17 0-26 5 9 5 18 0 26z",c.leaf,c.ink,1.6); }],
  mushroom:[13,13,2,23,5,(g,c)=>{ draw(g,"M-3.5 0c1-4 1-7 .5-10h6c-.5 3-.5 6 .5 10z",c.cream,c.ink,1.6); draw(g,"M-10.5-9c0-7 5-11.5 10.5-11.5S10.5-16 10.5-9c-4 2.5-17 2.5-21 0z",c.berry,c.ink,1.6); disc(g,-4,-14,1.9,c.white); disc(g,3.5,-16.5,1.5,c.white); disc(g,5,-11.5,1.7,c.white); }],
  stone:[14,14,2,14,5,(g,c)=>{ draw(g,"M-12 0c-1-6 3-11 9-11s14 4 14 11z",c.stone,c.ink,1.6); draw(g,"M-9.5-7c2-3 4-4 6.5-4s6 1 8.5 3c-2 2-4 0-6 1.5s-5-1.5-9-.5z",c.leaf,c.ink,1.6); }],
  sun:[42,42,42,42,2.4,(g,c)=>{ g.globalAlpha=.22; disc(g,0,0,40,c.sun); g.globalAlpha=1; disc(g,0,0,23,c.sun); }],
  moon:[54,54,54,54,2,(g,c)=>{ g.globalAlpha=.05; disc(g,0,0,52,c.moon); g.globalAlpha=.08; disc(g,0,0,35,c.moon); g.globalAlpha=1; disc(g,0,0,20,c.moon); g.globalAlpha=.13; disc(g,-6,-4,4.5,c.sky1); disc(g,7,5,3,c.sky1); disc(g,3,-10,2,c.sky1); g.globalAlpha=1; }],
  cloud:[34,36,15,22,4.4,(g,c)=>{ disc(g,-16,2,10,c.cloud); disc(g,0,-5,15,c.cloud); disc(g,17,1,11,c.cloud); g.beginPath(); g.roundRect(-26,1,54,11,5.5); g.fill(); }],
  dot:[3,3,3,3,8,(g,c)=>disc(g,0,0,1,c.moon)],
  // the bee is mine: the one thing out there that Oakling does not draw
  ...Object.fromEntries([0,1].map(up=>["bee"+up,[15,14,10,18,7,(g,c)=>{ const wing=(x,rot)=>put(g,x,-4,rot,1,()=>{ g.globalAlpha=.82; oval(g,0,-6.4,3.5,6.6,c.white); g.globalAlpha=1; g.beginPath(); g.ellipse(0,-6.4,3.5,6.6,0,0,7); g.strokeStyle=c.line; g.lineWidth=1.3; g.stroke(); });
    draw(g,"M9-2.500l4-3.500M9.500-1l4.500-1.500",null,c.line,1.2); wing(-2.5,up?-34:-96); oval(g,0,0,9.6,6.2,c.gold,c.line,1.6); g.save(); g.beginPath(); g.ellipse(0,0,9.6,6.2,0,0,7); g.clip(); draw(g,"M-5.500-8v16M-.500-8v16",null,c.line,2.9); disc(g,9.4,-.4,4.7,c.line); g.restore(); wing(1.5,up?-6:-74); }]])),
};
const W=2048, H=1024;
const PLACES=(()=>{ const out={}, all=Object.entries(CELLS).map(([n,[l,r,b,t,k]])=>({n,w:Math.ceil((l+r)*k)+8,h:Math.ceil((b+t)*k)+8})).sort((a,b)=>b.h-a.h); let x=0,y=0,row=0;
  for(const c of all){ if(x+c.w>W){ x=0; y+=row; row=0; } out[c.n]={x:x+4,y:y+4,w:c.w-8,h:c.h-8}; x+=c.w; row=Math.max(row,c.h); } if(y+row>H) throw new Error("The garden's sheet is full"); return out; })();
async function sheet(night,q,breathe){ const cv=document.createElement("canvas"); cv.width=W*q; cv.height=H*q; const g=cv.getContext("2d"), css=v=>`rgb(${v.map(v=>Math.round(v*255)).join()})`, c=Object.fromEntries(Object.keys(TINT).map(n=>[n,css(tint(n,night))])); c.ink="transparent"; // nothing that grows has an outline
  DRIFTS.forEach(([n,,share],i)=>{ c["drift"+i]=css(drifted(n,share,night)); });
  let many=0; for(const [n,[l,,,t,k,f]] of Object.entries(CELLS)){ if(many++%5===4) await breathe(); const p=PLACES[n]; g.save(); g.scale(q,q); g.beginPath(); g.rect(p.x-2,p.y-2,p.w+4,p.h+4); g.clip(); g.translate(p.x+l*k,p.y+t*k); g.scale(k,k); g.lineJoin=g.lineCap="round"; f(g,c); g.restore(); }
  const t=new THREE.CanvasTexture(cv); t.premultiplyAlpha=true; t.anisotropy=4; return t; }
const uvOf=(n,flip)=>{ const p=PLACES[n], a=p.x/W, b=(p.x+p.w)/W, lo=1-(p.y+p.h)/H, hi=1-p.y/H; return flip?[b,lo,a,hi]:[a,lo,b,hi]; };
const reach=(n,flip)=>{ const [l,r,b,t]=CELLS[n]; return flip?[-r,l,-b,t]:[-l,r,-b,t]; };

/* ---- the first day's garden, laid out by Oakling's own rule (field.ts) for a picture this big ---- */
function firstDay(wide_,high_,words){
  const wp=Math.ceil(wide_/8)*8, hp=Math.ceil(high_/8)*8, unit=Math.min(1.35,Math.max(.92,hp/440))*(wp>700?1.3:1), w=Math.round(wp/unit), h=Math.round(hp/unit), wide=w>h*1.35, front=h-14, oakX=w*(wide?.56:.64), frontX=w*(wide?.44:.4), scaleAt=r=>1/(1+.2*r), SEEDS=14;
  let left=SEEDS, count=0; while(left>0) left-=Math.max(4,Math.floor((w-60)/(27*scaleAt(count++))));
  const os=Math.max(.17,scaleAt(count+1.2)), horizon=h*(.6-.04*Math.min(1,count/9)), yAt=s=>horizon+(front-horizon)*s;
  const pathAt=s=>{ const t=clamp((s-os)/(1-os),0,1.4); return {x:oakX+(frontX-oakX)*t+Math.sin(t*Math.PI)*(wide?46:26),half:1.5+30*s}; };
  const rng=dice(20261223), seeds=[]; for(let r=0;seeds.length<SEEDS&&r<99;r++){ const s=scaleAt(r), gap=27*s, {x:mid,half}=pathAt(s), slots=[]; for(let x=r%2*(gap/2)-gap*.2;x<w+gap*.4;x+=gap) if(Math.abs(x-mid)>half+7*s) slots.push(x);
    slots.sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid)); for(const x of slots){ if(seeds.length===SEEDS) break; seeds.push({x:x+(rng()-.5)*7*s,y:yAt(s)+(rng()-.5)*7*s}); rng(); } }
  const grass=dice(7), tufts=[]; for(let i=0;i<Math.round(w/9);i++){ const s=.12+grass()*.95, x=grass()*w, {x:mid,half}=pathAt(s); grass(); if(Math.abs(x-mid)>half+6) tufts.push({x,s}); }
  const narrow=w<560, room=Math.min(1,(yAt(os)-words/unit)/176);
  return {unit,w,h,front,horizon,os,oakX,narrow,seeds,tufts,pathAt,oak:Math.max(.5,room)*1.9,sOf:y=>(y-horizon)/(front-horizon)};
}

/* Where Oakling will draw its garden on a page of this size, under the way back to the room: measured, as straight
   pieces between the widths where its layout changes. It is the window's height less so much, and never lower than so much. */
export function appBox(w,high){ const k=OAKLING.box; let i=1; while(i<k.length-1&&w>k[i][0]) i++; const a=k[i-1], b=k[i], t=(w-a[0])/(b[0]-a[0]), [x,y,wide,low,less]=[1,2,3,4,5].map(n=>a[n]+(b[n]-a[n])*t); return {x,y,w:wide,h:Math.max(low,high-less)}; }
const WORDS=w=>w<1024?205:130; // how much of the sky Oakling keeps free for words (its LearnScreen)

const GLSL=`float cloudShade(vec2 p,float t){ vec2 q=p*.055+vec2(t*.055,t*.012); float a=sin(q.x+1.7*sin(q.y*.9+.4))+sin(q.y*1.3-q.x*.6+2.)+.6*sin(q.x*2.1+q.y*1.7); return smoothstep(.35,1.5,a)*smoothstep(100.,40.,cameraPosition.z-p.y); }`;

export async function makeGarden({R,small,breathe}){
  const q=small?.5:1, day=await sheet(false,q,breathe); await breathe(); const dark=await sheet(true,q,breathe); await breathe(); for(const t of [day,dark]){ R.initTexture(t); await breathe(); }
  const all=new THREE.Group(), uni={time:{value:0},night:{value:0},wind:{value:1},e:{value:0},veil:{value:1},day:{value:day},dark:{value:dark},hand:{value:new THREE.Vector4(0,0,1.6,0)}};
  const paint=(o,order)=>{ o.renderOrder=order; o.frustumCulled=false; all.add(o); return o; }, plain={transparent:true,depthWrite:false,toneMapped:false};
  const two=(n)=>({[n+"D"]:{value:vec(n,false)},[n+"N"]:{value:vec(n,true)}});

  /* the sky: Oakling's two colours, and between day and night a sunset that Oakling skips */
  const skyU={...two("sky1"),...two("sky2"),night:uni.night,top:{value:.15},low:{value:.01}};
  const sky=paint(new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({...plain,uniforms:skyU,vertexShader:"varying vec3 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }",
    fragmentShader:"varying vec3 p; uniform vec3 sky1D,sky1N,sky2D,sky2N; uniform float night,top,low; void main(){ float t=clamp((p.y/-p.z-low)/(top-low),0.,1.), d=sin(3.14159*night); vec3 a=mix(sky1D,sky1N,night), b=mix(sky2D,sky2N,night); b=mix(b,vec3(1.,.60,.36),d*.8); a=mix(a,vec3(.47,.40,.66),d*.55); float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); gl_FragColor=vec4(mix(b,a,t)+(n-.5)/255.,1.); }"})),-20);

  /* cut-outs: one drawing call for everything that stands in the grass, back to front */
  const quad=(steps)=>{ const g=new THREE.InstancedBufferGeometry(), p=[], ix=[]; for(let i=0;i<=steps;i++) p.push(0,i/steps,0,1,i/steps,0); for(let i=0;i<steps;i++){ const a=i*2; ix.push(a,a+1,a+3,a,a+3,a+2); } g.setAttribute("position",new THREE.Float32BufferAttribute(p,3)); g.setIndex(ix); return g; };
  const standing=new THREE.ShaderMaterial({...plain,premultipliedAlpha:true,uniforms:uni,
    vertexShader:`attribute vec4 at, box, cut, life; attribute float far; uniform float time,wind,veil,e; uniform vec4 hand; varying vec2 u; varying vec2 s; ${GLSL}
      void main(){ u=mix(box.xy,box.zw,position.xy); float h=mix(cut.z,cut.w,position.y), w=mix(cut.x,cut.y,position.x), age=(time-life.z)/.62, tall=1., fat=1.;
        // out of the ground, a little too tall, then settled: Oakling's own way of coming up
        if(age<=0.) tall=fat=0.; else if(age<.55){ float k=age/.55; k=1.-(1.-k)*(1.-k); tall=1.2*k; fat=mix(.5,.88,k); } else if(age<.78){ float k=smoothstep(.55,.78,age); tall=mix(1.2,.94,k); fat=mix(.88,1.06,k); } else if(age<1.){ float k=smoothstep(.78,1.,age); tall=mix(.94,1.,k); fat=mix(1.06,1.,k); }
        float gone=1.-smoothstep(0.,.3,time-life.w); h*=tall*gone; w*=fat*gone;
        // a drift is a band of one colour from afar; as you come near, its flowers open out of it and the band fades
        float off=cameraPosition.z-at.z, thin=far>1.5?smoothstep(5.,14.,off):1.; if(far>.5&&far<1.5){ float k=1.-smoothstep(13.,24.,off); h*=k; w*=k; }
        float rel=max(h,0.)/cut.w, gust=.3+.7*smoothstep(-.5,1.,sin(at.x*.13-at.z*.09-time*.62)+.4*sin(at.x*.05+time*.31)), wave=.5+.5*sin(at.x*.7+at.z*.45-time*2.1+life.x*.9);
        float lean=wind*(gust*(.10+.24*wave)+.03*sin(time*4.3+life.x*6.28))*life.y+(life.x-.5)*.16*step(.5,life.y);
        vec2 d=at.xz-hand.xy; float near=hand.w*exp(-dot(d,d)/(hand.z*hand.z))*life.y; lean+=near*.75*d.x/(length(d)+.25);
        float up=h*(1.-.32*lean*lean*rel-.10*near*rel);
        vec4 p=viewMatrix*vec4(at.x+(w+lean*rel*rel*cut.w)*at.w,at.y+up*at.w,at.z,1.); s=vec2(1.-.13*veil*cloudShade(at.xz,time),smoothstep(.25,.75,-p.z)*thin); gl_Position=projectionMatrix*p; }`,
    fragmentShader:"varying vec2 u; varying vec2 s; uniform sampler2D day,dark; uniform float night; void main(){ vec4 c=night<=0.?texture2D(day,u):night>=1.?texture2D(dark,u):mix(texture2D(day,u),texture2D(dark,u),night); gl_FragColor=vec4(c.rgb*mix(s.x,1.,night),c.a)*s.y; }"});
  const plants=paint(new THREE.Mesh(quad(4),standing),-10);

  /* sun, moon, stars, clouds: placed by direction, once as the window shows them and once as Oakling does */
  const high=paint(new THREE.Mesh(quad(1),new THREE.ShaderMaterial({...plain,premultipliedAlpha:true,uniforms:{...uni,far:{value:300},slip:{value:new THREE.Vector2()}},
    vertexShader:`attribute vec3 from,to; attribute vec4 box,cut; attribute vec2 kind; uniform float time,night,e,far; uniform vec2 slip; varying vec2 u; varying float a;
      void main(){ u=mix(box.xy,box.zw,position.xy); vec3 p=mix(from,to,e); float size=p.z; a=1.;
        if(kind.x<.5){ a=1.-smoothstep(.42,.6,night); p.y-=smoothstep(0.,.6,night)*.20; } else if(kind.x<1.5){ a=smoothstep(.45,.62,night); p.y-=(1.-smoothstep(.45,1.,night))*.16; }
        else if(kind.x<2.5){ a=mix(.9,.10,smoothstep(.1,.8,night)); p.x+=size*(10.-36.*cos(3.14159*fract((time+kind.y)/180.)*2.)); } else a=smoothstep(.55,1.,night)*kind.y*(.72+.28*sin(time*(1.+kind.y*1.6)+kind.y*40.));
        vec2 c=vec2(mix(cut.x,cut.y,position.x),mix(cut.z,cut.w,position.y))*size; vec4 v=viewMatrix*vec4(cameraPosition+vec3((p.xy+slip*(1.-e)+c)*far,-far),1.); gl_Position=projectionMatrix*v; }`,
    fragmentShader:"varying vec2 u; varying float a; uniform sampler2D day,dark; uniform float night; void main(){ gl_FragColor=mix(texture2D(day,u),texture2D(dark,u),night)*a; }"})),-19);

  /* hills, the house on them and its trees: flat shapes, one behind the other */
  const flat=new THREE.ShaderMaterial({...plain,side:THREE.DoubleSide,uniforms:{night:uni.night},vertexShader:"attribute vec3 light,late; uniform float night; varying vec3 c; void main(){ c=mix(light,late,night); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader:"varying vec3 c; uniform float night; void main(){ gl_FragColor=vec4(c+vec3(.10,.03,-.03)*sin(3.14159*night),1.); }"});
  const hills=paint(new THREE.Mesh(new THREE.BufferGeometry(),flat),-18);
  const glow=paint(new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({...plain,blending:THREE.AdditiveBlending,uniforms:{night:uni.night,time:uni.time,e:uni.e},vertexShader:"varying vec2 u; void main(){ u=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader:"varying vec2 u; uniform float night,time,e; void main(){ float d=1.-smoothstep(0.,.5,length(u)); gl_FragColor=vec4(vec3(1.,.72,.32)*d*d*mix(.5,.12,e)*smoothstep(.6,.95,night)*(.94+.06*sin(time*7.)*sin(time*3.1)),1.); }"})),-17);

  /* the meadow and the path */
  const landU={...two("meadow1"),...two("meadow2"),...two("path"),night:uni.night,time:uni.time,veil:uni.veil,e:uni.e,near:{value:26}};
  const land=k=>new THREE.ShaderMaterial({...plain,side:THREE.DoubleSide,uniforms:landU,vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",
    fragmentShader:`varying vec3 w; uniform vec3 meadow1D,meadow1N,meadow2D,meadow2N,pathD,pathN; uniform float night,time,veil,near,e; ${GLSL} void main(){ float t=clamp(near/max(.1,cameraPosition.z-w.z),0.,1.); vec3 c=${k?"mix(pathD,pathN,night)":"mix(mix(meadow1D,meadow2D,t),mix(meadow1N,meadow2N,t),night)"}; c*=(1.-.13*veil*(1.-night)*cloudShade(w.xz,time))*(1.+.022*sin(w.x*.9+1.3*sin(w.z*.6))*sin(w.z*.8+1.1*sin(w.x*.5))); c+=vec3(.10,.02,-.04)*sin(3.14159*night)*(1.-t); gl_FragColor=vec4(c,${k?"w.z<-37.2?smoothstep(0.,.25,e):1.":"1."}); }`}); // the way on behind the oak shows once you are off
  const meadow=paint(new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),land(0)),-16), way=paint(new THREE.Mesh(new THREE.BufferGeometry(),land(1)),-15);

  /* fireflies */
  const flyG=new THREE.BufferGeometry(), flyU={night:uni.night,time:uni.time,px:{value:1}};
  const flies=paint(new THREE.Points(flyG,new THREE.ShaderMaterial({...plain,blending:THREE.AdditiveBlending,uniforms:flyU,
    vertexShader:"attribute vec3 how; uniform float time,px,night; varying float a; void main(){ float k=.5-.5*cos(6.28318*fract((time+how.x)/5.5)); vec3 p=position+vec3(9.*k+4.*sin(time*.31+how.x*3.),13.*k+3.*sin(time*.43+how.x*5.),0.)*how.y; vec4 v=viewMatrix*vec4(p,1.); a=(1.-.88*k)*smoothstep(.6,1.,night)*smoothstep(.4,2.,-v.z); gl_Position=projectionMatrix*v; gl_PointSize=min(90.,how.z*px/-v.z); }",
    fragmentShader:"varying float a; void main(){ float d=length(gl_PointCoord-.5)*2.; float c=smoothstep(.34,.24,d)+.30*(1.-smoothstep(.1,1.,d)); gl_FragColor=vec4(vec3(1.,.93,.45)*c*a,1.); }"})),-8);

  /* the bee */
  const beeM=new THREE.ShaderMaterial({...plain,premultipliedAlpha:true,side:THREE.DoubleSide,uniforms:{day:uni.day,box:{value:new THREE.Vector4()},a:{value:1}},vertexShader:"varying vec2 u; uniform vec4 box; void main(){ u=mix(box.xy,box.zw,uv); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D day; uniform float a; void main(){ gl_FragColor=texture2D(day,u)*a; }"});
  const bee=new THREE.Mesh((()=>{ const [l,r,b,t]=CELLS.bee0, g=new THREE.PlaneGeometry(l+r,b+t); g.translate((r-l)/2,(t-b)/2,0); return g; })(),beeM); bee.scale.setScalar(U*1.15); paint(bee,-7); const wings=[uvOf("bee0"),uvOf("bee1")];

  /* ---- everything in its place, for a window here and a page this big ---- */
  const LATER=1e8; let S=null, clock=0, waiting=[], first=[];
  function lay({wx,base,pane,k,view}){
    const app=appBox(view.w,view.h), words=WORDS(view.w), F=firstDay(app.w,app.h,words), f0=k*EYE, f1=Math.max(view.w*.95,view.h*.86), d0=f1*U/F.unit, zc=OAK-3.5, yc=GROUND+(F.front-F.horizon)*U;
    // the hills are where they look right from both ends of the flight
    const seen=Math.min(F.w,540)*(pane.w*k<260?.98:1), s0=pane.w*k/seen, grows=Math.max(1.3,F.unit/f1/(s0/f0)), zb=(grows*zc-EYE)/(grows-1), ub=F.unit/f1*(zc-zb), xc=wx*(EYE-zb)/EYE-(F.w*(F.narrow?.44:.41)-F.w/2)*ub;
    const X=(x,s)=>xc+(x-F.w/2)*U/s, Z=s=>zc-d0/s, line=z=>wx*(EYE-z)/EYE; // `line`: straight on through the middle of the window
    const side=xc>line(OAK)?-1:1, oakX=side<0?Math.min(line(OAK)+1.2,xc-5):Math.max(line(OAK)+1.8,xc+5);
    S={F,app,view,f0,f1,d0,zc,yc,xc,zb,ub,line,oakX,side,wx,base,pane,k};

    // sky
    sky.scale.set(Math.abs(zb)*8,Math.abs(zb)*5,1); sky.position.set(xc,0,zb-6);
    S.top=[(base+pane.h)/EYE+.012,F.horizon*F.unit/f1]; S.low=[.004,(F.horizon-.54*F.h)*F.unit/f1];
    { const from=[], to=[], bx=[], cut=[], kind=[], t1=(x,y)=>[(x-F.w/2)*F.unit/f1,(F.horizon-y)*F.unit/f1], left=(wx-pane.w/2)/EYE, wide=pane.w/EYE, up=(base+pane.h)/EYE, u0=s0/f0, u1=F.unit/f1;
      const add=(n,a,b,s0_,s1,k_)=>{ from.push(...a,s0_); to.push(...b,s1); bx.push(...uvOf(n)); cut.push(...reach(n)); kind.push(...k_); };
      const rng=dice(5), stars=Math.round(F.w/9), more=dice(9); for(let i=0;i<stars+190;i++){ const inside=i<stars; let p=null, n=0; if(inside) p=t1(rng()*F.w,rng()*F.horizon*.92); else { do p=[(more()*2-1)*1.3,.02+more()*.85]; while(Math.abs(p[0])<F.w/2*u1&&p[1]<F.horizon*u1&&++n<99); } const r=.5+(inside?rng():more())*.9, o=.35+(inside?rng():more())*.6; add("dot",p,p,r*u1,r*u1,[3,o]); }
      const sx=F.w*(F.narrow?.84:.78), sy=F.horizon*(F.narrow?.66:.34), sun0=[left+wide*.80,up*.80]; add("sun",sun0,t1(sx,sy),u0*1.05,u1,[0,0]); add("moon",sun0,t1(sx,sy),u0*1.05,u1,[1,0]);
      [[.08,F.narrow?.7:.62,1,0],[F.narrow?.46:.64,F.narrow?.56:.16,.72,30],[.86,.7,.85,60]].forEach(([x,y,s,late],i)=>add("cloud",[left+wide*[.2,.56,.93][i],up*[.62,.86,.5][i]],t1(x*F.w+32*s,y*F.horizon+21*s),u0*s*1.05,x>.6||F.narrow&&y*F.horizon/F.h>words/app.h?u1*s:0,[2,late])); // none behind the words
      const g=high.geometry; g.dispose(); for(const [n,a,c] of [["from",from,3],["to",to,3],["box",bx,4],["cut",cut,4],["kind",kind,2]]) g.setAttribute(n,new THREE.InstancedBufferAttribute(new Float32Array(a),c)); g.instanceCount=kind.length/2; high.material.uniforms.far.value=Math.abs(zb)*1.6; }

    // hills: Oakling's curves, and past the ends of its picture the same curves turned round
    { const p=[], cl=[], ct=[], w=F.w, h=F.horizon, tri=(pts,n,n2)=>{ for(const [x,y,c] of pts){ p.push(xc+(x-w/2)*ub,yc+(h-y)*ub,0); const a=tint(n,false), b=tint(n,true), a2=c?tint(n2,false):a, b2=c?tint(n2,true):b; cl.push(...a.map((v,i)=>mix(v,a2[i],c||0))); ct.push(...b.map((v,i)=>mix(v,b2[i],c||0))); } };
      const curve=(a,b,c,d)=>Array.from({length:22},(_,i)=>{ const t=i/21, s=1-t; return [0,1].map(j=>s*s*s*a[j]+3*s*s*t*b[j]+3*s*t*t*c[j]+t*t*t*d[j]); }), foot=h+(yc-GROUND)/ub+3, T=(foot-h)/(F.h-h);
      const ridge=(list,n,n2)=>{ const lo=list[0][0], hi=list.at(-1)[0], span=hi-lo; for(let r=-1;r<2;r++) for(let i=1;i<list.length;i++){ const [a,b]=[list[i-1],list[i]].map(([x,y])=>[r?(r<0?2*lo-x:2*hi-x):x,y]).sort((p,q)=>p[0]-q[0]); tri([[a[0],a[1]],[a[0],foot,n2?T:0],[b[0],b[1]],[b[0],b[1]],[a[0],foot,n2?T:0],[b[0],foot,n2?T:0]],n,n2); } };
      // Oakling's curves from 0 to w; before and after them the hills just run on
      ridge([...curve([-.55*w,h-30],[-.42*w,h-30],[-.16*w,h-6],[0,h-40]),...curve([0,h-40],[w*.16,h-74],[w*.3,h-62],[w*.46,h-38]),...curve([w*.46,h-38],[w*.62,h-14],[w*.8,h-24],[w,h-56]),...curve([w,h-56],[w*1.1,h-72],[w*1.3,h-34],[w*1.45,h-34])],"hill1");
      ridge([...curve([-.5*w,h-30],[-.36*w,h-30],[-.08*w,h+5],[0,h-12]),...curve([0,h-12],[w*.12,h-38],[w*.26,h-40],[w*.4,h-18]),...curve([w*.4,h-18],[w*.54,h+4],[w*.82,h-42],[w,h-24]),...curve([w,h-24],[w*1.1,h-14],[w*1.36,h-34],[w*1.5,h-34])],"hill2");
      const hx=w*(F.narrow?.2:.36), hy=h-(F.narrow?27:19), poly=(n,...v)=>{ for(let i=2;i<v.length;i++) tri([v[0],v[i-1],v[i]].map(([x,y])=>[hx+x,hy+y]),n); };
      poly("wall",[-9,0],[-9,-9],[9,-9],[9,0]); poly("roof",[-12,-8.5],[0,-18],[12,-8.5]); poly("roof",[5,-15],[5,-20],[8,-20],[8,-13]); poly("window",[-2.5,-2.5],[-2.5,-7],[2.5,-7],[2.5,-2.5]);
      const tree=(x,y,a,b)=>{ tri([[x-1.2,y],[x-1.2,y+9],[x+1.2,y],[x+1.2,y],[x-1.2,y+9],[x+1.2,y+9]],"hill3"); for(let i=0;i<20;i++){ const u=i/20*TAU, v=(i+1)/20*TAU; tri([[x,y-6],[x+a*Math.cos(u),y-6+b*Math.sin(u)],[x+a*Math.cos(v),y-6+b*Math.sin(v)]],"hill3"); } };
      [.05,.1,.29,.86,.91,.97].forEach((x,i)=>tree(w*x,h-22-i%3*3,6+i%2*2.5,8+i%3*2.5)); for(const x of [-.18,-.12,-.45,1.16,1.22,1.5]) tree(w*x,h-23,7,10);
      ridge([...curve([-.7*w,h+4],[-.5*w,h+4],[-.2*w,h+27],[0,h+12]),...curve([0,h+12],[w*.3,h-10],[w*.7,h-10],[w,h+8]),...curve([w,h+8],[w*1.2,h+20],[w*1.5,h+2],[w*1.7,h+2])],"meadow1","meadow2");
      hills.geometry.dispose(); const g=hills.geometry=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(p,3)); g.setAttribute("light",new THREE.Float32BufferAttribute(cl,3)); g.setAttribute("late",new THREE.Float32BufferAttribute(ct,3)); hills.position.z=zb;
      glow.scale.setScalar(46*ub); glow.position.set(xc+(hx-w/2)*ub,yc+(h-hy+4.7)*ub,zb+.05); }

    meadow.scale.set(Math.abs(zb)*8,1,-zb-.6); meadow.position.set(xc,GROUND,(zb-.6)/2);
    S.near=[26,d0*(F.front-F.horizon)/(F.h-F.horizon)];

    // the path: from under the window to the oak, on past it, and as Oakling draws it to the acorn
    const startX=line(-9)+side*.9, field=z=>{ const t=part(z,-6,OAK+.8); return mix(startX,oakX,sine(t)*.55+t*.45)+Math.sin(t*Math.PI)*side*.8; };
    const sEnd=1.25, zEnd=Z(sEnd), xEnd=X(F.pathAt(sEnd).x,sEnd), slope=(xEnd-X(F.pathAt(1.2).x,1.2))/(zEnd-Z(1.2)), long=OAK+.8-zEnd, bend=z=>{ const t=part(z,zEnd,OAK+.8), u=1-t; return xEnd*u*u*(1+2*t)+slope*long*t*u*u+oakX*t*t*(3-2*t); };
    { const p=[], ix=[], rows=[]; for(let i=0;i<=40;i++){ const z=mix(-1,OAK+.8,i/40); rows.push([z,field(z)-.62,field(z)+.62]); } for(let i=1;i<=30;i++){ const z=mix(OAK+.8,zEnd,i/30); rows.push([z,bend(z)-.62,bend(z)+.62]); }
      for(let i=1;i<=26;i++){ const s=mix(sEnd,F.os,i/26), a=F.pathAt(s); rows.push([Z(s),X(a.x-a.half,s),X(a.x+a.half,s)]); } rows.forEach(([z,a,b],i)=>{ p.push(a,GROUND+.004,z,b,GROUND+.004,z); if(i){ const j=i*2; ix.push(j-2,j-1,j+1,j-2,j+1,j); } });
      way.geometry.dispose(); way.geometry=new THREE.BufferGeometry(); way.geometry.setAttribute("position",new THREE.Float32BufferAttribute(p,3)); way.geometry.setIndex(ix); }

    // what stands in the grass
    const list=[], stand=(n,x,z,size,{flip=false,bends=1,born=-99,dies=1e9,phase=.5,y=GROUND,far=0}={})=>list.push({n,x,y,z,size:size*U,flip,bends,born,dies,phase,far});
    const r=dice(41); S.targets=[];
    const middle=z=>line(z)+(xc-line(zc))*part(z,-10,zc)*.6;
    // the nearest rows flower by flower, each row one kind, as Oakling plants a unit
    { const early=clock<1; [4,5,2,5,4,3].forEach((kind,row)=>{ const z=FIELD[0]-row*1.5-row*row*.07, half=mix(9,15,row/5);
        for(let x=-half+(row%2)*.33;x<half;x+=.66){ const px=middle(z)+x+(r()-.5)*.34, pz=z+(r()-.5)*.8, d=Math.abs(px-field(pz)); if(d<.92){ r(); continue; }
          const size=.9+r()*.34, phase=r(), young=early&&r()<.45; let born=-99; if(young){ born=clock+1.2+r()*24; stand("sprout",px,pz+.02,.72,{phase,dies:born+.12}); }
          stand("flower"+kind,px,pz,size,{flip:r()<.5,phase,born}); if(!young&&pz>-13&&Math.abs(x)<4) S.targets.push([px,pz,size]); } }); }
    // behind them the drifts, on uneven ground, and the flowers that will open out of them along your way
    { const EDGE=[-18.6,-22.2,-26.4,-30.8,FIELD[1]+1], roll=(x,i)=>Math.sin(x*.21+i*2.3)*.8+Math.sin(x*.47+i*1.3)*.3;
      const at_=(x,z,i)=>z+mix(roll(x,i),roll(x,i+1),part(z,EDGE[i],EDGE[i+1])); // two neighbours share one edge
      DRIFTS.forEach(([,kind],i)=>{ for(let z=EDGE[i];z>EDGE[i+1];z-=.7){ const half=mix(13,25,part(z,EDGE[0],-26)), mid=middle(z);
        for(const s of [-1,1]) for(let x=field(z)+s*(.64+.48);Math.abs(x-mid)<half;x+=s*.92){ const pz=at_(x,z,i); if(Math.hypot((x-oakX)*.6,pz-OAK)<1.4) continue; const near=Math.abs(x-field(pz)); const end=near<1.5; if(near<1.14) x+=s*(1.16-near); stand((end?"end":"drift")+i,x,pz,.94+r()*.18,{flip:end?s>0:r()<.5,bends:0,far:2}); }
        for(const s of [-1,1]) for(let x=.98+r()*.3;x<8;x+=.6+r()*.22){ const pz=z+(r()-.5)*.5, px=field(pz)+s*x; stand("flower"+kind,px,at_(px,pz,i),.88+r()*.3,{flip:r()<.5,phase:r(),far:1}); } } }); }
    [["stone",-10.2],["fern",-13.4],["mushroom",-17.5],["fern",-25]].forEach(([n,z],i)=>stand(n,field(z)+(i%2?1:-1)*(.62+.42),z,1.1,{flip:r()<.5,bends:n==="fern"?.4:0}));
    stand("oak",oakX,OAK,2.3,{bends:.07,phase:.5}); // Oakling draws its oak as big far away as near
    { const s=F.os; stand("acorn",X(F.oakX,s),Z(s),F.oak/s,{bends:0,born:LATER}); }
    for(const a of F.seeds){ const s=F.sOf(a.y); stand("seed",X(a.x,s),Z(s),1,{bends:0,born:LATER}); }
    for(const a of F.tufts) stand("tuft",X(a.x,a.s),Z(a.s),1,{phase:.5,bends:.5});
    for(let i=0;i<150;i++){ const s=.25+r()*r()*1.9, x=(r()*2.6-.8)*F.w, inside=x>0&&x<F.w&&s<1.07; if(!inside&&Math.abs(X(x,s)-(s>sEnd?bend(Z(s)):X(F.pathAt(s).x,s)))>.62/Math.min(1,s)+.25) stand("tuft",X(x,s),Z(s),.9+r()*.3,{phase:.5,bends:.5}); }
    for(let i=0;i<view.w/F.unit/9;i++){ const s=1.15+r()*2.2, x=F.w/2+(r()-.5)*view.w/F.unit*1.15; if(Math.abs(X(x,s)-bend(Z(s)))>.9) stand("tuft",X(x,s),Z(s),1+r()*.35,{phase:.5,bends:.5}); }
    for(let i=0;i<90;i++){ const z=mix(-34,zc-6,r()), x=line(z)+(r()-.5)*44; if(Math.abs(x-(z>OAK+.8?field(z):bend(z)))>1) stand("tuft",x,z,.9+r()*.3,{phase:.5,bends:.5}); }
    list.sort((a,b)=>a.z-b.z);
    const n=list.length, at=new Float32Array(n*4), bx=new Float32Array(n*4), cut=new Float32Array(n*4), life=new Float32Array(n*4), far=new Float32Array(n); waiting=[]; first=[];
    list.forEach((o,i)=>{ at.set([o.x,o.y,o.z,o.size],i*4); bx.set(uvOf(o.n,o.flip),i*4); cut.set(reach(o.n,o.flip),i*4); life.set([o.phase,o.bends,o.born,o.dies],i*4); far[i]=o.far; if(o.born===LATER) first.push(i); else if(o.born>clock||o.dies<1e8&&o.dies>clock) waiting.push({i,x:o.x,z:o.z,seed:o.dies<1e8}); });
    const g=plants.geometry; g.dispose(); for(const [m,a] of [["at",at],["box",bx],["cut",cut],["life",life]]) g.setAttribute(m,new THREE.InstancedBufferAttribute(a,4)); g.setAttribute("far",new THREE.InstancedBufferAttribute(far,1)); g.instanceCount=n; S.life=life;

    { const p=[], how=[], rng=dice(31), n1=Math.min(22,Math.round(F.w/26)), one=(x,y,z,wait,size)=>{ p.push(x,y,z); how.push(wait,size,12*size); };
      for(let i=0;i<n1;i++){ const x=rng()*F.w, y=F.horizon-34+rng()*(F.h-F.horizon), wait=rng()*6, dd=d0*(1+.35*(i%3)), a=F.unit/f1*dd; one(xc+(x-F.w/2)*a,yc+(F.horizon-y)*a,zc-dd,wait,a); }
      const more=small?26:44; for(let i=0;i<more;i++){ const z=mix(-9,-34,r()), x=line(z)+(r()-.5)*(small?20:30); one(x,GROUND+.5+r()*r()*3.4,z,r()*6,U*(1.1+r()*.5)); }
      flyG.setAttribute("position",new THREE.Float32BufferAttribute(p,3)); flyG.setAttribute("how",new THREE.Float32BufferAttribute(how,3)); }

    route(); hum.at=null;
  }

  /* ---- time ---- */
  const hum={at:null,from:new THREE.Vector3(),to:new THREE.Vector3(),t:0,long:1,rest:0,face:1}, v=new THREE.Vector3(), w=new THREE.Vector3(), pick=dice(77);
  const over=([x,z,size],o)=>o.set(x,GROUND+size*U*36,z+.12);
  function buzz(dt,calm,lead){ // from flower to flower, in a bow, and a while on each
    if(!hum.at){ if(!S.targets.length) return; hum.at=S.targets[pick()*S.targets.length|0]; over(hum.at,hum.to); hum.from.copy(hum.to); hum.t=hum.long=1; hum.rest=1; bee.position.copy(hum.to); }
    hum.t+=dt; const t=Math.min(1,hum.t/hum.long); if(t>=1&&(hum.rest-=dt)<0&&calm>.6){ // a lull finds it sitting
       hum.from.copy(bee.position); let far=null; for(let i=0;i<6;i++){ const c=S.targets[pick()*S.targets.length|0]; const d=Math.hypot(c[0]-hum.from.x,c[1]-hum.from.z); if(d>.9&&d<4.5){ far=c; break; } } hum.at=far??hum.at; over(hum.at,hum.to); hum.t=0; hum.long=.7+hum.from.distanceTo(hum.to)*.42; hum.rest=.8+pick()*2.2; }
    const e=sine(t), air=Math.sin(Math.PI*t); v.lerpVectors(hum.from,hum.to,e); v.y+=air*(.35+.12*hum.long)+Math.sin(clock*9)*.02*(.4+air); v.x+=Math.sin(clock*3.1)*.12*air; v.z+=air*.3;
    if(lead) v.lerp(lead.at,lead.k);
    const dx=v.x-bee.position.x; if(Math.abs(dx)>.004) hum.face=dx>0?1:-1; bee.scale.x+=(hum.face*U*1.15-bee.scale.x)*Math.min(1,dt*14); bee.rotation.z=clamp((v.y-bee.position.y)/Math.max(.004,Math.abs(dx)+.01),-.5,.5)*.5*hum.face; bee.position.copy(v);
    beeM.uniforms.box.value.set(...wings[t>=1&&hum.rest>.1&&!lead?(clock*2.2%1<.12?1:0):clock*26&1]); }

  function tick(dt,calm=1,lead=null){ clock+=dt; uni.time.value=clock; uni.wind.value=calm; const h=uni.hand.value; h.w*=Math.exp(-dt*1.9);
    beeM.uniforms.a.value=1-part(uni.night.value,.2,.5); bee.visible=beeM.uniforms.a.value>0; if(bee.visible) buzz(dt,calm,lead); }

  /* A hand over the window: the flowers under it give way, and those still waiting come up. */
  function touch(ray,hard){ const {origin:o,direction:d}=ray; if(d.y>-.01) return false; const t=(GROUND+.5-o.y)/d.y, x=o.x+d.x*t, z=o.z+d.z*t; if(z<-60) return false; const h=uni.hand.value; h.x=x; h.y=z; h.z=1.1+(EYE-z)*.035; h.w=Math.min(1,h.w+hard);
    if(waiting.length){ let any=false; const now=clock; waiting=waiting.filter(p=>{ const q_=Math.hypot(p.x-x,(p.z-z)*.6); if(q_>h.z*1.5) return true; const at=p.i*4, j=p.seed?3:2; if(S.life[at+j]>now+.3){ S.life[at+j]=now+.06+q_*.16+(p.seed?.12:0); any=true; } return false; }); if(any) plants.geometry.attributes.life.needsUpdate=true; }
    return true; }

  /* ---- the way through it ---- */
  function route(){ const {wx,base,pane,xc,yc,zc,oakX,side,line}=S, over_=base+Math.min(pane.h*.4,1.9);
    S.pts=[new THREE.Vector3(0,0,EYE),new THREE.Vector3(wx*.62,mix(0,over_,.5),6),new THREE.Vector3(wx,over_,-.3),new THREE.Vector3(line(-8)+(xc-line(-8))*.12,GROUND+2.0,-9),new THREE.Vector3(line(-19)+(xc-line(-19))*.38,GROUND+1.25,-19),new THREE.Vector3(mix(line(-30),xc,.74),GROUND+1.45,-30),new THREE.Vector3(xc-(xc-oakX>0?-.2:.2),GROUND+2.0,OAK+1),new THREE.Vector3(xc,yc,zc)];
    S.curve=new THREE.CatmullRomCurve3(S.pts,false,"centripetal"); S.curve.arcLengthDivisions=160; S.curve.updateArcLengths(); }
  /* Where the eye is at p, 0 to 1, along the way: place, the length of the lens in px, the height of the horizon on the page. */
  const tan=new THREE.Vector3(), pose={at:new THREE.Vector3(),f:0,py:0,yaw:0,pitch:0,roll:0};
  function fly(p,py0,start){ S.pts[0].copy(start); S.curve.getPointAt(p,pose.at); S.curve.getTangentAt(clamp(p,.001,.999),tan); const free=Math.sin(Math.PI*part(p,.12,1)), e=sine(part(p,.15,.92));
    pose.f=mix(S.f0,S.f1,sine(p))*(1-.40*Math.sin(Math.PI*part(p,.04,.96))); pose.py=mix(py0,S.app.y+S.F.horizon*S.F.unit,sine(part(p,.05,.9)));
    pose.yaw=Math.atan2(tan.x,-tan.z)*.6*free; pose.pitch=Math.atan2(tan.y,-tan.z)*.5*free; pose.roll=-pose.yaw*.42; uni.e.value=e; uni.veil.value=1-sine(part(p,.6,1)); return pose; }
  function light(n){ uni.night.value=n; }
  function mixUp(){ const e=uni.e.value; skyU.top.value=mix(S.top[0],S.top[1],e); skyU.low.value=mix(S.low[0],S.low[1],e); landU.near.value=mix(S.near[0],S.near[1],e); }
  const lens=px=>{ flyU.px.value=px; };
  /* The seeds and the acorn come up as you arrive, the acorn last; from the room there is only grass. */
  function plant(at){ if(!first.length) return; const n=first.length, a=S.life, order=first.map(i=>[i,plants.geometry.attributes.at.array[i*4]]).sort((p,q)=>p[1]-q[1]); const nut=first.reduce((m,i)=>plants.geometry.attributes.at.array[i*4+3]>plants.geometry.attributes.at.array[m*4+3]?i:m,first[0]); order.forEach(([i],k)=>{ a[i*4+2]=at===null?LATER:clock+at+(i===nut?.45:k*.045); }); plants.geometry.attributes.life.needsUpdate=true; }
  /* What is still waiting comes up in one wave, just ahead of you as you leave. */
  function burst(){ const a=S.life, r=dice(63); for(const p of waiting){ const at=clock+.3+(FIELD[0]-p.z)*.046+r()*.4; if(p.seed) a[p.i*4+3]=Math.min(a[p.i*4+3],at+.1); else a[p.i*4+2]=Math.min(a[p.i*4+2],at); } waiting=[]; plants.geometry.attributes.life.needsUpdate=true; }
  function home(){ uni.e.value=0; plant(null); uni.veil.value=1; mixUp(); }
  const slip=(x,y)=>{ high.material.uniforms.slip.value.set(x,y); };
  /* All of it at once, for the first drawing of everything. */
  const showAll=on=>{ bee.visible=on; };
  return {all,plant,burst,lay:o=>{ lay(o); home(); },tick,touch,fly,light,mixUp,lens,home,slip,showAll,get box(){ return S.app; },get flying(){ return bee.visible&&hum.t<hum.long; },get waiting(){ return waiting.length; },uni,grown(){ for(const p of waiting) S.life[p.i*4+(p.seed?3:2)]=-50; waiting=[]; plants.geometry.attributes.life.needsUpdate=true; }};
}
