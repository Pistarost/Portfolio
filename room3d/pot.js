/* The pot on the shelf: a gourd that spits seeds, and a slime that would like to get past it. That is Everglades:
   Overgrowth in one picture, so it needs no words. The plant and the slimes look as they do in the game (its
   Spitgourd in blocks, its pink jelly), in a real pot on a real shelf. The pot is 1.1 wide, all of it about 2.3 high;
   its foot is the origin, and the slimes come along the shelf from the right. at(t) is the whole of it, t in seconds;
   leap(t) is what a touch starts: the gourd shoots, and the slime ends up on your side of the glass.
   How the plant and the slimes look is Everglades: Overgrowth, copyright Pistarost, not under the MIT licence (NOTICE). */
import * as THREE from "three";

const TAU=Math.PI*2, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), part=(t,a,b)=>clamp((t-a)/(b-a),0,1), sine=t=>.5-.5*Math.cos(Math.PI*t), out=t=>1-(1-t)**3, mix=THREE.MathUtils.lerp;
const dice=(a,b=0,c=0)=>{ const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453; return v-Math.floor(v); };
const lathe=(p,n=48)=>new THREE.LatheGeometry(p.map(([a,b])=>new THREE.Vector2(a,b)),n);

/* Blocks: loose boxes, and a grid of cubes of which only the outside is kept, darker in the corners. */
const SIDES=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]];
class Blocks{
  p=[];n=[];c=[];i=[];m=null;
  face(at,size,[n,u,v],color,shades=[1,1,1,1]){ const k=this.p.length/3, a=new THREE.Vector3(), q=new THREE.Color();
    [[0,0],[1,0],[1,1],[0,1]].forEach(([s,t],j)=>{ a.set(...[0,1,2].map(d=>at[d]+size[d]*(n[d]>0?1:n[d]<0?0:u[d]*s+v[d]*t))); if(this.m) a.applyMatrix4(this.m); this.p.push(a.x,a.y,a.z); a.set(...n); if(this.m) a.transformDirection(this.m); this.n.push(a.x,a.y,a.z); q.set(color).multiplyScalar(shades[j]); this.c.push(q.r,q.g,q.b); });
    this.i.push(...(shades[0]+shades[2]<shades[1]+shades[3]?[k+1,k+2,k+3,k+1,k+3,k]:[k,k+1,k+2,k,k+2,k+3])); }
  box(x,y,z,w,h,d,color){ for(const s of SIDES) this.face([x-w/2,y,z-d/2],[w,h,d],s,color); return this; }
  turn(x,y,z,rx=0,ry=0,rz=0){ this.m=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,"YXZ")),new THREE.Vector3(1,1,1)); return this; }
  grid(cells,s,[ox,oy,oz]){ const has=(x,y,z)=>cells.has(x+","+y+","+z), dark=[.55,.73,.88,1];
    for(const [key,color] of cells){ const [x,y,z]=key.split(",").map(Number); for(const f of SIDES){ const [n,u,v]=f, o=[x+n[0],y+n[1],z+n[2]]; if(has(...o)) continue; const near=(a,b)=>has(o[0]+u[0]*a+v[0]*b,o[1]+u[1]*a+v[1]*b,o[2]+u[2]*a+v[2]*b)?1:0;
      this.face([(x-ox)*s,(y-oy)*s,(z-oz)*s],[s,s,s],f,color,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{ const A=near(a,0), B=near(0,b); return dark[A&&B?0:3-A-B-near(a,b)]; })); } } return this; }
  geo(){ const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(this.p,3)); g.setAttribute("normal",new THREE.Float32BufferAttribute(this.n,3)); g.setAttribute("color",new THREE.Float32BufferAttribute(this.c,3)); g.setIndex(this.i); return g; }
}
const tone=(color,k)=>"#"+new THREE.Color(color).multiplyScalar(k).getHexString();

export function makePot(){
  const all=new THREE.Group(), std=o=>new THREE.MeshStandardMaterial(o), m={
    glaze:std({color:0x2f8c86,roughness:.28}), bare:std({color:0xc9764a,roughness:.9}), soil:std({color:0x3a2416,roughness:1}), block:std({vertexColors:true,roughness:.85}),
    seed:std({color:0xf4f7b0,roughness:.6}), slime:std({vertexColors:true,roughness:.09,emissive:0xb03fa8,emissiveIntensity:.30}), goo:std({color:0xe77fd8,roughness:.08,emissive:0xb03fa8,emissiveIntensity:.25}), ink:std({color:0x2a1240,roughness:.5}), glint:new THREE.MeshBasicMaterial({color:0xffffff}),
  };
  const add=(g,mat,to=all,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(g,mat); o.position.set(x,y,z); o.castShadow=o.receiveShadow=true; to.add(o); return o; };

  /* ---- the pot: glazed, with a bare foot ---- */
  add(lathe([[0,0],[.33,0],[.345,.015],[.365,.13]]),m.bare);
  add(lathe([[.365,.13],[.374,.135],[.472,.60],[.476,.63],[.53,.635],[.553,.66],[.560,.80],[.548,.835],[.52,.845],[.488,.835],[.476,.80],[.470,.74]]),m.glaze);
  { const g=new THREE.CircleGeometry(.475,40); g.rotateX(-Math.PI/2); add(g,m.soil,all,0,.76,0); }

  /* ---- the Spitgourd: earth, leaves in steps, a stalk, and a striped gourd with a mouth ---- */
  const G1="#4fa53e", G2="#7fcb4f", G3="#2f7d43", plant=new THREE.Group(); plant.position.y=.78; all.add(plant);
  { const b=new Blocks(); for(let i=0;i<9;i++){ const a=i*2.4, d=.34*Math.sqrt(i/9); b.box(Math.cos(a)*d,-.05,Math.sin(a)*d,.23,.09+.08*(1-i/9),.23,tone("#6b4630",.85+.3*dice(i,2))); } add(b.geo(),m.block,plant); }
  const leaf=(turn,len,w,lift,color)=>{ const b=new Blocks(), h=q=>.03+lift*Math.sin(q*Math.PI*.78), n=5; for(let i=0;i<n;i++){ const a=i/n, z=(i+1)/n, dy=h(z)-h(a), seg=len/n, wide=w*[.5,1,1,.8,.42][i]; b.turn(0,(h(a)+h(z))/2,(a+z)/2*len,-Math.atan2(dy,seg)); b.box(0,-.02,0,wide,.05,Math.hypot(seg,dy)*1.06,tone(color,.86+.1*i)); b.box(0,.028,0,wide*.22,.014,Math.hypot(seg,dy)*1.05,"#b4e678"); } const o=add(b.geo(),m.block,plant); o.rotation.y=turn; return o; };
  const leaves=Array.from({length:6},(_,i)=>leaf(i*TAU/6+.4,.80,.30,.22+.05*(i%2),i%2?G1:G2));
  const stalk=[]; for(let i=0;i<7;i++) stalk.push(add(new Blocks().box(0,0,0,.135*(1.15-.045*i),.128,.135*(1.15-.045*i),tone(G3,i%2?.92:1.06)).geo(),m.block,plant));
  const head=new THREE.Group(), gourd=add((()=>{ const cells=new Map(), put=(x,y,z,c)=>cells.set(x+","+y+","+z,c), keep=(x,y,z,c)=>{ const k=x+","+y+","+z; if(!cells.has(k)) cells.set(k,c); };
    for(let x=0;x<16;x++) for(let y=0;y<16;y++) for(let z=0;z<22;z++){ const u=(x+.5-8)/5.1, v=(y+.5-7)/5.1, w=(z+.5-10)/7.7; if(u*u+v*v+w*w<=1) put(x,y,z,tone(Math.floor((Math.atan2(v,u)+Math.PI)/Math.PI*5)%2?"#d6e64a":"#8fb52f",.84+.2*dice(x,y,z)+.14*v)); }
    const block=(a,b,c,d,e,f,color,mess=0)=>{ for(let x=a;x<d;x++) for(let y=b;y<e;y++) for(let z=c;z<f;z++) put(x,y,z,mess?tone(color,.9+.18*dice(x>>1,y>>1,z>>1)):color); };
    for(let i=0;i<22;i++){ const a=dice(i,1)*TAU, w=dice(i,2)*1.5-.75, r=5.1*Math.sqrt(1-w*w)+.6; keep(Math.floor(8+Math.cos(a)*r),Math.floor(7+Math.sin(a)*r),Math.floor(10+w*7.6),"#f4f7b0"); }
    block(6,5,16,10,9,20,"#7a9a2a",1); block(7,6,18,9,8,21,"#2b2413"); block(6,5,1,10,9,4,G3,1); for(const s of [-1,1]) block(8+s*6-1,8,8,8+s*6+1,10,12,"#ffd23f",1);
    const b=new Blocks().grid(cells,.083,[8,5,8]); b.m=null; for(let i=0;i<5;i++){ const a=i*TAU/5; b.box(Math.cos(a)*.145,.585,-.23+Math.sin(a)*.145,.135,.06,.135,"#ffd23f"); } b.box(0,.60,-.23,.105,.08,.105,"#f08a2c"); return b.geo(); })(),m.block,head); plant.add(head); gourd.castShadow=true;
  const seed=add(new Blocks().box(0,-.045,0,.09,.09,.13,"#f4f7b0").geo(),m.block); seed.castShadow=false;

  /* ---- slimes: a dome of jelly, two upright eyes, a small mouth, looking at the gourd and a little at you. They move, and the
     sun's shadows in this room stand still: so they cast none, and the room gives them soft blots ---- */
  const body=(()=>{ const g=new THREE.SphereGeometry(.5,44,30), p=g.attributes.position, c=[], lo=new THREE.Color(0xb23fae), hi=new THREE.Color(0xffb4ee), q=new THREE.Color(); for(let i=0;i<p.count;i++){ let x=p.getX(i), y=p.getY(i), z=p.getZ(i); const low=part(-y,-.10,.5); q.copy(lo).lerp(hi,sine(clamp((y+.5)*1.02,0,1))); c.push(q.r,q.g,q.b); x*=1+.20*low; z*=1+.20*low; y=y<-.2?-.2+(y+.2)*.12:y; p.setXYZ(i,x,y+.236,z); } g.setAttribute("color",new THREE.Float32BufferAttribute(c,3)); g.computeVertexNormals(); return g; })();
  const FACE=-.80, cube=new THREE.BoxGeometry(1,1,1), slimes=[.64,.40].map(s=>{ const g=new THREE.Group(), face=new THREE.Group(); all.add(g); add(body,m.slime,g).castShadow=false; g.add(face); face.rotation.y=FACE; const bit=(mat,x,y,z,w,h,d)=>{ const o=add(cube,mat,face,x,y,z); o.scale.set(w,h,d); o.castShadow=false; };
    for(const e of [-1,1]){ bit(m.ink,e*.15,.40,.455,.095,.17,.08); bit(m.glint,e*.15-.02,.445,.50,.042,.052,.012); } bit(m.ink,0,.265,.515,.08,.034,.05); return {g,face,s}; });
  // what a seed knocks off: it flies, lies on the wood, and the roots drink it
  const drops=Array.from({length:7},(_,i)=>{ const o=add(new THREE.SphereGeometry(1,16,10),m.goo); o.castShadow=false; o.userData={a:dice(i,3),b:dice(i,5),s:.045+.045*dice(i,9)}; return o; });

  const mouth=new THREE.Vector3(), aim=new THREE.Euler();
  /* The gourd: `inhale` draws breath, `kick` is the shot running down the stalk, dx is where the slime is, `to` turns it to you. */
  function gourdAt(t,wind,inhale,kick,dx,to=0){
    const lean=Math.sin(t*1.3)*.03*wind-inhale*.16-kick*.10, high=.86*(1-inhale*.06), bend=y=>lean*(y/.86)**2-.09*(1-y/.86); stalk.forEach((b,i)=>{ const y=i/7*high; b.position.set(bend(y),y,0); b.rotation.z=-lean*(i/7)*1.2; });
    head.position.set(bend(high),high,0); const down=Math.atan2(high-.18+.78-.55,dx-head.position.x); aim.set(mix(down*.62-inhale*.30+kick*.16,.10,to),Math.PI/2-.42-to*.72,to*.10*Math.sin(t*2.1),"YXZ"); head.quaternion.setFromEuler(aim); gourd.scale.set(1+inhale*.13-kick*.07,1+inhale*.13-kick*.07,1-inhale*.10+kick*.12);
    leaves.forEach((l,i)=>{ l.rotation.x=Math.sin(t*1.1+i*1.7)*.035*wind+kick*.05; }); mouth.set(0,.17,1.06).applyQuaternion(head.quaternion).add(head.position).add(plant.position); }
  const seedAt=(f,t,x,y,z)=>{ seed.visible=f>0&&f<1; if(seed.visible){ seed.position.set(mix(mouth.x,x,f),mix(mouth.y,y,f)+Math.sin(Math.PI*f)*.14,mix(mouth.z,z,f)); seed.rotation.set(t*9,1.1,t*5); } };
  /* One round: it creeps, the gourd draws breath and spits, the slime is thrown back and leaves some of itself behind.
     `run` is how far away the shelf ends. `to`, 0 to 1: a hand is near, and both look up at you. */
  const LOOP=6.4, SHOT=3.1, FLY=.40, NEAR=2.0; let run=4;
  function at(t,wind=1,to=0){
    const k=((t%LOOP)+LOOP)%LOOP, HIT=SHOT+FLY, inhale=sine(part(k,SHOT-.75,SHOT-.08))*(1-out(part(k,SHOT-.06,SHOT+.05))), kick=k>SHOT?Math.exp(-5.5*(k-SHOT))*Math.cos((k-SHOT)*16):0;
    const first=Math.max(NEAR+.5,run*.62), walk=k<HIT?part(k,0,HIT):0, soft=x=>x-.045*Math.sin(x*TAU), x1=k<HIT?mix(first,NEAR,soft(walk*4)/4):mix(NEAR,first,out(part(k,HIT,HIT+.62))), push=k<HIT?.5-.5*Math.cos(walk*4*TAU):0, hurt=k>HIT?Math.exp(-4.2*(k-HIT))*Math.sin((k-HIT)*19):0, air=k>HIT?Math.sin(Math.PI*part(k,HIT,HIT+.62))*.28:0;
    slimes.forEach((s,i)=>{ const x=i?Math.min(run-.26,first+.82+.10*Math.sin(t*.9)):x1, q=(i?.06*Math.sin(t*3.1):.12*push+.34*hurt)-.10*to; s.g.position.set(x,i?0:air,i?-.14:.12); s.g.scale.set(s.s*(1+q),s.s*(1-q),s.s*(1+q*.6)); s.face.rotation.y=mix(FACE,-.12,to); });
    gourdAt(t,wind,inhale,kick,x1,to*(1-inhale)*(k>SHOT&&k<HIT+.4?0:1)); seedAt(part(k,SHOT,HIT),t,NEAR-.12,.26,.20);
    const since=((k-HIT)+LOOP)%LOOP; drops.forEach(o=>{ const {a,b,s}=o.userData, fly=.34+.20*b, x0=NEAR+.05, x=x0+(a-.35)*.95, z=.12+(b-.45)*.55, p=part(since,0,fly), gone=1-part(since,2.2+1.6*a,3.4+1.8*a); o.visible=gone>.02; const flat=p<1?0:1; o.position.set(mix(x0,x,p),flat?s*.16*gone:mix(.22,0,p)+Math.sin(Math.PI*p)*(.30+.25*a),mix(.12,z,p)); o.scale.set(s*(flat?1.55:1)*Math.sqrt(gone),s*(flat?.26:1)*gone,s*(flat?1.45:1)*Math.sqrt(gone)); });
  }
  /* A touch. t in seconds; from: where the slime was; glass: the place just before your eyes, and how big it is there
     when it covers all you see: {x,y,z,s} in the pot's own measure; face: how much smaller its face is than the rest of
     it by then, so both eyes fit. It sticks from STUCK on. */
  const SHOOT=.42, STRUCK=.56, STUCK=1.18; let start=null;
  function leap(t,glass){
    const s=slimes[0]; if(!start) start={p:s.g.position.clone(),r:s.face.rotation.y}; const p=start.p;
    const inhale=sine(part(t,.02,SHOOT-.05))*(1-out(part(t,SHOOT-.03,SHOOT+.05))), kick=t>SHOOT?Math.exp(-5.5*(t-SHOOT))*Math.cos((t-SHOOT)*16):0, cower=sine(part(t,.04,.34)); gourdAt(t,1,inhale*1.25,kick,p.x);
    seedAt(part(t,SHOOT,STRUCK),t,p.x-.12,.26,p.z);
    const f=part(t,STRUCK,STUCK), go=f*f*(3-2*f)*.35+f*f*f*.65, hit=t>STUCK?Math.exp(-7*(t-STUCK))*Math.cos((t-STUCK)*26):0, big=mix(s.s,glass.s,go), low=.33; // the middle of its face is a third up
    const y=mix(p.y+low*s.s,glass.y,go)+Math.sin(Math.PI*f)*(1-f)*.9, q=t<STRUCK?.26*cower:0, flat=mix(1,.20,part(f,.80,1));
    s.g.position.set(mix(p.x,glass.x,go),y-low*big*(1-q),mix(p.z,glass.z,go)); s.g.scale.set(big*(1+q+hit*.10),big*(1-q-hit*.08),big*flat); s.g.rotation.z=Math.sin(f*Math.PI)*-.5; s.face.rotation.y=mix(start.r,0,part(t,.05,STRUCK+.25)); const small=mix(1,glass.face,part(f,.35,1)); s.face.scale.set(small,small,1); s.face.position.set(0,low*(1-small),0);
    drops.forEach(o=>{ const {a,b,s:w}=o.userData, c=t-STRUCK; o.visible=c>0&&c<.7; if(o.visible){ o.position.set(p.x+(a-.3)*2.6*c,.3+(1.4+1.6*b)*c-4.6*c*c,p.z+(b-.2)*2.2*c); o.scale.setScalar(w*(1-c/.7)); } });
  }
  function home(){ start=null; const s=slimes[0]; s.g.rotation.z=0; s.face.scale.set(1,1,1); s.face.position.set(0,0,0); }
  return {all,at,leap,home,STUCK,wear(env,night){ m.block.color.setScalar(mix(1,2.3,night)); m.glaze.color.set(0x2f8c86).multiplyScalar(mix(1,1.5,night)); for(const n of ["glaze","slime","goo"]) m[n].envMap=env; m.glaze.envMapIntensity=.7; m.slime.envMapIntensity=m.goo.envMapIntensity=.8; m.slime.emissiveIntensity=mix(.30,.46,night); },reach(r){ run=r; },shadow:()=>slimes.map(s=>({x:s.g.position.x,y:s.g.position.y,z:s.g.position.z,r:s.s})),shown(on){ seed.visible=on; for(const o of drops) o.visible=on; }};
}
