/* Verdance, live: the island in small, drawn with WebGL 2. No library, no request to anyone else.
   The blocks (media/island.bin, airship.bin: gzip, 20 bytes a block) and the shader core come from the loading-screen round (tools/loading_model.py
   "Verdance in small": the island's real heights and tiles, landmarks taller than life). New here: a
   camera the page drives, day / golden hour / night, lamp light, birds, three
   faces a block instead of five, and the rules that keep it light (see `Live` at the end). */
(() => {
'use strict';
const HERE = new URL('./', document.currentScript.src).href; // changed for this site: the files lie beside this one
const { sin, cos, min, max, PI, exp, hypot, floor } = Math;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const mix = (a, b, t) => a + (b - a) * t;
const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };

const HEAD = `#version 300 es
precision highp float;precision highp int;
uniform float uFar;              // where the far air begins
uniform vec3 uDay;               // how much day, golden hour and night (they add up to 1)
vec3 tod(vec3 d,vec3 g,vec3 n){return d*uDay.x+g*uDay.y+n*uDay.z;}
`;
const CORE = `
float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h1(vec3(i,1.)),h1(vec3(i+vec2(1,0),1.)),f.x),mix(h1(vec3(i+vec2(0,1),1.)),h1(vec3(i+vec2(1,1),1.)),f.x),f.y);}
vec3 sky_at(vec3 d,vec3 sun){
  float h=d.y,s=max(dot(d,sun),0.);
  float near=max(dot(normalize(vec3(d.x,0.,d.z)+.0001),normalize(vec3(sun.x,0.,sun.z))),0.);
  vec3 low=tod(mix(vec3(.55,.79,1.),vec3(.98,.88,.80),near*near),mix(vec3(.98,.60,.55),vec3(1.,.72,.36),near*near),vec3(.20,.27,.52));
  vec3 mid=tod(vec3(.30,.65,.99),vec3(.84,.50,.70),vec3(.10,.16,.40)),top=tod(vec3(.10,.34,.82),vec3(.22,.26,.62),vec3(.035,.055,.20));
  vec3 c=mix(low,mid,smoothstep(-.02,.20,h));c=mix(c,top,smoothstep(.12,.75,h));
  c+=tod(vec3(1.,.62,.30)*.24,vec3(1.,.50,.18)*.55,vec3(.20,.28,.60)*.22)*pow(s,7.)+tod(vec3(1.,.86,.62)*1.6,vec3(1.,.72,.38)*1.8,vec3(.7,.8,1.)*1.1)*pow(s,mix(380.,900.,uDay.z));
  return c*c*1.05;}
vec4 paint(vec3 col,int kind,vec3 n,vec2 uv,float size,vec3 at,float seed,float now){
  vec2 cell=floor(uv*size*4.);float k=h1(vec3(cell,floor(seed*97.)+n.x*3.+n.y*5.)),glow=0.;
  if(kind==6&&n.y<.5){float drip=.62-.22*h1(vec3(cell.x,seed*31.,2.));if(uv.y<drip)col=vec3(.275,.115,.042);}
  if(kind==2){vec2 p=floor(at.xz*4.)/4.;float w=sin(p.x*1.3+now*1.3)+sin(p.y*1.7-now*1.1)+sin((p.x+p.y)*.9+now*.7);col=mix(col*(.92+.10*w),vec3(.75,.96,1.),step(2.25,w)*.7);k=.5;}
  else if(kind==4){float f=h1(vec3(floor((at.x+at.z)*4.),floor(at.y*2.+now*11.),3.));col=mix(col,vec3(.92,1.,1.),step(.55,f)*.75);k=.5;}
  else if(kind==3){glow=1.;k=.5;}
  else if(kind==1)k=k*1.5-.25;
  else if(kind==7)glow=.34;
  return vec4(col*(.90+.20*k),glow);}
vec3 light_block(vec4 p,vec3 n,float corner,float sun_top,float sun_side,vec3 sun){
  float up=n.y,see=up>.5?sun_top:sun_side,lam=max(dot(n,sun),0.)*see,ao=.42+.58*corner;
  vec3 sky=mix(vec3(.30,.34,.52),vec3(.44,.60,.95),up*.5+.5)*.78*tod(vec3(1.),vec3(1.02,.80,.92),vec3(.20,.27,.50));
  vec3 bounce=tod(vec3(1.,.72,.55)*.22,vec3(1.,.55,.40)*.26,vec3(.10,.14,.30)*.2)*clamp(.6-up,0.,1.);
  vec3 c=p.rgb*(sky*ao+bounce*ao+tod(vec3(1.,.84,.58)*2.35,vec3(1.,.56,.26)*2.7,vec3(.30,.44,.86)*.62)*lam*(.65+.35*corner));
  return c+p.rgb*p.w*tod(vec3(1.6,1.15,.65),vec3(2.6,1.7,.8),vec3(3.6,2.1,.8));}
// worked out at a block's corners, not at every pixel: the colour of the air there, and how much of it
vec4 air(vec3 at,vec3 eye,vec3 sun,float haze){vec3 d=at-eye;float l=length(d);
  vec3 s=sky_at(normalize(vec3(d.x,max(d.y,0.)+.04*l,d.z)),sun),m=tod(vec3(.62,.62,.86),vec3(.72,.46,.60),vec3(.07,.10,.26));
  float a=smoothstep(-24.,-47.,at.y)*.60*haze,b=(1.-exp(-max(l-uFar,0.)*.0016))*haze,k=1.-(1.-a)*(1.-b);
  return vec4(k>.001?(m*a*(1.-b)+s*b)/k:s,k);}
float cloud_h(vec2 p,float now){float a=n2(p*.026+vec2(now*.020,now*.008)),b=n2(p*.080-vec2(now*.030,0.)),r=length(p*vec2(1.,1.15));
  float ring=exp(-(r-80.)*(r-80.)/420.);return -44.+26.*a*a+12.*b*(.35+a)+7.*ring*b;}
vec3 light_cloud(vec3 n,vec3 at,float shade_k,vec3 sun){
  vec3 base=mix(tod(vec3(.20,.40,.86),vec3(.50,.38,.66),vec3(.20,.26,.50)),vec3(1.,.98,.98),sqrt(clamp((at.y+43.)/24.,0.,1.)));float lam=max(dot(n,sun),0.);
  return base*(tod(vec3(.30,.47,.86),vec3(.52,.40,.70),vec3(.055,.080,.20))*(.75+.35*n.y)+tod(vec3(1.,.80,.60)*1.0,vec3(1.,.55,.32)*1.35,vec3(.16,.22,.44)*.6)*lam*shade_k);}
float tone1(float x){return clamp((x*(2.35*x+.10))/(x*(2.05*x+.62)+.14),0.,1.);}
vec3 tone(vec3 c){return vec3(tone1(c.r),tone1(c.g),tone1(c.b));}
vec3 out_c(vec3 c){return pow(tone(c),vec3(1./2.2));}
vec3 n_of(int f){return f==0?vec3(1,0,0):f==1?vec3(-1,0,0):f==2?vec3(0,1,0):f==3?vec3(0,0,1):f==4?vec3(0,0,-1):vec3(0,-1,0);}
vec3 u_of(int f){return f==0?vec3(0,1,0):f==1?vec3(0,0,1):f==2?vec3(0,0,1):f==3?vec3(1,0,0):f==4?vec3(0,1,0):vec3(1,0,0);}
vec3 v_of(int f){return f==0?vec3(0,0,1):f==1?vec3(0,1,0):f==2?vec3(1,0,0):f==3?vec3(0,1,0):f==4?vec3(1,0,0):vec3(0,0,1);}
// a block shows the eye three faces at most: 18 corners, not 30
int face_of(int slot,vec3 c,vec3 eye){return slot==0?(eye.x>c.x?0:1):slot==1?(eye.y>c.y?2:5):(eye.z>c.z?3:4);}
int corner(int q){return q==0?0:q==1?1:q==2?2:q==3?0:q==4?2:3;}
`;
const BLOCK_VS = HEAD + CORE + `
layout(location=0) in vec3 aP;layout(location=1) in vec2 aSK;layout(location=2) in vec4 aC;layout(location=3) in vec4 aT;layout(location=4) in vec4 aO;
uniform mat4 uVP,uModel;uniform vec3 uEyeM,uEye,uSun;uniform float uNow,uSway,uHaze;out vec4 vAir;
flat out int vKind;flat out vec3 vN;flat out float vSeed;flat out float vSize;flat out vec2 vSun;out vec3 vW;out vec3 vCol;out vec2 vUV;out float vAO;
void main(){
  vec3 c=aP*.25;float size=aSK.x*.5;int kb=int(aSK.y+.5);int kind=kb>=8?kb-8:kb;
  int f=face_of(gl_VertexID/6,c,uEyeM),k=corner(gl_VertexID%6);
  vec3 n=n_of(f),u=u_of(f),v=v_of(f);float su=(k==1||k==2)?1.:-1.,sv=k>=2?1.:-1.,seed=h1(floor(c*4.+.5)+7.);
  vec3 loc=(n+u*su+v*sv)*.5*size;
  float ao=f<5?float((int((f==0?aT.w:f==1?aO.x:f==2?aO.y:f==3?aO.z:aO.w)+.5)>>(k*2))&3)/3.:.4;
  if(kind==1)c.xz+=uSway*.07*vec2(sin(uNow*1.3+c.x*.35+c.z*.2),cos(uNow*1.1+c.z*.3));
  if(kind==5)c.xz+=uSway*.12*sin(uNow*3.+c.x*1.7+c.y);
  vec3 at=(uModel*vec4(c+loc,1.)).xyz;n=normalize(mat3(uModel)*n);
  vKind=kind;vN=n;vSeed=seed;vSize=size*2.;vSun=vec2(float(int(aC.w+.5)&15),float(int(aC.w+.5)>>4))/15.;vW=at;
  vCol=aC.rgb/255.;vUV=(f==0||f==4)?vec2(sv,su)*.5+.5:vec2(su,sv)*.5+.5;vAO=ao;
  vAir=air(at,uEye,uSun,uHaze);gl_Position=uVP*vec4(at,1.);
}`;
const BLOCK_FS = HEAD + CORE + `
flat in int vKind;flat in vec3 vN;flat in float vSeed;flat in float vSize;flat in vec2 vSun;in vec3 vW;in vec3 vCol;in vec2 vUV;in float vAO;in vec4 vAir;
uniform float uNow;uniform vec3 uSun;out vec4 o;
void main(){
  if(vKind==4&&h1(vec3(floor((vW.x+vW.z)*4.),floor(vW.y*2.+uNow*11.),5.))<smoothstep(-8.,-34.,vW.y))discard;
  vec4 p=paint(pow(vCol,vec3(2.2)),vKind,vN,vUV,vSize,vW,vSeed,uNow);
  o=vec4(out_c(mix(light_block(p,vN,vAO,vSun.x,vSun.y,uSun),vAir.rgb,vAir.a)),1.);
}`;
const CLOUD_VS = HEAD + CORE + `
uniform mat4 uVP;uniform float uNow;uniform vec3 uEye,uSun;uniform int uSide;uniform float uStep;
out vec3 vC;
void main(){
  vec3 vN,vW;float vTop,vK;
  int id=gl_InstanceID,sea=uSide*uSide,k=corner(gl_VertexID%6);vec3 c,e;vK=1.;vTop=0.;
  if(id<sea){
    float g=5.6;int ix=id%uSide,iz=id/uSide;if(uEye.x>0.)ix=uSide-1-ix;if(uEye.z>0.)iz=uSide-1-iz;vec2 cell=vec2(float(ix)-float(uSide)*.5+.5,float(iz)-float(uSide)*.5+.5),p=(cell+floor(uEye.xz*uStep/g))*g;
    float h=floor(cloud_h(p,uNow)/2.2)*2.2;c=vec3(p.x,h-15.,p.y);e=vec3(g,30.,g);vTop=h;
    vec2 sh=(p+uSun.xz/uSun.y*-22.)*vec2(1.,1.2);vK=1.-.62*smoothstep(88.,52.,length(sh));
  }else{
    int j=id-sea,grp=j/26,b=j%26;float gs=h1(vec3(float(grp),3.,1.)),gt=h1(vec3(float(grp),9.,2.));
    float r=118.+90.*gs,a=float(grp)*2.399+uNow*.012*(1.+gt);
    vec3 r3=vec3(h1(vec3(float(b),float(grp),1.))-.5,h1(vec3(float(b),float(grp),2.))-.2,h1(vec3(float(b),float(grp),3.))-.5);
    float sz=max((5.6-6.*length(r3.xz))*(.7+.6*gs),1.2);
    c=vec3(cos(a)*r,-16.+34.*gt*gt+.6*sin(uNow*.3+float(grp)),sin(a)*r)+r3*vec3(26.,3.8,13.);e=vec3(sz*1.5,sz*.75,sz*1.2);
  }
  int f=face_of(gl_VertexID/6,c,uEye);vec3 n=n_of(f);float su=(k==1||k==2)?1.:-1.,sv=k>=2?1.:-1.;
  vW=c+(n+u_of(f)*su+v_of(f)*sv)*.5*e;vN=n;
  vec3 at=vW;bool low=vTop<-.001;if(!low)at.y=mix(-20.,-14.,clamp((vW.y+20.)/60.,0.,1.))+vN.y*2.;
  vC=light_cloud(vN,at,vK,uSun);if(low)vC*=1.-.45*smoothstep(0.,16.,vTop-vW.y);
  vec3 d=vW-uEye;float l=length(d);vC=mix(vC,sky_at(normalize(vec3(d.x,.04*l,d.z)),uSun),1.-exp(-max(l-uFar,0.)*.0060));
  gl_Position=uVP*vec4(vW,1.);
}`;
const CLOUD_FS = HEAD + CORE + `in vec3 vC;out vec4 o;void main(){o=vec4(out_c(vC),1.);}`;
const SKY_VS = `#version 300 es
out vec2 vP;void main(){vP=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2))*2.-1.;gl_Position=vec4(vP,.99999,1.);}`;
const SKY_FS = HEAD + CORE + `in vec2 vP;uniform vec3 uR,uU,uF,uSun;uniform vec2 uTan;uniform float uNow;out vec4 o;
void main(){vec3 d=normalize(uF+uR*vP.x*uTan.x+uU*vP.y*uTan.y);vec3 c=sky_at(d,uSun);
  vec2 s=vec2(atan(d.z,d.x)*60.,d.y*70.);float r=h1(vec3(floor(s),8.));vec2 q=abs(fract(s)-.5);
  c+=uDay.z*step(.965,r)*step(max(q.x,q.y),.10+.10*fract(r*77.))*smoothstep(.0,.25,d.y)*vec3(.8,.9,1.)*(.55+.35*sin(uNow*1.5+r*400.));
  o=vec4(out_c(c),1.);}`;
// the light round each lamp, only when the day goes
const GLOW_VS = HEAD + `layout(location=0) in vec4 aL;uniform mat4 uVP;uniform vec3 uR,uU;uniform float uNow;out vec2 vP;flat out float vS;
void main(){int q=gl_VertexID;vP=vec2(q==1||q==2||q==4?1.:-1.,q==2||q==4||q==5?1.:-1.);vS=.88+.12*sin(uNow*2.3+aL.x*3.+aL.z*5.);
  gl_Position=uVP*vec4(aL.xyz+(uR*vP.x+uU*vP.y)*aL.w*2.6,1.);gl_Position.z-=.004*gl_Position.w;}`;
const GLOW_FS = HEAD + `in vec2 vP;flat in float vS;out vec4 o;void main(){float r=length(vP),a=max(0.,1.-r);o=vec4(vec3(1.,.62,.24)*a*a*vS*(uDay.z*.27+uDay.y*.12),1.);}`;
const BIRD_VS = HEAD + `uniform mat4 uVP;uniform float uNow;flat out float vS;
void main(){int id=gl_InstanceID,q=gl_VertexID;float g=float(id/7),k=float(id%7);float a=uNow*(.10+.02*g)+g*2.1;
  vec3 c=vec3(cos(a)*(46.+13.*g),17.+5.*g+sin(uNow*.5+g)*2.,sin(a)*(38.+11.*g)-10.);vec3 fw=vec3(-sin(a),0.,cos(a)),rt=vec3(cos(a),0.,sin(a));
  float row=floor((k+1.)*.5),side=mod(k,2.)*2.-1.;c-=fw*row*2.1;c+=rt*side*row*1.5+vec3(0.,sin(k*3.+uNow)*.3,0.);
  float w=q<3?-1.:1.;int j=q%3;float flap=sin(uNow*7.+k*1.7+g);vec3 p=j==0?fw*.5:j==1?-fw*.35:rt*w*1.25+vec3(0.,flap*.75,0.)-fw*.25;
  vS=q<3?.9:1.;gl_Position=uVP*vec4(c+p*.95,1.);}`;
const BIRD_FS = HEAD + `flat in float vS;out vec4 o;void main(){o=vec4(tod(vec3(.98,.99,1.),vec3(1.,.86,.76),vec3(.30,.36,.56))*vS,1.);}`;

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = hypot(...a); return a.map(v => v / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; };
const ONE = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
const SUN = norm([-.62, .6, .5]);
const unpack = async url => {
  const r = await fetch(url); if (!r.ok) throw Error(url + ' ' + r.status);
  return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
};

class Scene {
  constructor(canvas, opts = {}) {
    this.cv = canvas; this.o = Object.assign({ clouds: true, sea: 120, ship: true, birds: true, haze: 1, dpr: 1.5 }, opts);
    this.gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: location.hash.includes('shot') });
    if (!this.gl) throw Error('no WebGL 2');
    this.now = 20; this.time = 0; this.dpr = min(window.devicePixelRatio || 1, this.o.dpr);
    this.cam = { x: 0, y: -3, z: 2, r: 176, yaw: .42, pit: .5, fov: .62, sx: 0, sy: 0 };
  }
  prog(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); }
    gl.linkProgram(p); return { p };
  }
  check(P) {
    const gl = this.gl;
    if (!gl.getProgramParameter(P.p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(P.p) + gl.getAttachedShaders(P.p).map(s => gl.getShaderInfoLog(s)).join(' '));
    P.u = {}; for (let i = 0, n = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(P.p, i); P.u[a.name] = gl.getUniformLocation(P.p, a.name); }
  }
  blocks(d) {
    const gl = this.gl, a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    const at = (i, n, t, o) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, false, 20, o); gl.vertexAttribDivisor(i, 1); };
    at(0, 3, gl.SHORT, 0); at(1, 2, gl.UNSIGNED_BYTE, 6); at(2, 4, gl.UNSIGNED_BYTE, 8); at(3, 4, gl.UNSIGNED_BYTE, 12); at(4, 4, gl.UNSIGNED_BYTE, 16); return { a, n: d.length / 20 };
  }
  async load() {
    const gl = this.gl;
    const P = this.P = { block: this.prog(BLOCK_VS, BLOCK_FS), cloud: this.prog(CLOUD_VS, CLOUD_FS), sky: this.prog(SKY_VS, SKY_FS), glow: this.prog(GLOW_VS, GLOW_FS), bird: this.prog(BIRD_VS, BIRD_FS) };
    const [m, s] = await Promise.all([unpack(HERE + 'island.bin'), unpack(HERE + 'airship.bin')]);
    Object.values(P).forEach(p => this.check(p));
    this.empty = gl.createVertexArray(); this.raw = m; this.sides = {}; this.count = m.length / 20; this.ship = this.blocks(s);
    // lamps: every glowing block, one light for those that touch
    const v = new DataView(m.buffer), seen = new Set(), L = [];
    for (let o = 0; o < m.length; o += 20) if ((v.getUint8(o + 7) & 7) === 3) {
      const x = v.getInt16(o, true) / 4, y = v.getInt16(o + 2, true) / 4, z = v.getInt16(o + 4, true) / 4, k = [x, y, z].map(q => floor(q / 1.6)).join();
      if (!seen.has(k)) { seen.add(k); L.push(x, y, z, .7 + v.getUint8(o + 6) * .25); }
    }
    const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(L), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0); gl.vertexAttribDivisor(0, 1); this.lamps = { a, n: L.length / 4 };
    this.size(); return this;
  }
  // nearest blocks first, so hidden ones cost nothing: one order for each eighth of the way round
  island(yaw) {
    const k = ((Math.round(yaw / (PI / 4)) % 8) + 8) % 8; if (this.sides[k]) return this.sides[k];
    const v = new Int16Array(this.raw.buffer), n = this.count, x = sin(k * PI / 4), z = cos(k * PI / 4), bins = new Uint32Array(1025), at = new Uint16Array(n), out = new Uint8Array(n * 20);
    for (let i = 0; i < n; i++) bins[(at[i] = clamp(floor(512 - (v[i * 10] * x + v[i * 10 + 2] * z + v[i * 10 + 1] * .5) * .8), 0, 1023)) + 1]++;
    for (let i = 0; i < 1024; i++) bins[i + 1] += bins[i];
    const src = new Uint32Array(this.raw.buffer), dst = new Uint32Array(out.buffer);
    for (let i = 0; i < n; i++) { const j = bins[at[i]]++; for (let q = 0; q < 5; q++) dst[j * 5 + q] = src[i * 5 + q]; }
    return this.sides[k] = this.blocks(out);
  }
  size() { const r = this.cv.getBoundingClientRect(); this.W = max(2, r.width); this.H = max(2, r.height); const w = Math.round(this.W * this.dpr), h = Math.round(this.H * this.dpr); if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } }
  draw() {
    const gl = this.gl, P = this.P, c = this.cam, o = this.o, now = this.now, asp = this.W / this.H;
    const e = [c.x + sin(c.yaw) * cos(c.pit) * c.r, c.y + sin(c.pit) * c.r, c.z + cos(c.yaw) * cos(c.pit) * c.r];
    const F = norm([c.x - e[0], c.y - e[1], c.z - e[2]]), R = norm(cross(F, [0, 1, 0])), U = cross(R, F), ty = Math.tan(c.fov / 2), nr = .5, fr = 900;
    // sx, sy move the picture on the page without turning it (1 = half the page)
    const pj = new Float32Array([1 / (ty * asp), 0, 0, 0, 0, 1 / ty, 0, 0, -(c.sx || 0), -(c.sy || 0), -(fr + nr) / (fr - nr), -1, 0, 0, -2 * fr * nr / (fr - nr), 0]);
    const VP = mul(pj, new Float32Array([R[0], U[0], -F[0], 0, R[1], U[1], -F[1], 0, R[2], U[2], -F[2], 0, -dot(R, e), -dot(U, e), dot(F, e), 1]));
    const t = this.time, day = [clamp(1 - t * 2), 1 - Math.abs(t * 2 - 1), clamp(t * 2 - 1)];
    const use = g => { gl.useProgram(g.p); const u = g.u; gl.uniform3fv(u.uDay, day); if (u.uFar) gl.uniform1f(u.uFar, max(150, c.r * .85)); if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, VP); if (u.uNow) gl.uniform1f(u.uNow, now); if (u.uEye) gl.uniform3fv(u.uEye, e); if (u.uSun) gl.uniform3fv(u.uSun, SUN); if (u.uR) gl.uniform3fv(u.uR, R); if (u.uU) gl.uniform3fv(u.uU, U); return u; };
    gl.viewport(0, 0, this.cv.width, this.cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND); gl.depthFunc(gl.LEQUAL);
    let u = use(P.block); gl.uniform1f(u.uHaze, o.haze); gl.uniform1f(u.uSway, 1);
    const put = (b, M, eye) => { gl.uniformMatrix4fv(u.uModel, false, M); gl.uniform3fv(u.uEyeM, eye); gl.bindVertexArray(b.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, b.n); };
    put(this.island(c.yaw), ONE, e);
    if (o.ship) {
      const s = (o.shipAt || shipAt)(now, this), k = s.k, cs = cos(s.a), sn = sin(s.a), d = [e[0] - s.x, e[1] - s.y, e[2] - s.z];
      put(this.ship, new Float32Array([cs * k, 0, -sn * k, 0, 0, k, 0, 0, sn * k, 0, cs * k, 0, s.x, s.y, s.z, 1]), [(d[0] * cs - d[2] * sn) / k, d[1] / k, (d[0] * sn + d[2] * cs) / k]);
    }
    if (o.clouds) { u = use(P.cloud); gl.uniform1i(u.uSide, o.sea); gl.uniform1f(u.uStep, o.follow ? 1 : 0); gl.bindVertexArray(this.empty); gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, o.sea * o.sea + 26 * 18); }
    if (o.birds && t < .8) { use(P.bird); gl.bindVertexArray(this.empty); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, 21); }
    u = use(P.sky); gl.uniform3fv(u.uF, F); gl.uniform2f(u.uTan, ty * asp, ty); gl.bindVertexArray(this.empty); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (t > .15) { use(P.glow); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); gl.bindVertexArray(this.lamps.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, this.lamps.n); gl.depthMask(true); gl.disable(gl.BLEND); }
  }
}
// the airship flies a slow round over the clouds, unless the page gives its own way
const shipAt = now => { const a = now * .035 + 2.6; return { x: cos(a) * 104, y: 5 + sin(now * .4) * 1.2, z: sin(a) * 84, a: -a - PI / 2, k: 1.35 }; };

/* The rules that keep it light. A still picture is on the page first; the live one replaces it only when
   the device can: WebGL 2, motion wanted, data not being saved. It rests off screen and in a hidden tab,
   draws fewer pixels when frames are slow, and gives the still back when that is not enough. */
const Live = async (canvas, opts) => {
  const stage = canvas.parentElement, still = why => { stage.dataset.live = 'still'; stage.dataset.why = why; };
  const shot = location.hash.includes('shot'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const tick = opts.tick || (() => {});
  if (!shot) {
    if (calm.matches) return still('reduced motion'), null;
    if (navigator.connection && navigator.connection.saveData) return still('saving data'), null;
    if (navigator.deviceMemory && navigator.deviceMemory < 4) return still('little memory'), null;
  }
  let s; try { s = await new Scene(canvas, opts).load(); } catch (e) { console.warn(e.message); return still('no WebGL 2'), null; }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); s.dead = true; still('the picture stopped'); });
  let seen = true, last = 0, sum = 0, n = -20; s.paused = false; s.ms = 0;
  new IntersectionObserver(v => { seen = v[v.length - 1].isIntersecting; }).observe(canvas);
  new ResizeObserver(() => { s.size(); if (s.shot || s.paused) { tick(s, 0); s.draw(); } }).observe(canvas);
  const loop = t => {
    if (s.dead) return; requestAnimationFrame(loop);
    const dt = min((t - last) / 1000, .1); last = t;
    if (!seen || document.hidden || s.paused || s.shot) { n = -5; sum = 0; return; }
    s.now += dt; tick(s, dt); s.draw();
    if (++n > 0) sum += dt; else sum = 0;
    if (n === 50) {
      s.ms = sum / n * 1000; n = 0; sum = 0;
      if (s.ms > 30) { if (s.dpr > .7) { s.dpr = max(.7, s.dpr * .78); s.size(); } else if (s.ms > 60) { s.dead = true; still('slow device'); } }
    }
  };
  s.shoot = (now, f) => { s.shot = true; s.now = now; tick(s, 0); if (f) f(s); s.size(); s.draw(); };
  calm.addEventListener('change', () => { if (calm.matches) { s.paused = true; still('reduced motion'); } });
  tick(s, 0); s.draw(); stage.dataset.live = 'on'; requestAnimationFrame(t => { last = t; loop(t); }); return s;
};

self.EG = { Live, clamp, mix, smooth };
})();
