/* Mettle's medal as a thing you could drop on your foot: seven days round it, and a bar of metal for every habit
   that was kept, longer the longer it has been kept without a gap. So no two weeks give the same medal.
   The measures are Mettle's own (its big medal on Today); the bars, the ring and the mark are built, not painted,
   so they catch the light one after the other when it turns. Radius 1, facing +z, 0 degrees up, clockwise.
   On the shelf it is silver and shows a whole week that was won. The back is blank until struck(true): then it is
   gold, with the same week. While it is gold, visit() quietly makes its other side today's medal, in the metal
   Mettle has for it today: grey steel while there is no medal yet, then bronze, silver, gold.
   The bars come from mettle.json, which tools/renew.mjs reads off the app. */
import * as THREE from "three";
export const GOLD=0xf6c65c;
const SPAN=1.8, N=1024, HIGH=.027, TAU=Math.PI*2, DAYS="MTWTFSS";
const METAL={gold:[1,.70,.20],silver:[.90,.93,.97],bronze:[.88,.43,.21],steel:[.46,.48,.52]}, {silver:SILVER,gold:WON}=METAL, shade=(c,k)=>new THREE.Color().setRGB(...c.map(v=>v*k));

/* The even light of the room belongs on walls and wood. Metal shows only what it reflects: lit evenly it looks
   like caramel. So for metal that light is taken out again before the reflections are added. */
const dull="#ifdef RE_IndirectSpecular\nirradiance=vec3(0.); radiance=vec3(0.);\n#endif\n#include <lights_fragment_maps>";
export const onlyReflects=m=>{ m.onBeforeCompile=s=>{ s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_maps>",dull); }; m.customProgramCacheKey=()=>"metal"; return m; };
/* The medal's own metal can do two things more. cool: silver keeps its colour in a yellow room. there: 0 is the
   room's way from light to a picture, 1 is Mettle's, so that the last picture here is the first one there. And it
   is only darker in its grooves, as in Mettle: three.js would colour them, which turned bronze red there. */
const minted=(m,side)=>{ m.onBeforeCompile=s=>{ Object.assign(s.uniforms,side); s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nuniform float cool,there;").replace("#include <lights_fragment_maps>",dull)
    .replace("#include <aomap_fragment>","#ifdef USE_AOMAP\nreflectedLight.indirectSpecular*=texture2D(aoMap,vAoMapUv).r;\n#endif").replace("#include <tonemapping_fragment>",`vec3 lit=gl_FragColor.rgb; lit=mix(lit,dot(lit,vec3(.35,.5,.15))*vec3(.95,1.,1.085),cool); gl_FragColor.rgb=lit;
      #include <tonemapping_fragment>
      gl_FragColor.rgb=mix(gl_FragColor.rgb,clamp(lit*(2.51*lit+.03)/(lit*(2.43*lit+.59)+.14),0.,1.),there);`); }; m.customProgramCacheKey=()=>"minted"; return m; };

/* The studio Mettle's medal stands in: by day light everywhere and black flags, so the edges have something to
   show; by night a strip of light on either side and one overhead. The same sums as in Mettle, painted on a ball. */
export function studio(R,dark){
  const s=new THREE.Scene(), ball=new THREE.Mesh(new THREE.SphereGeometry(20,64,48),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader:`varying vec3 d; float box(vec2 p,vec2 c,vec2 s,float b){ vec2 q=abs(p-c)-s; return (1.-smoothstep(-b,b,q.x))*(1.-smoothstep(-b,b,q.y)); }
      void main(){ vec3 e=normalize(d), c; vec2 p=e.xy/(1.+max(e.z,-.75)); const float b=.05;
        ${dark?`c=vec3(.016,.017,.020)+vec3(.075)*smoothstep(-.1,.8,p.y); c+=vec3(1.75,1.78,1.85)*box(p,vec2(-.27,.13),vec2(.075,.42),b); c+=vec3(.30)*exp(-abs(p.x+.27)*5.); c+=vec3(1.)*box(p,vec2(.10,.50),vec2(.34,.07),b+.02); c+=vec3(.55,.50,.45)*box(p,vec2(.50,-.05),vec2(.035,.36),b);`
        :`c=mix(vec3(.26),vec3(1.05),smoothstep(-.32,.40,p.y-.55*p.x)); c*=1.-.85*box(p,vec2(-.24,-.10),vec2(.05,.42),b+.05); c*=1.-.80*box(p,vec2(.40,-.02),vec2(.10,.46),b+.05); c+=vec3(1.5)*box(p,vec2(-.02,.34),vec2(.20,.13),b);`} gl_FragColor=vec4(c,1.); }`}));
  s.add(ball); const g=new THREE.PMREMGenerator(R), t=g.fromScene(s).texture; g.dispose(); ball.geometry.dispose(); ball.material.dispose(); return t;
}

export async function makeMedal(R,{now:today,won,metal:is},breathe){
  const dome=r=>.082+.0425*(1-r*r); // the face swells a little, so a light travels across it

  /* ---- the face: fine lines as metal flows under a die, the seven letters, and the dark beside the bars ----
     Painted as heights (red: what is stamped, green: what stands on it), turned into slopes on the graphics card. */
  const at=(r,a)=>[Math.sin(a)*r,Math.cos(a)*r], corners=([a,w,r0,r1],s,e)=>{ const h=w*.44*s; return [[r0+e,-h*.62],[r1-e,-h],[r1-e,h],[r0+e,h*.62]].map(([r,q])=>at(r,a+q)); };
  function heights(lines){
    const c=document.createElement("canvas"); c.width=c.height=N; const g=c.getContext("2d"), u=N/SPAN; g.fillStyle="#000"; g.fillRect(0,0,N,N); if(!lines) return c;
    g.translate(N/2,N/2); g.globalCompositeOperation="lighter"; g.fillStyle="#f00"; g.font=`700 ${.088*u}px Minted,Jakarta,system-ui,sans-serif`; g.textAlign="center"; g.textBaseline="middle";
    [...DAYS].forEach((d,i)=>{ g.save(); g.rotate(TAU/7*(i+.5)); g.fillText(d,0,-.815*u); g.restore(); });
    g.fillStyle=g.strokeStyle="#0f0"; for(const l of lines) if(l[1]){ g.beginPath(); for(const [x,y] of corners(l,1,0)) g.lineTo(x*u,-y*u); g.fill(); }
    g.lineWidth=.014*u; g.beginPath(); g.arc(0,0,.265*u,0,7); g.stroke(); g.lineWidth=.0575*u; g.lineCap=g.lineJoin="round"; for(const y of [-.0525,.040]){ g.beginPath(); g.moveTo(-.125*u,(y+.0775)*u); g.lineTo(0,(y-.035)*u); g.lineTo(.125*u,(y+.0775)*u); g.stroke(); }
    return c;
  }
  const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1), quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null), stage=new THREE.Scene(); stage.add(quad);
  const shader=slopes=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{h:{value:null},px:{value:1/N}},
    vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader:`varying vec2 u; uniform sampler2D h; uniform float px;
      float hash(float n){ return fract(sin(n)*43758.5453); }
      float band(float a){ float i=floor(a), f=fract(a); return mix(hash(i),hash(i+1.),f*f*(3.-2.*f))-.5; }
      void main(){ vec2 p=(u-.5)*${SPAN.toFixed(1)}, g=vec2(0.); float w=0., s=0., wide=0., bars=0., r=length(p)+1e-4, a=atan(p.y,p.x);
        for(int y=-3;y<=3;y++) for(int x=-3;x<=3;x++){ vec2 o=vec2(float(x),float(y)); float k=exp(-dot(o,o)/5.), v=texture2D(h,u+o*px*1.05).r; g+=o*v*k; s+=v*k; w+=k; vec2 far=texture2D(h,u+o*px*10.).rg; wide+=max(far.r*.6,far.g); }
        s/=w; wide/=49.; bars=texture2D(h,u).g; float up=smoothstep(.25,.7,s);
        ${slopes?`float flow=(band(a*52.)*.6+band(a*151.+4.)*.4)*smoothstep(.05,.30,r)*(1.-up)*.13;
        vec2 n=-g/w*7.5+vec2(-p.y,p.x)/r*flow; gl_FragColor=vec4(normalize(vec3(n,1.))*.5+.5,1.);`
        :`float worn=band(a*9.+r*7.)*band(p.x*13.+p.y*5.), gutter=1.-.5*smoothstep(.80,.895,r); float ao=clamp(1.-(wide-s*.6)*1.3*(1.-bars),.25,1.)*gutter; gl_FragColor=vec4(ao*(ao*.5+.5),mix(.27,.13,up)+worn*.07,1.,1.);`} }`});
  const passes=[shader(true),shader(false)];
  async function struckInto(canvas,only){ await breathe();
    const h=new THREE.CanvasTexture(canvas); h.generateMipmaps=false; h.minFilter=h.magFilter=THREE.LinearFilter; h.colorSpace=THREE.NoColorSpace;
    const maps=passes.map((p,i)=>{ if(only&&!i) return only.normalMap; const t=new THREE.WebGLRenderTarget(N,N,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,anisotropy:8,depthBuffer:false}); p.uniforms.h.value=h; quad.material=p; R.setRenderTarget(t); R.render(stage,cam); return t.texture; });
    R.setRenderTarget(null); h.dispose(); return {normalMap:maps[0],roughnessMap:maps[1],metalnessMap:maps[1],aoMap:maps[1]};
  }
  const plain=await struckInto(heights()), whole=await struckInto(heights(won)), now=await struckInto(heights(today),whole); await breathe();
  passes.forEach(p=>p.dispose());

  /* ---- metal: each side has its own ---- */
  const metal=(c,side,o={})=>minted(new THREE.MeshStandardMaterial({color:c,metalness:1,roughness:.12,emissive:0xff7a1e,emissiveIntensity:0,...o}),side);
  const silver={cool:{value:.72},there:{value:0}}, gold={cool:{value:0},there:{value:0}};
  const make=(c,side,maps)=>({rim:metal(shade(c,1),side),face:metal(shade(c,.80),side,{roughness:1,...maps}),mark:metal(shade(c,1.25),side,{roughness:.12})});
  const front=make(SILVER,silver,whole), back=make(SILVER,gold,plain), edge=metal(shade(SILVER,.9),silver,{roughness:.16}), near=[front.rim,front.face,front.mark,edge], far=[back.rim,back.face,back.mark], metals=[...near,...far];

  /* ---- shapes ---- */
  const face=(()=>{ const g=new THREE.RingGeometry(0,.900,128,16), p=g.attributes.position, uv=g.attributes.uv; for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i); p.setZ(i,dome(Math.hypot(x,y))); uv.setXY(i,x/SPAN+.5,y/SPAN+.5); } g.computeVertexNormals(); return g; })();
  const rim=(()=>{ const pts=[new THREE.Vector2(.995,.070),...Array.from({length:19},(_,i)=>{ const t=i/18*Math.PI; return new THREE.Vector2(.945+Math.cos(t)*.050,.084+Math.sin(t)*.050); }),new THREE.Vector2(.895,.070)]; const g=new THREE.LatheGeometry(pts,160); g.rotateX(Math.PI/2); return g; })();
  const reeds=(()=>{ // a hundred and thirty of them, cut for real, so the outline is not a smooth circle
    const count=130, per=6, n=count*per, pos=[], idx=[], rows=[[-.084,0],[-.066,1],[.066,1],[.084,0]]; for(const [z,cut] of rows) for(let i=0;i<=n;i++){ const a=i/n*TAU, w=Math.pow(.5-.5*Math.cos(i/per*TAU),1.4), r=.984+.013*(cut?w:.35); pos.push(Math.cos(a)*r,Math.sin(a)*r,z); }
    for(let q=0;q<rows.length-1;q++) for(let i=0;i<n;i++){ const a=q*(n+1)+i, b=a+n+1; idx.push(a,a+1,b,b,a+1,b+1); }
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals(); return g; })();

  /* All that stands on a face, as one piece: a bar for each line (seven steps up, narrower at each, so it is round
     along its back and mitred at its ends), a bead where nothing was kept, the ring, and Mettle's two chevrons. */
  function relief(lines){
    const pos=[], nor=[], idx=[], STEPS=6;
    const take=(g,m)=>{ g.applyMatrix4(m); const k=pos.length/3; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); idx.push(...Array.from(g.index.array,i=>i+k)); g.dispose(); };
    for(const l of lines){ const [a,w,r0,,top]=l; if(!w){ const [x,y]=at(r0,a); take(new THREE.SphereGeometry(1,10,6),new THREE.Matrix4().makeScale(.0095,.0095,HIGH*top).setPosition(x,y,dome(r0))); continue; }
      const p=[], tri=[], ring=Array.from({length:STEPS+1},(_,j)=>corners(l,1-(j?(j-.5)/STEPS:0),.066*(j?(j-.5)/STEPS:0)).map(([x,y])=>[x,y,dome(Math.hypot(x,y))+(j?HIGH*top*Math.sin(j/STEPS*Math.PI/2):-.006)]));
      for(let c=0;c<4;c++){ const k=p.length/3; for(const q of ring) p.push(...q[c],...q[(c+1)%4]); for(let j=0;j<STEPS;j++){ const A=k+j*2; tri.push(A,A+2,A+1,A+1,A+2,A+3); } }
      { const k=p.length/3; for(const q of ring[STEPS]) p.push(...q); tri.push(k,k+2,k+1,k,k+3,k+2); }
      const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(p,3)); g.setIndex(tri); g.computeVertexNormals(); take(g,new THREE.Matrix4()); }
    take(new THREE.TorusGeometry(.265,.0098,10,120),new THREE.Matrix4().makeScale(1,1,1.4).setPosition(0,0,dome(.265)));
    const len=Math.hypot(.125,.1125), turn=Math.atan2(.1125,.125), r=.0288; for(const y of [.0875,-.005]) for(const s of [-1,1]) take(new THREE.CapsuleGeometry(r,len,8,20),new THREE.Matrix4().compose(new THREE.Vector3(s*.0625,y-.05625,dome(.08)),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),Math.PI/2-s*turn),new THREE.Vector3(1,1,HIGH/r)));
    const g=new THREE.BufferGeometry(); g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3)); g.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3)); g.setIndex(idx); return g;
  }

  const pivot=new THREE.Group(), part=(g,mat,to=pivot)=>{ const o=new THREE.Mesh(g,mat); o.castShadow=o.receiveShadow=true; to.add(o); return o; };
  part(reeds,edge);
  const week=relief(won), sides=[front,back].map((m,i)=>{ const g=new THREE.Group(); g.rotation.y=i*Math.PI; pivot.add(g); part(rim,m.rim,g); part(face,m.face,g).castShadow=false; return g; });
  const onShelf=part(week,front.mark,sides[0]), inGold=part(week,back.mark,sides[1]), onToday=part(relief(today),front.mark,sides[0]); onToday.visible=false;

  const tint=(m,c)=>{ for(const [k,f] of [["rim",1],["face",.80],["mark",1.25]]) m[k].color.copy(shade(c,f)); };
  const strike=yes=>{ Object.assign(back.face,yes?whole:plain); inGold.visible=yes; tint(back,yes?WON:SILVER); gold.cool.value=yes?0:.72; }; strike(false);
  // Mettle's own sums: how much of the colour round a metal it leaves out, and how bright its studio is for it
  const M=METAL[is]??SILVER, cool=Math.min(.8,Math.max(0,(M[2]/M[0]-.35)*1.4)), warm=Math.min(1,cool*1.3), there=M.map((v,i)=>v*([1.10,.88,.74][i]*(1-warm)+warm));
  return {pivot,metals,
    struck:strike, all(yes){ onToday.visible=yes; }, // all: once, so that the graphics card has everything before the first touch
    heat(v){ back.mark.emissiveIntensity=v*1.1; back.face.emissiveIntensity=v*.16; back.rim.emissiveIntensity=v*.10; },
    glow(v){ for(const x of near) x.envMapIntensity=v*.76; for(const x of far) x.envMapIntensity=v*1.3; }, // silver throws the window back harder than gold
    // the side that faces away is about to be Mettle's: today's lines, today's metal, and Mettle's studio round it
    visit(env,dark){ silver.there.value=1; silver.cool.value=cool; Object.assign(front.face,now); onToday.visible=true; onShelf.visible=false; tint(front,there); edge.color.copy(shade(there,.9)); for(const x of near){ x.envMap=env; x.envMapIntensity=dark?1:1.16-.2*cool; } },
    home(){ silver.there.value=0; silver.cool.value=.72; Object.assign(front.face,whole); onToday.visible=false; onShelf.visible=true; tint(front,SILVER); edge.color.copy(shade(SILVER,.9)); }};
}
