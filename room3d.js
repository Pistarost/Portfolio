/* The room in 3D. Source: room3d/ in this repository. Contains three.js 0.188.0, Copyright 2010-2026 three.js authors, MIT licence: three-LICENSE.txt */
var Ed=0,Ah=1,Td=2;var ir=1,Ad=2,Jr=3,Fs=0,Un=1,Xn=2,sr=0,$r=1,Ei=2,Rh=3,Ch=4,Rd=5;var rr=100,Cd=101,Pd=102,Id=103,Ld=104,Dd=200,Nd=201,Ud=202,Fd=203,Ph=204,Ih=205,Od=206,Bd=207,zd=208,kd=209,Hd=210,Gd=211,Vd=212,Wd=213,Xd=214,il=0,sl=1,rl=2,Lr=3,al=4,ol=5,ll=6,cl=7,Lh=0,qd=1,Yd=2,Ki=0,Dh=1,Nh=2,Uh=3,Fh=4,Oh=5,Bh=6,Ka=7;var zh=300,_s=301,Os=302,Qa=303,ja=304,Ks=1e3,Wi=1001,hl=1002,Sn=1003,Bl=1004;var kh=1005;var Ln=1006,Zd=1007;var vs=1008;var ui=1009,Hh=1010,Gh=1011,Kr=1012,zl=1013,Fi=1014,_i=1015,Oi=1016,kl=1017,Hl=1018,ar=1020,Vh=35902,Wh=35899,Xh=1021,qh=1022,Bi=1023,qi=1026,Qi=1027,Gl=1028,Vl=1029,Bs=1030,Wl=1031;var Xl=1033,to=33776,eo=33777,no=33778,io=33779,ql=35840,Yl=35841,Zl=35842,Jl=35843,$l=36196,Kl=37492,Ql=37496,jl=37488,tc=37489,so=37490,ec=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,vc=36283,yc=36284,ro=36285,Mc=36286;var va=2300,ul=2301,tl=2302,ph=2303,mh=2400,gh=2401,xh=2402;var Jd=3200;var Sc=0,$d=1,di="",jn="srgb",ya="srgb-linear",Ma="linear",rn="srgb";var el=7680;var Kd=519,Qd=512,jd=513,tf=514,Yh=515,ef=516,nf=517,Zh=518,Jh=519,$h=35044;var Kh="300 es",bi=2e3,Dr=2001;function xp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){let i=Nr("canvas");return i.style.display="block",i}var Bu={},Ur=null;function Sa(...i){let t="THREE."+i.shift();Ur?Ur("log",t,...i):console.log(t,...i)}function rf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=rf(i);let t="THREE."+i.shift();if(Ur)Ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=rf(i);let t="THREE."+i.shift();if(Ur)Ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xi(...i){let t=i.join(" ");t in Bu||(Bu[t]=!0,Te(...i))}function af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var of={[il]:il,[rl]:ll,[al]:al,[Lr]:ol,[sl]:sl,[ll]:rl,[cl]:cl,[ol]:Lr},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zu=1234567,ma=Math.PI/180,Fr=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]+"-"+Kn[t&255]+Kn[t>>8&255]+"-"+Kn[t>>16&15|64]+Kn[t>>24&255]+"-"+Kn[e&63|128]+Kn[e>>8&255]+"-"+Kn[e>>16&255]+Kn[e>>24&255]+Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function Qh(i,t){return(i%t+t)%t}function yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mp(i,t,e){return i!==t?(e-i)/(t-i):0}function ga(i,t,e){return(1-e)*i+e*t}function Sp(i,t,e,n){return ga(i,t,1-Math.exp(-e*n))}function bp(i,t=1){return t-Math.abs(Qh(i,t*2)-t)}function wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ep(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ap(i,t){return i+Math.random()*(t-i)}function Rp(i){return i*(.5-Math.random())}function Cp(i){i!==void 0&&(zu=i);let t=zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pp(i){return i*ma}function Ip(i){return i*Fr}function Lp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Np(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*f,o*h,o*c);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vi={DEG2RAD:ma,RAD2DEG:Fr,generateUUID:ys,clamp:ze,euclideanModulo:Qh,mapLinear:yp,inverseLerp:Mp,lerp:ga,damp:Sp,pingpong:bp,smoothstep:wp,smootherstep:Ep,randInt:Tp,randFloat:Ap,randFloatSpread:Rp,seededRandom:Cp,degToRad:Pp,radToDeg:Ip,isPowerOfTwo:Lp,ceilPowerOfTwo:Dp,floorPowerOfTwo:ao,setQuaternionFromProperEuler:Np,normalize:tu,denormalize:jh},au=class au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var wt=au,kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==f||h!==x){let m=l*u+c*f+h*x+d*M;m<0&&(u=-u,f=-f,x=-x,M=-M,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+x*o,d=d*g+M*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+x*o,d=d*g+M*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-o*f,t[e+2]=c*x+h*f+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gc.copy(this).projectOnVector(t),this.sub(Gc)}reflect(t){return this.sub(Gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;var F=ou,Gc=new F,ku=new kn,lu=class lu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],M=s[0],m=s[3],g=s[6],y=s[1],w=s[4],E=s[7],P=s[2],S=s[5],p=s[8];return r[0]=a*M+o*y+l*P,r[3]=a*m+o*w+l*S,r[6]=a*g+o*E+l*p,r[1]=c*M+h*y+d*P,r[4]=c*m+h*w+d*S,r[7]=c*g+h*E+d*p,r[2]=u*M+f*y+x*P,r[5]=u*m+f*w+x*S,r[8]=u*g+f*E+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,x=e*d+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};lu.prototype.isMatrix3=!0;var Ie=lu,Vc=new Ie,Hu=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let i={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rn&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rn&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ya]:{primaries:t,whitePoint:n,transfer:Ma,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:t,whitePoint:n,transfer:rn,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),i}var qe=Up();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Nr("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var Op=0,Xc=new F,ei=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=Ln,a=vs,o=Bi,l=ui,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ys(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=zh;ei.DEFAULT_ANISOTROPY=1;var cu=class cu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ze(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,E=(f+1)/2,P=(g+1)/2,S=(h+u)/4,p=(d+M)/4,b=(x+m)/4;return w>E&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=p/n):E>P?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(d-M)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ze(this.x,t.x,e.x),this.y=ze(this.y,t.y,e.y),this.z=ze(this.z,t.z,e.z),this.w=ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ze(this.x,t,e),this.y=ze(this.y,t,e),this.z=ze(this.z,t,e),this.w=ze(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cu.prototype.isVector4=!0;var $e=cu,fl=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ol=class Ol{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,x,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,x,M,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,x,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=x,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ol().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),a=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,x=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,M=c*d;e[0]=u+M*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,x=o*h,M=o*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,zp)}lookAt(t,e,n){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),As.crossVectors(n,pi),As.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),As.crossVectors(n,pi)),As.normalize(),Mo.crossVectors(pi,As),s[0]=As.x,s[4]=Mo.x,s[8]=pi.x,s[1]=As.y,s[5]=Mo.y,s[9]=pi.y,s[2]=As.z,s[6]=Mo.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],M=n[6],m=n[10],g=n[14],y=n[3],w=n[7],E=n[11],P=n[15],S=s[0],p=s[4],b=s[8],k=s[12],C=s[1],z=s[5],q=s[9],O=s[13],Z=s[2],B=s[6],X=s[10],J=s[14],rt=s[3],L=s[7],U=s[11],T=s[15];return r[0]=a*S+o*C+l*Z+c*rt,r[4]=a*p+o*z+l*B+c*L,r[8]=a*b+o*q+l*X+c*U,r[12]=a*k+o*O+l*J+c*T,r[1]=h*S+d*C+u*Z+f*rt,r[5]=h*p+d*z+u*B+f*L,r[9]=h*b+d*q+u*X+f*U,r[13]=h*k+d*O+u*J+f*T,r[2]=x*S+M*C+m*Z+g*rt,r[6]=x*p+M*z+m*B+g*L,r[10]=x*b+M*q+m*X+g*U,r[14]=x*k+M*O+m*J+g*T,r[3]=y*S+w*C+E*Z+P*rt,r[7]=y*p+w*z+E*B+P*L,r[11]=y*b+w*q+E*X+P*U,r[15]=y*k+w*O+E*J+P*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],M=t[7],m=t[11],g=t[15],y=l*f-c*u,w=o*f-c*d,E=o*u-l*d,P=a*f-c*h,S=a*u-l*h,p=a*d-o*h;return e*(M*y-m*w+g*E)-n*(x*y-m*P+g*S)+s*(x*w-M*P+g*p)-r*(x*E-M*S+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],M=t[13],m=t[14],g=t[15],y=e*o-n*a,w=e*l-s*a,E=e*c-r*a,P=n*l-s*o,S=n*c-r*o,p=s*c-r*l,b=h*M-d*x,k=h*m-u*x,C=h*g-f*x,z=d*m-u*M,q=d*g-f*M,O=u*g-f*m,Z=y*O-w*q+E*z+P*C-S*k+p*b;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/Z;return t[0]=(o*O-l*q+c*z)*B,t[1]=(s*q-n*O-r*z)*B,t[2]=(M*p-m*S+g*P)*B,t[3]=(u*S-d*p-f*P)*B,t[4]=(l*C-a*O-c*k)*B,t[5]=(e*O-s*C+r*k)*B,t[6]=(m*E-x*p-g*w)*B,t[7]=(h*p-u*E+f*w)*B,t[8]=(a*q-o*C+c*b)*B,t[9]=(n*C-e*q-r*b)*B,t[10]=(x*S-M*E+g*y)*B,t[11]=(d*E-h*S-f*y)*B,t[12]=(o*k-a*z-l*b)*B,t[13]=(e*z-n*k+s*b)*B,t[14]=(M*w-x*P-m*y)*B,t[15]=(h*P-d*w+u*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,x=r*d,M=a*h,m=a*d,g=o*d,y=l*c,w=l*h,E=l*d,P=n.x,S=n.y,p=n.z;return s[0]=(1-(M+g))*P,s[1]=(f+E)*P,s[2]=(x-w)*P,s[3]=0,s[4]=(f-E)*S,s[5]=(1-(u+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(x+w)*p,s[9]=(m-y)*p,s[10]=(1-(u+M))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,h=1/o,d=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,e.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===bi)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Dr)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===bi)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Dr)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ol.prototype.isMatrix4=!0;var ke=Ol,fr=new F,Ri=new ke,Bp=new F(0,0,0),zp=new F(1,1,1),As=new F,Mo=new F,pi=new F,Vu=new ke,Wu=new kn,hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kp=0,Xu=new F,pr=new kn,os=new ke,So=new F,ra=new F,Hp=new F,Gp=new kn,qu=new F(1,0,0),Yu=new F(0,1,0),Zu=new F(0,0,1),Ju={type:"added"},Vp={type:"removed"},mr={type:"childadded",child:null},qc={type:"childremoved",child:null},Yc=!0,Zc=!0,ni=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new hi,n=new kn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ie}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(ra,So,this.up):os.lookAt(So,ra,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(os),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),mr.child=t,this.dispatchEvent(mr),mr.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=t}};ni.DEFAULT_UP=new F(0,1,0);var xn=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wp={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qe.workingColorSpace){if(t=Qh(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jc(a,r,t+1/3),this.g=Jc(a,r,t),this.b=Jc(a,r,t-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(t,e=jn){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jn){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jn){return qe.workingToColorSpace(Qn.copy(this),t),Math.round(ze(Qn.r*255,0,255))*65536+Math.round(ze(Qn.g*255,0,255))*256+Math.round(ze(Qn.b*255,0,255))}getHexString(t=jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(Qn.copy(this),e);let n=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=jn){qe.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,n=Qn.g,s=Qn.b;return t!==jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Xs),Ci.s===0&&(Ci.h=Xs.h),Xs.s===0&&(Xs.h=Ci.h);let n=ga(Ci.h,Xs.h,e),s=ga(Ci.s,Xs.s,e),r=ga(Ci.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new ue;ue.NAMES=lf;var fs=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pi=new F,ls=new F,$c=new F,cs=new F,gr=new F,xr=new F,$u=new F,Kc=new F,Qc=new F,jc=new F,th=new $e,eh=new $e,nh=new $e,zr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pi.subVectors(t,e),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pi.subVectors(s,e),ls.subVectors(n,e),$c.subVectors(t,e);let a=Pi.dot(Pi),o=Pi.dot(ls),l=Pi.dot($c),c=ls.dot(ls),h=ls.dot($c),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(eh,r.y),a.addScaledVector(nh,r.z),a}static isFrontFacing(t,e,n,s){return Pi.subVectors(n,e),ls.subVectors(t,e),Pi.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Pi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,n),xr.subVectors(r,n),Kc.subVectors(t,n);let l=gr.dot(Kc),c=xr.dot(Kc);if(l<=0&&c<=0)return e.copy(n);Qc.subVectors(t,s);let h=gr.dot(Qc),d=xr.dot(Qc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gr,a);jc.subVectors(t,r);let f=gr.dot(jc),x=xr.dot(jc);if(x>=0&&f<=x)return e.copy(r);let M=f*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(xr,o);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return $u.subVectors(r,s),o=(d-h)/(d-h+(f-x)),e.copy(s).addScaledVector($u,o);let g=1/(m+M+u);return a=M*g,o=u*g,e.copy(n).addScaledVector(gr,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(aa),wo.subVectors(this.max,aa),_r.subVectors(t.a,aa),vr.subVectors(t.b,aa),yr.subVectors(t.c,aa),!ih(Xp,_r,vr,yr,wo)))return!1;Rs.subVectors(vr,_r),Cs.subVectors(yr,vr),qs.subVectors(_r,yr);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-qs.z,qs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,qs.z,0,-qs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-qs.y,qs.x,0];return ih(e,_r,vr,yr,wo)?(Eo.crossVectors(Rs,Cs),e=[Eo.x,Eo.y,Eo.z],ih(e,_r,vr,yr,wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new F,new F,new F,new F,new F,new F,new F,new F],Ii=new F,bo=new Zi,_r=new F,vr=new F,yr=new F,Rs=new F,Cs=new F,qs=new F,aa=new F,wo=new F,Eo=new F,Ys=new F,Xp=[1,0,0,0,1,0,0,0,1];function ih(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var In=new F,To=new wt,qp=0,ai=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tu(t,this.array)}};var Ea=class extends ai{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends ai{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends ai{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yp=new Zi,oa=new F,sh=new F,ps=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oa.subVectors(t,this.center);let e=oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oa.copy(t.center).add(sh)),this.expandByPoint(oa.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zp=0,Si=new ke,rh=new ni,Mr=new F,mi=new Zi,la=new Zi,Gi=new F,Ao=new F,Ro=new F,Ke=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?Ta:Ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ao.addVectors(this.boundingBox.min,mi.min),Ro.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Ao),this.boundingBox.expandByPoint(Ro)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Ao.addVectors(mi.min,la.min),Ro.addVectors(mi.max,la.max),mi.expandByPoint(Ao),mi.expandByPoint(Ro)):(mi.expandByPoint(la.min),mi.expandByPoint(la.max))}mi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gi.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(t,c),Gi.add(Mr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ai(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new F,l[k]=new F;let h=new F,d=new F,u=new F,f=new wt,x=new wt,M=new wt,m=new F,g=new F;function y(k,C,z){c[k]=c[C]=c[z]=1,h.fromBufferAttribute(n,k),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,z),f.fromBufferAttribute(r,k),x.fromBufferAttribute(r,C),M.fromBufferAttribute(r,z),d.sub(h),u.sub(h),x.sub(f),M.sub(f);let q=1/(x.x*M.y-M.x*x.y);isFinite(q)&&(m.copy(d).multiplyScalar(M.y).addScaledVector(u,-x.y).multiplyScalar(q),g.copy(u).multiplyScalar(x.x).addScaledVector(d,-M.x).multiplyScalar(q),o[k].add(m),o[C].add(m),o[z].add(m),l[k].add(g),l[C].add(g),l[z].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let k=0,C=w.length;k<C;++k){let z=w[k],q=z.start,O=z.count;for(let Z=q,B=Math.min(t.count,q+O);Z<B;Z+=3)y(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let E=new F,P=new F,S=new F,p=new F;function b(k){S.fromBufferAttribute(s,k),p.copy(S);let C=o[k];E.copy(C),E.sub(S.multiplyScalar(S.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),P.crossVectors(p,C);let q=P.dot(l[k])<0?-1:1;a.setXYZW(k,E.x,E.y,E.z,q)}for(let k=0,C=n.count;k<C;++k)c[k]&&b(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),M=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let g=0;g<h;g++)u[x++]=c[f++]}return new ai(u,h,d)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ku(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ys()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ri=new F,Aa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ai(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tu(t,this.data.array)}},ah=new F,Jp=new F,$p=new Ie,Li=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ah.subVectors(n,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kp=0,Ji=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=$r,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},kr=class extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sr,ca=new F,br=new F,wr=new F,Er=new wt,ha=new wt,cf=new ke,Co=new F,ua=new F,Po=new F,Qu=new wt,oh=new wt,ju=new wt,Ra=class extends ni{constructor(t=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ml(e,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Aa(n,3,0,!1)),Sr.setAttribute("uv",new Aa(n,2,3,!1))}this.geometry=Sr,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Io(Co.set(-.5,-.5,0),wr,a,br,s,r),Io(ua.set(.5,-.5,0),wr,a,br,s,r),Io(Po.set(.5,.5,0),wr,a,br,s,r),Qu.set(0,0),oh.set(1,0),ju.set(1,1);let o=t.ray.intersectTriangle(Co,ua,Po,!1,ca);if(o===null&&(Io(ua.set(-.5,.5,0),wr,a,br,s,r),oh.set(0,1),o=t.ray.intersectTriangle(Co,Po,ua,!1,ca),o===null))return;let l=t.ray.origin.distanceTo(ca);l<t.near||l>t.far||e.push({distance:l,point:ca.clone(),uv:zr.getInterpolation(ca,Co,ua,Po,Qu,oh,ju,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Io(i,t,e,n,s,r){Er.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ha.x=r*Er.x-s*Er.y,ha.y=s*Er.x+r*Er.y):ha.copy(Er),i.copy(t),i.x+=ha.x,i.y+=ha.y,i.applyMatrix4(cf)}var us=new F,lh=new F,Lo=new F,Do=new F,Qs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lh.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lo),o=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lh).addScaledVector(Lo,u),f}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,M=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,w=n.z-a.z,E=Math.abs(l),P=Math.abs(c),S=Math.abs(h),p,b,k,C,z,q,O,Z,B,X,J,rt;if(E>=P&&E>=S?(k=l,q=d,B=x,rt=g,l>=0?(p=c,b=h,C=u,z=f,O=M,Z=m,X=y,J=w):(p=h,b=c,C=f,z=u,O=m,Z=M,X=w,J=y)):P>=S?(k=c,q=u,B=M,rt=y,c>=0?(p=h,b=l,C=f,z=d,O=m,Z=x,X=w,J=g):(p=l,b=h,C=d,z=f,O=x,Z=m,X=g,J=w)):(k=h,q=f,B=m,rt=w,h>=0?(p=l,b=c,C=d,z=u,O=x,Z=M,X=g,J=y):(p=c,b=l,C=u,z=d,O=M,Z=x,X=y,J=g)),k===0)return null;let L=p/k,U=b/k,T=1/k,ct=C-L*q,Lt=z-U*q,W=O-L*B,dt=Z-U*B,_t=X-L*rt,Dt=J-U*rt,pt=_t*dt-Dt*W,it=ct*Dt-Lt*_t,Mt=W*Lt-dt*ct;if(s){if(pt<0||it<0||Mt<0)return null}else if((pt<0||it<0||Mt<0)&&(pt>0||it>0||Mt>0))return null;let st=pt+it+Mt;if(st===0)return null;let bt=T*(pt*q+it*B+Mt*rt);return(st>0?bt<0:bt>0)?null:this.at(bt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},td=new ke,Zs=new Qs,No=new ps,ed=new F,Uo=new F,Fo=new F,Oo=new F,nd=new F,id=new F,sd=new F,Bo=new wt,zo=new wt,ko=new wt,ch=new $e,Ho=new $e,rd=new F,Go=new F,Oe=class extends ni{constructor(t=new Ke,e=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ch.fromBufferAttribute(a[c],e),o?Ho.addScaledVector(ch,d):Ho.addScaledVector(ch.sub(n),d))}n.add(Ho)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(No.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(No,ed)===null||Zs.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(td),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let m=u[x],g=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,P=w;E<P;E+=3){let S=o.getX(E),p=o.getX(E+1),b=o.getX(E+2);s=Vo(this,g,t,n,c,h,d,S,p,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=x,g=M;m<g;m+=3){let y=o.getX(m),w=o.getX(m+1),E=o.getX(m+2);s=Vo(this,a,t,n,c,h,d,y,w,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=u.length;x<M;x++){let m=u[x],g=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,P=w;E<P;E+=3){let S=E,p=E+1,b=E+2;s=Vo(this,g,t,n,c,h,d,S,p,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=x,g=M;m<g;m+=3){let y=m,w=m+1,E=m+2;s=Vo(this,a,t,n,c,h,d,y,w,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qp(i,t,e,n,s,r,a,o){let l;if(t.side===Un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fs,o),l===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:i}}function Vo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Uo),i.getVertexAttribute("position",l,Fo),i.getVertexAttribute("position",c,Oo);let h=Qp(i,t,e,n,Uo,Fo,Oo,rd);if(h){let d=new F;zr.getBarycoord(rd,Uo,Fo,Oo,d),s&&(i.getVertexAttribute("uv",o,Bo),i.getVertexAttribute("uv",l,zo),i.getVertexAttribute("uv",c,ko),h.uv=new wt().addScaledVector(Bo,d.x).addScaledVector(zo,d.y).addScaledVector(ko,d.z)),r&&(i.getVertexAttribute("uv1",o,Bo),i.getVertexAttribute("uv1",l,zo),i.getVertexAttribute("uv1",c,ko),h.uv1=new wt().addScaledVector(Bo,d.x).addScaledVector(zo,d.y).addScaledVector(ko,d.z)),a&&(i.getVertexAttribute("normal",o,nd),i.getVertexAttribute("normal",l,id),i.getVertexAttribute("normal",c,sd),h.normal=new F().addScaledVector(nd,d.x).addScaledVector(id,d.y).addScaledVector(sd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};zr.getNormal(Uo,Fo,Oo,u.normal),h.face=u,h.barycoord=d}return h}var Ca=class extends ei{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Sn,h=Sn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends ai{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new ke,ad=new ke,Wo=[],od=new Zi,jp=new ke,da=new Oe,fa=new ps,Hr=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),od.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),fa.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),t.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),ad.multiplyMatrices(n,Tr),da.matrixWorld=ad,da.raycast(t,Wo);for(let a=0,o=Wo.length;a<o;a++){let l=Wo[a];l.instanceId=r,l.object=this,e.push(l)}Wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,Gl,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new ps,tm=new wt(.5,.5),Xo=new F,Is=class{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],x=r[8],M=r[9],m=r[10],g=r[11],y=r[12],w=r[13],E=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,g-x,P-y).normalize(),s[1].setComponents(c+a,f+h,g+x,P+y).normalize(),s[2].setComponents(c+o,f+d,g+M,P+w).normalize(),s[3].setComponents(c-o,f-d,g-M,P-w).normalize(),n)s[4].setComponents(l,u,m,E).normalize(),s[5].setComponents(c-l,f-u,g-m,P-E).normalize();else if(s[4].setComponents(c-l,f-u,g-m,P-E).normalize(),e===bi)s[5].setComponents(c+l,f+u,g+m,P+E).normalize();else if(e===Dr)s[5].setComponents(l,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=tm.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new ke,gl=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Is),n[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xl=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cd=new ke,_h=new Qs,qo=new ps,Yo=new F,js=class extends ni{constructor(t=new Ke,e=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;cd.copy(s).invert(),_h.copy(t.ray).applyMatrix4(cd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=u,M=f;x<M;x++){let m=c.getX(x);Yo.fromBufferAttribute(d,m),hd(Yo,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let x=u,M=f;x<M;x++)Yo.fromBufferAttribute(d,x),hd(Yo,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hd(i,t,e,n,s,r,a){let o=_h.distanceSqToPoint(i);if(o<e){let l=new F;_h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends ei{constructor(t=[],e=_s,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends ei{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends ei{constructor(t,e,n=Fi,s,r,a,o=Sn,l=Sn,c,h=qi,d=1){if(h!==qi&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ia=class extends gs{constructor(t,e=Fi,n=_s,s,r,a=Sn,o=Sn,l,c=qi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2));function x(M,m,g,y,w,E,P,S,p,b,k){let C=E/p,z=P/b,q=E/2,O=P/2,Z=S/2,B=p+1,X=b+1,J=0,rt=0,L=new F;for(let U=0;U<X;U++){let T=U*z-O;for(let ct=0;ct<B;ct++){let Lt=ct*C-q;L[M]=Lt*y,L[m]=T*w,L[g]=Z,c.push(L.x,L.y,L.z),L[M]=0,L[m]=0,L[g]=S>0?1:-1,h.push(L.x,L.y,L.z),d.push(ct/p),d.push(1-U/b),J+=1}}for(let U=0;U<b;U++)for(let T=0;T<p;T++){let ct=u+T+B*U,Lt=u+T+B*(U+1),W=u+(T+1)+B*(U+1),dt=u+(T+1)+B*U;l.push(ct,Lt,dt),l.push(Lt,W,dt),rt+=6}o.addGroup(f,rt,k),f+=rt,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Da=class i extends Ke{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,x=n*2+r,M=s+1,m=new F,g=new F;for(let y=0;y<=x;y++){let w=0,E=0,P=0,S=0;if(y<=n){let k=y/n,C=k*Math.PI/2;E=-h-t*Math.cos(C),P=t*Math.sin(C),S=-t*Math.cos(C),w=k*d}else if(y<=n+r){let k=(y-n)/r;E=-h+k*e,P=t,S=0,w=d+k*u}else{let k=(y-n-r)/n,C=k*Math.PI/2;E=h+t*Math.sin(C),P=t*Math.cos(C),S=t*Math.sin(C),w=d+u+k*d}let p=Math.max(0,Math.min(1,w/f)),b=0;y===0?b=-.5/s:y===x&&(b=.5/s);for(let k=0;k<=s;k++){let C=k/s,z=C*Math.PI*2,q=Math.sin(z),O=Math.cos(z);g.x=-P*O,g.y=E,g.z=P*q,o.push(g.x,g.y,g.z),m.set(-P*O,S,P*q),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,p)}if(y>0){let k=(y-1)*M;for(let C=0;C<s;C++){let z=k+C,q=k+C+1,O=y*M+C,Z=y*M+C+1;a.push(z,q,O),a.push(q,Z,O)}}}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Na=class i extends Ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new wt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new ke;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends gi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_l=class extends Gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ud=new F,dd=new F,hh=new eu,uh=new eu,dh=new eu,Vr=class extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(dd.subVectors(s[0],s[1]).add(s[0]),c=dd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),x<1e-4&&(x=M),m<1e-4&&(m=M),hh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,M,m),uh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,M,m),dh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,M,m)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),uh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),dh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(hh.calc(l),uh.calc(l),dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function em(i,t){let e=1-i;return e*e*t}function nm(i,t){return 2*(1-i)*i*t}function im(i,t){return i*i*t}function xa(i,t,e,n){return em(i,t)+nm(i,e)+im(i,n)}function sm(i,t){let e=1-i;return e*e*e*t}function rm(i,t){let e=1-i;return 3*e*e*i*t}function am(i,t){return 3*(1-i)*i*i*t}function om(i,t){return i*i*i*t}function _a(i,t,e,n,s){return sm(i,t)+rm(i,e)+am(i,n)+om(i,s)}var Ua=class extends gi{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(t,s.x,r.x,a.x,o.x),_a(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends gi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(t,s.x,r.x,a.x,o.x),_a(t,s.y,r.y,a.y,o.y),_a(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends gi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends gi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends gi{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends gi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(t,s.x,r.x,a.x),xa(t,s.y,r.y,a.y),xa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(fd(o,l.x,c.x,h.x,d.x),fd(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:Vr,CubicBezierCurve:Ua,CubicBezierCurve3:vl,EllipseCurve:Gr,LineCurve:Fa,LineCurve3:yl,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Ml,SplineCurve:Ba}),Sl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ls=class extends Sl{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oa(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ua(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Gr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xs=class extends Ls{constructor(t){super(t),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ls().fromJSON(s))}return this}};function lm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=fm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],x=i[u+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return za(r,a,e,o,l,c,0),a}function hf(i,t,e,n,s){let r;if(s===wm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=pd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=pd(a/n|0,i[a],i[a+1],r);return r&&Wr(r,r.next)&&(Ha(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||Mn(e.prev,e,e.next)===0)){if(Ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&_m(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hm(i,n,s,r):cm(i)){t.push(l.i,i.i,c.i),Ha(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=um(tr(i),t),za(i,t,e,n,s,r,2)):a===2&&dm(i,t,e,n,s,r):za(tr(i),t,e,n,s,r,1);break}}}function cm(i){let t=i.prev,e=i,n=i.next;if(Mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&pa(s,o,r,l,a,c,x.x,x.y)&&Mn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function hm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Mn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),x=Math.min(h,d,u),M=Math.max(o,l,c),m=Math.max(h,d,u),g=yh(f,x,t,e,n),y=yh(M,m,t,e,n),w=i.prevZ,E=i.nextZ;for(;w&&w.z>=g&&E&&E.z<=y;){if(w.x>=f&&w.x<=M&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&pa(o,h,l,d,c,u,w.x,w.y)&&Mn(w.prev,w,w.next)>=0||(w=w.prevZ,E.x>=f&&E.x<=M&&E.y>=x&&E.y<=m&&E!==s&&E!==a&&pa(o,h,l,d,c,u,E.x,E.y)&&Mn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=M&&w.y>=x&&w.y<=m&&w!==s&&w!==a&&pa(o,h,l,d,c,u,w.x,w.y)&&Mn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;E&&E.z<=y;){if(E.x>=f&&E.x<=M&&E.y>=x&&E.y<=m&&E!==s&&E!==a&&pa(o,h,l,d,c,u,E.x,E.y)&&Mn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function um(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wr(n,s)&&df(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Ha(e),Ha(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function dm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Mm(a,o)){let l=ff(a,o);a=tr(a,a.next),l=tr(l,l.next),za(a,t,e,n,s,r,0),za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function fm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=hf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ym(c))}s.sort(pm);for(let r=0;r<s.length;r++)e=mm(s[r],e);return e}function pm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mm(i,t){let e=gm(i,t);if(!e)return t;let n=ff(e,i);return tr(n,n.next),tr(e,e.next)}function gm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Wr(i,e))return e;do{if(Wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&uf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&xm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function xm(i,t){return Mn(i.prev,i,t.prev)<0&&Mn(t.next,i,i.next)<0}function _m(i,t,e,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vm(s)}function vm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ym(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function uf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function pa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&uf(i,t,e,n,s,r,a,o)}function Mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sm(i,t)&&(ka(i,t)&&ka(t,i)&&bm(i,t)&&(Mn(i.prev,i,t.prev)||Mn(i,t.prev,t))||Wr(i,t)&&Mn(i.prev,i,i.next)>0&&Mn(t.prev,t,t.next)>0)}function Mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){let s=Jo(Mn(i,t,e)),r=Jo(Mn(i,t,n)),a=Jo(Mn(e,n,i)),o=Jo(Mn(e,n,t));return!!(s!==r&&a!==o||s===0&&Zo(i,e,t)||r===0&&Zo(i,n,t)||a===0&&Zo(e,i,n)||o===0&&Zo(e,t,n))}function Zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function Sm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return Mn(i.prev,i,i.next)<0?Mn(i,t,i.next)>=0&&Mn(i,i.prev,t)>=0:Mn(i,t,i.prev)<0||Mn(i,i.next,t)<0}function bm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){let e=Mh(i.i,i.x,i.y),n=Mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pd(i,t,e,n){let s=Mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Sh=class{static triangulate(t,e,n=2){return lm(t,e,n)}},$s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];md(t),gd(n,t);let a=t.length;e.forEach(md);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,gd(n,e[l]);let o=Sh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function md(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var er=class i extends Ke{constructor(t=new xs([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Em,w,E=!1,P,S,p,b;if(g){w=g.getSpacedPoints(h),E=!0,u=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(h,tt),S=new F,p=new F,b=new F}u||(m=0,f=0,x=0,M=0);let k=o.extractPoints(c),C=k.shape,z=k.holes;!$s.isClockWise(C)&&(C=C.reverse());for(let tt=0,xt=z.length;tt<xt;tt++){let mt=z[tt];$s.isClockWise(mt)&&(z[tt]=mt.reverse())}function O(tt){let mt=10000000000000001e-36,St=tt[0];for(let Et=1;Et<=tt.length;Et++){let Ht=Et%tt.length,nt=tt[Ht],qt=nt.x-St.x,Ot=nt.y-St.y,H=qt*qt+Ot*Ot,A=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(St.x),Math.abs(St.y)),It=mt*A*A;if(H<=It){tt.splice(Ht,1),Et--;continue}St=nt}}O(C),z.forEach(O);let Z=z.length,B=C;for(let tt=0;tt<Z;tt++){let xt=z[tt];C=C.concat(xt)}function X(tt,xt,mt){return xt||Se("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(xt,mt)}let J=C.length;function rt(tt,xt,mt){let St,Et,Ht,nt=tt.x-xt.x,qt=tt.y-xt.y,Ot=mt.x-tt.x,H=mt.y-tt.y,A=nt*nt+qt*qt,It=nt*H-qt*Ot;if(Math.abs(It)>Number.EPSILON){let kt=Math.sqrt(A),Q=Math.sqrt(Ot*Ot+H*H),ht=xt.x-qt/kt,le=xt.y+nt/kt,Yt=mt.x-H/Q,Pt=mt.y+Ot/Q,R=((Yt-ht)*H-(Pt-le)*Ot)/(nt*H-qt*Ot);St=ht+nt*R-tt.x,Et=le+qt*R-tt.y;let _=St*St+Et*Et;if(_<=2)return new wt(St,Et);Ht=Math.sqrt(_/2)}else{let kt=!1;nt>Number.EPSILON?Ot>Number.EPSILON&&(kt=!0):nt<-Number.EPSILON?Ot<-Number.EPSILON&&(kt=!0):Math.sign(qt)===Math.sign(H)&&(kt=!0),kt?(St=-qt,Et=nt,Ht=Math.sqrt(A)):(St=nt,Et=qt,Ht=Math.sqrt(A/2))}return new wt(St/Ht,Et/Ht)}let L=[];for(let tt=0,xt=B.length,mt=xt-1,St=tt+1;tt<xt;tt++,mt++,St++)mt===xt&&(mt=0),St===xt&&(St=0),L[tt]=rt(B[tt],B[mt],B[St]);let U=[],T,ct=L.concat();for(let tt=0,xt=Z;tt<xt;tt++){let mt=z[tt];T=[];for(let St=0,Et=mt.length,Ht=Et-1,nt=St+1;St<Et;St++,Ht++,nt++)Ht===Et&&(Ht=0),nt===Et&&(nt=0),T[St]=rt(mt[St],mt[Ht],mt[nt]);U.push(T),ct=ct.concat(T)}let Lt;if(m===0)Lt=$s.triangulateShape(B,z);else{let tt=[],xt=[];for(let mt=0;mt<m;mt++){let St=mt/m,Et=f*Math.cos(St*Math.PI/2),Ht=x*Math.sin(St*Math.PI/2)+M;for(let nt=0,qt=B.length;nt<qt;nt++){let Ot=X(B[nt],L[nt],Ht);it(Ot.x,Ot.y,-Et),St===0&&tt.push(Ot)}for(let nt=0,qt=Z;nt<qt;nt++){let Ot=z[nt];T=U[nt];let H=[];for(let A=0,It=Ot.length;A<It;A++){let kt=X(Ot[A],T[A],Ht);it(kt.x,kt.y,-Et),St===0&&H.push(kt)}St===0&&xt.push(H)}}Lt=$s.triangulateShape(tt,xt)}let W=Lt.length,dt=x+M;for(let tt=0;tt<J;tt++){let xt=u?X(C[tt],ct[tt],dt):C[tt];E?(p.copy(P.normals[0]).multiplyScalar(xt.x),S.copy(P.binormals[0]).multiplyScalar(xt.y),b.copy(w[0]).add(p).add(S),it(b.x,b.y,b.z)):it(xt.x,xt.y,0)}for(let tt=1;tt<=h;tt++)for(let xt=0;xt<J;xt++){let mt=u?X(C[xt],ct[xt],dt):C[xt];E?(p.copy(P.normals[tt]).multiplyScalar(mt.x),S.copy(P.binormals[tt]).multiplyScalar(mt.y),b.copy(w[tt]).add(p).add(S),it(b.x,b.y,b.z)):it(mt.x,mt.y,d/h*tt)}for(let tt=m-1;tt>=0;tt--){let xt=tt/m,mt=f*Math.cos(xt*Math.PI/2),St=x*Math.sin(xt*Math.PI/2)+M;for(let Et=0,Ht=B.length;Et<Ht;Et++){let nt=X(B[Et],L[Et],St);it(nt.x,nt.y,d+mt)}for(let Et=0,Ht=z.length;Et<Ht;Et++){let nt=z[Et];T=U[Et];for(let qt=0,Ot=nt.length;qt<Ot;qt++){let H=X(nt[qt],T[qt],St);E?it(H.x,H.y+w[h-1].y,w[h-1].x+mt):it(H.x,H.y,d+mt)}}}_t(),Dt();function _t(){let tt=s.length/3;if(u){let xt=0,mt=J*xt;for(let St=0;St<W;St++){let Et=Lt[St];Mt(Et[2]+mt,Et[1]+mt,Et[0]+mt)}xt=h+m*2,mt=J*xt;for(let St=0;St<W;St++){let Et=Lt[St];Mt(Et[0]+mt,Et[1]+mt,Et[2]+mt)}}else{for(let xt=0;xt<W;xt++){let mt=Lt[xt];Mt(mt[2],mt[1],mt[0])}for(let xt=0;xt<W;xt++){let mt=Lt[xt];Mt(mt[0]+J*h,mt[1]+J*h,mt[2]+J*h)}}n.addGroup(tt,s.length/3-tt,0)}function Dt(){let tt=s.length/3,xt=0;pt(B,xt),xt+=B.length;for(let mt=0,St=z.length;mt<St;mt++){let Et=z[mt];pt(Et,xt),xt+=Et.length}n.addGroup(tt,s.length/3-tt,1)}function pt(tt,xt){let mt=tt.length;for(;--mt>=0;){let St=mt,Et=mt-1;Et<0&&(Et=tt.length-1);for(let Ht=0,nt=h+m*2;Ht<nt;Ht++){let qt=J*Ht,Ot=J*(Ht+1),H=xt+St+qt,A=xt+Et+qt,It=xt+Et+Ot,kt=xt+St+Ot;st(H,A,It,kt)}}}function it(tt,xt,mt){l.push(tt),l.push(xt),l.push(mt)}function Mt(tt,xt,mt){bt(tt),bt(xt),bt(mt);let St=s.length/3,Et=y.generateTopUV(n,s,St-3,St-2,St-1);$t(Et[0]),$t(Et[1]),$t(Et[2])}function st(tt,xt,mt,St){bt(tt),bt(xt),bt(St),bt(xt),bt(mt),bt(St);let Et=s.length/3,Ht=y.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);$t(Ht[0]),$t(Ht[1]),$t(Ht[3]),$t(Ht[1]),$t(Ht[2]),$t(Ht[3])}function bt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function $t(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Tm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vh[s.type]().fromJSON(s)),new i(n,t.options)}},Em={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,a),new wt(o,l),new wt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],M=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-d),new wt(u,1-x),new wt(M,1-g)]:[new wt(o,1-l),new wt(h,1-d),new wt(f,1-x),new wt(m,1-g)]}};function Tm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $i=class i extends Ke{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new F,u=new wt,f=new F,x=new F,M=new F,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(x)}for(let y=0;y<=e;y++){let w=n+y*h*s,E=Math.sin(w),P=Math.cos(w);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*E,d.y=t[S].y,d.z=t[S].x*P,a.push(d.x,d.y,d.z),u.x=y/e,u.y=S/(t.length-1),o.push(u.x,u.y);let p=l[3*S+0]*E,b=l[3*S+1],k=l[3*S+0]*P;c.push(p,b,k)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let E=w+y*t.length,P=E,S=E+t.length,p=E+t.length+1,b=E+1;r.push(P,S,b),r.push(p,b,S)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _n=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],x=[],M=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let w=0;w<c;w++){let E=w*d-r;x.push(E,-y,0),M.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,E=y+c*(g+1),P=y+1+c*(g+1),S=y+1+c*g;f.push(w,E,S),f.push(E,P,S)}this.setIndex(f),this.setAttribute("position",new Ae(x,3)),this.setAttribute("normal",new Ae(M,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ga=class i extends Ke{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new F,x=new wt;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}d+=u}for(let M=0;M<s;M++){let m=M*(n+1);for(let g=0;g<n;g++){let y=g+m,w=y,E=y+n+1,P=y+n+2,S=y+1;o.push(w,E,S),o.push(E,P,S)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wi=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],x=[],M=[],m=[];for(let g=0;g<=n;g++){let y=[],w=g/n,E=a+w*o,P=t*Math.cos(E),S=Math.sqrt(t*t-P*P),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let k=b/e,C=s+k*r;d.x=-S*Math.cos(C),d.y=P,d.z=S*Math.sin(C),x.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),m.push(k+p,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=h[g][y+1],E=h[g][y],P=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(w,E,S),(g!==n-1||l<Math.PI)&&f.push(E,P,S)}this.setIndex(f),this.setAttribute("position",new Ae(x,3)),this.setAttribute("normal",new Ae(M,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Va=class i extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,x=new F;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),x.subVectors(f,u).normalize(),h.push(x.x,x.y,x.z),d.push(g/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,y=(s+1)*(M-1)+m-1,w=(s+1)*(M-1)+m,E=(s+1)*M+m;l.push(g,y,E),l.push(y,w,E)}this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xd(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ii(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}var pf={clone:or,merge:ii},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bl=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hn=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sc,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wl=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $o(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=t,o=2*e-n;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,l=2*n-e;break;case xh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,g=-u*m+2*u*M-u*x,y=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*x+1,w=(-1-f)*m+(1.5+f)*M+.5*x,E=f*m-f*M;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+y*a[c+P]+w*a[l+P]+E*a[d+P];return r}},Al=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Rl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(s-e),M=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*x;return r}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let M=a[c+x],m=a[l+x],g=f*u+x*2,y=d[g],w=d[g+1],E=t*u+x*2,P=h[E],S=h[E+1],p=Im(n,e,y,P,s);r[x]=mf(p,M,w,S,m)}return r}};function mf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Pm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Im(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=mf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Pm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$o(t.settings)&&(n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$o(this.settings)&&(_d(this.settings.inTangents,t),_d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$o(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let x=0;x!==n;++x){let M=e[d+x];if(M!==e[u+x]||M!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$o(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _d(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=ul;var Ns=class extends xi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=va;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Pl.prototype.ValueTypeName="color";var Il=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="number";var Ll=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends xi{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=va;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Dl.prototype.ValueTypeName="vector";var nl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(yd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!yd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Nl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new Nl,Xr=class{constructor(t){this.manager=t!==void 0?t:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Ul=class extends Xr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=nl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Rr.get(a);d===void 0&&(d=[],Rr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Nr("img");function l(){h(),e&&e(this);let d=Rr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),nl.remove(`image:${t}`);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let x=u[f];x.onError&&x.onError(d)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Xa=class extends Xr{constructor(t){super(t)}load(t,e,n,s){let r=new ei,a=new Ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},qr=class extends ni{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new ke,Md=new F,Sd=new F,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Md.setFromMatrixPosition(t.matrixWorld),e.position.copy(Md),Sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ko=new F,Qo=new kn,Vi=new F,Za=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,Qo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ko,Qo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new F,bd=new wt,wd=new wt,ti=class extends Za{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,bd,wd),e.subVectors(wd,bd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bh=class extends Ya{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}},Ja=class extends qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},nr=class extends Za{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wh=class extends Ya{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $a=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Pr=1,Zr=class extends ni{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Cr,Pr,t,e);s.layers=this.layers,this.add(s);let r=new ti(Cr,Pr,t,e);r.layers=this.layers,this.add(r);let a=new ti(Cr,Pr,t,e);a.layers=this.layers,this.add(a);let o=new ti(Cr,Pr,t,e);o.layers=this.layers,this.add(o);let l=new ti(Cr,Pr,t,e);l.layers=this.layers,this.add(l);let c=new ti(Cr,Pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Fl=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",Lm=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Dm="[^"+iu.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",su),Um=/(WCOD+)?/.source.replace("WCOD",Dm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Bm=new RegExp("^"+Nm+Um+Fm+Om+"$"),zm=["material","materials","bones","map"],jo=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,n){let s=n||gn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},gn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(t){let e=Bm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(jo.includes(n)||jo.includes(e.objectIndex)||jo.includes(s)||jo.includes(r)){Se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=Eh;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var hu=class hu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};hu.prototype.isMatrix2=!0;var Th=hu;function ru(i,t,e,n){let s=km(n);switch(e){case Xh:return i*t;case Gl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case qh:return i*t*3/s.components*s.byteLength;case Bi:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:case Jl:return Math.max(i,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(i,8)*Math.max(t,8)/2;case $l:case Kl:case jl:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:case so:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function km(i){switch(i){case ui:case Hh:return{byteLength:1,components:1};case Kr:case Gh:case Oi:return{byteLength:2,components:1};case kl:case Hl:return{byteLength:2,components:4};case Fi:case zl:case _i:return{byteLength:4,components:1};case Vh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let x=1;x<u.length;x++){let M=u[f],m=u[x];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++f,u[f]=m)}u.length=f+1;for(let x=0,M=u.length;x<M;x++){let m=u[x];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,n0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,i0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,f0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,N0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,k0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,H0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Q0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Og=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$g=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ax=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ox=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_x=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:Vm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:Ym,alphatest_pars_fragment:Zm,aomap_fragment:Jm,aomap_pars_fragment:$m,batching_pars_vertex:Km,batching_vertex:Qm,begin_vertex:jm,beginnormal_vertex:t0,bsdfs:e0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:o0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:_0,colorspace_pars_fragment:v0,envmap_fragment:y0,envmap_common_pars_fragment:M0,envmap_pars_fragment:S0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:N0,envmap_vertex:w0,fog_vertex:E0,fog_pars_vertex:T0,fog_fragment:A0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:P0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:U0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:k0,lights_fragment_begin:H0,lights_fragment_maps:G0,lights_fragment_end:V0,lightprobes_pars_fragment:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:J0,map_pars_fragment:$0,map_particle_fragment:K0,map_particle_pars_fragment:Q0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:lg,normal_pars_vertex:cg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:xg,premultiplied_alpha_fragment:_g,project_vertex:vg,dithering_fragment:yg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Ig,specularmap_fragment:Lg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Ug,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:Bg,uv_pars_vertex:zg,uv_vertex:kg,worldpos_vertex:Hg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:Yg,depth_vert:Zg,depth_frag:Jg,distance_vert:$g,distance_frag:Kg,equirect_vert:Qg,equirect_frag:jg,linedashed_vert:tx,linedashed_frag:ex,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ax,meshmatcap_frag:ox,meshnormal_vert:lx,meshnormal_frag:cx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:fx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:xx,shadow_vert:_x,shadow_frag:vx,sprite_vert:yx,sprite_frag:Mx},co=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ui(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:sr});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===vs&&(e.minFilter=Ln),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Oe(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_s||t.mapping===Os?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(i,t,e){return new co(i,{minFilter:vs,generateMipmaps:t,type:Oi,colorSpace:ya,depthBuffer:e})}function jr(i,t,e){return new an({name:i,uniforms:t,vertexShader:He.cube_vert,fragmentShader:e,side:Un,blending:sr,depthTest:!1,depthWrite:!1})}function xf(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _f(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sx=256,vf=256,bx=512,fu=class{constructor(t){this._cubeMapGenerator=new Tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ao(6/r),16),Sx),o=Math.min(2*a,vf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ac(a,!1,!1),n.texture.minFilter=Ln);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_s||t.mapping===Os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ao(s),vf),bx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wx(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ne={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},ts={basic:{uniforms:ii([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:ii([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:ii([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:ii([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:ii([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new ue(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:ii([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:ii([ne.points,ne.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:ii([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:ii([ne.common,ne.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:ii([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:ii([ne.sprite,ne.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:ii([ne.common,ne.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:ii([ne.lights,ne.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ts.physical={uniforms:ii([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var wc={r:0,b:0,g:0},Ex=new ke,zf=new Ie;zf.set(-1,0,0,0,1,0,0,0,1);function Tx(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function M(P){let S=P.isScene===!0?P.background:null;if(S&&S.isTexture){let p=S.mapping;(p===_s||p===Os||p===Qa||p===ja)&&P.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(P):S=t.get(S)}return S}function m(P){let S=P.background,p=f.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(P,p));let b=P.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==b){let k=S.image;if(!(k&&(S.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;x===null&&(x=new fu(i)),p.renderTarget=x.fromTexture(S,b,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(P){let S=!1,p=M(P);p===null?w(a,o):p&&p.isColor&&(w(p,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(P,S){let p=M(S);p&&p.isCubeTexture?(c===void 0&&(c=new Oe(new Ui(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:or(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,k,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zf),c.material.toneMapped=qe.getTransfer(p.colorSpace)!==rn,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Oe(new _n(2,2),new an({name:"BackgroundMaterial",uniforms:or(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(p.colorSpace)!==rn,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function w(P,S){P.getRGB(wc,nu(i)),e.buffers.color.setClear(wc.r,wc.g,wc.b,S,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(P,S=1){a.set(P),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,w(a,o)},render:g,addToRenderList:y,dispose:E}}function Ax(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(z,q,O,Z,B){let X=!1,J=d(z,Z,O,q);r!==J&&(r=J,c(r.object)),X=f(z,Z,O,B),X&&x(z,Z,O,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(z,q,O,Z),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function d(z,q,O,Z){let B=Z.wireframe===!0,X=n[q.id];X===void 0&&(X={},n[q.id]=X);let J=z.isInstancedMesh===!0?z.id:0,rt=X[J];rt===void 0&&(rt={},X[J]=rt);let L=rt[O.id];L===void 0&&(L={},rt[O.id]=L);let U=L[B];return U===void 0&&(U=u(l()),L[B]=U),U}function u(z){let q=[],O=[],Z=[];for(let B=0;B<e;B++)q[B]=0,O[B]=0,Z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:O,attributeDivisors:Z,object:z,attributes:{},index:null}}function f(z,q,O,Z){let B=r.attributes,X=q.attributes,J=0,rt=O.getAttributes();for(let L in rt)if(rt[L].location>=0){let T=B[L],ct=X[L];if(ct===void 0&&(L==="instanceMatrix"&&z.instanceMatrix&&(ct=z.instanceMatrix),L==="instanceColor"&&z.instanceColor&&(ct=z.instanceColor)),T===void 0||T.attribute!==ct||ct&&T.data!==ct.data)return!0;J++}return r.attributesNum!==J||r.index!==Z}function x(z,q,O,Z){let B={},X=q.attributes,J=0,rt=O.getAttributes();for(let L in rt)if(rt[L].location>=0){let T=X[L];T===void 0&&(L==="instanceMatrix"&&z.instanceMatrix&&(T=z.instanceMatrix),L==="instanceColor"&&z.instanceColor&&(T=z.instanceColor));let ct={};ct.attribute=T,T&&T.data&&(ct.data=T.data),B[L]=ct,J++}r.attributes=B,r.attributesNum=J,r.index=Z}function M(){let z=r.newAttributes;for(let q=0,O=z.length;q<O;q++)z[q]=0}function m(z){g(z,0)}function g(z,q){let O=r.newAttributes,Z=r.enabledAttributes,B=r.attributeDivisors;O[z]=1,Z[z]===0&&(i.enableVertexAttribArray(z),Z[z]=1),B[z]!==q&&(i.vertexAttribDivisor(z,q),B[z]=q)}function y(){let z=r.newAttributes,q=r.enabledAttributes;for(let O=0,Z=q.length;O<Z;O++)q[O]!==z[O]&&(i.disableVertexAttribArray(O),q[O]=0)}function w(z,q,O,Z,B,X,J){J===!0?i.vertexAttribIPointer(z,q,O,B,X):i.vertexAttribPointer(z,q,O,Z,B,X)}function E(z,q,O,Z){M();let B=Z.attributes,X=O.getAttributes(),J=q.defaultAttributeValues;for(let rt in X){let L=X[rt];if(L.location>=0){let U=B[rt];if(U===void 0&&(rt==="instanceMatrix"&&z.instanceMatrix&&(U=z.instanceMatrix),rt==="instanceColor"&&z.instanceColor&&(U=z.instanceColor)),U!==void 0){let T=U.normalized,ct=U.itemSize,Lt=t.get(U);if(Lt===void 0)continue;let W=Lt.buffer,dt=Lt.type,_t=Lt.bytesPerElement,Dt=dt===i.INT||dt===i.UNSIGNED_INT||U.gpuType===zl;if(U.isInterleavedBufferAttribute){let pt=U.data,it=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Mt=U.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let st=0;st<L.locationSize;st++)g(L.location+st,pt.meshPerAttribute);z.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let st=0;st<L.locationSize;st++)m(L.location+st);i.bindBuffer(i.ARRAY_BUFFER,W);for(let st=0;st<L.locationSize;st++)w(L.location+st,ct/L.locationSize,dt,T,it*_t,(Mt+ct/L.locationSize*st)*_t,Dt)}else{if(U.isInstancedBufferAttribute){for(let pt=0;pt<L.locationSize;pt++)g(L.location+pt,U.meshPerAttribute);z.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pt=0;pt<L.locationSize;pt++)m(L.location+pt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let pt=0;pt<L.locationSize;pt++)w(L.location+pt,ct/L.locationSize,dt,T,ct*_t,ct/L.locationSize*pt*_t,Dt)}}else if(J!==void 0){let T=J[rt];if(T!==void 0)switch(T.length){case 2:i.vertexAttrib2fv(L.location,T);break;case 3:i.vertexAttrib3fv(L.location,T);break;case 4:i.vertexAttrib4fv(L.location,T);break;default:i.vertexAttrib1fv(L.location,T)}}}}y()}function P(){k();for(let z in n){let q=n[z];for(let O in q){let Z=q[O];for(let B in Z){let X=Z[B];for(let J in X)h(X[J].object),delete X[J];delete Z[B]}}delete n[z]}}function S(z){if(n[z.id]===void 0)return;let q=n[z.id];for(let O in q){let Z=q[O];for(let B in Z){let X=Z[B];for(let J in X)h(X[J].object),delete X[J];delete Z[B]}}delete n[z.id]}function p(z){for(let q in n){let O=n[q];for(let Z in O){let B=O[Z];if(B[z.id]===void 0)continue;let X=B[z.id];for(let J in X)h(X[J].object),delete X[J];delete B[z.id]}}}function b(z){for(let q in n){let O=n[q],Z=z.isInstancedMesh===!0?z.id:0,B=O[Z];if(B!==void 0){for(let X in B){let J=B[X];for(let rt in J)h(J[rt].object),delete J[rt];delete B[X]}delete O[Z],Object.keys(O).length===0&&delete n[q]}}}function k(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:m,disableUnusedAttributes:y}}function Rx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Bi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==ui&&p!==_i&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:E,maxSamples:P,samples:S}}function Px(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Li,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,M=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,w=y*4,E=g.clippingState||null;l.value=E,E=h(x,u,w,f);for(let P=0;P!==w;++P)E[P]=e[P];g.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,x){let M=d!==null?d.length:0,m=null;if(M!==0){if(m=l.value,x!==!0||m===null){let g=f+M*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,E=f;w!==M;++w,E+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var yf=256,Ix=3,Lx=20,kf=256,Hf=16,Dx=3,Nx=new F,Ux=new ue,zs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Nx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Ux));let m=new Zr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,ao(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===Os?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ac(t,!1,!1),n=Math.log2(t)-Ix;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fx(),this._integrationMaterial=Ox());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Dx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Bx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Fx(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ox(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bx(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Qa||f===ja)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let M=new co(x.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===Qa||f===ja,M=f===_s||f===Os;if(x||M){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new zs(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return x&&y&&y.height>0||M&&y&&l(y)?(n===null&&(n=new zs(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Qa?u.mapping=_s:f===ja&&(u.mapping=Os),u}function l(u){let f=0,x=6;for(let M=0;M<x;M++)u[M]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function kx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xi("WebGLRenderer: "+n+" extension not supported."),s}}}function Hx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function d(x){let M=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let y=M!==null?M.count:m.count-1,w=m.count>=65535?Ta:Ea,E=new w(Math.ceil(y/3)*6,1),P=E.array;if(M!==null){let p=M.array;g=M.version;for(let b=0,k=0;b<y;b+=3){let C=p[b+0],z=p[b+1],q=p[b+2];P[k++]=C,P[k++]=z,P[k++]=z,P[k++]=q,P[k++]=q,P[k++]=C}}else{g=m.version;for(let p=0,b=0;p<y;p+=3){let k=p+0,C=p+1,z=p+2;P[b++]=k,P[b++]=C,P[b++]=C,P[b++]=z,P[b++]=z,P[b++]=k}}E.version=g;let S=r.get(x);S&&t.remove(S),r.set(x,E)}function u(x){let M=r.get(x);if(M){let m=x.index;m!==null&&M.version<m.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Gx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let m=0;m<f;m++)M+=u[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wx(i,t,e){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let k=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),M===!0&&(w=3);let E=o.attributes.position.count*w,P=1;E>t.maxTextureSize&&(P=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*P*4*d),p=new ba(S,E,P,d);p.type=_i,p.needsUpdate=!0;let b=w*4;for(let C=0;C<d;C++){let z=m[C],q=g[C],O=y[C],Z=E*P*4*C;for(let B=0;B<z.count;B++){let X=B*b;f===!0&&(s.fromBufferAttribute(z,B),S[Z+X+0]=s.x,S[Z+X+1]=s.y,S[Z+X+2]=s.z,S[Z+X+3]=0),x===!0&&(s.fromBufferAttribute(q,B),S[Z+X+4]=s.x,S[Z+X+5]=s.y,S[Z+X+6]=s.z,S[Z+X+7]=0),M===!0&&(s.fromBufferAttribute(O,B),S[Z+X+8]=s.x,S[Z+X+9]=s.y,S[Z+X+10]=s.z,S[Z+X+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new wt(E,P)},n.set(o,u),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Xx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var qx={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Fh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[Ka]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function Yx(i,t,e,n,s,r){let a=new oi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ke;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,d),f=new nr(-1,1,1,-1,0,1),x=null,M=null,m=!1,g,y=null,w=[],E=!1,P=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let b=0;b<w.length;b++){let k=w[b];k.setSize&&k.setSize(S,p)}},this.setEffects=function(S){w=S,E=w.length>0&&w[0].isRenderPass===!0;let p=a.width,b=a.height;w.length>0&&o===null&&(o=new oi(p,b,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new oi(p,b,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&w.some(C=>C.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new gs(p,b),r===!0&&(c.format=Qi,c.type=ar)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let C=0;C<w.length;C++){let z=w[C];z.setSize&&z.setSize(p,b),k&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(S,p){if(m||S.toneMapping===Ki&&w.length===0)return!1;if(y=p,p!==null){let b=p.width,k=p.height;(a.width!==b||a.height!==k)&&this.setSize(b,k)}return E===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ki,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=g,m=!0;let p=performance.now(),b=(p-P)/1e3;P=p;let k=a,C=o;for(let z=0;z<w.length;z++){let q=w[z];q.enabled!==!1&&(q.render(S,C,k,b),q.needsSwap!==!1&&(k=C,C=C===o?l:o))}if(x!==S.outputColorSpace||M!==S.toneMapping){x=S.outputColorSpace,M=S.toneMapping,d.defines={},qe.getTransfer(x)===rn&&(d.defines.SRGB_TRANSFER="");let z=qx[M];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=k.texture,S.setRenderTarget(y),S.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Gf=new ei,Vf=new gs(1,1),Wf=new Ia(1),Xf=new ba,qf=new pl,Yf=new Pa,Mf=[],Sf=[],bf=new Float32Array(16),wf=new Float32Array(9),Ef=new Float32Array(4);function ta(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mf[s];if(r===void 0&&(r=new Float32Array(s),Mf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function On(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cc(i,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2fv(this.addr,t),On(e,t)}}function $x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fn(e,t))return;i.uniform3fv(this.addr,t),On(e,t)}}function Kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4fv(this.addr,t),On(e,t)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),On(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),On(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),On(e,n)}}function e_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2iv(this.addr,t),On(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3iv(this.addr,t),On(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4iv(this.addr,t),On(e,t)}}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2uiv(this.addr,t),On(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3uiv(this.addr,t),On(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4uiv(this.addr,t),On(e,t)}}function Pc(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Pc(Vf):r=Gf,e.setTexture2D(t||r,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qf,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Pc(Wf):r=Yf,e.setTextureCube(t||r,s)}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xf,s)}function f_(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return $x;case 35666:return Kx;case 35674:return Qx;case 35675:return jx;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}function p_(i,t){i.uniform1fv(this.addr,t)}function m_(i,t){let e=ta(t,this.size,2);i.uniform2fv(this.addr,e)}function g_(i,t){let e=ta(t,this.size,3);i.uniform3fv(this.addr,e)}function x_(i,t){let e=ta(t,this.size,4);i.uniform4fv(this.addr,e)}function __(i,t){let e=ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v_(i,t){let e=ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y_(i,t){let e=ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function M_(i,t){i.uniform1iv(this.addr,t)}function S_(i,t){i.uniform2iv(this.addr,t)}function b_(i,t){i.uniform3iv(this.addr,t)}function w_(i,t){i.uniform4iv(this.addr,t)}function E_(i,t){i.uniform1uiv(this.addr,t)}function T_(i,t){i.uniform2uiv(this.addr,t)}function A_(i,t){i.uniform3uiv(this.addr,t)}function R_(i,t){i.uniform4uiv(this.addr,t)}function C_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Pc(Vf):a=Gf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function P_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qf,r[a])}function I_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Pc(Wf):a=Yf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function L_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xf,r[a])}function D_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return x_;case 35674:return __;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return w_;case 5125:return E_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return L_}}var pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=f_(e.type)}},mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function Tf(i,t){i.seq.push(t),i.map[t.id]=t}function N_(i,t,e){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tf(e,c===void 0?new pu(o,i,t):new mu(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new gu(o),Tf(e,d)),e=d}}}var Qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);N_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Af(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U_=37297,F_=0;function O_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rf=new Ie;function B_(i){qe._getMatrix(Rf,qe.workingColorSpace,i);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(qe.getTransfer(i)){case Ma:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(t),o)}else return r}function z_(i,t){let e=B_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k_={[Dh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Fh]:"ACESFilmic",[Bh]:"AgX",[Ka]:"Neutral",[Oh]:"Custom"};function H_(i,t){let e=k_[t];return e===void 0?(Te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new F;function G_(){qe.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function W_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function lo(i){return i!==""}function Pf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(q_,Y_)}function Y_(i,t){let e=He[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xu(e)}var Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(i){return i.replace(Z_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var $_={[ir]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function K_(i){return $_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q_={[Os]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tv={[Lh]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tv[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=K_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j_(e),d=ev(e),u=V_(e),f=W_(r),x=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lo).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(lo).join(`
`),m.length>0&&(m+=`
`)):(M=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),m=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?He.tonemapping_pars_fragment:"",e.toneMapping!==Ki?H_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,z_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),a=xu(a),a=Pf(a,e),a=If(a,e),o=xu(o),o=Pf(o,e),o=If(o,e),a=Lf(a),o=Lf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+M+a,w=g+m+o,E=Af(s,s.VERTEX_SHADER,y),P=Af(s,s.FRAGMENT_SHADER,w);s.attachShader(x,E),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(P)||"",Z=z.trim(),B=q.trim(),X=O.trim(),J=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,P);else{let L=Cf(s,E,"vertex"),U=Cf(s,P,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Z+`
`+L+`
`+U)}else Z!==""?Te("WebGLProgram: Program Info Log:",Z):(B===""||X==="")&&(rt=!1);rt&&(C.diagnostics={runnable:J,programLog:Z,vertexShader:{log:B,prefix:M},fragmentShader:{log:X,prefix:m}})}s.deleteShader(E),s.deleteShader(P),p=new Qr(s,x),b=X_(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(x,U_)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=P,this}var iv=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vu(t),e.set(t,n)),n}},vu=class{constructor(t){this.id=iv++,this.code=t,this.usedTimes=0}};function sv(i){return i===Bs||i===so||i===ro}function rv(i,t,e,n,s,r){let a=new wa,o=new _u,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,b,k,C,z,q){let O=C.fog,Z=z.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,J=t.get(p.envMap||B,X),rt=u[p.type],L=n.precision;p.precision!==null&&(L=n.getMaxPrecision(p.precision),L!==p.precision&&Te("WebGLProgram.getParameters:",p.precision,"not supported, using",L,"instead."));let U=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,T=U!==void 0?U.length:0,ct=0;Z.morphAttributes.position!==void 0&&(ct=1),Z.morphAttributes.normal!==void 0&&(ct=2),Z.morphAttributes.color!==void 0&&(ct=3);let Lt,W,dt,_t;if(rt){let Bt=ts[rt];Lt=Bt.vertexShader,W=Bt.fragmentShader}else{Lt=p.vertexShader,W=p.fragmentShader;let Bt=o.getVertexShaderStage(p),ee=o.getFragmentShaderStage(p);o.update(p,Bt,ee),dt=Bt.id,_t=ee.id}let Dt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),it=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,st=!!p.map,bt=!!p.matcap,$t=!!J,tt=$t&&J.isPMREMTexture===!0,xt=!!p.aoMap,mt=!!p.lightMap,St=!!p.bumpMap&&p.wireframe===!1,Et=!!p.normalMap,Ht=!!p.displacementMap,nt=!!p.emissiveMap,qt=!!p.metalnessMap,Ot=!!p.roughnessMap,H=p.anisotropy>0,A=p.clearcoat>0,It=p.diffuseRoughness>0,kt=p.dispersion>0,Q=p.retroreflectivity>0,ht=p.iridescence>0,le=p.sheen>0,Yt=p.transmission>0,Pt=H&&!!p.anisotropyMap,R=A&&!!p.clearcoatMap,_=A&&!!p.clearcoatNormalMap,G=A&&!!p.clearcoatRoughnessMap,ut=It&&!!p.diffuseRoughnessMap,et=ht&&!!p.iridescenceMap,yt=ht&&!!p.iridescenceThicknessMap,Tt=le&&!!p.sheenColorMap,at=le&&!!p.sheenRoughnessMap,ot=!!p.specularMap,Nt=!!p.specularColorMap,Kt=!!p.specularIntensityMap,D=Yt&&!!p.transmissionMap,lt=Yt&&!!p.thicknessMap,gt=!!p.gradientMap,Ct=!!p.alphaMap,Wt=p.alphaTest>0,Gt=!!p.alphaHash,_e=!!p.extensions,At=Ki;p.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(At=i.toneMapping);let ce=tt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,oe={shaderID:rt,shaderType:p.type,shaderName:p.name,vertexShader:Lt,fragmentShader:W,defines:p.defines,customVertexShaderID:dt,customFragmentShaderID:_t,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:L,batching:Mt,batchingColor:Mt&&z._colorsTexture!==null,instancing:it,instancingColor:it&&z.instanceColor!==null,instancingMorph:it&&z.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:st,matcap:bt,envMap:$t,envMapMode:$t&&J.mapping,envMapPMREM:tt,envMapMaxLod:tt?ce.length-1:null,envMapSize:tt?ce[0].width:null,aoMap:xt,lightMap:mt,bumpMap:St,normalMap:Et,displacementMap:Ht,emissiveMap:nt,normalMapObjectSpace:Et&&p.normalMapType===$d,normalMapTangentSpace:Et&&p.normalMapType===Sc,packedNormalMap:Et&&p.normalMapType===Sc&&sv(p.normalMap.format),metalnessMap:qt,roughnessMap:Ot,anisotropy:H,anisotropyMap:Pt,clearcoat:A,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:G,diffuseRoughness:It,diffuseRoughnessMap:ut,dispersion:kt,retroreflection:Q,iridescence:ht,iridescenceMap:et,iridescenceThicknessMap:yt,sheen:le,sheenColorMap:Tt,sheenRoughnessMap:at,specularMap:ot,specularColorMap:Nt,specularIntensityMap:Kt,transmission:Yt,transmissionMap:D,thicknessMap:lt,gradientMap:gt,opaque:p.transparent===!1&&p.blending===$r&&p.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Wt,alphaHash:Gt,combine:p.combine,mapUv:st&&f(p.map.channel),aoMapUv:xt&&f(p.aoMap.channel),lightMapUv:mt&&f(p.lightMap.channel),bumpMapUv:St&&f(p.bumpMap.channel),normalMapUv:Et&&f(p.normalMap.channel),displacementMapUv:Ht&&f(p.displacementMap.channel),emissiveMapUv:nt&&f(p.emissiveMap.channel),metalnessMapUv:qt&&f(p.metalnessMap.channel),roughnessMapUv:Ot&&f(p.roughnessMap.channel),anisotropyMapUv:Pt&&f(p.anisotropyMap.channel),clearcoatMapUv:R&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(p.sheenRoughnessMap.channel),specularMapUv:ot&&f(p.specularMap.channel),specularColorMapUv:Nt&&f(p.specularColorMap.channel),specularIntensityMapUv:Kt&&f(p.specularIntensityMap.channel),transmissionMapUv:D&&f(p.transmissionMap.channel),thicknessMapUv:lt&&f(p.thicknessMap.channel),alphaMapUv:Ct&&f(p.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Et||H),vertexNormals:!!Z.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(st||Ct),fog:!!O,useFog:p.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||Z.attributes.normal===void 0&&Et===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:st&&p.map.isVideoTexture===!0&&qe.getTransfer(p.map.colorSpace)===rn,decodeVideoTextureEmissive:nt&&p.emissiveMap.isVideoTexture===!0&&qe.getTransfer(p.emissiveMap.colorSpace)===rn,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Xn,flipSided:p.side===Un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:_e&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&p.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let k in p.defines)b.push(k),b.push(p.defines[k]);return p.isRawShaderMaterial===!1&&(m(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let b=u[p.type],k;if(b){let C=ts[b];k=pf.clone(C.uniforms)}else k=p.uniforms;return k}function w(p,b){let k=h.get(b);return k!==void 0?++k.usedTimes:(k=new nv(i,b,p,s),c.push(k),h.set(b,k)),k}function E(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function P(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:S}}function av(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ov(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,M,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=x,y.materialVariant=a(u),y.groupOrder=M,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,f,x,M,m,g,y){y.reversedDepth===!0&&(m=-m);let w=o(u,f,x,M,m,g);x.transmission>0?n.push(w):x.transparent===!0?s.push(w):e.push(w)}function c(u,f,x,M,m,g){let y=o(u,f,x,M,m,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(f||Nf),s.length>1&&s.sort(f||Nf)}function d(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Uf,i.set(n,[a])):s>=r.length?(a=new Uf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new ue};break;case"SpotLight":e={position:new F,direction:new F,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uv=0;function dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fv(i){let t=new cv,e=hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ke,a=new ke;function o(c){let h=0,d=0,u=0,f=0,x=0,M=0,m=0,g=0,y=0,w=0,E=0,P=0,S=0,p=0,b=0,k=0;c.sort(dv);for(let z=0,q=c.length;z<q;z++){let O=c[z],Z=O.color,B=O.intensity,X=O.distance,J=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Bs?J=O.shadow.map.texture:J=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Z.r*B,d+=Z.g*B,u+=Z.b*B;else if(O.isSunLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let L=O.shadow,U=e.get(O);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[x]=U,n.sunShadowMap[x]=J;let T=L.getViewportCount();for(let ct=0;ct<T;ct++)n.sunShadowMatrix[M+ct]=L.getMatrix(ct),n.sunShadowCascade[M+ct]=L._cascadeData[ct];M+=T,x++}n.sun[f]=rt,f++}else if(O.isDirectionalLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let L=O.shadow,U=e.get(O);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=O.shadow.matrix,P++}n.directional[m]=rt,m++}else if(O.isSpotLight){let rt=t.get(O);rt.position.setFromMatrixPosition(O.matrixWorld),rt.color.copy(Z).multiplyScalar(B),rt.distance=X,rt.coneCos=Math.cos(O.angle),rt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),rt.decay=O.decay,n.spot[y]=rt;let L=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,L.updateMatrices(O),O.castShadow&&k++),n.spotLightMatrix[y]=L.matrix,O.castShadow){let U=e.get(O);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=J,p++}y++}else if(O.isRectAreaLight){let rt=t.get(O);rt.color.copy(Z).multiplyScalar(B),rt.halfWidth.set(O.width*.5,0,0),rt.halfHeight.set(0,O.height*.5,0),n.rectArea[w]=rt,w++}else if(O.isPointLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),rt.distance=O.distance,rt.decay=O.decay,O.castShadow){let L=O.shadow,U=e.get(O);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=O.shadow.matrix,S++}n.point[g]=rt,g++}else if(O.isHemisphereLight){let rt=t.get(O);rt.skyColor.copy(O.color).multiplyScalar(B),rt.groundColor.copy(O.groundColor).multiplyScalar(B),n.hemi[E]=rt,E++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==w||C.hemiLength!==E||C.numSunShadows!==x||C.numDirectionalShadows!==P||C.numPointShadows!==S||C.numSpotShadows!==p||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=E,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-k,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=k,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=w,C.hemiLength=E,C.numSunShadows=x,C.numDirectionalShadows=P,C.numPointShadows=S,C.numSpotShadows=p,C.numSpotMaps=b,n.version=uv++)}function l(c,h){let d=0,u=0,f=0,x=0,M=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let E=c[y];if(E.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),d++}else if(E.isDirectionalLight){let P=n.directional[u];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),u++}else if(E.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ff(i){let t=new fv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ff(i),t.set(s,[o])):r>=a.length?(o=new Ff(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],_v=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Of=new ke,oo=new F,du=new F;function vv(i,t,e){let n=new Is,s=new wt,r=new wt,a=new $e,o=new wl,l=new El,c={},h=e.maxTextureSize,d={[Fs]:Un,[Un]:Fs,[Xn]:Xn},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ke;x.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Oe(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let g=this.type;this.render=function(S,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Ad&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let k=i.getRenderTarget(),C=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),q=i.state;q.setBlending(sr),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let O=g!==this.type;O&&p.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(B=>B.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,B=S.length;Z<B;Z++){let X=S[Z],J=X.shadow;if(J===void 0){Te("WebGLShadowMap:",X,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=L,J.map===null||O===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Jr){if(X.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new oi(s.x,s.y,{format:Bs,type:Oi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),J.map.texture.name=X.name+".shadowMap",J.map.depthTexture=new gs(s.x,s.y,_i),J.map.depthTexture.name=X.name+".shadowMapDepth",J.map.depthTexture.format=qi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Sn,J.map.depthTexture.magFilter=Sn}else X.isPointLight?(J.map=new co(s.x),J.map.depthTexture=new Ia(s.x,Fi)):(J.map=new oi(s.x,s.y),J.map.depthTexture=new gs(s.x,s.y,Fi)),J.map.depthTexture.name=X.name+".shadowMap",J.map.depthTexture.format=qi,this.type===ir?(J.map.depthTexture.compareFunction=L?Zh:Yh,J.map.depthTexture.minFilter=Ln,J.map.depthTexture.magFilter=Ln):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Sn,J.map.depthTexture.magFilter=Sn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let U=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();X.isPointLight!==!0&&J.updateMatrices(X,b);let T=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:b.layers;for(let ct=0;ct<U;ct++){let Lt=J.getCamera(ct);if(X.isPointLight){let W=J.camera,dt=J.matrix,_t=X.distance||W.far;_t!==W.far&&(W.far=_t,W.updateProjectionMatrix()),oo.setFromMatrixPosition(X.matrixWorld),W.position.copy(oo),du.copy(W.position),du.add(xv[ct]),W.up.copy(_v[ct]),W.lookAt(du),W.updateMatrixWorld(),dt.makeTranslation(-oo.x,-oo.y,-oo.z),Of.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Of,W.coordinateSystem,W.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(J.map),i.clear());let W=J.getViewport(ct);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),q.viewport(a)}n=J.getFrustum(ct),E(p,b,Lt,X,T,this.type)}J.isPointLightShadow!==!0&&this.type===Jr&&y(J,b),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(k,C,z)};function y(S,p){let b=t.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new oi(s.x,s.y,{format:Bs,type:Oi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,b,u,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,b,f,M,null)}function w(S,p,b,k){let C=null,z=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)C=z;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let q=C.uuid,O=p.uuid,Z=c[q];Z===void 0&&(Z={},c[q]=Z);let B=Z[O];B===void 0&&(B=C.clone(),Z[O]=B,p.addEventListener("dispose",P)),C=B}if(C.visible=p.visible,C.wireframe=p.wireframe,k===Jr?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let q=i.properties.get(C);q.light=b}return C}function E(S,p,b,k,C,z){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===Jr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let Z=t.update(S),B=S.material;if(Array.isArray(B)){let X=Z.groups;for(let J=0,rt=X.length;J<rt;J++){let L=X[J],U=B[L.materialIndex];if(U&&U.visible){let T=w(S,U,k,z);S.onBeforeShadow(i,S,p,b,Z,T,L),i.renderBufferDirect(b,null,Z,T,S,L),S.onAfterShadow(i,S,p,b,Z,T,L)}}}else if(B.visible){let X=w(S,B,k,z);S.onBeforeShadow(i,S,p,b,Z,X,null),i.renderBufferDirect(b,null,Z,X,S,null),S.onAfterShadow(i,S,p,b,Z,X,null)}}let O=S.children;for(let Z=0,B=O.length;Z<B;Z++)E(O[Z],p,b,k,C,z)}function P(S){S.target.removeEventListener("dispose",P);for(let b in c){let k=c[b],C=S.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function yv(i,t){function e(){let D=!1,lt=new $e,gt=null,Ct=new $e(0,0,0,0);return{setMask:function(Wt){gt!==Wt&&!D&&(i.colorMask(Wt,Wt,Wt,Wt),gt=Wt)},setLocked:function(Wt){D=Wt},setClear:function(Wt,Gt,_e,At,ce){ce===!0&&(Wt*=At,Gt*=At,_e*=At),lt.set(Wt,Gt,_e,At),Ct.equals(lt)===!1&&(i.clearColor(Wt,Gt,_e,At),Ct.copy(lt))},reset:function(){D=!1,gt=null,Ct.set(-1,0,0,0)}}}function n(){let D=!1,lt=!1,gt=null,Ct=null,Wt=null;return{setReversed:function(Gt){if(lt!==Gt){let _e=t.get("EXT_clip_control");Gt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),lt=Gt;let At=Wt;Wt=null,this.setClear(At)}},getReversed:function(){return lt},setTest:function(Gt){Gt?pt(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Gt){gt!==Gt&&!D&&(i.depthMask(Gt),gt=Gt)},setFunc:function(Gt){if(lt&&(Gt=of[Gt]),Ct!==Gt){switch(Gt){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case rl:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Gt}},setLocked:function(Gt){D=Gt},setClear:function(Gt){Wt!==Gt&&(Wt=Gt,lt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){D=!1,gt=null,Ct=null,Wt=null,lt=!1}}}function s(){let D=!1,lt=null,gt=null,Ct=null,Wt=null,Gt=null,_e=null,At=null,ce=null;return{setTest:function(oe){D||(oe?pt(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(oe){lt!==oe&&!D&&(i.stencilMask(oe),lt=oe)},setFunc:function(oe,Bt,ee){(gt!==oe||Ct!==Bt||Wt!==ee)&&(i.stencilFunc(oe,Bt,ee),gt=oe,Ct=Bt,Wt=ee)},setOp:function(oe,Bt,ee){(Gt!==oe||_e!==Bt||At!==ee)&&(i.stencilOp(oe,Bt,ee),Gt=oe,_e=Bt,At=ee)},setLocked:function(oe){D=oe},setClear:function(oe){ce!==oe&&(i.clearStencil(oe),ce=oe)},reset:function(){D=!1,lt=null,gt=null,Ct=null,Wt=null,Gt=null,_e=null,At=null,ce=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],M=null,m=!1,g=null,y=null,w=null,E=null,P=null,S=null,p=null,b=new ue(0,0,0),k=0,C=!1,z=null,q=null,O=null,Z=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(L)[1]),J=rt>=1):L.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),J=rt>=2);let U=null,T={},ct=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),W=new $e().fromArray(ct),dt=new $e().fromArray(Lt);function _t(D,lt,gt,Ct){let Wt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(D,Gt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<gt;_e++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(lt+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return Gt}let Dt={};Dt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Lr),Et(!1),Ht(Ah),pt(i.CULL_FACE),mt(sr);function pt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function it(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Mt(D,lt){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===lt&&u[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),u[i.DRAW_FRAMEBUFFER]=lt,u[i.READ_FRAMEBUFFER]=lt,!0):u[D]===lt?!1:(i.bindFramebuffer(D,lt),u[D]=lt,!0)}function st(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function bt(D,lt){let gt=x,Ct=!1;if(D){gt=f.get(lt),gt===void 0&&(gt=[],f.set(lt,gt));let Wt=D.textures;if(gt.length!==Wt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,_e=Wt.length;Gt<_e;Gt++)gt[Gt]=i.COLOR_ATTACHMENT0+Gt;gt.length=Wt.length,Ct=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(gt)}function $t(D){return M!==D?(i.useProgram(D),M=D,!0):!1}let tt={[rr]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};tt[Id]=i.MIN,tt[Ld]=i.MAX;let xt={[Dd]:i.ZERO,[Nd]:i.ONE,[Ud]:i.SRC_COLOR,[Ph]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[zd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Vd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(D,lt,gt,Ct,Wt,Gt,_e,At,ce,oe){if(D===sr){m===!0&&(it(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),D!==Rd){if(D!==g||oe!==C){if((y!==rr||P!==rr)&&(i.blendEquation(i.FUNC_ADD),y=rr,P=rr),oe)switch(D){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",D);break}else switch(D){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",D);break}w=null,E=null,S=null,p=null,b.set(0,0,0),k=0,g=D,C=oe}return}Wt=Wt||lt,Gt=Gt||gt,_e=_e||Ct,(lt!==y||Wt!==P)&&(i.blendEquationSeparate(tt[lt],tt[Wt]),y=lt,P=Wt),(gt!==w||Ct!==E||Gt!==S||_e!==p)&&(i.blendFuncSeparate(xt[gt],xt[Ct],xt[Gt],xt[_e]),w=gt,E=Ct,S=Gt,p=_e),(At.equals(b)===!1||ce!==k)&&(i.blendColor(At.r,At.g,At.b,ce),b.copy(At),k=ce),g=D,C=!1}function St(D,lt){D.side===Xn?it(i.CULL_FACE):pt(i.CULL_FACE);let gt=D.side===Un;lt&&(gt=!gt),Et(gt),D.blending===$r&&D.transparent===!1?mt(sr):mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ct=D.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(D){z!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),z=D)}function Ht(D){D!==Ed?(pt(i.CULL_FACE),D!==q&&(D===Ah?i.cullFace(i.BACK):D===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),q=D}function nt(D){D!==O&&(J&&i.lineWidth(D),O=D)}function qt(D,lt,gt){D?(pt(i.POLYGON_OFFSET_FILL),(Z!==lt||B!==gt)&&(Z=lt,B=gt,a.getReversed()&&(lt=-lt,gt=-gt),i.polygonOffset(lt,gt))):it(i.POLYGON_OFFSET_FILL)}function Ot(D){D?pt(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function H(D){D===void 0&&(D=i.TEXTURE0+X-1),U!==D&&(i.activeTexture(D),U=D)}function A(D,lt,gt){gt===void 0&&(U===null?gt=i.TEXTURE0+X-1:gt=U);let Ct=T[gt];Ct===void 0&&(Ct={type:void 0,texture:void 0},T[gt]=Ct),(Ct.type!==D||Ct.texture!==lt)&&(U!==gt&&(i.activeTexture(gt),U=gt),i.bindTexture(D,lt||Dt[D]),Ct.type=D,Ct.texture=lt)}function It(){let D=T[U];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(D){Se("WebGLState:",D)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(D){Se("WebGLState:",D)}}function ht(){try{i.texSubImage2D(...arguments)}catch(D){Se("WebGLState:",D)}}function le(){try{i.texSubImage3D(...arguments)}catch(D){Se("WebGLState:",D)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Se("WebGLState:",D)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Se("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){Se("WebGLState:",D)}}function _(){try{i.texStorage3D(...arguments)}catch(D){Se("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){Se("WebGLState:",D)}}function ut(){try{i.texImage3D(...arguments)}catch(D){Se("WebGLState:",D)}}function et(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function yt(D,lt){d[D]!==lt&&(i.pixelStorei(D,lt),d[D]=lt)}function Tt(D){W.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function at(D){dt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),dt.copy(D))}function ot(D,lt){let gt=c.get(lt);gt===void 0&&(gt=new WeakMap,c.set(lt,gt));let Ct=gt.get(D);Ct===void 0&&(Ct=i.getUniformBlockIndex(lt,D.name),i.uniformBlockBinding(lt,Ct,Ct),gt.set(D,Ct))}function Nt(D,lt,gt){let Wt=c.get(lt).get(D);l[Wt]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Wt,gt),l[Wt]=gt)}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},U=null,T={},u={},l={},f=new WeakMap,x=[],M=null,m=!1,g=null,y=null,w=null,E=null,P=null,S=null,p=null,b=new ue(0,0,0),k=0,C=!1,z=null,q=null,O=null,Z=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:it,bindFramebuffer:Mt,getBoundFramebuffer:st,drawBuffers:bt,useProgram:$t,setBlending:mt,setMaterial:St,setFlipSided:Et,setCullFace:Ht,setLineWidth:nt,setPolygonOffset:qt,setScissorTest:Ot,activeTexture:H,bindTexture:A,unbindTexture:It,compressedTexImage2D:kt,compressedTexImage3D:Q,texImage2D:G,texImage3D:ut,pixelStorei:yt,getParameter:et,updateUBOMapping:ot,uniformBlockBinding:Nt,texStorage2D:R,texStorage3D:_,texSubImage2D:ht,texSubImage3D:le,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Pt,scissor:Tt,viewport:at,reset:Kt}}function Mv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,M=new FinalizationRegistry(R=>x.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return m?new OffscreenCanvas(R,_):Nr("canvas")}function y(R,_,G){let ut=1,et=Pt(R);if((et.width>G||et.height>G)&&(ut=G/Math.max(et.width,et.height)),ut<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let yt=Math.floor(ut*et.width),Tt=Math.floor(ut*et.height);u===void 0&&(u=g(yt,Tt));let at=_?g(yt,Tt):u;return at.width=yt,at.height=Tt,at.getContext("2d").drawImage(R,0,0,yt,Tt),Te("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+yt+"x"+Tt+")."),at}else return"data"in R&&Te("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function w(R){return R.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function E(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,_,G,ut,et,yt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Tt;ut&&(Tt=t.get("EXT_texture_norm16"),Tt||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=_;if(_===i.RED&&(G===i.FLOAT&&(at=i.R32F),G===i.HALF_FLOAT&&(at=i.R16F),G===i.UNSIGNED_BYTE&&(at=i.R8),G===i.UNSIGNED_SHORT&&Tt&&(at=Tt.R16_EXT),G===i.SHORT&&Tt&&(at=Tt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(at=i.R8UI),G===i.UNSIGNED_SHORT&&(at=i.R16UI),G===i.UNSIGNED_INT&&(at=i.R32UI),G===i.BYTE&&(at=i.R8I),G===i.SHORT&&(at=i.R16I),G===i.INT&&(at=i.R32I)),_===i.RG&&(G===i.FLOAT&&(at=i.RG32F),G===i.HALF_FLOAT&&(at=i.RG16F),G===i.UNSIGNED_BYTE&&(at=i.RG8),G===i.UNSIGNED_SHORT&&Tt&&(at=Tt.RG16_EXT),G===i.SHORT&&Tt&&(at=Tt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(at=i.RG8UI),G===i.UNSIGNED_SHORT&&(at=i.RG16UI),G===i.UNSIGNED_INT&&(at=i.RG32UI),G===i.BYTE&&(at=i.RG8I),G===i.SHORT&&(at=i.RG16I),G===i.INT&&(at=i.RG32I)),_===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(at=i.RGB8UI),G===i.UNSIGNED_SHORT&&(at=i.RGB16UI),G===i.UNSIGNED_INT&&(at=i.RGB32UI),G===i.BYTE&&(at=i.RGB8I),G===i.SHORT&&(at=i.RGB16I),G===i.INT&&(at=i.RGB32I)),_===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),G===i.UNSIGNED_INT&&(at=i.RGBA32UI),G===i.BYTE&&(at=i.RGBA8I),G===i.SHORT&&(at=i.RGBA16I),G===i.INT&&(at=i.RGBA32I)),_===i.RGB&&(G===i.UNSIGNED_SHORT&&Tt&&(at=Tt.RGB16_EXT),G===i.SHORT&&Tt&&(at=Tt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),_===i.RGBA){let ot=yt?Ma:qe.getTransfer(et);G===i.FLOAT&&(at=i.RGBA32F),G===i.HALF_FLOAT&&(at=i.RGBA16F),G===i.UNSIGNED_BYTE&&(at=ot===rn?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Tt&&(at=Tt.RGBA16_EXT),G===i.SHORT&&Tt&&(at=Tt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function p(R,_){let G;return R?_===null||_===Fi||_===ar?G=i.DEPTH24_STENCIL8:_===_i?G=i.DEPTH32F_STENCIL8:_===Kr&&(G=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Fi||_===ar?G=i.DEPTH_COMPONENT24:_===_i?G=i.DEPTH_COMPONENT32F:_===Kr&&(G=i.DEPTH_COMPONENT16),G}function b(R,_){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Ln?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function k(R){let _=new WeakRef(R);n.get(R).__ref=_,x.add(_),M.register(R,_,_)}function C(R){let _=n.get(R).__ref;_!==void 0&&(x.delete(_),M.unregister(_))}function z(R){O(R.target)}function q(R){Z(R.target)}function O(R){R.removeEventListener("dispose",z),C(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function Z(R){R.removeEventListener("dispose",q),C(R),rt(R)}function B(){for(let R of x){let _=R.deref();_!==void 0&&(_.isRenderTarget===!0?Z(_):O(_))}x.clear(),d.clear()}function X(R){let _=n.get(R);if(_.__webglInit===void 0)return;let G=R.source,ut=f.get(G);if(ut){let et=ut[_.__cacheKey];et.usedTimes--,et.usedTimes===0&&J(R),Object.keys(ut).length===0&&f.delete(G)}n.remove(R)}function J(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let G=R.source,ut=f.get(G);delete ut[_.__cacheKey],a.memory.textures--}function rt(R){let _=n.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&O(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(_.__webglFramebuffer[et]))for(let yt=0;yt<_.__webglFramebuffer[et].length;yt++)i.deleteFramebuffer(_.__webglFramebuffer[et][yt]);else i.deleteFramebuffer(_.__webglFramebuffer[et]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[et])}else{if(Array.isArray(_.__webglFramebuffer))for(let et=0;et<_.__webglFramebuffer.length;et++)i.deleteFramebuffer(_.__webglFramebuffer[et]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let et=0;et<_.__webglColorRenderbuffer.length;et++)_.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[et]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ut=R.textures;for(let et=0,yt=ut.length;et<yt;et++){let Tt=n.get(ut[et]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(ut[et])}n.remove(R)}let L=0;function U(){L=0}function T(){return L}function ct(R){L=R}function Lt(){let R=L;return R>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function W(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function dt(R,_){let G=n.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ut=R.image;if(ut===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(G,R,_);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+_)}function _t(R,_){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){mt(G,R,_);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+_)}function Dt(R,_){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){mt(G,R,_);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+_)}function pt(R,_){let G=n.get(R);if(R.version>0&&G.__version!==R.version){St(G,R,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+_)}let it={[Ks]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},Mt={[Sn]:i.NEAREST,[Bl]:i.NEAREST_MIPMAP_NEAREST,[kh]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Zd]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},st={[Qd]:i.NEVER,[Jh]:i.ALWAYS,[jd]:i.LESS,[Yh]:i.LEQUAL,[tf]:i.EQUAL,[Zh]:i.GEQUAL,[ef]:i.GREATER,[nf]:i.NOTEQUAL};function bt(R,_){let G=_.magFilter,ut=_.minFilter;if(_.type===_i&&_.format!==qi&&_.format!==Qi&&t.has("OES_texture_float_linear")===!1&&((G!==Sn||ut!==Sn&&ut!==Bl)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Sn,ut=ut!==Sn&&ut!==Ln&&_.mipmaps.length>0?Bl:Sn),i.texParameteri(R,i.TEXTURE_WRAP_S,it[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,it[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,it[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Mt[G]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Mt[ut]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,st[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Sn||_.minFilter!==kh&&_.minFilter!==vs||_.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $t(R,_){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",z),k(_));let ut=_.source,et=f.get(ut);et===void 0&&(et={},f.set(ut,et));let yt=W(_);if(yt!==R.__cacheKey){et[yt]===void 0&&(et[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[yt].usedTimes++;let Tt=et[R.__cacheKey];Tt!==void 0&&(et[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&J(_)),R.__cacheKey=yt,R.__webglTexture=et[yt].texture}return G}function tt(R,_,G){return Math.floor(Math.floor(R/G)/_)}function xt(R,_,G,ut){let yt=R.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,G,ut,_.data);else{yt.sort((Kt,D)=>Kt.start-D.start);let Tt=0;for(let Kt=1;Kt<yt.length;Kt++){let D=yt[Tt],lt=yt[Kt],gt=D.start+D.count,Ct=tt(lt.start,_.width,4),Wt=tt(D.start,_.width,4);lt.start<=gt+1&&Ct===Wt&&tt(lt.start+lt.count-1,_.width,4)===Ct?D.count=Math.max(D.count,lt.start+lt.count-D.start):(++Tt,yt[Tt]=lt)}yt.length=Tt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Kt=0,D=yt.length;Kt<D;Kt++){let lt=yt[Kt],gt=Math.floor(lt.start/4),Ct=Math.ceil(lt.count/4),Wt=gt%_.width,Gt=Math.floor(gt/_.width),_e=Ct,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Wt,Gt,_e,At,G,ut,_.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function mt(R,_,G){let ut=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ut=i.TEXTURE_3D);let et=$t(R,_),yt=_.source;e.bindTexture(ut,R.__webglTexture,i.TEXTURE0+G);let Tt=n.get(yt);if(yt.version!==Tt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let At=qe.getPrimaries(qe.workingColorSpace),ce=_.colorSpace===di?null:qe.getPrimaries(_.colorSpace),oe=_.colorSpace===di||At===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ot=y(_.image,!1,s.maxTextureSize);ot=Yt(_,ot);let Nt=r.convert(_.format,_.colorSpace),Kt=r.convert(_.type),D=S(_.internalFormat,Nt,Kt,_.normalized,_.colorSpace,_.isVideoTexture);bt(ut,_);let lt,gt=_.mipmaps,Ct=_.isVideoTexture!==!0,Wt=Tt.__version===void 0||et===!0,Gt=yt.dataReady,_e=b(_,ot);if(_.isDepthTexture)D=p(_.format===Qi,_.type),Wt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,D,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,D,ot.width,ot.height,0,Nt,Kt,null));else if(_.isDataTexture)if(gt.length>0){Ct&&Wt&&e.texStorage2D(i.TEXTURE_2D,_e,D,gt[0].width,gt[0].height);for(let At=0,ce=gt.length;At<ce;At++)lt=gt[At],Ct?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,lt.width,lt.height,Nt,Kt,lt.data):e.texImage2D(i.TEXTURE_2D,At,D,lt.width,lt.height,0,Nt,Kt,lt.data);_.generateMipmaps=!1}else Ct?(Wt&&e.texStorage2D(i.TEXTURE_2D,_e,D,ot.width,ot.height),Gt&&xt(_,ot,Nt,Kt)):e.texImage2D(i.TEXTURE_2D,0,D,ot.width,ot.height,0,Nt,Kt,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ct&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,D,gt[0].width,gt[0].height,ot.depth);for(let At=0,ce=gt.length;At<ce;At++)if(lt=gt[At],_.format!==Bi)if(Nt!==null)if(Ct){if(Gt)if(_.layerUpdates.size>0){let oe=ru(lt.width,lt.height,_.format,_.type);for(let Bt of _.layerUpdates){let ee=lt.data.subarray(Bt*oe/lt.data.BYTES_PER_ELEMENT,(Bt+1)*oe/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Bt,lt.width,lt.height,1,Nt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,lt.width,lt.height,ot.depth,Nt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,D,lt.width,lt.height,ot.depth,0,lt.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,lt.width,lt.height,ot.depth,Nt,Kt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,D,lt.width,lt.height,ot.depth,0,Nt,Kt,lt.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ct&&Wt&&e.texStorage2D(i.TEXTURE_2D,_e,D,gt[0].width,gt[0].height);for(let At=0,ce=gt.length;At<ce;At++)lt=gt[At],_.format!==Bi?Nt!==null?Ct?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,lt.width,lt.height,Nt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,At,D,lt.width,lt.height,0,lt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,lt.width,lt.height,Nt,Kt,lt.data):e.texImage2D(i.TEXTURE_2D,At,D,lt.width,lt.height,0,Nt,Kt,lt.data)}else if(_.isDataArrayTexture)if(Ct){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_e,D,ot.width,ot.height,ot.depth),Gt)if(_.layerUpdates.size>0){let At=ru(ot.width,ot.height,_.format,_.type);for(let ce of _.layerUpdates){let oe=ot.data.subarray(ce*At/ot.data.BYTES_PER_ELEMENT,(ce+1)*At/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,ot.width,ot.height,1,Nt,Kt,oe)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Nt,Kt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ot.width,ot.height,ot.depth,0,Nt,Kt,ot.data);else if(_.isData3DTexture)Ct?(Wt&&e.texStorage3D(i.TEXTURE_3D,_e,D,ot.width,ot.height,ot.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Nt,Kt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,D,ot.width,ot.height,ot.depth,0,Nt,Kt,ot.data);else if(_.isFramebufferTexture){if(Wt)if(Ct)e.texStorage2D(i.TEXTURE_2D,_e,D,ot.width,ot.height);else{let At=ot.width,ce=ot.height;for(let oe=0;oe<_e;oe++)e.texImage2D(i.TEXTURE_2D,oe,D,At,ce,0,Nt,Kt,null),At>>=1,ce>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let At=i.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==At){At.appendChild(ot),d.add(_),At.onpaint=ee=>{let pn=ee.changedElements;for(let An of d)pn.includes(An.image)&&(An.needsUpdate=!0)},At.requestPaint();return}let ce;try{ce=At.getElementImageDefaultSize(ot)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;At.requestPaint();return}let oe=Math.ceil(ce.width),Bt=Math.ceil(ce.height);if(oe===0||Bt===0)return;(Wt||R.__width!==oe||R.__height!==Bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,oe,Bt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=oe,R.__height=Bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:oe,height:Bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(Ct&&Wt){let At=Pt(gt[0]);e.texStorage2D(i.TEXTURE_2D,_e,D,At.width,At.height)}for(let At=0,ce=gt.length;At<ce;At++)lt=gt[At],Ct?Gt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Nt,Kt,lt):e.texImage2D(i.TEXTURE_2D,At,D,Nt,Kt,lt);_.generateMipmaps=!1}else if(Ct){if(Wt){let At=Pt(ot);e.texStorage2D(i.TEXTURE_2D,_e,D,At.width,At.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Kt,ot)}else e.texImage2D(i.TEXTURE_2D,0,D,Nt,Kt,ot);w(_)&&_.mipmapsAutoUpdate===!0&&E(ut),Tt.__version=yt.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function St(R,_,G){if(_.image.length!==6)return;let ut=$t(R,_),et=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let yt=n.get(et);if(et.version!==yt.__version||ut===!0){e.activeTexture(i.TEXTURE0+G);let Tt=qe.getPrimaries(qe.workingColorSpace),at=_.colorSpace===di?null:qe.getPrimaries(_.colorSpace),ot=_.colorSpace===di||Tt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Nt=_.isCompressedTexture||_.image[0].isCompressedTexture,Kt=_.image[0]&&_.image[0].isDataTexture,D=[];for(let Bt=0;Bt<6;Bt++)!Nt&&!Kt?D[Bt]=y(_.image[Bt],!0,s.maxCubemapSize):D[Bt]=Kt?_.image[Bt].image:_.image[Bt],D[Bt]=Yt(_,D[Bt]);let lt=D[0],gt=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),Wt=S(_.internalFormat,gt,Ct,_.normalized,_.colorSpace),Gt=_.isVideoTexture!==!0,_e=yt.__version===void 0||ut===!0,At=et.dataReady,ce=b(_,lt);bt(i.TEXTURE_CUBE_MAP,_);let oe;if(_.isDepthTexture){if(Wt=p(_.format===Qi,_.type),_e)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,lt.width,lt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Wt,lt.width,lt.height,0,gt,Ct,null)}else if(Nt){Gt&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Wt,lt.width,lt.height);for(let Bt=0;Bt<6;Bt++){oe=D[Bt].mipmaps;for(let ee=0;ee<oe.length;ee++){let pn=oe[ee];_.format!==Bi?gt!==null?Gt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,0,0,pn.width,pn.height,gt,pn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,Wt,pn.width,pn.height,0,pn.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,0,0,pn.width,pn.height,gt,Ct,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee,Wt,pn.width,pn.height,0,gt,Ct,pn.data)}}}else{if(oe=_.mipmaps,Gt&&_e){oe.length>0&&ce++;let Bt=Pt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Wt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Kt){Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,D[Bt].width,D[Bt].height,gt,Ct,D[Bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Wt,D[Bt].width,D[Bt].height,0,gt,Ct,D[Bt].data);for(let ee=0;ee<oe.length;ee++){let An=oe[ee].image[Bt].image;Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,0,0,An.width,An.height,gt,Ct,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,Wt,An.width,An.height,0,gt,Ct,An.data)}}else{Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,gt,Ct,D[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Wt,gt,Ct,D[Bt]);for(let ee=0;ee<oe.length;ee++){let pn=oe[ee];Gt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,0,0,gt,Ct,pn.image[Bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,ee+1,Wt,gt,Ct,pn.image[Bt])}}}w(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),yt.__version=et.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Et(R,_,G,ut,et,yt){let Tt=r.convert(G.format,G.colorSpace),at=r.convert(G.type),ot=S(G.internalFormat,Tt,at,G.normalized,G.colorSpace),Nt=n.get(_),Kt=n.get(G);if(Kt.__renderTarget=_,!Nt.__hasExternalTextures){let D=Math.max(1,_.width>>yt),lt=Math.max(1,_.height>>yt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,yt,ot,D,lt,_.depth,0,Tt,at,null):e.texImage2D(et,yt,ot,D,lt,0,Tt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ht(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,et,Kt.__webglTexture,0,Q(_)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,et,Kt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(R,_,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let ut=_.depthTexture,et=ut&&ut.isDepthTexture?ut.type:null,yt=p(_.stencilBuffer,et),Tt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(_),yt,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(_),yt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,yt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,R)}else{let ut=_.textures;for(let et=0;et<ut.length;et++){let yt=ut[et],Tt=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),ot=S(yt.internalFormat,Tt,at,yt.normalized,yt.colorSpace);ht(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q(_),ot,_.width,_.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Q(_),ot,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ot,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(R,_,G){let ut=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(_.depthTexture);et.__renderTarget=_;let yt=ut?_.depthTexture.image[0]:_.depthTexture.image;(!et.__webglTexture||yt.width!==_.width||yt.height!==_.height)&&(yt.width=_.width,yt.height=_.height,_.depthTexture.needsUpdate=!0),ut?pt(_.depthTexture,0):dt(_.depthTexture,0);let Tt=et.__webglTexture,at=Q(_),ot=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Nt=_.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===qi)ht(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,ot,Tt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,ot,Tt,0);else if(_.depthTexture.format===Qi)ht(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,ot,Tt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,ot,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(R){let _=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let ut=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ut){let et=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ut.removeEventListener("dispose",et)};ut.addEventListener("dispose",et),_.__depthDisposeCallback=et}_.__boundDepthTexture=ut}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let ut=0;ut<6;ut++)nt(_.__webglFramebuffer[ut],R,ut);else R.texture.mipmaps.length>0?nt(_.__webglFramebuffer[0],R,0):nt(_.__webglFramebuffer,R,0);else if(G){_.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ut]),_.__webglDepthbuffer[ut]===void 0)_.__webglDepthbuffer[ut]=i.createRenderbuffer(),Ht(_.__webglDepthbuffer[ut],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=_.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,yt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ht(_.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(R,_,G){let ut=n.get(R);_!==void 0&&Et(ut.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&qt(R)}function H(R){let _=R.texture,G=n.get(R),ut=n.get(_);R.addEventListener("dispose",q),k(R);let et=R.textures,yt=R.isWebGLCubeRenderTarget===!0,Tt=et.length>1;if(Tt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=_.version,a.memory.textures++),yt){G.__webglFramebuffer=[];for(let at=0;at<6;at++)if(_.mipmaps.length>0){G.__webglFramebuffer[at]=[];for(let ot=0;ot<_.mipmaps.length;ot++)G.__webglFramebuffer[at][ot]=i.createFramebuffer()}else G.__webglFramebuffer[at]=i.createFramebuffer()}else{if(_.mipmaps.length>0){G.__webglFramebuffer=[];for(let at=0;at<_.mipmaps.length;at++)G.__webglFramebuffer[at]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let at=0,ot=et.length;at<ot;at++){let Nt=n.get(et[at]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ht(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let at=0;at<et.length;at++){let ot=et[at];G.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[at]);let Nt=r.convert(ot.format,ot.colorSpace),Kt=r.convert(ot.type),D=S(ot.internalFormat,Nt,Kt,ot.normalized,ot.colorSpace,R.isXRRenderTarget===!0),lt=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,G.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),bt(i.TEXTURE_CUBE_MAP,_);for(let at=0;at<6;at++)if(_.mipmaps.length>0)for(let ot=0;ot<_.mipmaps.length;ot++)Et(G.__webglFramebuffer[at][ot],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else Et(G.__webglFramebuffer[at],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);w(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let at=0,ot=et.length;at<ot;at++){let Nt=et[at],Kt=n.get(Nt),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Kt.__webglTexture),bt(D,Nt),Et(G.__webglFramebuffer,R,Nt,i.COLOR_ATTACHMENT0+at,D,0),w(Nt)&&E(D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,ut.__webglTexture),bt(at,_),_.mipmaps.length>0)for(let ot=0;ot<_.mipmaps.length;ot++)Et(G.__webglFramebuffer[ot],R,_,i.COLOR_ATTACHMENT0,at,ot);else Et(G.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,at,0);w(_)?E(at):_.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&qt(R)}function A(R){let _=R.textures;for(let G=0,ut=_.length;G<ut;G++){let et=_[G];if(w(et)&&et.mipmapsAutoUpdate===!0){let yt=P(R),Tt=n.get(et).__webglTexture;e.bindTexture(yt,Tt),E(yt),e.unbindTexture()}}}let It=[];function kt(R){if(R.samples>0){if(ht(R)===!1){let _=R.textures,G=R.width,ut=R.height,et=i.COLOR_BUFFER_BIT,yt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(R),at=_.length>1;if(at)for(let Nt=0;Nt<_.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Nt=0;Nt<_.length;Nt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Nt]);let Kt=n.get(_[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,G,ut,0,0,G,ut,et,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+Nt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&It.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Nt=0;Nt<_.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Nt]);let Kt=n.get(_[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Q(R){return Math.min(s.maxSamples,R.samples)}function ht(R){let _=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function le(R){let _=a.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function Yt(R,_){let G=R.colorSpace,ut=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ya&&G!==di&&(qe.getTransfer(G)===rn?(ut!==Bi||et!==ui)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",G)),_}function Pt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=U,this.getTextureUnits=T,this.setTextureUnits=ct,this.setTexture2D=dt,this.setTexture2DArray=_t,this.setTexture3D=Dt,this.setTextureCube=pt,this.rebindTextures=Ot,this.setupRenderTarget=H,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ht,this.dispose=B}function Sv(i,t){function e(n,s=di){let r,a=qe.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===qh)return i.RGB;if(n===Bi)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Kl||n===Ql||n===jl||n===tc||n===so||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Kl)return a===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===ro||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:bv,fragmentShader:wv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,M=typeof XRWebGLBinding<"u",m=new yu,g={},y=e.getContextAttributes(),w=null,E=null,P=[],S=[],p=new wt,b=null,k=null,C=new ti;C.viewport=new $e;let z=new ti;z.viewport=new $e;let q=[C,z],O=new Fl,Z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let dt=P[W];return dt===void 0&&(dt=new Br,P[W]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(W){let dt=P[W];return dt===void 0&&(dt=new Br,P[W]=dt),dt.getGripSpace()},this.getHand=function(W){let dt=P[W];return dt===void 0&&(dt=new Br,P[W]=dt),dt.getHandSpace()};function X(W){let dt=S.indexOf(W.inputSource);if(dt===-1)return;let _t=P[dt];_t!==void 0&&(_t.update(W.inputSource,W.frame,c||a),_t.dispatchEvent({type:W.type,data:W.inputSource}))}function J(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let W=0;W<P.length;W++){let dt=S[W];dt!==null&&(S[W]=null,P[W].disconnect(dt))}Z=null,B=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,E=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),k!==null){let W=k.camera;W.fov=k.fov,W.zoom=k.zoom,W.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Dt=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?Qi:qi,Dt=y.stencil?ar:Fi);let it={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(it),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new oi(u.textureWidth,u.textureHeight,{format:Bi,type:ui,depthTexture:new gs(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new oi(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(W){for(let dt=0;dt<W.removed.length;dt++){let _t=W.removed[dt],Dt=S.indexOf(_t);Dt>=0&&(S[Dt]=null,P[Dt].disconnect(_t))}for(let dt=0;dt<W.added.length;dt++){let _t=W.added[dt],Dt=S.indexOf(_t);if(Dt===-1){for(let it=0;it<P.length;it++)if(it>=S.length){S.push(_t),Dt=it;break}else if(S[it]===null){S[it]=_t,Dt=it;break}if(Dt===-1)break}let pt=P[Dt];pt&&pt.connect(_t)}}function L(W,dt){dt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(dt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let dt=W.near,_t=W.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),O.near=z.near=C.near=dt,O.far=z.far=C.far=_t,(Z!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Z=O.near,B=O.far),O.layers.mask=W.layers.mask|6,C.layers.mask=O.layers.mask&-5,z.layers.mask=O.layers.mask&-3;let Dt=W.parent,pt=O.cameras;L(O,Dt);for(let it=0;it<pt.length;it++)L(pt[it],Dt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&W.isPerspectiveCamera&&(k={camera:W,fov:W.fov,zoom:W.zoom}),U(W,O,Dt)};function U(W,dt,_t){_t===null?W.matrix.copy(dt.matrixWorld):(W.matrix.copy(_t.matrixWorld),W.matrix.invert(),W.matrix.multiply(dt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(dt.projectionMatrix),W.projectionMatrixInverse.copy(dt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(W){return g[W]};let T=null;function ct(W,dt){if(h=dt.getViewerPose(c||a),x=dt,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let Dt=!1;_t.length!==O.cameras.length&&(O.cameras.length=0,Dt=!0);for(let st=0;st<_t.length;st++){let bt=_t[st],$t=null;if(f!==null)$t=f.getViewport(bt);else{let xt=d.getViewSubImage(u,bt);$t=xt.viewport,st===0&&(t.setRenderTargetTextures(E,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(E))}let tt=q[st];tt===void 0&&(tt=new ti,tt.layers.enable(st),tt.viewport=new $e,q[st]=tt),tt.matrix.fromArray(bt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(bt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set($t.x,$t.y,$t.width,$t.height),st===0&&(O.matrix.copy(tt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Dt===!0&&O.cameras.push(tt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let st=d.getDepthInformation(_t[0]);st&&st.isValid&&st.texture&&m.init(st,s.renderState)}if(pt&&pt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let st=0;st<_t.length;st++){let bt=_t[st].camera;if(bt){let $t=g[bt];$t||($t=new La,g[bt]=$t);let tt=d.getCameraImage(bt);$t.sourceTexture=tt}}}}for(let _t=0;_t<P.length;_t++){let Dt=S[_t],pt=P[_t];Dt!==null&&pt!==void 0&&pt.update(Dt,dt,c||a)}T&&T(W,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),x=null}let Lt=new Bf;Lt.setAnimationLoop(ct),this.setAnimationLoop=function(W){T=W},this.dispose=function(){}}},Ev=new ke,Zf=new Ie;Zf.set(-1,0,0,0,1,0,0,0,1);function Tv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,w,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,E=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(E)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Zf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,t,e,n){let s={},r={};function a(y,w){let E=w.program;n.uniformBlockBinding(y,E,s[y.id])}function o(y,w){let E=s[y.id];E===void 0&&(x(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",m));let P=w.program;n.updateUBOMapping(y,P);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let w=i.createBuffer(),E=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,P),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],E=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,p=E.length;S<p;S++){let b=E[S];if(Array.isArray(b))for(let k=0,C=b.length;k<C;k++)h(b[k],S,k,P);else h(b,S,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,E,P){if(u(y,w,E,P)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let k=0;k<p.length;k++){let C=p[k],z=M(C,!0);d(C,y.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function d(y,w,E){typeof y=="number"||typeof y=="boolean"?w[E]=y:y.isMatrix3?(w[E]=y.elements[0],w[E+1]=y.elements[1],w[E+2]=y.elements[2],w[E+3]=0,w[E+4]=y.elements[3],w[E+5]=y.elements[4],w[E+6]=y.elements[5],w[E+7]=0,w[E+8]=y.elements[6],w[E+9]=y.elements[7],w[E+10]=y.elements[8],w[E+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-E),E):y.toArray(w,E)}function u(y,w,E,P){let S=y.value,p=w+"_"+E;if(Array.isArray(S)){P[p]===void 0&&(P[p]=[]);let b=P[p],k=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(k=!0);return k}return f(S,P,p)}function f(y,w,E){if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:ArrayBuffer.isView(y)?w[E]=y.slice():w[E]=y.clone(),!0;{let P=w[E];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return w[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function x(y){let w=y.uniforms,E=0,P=16;for(let p=0,b=w.length;p<b;p++){let k=Array.isArray(w[p])?w[p]:[w[p]];for(let C=0,z=k.length;C<z;C++){let q=k[C],O=Array.isArray(q.value)?q.value:[q.value],Z=Array.isArray(w[p])||Array.isArray(q.value),B=E;for(let J=0,rt=O.length;J<rt;J++){let L=O[J],U=M(L,Z),T=E%P,ct=T%U.boundary,Lt=T+ct;E+=ct,Lt!==0&&P-Lt<U.storage&&(E+=P-Lt),J===0&&(B=E),E+=U.storage}let X=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new X((E-B)/Float32Array.BYTES_PER_ELEMENT),q.__offset=B}}let S=E%P;return S>0&&(E+=P-S),y.__size=E,y.__cache={},this}function M(y,w){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(y){let w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function Cv(){return ji===null&&(ji=new Ca(Rv,16,16,Bs,Oi),ji.name="DFG_LUT",ji.minFilter=Ln,ji.magFilter=Ln,ji.wrapS=Wi,ji.wrapT=Wi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var Rc=class{constructor(t={}){let{canvas:e=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ui}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=f,m=new Set([Xl,Wl,Vl]),g=new Set([ui,Fi,Kr,ar,kl,Hl]),y=new Uint32Array(4),w=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,S=null,p=[],b=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,q=null,O=null,Z=null,B=null;this._outputColorSpace=jn;let X=0,J=0,rt=null,L=-1,U=null,T=new $e,ct=new $e,Lt=null,W=new ue(0),dt=0,_t=e.width,Dt=e.height,pt=1,it=null,Mt=null,st=new $e(0,0,_t,Dt),bt=new $e(0,0,_t,Dt),$t=!1,tt=new Is,xt=new gl,mt=!1,St=!1,Et=new ke,Ht=new F,nt=new $e,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function H(){return rt===null?pt:1}let A=n;function It(v,N){return e.getContext(v,N)}let kt,Q,ht,le,Yt,Pt,R,_,G,ut,et,yt,Tt,at,ot,Nt,Kt,D,lt,gt,Ct,Wt,Gt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),A===null){let N="webgl2";if(A=It(N,v),A===null)throw It(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(v){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Se("WebGLRenderer: "+v.message),v}function _e(){kt=new kx(A),kt.init(),Ct=new Sv(A,kt),Q=new Cx(A,kt,t,Ct),ht=new yv(A,kt),Q.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),O=A.createFramebuffer(),Z=A.createFramebuffer(),B=A.createFramebuffer(),le=new Vx(A),Yt=new av,Pt=new Mv(A,kt,ht,Yt,Q,Ct,le),R=new zx(C),_=new Gm(A),Wt=new Ax(A,_),G=new Hx(A,_,le,Wt),ut=new Xx(A,G,_,Wt,le),D=new Wx(A,Q,Pt),ot=new Px(Yt),et=new rv(C,R,kt,Q,Wt,ot),yt=new Tv(C,Yt),Tt=new lv,at=new pv(kt),Kt=new Tx(C,R,ht,ut,x,l),Nt=new vv(C,ut,Q),Gt=new Av(A,le,Q,ht),lt=new Rx(A,kt,le),gt=new Gx(A,kt,le),le.programs=et.programs,C.capabilities=Q,C.extensions=kt,C.properties=Yt,C.renderLists=Tt,C.shadowMap=Nt,C.state=ht,C.info=le}M!==ui&&(k=new Yx(M,e.width,e.height,o,s,r));let At=new Mu(C,A);this.xr=At,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=kt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=kt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(_t,Dt,!1))},this.getSize=function(v){return v.set(_t,Dt)},this.setSize=function(v,N,K=!0){if(At.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=v,Dt=N,e.width=Math.floor(v*pt),e.height=Math.floor(N*pt),K===!0&&(e.style.width=v+"px",e.style.height=N+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(_t*pt,Dt*pt).floor()},this.setDrawingBufferSize=function(v,N,K){_t=v,Dt=N,pt=K,e.width=Math.floor(v*K),e.height=Math.floor(N*K),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(M===ui){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(T)},this.getViewport=function(v){return v.copy(st)},this.setViewport=function(v,N,K,$){v.isVector4?st.set(v.x,v.y,v.z,v.w):st.set(v,N,K,$),ht.viewport(T.copy(st).multiplyScalar(H()).round())},this.getScissor=function(v){return v.copy(bt)},this.setScissor=function(v,N,K,$){v.isVector4?bt.set(v.x,v.y,v.z,v.w):bt.set(v,N,K,$),ht.scissor(ct.copy(bt).multiplyScalar(H()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(v){ht.setScissorTest($t=v)},this.setOpaqueSort=function(v){it=v},this.setTransparentSort=function(v){Mt=v},this.getClearColor=function(v){return v.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,K=!0){let $=0;if(v){let j=!1;if(rt!==null){let vt=rt.texture.format;j=m.has(vt)}if(j){let vt=rt.texture.type,Ft=g.has(vt),ft=Kt.getClearColor(),Rt=Kt.getClearAlpha(),te=ft.r,ae=ft.g,be=ft.b;Ft?(y[0]=te,y[1]=ae,y[2]=be,y[3]=Rt,A.clearBufferuiv(A.COLOR,0,y)):(w[0]=te,w[1]=ae,w[2]=be,w[3]=Rt,A.clearBufferiv(A.COLOR,0,w))}else $|=A.COLOR_BUFFER_BIT}N&&($|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&A.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),q=v},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),k!==null&&k.dispose(),Kt.dispose(),Tt.dispose(),at.dispose(),Pt.dispose(),Yt.dispose(),R.dispose(),ut.dispose(),G.dispose(),Wt.dispose(),Gt.dispose(),et.dispose(),At.dispose(),At.removeEventListener("sessionstart",Ts),At.removeEventListener("sessionend",Vs),li.stop()};function ce(v){v.preventDefault(),Sa("WebGLRenderer: Context Lost."),z=!0}function oe(){Sa("WebGLRenderer: Context Restored."),z=!1;let v=le.autoReset,N=Nt.enabled,K=Nt.autoUpdate,$=Nt.needsUpdate,j=Nt.type;_e(),le.autoReset=v,Nt.enabled=N,Nt.autoUpdate=K,Nt.needsUpdate=$,Nt.type=j}function Bt(v){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ee(v){let N=v.target;N.removeEventListener("dispose",ee),pn(N)}function pn(v){An(v),Yt.remove(v)}function An(v){let N=Yt.get(v).programs;N!==void 0&&(N.forEach(function(K){et.releaseProgram(K)}),(v.isShaderMaterial||v.isNodeMaterial)&&et.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,K,$,j,vt){N===null&&(N=qt);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,ft=Ce(v,N,K,$,j);ht.setMaterial($,Ft);let Rt=K.index,te=1;if($.wireframe===!0){if(Rt=G.getWireframeAttribute(K),Rt===void 0)return;te=2}let ae=K.drawRange,be=K.attributes.position,re=ae.start*te,Fe=(ae.start+ae.count)*te;vt!==null&&(re=Math.max(re,vt.start*te),Fe=Math.min(Fe,(vt.start+vt.count)*te)),Rt!==null?(re=Math.max(re,0),Fe=Math.min(Fe,Rt.count)):be!=null&&(re=Math.max(re,0),Fe=Math.min(Fe,be.count));let mn=Fe-re;if(mn<0||mn===1/0)return;Wt.setup(j,$,ft,K,Rt);let ln,cn=lt;if(Rt!==null&&(ln=_.get(Rt),cn=gt,cn.setIndex(ln)),j.isMesh)$.wireframe===!0?(ht.setLineWidth($.wireframeLinewidth*H()),cn.setMode(A.LINES)):cn.setMode(A.TRIANGLES);else if(j.isLine){let Ye=$.linewidth;Ye===void 0&&(Ye=1),ht.setLineWidth(Ye*H()),j.isLineSegments?cn.setMode(A.LINES):j.isLineLoop?cn.setMode(A.LINE_LOOP):cn.setMode(A.LINE_STRIP)}else j.isPoints?cn.setMode(A.POINTS):j.isSprite&&cn.setMode(A.TRIANGLES);if(j.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))cn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ye=j._multiDrawStarts,se=j._multiDrawCounts,zn=j._multiDrawCount,Je=Rt?_.get(Rt).bytesPerElement:1,rs=Yt.get($).currentProgram.getUniforms();for(let fn=0;fn<zn;fn++)rs.setValue(A,"_gl_DrawID",fn),cn.render(Ye[fn]/Je,se[fn])}else if(j.isInstancedMesh)cn.renderInstances(re,mn,j.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,se=Math.min(K.instanceCount,Ye);cn.renderInstances(re,mn,se)}else cn.render(re,mn)};function bs(v,N,K,$){q!==null&&v.isNodeMaterial&&q.setObject($,v),mt===!0&&ot.setState(v,K,!1),v.transparent===!0&&v.side===Xn&&v.forceSinglePass===!1?(v.side=Un,v.needsUpdate=!0,De(v,N,$),v.side=Fs,v.needsUpdate=!0,De(v,N,$),v.side=Xn):De(v,N,$)}this.compile=function(v,N,K=null){K===null&&(K=v),q!==null&&q.renderStart(v,N,K),S=at.get(K),S.init(N),b.push(S),K.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),v!==K&&v.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),q!==null&&q.updateLights(S.state.lightsArray),St=this.localClippingEnabled,mt=ot.init(this.clippingPlanes,St),mt===!0&&ot.setGlobalState(this.clippingPlanes,N),q!==null&&Nt.render(S.state.shadowsArray,K,N);let $=new Set;return v.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let vt=j.material;if(vt)if(Array.isArray(vt))for(let Ft=0;Ft<vt.length;Ft++){let ft=vt[Ft];bs(ft,K,N,j),$.add(ft)}else bs(vt,K,N,j),$.add(vt)}),S=b.pop(),q!==null&&q.renderEnd(),$},this.compileAsync=function(v,N,K=null){let $=this.compile(v,N,K);return new Promise(j=>{function vt(){if($.forEach(function(Ft){let Rt=Yt.get(Ft).currentProgram;(Rt===void 0||Rt.isReady())&&$.delete(Ft)}),$.size===0){j(v);return}setTimeout(vt,10)}kt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ws=null;function Es(v){ws&&ws(v)}function Ts(){li.stop()}function Vs(){li.start()}let li=new Bf;li.setAnimationLoop(Es),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(v){ws=v,At.setAnimationLoop(v),v===null?li.stop():li.start()},At.addEventListener("sessionstart",Ts),At.addEventListener("sessionend",Vs),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;q!==null&&q.renderStart(v,N);let K=At.enabled===!0&&At.isPresenting===!0,$=k!==null&&(rt===null||K)&&k.begin(C,rt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(N),N=At.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,N,rt),S=at.get(v,b.length),S.init(N),S.state.textureUnits=Pt.getTextureUnits(),b.push(S),Et.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?xt.setFromArrayCamera(N):tt.setFromProjectionMatrix(Et,bi,N.reversedDepth),St=this.localClippingEnabled,mt=ot.init(this.clippingPlanes,St),P=Tt.get(v,p.length),P.init(),p.push(P),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Ft=C.xr.getDepthSensingMesh();Ft!==null&&Vt(Ft,N,-1/0,C.sortObjects)}Vt(v,N,0,C.sortObjects),P.finish(),q!==null&&q.updateLights(S.state.lightsArray),C.sortObjects===!0&&P.sort(it,Mt),Ot=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Ot&&Kt.addToRenderList(P,v),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ot.beginShadows();let j=S.state.shadowsArray;if(Nt.render(j,v,N),mt===!0&&ot.endShadows(),($&&k.hasRenderPass())===!1){let Ft=P.opaque,ft=P.transmissive;if(S.setupLights(),N.isArrayCamera){let Rt=N.cameras;if(ft.length>0)for(let te=0,ae=Rt.length;te<ae;te++){let be=Rt[te];ve(Ft,ft,v,be)}Ot&&Kt.render(v);for(let te=0,ae=Rt.length;te<ae;te++){let be=Rt[te];Qt(P,v,be,be.viewport)}}else ft.length>0&&ve(Ft,ft,v,N),Ot&&Kt.render(v),Qt(P,v,N)}rt!==null&&J===0&&(Pt.updateMultisampleRenderTarget(rt),Pt.updateRenderTargetMipmap(rt)),$&&k.end(C),v.isScene===!0&&v.onAfterRender(C,v,N),Wt.resetDefaultState(),L=-1,U=null,b.pop(),b.length>0?(S=b[b.length-1],Pt.setTextureUnits(S.state.textureUnits),mt===!0&&ot.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,q!==null&&q.renderEnd()};function Vt(v,N,K,$){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)K=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)S.pushLight(v),v.castShadow&&S.pushShadow(v);else if(v.isSprite){let Ft=N.isArrayCamera?xt:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){$&&nt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Et);let ft=ut.update(v),Rt=v.material;Rt.visible&&P.push(v,ft,Rt,K,nt.z,null,N)}}else if(v.isMesh||v.isLine||v.isPoints){let Ft=N.isArrayCamera?xt:tt;if(!v.frustumCulled||v.intersectsFrustum(Ft)){let ft=ut.update(v),Rt=v.material;if($&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),nt.copy(v.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),nt.copy(ft.boundingSphere.center)),nt.applyMatrix4(v.matrixWorld).applyMatrix4(Et)),Array.isArray(Rt)){let te=ft.groups;for(let ae=0,be=te.length;ae<be;ae++){let re=te[ae],Fe=Rt[re.materialIndex];Fe&&Fe.visible&&P.push(v,ft,Fe,K,nt.z,re,N)}}else Rt.visible&&P.push(v,ft,Rt,K,nt.z,null,N)}}}let vt=v.children;for(let Ft=0,ft=vt.length;Ft<ft;Ft++)Vt(vt[Ft],N,K,$)}function Qt(v,N,K,$){let{opaque:j,transmissive:vt,transparent:Ft}=v;S.setupLightsView(K),mt===!0&&ot.setGlobalState(C.clippingPlanes,K),$&&ht.viewport(T.copy($)),j.length>0&&Zt(j,N,K),vt.length>0&&Zt(vt,N,K),Ft.length>0&&Zt(Ft,N,K),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ve(v,N,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let re=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new oi(1,1,{generateMipmaps:!0,type:re?Oi:ui,minFilter:vs,samples:Math.max(4,Q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let vt=S.state.transmissionRenderTarget[$.id],Ft=$.viewport||T;vt.setSize(Ft.z*C.transmissionResolutionScale,Ft.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),Rt=C.getActiveCubeFace(),te=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(W),dt=C.getClearAlpha(),dt<1&&C.setClearColor(16777215,.5),C.clear(),Ot&&Kt.render(K);let ae=C.toneMapping;C.toneMapping=Ki;let be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),mt===!0&&ot.setGlobalState(C.clippingPlanes,$),Zt(v,K,$),Pt.updateMultisampleRenderTarget(vt),Pt.updateRenderTargetMipmap(vt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Fe=0,mn=N.length;Fe<mn;Fe++){let ln=N[Fe],{object:cn,geometry:Ye,material:se,group:zn}=ln;if(se.side===Xn&&cn.layers.test($.layers)){let Je=se.side;se.side=Un,se.needsUpdate=!0,Ut(cn,K,$,Ye,se,zn),se.side=Je,se.needsUpdate=!0,re=!0}}re===!0&&(Pt.updateMultisampleRenderTarget(vt),Pt.updateRenderTargetMipmap(vt))}C.setRenderTarget(ft,Rt,te),C.setClearColor(W,dt),be!==void 0&&($.viewport=be),C.toneMapping=ae}function Zt(v,N,K){let $=N.isScene===!0?N.overrideMaterial:null;for(let j=0,vt=v.length;j<vt;j++){let Ft=v[j],{object:ft,geometry:Rt,group:te}=Ft,ae=Ft.material;ae.allowOverride===!0&&$!==null&&(ae=$),ft.layers.test(K.layers)&&Ut(ft,N,K,Rt,ae,te)}}function Ut(v,N,K,$,j,vt){q!==null&&j.isNodeMaterial&&q.setObject(v,j),v.onBeforeRender(C,N,K,$,j,vt),v.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),j.onBeforeRender(C,N,K,$,v,vt),j.transparent===!0&&j.side===Xn&&j.forceSinglePass===!1?(j.side=Un,j.needsUpdate=!0,C.renderBufferDirect(K,N,$,j,v,vt),j.side=Fs,j.needsUpdate=!0,C.renderBufferDirect(K,N,$,j,v,vt),j.side=Xn):C.renderBufferDirect(K,N,$,j,v,vt),v.onAfterRender(C,N,K,$,j,vt)}function Le(v){let N=0;for(let K of v)K.texture!==null&&N++;return N}function De(v,N,K){N.isScene!==!0&&(N=qt);let $=Yt.get(v),j=S.state.lights,vt=S.state.shadowsArray,Ft=j.state.version,ft=et.getParameters(v,j.state,vt,N,K,S.state.lightProbeGridArray),Rt=et.getProgramCacheKey(ft),te=$.programs;$.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,$.fog=N.fog;let ae=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;$.envMap=R.get(v.envMap||$.environment,ae),$.envMapRotation=$.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,te===void 0&&(v.addEventListener("dispose",ee),te=new Map,$.programs=te,$.programVariants=new Map);let be=te.get(Rt);if(be!==void 0){if($.currentProgram===be&&$.lightsStateVersion===Ft)return Ne(v,ft),be}else ft.uniforms=et.getUniforms(v),q!==null&&v.isNodeMaterial&&q.build(v,K,ft),v.onBeforeCompile(ft,C),be=et.acquireProgram(ft,Rt),te.set(Rt,be),$.uniforms=ft.uniforms;let re=$.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(re.clippingPlanes=ot.uniform),Ne(v,ft),$.needsLights=Qe(v),$.lightsStateVersion=Ft,$.needsLights&&(re.ambientLightColor.value=j.state.ambient,re.sunLights.value=j.state.sun,re.sunLightShadows.value=j.state.sunShadow,re.directionalLights.value=j.state.directional,re.directionalLightShadows.value=j.state.directionalShadow,re.spotLights.value=j.state.spot,re.spotLightShadows.value=j.state.spotShadow,re.rectAreaLights.value=j.state.rectArea,re.ltc_1.value=j.state.rectAreaLTC1,re.ltc_2.value=j.state.rectAreaLTC2,re.pointLights.value=j.state.point,re.pointLightShadows.value=j.state.pointShadow,re.hemisphereLights.value=j.state.hemi,re.sunShadowMatrix.value=j.state.sunShadowMatrix,re.sunShadowCascade.value=j.state.sunShadowCascade,re.directionalShadowMatrix.value=j.state.directionalShadowMatrix,re.spotLightMatrix.value=j.state.spotLightMatrix,re.spotLightMap.value=j.state.spotLightMap,re.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=Le(S.state.lightProbeGridArray),$.currentProgram=be,$.uniformsList=null,be}function We(v,N,K,$,j){let vt=Yt.get(v),Ft=vt.currentProgram.id+","+$+","+j,ft=vt.programVariants.get(Ft);return ft===void 0?(ft=De(v,N,K),vt.programVariants.set(Ft,ft)):(vt.currentProgram=ft,vt.uniformsList=null,vt.outputColorSpace=$,vt.toneMapping=j),ft}function nn(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Qr.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Ne(v,N){let K=Yt.get(v);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function Ce(v,N,K,$,j){N.isScene!==!0&&(N=qt),Pt.resetTextureUnits();let vt=N.fog,Ft=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?N.environment:null,ft=rt===null?C.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:qe.workingColorSpace,Rt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,te=R.get($.envMap||Ft,Rt),ae=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,be=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),re=!!K.morphAttributes.position,Fe=!!K.morphAttributes.normal,mn=!!K.morphAttributes.color,ln=Ki;$.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ln=C.toneMapping);let cn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ye=cn!==void 0?cn.length:0,se=Yt.get($),zn=S.state.lights;if(mt===!0&&(St===!0||v!==U)){let je=v===U&&$.id===L;ot.setState($,v,je)}let Je=!1,rs=!1;$.version===se.__version?se.needsLights&&se.lightsStateVersion!==zn.state.version||j.isBatchedMesh&&se.batching===!1||!j.isBatchedMesh&&se.batching===!0||j.isBatchedMesh&&se.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&se.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&se.instancing===!1||!j.isInstancedMesh&&se.instancing===!0||j.isSkinnedMesh&&se.skinning===!1||!j.isSkinnedMesh&&se.skinning===!0||j.isInstancedMesh&&se.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&se.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&se.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&se.instancingMorph===!1&&j.morphTexture!==null||se.envMap!==te||$.fog===!0&&se.fog!==vt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==ot.numPlanes||se.numIntersection!==ot.numIntersection)||se.vertexAlphas!==ae||se.vertexTangents!==be||se.morphTargets!==re||se.morphNormals!==Fe||se.morphColors!==mn||se.morphTargetsCount!==Ye||se.numLightProbeGrids!==Le(S.state.lightProbeGridArray)?Je=!0:(se.outputColorSpace!==ft||se.toneMapping!==ln)&&(rs=!0):(Je=!0,se.__version=$.version);let fn=se.currentProgram;(Je===!0||rs===!0)&&(fn=rs===!0?We($,N,j,ft,ln):De($,N,j),q&&$.isNodeMaterial&&q.onUpdateProgram($,fn,se));let sn=!1,Yn=!1,Hi=!1,pe=fn.getUniforms(),vn=se.uniforms;if(ht.useProgram(fn.program)&&(sn=!0,Yn=!0,Hi=!0),$.id!==L&&(L=$.id,Yn=!0),sn||U!==v){ht.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),pe.setValue(A,"projectionMatrix",v.projectionMatrix),pe.setValue(A,"viewMatrix",v.matrixWorldInverse);let Tn=pe.map.cameraPosition;Tn!==void 0&&Tn.setValue(A,Ht.setFromMatrixPosition(v.matrixWorld)),Q.logarithmicDepthBuffer&&pe.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&pe.setValue(A,"isOrthographic",v.isOrthographicCamera===!0),U!==v&&(U=v,Yn=!0,Hi=!0)}if(se.needsLights&&(zn.state.sunShadowMap.length>0&&pe.setValue(A,"sunShadowMap",zn.state.sunShadowMap,Pt),zn.state.directionalShadowMap.length>0&&pe.setValue(A,"directionalShadowMap",zn.state.directionalShadowMap,Pt),zn.state.spotShadowMap.length>0&&pe.setValue(A,"spotShadowMap",zn.state.spotShadowMap,Pt),zn.state.pointShadowMap.length>0&&pe.setValue(A,"pointShadowMap",zn.state.pointShadowMap,Pt)),j.isSkinnedMesh){pe.setOptional(A,j,"bindMatrix"),pe.setOptional(A,j,"bindMatrixInverse");let je=j.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),pe.setValue(A,"boneTexture",je.boneTexture,Pt))}j.isBatchedMesh&&(pe.setOptional(A,j,"batchingTexture"),pe.setValue(A,"batchingTexture",j._matricesTexture,Pt),pe.setOptional(A,j,"batchingIdTexture"),pe.setValue(A,"batchingIdTexture",j._indirectTexture,Pt),pe.setOptional(A,j,"batchingColorTexture"),j._colorsTexture!==null&&pe.setValue(A,"batchingColorTexture",j._colorsTexture,Pt));let yn=K.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&D.update(j,K,fn),(Yn||se.receiveShadow!==j.receiveShadow)&&(se.receiveShadow=j.receiveShadow,pe.setValue(A,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&N.environment!==null&&(vn.envMapIntensity.value=N.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=Cv()),Yn){if(pe.setValue(A,"toneMappingExposure",C.toneMappingExposure),se.needsLights&&un(vn,Hi),vt&&$.fog===!0&&yt.refreshFogUniforms(vn,vt),yt.refreshMaterialUniforms(vn,$,pt,Dt,S.state.transmissionRenderTarget[v.id]),se.needsLights&&se.numLightProbeGrids>0){let je=E,Tn=0;for(let Zn of S.state.lightProbeGridArray)Zn.texture!==null&&(je.textures[Tn]=Zn.texture,je.min[Tn]=Zn.boundingBox.min,je.max[Tn]=Zn.boundingBox.max,je.resolution[Tn]=Zn.resolution,je.intensity[Tn]=Zn.intensity,Tn++);for(let Zn in je)je[Zn].length=Tn;vn.probesSH.value=je.textures,vn.probesMin.value=je.min,vn.probesMax.value=je.max,vn.probesResolution.value=je.resolution,vn.probesIntensity.value=je.intensity}Qr.upload(A,nn(se),vn,Pt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Qr.upload(A,nn(se),vn,Pt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&pe.setValue(A,"center",j.center),pe.setValue(A,"modelViewMatrix",j.modelViewMatrix),pe.setValue(A,"normalMatrix",j.normalMatrix),pe.setValue(A,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let je=$.uniformsGroups;for(let Tn=0,Zn=je.length;Tn<Zn;Tn++){let _o=je[Tn];Gt.update(_o,fn),Gt.bind(_o,fn)}}return fn}function un(v,N){v.ambientLightColor.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function Qe(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(v,N,K){let $=Yt.get(v);$.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Yt.get(v.texture).__webglTexture=N,Yt.get(v.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let K=Yt.get(v);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,K=0){rt=v,X=N,J=K;let $=null,j=!1,vt=!1;if(v){let ft=Yt.get(v);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(A.FRAMEBUFFER,ft.__webglFramebuffer),T.copy(v.viewport),ct.copy(v.scissor),Lt=v.scissorTest,ht.viewport(T),ht.scissor(ct),ht.setScissorTest(Lt),L=-1;return}else if(ft.__webglFramebuffer===void 0)Pt.setupRenderTarget(v);else if(ft.__hasExternalTextures)Pt.rebindTextures(v,Yt.get(v.texture).__webglTexture,Yt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ae=v.depthTexture;if(ft.__boundDepthTexture!==ae){if(ae!==null&&Yt.has(ae)&&(v.width!==ae.image.width||v.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(v)}}let Rt=v.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(vt=!0);let te=Yt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(te[N])?$=te[N][K]:$=te[N],j=!0):v.samples>0&&Pt.useMultisampledRTT(v)===!1?$=Yt.get(v).__webglMultisampledFramebuffer:Array.isArray(te)?$=te[K]:$=te,T.copy(v.viewport),ct.copy(v.scissor),Lt=v.scissorTest}else T.copy(st).multiplyScalar(pt).round(),ct.copy(bt).multiplyScalar(pt).round(),Lt=$t;if(K!==0&&($=O),ht.bindFramebuffer(A.FRAMEBUFFER,$)&&ht.drawBuffers(v,$),ht.viewport(T),ht.scissor(ct),ht.setScissorTest(Lt),j){let ft=Yt.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,K)}else if(vt){let ft=N;for(let Rt=0;Rt<v.textures.length;Rt++){let te=Yt.get(v.textures[Rt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Rt,te.__webglTexture,K,ft)}}else if(v!==null&&K!==0){let ft=Yt.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ft.__webglTexture,K)}L=-1};function Nn(v){let N=Yt.get(v);return(N.__readFormat!==v.format||N.__readType!==v.type)&&(N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=Q.textureFormatReadable(v.format),N.__typeReadable=Q.textureTypeReadable(v.type)),N}this.readRenderTargetPixels=function(v,N,K,$,j,vt,Ft,ft=0){if(!(v&&v.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Yt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let te=ht.getBoundFramebuffer(A.READ_FRAMEBUFFER);ht.bindFramebuffer(A.READ_FRAMEBUFFER,Rt);try{let ae=v.textures[ft],be=ae.format,re=ae.type;v.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ft);let Fe=Nn(ae);if(Fe.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-$&&K>=0&&K<=v.height-j&&A.readPixels(N,K,$,j,Ct.convert(be),Ct.convert(re),vt)}finally{ht.bindFramebuffer(A.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(v,N,K,$,j,vt,Ft,ft=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Yt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ft!==void 0&&(Rt=Rt[Ft]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(N>=0&&N<=v.width-$&&K>=0&&K<=v.height-j){let te=ht.getBoundFramebuffer(A.READ_FRAMEBUFFER);ht.bindFramebuffer(A.READ_FRAMEBUFFER,Rt);let ae=v.textures[ft],be=ae.format,re=ae.type;v.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ft);let Fe=Nn(ae);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,mn),A.bufferData(A.PIXEL_PACK_BUFFER,vt.byteLength,A.STREAM_READ),A.readPixels(N,K,$,j,Ct.convert(be),Ct.convert(re),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(A.READ_FRAMEBUFFER,te);let ln=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await af(A,ln,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,mn),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,vt),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(mn),A.deleteSync(ln),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,K=0){let $=Math.pow(2,-K),j=Math.floor(v.image.width*$),vt=Math.floor(v.image.height*$),Ft=N!==null?N.x:0,ft=N!==null?N.y:0;Pt.setTexture2D(v,0),ht.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,K,0,0,Ft,ft,j,vt),ht.unbindTexture()},this.copyTextureToTexture=function(v,N,K=null,$=null,j=0,vt=0){let Ft,ft,Rt,te,ae,be,re,Fe,mn,ln=v.isCompressedTexture?v.mipmaps[vt]:v.image;if(K!==null)Ft=K.max.x-K.min.x,ft=K.max.y-K.min.y,Rt=K.isBox3?K.max.z-K.min.z:1,te=K.min.x,ae=K.min.y,be=K.isBox3?K.min.z:0;else{let pe=Math.pow(2,-j);Ft=Math.floor(v.width*pe),ft=Math.floor(v.height*pe),v.isDataArrayTexture?Rt=ln.depth:v.isData3DTexture?Rt=Math.floor(ln.depth*pe):Rt=1,te=0,ae=0,be=0}$!==null?(re=$.x,Fe=$.y,mn=$.z):(re=0,Fe=0,mn=0);let cn=Ct.convert(N.format),Ye=Ct.convert(N.type),se;N.isData3DTexture?(Pt.setTexture3D(N,0),se=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Pt.setTexture2DArray(N,0),se=A.TEXTURE_2D_ARRAY):(Pt.setTexture2D(N,0),se=A.TEXTURE_2D),ht.activeTexture(A.TEXTURE0),ht.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);let zn=ht.getParameter(A.UNPACK_ROW_LENGTH),Je=ht.getParameter(A.UNPACK_IMAGE_HEIGHT),rs=ht.getParameter(A.UNPACK_SKIP_PIXELS),fn=ht.getParameter(A.UNPACK_SKIP_ROWS),sn=ht.getParameter(A.UNPACK_SKIP_IMAGES);ht.pixelStorei(A.UNPACK_ROW_LENGTH,ln.width),ht.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ln.height),ht.pixelStorei(A.UNPACK_SKIP_PIXELS,te),ht.pixelStorei(A.UNPACK_SKIP_ROWS,ae),ht.pixelStorei(A.UNPACK_SKIP_IMAGES,be);let Yn=v.isDataArrayTexture||v.isData3DTexture,Hi=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let pe=Yt.get(v),vn=Yt.get(N),yn=Yt.get(pe.__renderTarget),je=Yt.get(vn.__renderTarget);ht.bindFramebuffer(A.READ_FRAMEBUFFER,yn.__webglFramebuffer),ht.bindFramebuffer(A.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Tn=0;Tn<Rt;Tn++)Yn&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Yt.get(v).__webglTexture,j,be+Tn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Yt.get(N).__webglTexture,vt,mn+Tn)),A.blitFramebuffer(te,ae,te+Ft,ae+ft,re,Fe,re+Ft,Fe+ft,A.DEPTH_BUFFER_BIT,A.NEAREST);ht.bindFramebuffer(A.READ_FRAMEBUFFER,null),ht.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(j!==0||v.isRenderTargetTexture||Yt.has(v)){let pe=Yt.get(v),vn=Yt.get(N);ht.bindFramebuffer(A.READ_FRAMEBUFFER,Z),ht.bindFramebuffer(A.DRAW_FRAMEBUFFER,B);for(let yn=0;yn<Rt;yn++)Yn?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,pe.__webglTexture,j,be+yn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,pe.__webglTexture,j),Hi?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,vn.__webglTexture,vt,mn+yn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,vn.__webglTexture,vt),j!==0?A.blitFramebuffer(te,ae,te+Ft,ae+ft,re,Fe,re+Ft,Fe+ft,A.COLOR_BUFFER_BIT,A.NEAREST):Hi?A.copyTexSubImage3D(se,vt,re,Fe,mn+yn,te,ae,Ft,ft):A.copyTexSubImage2D(se,vt,re,Fe,te,ae,Ft,ft);ht.bindFramebuffer(A.READ_FRAMEBUFFER,null),ht.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Hi?v.isDataTexture||v.isData3DTexture?A.texSubImage3D(se,vt,re,Fe,mn,Ft,ft,Rt,cn,Ye,ln.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(se,vt,re,Fe,mn,ln.width,ln.height,Rt,cn,ln.data):A.texSubImage3D(se,vt,re,Fe,mn,Ft,ft,Rt,cn,Ye,ln):v.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,vt,re,Fe,Ft,ft,cn,Ye,ln.data):v.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,vt,re,Fe,ln.width,ln.height,cn,ln.data):A.texSubImage2D(A.TEXTURE_2D,vt,re,Fe,Ft,ft,cn,Ye,ln);ht.pixelStorei(A.UNPACK_ROW_LENGTH,zn),ht.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Je),ht.pixelStorei(A.UNPACK_SKIP_PIXELS,rs),ht.pixelStorei(A.UNPACK_SKIP_ROWS,fn),ht.pixelStorei(A.UNPACK_SKIP_IMAGES,sn),vt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&A.generateMipmap(se),ht.unbindTexture()},this.initRenderTarget=function(v){Yt.get(v).__webglFramebuffer===void 0&&Pt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Pt.setTextureCube(v,0):v.isData3DTexture?Pt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Pt.setTexture2DArray(v,0):Pt.setTexture2D(v,0),ht.unbindTexture()},this.resetState=function(){X=0,J=0,rt=null,ht.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var Jf=16172636,Ic=1.8,Ms=1024,Su=.027,bu=Math.PI*2,Pv="MTWTFSS",$f={gold:[1,.7,.2],silver:[.9,.93,.97],bronze:[.88,.43,.21],steel:[.46,.48,.52]},{silver:lr,gold:Iv}=$f,cr=(i,t)=>new ue().setRGB(...i.map(e=>e*t)),Kf=`#ifdef RE_IndirectSpecular
irradiance=vec3(0.); radiance=vec3(0.);
#endif
#include <lights_fragment_maps>`,Lc=i=>(i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_maps>",Kf)},i.customProgramCacheKey=()=>"metal",i),Lv=(i,t)=>(i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float cool,there;`).replace("#include <lights_fragment_maps>",Kf).replace("#include <aomap_fragment>",`#ifdef USE_AOMAP
reflectedLight.indirectSpecular*=texture2D(aoMap,vAoMapUv).r;
#endif`).replace("#include <tonemapping_fragment>",`vec3 lit=gl_FragColor.rgb; lit=mix(lit,dot(lit,vec3(.35,.5,.15))*vec3(.95,1.,1.085),cool); gl_FragColor.rgb=lit;
      #include <tonemapping_fragment>
      gl_FragColor.rgb=mix(gl_FragColor.rgb,clamp(lit*(2.51*lit+.03)/(lit*(2.43*lit+.59)+.14),0.,1.),there);`)},i.customProgramCacheKey=()=>"minted",i);function Qf(i,t){let e=new fs,n=new Oe(new wi(20,64,48),new an({side:Un,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; float box(vec2 p,vec2 c,vec2 s,float b){ vec2 q=abs(p-c)-s; return (1.-smoothstep(-b,b,q.x))*(1.-smoothstep(-b,b,q.y)); }
      void main(){ vec3 e=normalize(d), c; vec2 p=e.xy/(1.+max(e.z,-.75)); const float b=.05;
        ${t?"c=vec3(.016,.017,.020)+vec3(.075)*smoothstep(-.1,.8,p.y); c+=vec3(1.75,1.78,1.85)*box(p,vec2(-.27,.13),vec2(.075,.42),b); c+=vec3(.30)*exp(-abs(p.x+.27)*5.); c+=vec3(1.)*box(p,vec2(.10,.50),vec2(.34,.07),b+.02); c+=vec3(.55,.50,.45)*box(p,vec2(.50,-.05),vec2(.035,.36),b);":"c=mix(vec3(.26),vec3(1.05),smoothstep(-.32,.40,p.y-.55*p.x)); c*=1.-.85*box(p,vec2(-.24,-.10),vec2(.05,.42),b+.05); c*=1.-.80*box(p,vec2(.40,-.02),vec2(.10,.46),b+.05); c+=vec3(1.5)*box(p,vec2(-.02,.34),vec2(.20,.13),b);"} gl_FragColor=vec4(c,1.); }`}));e.add(n);let s=new zs(i),r=s.fromScene(e).texture;return s.dispose(),n.geometry.dispose(),n.material.dispose(),r}async function jf(i,{now:t,won:e,metal:n},s){let r=it=>.082+.0425*(1-it*it),a=(it,Mt)=>[Math.sin(Mt)*it,Math.cos(Mt)*it],o=([it,Mt,st,bt],$t,tt)=>{let xt=Mt*.44*$t;return[[st+tt,-xt*.62],[bt-tt,-xt],[bt-tt,xt],[st+tt,xt*.62]].map(([mt,St])=>a(mt,it+St))};function l(it){let Mt=document.createElement("canvas");Mt.width=Mt.height=Ms;let st=Mt.getContext("2d"),bt=Ms/Ic;if(st.fillStyle="#000",st.fillRect(0,0,Ms,Ms),!it)return Mt;st.translate(Ms/2,Ms/2),st.globalCompositeOperation="lighter",st.fillStyle="#f00",st.font=`700 ${.088*bt}px Minted,Jakarta,system-ui,sans-serif`,st.textAlign="center",st.textBaseline="middle",[...Pv].forEach(($t,tt)=>{st.save(),st.rotate(bu/7*(tt+.5)),st.fillText($t,0,-.815*bt),st.restore()}),st.fillStyle=st.strokeStyle="#0f0";for(let $t of it)if($t[1]){st.beginPath();for(let[tt,xt]of o($t,1,0))st.lineTo(tt*bt,-xt*bt);st.fill()}st.lineWidth=.014*bt,st.beginPath(),st.arc(0,0,.265*bt,0,7),st.stroke(),st.lineWidth=.0575*bt,st.lineCap=st.lineJoin="round";for(let $t of[-.0525,.04])st.beginPath(),st.moveTo(-.125*bt,($t+.0775)*bt),st.lineTo(0,($t-.035)*bt),st.lineTo(.125*bt,($t+.0775)*bt),st.stroke();return Mt}let c=new nr(-1,1,1,-1,0,1),h=new Oe(new _n(2,2),null),d=new fs;d.add(h);let u=it=>new an({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{h:{value:null},px:{value:1/Ms}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D h; uniform float px;
      float hash(float n){ return fract(sin(n)*43758.5453); }
      float band(float a){ float i=floor(a), f=fract(a); return mix(hash(i),hash(i+1.),f*f*(3.-2.*f))-.5; }
      void main(){ vec2 p=(u-.5)*${Ic.toFixed(1)}, g=vec2(0.); float w=0., s=0., wide=0., bars=0., r=length(p)+1e-4, a=atan(p.y,p.x);
        for(int y=-3;y<=3;y++) for(int x=-3;x<=3;x++){ vec2 o=vec2(float(x),float(y)); float k=exp(-dot(o,o)/5.), v=texture2D(h,u+o*px*1.05).r; g+=o*v*k; s+=v*k; w+=k; vec2 far=texture2D(h,u+o*px*10.).rg; wide+=max(far.r*.6,far.g); }
        s/=w; wide/=49.; bars=texture2D(h,u).g; float up=smoothstep(.25,.7,s);
        ${it?`float flow=(band(a*52.)*.6+band(a*151.+4.)*.4)*smoothstep(.05,.30,r)*(1.-up)*.13;
        vec2 n=-g/w*7.5+vec2(-p.y,p.x)/r*flow; gl_FragColor=vec4(normalize(vec3(n,1.))*.5+.5,1.);`:"float worn=band(a*9.+r*7.)*band(p.x*13.+p.y*5.), gutter=1.-.5*smoothstep(.80,.895,r); float ao=clamp(1.-(wide-s*.6)*1.3*(1.-bars),.25,1.)*gutter; gl_FragColor=vec4(ao*(ao*.5+.5),mix(.27,.13,up)+worn*.07,1.,1.);"} }`}),f=[u(!0),u(!1)];async function x(it,Mt){await s();let st=new Ni(it);st.generateMipmaps=!1,st.minFilter=st.magFilter=Ln,st.colorSpace=di;let bt=f.map(($t,tt)=>{if(Mt&&!tt)return Mt.normalMap;let xt=new oi(Ms,Ms,{generateMipmaps:!0,minFilter:vs,magFilter:Ln,anisotropy:8,depthBuffer:!1});return $t.uniforms.h.value=st,h.material=$t,i.setRenderTarget(xt),i.render(d,c),xt.texture});return i.setRenderTarget(null),st.dispose(),{normalMap:bt[0],roughnessMap:bt[1],metalnessMap:bt[1],aoMap:bt[1]}}let M=await x(l()),m=await x(l(e)),g=await x(l(t),m);await s(),f.forEach(it=>it.dispose());let y=(it,Mt,st={})=>Lv(new Hn({color:it,metalness:1,roughness:.12,emissive:16742942,emissiveIntensity:0,...st}),Mt),w={cool:{value:.72},there:{value:0}},E={cool:{value:0},there:{value:0}},P=(it,Mt,st)=>({rim:y(cr(it,1),Mt),face:y(cr(it,.8),Mt,{roughness:1,...st}),mark:y(cr(it,1.25),Mt,{roughness:.12})}),S=P(lr,w,m),p=P(lr,E,M),b=y(cr(lr,.9),w,{roughness:.16}),k=[S.rim,S.face,S.mark,b],C=[p.rim,p.face,p.mark],z=[...k,...C],q=(()=>{let it=new Ga(0,.9,128,16),Mt=it.attributes.position,st=it.attributes.uv;for(let bt=0;bt<Mt.count;bt++){let $t=Mt.getX(bt),tt=Mt.getY(bt);Mt.setZ(bt,r(Math.hypot($t,tt))),st.setXY(bt,$t/Ic+.5,tt/Ic+.5)}return it.computeVertexNormals(),it})(),O=(()=>{let it=[new wt(.995,.07),...Array.from({length:19},(st,bt)=>{let $t=bt/18*Math.PI;return new wt(.945+Math.cos($t)*.05,.084+Math.sin($t)*.05)}),new wt(.895,.07)],Mt=new $i(it,160);return Mt.rotateX(Math.PI/2),Mt})(),Z=(()=>{let bt=[],$t=[],tt=[[-.084,0],[-.066,1],[.066,1],[.084,0]];for(let[mt,St]of tt)for(let Et=0;Et<=780;Et++){let Ht=Et/780*bu,nt=Math.pow(.5-.5*Math.cos(Et/6*bu),1.4),qt=.984+.013*(St?nt:.35);bt.push(Math.cos(Ht)*qt,Math.sin(Ht)*qt,mt)}for(let mt=0;mt<tt.length-1;mt++)for(let St=0;St<780;St++){let Et=mt*781+St,Ht=Et+780+1;$t.push(Et,Et+1,Ht,Ht,Et+1,Ht+1)}let xt=new Ke;return xt.setAttribute("position",new Ae(bt,3)),xt.setIndex($t),xt.computeVertexNormals(),xt})();function B(it){let Mt=[],st=[],bt=[],tt=(Ht,nt)=>{Ht.applyMatrix4(nt);let qt=Mt.length/3;Mt.push(...Ht.attributes.position.array),st.push(...Ht.attributes.normal.array),bt.push(...Array.from(Ht.index.array,Ot=>Ot+qt)),Ht.dispose()};for(let Ht of it){let[nt,qt,Ot,,H]=Ht;if(!qt){let[ht,le]=a(Ot,nt);tt(new wi(1,10,6),new ke().makeScale(.0095,.0095,Su*H).setPosition(ht,le,r(Ot)));continue}let A=[],It=[],kt=Array.from({length:7},(ht,le)=>o(Ht,1-(le?(le-.5)/6:0),.066*(le?(le-.5)/6:0)).map(([Yt,Pt])=>[Yt,Pt,r(Math.hypot(Yt,Pt))+(le?Su*H*Math.sin(le/6*Math.PI/2):-.006)]));for(let ht=0;ht<4;ht++){let le=A.length/3;for(let Yt of kt)A.push(...Yt[ht],...Yt[(ht+1)%4]);for(let Yt=0;Yt<6;Yt++){let Pt=le+Yt*2;It.push(Pt,Pt+2,Pt+1,Pt+1,Pt+2,Pt+3)}}{let ht=A.length/3;for(let le of kt[6])A.push(...le);It.push(ht,ht+2,ht+1,ht,ht+3,ht+2)}let Q=new Ke;Q.setAttribute("position",new Ae(A,3)),Q.setIndex(It),Q.computeVertexNormals(),tt(Q,new ke)}tt(new Va(.265,.0098,10,120),new ke().makeScale(1,1,1.4).setPosition(0,0,r(.265)));let xt=Math.hypot(.125,.1125),mt=Math.atan2(.1125,.125),St=.0288;for(let Ht of[.0875,-.005])for(let nt of[-1,1])tt(new Da(St,xt,8,20),new ke().compose(new F(nt*.0625,Ht-.05625,r(.08)),new kn().setFromAxisAngle(new F(0,0,1),Math.PI/2-nt*mt),new F(1,1,Su/St)));let Et=new Ke;return Et.setAttribute("position",new Ae(Mt,3)),Et.setAttribute("normal",new Ae(st,3)),Et.setIndex(bt),Et}let X=new xn,J=(it,Mt,st=X)=>{let bt=new Oe(it,Mt);return bt.castShadow=bt.receiveShadow=!0,st.add(bt),bt};J(Z,b);let rt=B(e),L=[S,p].map((it,Mt)=>{let st=new xn;return st.rotation.y=Mt*Math.PI,X.add(st),J(O,it.rim,st),J(q,it.face,st).castShadow=!1,st}),U=J(rt,S.mark,L[0]),T=J(rt,p.mark,L[1]),ct=J(B(t),S.mark,L[0]);ct.visible=!1;let Lt=(it,Mt)=>{for(let[st,bt]of[["rim",1],["face",.8],["mark",1.25]])it[st].color.copy(cr(Mt,bt))},W=it=>{Object.assign(p.face,it?m:M),T.visible=it,Lt(p,it?Iv:lr),E.cool.value=it?0:.72};W(!1);let dt=$f[n]??lr,_t=Math.min(.8,Math.max(0,(dt[2]/dt[0]-.35)*1.4)),Dt=Math.min(1,_t*1.3),pt=dt.map((it,Mt)=>it*([1.1,.88,.74][Mt]*(1-Dt)+Dt));return{pivot:X,metals:z,struck:W,all(it){ct.visible=it},heat(it){p.mark.emissiveIntensity=it*1.1,p.face.emissiveIntensity=it*.16,p.rim.emissiveIntensity=it*.1},glow(it){for(let Mt of k)Mt.envMapIntensity=it*.76;for(let Mt of C)Mt.envMapIntensity=it*1.3},visit(it,Mt){w.there.value=1,w.cool.value=_t,Object.assign(S.face,g),ct.visible=!0,U.visible=!1,Lt(S,pt),b.color.copy(cr(pt,.9));for(let st of k)st.envMap=it,st.envMapIntensity=Mt?1:1.16-.2*_t},home(){w.there.value=0,w.cool.value=.72,Object.assign(S.face,m),ct.visible=!1,U.visible=!0,Lt(S,lr),b.color.copy(cr(lr,.9))}}}var zi={from:"752801b",font:"mettle/fonts/inter-700.woff2",ground:[{from:0,col:0,light:["#e9ebee","#d9dce1"],dark:["#101113","#050506"]},{from:600,col:0,light:["#e9ebee","#e9ebee"],dark:["#101113","#101113"]},{from:601,col:600,light:["#e9ebee","#e9ebee","#dcdfe4"],dark:["#101113","#101113","#0a0b0c"]},{from:900,col:0,light:["#e9ebee","#e9ebee"],dark:["#101113","#101113"]}],shade:{light:[.1569,.1882,.2353,.3],dark:[0,0,0,.62]},wide:[320,375,430,568,600,667,768,844,899,900,1023,1024,1280,1440,1920,2560],high:[320,375,430,500,560,640,720,800,900,1080,1440],box:[[[99.2,190,121.6],[88.8,190,142.5],[78.3,190,163.4],[65,190,190],[53.6,190,212.8],[38.4,190,243.2],[28.8,190,262.4],[28.8,190,262.4],[28.8,190,262.4],[28.8,190,262.4],[28.8,190,262.4]],[[126.7,146,121.6],[116.3,146,142.5],[105.8,146,163.4],[92.5,146,190],[81.1,146,212.8],[65.9,146,243.2],[50.7,146,273.6],[35.5,146,304],[33.8,146,307.5],[33.8,146,307.5],[33.8,146,307.5]],[[154.2,146,121.6],[143.8,146,142.5],[133.3,146,163.4],[120,146,190],[108.6,146,212.8],[93.4,146,243.2],[78.2,146,273.6],[63,146,304],[59,146,312],[59,146,312],[59,146,312]],[[223.2,146,121.6],[212.8,146,142.5],[202.3,146,163.4],[189,146,190],[177.6,146,212.8],[162.4,146,243.2],[147.2,146,273.6],[132,146,304],[128,146,312],[128,146,312],[128,146,312]],[[239.2,146,121.6],[228.8,146,142.5],[218.3,146,163.4],[205,146,190],[193.6,146,212.8],[178.4,146,243.2],[163.2,146,273.6],[148,146,304],[144,146,312],[144,146,312],[144,146,312]],[[272.7,146,121.6],[262.3,146,142.5],[251.8,146,163.4],[238.5,146,190],[227.1,146,212.8],[211.9,146,243.2],[196.7,146,273.6],[181.5,146,304],[177.5,146,312],[177.5,146,312],[177.5,146,312]],[[323.2,146,121.6],[312.8,146,142.5],[302.3,146,163.4],[289,146,190],[277.6,146,212.8],[262.4,146,243.2],[247.2,146,273.6],[232,146,304],[228,146,312],[228,146,312],[228,146,312]],[[361.2,146,121.6],[350.8,146,142.5],[340.3,146,163.4],[327,146,190],[315.6,146,212.8],[300.4,146,243.2],[285.2,146,273.6],[270,146,304],[266,146,312],[266,146,312],[266,146,312]],[[388.7,146,121.6],[378.3,146,142.5],[367.8,146,163.4],[354.5,146,190],[343.1,146,212.8],[327.9,146,243.2],[312.7,146,273.6],[297.5,146,304],[293.5,146,312],[293.5,146,312],[293.5,146,312]],[[173.5,172,148],[146,172,203],[118.5,172,258],[83.5,172,328],[53.5,172,388],[36,172,423],[36,194,423],[36,234,423],[36,284,423],[36,374,423],[36,390.2,423]],[[228,172,148],[200.5,172,203],[173,172,258],[138,172,328],[108,172,388],[68,172,468],[40.9,172,522.3],[40.9,199.5,522.3],[40.9,249.5,522.3],[40.9,295,522.3],[40.9,295,522.3]],[[228.3,172,148],[200.8,172,203],[173.3,172,258],[138.3,172,328],[108.3,172,388],[68.3,172,468],[41,172,522.8],[41,199.3,522.8],[41,249.3,522.8],[41,294.5,522.8],[41,294.5,522.8]],[[303.9,172,148],[276.4,172,203],[248.9,172,258],[213.9,172,328],[183.9,172,388],[143.9,172,468],[103.9,172,548],[63.9,172,628],[51.2,177.6,653.4],[51.2,183.9,653.4],[51.2,183.9,653.4]],[[351.1,172,148],[323.6,172,203],[296.1,172,258],[261.1,172,328],[231.1,172,388],[191.1,172,468],[151.1,172,548],[111.1,172,628],[61.1,160,728],[57.6,160,735.1],[57.6,160,735.1]],[[580.4,172,148],[552.9,172,203],[525.4,172,258],[490.4,172,328],[460.4,172,388],[420.4,172,468],[380.4,172,548],[340.4,172,628],[290.4,160,728],[280,160,748.7],[280,160,748.7]],[[900.4,172,148],[872.9,172,203],[845.4,172,258],[810.4,172,328],[780.4,172,388],[740.4,172,468],[700.4,172,548],[660.4,172,628],[610.4,160,728],[600,160,748.7],[600,160,748.7]]],won:[[.0943,.0886,.33,.3894,.55],[.1829,.0886,.33,.7373,1],[.2716,.0886,.33,.5158,1],[.3602,.0886,.33,.5158,1],[.4488,.0886,.33,.5158,1],[.5374,0,.345,.345,.35],[.626,.0886,.33,.5348,1],[.7147,0,.345,.345,.35],[.8033,.0886,.33,.5158,1],[.9919,.0886,.33,.5348,1],[1.0805,.0886,.33,.7412,1],[1.1692,.0886,.33,.5348,1],[1.3464,.0886,.33,.5348,1],[1.435,0,.345,.345,.35],[1.5236,0,.345,.345,.35],[1.6123,0,.345,.345,.35],[1.7009,.0886,.33,.5348,1],[1.8895,.0886,.33,.5494,1],[1.9781,.0886,.33,.745,1],[2.0668,.0886,.33,.5494,1],[2.1554,0,.345,.345,.35],[2.244,.0886,.33,.5494,1],[2.3326,0,.345,.345,.35],[2.4212,0,.345,.345,.35],[2.5099,0,.345,.345,.35],[2.5985,.0886,.33,.5494,1],[2.7871,.0886,.33,.5617,1],[2.8757,.0886,.33,.745,1],[2.9643,.0886,.33,.5617,1],[3.1416,0,.345,.345,.35],[3.2302,0,.345,.345,.35],[3.3188,0,.345,.345,.35],[3.4075,.0886,.33,.5158,1],[3.4961,0,.345,.345,.35],[3.6847,.0886,.33,.4375,.55],[3.7733,.0886,.33,.745,1],[3.8619,0,.345,.345,.35],[3.9506,.0886,.33,.5348,1],[4.0392,.0886,.33,.5617,1],[4.1278,.0886,.33,.5158,1],[4.2164,0,.345,.345,.35],[4.3051,.0886,.33,.5348,1],[4.3937,.0886,.33,.5617,1],[4.5823,.0886,.33,.3894,.55],[4.6709,.0886,.33,.745,1],[4.7595,.0886,.33,.5725,1],[4.9368,0,.345,.345,.35],[5.0254,.0886,.33,.5348,1],[5.114,0,.345,.345,.35],[5.2027,.0886,.33,.5494,1],[5.2913,.0886,.33,.5725,1],[5.4799,.0886,.33,.405,.55],[5.5685,.0886,.33,.745,1],[5.6571,.0886,.33,.5823,1],[5.8344,0,.345,.345,.35],[5.923,.0886,.33,.5494,1],[6.0116,.0886,.33,.5158,1],[6.1003,.0886,.33,.5617,1],[6.1889,0,.345,.345,.35]],weeks:[{metal:"silver",now:[[.0943,.0886,.33,.5158,1],[.1829,.0886,.33,.745,1],[.2716,0,.345,.345,.35],[.3602,.0886,.33,.5913,1],[.4488,.0886,.33,.5158,1],[.5374,.0886,.33,.5158,1],[.626,0,.345,.345,.35],[.7147,.0886,.33,.5158,1],[.8033,.0886,.33,.5494,1],[.9919,.0886,.33,.5348,1],[1.0805,.0886,.33,.745,1],[1.1692,0,.345,.345,.35],[1.3464,.0886,.33,.5348,1],[1.435,.0886,.33,.5348,1],[1.5236,.0886,.33,.5823,1],[1.6123,.0886,.33,.5348,1],[1.7009,.0886,.33,.5617,1],[1.8895,.0886,.33,.5494,1],[1.9781,.0886,.33,.745,1],[2.0668,0,.345,.345,.35],[2.1554,.0886,.33,.5996,1],[2.244,.0886,.33,.5494,1],[2.3326,.0886,.33,.5494,1],[2.4212,0,.345,.345,.35],[2.5099,.0886,.33,.5494,1],[2.5985,.0886,.33,.5725,1],[2.7871,.0886,.33,.3894,.55],[2.8757,.0886,.33,.745,1],[2.9643,0,.345,.345,.35],[3.1416,0,.345,.345,.35],[3.2302,0,.345,.345,.35],[3.3188,0,.345,.345,.35],[3.4075,.0886,.33,.5617,1],[3.4961,0,.345,.345,.35],[3.6847,.0886,.33,.5617,1],[3.7733,.0886,.33,.745,1],[3.8619,0,.345,.345,.35],[3.9506,.0886,.33,.6075,1],[4.0392,.0886,.33,.5617,1],[4.1278,.0886,.33,.5617,1],[4.2164,0,.345,.345,.35],[4.3051,.0886,.33,.5725,1],[4.3937,.0886,.33,.5823,1],[4.5823,.0886,.33,.5725,1],[4.6709,.0886,.33,.745,1],[4.7595,0,.345,.345,.35],[4.9368,.0886,.33,.5725,1],[5.0254,.0886,.33,.5725,1],[5.114,.0886,.33,.5158,1],[5.2027,.0886,.33,.5823,1],[5.2913,.0886,.33,.5913,1],[5.4799,.0886,.33,.4219,.55],[5.5685,.0886,.33,.745,1],[5.6571,0,.345,.345,.35],[5.8344,.0886,.33,.5823,1],[5.923,0,.345,.345,.35],[6.0116,0,.345,.345,.35],[6.1003,.0886,.33,.5913,1],[6.1889,0,.345,.345,.35]]},{metal:"silver",now:[[.0943,.0886,.33,.5158,1],[.1829,.0886,.33,.745,1],[.2716,0,.345,.345,.35],[.3602,.0886,.33,.5913,1],[.4488,.0886,.33,.5158,1],[.5374,.0886,.33,.5158,1],[.626,0,.345,.345,.35],[.7147,.0886,.33,.5158,1],[.8033,.0886,.33,.5494,1],[.9919,.0886,.33,.5348,1],[1.0805,.0886,.33,.745,1],[1.1692,0,.345,.345,.35],[1.3464,.0886,.33,.5348,1],[1.435,.0886,.33,.5348,1],[1.5236,.0886,.33,.5823,1],[1.6123,.0886,.33,.5348,1],[1.7009,.0886,.33,.5617,1],[1.8895,.0886,.33,.5494,1],[1.9781,.0886,.33,.745,1],[2.0668,0,.345,.345,.35],[2.1554,.0886,.33,.5996,1],[2.244,.0886,.33,.5494,1],[2.3326,.0886,.33,.5494,1],[2.4212,0,.345,.345,.35],[2.5099,.0886,.33,.5494,1],[2.5985,.0886,.33,.5725,1],[2.7871,.0886,.33,.3894,.55],[2.8757,.0886,.33,.745,1],[2.9643,0,.345,.345,.35],[3.1416,0,.345,.345,.35],[3.2302,0,.345,.345,.35],[3.3188,0,.345,.345,.35],[3.4075,.0886,.33,.5617,1],[3.4961,0,.345,.345,.35],[3.6847,.0886,.33,.5617,1],[3.7733,.0886,.33,.745,1],[3.8619,0,.345,.345,.35],[3.9506,.0886,.33,.6075,1],[4.0392,.0886,.33,.5617,1],[4.1278,.0886,.33,.5617,1],[4.2164,0,.345,.345,.35],[4.3051,.0886,.33,.5725,1],[4.3937,.0886,.33,.5823,1],[4.5823,.0886,.33,.5725,1],[4.6709,.0886,.33,.745,1],[4.7595,0,.345,.345,.35],[4.9368,.0886,.33,.5725,1],[5.0254,.0886,.33,.5725,1],[5.114,.0886,.33,.5158,1],[5.2027,.0886,.33,.5823,1],[5.2913,.0886,.33,.5913,1],[5.4799,.0886,.33,.4219,.55],[5.5685,.0886,.33,.745,1],[5.6571,0,.345,.345,.35],[5.8344,.0886,.33,.5823,1],[5.923,0,.345,.345,.35],[6.0116,0,.345,.345,.35],[6.1003,.0886,.33,.5913,1],[6.1889,0,.345,.345,.35]]},{metal:"steel",now:[[.0943,.0886,.33,.5158,1],[.1829,.0886,.33,.745,1],[.2716,0,.345,.345,.35],[.3602,.0886,.33,.5913,1],[.4488,.0886,.33,.5158,1],[.5374,.0886,.33,.5158,1],[.626,0,.345,.345,.35],[.7147,.0886,.33,.5158,1],[.8033,.0886,.33,.5494,1],[.9919,.0886,.33,.5348,1],[1.0805,.0886,.33,.745,1],[1.1692,0,.345,.345,.35],[1.3464,.0886,.33,.5348,1],[1.435,.0886,.33,.5348,1],[1.5236,.0886,.33,.5823,1],[1.6123,.0886,.33,.5348,1],[1.7009,.0886,.33,.5617,1],[1.8895,.0886,.33,.4219,.55],[1.9781,.0886,.33,.745,1],[2.0668,0,.345,.345,.35],[2.1554,.0886,.33,.5996,1],[2.244,.0886,.33,.5494,1],[2.3326,0,.345,.345,.35],[2.4212,0,.345,.345,.35],[2.5099,.0886,.33,.5494,1],[2.5985,0,.345,.345,.35]]},{metal:"steel",now:[[.0943,.0886,.33,.5158,1],[.1829,.0886,.33,.745,1],[.2716,0,.345,.345,.35],[.3602,.0886,.33,.5913,1],[.4488,.0886,.33,.5158,1],[.5374,.0886,.33,.5158,1],[.626,0,.345,.345,.35],[.7147,.0886,.33,.5158,1],[.8033,.0886,.33,.5494,1],[.9919,.0886,.33,.3894,.55],[1.0805,.0886,.33,.745,1],[1.1692,0,.345,.345,.35],[1.3464,0,.345,.345,.35],[1.435,0,.345,.345,.35],[1.5236,0,.345,.345,.35],[1.6123,.0886,.33,.5348,1],[1.7009,0,.345,.345,.35],[1.8895,.0886,.33,.5348,1],[1.9781,.0886,.33,.745,1],[2.0668,0,.345,.345,.35],[2.1554,.0886,.33,.5996,1],[2.244,.0886,.33,.5348,1],[2.3326,.0886,.33,.5348,1],[2.4212,0,.345,.345,.35],[2.5099,.0886,.33,.5494,1],[2.5985,.0886,.33,.5617,1],[2.7871,.0886,.33,.4219,.55],[2.8757,.0886,.33,.745,1],[2.9643,0,.345,.345,.35],[3.1416,.0886,.33,.5494,1],[3.2302,0,.345,.345,.35],[3.3188,0,.345,.345,.35],[3.4075,.0886,.33,.5617,1],[3.4961,0,.345,.345,.35]]},{metal:"bronze",now:[[.0943,.0886,.33,.5158,1],[.1829,.0886,.33,.745,1],[.2716,0,.345,.345,.35],[.3602,.0886,.33,.5913,1],[.4488,.0886,.33,.5158,1],[.5374,.0886,.33,.5158,1],[.626,0,.345,.345,.35],[.7147,.0886,.33,.5158,1],[.8033,.0886,.33,.5494,1],[.9919,.0886,.33,.5348,1],[1.0805,.0886,.33,.745,1],[1.1692,0,.345,.345,.35],[1.3464,.0886,.33,.5348,1],[1.435,.0886,.33,.5348,1],[1.5236,.0886,.33,.5823,1],[1.6123,.0886,.33,.5348,1],[1.7009,.0886,.33,.5617,1],[1.8895,.0886,.33,.5494,1],[1.9781,.0886,.33,.745,1],[2.0668,0,.345,.345,.35],[2.1554,.0886,.33,.5996,1],[2.244,.0886,.33,.5494,1],[2.3326,.0886,.33,.5494,1],[2.4212,0,.345,.345,.35],[2.5099,.0886,.33,.5494,1],[2.5985,.0886,.33,.5725,1],[2.7871,.0886,.33,.5617,1],[2.8757,.0886,.33,.745,1],[2.9643,0,.345,.345,.35],[3.1416,.0886,.33,.5617,1],[3.2302,.0886,.33,.5617,1],[3.3188,.0886,.33,.5158,1],[3.4075,.0886,.33,.5617,1],[3.4961,.0886,.33,.5823,1],[3.6847,.0886,.33,.4219,.55],[3.7733,.0886,.33,.745,1],[3.8619,0,.345,.345,.35],[3.9506,.0886,.33,.6075,1],[4.0392,.0886,.33,.5725,1],[4.1278,0,.345,.345,.35],[4.2164,0,.345,.345,.35],[4.3051,.0886,.33,.5725,1],[4.3937,0,.345,.345,.35]]},{metal:"silver",now:[[.0943,.0886,.33,.5348,1],[.1829,.0886,.33,.5158,1],[.2716,0,.345,.345,.35],[.3602,.0886,.33,.5617,1],[.4488,.0886,.33,.5158,1],[.5374,.0886,.33,.5996,1],[.626,0,.345,.345,.35],[.7147,.0886,.33,.5158,1],[.8033,.0886,.33,.5158,1],[.9919,.0886,.33,.5494,1],[1.0805,.0886,.33,.5348,1],[1.1692,0,.345,.345,.35],[1.3464,.0886,.33,.5348,1],[1.435,.0886,.33,.6075,1],[1.5236,.0886,.33,.5158,1],[1.6123,.0886,.33,.5348,1],[1.7009,.0886,.33,.5348,1],[1.8895,.0886,.33,.5617,1],[1.9781,.0886,.33,.5494,1],[2.0668,0,.345,.345,.35],[2.1554,.0886,.33,.5725,1],[2.244,.0886,.33,.5494,1],[2.3326,.0886,.33,.6149,1],[2.4212,0,.345,.345,.35],[2.5099,.0886,.33,.5494,1],[2.5985,.0886,.33,.5494,1],[2.7871,.0886,.33,.5725,1],[2.8757,.0886,.33,.5617,1],[2.9643,0,.345,.345,.35],[3.1416,.0886,.33,.5617,1],[3.2302,.0886,.33,.622,1],[3.3188,.0886,.33,.5348,1],[3.4075,.0886,.33,.5617,1],[3.4961,.0886,.33,.5617,1],[3.6847,.0886,.33,.5823,1],[3.7733,.0886,.33,.5725,1],[3.8619,0,.345,.345,.35],[3.9506,.0886,.33,.5823,1],[4.0392,.0886,.33,.5725,1],[4.1278,.0886,.33,.6288,1],[4.2164,0,.345,.345,.35],[4.3051,.0886,.33,.5725,1],[4.3937,.0886,.33,.5725,1],[4.5823,.0886,.33,.4219,.55],[4.6709,.0886,.33,.5823,1],[4.7595,0,.345,.345,.35],[4.9368,.0886,.33,.5823,1],[5.0254,0,.345,.345,.35],[5.114,0,.345,.345,.35],[5.2027,.0886,.33,.5823,1],[5.2913,0,.345,.345,.35]]},{metal:"silver",now:[[.0943,.0886,.33,.5158,1],[.1829,.0886,.33,.745,1],[.2716,0,.345,.345,.35],[.3602,.0886,.33,.5913,1],[.4488,.0886,.33,.5158,1],[.5374,.0886,.33,.5158,1],[.626,0,.345,.345,.35],[.7147,.0886,.33,.5158,1],[.8033,.0886,.33,.5494,1],[.9919,.0886,.33,.5348,1],[1.0805,.0886,.33,.745,1],[1.1692,0,.345,.345,.35],[1.3464,.0886,.33,.5348,1],[1.435,.0886,.33,.5348,1],[1.5236,.0886,.33,.5823,1],[1.6123,.0886,.33,.5348,1],[1.7009,.0886,.33,.5617,1],[1.8895,.0886,.33,.5494,1],[1.9781,.0886,.33,.745,1],[2.0668,0,.345,.345,.35],[2.1554,.0886,.33,.5996,1],[2.244,.0886,.33,.5494,1],[2.3326,.0886,.33,.5494,1],[2.4212,0,.345,.345,.35],[2.5099,.0886,.33,.5494,1],[2.5985,.0886,.33,.5725,1],[2.7871,.0886,.33,.3894,.55],[2.8757,.0886,.33,.745,1],[2.9643,0,.345,.345,.35],[3.1416,0,.345,.345,.35],[3.2302,0,.345,.345,.35],[3.3188,0,.345,.345,.35],[3.4075,.0886,.33,.5617,1],[3.4961,0,.345,.345,.35],[3.6847,.0886,.33,.5617,1],[3.7733,.0886,.33,.745,1],[3.8619,0,.345,.345,.35],[3.9506,.0886,.33,.6075,1],[4.0392,.0886,.33,.5617,1],[4.1278,.0886,.33,.5617,1],[4.2164,0,.345,.345,.35],[4.3051,.0886,.33,.5725,1],[4.3937,.0886,.33,.5823,1],[4.5823,.0886,.33,.5725,1],[4.6709,.0886,.33,.745,1],[4.7595,0,.345,.345,.35],[4.9368,.0886,.33,.5725,1],[5.0254,.0886,.33,.5725,1],[5.114,.0886,.33,.5158,1],[5.2027,.0886,.33,.5823,1],[5.2913,.0886,.33,.5913,1],[5.4799,.0886,.33,.4219,.55],[5.5685,.0886,.33,.745,1],[5.6571,0,.345,.345,.35],[5.8344,.0886,.33,.5823,1],[5.923,0,.345,.345,.35],[6.0116,0,.345,.345,.35],[6.1003,.0886,.33,.5913,1],[6.1889,0,.345,.345,.35]]}]};var wu={from:"11caa0b",box:[[320,0,44,320,364,248],[767,0,44,767,364,248],[768,0,44,768,480,192],[2560,0,44,2560,480,192]],tint:{sky1:[79,.09,235,24,.07,272],sky2:[95.5,.035,95,46,.085,238],sun:[92,.12,92,92,.12,92],moon:[95,.045,95,95,.045,95],cloud:[99.3,.006,240,80,.04,250],hill1:[87,.055,178,39,.062,228],hill2:[81,.085,157,33.5,.055,214],hill3:[67,.1,155,27,.045,218],meadow1:[84,.13,130,40,.07,188],meadow2:[70,.14,141,27,.05,205],tuft:[63,.135,145,47,.075,180],shade:[64,.13,144,26,.045,205],path:[91.5,.055,88,50,.035,95],wall:[97,.02,85,50,.03,250],roof:[63,.15,32,37,.06,300],window:[62,.05,240,88,.14,85],firefly:[94,.15,100,94,.15,100],coral:[72,.15,28,66,.13,25],yellow:[89,.12,90,80,.105,88],pale:[96.5,.03,92,88,.025,250],violet:[72,.105,300,64,.11,295],pink:[83,.095,8,74,.095,355],red:[72,.15,28,66,.13,25],lilac:[96.5,.03,92,88,.025,250],blue:[72,.105,300,64,.11,295],line:[40,.06,52,27,.04,45],white:[99.5,.003,85,93,.02,240],cream:[93,.035,85,80,.03,230],sand:[87,.045,80,56,.05,80],wood:[52,.09,55,42,.055,45],gold:[86,.14,90,86,.14,90],leaf:[72,.15,145,68,.115,160],moss:[55,.12,150,43,.075,175],berry:[64,.19,25,64,.19,25],stone:[84,.012,250,60,.03,245]}};var ks=1/50,yi=-4.4,Eu=[-7.6,-36.4],Mi=-38,Ti=16,Bn=vi.lerp,uo=vi.clamp,ki=(i,t,e)=>uo((i-t)/(e-t),0,1),ea=i=>.5-.5*Math.cos(Math.PI*i),Au=Math.PI*2,Hs=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Nc=wu.tint;function Ru(i,t,e){i/=100;let n=t*Math.cos(e*Math.PI/180),s=t*Math.sin(e*Math.PI/180),r=(i+.3963377774*n+.2158037573*s)**3,a=(i-.1055613458*n-.0638541728*s)**3,o=(i-.0894841775*n-1.291485548*s)**3;return[4.0767416621*r-3.3077115913*a+.2309699292*o,-1.2684380046*r+2.6097574011*a-.3413193965*o,-.0041960863*r-.7034186147*a+1.707614701*o].map(l=>uo(l<=.0031308?12.92*l:1.055*l**(1/2.4)-.055,0,1))}var ia=(i,t)=>{let e=Nc[i];return t?Ru(e[3],e[4],e[5]):Ru(e[0],e[1],e[2])},Uc=[["yellow",1,.84],["coral",0,.77],["pale",2,.7],["yellow",1,.62]],Uv=(i,t,e)=>{let n=c=>{let[h,d,u]=e?c.slice(3):c,f=u*Math.PI/180;return[h,d*Math.cos(f),d*Math.sin(f)]},s=n(Nc[i]),r=n(Nc.meadow1),[a,o,l]=s.map((c,h)=>Bn(r[h],c,t));return Ru(a,Math.hypot(o,l),Math.atan2(l,o)*180/Math.PI)},tp=(i,t)=>new F(...ia(i,t)),En=(i,t,e,n,s)=>{let r=new Path2D(t);e&&(i.fillStyle=e,i.fill(r)),n&&(i.strokeStyle=n,i.lineWidth=s,i.stroke(r))},fo=(i,t,e,n,s,r)=>{i.save(),i.translate(t,e),i.rotate(n*Math.PI/180),i.scale(s,s),r(),i.restore()},bn=(i,t,e,n,s,r,a)=>{i.beginPath(),i.arc(t,e,n,0,7),s&&(i.fillStyle=s,i.fill()),r&&(i.strokeStyle=r,i.lineWidth=a,i.stroke())},na=(i,t,e,n,s,r,a,o,l=0)=>{i.beginPath(),i.ellipse(t,e,n,s,l,0,7),i.fillStyle=r,i.fill(),a&&(i.strokeStyle=a,i.lineWidth=o,i.stroke())},ep=(i,t,e,n)=>{let s=`M0 0c-.6-${e*.4} .6-${e*.7} 0-${e}`;En(i,s,null,t.ink,n+2.6),En(i,s,null,t.moss,n)},Tu=(i,t,e,n,s,r,a=t.leaf)=>fo(i,e,n,s,r,()=>{En(i,"M0 0C-3-1-6-2-5.5-5.5-8.5-6.5-8.5-10-5.5-11-8.5-13-6.5-17-3.2-16.2-3.4-19.5-1.2-22 0-22.5 1.2-22 3.4-19.5 3.2-16.2 6.5-17 8.5-13 5.5-11 8.5-10 8.5-6.5 5.5-5.5 6-2 3-1 0 0Z",a,t.ink,1.8/r),i.globalAlpha=.45,En(i,"M0 0V-18",null,t.ink,1.8/r),i.globalAlpha=1}),Fv=(i,t,e,n,s)=>fo(i,e,n,0,s,()=>{let r=1.6/s;En(i,"M-4.2-1h8.4c.4 1.2.6 2.3.6 3.3 0 3-2.2 5.4-4.4 6.4-.3.2-.7.2-1 0C-2.8 7.7-4.8 5.3-4.8 2.3c0-1 .2-2.1.6-3.3z",t.gold,t.ink,r),En(i,"M0-7c3.9 0 7 1.6 7 3.4 0 1.3-.7 2.3-1.7 2.8H-5.3C-6.3-1.3-7-2.3-7-3.6-7-5.4-3.9-7 0-7z",t.wood,t.ink,r),En(i,"M0-7v-2.6",null,t.ink,r)}),Ov=[["bloom","coral"],["tulip","yellow"],["daisy","pale"],["spike","violet"],["bloom","pink"],["tulip","red"],["daisy","lilac"],["spike","blue"]];function Bv(i,t,e,n){if(e==="tulip")return En(i,"M-6.5 1C-7.5-5-6-8-5-10l3.2 3.6L0-11l1.8 4.6L5-10c1 2 2.5 5 1.5 11C5 5-5 5-6.5 1z",n,t.ink,1.5);if(e==="daisy"){for(let r=0;r<8;r++)fo(i,0,0,r*45,1,()=>na(i,0,-5.6,2.7,4.5,n,t.ink,1.5*.8));return bn(i,0,0,3.4,t.gold,t.ink,1.5)}if(e==="spike"){for(let[r,a,o]of[[0,5,4],[-3.2,0,3.7],[3.2,-1,3.7],[-1.8,-6,3.1],[2,-8,2.7],[0,-12.5,2.1]])bn(i,r,a,o,n,t.ink,1.5*.8);return}for(let r=0;r<5;r++){let a=r/5*Au-Math.PI/2;bn(i,Math.cos(a)*5.4,Math.sin(a)*5.4,4.4,n,t.ink,1.5)}bn(i,0,0,3.3,t.gold,t.ink,1.5)}var np=[[100,92,22],[84,104,16],[116,104,16],[100,112,14]],Bc={...Object.fromEntries(Ov.map(([i,t],e)=>["flower"+e,[14,14,3,45,6,(n,s)=>{ep(n,s,21,2.4),Tu(n,s,0,-5,e%2?-62:62,.42),fo(n,0,-24.5,0,1.12,()=>Bv(n,s,i,s[t]))}]])),oak:[45,45,5,111,4.4,(i,t)=>{na(i,0,0,43,3.4,t.shade),i.translate(-100,-177),En(i,"M97 178c1-18 1-42 0-66h6c-1 24-1 48 0 66z",t.wood,t.ink,2.4);for(let[e,n,s]of np)bn(i,e,n,s,t.ink,t.ink,5);for(let[e,n,s]of np)bn(i,e,n,s,t.leaf);i.globalAlpha=.3,bn(i,94,86,9,t.white),i.globalAlpha=1,En(i,"M95 105c2-4 6-6 10-6",null,t.moss,2.4)}],acorn:[34,34,5,38,6,(i,t)=>{na(i,0,0,16,3.4,t.shade),i.translate(-100,-177),En(i,"M78 176c6-14 38-14 44 0z",t.wood,t.ink,2.4),Fv(i,t,100,164,1.6)}],sprout:[15,15,2,28,6,(i,t)=>{ep(i,t,13,2.4),Tu(i,t,0,-11,-52,.55),Tu(i,t,0,-11,50,.6)}],seed:[11,11,2,9,6,(i,t)=>{En(i,"M-9 0c2-7 16-7 18 0z",t.wood,t.ink,1.8),na(i,0,-5.4,2.8,1.9,t.sand,t.ink,1.8)}],...Object.fromEntries(Uc.map((i,t)=>["drift"+t,[25,25,3,21,3,(e,n)=>{e.fillStyle=n["drift"+t],e.beginPath(),e.moveTo(-25,3),e.lineTo(-25,-13);let s=-25;for(let[r,a]of[[11,-14.5],[14,-13],[9,-14],[16,-13]]){let o=s+r/2;e.quadraticCurveTo(s+r*.1,-13-r*.52,o,-13.5-r*.42),s+=r,e.quadraticCurveTo(s-r*.1,-13-r*.52,s,a)}e.lineTo(25,3),e.fill()}]])),...Object.fromEntries(Uc.map((i,t)=>["end"+t,[25,25,3,21,3,(e,n)=>{e.fillStyle=n["drift"+t],e.beginPath(),e.moveTo(-25,3),e.lineTo(-25,-13),e.quadraticCurveTo(-24,-18.5,-17,-18),e.quadraticCurveTo(-10,-17.5,-9,-13),e.quadraticCurveTo(-6,-16.5,2,-14.5),e.quadraticCurveTo(9,-13,10,-8.5),e.quadraticCurveTo(19,-9,20,-2),e.quadraticCurveTo(23,-1,23,3),e.fill()}]])),tuft:[9,9,2,14,6,(i,t)=>En(i,"M-4 0l-3-9M0 0l.5-12M4 0l3-8",null,t.tuft,2.4)],fern:[19,18,2,28,5,(i,t)=>{En(i,"M0 0c-3-8-9-13-17-13 1 4 3 6 6 7-2 0-3 1-4 2 5 4 10 5 15 4z",t.moss,t.ink,1.6),En(i,"M0 0c3-8 9-12 16-11-1 4-3 5-6 6 2 0 3 1 4 2-4 4-9 4-14 3z",t.moss,t.ink,1.6),En(i,"M0 0c-5-8-5-17 0-26 5 9 5 18 0 26z",t.leaf,t.ink,1.6)}],mushroom:[13,13,2,23,5,(i,t)=>{En(i,"M-3.5 0c1-4 1-7 .5-10h6c-.5 3-.5 6 .5 10z",t.cream,t.ink,1.6),En(i,"M-10.5-9c0-7 5-11.5 10.5-11.5S10.5-16 10.5-9c-4 2.5-17 2.5-21 0z",t.berry,t.ink,1.6),bn(i,-4,-14,1.9,t.white),bn(i,3.5,-16.5,1.5,t.white),bn(i,5,-11.5,1.7,t.white)}],stone:[14,14,2,14,5,(i,t)=>{En(i,"M-12 0c-1-6 3-11 9-11s14 4 14 11z",t.stone,t.ink,1.6),En(i,"M-9.5-7c2-3 4-4 6.5-4s6 1 8.5 3c-2 2-4 0-6 1.5s-5-1.5-9-.5z",t.leaf,t.ink,1.6)}],sun:[42,42,42,42,2.4,(i,t)=>{i.globalAlpha=.22,bn(i,0,0,40,t.sun),i.globalAlpha=1,bn(i,0,0,23,t.sun)}],moon:[54,54,54,54,2,(i,t)=>{i.globalAlpha=.05,bn(i,0,0,52,t.moon),i.globalAlpha=.08,bn(i,0,0,35,t.moon),i.globalAlpha=1,bn(i,0,0,20,t.moon),i.globalAlpha=.13,bn(i,-6,-4,4.5,t.sky1),bn(i,7,5,3,t.sky1),bn(i,3,-10,2,t.sky1),i.globalAlpha=1}],cloud:[34,36,15,22,4.4,(i,t)=>{bn(i,-16,2,10,t.cloud),bn(i,0,-5,15,t.cloud),bn(i,17,1,11,t.cloud),i.beginPath(),i.roundRect(-26,1,54,11,5.5),i.fill()}],dot:[3,3,3,3,8,(i,t)=>bn(i,0,0,1,t.moon)],...Object.fromEntries([0,1].map(i=>["bee"+i,[15,14,10,18,7,(t,e)=>{let n=(s,r)=>fo(t,s,-4,r,1,()=>{t.globalAlpha=.82,na(t,0,-6.4,3.5,6.6,e.white),t.globalAlpha=1,t.beginPath(),t.ellipse(0,-6.4,3.5,6.6,0,0,7),t.strokeStyle=e.line,t.lineWidth=1.3,t.stroke()});En(t,"M9-2.500l4-3.500M9.500-1l4.500-1.500",null,e.line,1.2),n(-2.5,i?-34:-96),na(t,0,0,9.6,6.2,e.gold,e.line,1.6),t.save(),t.beginPath(),t.ellipse(0,0,9.6,6.2,0,0,7),t.clip(),En(t,"M-5.500-8v16M-.500-8v16",null,e.line,2.9),bn(t,9.4,-.4,4.7,e.line),t.restore(),n(1.5,i?-6:-74)}]]))},Fc=2048,Oc=1024,ap=(()=>{let i={},t=Object.entries(Bc).map(([r,[a,o,l,c,h]])=>({n:r,w:Math.ceil((a+o)*h)+8,h:Math.ceil((l+c)*h)+8})).sort((r,a)=>a.h-r.h),e=0,n=0,s=0;for(let r of t)e+r.w>Fc&&(e=0,n+=s,s=0),i[r.n]={x:e+4,y:n+4,w:r.w-8,h:r.h-8},e+=r.w,s=Math.max(s,r.h);if(n+s>Oc)throw new Error("The garden's sheet is full");return i})();async function ip(i,t,e){let n=document.createElement("canvas");n.width=Fc*t,n.height=Oc*t;let s=n.getContext("2d"),r=c=>`rgb(${c.map(h=>Math.round(h*255)).join()})`,a=Object.fromEntries(Object.keys(Nc).map(c=>[c,r(ia(c,i))]));a.ink="transparent",Uc.forEach(([c,,h],d)=>{a["drift"+d]=r(Uv(c,h,i))});let o=0;for(let[c,[h,,,d,u,f]]of Object.entries(Bc)){o++%5===4&&await e();let x=ap[c];s.save(),s.scale(t,t),s.beginPath(),s.rect(x.x-2,x.y-2,x.w+4,x.h+4),s.clip(),s.translate(x.x+h*u,x.y+d*u),s.scale(u,u),s.lineJoin=s.lineCap="round",f(s,a),s.restore()}let l=new Ni(n);return l.premultiplyAlpha=!0,l.anisotropy=4,l}var Dc=(i,t)=>{let e=ap[i],n=e.x/Fc,s=(e.x+e.w)/Fc,r=1-(e.y+e.h)/Oc,a=1-e.y/Oc;return t?[s,r,n,a]:[n,r,s,a]},sp=(i,t)=>{let[e,n,s,r]=Bc[i];return t?[-n,e,-s,r]:[-e,n,-s,r]};function zv(i,t,e){let n=Math.ceil(i/8)*8,s=Math.ceil(t/8)*8,r=Math.min(1.35,Math.max(.92,s/440))*(n>700?1.3:1),a=Math.round(n/r),o=Math.round(s/r),l=a>o*1.35,c=o-14,h=a*(l?.56:.64),d=a*(l?.44:.4),u=C=>1/(1+.2*C),f=14,x=f,M=0;for(;x>0;)x-=Math.max(4,Math.floor((a-60)/(27*u(M++))));let m=Math.max(.17,u(M+1.2)),g=o*(.6-.04*Math.min(1,M/9)),y=C=>g+(c-g)*C,w=C=>{let z=uo((C-m)/(1-m),0,1.4);return{x:h+(d-h)*z+Math.sin(z*Math.PI)*(l?46:26),half:1.5+30*C}},E=Hs(20261223),P=[];for(let C=0;P.length<f&&C<99;C++){let z=u(C),q=27*z,{x:O,half:Z}=w(z),B=[];for(let X=C%2*(q/2)-q*.2;X<a+q*.4;X+=q)Math.abs(X-O)>Z+7*z&&B.push(X);B.sort((X,J)=>Math.abs(X-O)-Math.abs(J-O));for(let X of B){if(P.length===f)break;P.push({x:X+(E()-.5)*7*z,y:y(z)+(E()-.5)*7*z}),E()}}let S=Hs(7),p=[];for(let C=0;C<Math.round(a/9);C++){let z=.12+S()*.95,q=S()*a,{x:O,half:Z}=w(z);S(),Math.abs(q-O)>Z+6&&p.push({x:q,s:z})}let b=a<560,k=Math.min(1,(y(m)-e/r)/176);return{unit:r,w:a,h:o,front:c,horizon:g,os:m,oakX:h,narrow:b,seeds:P,tufts:p,pathAt:w,oak:Math.max(.5,k)*1.9,sOf:C=>(C-g)/(c-g)}}function kv(i,t){let e=wu.box,n=1;for(;n<e.length-1&&i>e[n][0];)n++;let s=e[n-1],r=e[n],a=(i-s[0])/(r[0]-s[0]),[o,l,c,h,d]=[1,2,3,4,5].map(u=>s[u]+(r[u]-s[u])*a);return{x:o,y:l,w:c,h:Math.max(h,t-d)}}var Hv=i=>i<1024?205:130,rp="float cloudShade(vec2 p,float t){ vec2 q=p*.055+vec2(t*.055,t*.012); float a=sin(q.x+1.7*sin(q.y*.9+.4))+sin(q.y*1.3-q.x*.6+2.)+.6*sin(q.x*2.1+q.y*1.7); return smoothstep(.35,1.5,a)*smoothstep(100.,40.,cameraPosition.z-p.y); }";async function op({R:i,small:t,breathe:e}){let n=t?.5:1,s=await ip(!1,n,e);await e();let r=await ip(!0,n,e);await e();for(let nt of[s,r])i.initTexture(nt),await e();let a=new xn,o={time:{value:0},night:{value:0},wind:{value:1},e:{value:0},veil:{value:1},day:{value:s},dark:{value:r},hand:{value:new $e(0,0,1.6,0)}},l=(nt,qt)=>(nt.renderOrder=qt,nt.frustumCulled=!1,a.add(nt),nt),c={transparent:!0,depthWrite:!1,toneMapped:!1},h=nt=>({[nt+"D"]:{value:tp(nt,!1)},[nt+"N"]:{value:tp(nt,!0)}}),d={...h("sky1"),...h("sky2"),night:o.night,top:{value:.15},low:{value:.01}},u=l(new Oe(new _n(1,1),new an({...c,uniforms:d,vertexShader:"varying vec3 p; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 p; uniform vec3 sky1D,sky1N,sky2D,sky2N; uniform float night,top,low; void main(){ float t=clamp((p.y/-p.z-low)/(top-low),0.,1.), d=sin(3.14159*night); vec3 a=mix(sky1D,sky1N,night), b=mix(sky2D,sky2N,night); b=mix(b,vec3(1.,.60,.36),d*.8); a=mix(a,vec3(.47,.40,.66),d*.55); float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); gl_FragColor=vec4(mix(b,a,t)+(n-.5)/255.,1.); }"})),-20),f=nt=>{let qt=new $a,Ot=[],H=[];for(let A=0;A<=nt;A++)Ot.push(0,A/nt,0,1,A/nt,0);for(let A=0;A<nt;A++){let It=A*2;H.push(It,It+1,It+3,It,It+3,It+2)}return qt.setAttribute("position",new Ae(Ot,3)),qt.setIndex(H),qt},x=new an({...c,premultipliedAlpha:!0,uniforms:o,vertexShader:`attribute vec4 at, box, cut, life; attribute float far; uniform float time,wind,veil,e; uniform vec4 hand; varying vec2 u; varying vec2 s; ${rp}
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
        vec4 p=viewMatrix*vec4(at.x+(w+lean*rel*rel*cut.w)*at.w,at.y+up*at.w,at.z,1.); s=vec2(1.-.13*veil*cloudShade(at.xz,time),smoothstep(.25,.75,-p.z)*thin); gl_Position=projectionMatrix*p; }`,fragmentShader:"varying vec2 u; varying vec2 s; uniform sampler2D day,dark; uniform float night; void main(){ vec4 c=night<=0.?texture2D(day,u):night>=1.?texture2D(dark,u):mix(texture2D(day,u),texture2D(dark,u),night); gl_FragColor=vec4(c.rgb*mix(s.x,1.,night),c.a)*s.y; }"}),M=l(new Oe(f(4),x),-10),m=l(new Oe(f(1),new an({...c,premultipliedAlpha:!0,uniforms:{...o,far:{value:300},slip:{value:new wt}},vertexShader:`attribute vec3 from,to; attribute vec4 box,cut; attribute vec2 kind; uniform float time,night,e,far; uniform vec2 slip; varying vec2 u; varying float a;
      void main(){ u=mix(box.xy,box.zw,position.xy); vec3 p=mix(from,to,e); float size=p.z; a=1.;
        if(kind.x<.5){ a=1.-smoothstep(.42,.6,night); p.y-=smoothstep(0.,.6,night)*.20; } else if(kind.x<1.5){ a=smoothstep(.45,.62,night); p.y-=(1.-smoothstep(.45,1.,night))*.16; }
        else if(kind.x<2.5){ a=mix(.9,.10,smoothstep(.1,.8,night)); p.x+=size*(10.-36.*cos(3.14159*fract((time+kind.y)/180.)*2.)); } else a=smoothstep(.55,1.,night)*kind.y*(.72+.28*sin(time*(1.+kind.y*1.6)+kind.y*40.));
        vec2 c=vec2(mix(cut.x,cut.y,position.x),mix(cut.z,cut.w,position.y))*size; vec4 v=viewMatrix*vec4(cameraPosition+vec3((p.xy+slip*(1.-e)+c)*far,-far),1.); gl_Position=projectionMatrix*v; }`,fragmentShader:"varying vec2 u; varying float a; uniform sampler2D day,dark; uniform float night; void main(){ gl_FragColor=mix(texture2D(day,u),texture2D(dark,u),night)*a; }"})),-19),g=new an({...c,side:Xn,uniforms:{night:o.night},vertexShader:"attribute vec3 light,late; uniform float night; varying vec3 c; void main(){ c=mix(light,late,night); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 c; uniform float night; void main(){ gl_FragColor=vec4(c+vec3(.10,.03,-.03)*sin(3.14159*night),1.); }"}),y=l(new Oe(new Ke,g),-18),w=l(new Oe(new _n(1,1),new an({...c,blending:Ei,uniforms:{night:o.night,time:o.time,e:o.e},vertexShader:"varying vec2 u; void main(){ u=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float night,time,e; void main(){ float d=1.-smoothstep(0.,.5,length(u)); gl_FragColor=vec4(vec3(1.,.72,.32)*d*d*mix(.5,.12,e)*smoothstep(.6,.95,night)*(.94+.06*sin(time*7.)*sin(time*3.1)),1.); }"})),-17),E={...h("meadow1"),...h("meadow2"),...h("path"),night:o.night,time:o.time,veil:o.veil,e:o.e,near:{value:26}},P=nt=>new an({...c,side:Xn,uniforms:E,vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; uniform vec3 meadow1D,meadow1N,meadow2D,meadow2N,pathD,pathN; uniform float night,time,veil,near,e; ${rp} void main(){ float t=clamp(near/max(.1,cameraPosition.z-w.z),0.,1.); vec3 c=${nt?"mix(pathD,pathN,night)":"mix(mix(meadow1D,meadow2D,t),mix(meadow1N,meadow2N,t),night)"}; c*=(1.-.13*veil*(1.-night)*cloudShade(w.xz,time))*(1.+.022*sin(w.x*.9+1.3*sin(w.z*.6))*sin(w.z*.8+1.1*sin(w.x*.5))); c+=vec3(.10,.02,-.04)*sin(3.14159*night)*(1.-t); gl_FragColor=vec4(c,${nt?"w.z<-37.2?smoothstep(0.,.25,e):1.":"1."}); }`}),S=l(new Oe(new _n(1,1).rotateX(-Math.PI/2),P(0)),-16),p=l(new Oe(new Ke,P(1)),-15),b=new Ke,k={night:o.night,time:o.time,px:{value:1}},C=l(new js(b,new an({...c,blending:Ei,uniforms:k,vertexShader:"attribute vec3 how; uniform float time,px,night; varying float a; void main(){ float k=.5-.5*cos(6.28318*fract((time+how.x)/5.5)); vec3 p=position+vec3(9.*k+4.*sin(time*.31+how.x*3.),13.*k+3.*sin(time*.43+how.x*5.),0.)*how.y; vec4 v=viewMatrix*vec4(p,1.); a=(1.-.88*k)*smoothstep(.6,1.,night)*smoothstep(.4,2.,-v.z); gl_Position=projectionMatrix*v; gl_PointSize=min(90.,how.z*px/-v.z); }",fragmentShader:"varying float a; void main(){ float d=length(gl_PointCoord-.5)*2.; float c=smoothstep(.34,.24,d)+.30*(1.-smoothstep(.1,1.,d)); gl_FragColor=vec4(vec3(1.,.93,.45)*c*a,1.); }"})),-8),z=new an({...c,premultipliedAlpha:!0,side:Xn,uniforms:{day:o.day,box:{value:new $e},a:{value:1}},vertexShader:"varying vec2 u; uniform vec4 box; void main(){ u=mix(box.xy,box.zw,uv); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D day; uniform float a; void main(){ gl_FragColor=texture2D(day,u)*a; }"}),q=new Oe((()=>{let[nt,qt,Ot,H]=Bc.bee0,A=new _n(nt+qt,Ot+H);return A.translate((qt-nt)/2,(H-Ot)/2,0),A})(),z);q.scale.setScalar(ks*1.15),l(q,-7);let O=[Dc("bee0"),Dc("bee1")],Z=1e8,B=null,X=0,J=[],rt=[];function L({wx:nt,base:qt,pane:Ot,k:H,view:A}){let It=kv(A.w,A.h),kt=Hv(A.w),Q=zv(It.w,It.h,kt),ht=H*Ti,le=Math.max(A.w*.95,A.h*.86),Yt=le*ks/Q.unit,Pt=Mi-3.5,R=yi+(Q.front-Q.horizon)*ks,_=Math.min(Q.w,540)*(Ot.w*H<260?.98:1),G=Ot.w*H/_,ut=Math.max(1.3,Q.unit/le/(G/ht)),et=(ut*Pt-Ti)/(ut-1),yt=Q.unit/le*(Pt-et),Tt=nt*(Ti-et)/Ti-(Q.w*(Q.narrow?.44:.41)-Q.w/2)*yt,at=(Vt,Qt)=>Tt+(Vt-Q.w/2)*ks/Qt,ot=Vt=>Pt-Yt/Vt,Nt=Vt=>nt*(Ti-Vt)/Ti,Kt=Tt>Nt(Mi)?-1:1,D=Kt<0?Math.min(Nt(Mi)+1.2,Tt-5):Math.max(Nt(Mi)+1.8,Tt+5);B={F:Q,app:It,view:A,f0:ht,f1:le,d0:Yt,zc:Pt,yc:R,xc:Tt,zb:et,ub:yt,line:Nt,oakX:D,side:Kt,wx:nt,base:qt,pane:Ot,k:H},u.scale.set(Math.abs(et)*8,Math.abs(et)*5,1),u.position.set(Tt,0,et-6),B.top=[(qt+Ot.h)/Ti+.012,Q.horizon*Q.unit/le],B.low=[.004,(Q.horizon-.54*Q.h)*Q.unit/le];{let Vt=[],Qt=[],ve=[],Zt=[],Ut=[],Le=(vt,Ft)=>[(vt-Q.w/2)*Q.unit/le,(Q.horizon-Ft)*Q.unit/le],De=(nt-Ot.w/2)/Ti,We=Ot.w/Ti,nn=(qt+Ot.h)/Ti,Ne=G/ht,Ce=Q.unit/le,un=(vt,Ft,ft,Rt,te,ae)=>{Vt.push(...Ft,Rt),Qt.push(...ft,te),ve.push(...Dc(vt)),Zt.push(...sp(vt)),Ut.push(...ae)},Qe=Hs(5),Nn=Math.round(Q.w/9),v=Hs(9);for(let vt=0;vt<Nn+190;vt++){let Ft=vt<Nn,ft=null,Rt=0;if(Ft)ft=Le(Qe()*Q.w,Qe()*Q.horizon*.92);else do ft=[(v()*2-1)*1.3,.02+v()*.85];while(Math.abs(ft[0])<Q.w/2*Ce&&ft[1]<Q.horizon*Ce&&++Rt<99);let te=.5+(Ft?Qe():v())*.9,ae=.35+(Ft?Qe():v())*.6;un("dot",ft,ft,te*Ce,te*Ce,[3,ae])}let N=Q.w*(Q.narrow?.84:.78),K=Q.horizon*(Q.narrow?.66:.34),$=[De+We*.8,nn*.8];un("sun",$,Le(N,K),Ne*1.05,Ce,[0,0]),un("moon",$,Le(N,K),Ne*1.05,Ce,[1,0]),[[.08,Q.narrow?.7:.62,1,0],[Q.narrow?.46:.64,Q.narrow?.56:.16,.72,30],[.86,.7,.85,60]].forEach(([vt,Ft,ft,Rt],te)=>un("cloud",[De+We*[.2,.56,.93][te],nn*[.62,.86,.5][te]],Le(vt*Q.w+32*ft,Ft*Q.horizon+21*ft),Ne*ft*1.05,vt>.6||Q.narrow&&Ft*Q.horizon/Q.h>kt/It.h?Ce*ft:0,[2,Rt]));let j=m.geometry;j.dispose();for(let[vt,Ft,ft]of[["from",Vt,3],["to",Qt,3],["box",ve,4],["cut",Zt,4],["kind",Ut,2]])j.setAttribute(vt,new ms(new Float32Array(Ft),ft));j.instanceCount=Ut.length/2,m.material.uniforms.far.value=Math.abs(et)*1.6}{let Vt=[],Qt=[],ve=[],Zt=Q.w,Ut=Q.horizon,Le=(N,K,$)=>{for(let[j,vt,Ft]of N){Vt.push(Tt+(j-Zt/2)*yt,R+(Ut-vt)*yt,0);let ft=ia(K,!1),Rt=ia(K,!0),te=Ft?ia($,!1):ft,ae=Ft?ia($,!0):Rt;Qt.push(...ft.map((be,re)=>Bn(be,te[re],Ft||0))),ve.push(...Rt.map((be,re)=>Bn(be,ae[re],Ft||0)))}},De=(N,K,$,j)=>Array.from({length:22},(vt,Ft)=>{let ft=Ft/21,Rt=1-ft;return[0,1].map(te=>Rt*Rt*Rt*N[te]+3*Rt*Rt*ft*K[te]+3*Rt*ft*ft*$[te]+ft*ft*ft*j[te])}),We=Ut+(R-yi)/yt+3,nn=(We-Ut)/(Q.h-Ut),Ne=(N,K,$)=>{let j=N[0][0],vt=N.at(-1)[0],Ft=vt-j;for(let ft=-1;ft<2;ft++)for(let Rt=1;Rt<N.length;Rt++){let[te,ae]=[N[Rt-1],N[Rt]].map(([be,re])=>[ft?ft<0?2*j-be:2*vt-be:be,re]).sort((be,re)=>be[0]-re[0]);Le([[te[0],te[1]],[te[0],We,$?nn:0],[ae[0],ae[1]],[ae[0],ae[1]],[te[0],We,$?nn:0],[ae[0],We,$?nn:0]],K,$)}};Ne([...De([-.55*Zt,Ut-30],[-.42*Zt,Ut-30],[-.16*Zt,Ut-6],[0,Ut-40]),...De([0,Ut-40],[Zt*.16,Ut-74],[Zt*.3,Ut-62],[Zt*.46,Ut-38]),...De([Zt*.46,Ut-38],[Zt*.62,Ut-14],[Zt*.8,Ut-24],[Zt,Ut-56]),...De([Zt,Ut-56],[Zt*1.1,Ut-72],[Zt*1.3,Ut-34],[Zt*1.45,Ut-34])],"hill1"),Ne([...De([-.5*Zt,Ut-30],[-.36*Zt,Ut-30],[-.08*Zt,Ut+5],[0,Ut-12]),...De([0,Ut-12],[Zt*.12,Ut-38],[Zt*.26,Ut-40],[Zt*.4,Ut-18]),...De([Zt*.4,Ut-18],[Zt*.54,Ut+4],[Zt*.82,Ut-42],[Zt,Ut-24]),...De([Zt,Ut-24],[Zt*1.1,Ut-14],[Zt*1.36,Ut-34],[Zt*1.5,Ut-34])],"hill2");let Ce=Zt*(Q.narrow?.2:.36),un=Ut-(Q.narrow?27:19),Qe=(N,...K)=>{for(let $=2;$<K.length;$++)Le([K[0],K[$-1],K[$]].map(([j,vt])=>[Ce+j,un+vt]),N)};Qe("wall",[-9,0],[-9,-9],[9,-9],[9,0]),Qe("roof",[-12,-8.5],[0,-18],[12,-8.5]),Qe("roof",[5,-15],[5,-20],[8,-20],[8,-13]),Qe("window",[-2.5,-2.5],[-2.5,-7],[2.5,-7],[2.5,-2.5]);let Nn=(N,K,$,j)=>{Le([[N-1.2,K],[N-1.2,K+9],[N+1.2,K],[N+1.2,K],[N-1.2,K+9],[N+1.2,K+9]],"hill3");for(let vt=0;vt<20;vt++){let Ft=vt/20*Au,ft=(vt+1)/20*Au;Le([[N,K-6],[N+$*Math.cos(Ft),K-6+j*Math.sin(Ft)],[N+$*Math.cos(ft),K-6+j*Math.sin(ft)]],"hill3")}};[.05,.1,.29,.86,.91,.97].forEach((N,K)=>Nn(Zt*N,Ut-22-K%3*3,6+K%2*2.5,8+K%3*2.5));for(let N of[-.18,-.12,-.45,1.16,1.22,1.5])Nn(Zt*N,Ut-23,7,10);Ne([...De([-.7*Zt,Ut+4],[-.5*Zt,Ut+4],[-.2*Zt,Ut+27],[0,Ut+12]),...De([0,Ut+12],[Zt*.3,Ut-10],[Zt*.7,Ut-10],[Zt,Ut+8]),...De([Zt,Ut+8],[Zt*1.2,Ut+20],[Zt*1.5,Ut+2],[Zt*1.7,Ut+2])],"meadow1","meadow2"),y.geometry.dispose();let v=y.geometry=new Ke;v.setAttribute("position",new Ae(Vt,3)),v.setAttribute("light",new Ae(Qt,3)),v.setAttribute("late",new Ae(ve,3)),y.position.z=et,w.scale.setScalar(46*yt),w.position.set(Tt+(Ce-Zt/2)*yt,R+(Ut-un+4.7)*yt,et+.05)}S.scale.set(Math.abs(et)*8,1,-et-.6),S.position.set(Tt,yi,(et-.6)/2),B.near=[26,Yt*(Q.front-Q.horizon)/(Q.h-Q.horizon)];let lt=Nt(-9)+Kt*.9,gt=Vt=>{let Qt=ki(Vt,-6,Mi+.8);return Bn(lt,D,ea(Qt)*.55+Qt*.45)+Math.sin(Qt*Math.PI)*Kt*.8},Ct=1.25,Wt=ot(Ct),Gt=at(Q.pathAt(Ct).x,Ct),_e=(Gt-at(Q.pathAt(1.2).x,1.2))/(Wt-ot(1.2)),At=Mi+.8-Wt,ce=Vt=>{let Qt=ki(Vt,Wt,Mi+.8),ve=1-Qt;return Gt*ve*ve*(1+2*Qt)+_e*At*Qt*ve*ve+D*Qt*Qt*(3-2*Qt)};{let Vt=[],Qt=[],ve=[];for(let Zt=0;Zt<=40;Zt++){let Ut=Bn(-1,Mi+.8,Zt/40);ve.push([Ut,gt(Ut)-.62,gt(Ut)+.62])}for(let Zt=1;Zt<=30;Zt++){let Ut=Bn(Mi+.8,Wt,Zt/30);ve.push([Ut,ce(Ut)-.62,ce(Ut)+.62])}for(let Zt=1;Zt<=26;Zt++){let Ut=Bn(Ct,Q.os,Zt/26),Le=Q.pathAt(Ut);ve.push([ot(Ut),at(Le.x-Le.half,Ut),at(Le.x+Le.half,Ut)])}ve.forEach(([Zt,Ut,Le],De)=>{if(Vt.push(Ut,yi+.004,Zt,Le,yi+.004,Zt),De){let We=De*2;Qt.push(We-2,We-1,We+1,We-2,We+1,We)}}),p.geometry.dispose(),p.geometry=new Ke,p.geometry.setAttribute("position",new Ae(Vt,3)),p.geometry.setIndex(Qt)}let oe=[],Bt=(Vt,Qt,ve,Zt,{flip:Ut=!1,bends:Le=1,born:De=-99,dies:We=1e9,phase:nn=.5,y:Ne=yi,far:Ce=0}={})=>oe.push({n:Vt,x:Qt,y:Ne,z:ve,size:Zt*ks,flip:Ut,bends:Le,born:De,dies:We,phase:nn,far:Ce}),ee=Hs(41);B.targets=[];let pn=Vt=>Nt(Vt)+(Tt-Nt(Pt))*ki(Vt,-10,Pt)*.6;{let Vt=X<1;[4,5,2,5,4,3].forEach((Qt,ve)=>{let Zt=Eu[0]-ve*1.5-ve*ve*.07,Ut=Bn(9,15,ve/5);for(let Le=-Ut+ve%2*.33;Le<Ut;Le+=.66){let De=pn(Zt)+Le+(ee()-.5)*.34,We=Zt+(ee()-.5)*.8;if(Math.abs(De-gt(We))<.92){ee();continue}let Ne=.9+ee()*.34,Ce=ee(),un=Vt&&ee()<.45,Qe=-99;un&&(Qe=X+1.2+ee()*24,Bt("sprout",De,We+.02,.72,{phase:Ce,dies:Qe+.12})),Bt("flower"+Qt,De,We,Ne,{flip:ee()<.5,phase:Ce,born:Qe}),!un&&We>-13&&Math.abs(Le)<4&&B.targets.push([De,We,Ne])}})}{let Vt=[-18.6,-22.2,-26.4,-30.8,Eu[1]+1],Qt=(Zt,Ut)=>Math.sin(Zt*.21+Ut*2.3)*.8+Math.sin(Zt*.47+Ut*1.3)*.3,ve=(Zt,Ut,Le)=>Ut+Bn(Qt(Zt,Le),Qt(Zt,Le+1),ki(Ut,Vt[Le],Vt[Le+1]));Uc.forEach(([,Zt],Ut)=>{for(let Le=Vt[Ut];Le>Vt[Ut+1];Le-=.7){let De=Bn(13,25,ki(Le,Vt[0],-26)),We=pn(Le);for(let nn of[-1,1])for(let Ne=gt(Le)+nn*(.64+.48);Math.abs(Ne-We)<De;Ne+=nn*.92){let Ce=ve(Ne,Le,Ut);if(Math.hypot((Ne-D)*.6,Ce-Mi)<1.4)continue;let un=Math.abs(Ne-gt(Ce)),Qe=un<1.5;un<1.14&&(Ne+=nn*(1.16-un)),Bt((Qe?"end":"drift")+Ut,Ne,Ce,.94+ee()*.18,{flip:Qe?nn>0:ee()<.5,bends:0,far:2})}for(let nn of[-1,1])for(let Ne=.98+ee()*.3;Ne<8;Ne+=.6+ee()*.22){let Ce=Le+(ee()-.5)*.5,un=gt(Ce)+nn*Ne;Bt("flower"+Zt,un,ve(un,Ce,Ut),.88+ee()*.3,{flip:ee()<.5,phase:ee(),far:1})}}})}[["stone",-10.2],["fern",-13.4],["mushroom",-17.5],["fern",-25]].forEach(([Vt,Qt],ve)=>Bt(Vt,gt(Qt)+(ve%2?1:-1)*(.62+.42),Qt,1.1,{flip:ee()<.5,bends:Vt==="fern"?.4:0})),Bt("oak",D,Mi,2.3,{bends:.07,phase:.5});{let Vt=Q.os;Bt("acorn",at(Q.oakX,Vt),ot(Vt),Q.oak/Vt,{bends:0,born:Z})}for(let Vt of Q.seeds){let Qt=Q.sOf(Vt.y);Bt("seed",at(Vt.x,Qt),ot(Qt),1,{bends:0,born:Z})}for(let Vt of Q.tufts)Bt("tuft",at(Vt.x,Vt.s),ot(Vt.s),1,{phase:.5,bends:.5});for(let Vt=0;Vt<150;Vt++){let Qt=.25+ee()*ee()*1.9,ve=(ee()*2.6-.8)*Q.w;!(ve>0&&ve<Q.w&&Qt<1.07)&&Math.abs(at(ve,Qt)-(Qt>Ct?ce(ot(Qt)):at(Q.pathAt(Qt).x,Qt)))>.62/Math.min(1,Qt)+.25&&Bt("tuft",at(ve,Qt),ot(Qt),.9+ee()*.3,{phase:.5,bends:.5})}for(let Vt=0;Vt<A.w/Q.unit/9;Vt++){let Qt=1.15+ee()*2.2,ve=Q.w/2+(ee()-.5)*A.w/Q.unit*1.15;Math.abs(at(ve,Qt)-ce(ot(Qt)))>.9&&Bt("tuft",at(ve,Qt),ot(Qt),1+ee()*.35,{phase:.5,bends:.5})}for(let Vt=0;Vt<90;Vt++){let Qt=Bn(-34,Pt-6,ee()),ve=Nt(Qt)+(ee()-.5)*44;Math.abs(ve-(Qt>Mi+.8?gt(Qt):ce(Qt)))>1&&Bt("tuft",ve,Qt,.9+ee()*.3,{phase:.5,bends:.5})}oe.sort((Vt,Qt)=>Vt.z-Qt.z);let An=oe.length,bs=new Float32Array(An*4),ws=new Float32Array(An*4),Es=new Float32Array(An*4),Ts=new Float32Array(An*4),Vs=new Float32Array(An);J=[],rt=[],oe.forEach((Vt,Qt)=>{bs.set([Vt.x,Vt.y,Vt.z,Vt.size],Qt*4),ws.set(Dc(Vt.n,Vt.flip),Qt*4),Es.set(sp(Vt.n,Vt.flip),Qt*4),Ts.set([Vt.phase,Vt.bends,Vt.born,Vt.dies],Qt*4),Vs[Qt]=Vt.far,Vt.born===Z?rt.push(Qt):(Vt.born>X||Vt.dies<1e8&&Vt.dies>X)&&J.push({i:Qt,x:Vt.x,z:Vt.z,seed:Vt.dies<1e8})});let li=M.geometry;li.dispose();for(let[Vt,Qt]of[["at",bs],["box",ws],["cut",Es],["life",Ts]])li.setAttribute(Vt,new ms(Qt,4));li.setAttribute("far",new ms(Vs,1)),li.instanceCount=An,B.life=Ts;{let Vt=[],Qt=[],ve=Hs(31),Zt=Math.min(22,Math.round(Q.w/26)),Ut=(De,We,nn,Ne,Ce)=>{Vt.push(De,We,nn),Qt.push(Ne,Ce,12*Ce)};for(let De=0;De<Zt;De++){let We=ve()*Q.w,nn=Q.horizon-34+ve()*(Q.h-Q.horizon),Ne=ve()*6,Ce=Yt*(1+.35*(De%3)),un=Q.unit/le*Ce;Ut(Tt+(We-Q.w/2)*un,R+(Q.horizon-nn)*un,Pt-Ce,Ne,un)}let Le=t?26:44;for(let De=0;De<Le;De++){let We=Bn(-9,-34,ee()),nn=Nt(We)+(ee()-.5)*(t?20:30);Ut(nn,yi+.5+ee()*ee()*3.4,We,ee()*6,ks*(1.1+ee()*.5))}b.setAttribute("position",new Ae(Vt,3)),b.setAttribute("how",new Ae(Qt,3))}pt(),U.at=null}let U={at:null,from:new F,to:new F,t:0,long:1,rest:0,face:1},T=new F,ct=new F,Lt=Hs(77),W=([nt,qt,Ot],H)=>H.set(nt,yi+Ot*ks*36,qt+.12);function dt(nt,qt,Ot){if(!U.at){if(!B.targets.length)return;U.at=B.targets[Lt()*B.targets.length|0],W(U.at,U.to),U.from.copy(U.to),U.t=U.long=1,U.rest=1,q.position.copy(U.to)}U.t+=nt;let H=Math.min(1,U.t/U.long);if(H>=1&&(U.rest-=nt)<0&&qt>.6){U.from.copy(q.position);let Q=null;for(let ht=0;ht<6;ht++){let le=B.targets[Lt()*B.targets.length|0],Yt=Math.hypot(le[0]-U.from.x,le[1]-U.from.z);if(Yt>.9&&Yt<4.5){Q=le;break}}U.at=Q??U.at,W(U.at,U.to),U.t=0,U.long=.7+U.from.distanceTo(U.to)*.42,U.rest=.8+Lt()*2.2}let A=ea(H),It=Math.sin(Math.PI*H);T.lerpVectors(U.from,U.to,A),T.y+=It*(.35+.12*U.long)+Math.sin(X*9)*.02*(.4+It),T.x+=Math.sin(X*3.1)*.12*It,T.z+=It*.3,Ot&&T.lerp(Ot.at,Ot.k);let kt=T.x-q.position.x;Math.abs(kt)>.004&&(U.face=kt>0?1:-1),q.scale.x+=(U.face*ks*1.15-q.scale.x)*Math.min(1,nt*14),q.rotation.z=uo((T.y-q.position.y)/Math.max(.004,Math.abs(kt)+.01),-.5,.5)*.5*U.face,q.position.copy(T),z.uniforms.box.value.set(...O[H>=1&&U.rest>.1&&!Ot?X*2.2%1<.12?1:0:X*26&1])}function _t(nt,qt=1,Ot=null){X+=nt,o.time.value=X,o.wind.value=qt;let H=o.hand.value;H.w*=Math.exp(-nt*1.9),z.uniforms.a.value=1-ki(o.night.value,.2,.5),q.visible=z.uniforms.a.value>0,q.visible&&dt(nt,qt,Ot)}function Dt(nt,qt){let{origin:Ot,direction:H}=nt;if(H.y>-.01)return!1;let A=(yi+.5-Ot.y)/H.y,It=Ot.x+H.x*A,kt=Ot.z+H.z*A;if(kt<-60)return!1;let Q=o.hand.value;if(Q.x=It,Q.y=kt,Q.z=1.1+(Ti-kt)*.035,Q.w=Math.min(1,Q.w+qt),J.length){let ht=!1,le=X;J=J.filter(Yt=>{let Pt=Math.hypot(Yt.x-It,(Yt.z-kt)*.6);if(Pt>Q.z*1.5)return!0;let R=Yt.i*4,_=Yt.seed?3:2;return B.life[R+_]>le+.3&&(B.life[R+_]=le+.06+Pt*.16+(Yt.seed?.12:0),ht=!0),!1}),ht&&(M.geometry.attributes.life.needsUpdate=!0)}return!0}function pt(){let{wx:nt,base:qt,pane:Ot,xc:H,yc:A,zc:It,oakX:kt,side:Q,line:ht}=B,le=qt+Math.min(Ot.h*.4,1.9);B.pts=[new F(0,0,Ti),new F(nt*.62,Bn(0,le,.5),6),new F(nt,le,-.3),new F(ht(-8)+(H-ht(-8))*.12,yi+2,-9),new F(ht(-19)+(H-ht(-19))*.38,yi+1.25,-19),new F(Bn(ht(-30),H,.74),yi+1.45,-30),new F(H-(H-kt>0?-.2:.2),yi+2,Mi+1),new F(H,A,It)],B.curve=new Vr(B.pts,!1,"centripetal"),B.curve.arcLengthDivisions=160,B.curve.updateArcLengths()}let it=new F,Mt={at:new F,f:0,py:0,yaw:0,pitch:0,roll:0};function st(nt,qt,Ot){B.pts[0].copy(Ot),B.curve.getPointAt(nt,Mt.at),B.curve.getTangentAt(uo(nt,.001,.999),it);let H=Math.sin(Math.PI*ki(nt,.12,1)),A=ea(ki(nt,.15,.92));return Mt.f=Bn(B.f0,B.f1,ea(nt))*(1-.4*Math.sin(Math.PI*ki(nt,.04,.96))),Mt.py=Bn(qt,B.app.y+B.F.horizon*B.F.unit,ea(ki(nt,.05,.9))),Mt.yaw=Math.atan2(it.x,-it.z)*.6*H,Mt.pitch=Math.atan2(it.y,-it.z)*.5*H,Mt.roll=-Mt.yaw*.42,o.e.value=A,o.veil.value=1-ea(ki(nt,.6,1)),Mt}function bt(nt){o.night.value=nt}function $t(){let nt=o.e.value;d.top.value=Bn(B.top[0],B.top[1],nt),d.low.value=Bn(B.low[0],B.low[1],nt),E.near.value=Bn(B.near[0],B.near[1],nt)}let tt=nt=>{k.px.value=nt};function xt(nt){if(!rt.length)return;let qt=rt.length,Ot=B.life,H=rt.map(It=>[It,M.geometry.attributes.at.array[It*4]]).sort((It,kt)=>It[1]-kt[1]),A=rt.reduce((It,kt)=>M.geometry.attributes.at.array[kt*4+3]>M.geometry.attributes.at.array[It*4+3]?kt:It,rt[0]);H.forEach(([It],kt)=>{Ot[It*4+2]=nt===null?Z:X+nt+(It===A?.45:kt*.045)}),M.geometry.attributes.life.needsUpdate=!0}function mt(){let nt=B.life,qt=Hs(63);for(let Ot of J){let H=X+.3+(Eu[0]-Ot.z)*.046+qt()*.4;Ot.seed?nt[Ot.i*4+3]=Math.min(nt[Ot.i*4+3],H+.1):nt[Ot.i*4+2]=Math.min(nt[Ot.i*4+2],H)}J=[],M.geometry.attributes.life.needsUpdate=!0}function St(){o.e.value=0,xt(null),o.veil.value=1,$t()}return{all:a,plant:xt,burst:mt,lay:nt=>{L(nt),St()},tick:_t,touch:Dt,fly:st,light:bt,mixUp:$t,lens:tt,home:St,slip:(nt,qt)=>{m.material.uniforms.slip.value.set(nt,qt)},showAll:nt=>{q.visible=nt},get box(){return B.app},get flying(){return q.visible&&U.t<U.long},get waiting(){return J.length},uni:o,grown(){for(let nt of J)B.life[nt.i*4+(nt.seed?3:2)]=-50;J=[],M.geometry.attributes.life.needsUpdate=!0}}}var Gv="https://playeverglades.pages.dev",Vv=16,cp=.62,Wv=3.3,Xv=1.7,hr=vi.lerp,sa=vi.clamp,zc=(i,t,e)=>sa((i-t)/(e-t),0,1),lp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,fi={w:720,h:496,now:20,x:5,y:-6,z:-3.4,r:180,yaw:.44,pit:.34},qv=fi.h/2/Math.tan(cp/2),Cu=(i,t)=>({x:0,y:-3,z:0,r:140*Math.max(1,Math.min(1.65,1.2*t/i)),yaw:fi.yaw+1.15,pit:.27,sx:i<t?-.12:0,sy:i<t?.16:-.04});async function hp({up:i,room:t,fits:e,dialog:n,cam:s,lens:r,R:a,look:o,place:l,night:c,render:h,wake:d,done:u}){let f=async H=>{let A=await new Xa().loadAsync(i+"everglades/still-"+H+".webp");return A.colorSpace=di,A.anisotropy=8,A},[x,M]=await Promise.all([f("day"),f("night")]),m={day:{value:x},dark:{value:M},live:{value:x},alive:{value:0},n:{value:0},fit:{value:new wt(1,1)},size:{value:new wt(1,1)},shade:{value:1}},g=new an({uniforms:m,vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform sampler2D day,dark,live; uniform float alive,n,shade; uniform vec2 fit,size; void main(){ vec2 s=(u-.5)*fit+.5; vec3 c=alive>.5?texture2D(live,u).rgb:mix(texture2D(day,s).rgb,texture2D(dark,s).rgb,n); vec2 e=vec2(u.x,1.-u.y)*size-.085; float d=max(1.-smoothstep(0.,.42,e.y),(1.-smoothstep(0.,.26,min(e.x,size.x-.17-e.x)))*.7); gl_FragColor=vec4(c*(1.-shade*.42*d*d),1.); }"}),y=document.createElement("canvas");y.className="isle",y.tabIndex=-1;let w=null,E=null,P=!1,S=-1,p={...fi};function b(){return E??=(async()=>{await new Promise((It,kt)=>{let Q=document.createElement("script");Q.src=i+"everglades/island.js",Q.onload=It,Q.onerror=()=>kt(Error("no engine")),document.head.append(Q)}),k(),t.append(y);let H=await self.EG.Live(y,{dpr:1.5});if(!H)return!1;H.dead=H.paused=!0,H.now=fi.now;let A=new Ni(y);A.colorSpace=di,A.generateMipmaps=!1,A.minFilter=Ln,m.live.value=A,w=H;for(let It of[fi.yaw,fi.yaw+.4,fi.yaw+.8,fi.yaw+1.15])await new Promise(kt=>setTimeout(kt)),w.island(It);return d(),!0})().catch(H=>(console.warn("The island stays a picture:",H.message),!1))}function k(){let H=l();y.style.cssText=`width:${Math.round(H.w*H.k)}px;height:${Math.round(H.h*H.k)}px`}function C(H,A,It,kt){let Q=w.W,ht=w.H;Object.assign(w.cam,H,{fov:2*Math.atan(ht/2/kt),sx:(A-Q/2)/(Q/2)+(H.sx||0),sy:(ht/2-It)/(ht/2)+(H.sy||0)}),w.time=c(),w.draw()}let z=(H,A)=>qv*Math.max(H/fi.w,A/fi.h);function q(H){if(!w||O)return!1;let A=c(),It=A!==S,kt=m.shade.value;if(!P&&kt===1&&!(It&&m.alive.value))return!1;if(S=A,m.shade.value=Math.min(1,kt+H/.3),P){w.now+=H;let Q=1-Math.exp(-H*3);p.yaw+=(fi.yaw+o.x*.16-p.yaw)*Q,p.pit+=(fi.pit+o.y*.06-p.pit)*Q}return C(p,w.W/2,w.H/2,z(w.W,w.H)),m.live.value.needsUpdate=!0,m.alive.value=1,!0}let O=!1,Z=0,B=0,X=0,J=0,rt=!1,L=null,U=null,T=null,ct=[],Lt=0,W=new F,dt=new kn;function _t(){if(O)return;let H=l();O=!0,Z=1,B=X=0,rt=!1,J=performance.now(),ct=[],Lt=0,L={w:H.W,h:innerHeight,py:H.eye+t.getBoundingClientRect().top,from:s.position.clone(),turn:s.quaternion.clone()},U=Cu(L.w,L.h),T={...U},n.classList.remove("here"),n.showModal(),n.focus(),history.pushState({aloft:!0},""),a.setSize(L.w,L.h,!1),s.near=.08,b().then(A=>{if(!(!O||Z<0)){if(!A)return void(location.href=Gv);Dt()}})}function Dt(){y.parentNode!==n&&(n.prepend(y),y.style.cssText="clip-path:inset(50%)",w.size()),rt&&(B=1)}function pt(){if(!(!O||Z<0)){Z=-1;{let H=p.yaw+Math.atan2(Math.sin(T.yaw-p.yaw),Math.cos(T.yaw-p.yaw));T.yaw=U.yaw=H}n.classList.remove("here"),history.state?.aloft&&history.back(),w||(X=Math.min(X,.999)),d()}}function it(){O&&(O=!1,Z=0,w&&(k(),t.append(y),w.size(),S=-1,P=!1,C(p,w.W/2,w.H/2,z(w.W,w.H)),m.live.value.needsUpdate=!0,m.alive.value=1),n.open&&n.close(),u())}let Mt=H=>{performance.now()-J<150||(Z>0&&B<1?w&&y.parentNode===n?B=1:H?pt():rt=!0:Z<0&&(B=X=0))},st=(H,A,It)=>(W.set(H,A,It).project(s),[(W.x+1)/2*L.w,(1-W.y)/2*L.h]),bt=(H,A)=>[st(H.x-H.ow/2,H.y+H.oh/2,A),st(H.x+H.ow/2,H.y+H.oh/2,A),st(H.x+H.ow/2,H.y-H.oh/2,A),st(H.x-H.ow/2,H.y-H.oh/2,A)];function $t(H,A){let It=H;for(let kt=0;kt<4&&It.length;kt++){let[Q,ht]=A[kt],[le,Yt]=A[(kt+1)%4],Pt=([_,G])=>(le-Q)*(G-ht)-(Yt-ht)*(_-Q),R=It;It=[],R.forEach((_,G)=>{let ut=R[(G+R.length-1)%R.length],et=Pt(ut),yt=Pt(_);if(et>=0!=yt>=0){let Tt=et/(et-yt);It.push([hr(ut[0],_[0],Tt),hr(ut[1],_[1],Tt)])}yt>=0&&It.push(_)})}return It}function tt(H){let A=l(),It=w&&y.parentNode===n;if(e()&&(L.w!==t.clientWidth||L.h!==innerHeight)){L.w=t.clientWidth,L.h=innerHeight,a.setSize(L.w,L.h,!1);let yt=Cu(L.w,L.h);U.r=yt.r,U.sy=yt.sy}if(It?B=sa(B+Z*H/(Z>0?Wv:Xv),0,1):X=Z>0?X+(1-X)*(1-Math.exp(-H*.55)):Math.max(0,X-H*2.2),Z<0&&B<=0&&(It&&(X=Math.max(0,X-H*3)),X<=0))return it();let kt=X*.16,Q=hr(kt,1,Math.pow(zc(B,0,.4),1.9)),ht=A.k*Vv,le=.96*Math.min(A.ow*ht/L.w,A.oh*ht/L.h),Yt=Q>=1&&It;if(m.shade.value=Z<0&&It?0:It?1-zc(B,0,.05):1,W.set(A.x,A.y-(L.py-L.h/2)*le/ht,.03+le),s.position.lerpVectors(L.from,W,Q),s.quaternion.slerpQuaternions(L.turn,dt,lp(sa(Q*3,0,1))),s.updateMatrixWorld(),r(ht,L.py,L.w,L.h),Yt||h(H),!It)return;let Pt=lp(zc(B,.1,1)),R=st(A.x,A.y,.03),_=st(A.x+A.w/2,A.y+A.h/2,.03),G=z((_[0]-R[0])*2,(R[1]-_[1])*2),ut=L.h/2/Math.tan(cp/2),et={};w.now+=H,B>=1&&(Lt+=H,U.yaw+=H*.022*zc(Lt,1.5,4));{let yt=1-Math.exp(-H*7);for(let Tt in U)T[Tt]+=(U[Tt]-T[Tt])*yt}for(let yt of["x","y","z","r","yaw","pit"])et[yt]=hr(p[yt],T[yt],Pt);if(et.sx=T.sx*Pt,et.sy=T.sy*Pt,et.r*=1+.14*Math.sin(Math.PI*Pt),Z>0&&B<.05)y.style.clipPath="inset(50%)";else{let yt=Yt?null:$t(bt(A,.03),bt(A,.45));y.style.clipPath=yt?`polygon(${yt.map(([Tt,at])=>Tt.toFixed(1)+"px "+at.toFixed(1)+"px").join()})`:"none"}C(et,hr(R[0],L.w/2,Pt),hr(R[1],L.h/2,Pt),Math.exp(hr(Math.log(G),Math.log(ut),Pt))),Z>0&&B>.9&&n.classList.add("here")}function xt(H){if(!w||B<=.42||H>400||(ct.push(H),ct.length<30))return;let A=ct.sort((It,kt)=>It-kt)[15];ct=[],A>24&&w.dpr>.7&&(w.dpr=Math.max(.7,w.dpr*.78),w.size())}let mt=new Map,St=0,Et=H=>sa(H,Math.asin(27/U.r),1.15),Ht=(H,A)=>{U.yaw-=H,U.pit=Et(U.pit+A),Lt=0},nt=H=>{let A=Cu(L.w,L.h).r;U.r=sa(U.r*H,A*.72,A*1.45),U.pit=Et(U.pit),Lt=0},qt=()=>O&&Z>0&&B>.9;y.addEventListener("pointerdown",H=>{qt()&&(y.setPointerCapture(H.pointerId),mt.set(H.pointerId,[H.clientX,H.clientY]),St=0,y.classList.add("held"))}),y.addEventListener("pointermove",H=>{let A=mt.get(H.pointerId);if(!A||!qt())return;let It=mt.size,kt=3.2/Math.max(520,Math.min(L.w,L.h));if(Ht((H.clientX-A[0])*kt/It,(H.clientY-A[1])*kt*.7/It),mt.set(H.pointerId,[H.clientX,H.clientY]),It===2){let[[Q,ht],[le,Yt]]=[...mt.values()],Pt=Math.hypot(Q-le,ht-Yt);St&&nt(St/Pt),St=Pt}});for(let H of["pointerup","pointercancel"])y.addEventListener(H,A=>{mt.delete(A.pointerId),St=0,mt.size||y.classList.remove("held")});n.addEventListener("wheel",H=>{H.preventDefault(),qt()&&nt(Math.exp(sa(H.deltaY,-120,120)*.0011))},{passive:!1}),n.addEventListener("click",H=>{H.target.closest("button")?pt():!H.target.closest("a")&&(B<1||Z<0)&&Mt()}),n.addEventListener("keydown",H=>{if(!qt())return;let A={ArrowLeft:[.16,0],ArrowRight:[-.16,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[H.key];A?(H.preventDefault(),Ht(...A)):H.key==="+"||H.key==="="?nt(.88):H.key==="-"&&nt(1.14)}),n.addEventListener("cancel",H=>{H.preventDefault(),B>=1&&Z>0?pt():Mt(!0)}),n.addEventListener("close",()=>{O&&(history.state?.aloft&&history.back(),it())});let Ot=()=>{O&&pt()};return addEventListener("popstate",Ot),history.state?.aloft&&history.replaceState(null,""),{glass:g,near:b,go:_t,step:tt,inFrame:q,watch:xt,get on(){return O},get stay(){return B>=1&&Z>0},get ready(){return!!w},hover(H){P=H,H&&b(),d()},night(H){m.n.value=H},fit(H,A){let It=H/A,kt=fi.w/fi.h;m.fit.value.set(It>kt?1:It/kt,It>kt?kt/It:1),m.size.value.set(H,A),w&&!O&&(k(),w.size(),m.alive.value&&(C(p,w.W/2,w.H/2,z(w.W,w.H)),m.live.value.needsUpdate=!0))},end(){removeEventListener("popstate",Ot),O&&(O=!1,n.open&&n.close()),y.remove()},stats:()=>({on:O,u:B,dpr:w?.dpr,size:w&&[w.cv.width,w.cv.height],eye:T,now:w?.now})}}var po=Math.PI*2,fp=(i,t,e)=>Math.min(e,Math.max(t,i)),qn=(i,t,e)=>fp((i-t)/(e-t),0,1),kc=i=>.5-.5*Math.cos(Math.PI*i),Pu=i=>1-(1-i)**3,Dn=vi.lerp,Gs=(i,t=0,e=0)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},up=(i,t=48)=>new $i(i.map(([e,n])=>new wt(e,n)),t),dp=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]],ur=class{p=[];n=[];c=[];i=[];m=null;face(t,e,[n,s,r],a,o=[1,1,1,1]){let l=this.p.length/3,c=new F,h=new ue;[[0,0],[1,0],[1,1],[0,1]].forEach(([d,u],f)=>{c.set(...[0,1,2].map(x=>t[x]+e[x]*(n[x]>0?1:n[x]<0?0:s[x]*d+r[x]*u))),this.m&&c.applyMatrix4(this.m),this.p.push(c.x,c.y,c.z),c.set(...n),this.m&&c.transformDirection(this.m),this.n.push(c.x,c.y,c.z),h.set(a).multiplyScalar(o[f]),this.c.push(h.r,h.g,h.b)}),this.i.push(...o[0]+o[2]<o[1]+o[3]?[l+1,l+2,l+3,l+1,l+3,l]:[l,l+1,l+2,l,l+2,l+3])}box(t,e,n,s,r,a,o){for(let l of dp)this.face([t-s/2,e,n-a/2],[s,r,a],l,o);return this}turn(t,e,n,s=0,r=0,a=0){return this.m=new ke().compose(new F(t,e,n),new kn().setFromEuler(new hi(s,r,a,"YXZ")),new F(1,1,1)),this}grid(t,e,[n,s,r]){let a=(l,c,h)=>t.has(l+","+c+","+h),o=[.55,.73,.88,1];for(let[l,c]of t){let[h,d,u]=l.split(",").map(Number);for(let f of dp){let[x,M,m]=f,g=[h+x[0],d+x[1],u+x[2]];if(a(...g))continue;let y=(w,E)=>a(g[0]+M[0]*w+m[0]*E,g[1]+M[1]*w+m[1]*E,g[2]+M[2]*w+m[2]*E)?1:0;this.face([(h-n)*e,(d-s)*e,(u-r)*e],[e,e,e],f,c,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,E])=>{let P=y(w,0),S=y(0,E);return o[P&&S?0:3-P-S-y(w,E)]}))}}return this}geo(){let t=new Ke;return t.setAttribute("position",new Ae(this.p,3)),t.setAttribute("normal",new Ae(this.n,3)),t.setAttribute("color",new Ae(this.c,3)),t.setIndex(this.i),t}},mo=(i,t)=>"#"+new ue(i).multiplyScalar(t).getHexString();function pp(){let i=new xn,t=L=>new Hn(L),e={glaze:t({color:3116166,roughness:.28}),bare:t({color:13203018,roughness:.9}),soil:t({color:3810326,roughness:1}),block:t({vertexColors:!0,roughness:.85}),seed:t({color:16054192,roughness:.6}),slime:t({vertexColors:!0,roughness:.09,emissive:11550632,emissiveIntensity:.3}),goo:t({color:15171544,roughness:.08,emissive:11550632,emissiveIntensity:.25}),ink:t({color:2757184,roughness:.5}),glint:new Di({color:16777215})},n=(L,U,T=i,ct=0,Lt=0,W=0)=>{let dt=new Oe(L,U);return dt.position.set(ct,Lt,W),dt.castShadow=dt.receiveShadow=!0,T.add(dt),dt};n(up([[0,0],[.33,0],[.345,.015],[.365,.13]]),e.bare),n(up([[.365,.13],[.374,.135],[.472,.6],[.476,.63],[.53,.635],[.553,.66],[.56,.8],[.548,.835],[.52,.845],[.488,.835],[.476,.8],[.47,.74]]),e.glaze);{let L=new Na(.475,40);L.rotateX(-Math.PI/2),n(L,e.soil,i,0,.76,0)}let s="#4fa53e",r="#7fcb4f",a="#2f7d43",o=new xn;o.position.y=.78,i.add(o);{let L=new ur;for(let U=0;U<9;U++){let T=U*2.4,ct=.34*Math.sqrt(U/9);L.box(Math.cos(T)*ct,-.05,Math.sin(T)*ct,.23,.09+.08*(1-U/9),.23,mo("#6b4630",.85+.3*Gs(U,2)))}n(L.geo(),e.block,o)}let l=(L,U,T,ct,Lt)=>{let W=new ur,dt=pt=>.03+ct*Math.sin(pt*Math.PI*.78),_t=5;for(let pt=0;pt<_t;pt++){let it=pt/_t,Mt=(pt+1)/_t,st=dt(Mt)-dt(it),bt=U/_t,$t=T*[.5,1,1,.8,.42][pt];W.turn(0,(dt(it)+dt(Mt))/2,(it+Mt)/2*U,-Math.atan2(st,bt)),W.box(0,-.02,0,$t,.05,Math.hypot(bt,st)*1.06,mo(Lt,.86+.1*pt)),W.box(0,.028,0,$t*.22,.014,Math.hypot(bt,st)*1.05,"#b4e678")}let Dt=n(W.geo(),e.block,o);return Dt.rotation.y=L,Dt},c=Array.from({length:6},(L,U)=>l(U*po/6+.4,.8,.3,.22+.05*(U%2),U%2?s:r)),h=[];for(let L=0;L<7;L++)h.push(n(new ur().box(0,0,0,.135*(1.15-.045*L),.128,.135*(1.15-.045*L),mo(a,L%2?.92:1.06)).geo(),e.block,o));let d=new xn,u=n((()=>{let L=new Map,U=(W,dt,_t,Dt)=>L.set(W+","+dt+","+_t,Dt),T=(W,dt,_t,Dt)=>{let pt=W+","+dt+","+_t;L.has(pt)||L.set(pt,Dt)};for(let W=0;W<16;W++)for(let dt=0;dt<16;dt++)for(let _t=0;_t<22;_t++){let Dt=(W+.5-8)/5.1,pt=(dt+.5-7)/5.1,it=(_t+.5-10)/7.7;Dt*Dt+pt*pt+it*it<=1&&U(W,dt,_t,mo(Math.floor((Math.atan2(pt,Dt)+Math.PI)/Math.PI*5)%2?"#d6e64a":"#8fb52f",.84+.2*Gs(W,dt,_t)+.14*pt))}let ct=(W,dt,_t,Dt,pt,it,Mt,st=0)=>{for(let bt=W;bt<Dt;bt++)for(let $t=dt;$t<pt;$t++)for(let tt=_t;tt<it;tt++)U(bt,$t,tt,st?mo(Mt,.9+.18*Gs(bt>>1,$t>>1,tt>>1)):Mt)};for(let W=0;W<22;W++){let dt=Gs(W,1)*po,_t=Gs(W,2)*1.5-.75,Dt=5.1*Math.sqrt(1-_t*_t)+.6;T(Math.floor(8+Math.cos(dt)*Dt),Math.floor(7+Math.sin(dt)*Dt),Math.floor(10+_t*7.6),"#f4f7b0")}ct(6,5,16,10,9,20,"#7a9a2a",1),ct(7,6,18,9,8,21,"#2b2413"),ct(6,5,1,10,9,4,a,1);for(let W of[-1,1])ct(8+W*6-1,8,8,8+W*6+1,10,12,"#ffd23f",1);let Lt=new ur().grid(L,.083,[8,5,8]);Lt.m=null;for(let W=0;W<5;W++){let dt=W*po/5;Lt.box(Math.cos(dt)*.145,.585,-.23+Math.sin(dt)*.145,.135,.06,.135,"#ffd23f")}return Lt.box(0,.6,-.23,.105,.08,.105,"#f08a2c"),Lt.geo()})(),e.block,d);o.add(d),u.castShadow=!0;let f=n(new ur().box(0,-.045,0,.09,.09,.13,"#f4f7b0").geo(),e.block);f.castShadow=!1;let x=(()=>{let L=new wi(.5,44,30),U=L.attributes.position,T=[],ct=new ue(11681710),Lt=new ue(16757998),W=new ue;for(let dt=0;dt<U.count;dt++){let _t=U.getX(dt),Dt=U.getY(dt),pt=U.getZ(dt),it=qn(-Dt,-.1,.5);W.copy(ct).lerp(Lt,kc(fp((Dt+.5)*1.02,0,1))),T.push(W.r,W.g,W.b),_t*=1+.2*it,pt*=1+.2*it,Dt=Dt<-.2?-.2+(Dt+.2)*.12:Dt,U.setXYZ(dt,_t,Dt+.236,pt)}return L.setAttribute("color",new Ae(T,3)),L.computeVertexNormals(),L})(),M=-.8,m=new Ui(1,1,1),g=[.64,.4].map(L=>{let U=new xn,T=new xn;i.add(U),n(x,e.slime,U).castShadow=!1,U.add(T),T.rotation.y=M;let ct=(Lt,W,dt,_t,Dt,pt,it)=>{let Mt=n(m,Lt,T,W,dt,_t);Mt.scale.set(Dt,pt,it),Mt.castShadow=!1};for(let Lt of[-1,1])ct(e.ink,Lt*.15,.4,.455,.095,.17,.08),ct(e.glint,Lt*.15-.02,.445,.5,.042,.052,.012);return ct(e.ink,0,.265,.515,.08,.034,.05),{g:U,face:T,s:L}}),y=Array.from({length:7},(L,U)=>{let T=n(new wi(1,16,10),e.goo);return T.castShadow=!1,T.userData={a:Gs(U,3),b:Gs(U,5),s:.045+.045*Gs(U,9)},T}),w=new F,E=new hi;function P(L,U,T,ct,Lt,W=0){let dt=Math.sin(L*1.3)*.03*U-T*.16-ct*.1,_t=.86*(1-T*.06),Dt=it=>dt*(it/.86)**2-.09*(1-it/.86);h.forEach((it,Mt)=>{let st=Mt/7*_t;it.position.set(Dt(st),st,0),it.rotation.z=-dt*(Mt/7)*1.2}),d.position.set(Dt(_t),_t,0);let pt=Math.atan2(_t-.18+.78-.55,Lt-d.position.x);E.set(Dn(pt*.62-T*.3+ct*.16,.1,W),Math.PI/2-.42-W*.72,W*.1*Math.sin(L*2.1),"YXZ"),d.quaternion.setFromEuler(E),u.scale.set(1+T*.13-ct*.07,1+T*.13-ct*.07,1-T*.1+ct*.12),c.forEach((it,Mt)=>{it.rotation.x=Math.sin(L*1.1+Mt*1.7)*.035*U+ct*.05}),w.set(0,.17,1.06).applyQuaternion(d.quaternion).add(d.position).add(o.position)}let S=(L,U,T,ct,Lt)=>{f.visible=L>0&&L<1,f.visible&&(f.position.set(Dn(w.x,T,L),Dn(w.y,ct,L)+Math.sin(Math.PI*L)*.14,Dn(w.z,Lt,L)),f.rotation.set(U*9,1.1,U*5))},p=6.4,b=3.1,k=.4,C=2,z=4;function q(L,U=1,T=0){let ct=(L%p+p)%p,Lt=b+k,W=kc(qn(ct,b-.75,b-.08))*(1-Pu(qn(ct,b-.06,b+.05))),dt=ct>b?Math.exp(-5.5*(ct-b))*Math.cos((ct-b)*16):0,_t=Math.max(C+.5,z*.62),Dt=ct<Lt?qn(ct,0,Lt):0,pt=tt=>tt-.045*Math.sin(tt*po),it=ct<Lt?Dn(_t,C,pt(Dt*4)/4):Dn(C,_t,Pu(qn(ct,Lt,Lt+.62))),Mt=ct<Lt?.5-.5*Math.cos(Dt*4*po):0,st=ct>Lt?Math.exp(-4.2*(ct-Lt))*Math.sin((ct-Lt)*19):0,bt=ct>Lt?Math.sin(Math.PI*qn(ct,Lt,Lt+.62))*.28:0;g.forEach((tt,xt)=>{let mt=xt?Math.min(z-.26,_t+.82+.1*Math.sin(L*.9)):it,St=(xt?.06*Math.sin(L*3.1):.12*Mt+.34*st)-.1*T;tt.g.position.set(mt,xt?0:bt,xt?-.14:.12),tt.g.scale.set(tt.s*(1+St),tt.s*(1-St),tt.s*(1+St*.6)),tt.face.rotation.y=Dn(M,-.12,T)}),P(L,U,W,dt,it,T*(1-W)*(ct>b&&ct<Lt+.4?0:1)),S(qn(ct,b,Lt),L,C-.12,.26,.2);let $t=(ct-Lt+p)%p;y.forEach(tt=>{let{a:xt,b:mt,s:St}=tt.userData,Et=.34+.2*mt,Ht=C+.05,nt=Ht+(xt-.35)*.95,qt=.12+(mt-.45)*.55,Ot=qn($t,0,Et),H=1-qn($t,2.2+1.6*xt,3.4+1.8*xt);tt.visible=H>.02;let A=Ot<1?0:1;tt.position.set(Dn(Ht,nt,Ot),A?St*.16*H:Dn(.22,0,Ot)+Math.sin(Math.PI*Ot)*(.3+.25*xt),Dn(.12,qt,Ot)),tt.scale.set(St*(A?1.55:1)*Math.sqrt(H),St*(A?.26:1)*H,St*(A?1.45:1)*Math.sqrt(H))})}let O=.42,Z=.56,B=1.18,X=null;function J(L,U){let T=g[0];X||(X={p:T.g.position.clone(),r:T.face.rotation.y});let ct=X.p,Lt=kc(qn(L,.02,O-.05))*(1-Pu(qn(L,O-.03,O+.05))),W=L>O?Math.exp(-5.5*(L-O))*Math.cos((L-O)*16):0,dt=kc(qn(L,.04,.34));P(L,1,Lt*1.25,W,ct.x),S(qn(L,O,Z),L,ct.x-.12,.26,ct.z);let _t=qn(L,Z,B),Dt=_t*_t*(3-2*_t)*.35+_t*_t*_t*.65,pt=L>B?Math.exp(-7*(L-B))*Math.cos((L-B)*26):0,it=Dn(T.s,U.s,Dt),Mt=.33,st=Dn(ct.y+Mt*T.s,U.y,Dt)+Math.sin(Math.PI*_t)*(1-_t)*.9,bt=L<Z?.26*dt:0,$t=Dn(1,.2,qn(_t,.8,1));T.g.position.set(Dn(ct.x,U.x,Dt),st-Mt*it*(1-bt),Dn(ct.z,U.z,Dt)),T.g.scale.set(it*(1+bt+pt*.1),it*(1-bt-pt*.08),it*$t),T.g.rotation.z=Math.sin(_t*Math.PI)*-.5,T.face.rotation.y=Dn(X.r,0,qn(L,.05,Z+.25));let tt=Dn(1,U.face,qn(_t,.35,1));T.face.scale.set(tt,tt,1),T.face.position.set(0,Mt*(1-tt),0),y.forEach(xt=>{let{a:mt,b:St,s:Et}=xt.userData,Ht=L-Z;xt.visible=Ht>0&&Ht<.7,xt.visible&&(xt.position.set(ct.x+(mt-.3)*2.6*Ht,.3+(1.4+1.6*St)*Ht-4.6*Ht*Ht,ct.z+(St-.2)*2.2*Ht),xt.scale.setScalar(Et*(1-Ht/.7)))})}function rt(){X=null;let L=g[0];L.g.rotation.z=0,L.face.scale.set(1,1,1),L.face.position.set(0,0,0)}return{all:i,at:q,leap:J,home:rt,STUCK:B,wear(L,U){e.block.color.setScalar(Dn(1,2.3,U)),e.glaze.color.set(3116166).multiplyScalar(Dn(1,1.5,U));for(let T of["glaze","slime","goo"])e[T].envMap=L;e.glaze.envMapIntensity=.7,e.slime.envMapIntensity=e.goo.envMapIntensity=.8,e.slime.emissiveIntensity=Dn(.3,.46,U)},reach(L){z=L},shadow:()=>g.map(L=>({x:L.g.position.x,y:L.g.position.y,z:L.g.position.z,r:L.s})),shown(L){f.visible=L;for(let U of y)U.visible=L}}}var on=16,Iu=2.6,go=5.2,Ss=.55,Gn=vi.lerp,ss=vi.clamp,wn={io:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,out:i=>1-Math.pow(1-i,3),in:i=>i*i*i,sine:i=>.5-.5*Math.cos(Math.PI*i)},dn=(i,t,e)=>ss((i-t)/(e-t),0,1),es=()=>new Promise(i=>setTimeout(i));function ns(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ni(s);return n||(r.colorSpace=jn),r.anisotropy=8,r}function xo(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ai(i,t,e,n){i.save(),i.shadowColor=`rgba(0,0,0,${e})`,i.shadowBlur=t,i.shadowOffsetX=4e3,i.fillStyle="#000",i.translate(-4e3,0),i.beginPath(),n(i),i.fill(),i.restore()}function mp(i,t,e,n=e){let s=new xs,r=i/2;return s.moveTo(-r+n,0),s.lineTo(r-n,0),n&&s.absarc(r-n,n,n,-Math.PI/2,0),s.lineTo(r,t-e),e&&s.absarc(r-e,t-e,e,0,Math.PI/2),s.lineTo(-r+e,t),e&&s.absarc(-r+e,t-e,e,Math.PI/2,Math.PI),s.lineTo(-r,n),n&&s.absarc(-r+n,n,n,Math.PI,Math.PI*1.5),s}var Lu=(i,t,e=.03,n=10)=>{let s=new er(i,{depth:Math.max(.001,t-2*e),bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:3,curveSegments:n});return s.translate(0,0,e),s},is=(i,t,e,n=.03)=>{let s=Lu(mp(i,t,Math.min(n*1.4,t/2-.001,i/2-.001)),e,n,4);return s.translate(0,-t/2,-e/2),s};function Yv(i,t){let e=(l,c)=>{let h=0;for(;h<l.length-2&&c>=l[h+1];)h++;return[h,ss((c-l[h])/(l[h+1]-l[h]),0,1)]},[n,s]=e(zi.wide,i),[r,a]=e(zi.high,t),o=(l,c)=>zi.box[l][c];return[0,1,2].map(l=>Gn(Gn(o(n,r)[l],o(n,r+1)[l],a),Gn(o(n+1,r)[l],o(n+1,r+1)[l],a),s))}async function lS({room:i,up:t,lit:e,weekday:n,leave:s,near:r,appDark:a}){let o=I=>i.querySelector(I),l=document.documentElement,c=()=>i.clientWidth>=50&&innerHeight>=50,h=async()=>{for(;!c();)await new Promise(I=>setTimeout(I,200))};await h();let d=Math.min(innerWidth,innerHeight)<600,u=document.createElement("canvas");u.className="built",u.setAttribute("aria-hidden","true");let f=u.getContext("webgl2",{antialias:!0,alpha:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!0});if(!f)return null;let x=new Rc({canvas:u,context:f,antialias:!0});x.outputColorSpace=jn,x.toneMapping=Ka,x.toneMappingExposure=1,x.shadowMap.enabled=!0,x.shadowMap.type=ir,x.shadowMap.autoUpdate=!1;let M=Math.min(devicePixelRatio||1,2),m=new fs,g=new ti(30,1,1,900),y=[new ue("#f9d06a"),new ue("#4d5080")],w=[new ue("#ffffff"),new ue("#c9b3b0")],E=[new ue("#fff8ea"),new ue("#a9aed0")],P=ns(256,256,(I,V,Y)=>{let jt=xo(7);I.fillStyle="#808080",I.fillRect(0,0,V,Y);for(let zt=0;zt<900;zt++){let Jt=jt()*V,he=jt()*Y,Re=4+jt()*16,we=jt()<.5?0:255;for(let de of[-V,0,V])for(let fe of[-Y,0,Y]){if(Jt+de<-20||Jt+de>V+20||he+fe<-20||he+fe>Y+20)continue;let me=I.createRadialGradient(Jt+de,he+fe,0,Jt+de,he+fe,Re);me.addColorStop(0,`rgba(${we},${we},${we},.10)`),me.addColorStop(1,`rgba(${we},${we},${we},0)`),I.fillStyle=me,I.fillRect(Jt+de-Re,he+fe-Re,2*Re,2*Re)}}},!0);P.wrapS=P.wrapT=Ks,P.repeat.set(.3,.3);let S=ns(1024,256,(I,V,Y)=>{let jt=xo(3);I.fillStyle="#b87446",I.fillRect(0,0,V,Y);for(let zt=0;zt<260;zt++){let Jt=jt()*Y,he=.03+jt()*.1,Re=jt()<.6;I.strokeStyle=Re?`rgba(94,48,22,${he})`:`rgba(236,176,120,${he})`,I.lineWidth=.6+jt()*2.6,I.beginPath();let we=jt()*9,de=1+jt()*2|0;for(let fe=0;fe<=V;fe+=16)I.lineTo(fe,Jt+Math.sin(fe/V*Math.PI*2*de+we)*(1+we*.5));I.stroke()}for(let zt=0;zt<4;zt++){let Jt=(zt+.3+jt()*.4)*V/4,he=jt()*Y;for(let Re=7;Re>0;Re--)I.strokeStyle=`rgba(80,38,16,${.05+.03*(7-Re)})`,I.lineWidth=1.4,I.beginPath(),I.ellipse(Jt,he,Re*5.5,Re*1.9,0,0,7),I.stroke()}});S.wrapS=S.wrapT=Ks;let p={wall:new Hn({color:y[0].clone(),roughness:.96,bumpMap:P,bumpScale:1.1,dithering:!0}),paint:new Hn({color:E[0].clone(),roughness:.5,dithering:!0}),wood:new Hn({color:16777215,map:S,roughness:.55,dithering:!0}),dark:new Hn({color:5911841,roughness:.6}),brass:Lc(new Hn({color:Jf,metalness:1,roughness:.32})),steel:Lc(new Hn({color:11187388,metalness:1,roughness:.3})),steelDark:Lc(new Hn({color:4871001,metalness:1,roughness:.38})),globe:new Hn({color:15788248,roughness:.18,emissive:16757854,emissiveIntensity:0}),plate:new Hn({color:16775402,roughness:.45,emissive:12170456,emissiveIntensity:0}),rocker:new Hn({color:7029544,roughness:.4,emissive:16758629,emissiveIntensity:0})},b=(I,V=0)=>new Di({map:I,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2-V,polygonOffsetUnits:-2-V}),k=new qa(16777215,16777215,1),C=new Yr(16777215,1),z=new Yr(16777215,1),q=new Ja(16754002,0,0,2);C.castShadow=!0,C.shadow.mapSize.set(d?1024:2048,d?1024:2048),C.shadow.radius=3,C.shadow.bias=-6e-4,C.shadow.normalBias=d?.05:.03,q.castShadow=!d,q.shadow.mapSize.set(512,512),q.shadow.radius=6,q.shadow.bias=-.004,q.shadow.autoUpdate=!1,q.shadow.camera.near=.3,q.shadow.camera.far=16,m.add(k,C,C.target,z,z.target,q);function O(I,V){let Y=new fs,jt=(Re,we)=>new Di({color:new ue(Re).multiplyScalar(we),side:Xn}),zt=(Re,we,de,fe,me,ye,tn)=>{let ge=new Oe(new _n(Re,we),jt(ye,tn));ge.position.set(de*V,fe,me),ge.lookAt(0,0,0),Y.add(ge)};if(Y.add(new Oe(new wi(20,24,16),new an({side:Un,uniforms:{a:{value:new ue(I?3882868:11899748)},b:{value:new ue(I?1708558:4862492)}},vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b; void main(){ float h=smoothstep(-.55,.75,p.y+.18*p.x); gl_FragColor=vec4(mix(b,a,h)*(p.z>0.?.62:1.),1.); }"}))),I)zt(4.2,4.4,.4,1.6,8,"#ffb877",1.8),zt(1.4,1.4,6,.2,4,"#ffc07a",40),zt(2.4,8,-6.4,2,7,"#7f98ee",2.4),zt(8,3,1,9.5,5,"#ffb978",1.9),zt(9,1.2,0,-7,7,"#6b3b1e",.7);else{for(let Re of[-1.45,1.45])for(let we of[-1.9,1.9])zt(2.7,3.6,-5+Re,3.6+we,8,"#fffaf2",3.6);zt(.45,9,2.6,3,8.5,"#fff4dc",2.8),zt(1.1,9,7.5,2,5,"#fff4dc",3.6),zt(8,3.4,-1.5,9.5,5,"#fff8ea",3.6),zt(6,.6,1.5,8.2,8.2,"#ffffff",3.2),zt(12,2.4,0,-7.5,7,"#e8b878",1.1),zt(.7,8,-10,1,1,"#ffffff",6)}let Jt=new zs(x),he=Jt.fromScene(Y,.012).texture;return Jt.dispose(),Y.traverse(Re=>{Re.geometry?.dispose(),Re.material?.dispose()}),he}await h();let Z=o(".medal").getBoundingClientRect().left<innerWidth/2?1:-1,B=[];for(let I of[!1,!0])await es(),B.push(O(I,Z));zi.font&&await new FontFace("Minted",`url(${t}${zi.font})`).load().then(I=>document.fonts.add(I),()=>{});let X=await jf(x,{...zi.weeks[n%zi.weeks.length],won:zi.won},es);m.add(X.pivot),await es();let J=pp();m.add(J.all),await es();let rt=await op({R:x,small:d,breathe:es});m.add(rt.all),await es();let L=new an({transparent:!0,depthWrite:!1,side:Xn,blending:Ei,uniforms:{tint:{value:new ue}},vertexShader:"varying vec3 n,p; varying vec2 u; void main(){ u=uv; vec4 w=modelMatrix*vec4(position,1.); p=cameraPosition-w.xyz; n=mat3(modelMatrix)*vec3(0.,0.,1.); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 n,p; varying vec2 u; uniform vec3 tint; void main(){ float f=pow(1.-abs(dot(normalize(n),normalize(p))),2.2), s=u.x*.9+u.y, b=smoothstep(.62,.66,s)*(1.-smoothstep(.98,1.02,s))+.6*smoothstep(1.08,1.10,s)*(1.-smoothstep(1.17,1.19,s)); gl_FragColor=vec4(tint*(b*(.045+f*.3)+f*.13),1.); }"}),U=null,T=null;function ct(){let I=Vn=>{let hn=0,Ue=0,en=Vn;for(;en&&en!==i;)hn+=en.offsetLeft,Ue+=en.offsetTop,en=en.offsetParent;return{x:hn,y:Ue,w:Vn.offsetWidth,h:Vn.offsetHeight}},V=i.clientWidth,Y=i.offsetHeight,jt=I(o(".window")),zt=I(o(".sill")),Jt=I(o(".medal")),he=I(o(".postcard")),Re=I(o(".switch")),we=I(o(".pot")),de=I(o(".sill.low")),fe=jt.w/go,me=zt.y,ye=me-Iu*fe,tn=zt.h*.6/fe,ge=on*tn/(Iu+tn),Pe=zt.h*.4/fe*(on-ge)/on,ci=(Vn,hn=0)=>(Vn-V/2)/fe*(on-hn)/on,Rn=(Vn,hn=0)=>(ye-Vn)/fe*(on-hn)/on,Jn=(Vn,hn=0)=>Vn/fe*(on-hn)/on;return{pt:we,low:Rn(Y)-5,step:de.h?de:null,W:V,H:Y,k:fe,eye:ye,win:jt,sill:zt,med:Jt,pic:he,sw:Re,depth:ge,thick:Pe,X:ci,Y:Rn,S:Jn,wide:V/fe+9,high:Rn(0)+5}}function Lt(I){I.traverse(V=>{V.geometry?.dispose(),V.userData.own&&(V.material.map?.dispose(),V.material.dispose())}),m.remove(I)}function W(I){return I.userData.own=!0,I}function dt(){U&&Lt(U),U=new xn,m.add(U),T=ct();let{X:I,Y:V,S:Y,win:jt,pic:zt,sw:Jt,med:he,depth:Re,thick:we}=T,de=(Me,Ee,Xt=0,ie=0,xe=0,Ze=!0,Be=!0,Ve=U)=>{let Xe=new Oe(Me,Ee);return Xe.position.set(Xt,ie,xe),Xe.castShadow=Ze,Xe.receiveShadow=Be,Ve.add(Xe),Xe},fe=I(jt.x+jt.w/2),me=Y(jt.h),ye=-Iu,tn=.17,ge=go-2*tn,Pe=me-tn,ci=I(he.x+he.w/2)<fe?-1:1;T.wx=fe,T.base=ye,T.side=ci,T.pane={x:fe,y:ye,w:ge,h:Pe};let Rn=new xs;Rn.moveTo(-T.wide/2,T.low),Rn.lineTo(T.wide/2,T.low),Rn.lineTo(T.wide/2,T.high),Rn.lineTo(-T.wide/2,T.high),Rn.closePath();let Jn=new Ls;Jn.moveTo(fe-ge/2,ye-.03),Jn.lineTo(fe-ge/2,ye+Pe),Jn.lineTo(fe+ge/2,ye+Pe),Jn.lineTo(fe+ge/2,ye-.03),Jn.closePath(),Rn.holes.push(Jn);let Vn=new er(Rn,{depth:Ss,bevelEnabled:!1});Vn.translate(0,0,-Ss),de(Vn,p.wall);let hn=new xs,Ue=go/2,en=.16;hn.moveTo(-Ue,0),hn.lineTo(-Ue,me-en),hn.absarc(-Ue+en,me-en,en,Math.PI,Math.PI/2,!0),hn.lineTo(Ue-en,me),hn.absarc(Ue-en,me-en,en,Math.PI/2,0,!0),hn.lineTo(Ue,0),hn.lineTo(ge/2,0),hn.lineTo(ge/2,Pe),hn.lineTo(-ge/2,Pe),hn.lineTo(-ge/2,0),hn.closePath(),de(Lu(hn,.16,.035),p.paint,fe,ye,0),T.leaves=[-1,1].map(Me=>{let Ee=new xn,Xt=ge/2-.004,ie=(Ze,Be,Ve,Xe,Ge=.14)=>de(is(Ze,Be,Ge,.02),p.paint,-Me*Ve,Xe,0,!0,!0,Ee);Ee.position.set(fe+Me*ge/2,ye,-.3),U.add(Ee),Ee.userData.s=Me,ie(.1,Pe,.05,Pe/2),ie(.065,Pe,Xt-.0325,Pe/2),ie(Xt,.1,Xt/2,Pe-.05),ie(Xt,.13,Xt/2,.065),ie(Xt,.12,Xt/2,Pe*.73);let xe=de(new _n(Xt,Pe),L,-Me*Xt/2,Pe/2,0,!1,!1,Ee);return xe.renderOrder=0,Me>0&&(T.latch=de(is(.05,.34,.05,.018),p.brass,-Xt+.034,Pe*.34,.1,!0,!0,Ee),de(is(.09,.12,.03,.012),p.brass,-Xt+.034,Pe*.34,.075,!1,!0,Ee)),Ee});for(let Me of[-1,1])de(is(.05,Pe,Ss,.01),p.paint,fe+Me*(ge/2-.024),ye+Pe/2,-Ss/2);de(is(ge,.05,Ss,.01),p.paint,fe,ye+Pe-.024,-Ss/2),rt.lay({wx:fe,base:ye,pane:T.pane,k:T.k,view:{w:T.W,h:innerHeight}});let Wn=(Me,Ee,Xt)=>{let ie=new xs,xe=Math.min(.07,Ee/2.2),Ze=-Ee;ie.moveTo(-Ss,0),ie.lineTo(Me-xe,0),ie.absarc(Me-xe,-xe,xe,Math.PI/2,0,!0),ie.lineTo(Me,Ze+xe),ie.absarc(Me-xe,Ze+xe,xe,0,-Math.PI/2,!0),ie.lineTo(-Ss,Ze),ie.closePath();let Be=new er(ie,{depth:T.wide,bevelEnabled:!1,curveSegments:6});Be.rotateY(-Math.PI/2),Be.translate(T.wide/2,0,0);let Ve=Be.attributes.position,Xe=Be.attributes.uv;for(let Ge=0;Ge<Ve.count;Ge++)Xe.setXY(Ge,Ve.getX(Ge)/7.5,(Ve.getZ(Ge)-Ve.getY(Ge))/1.9);Xe.needsUpdate=!0,de(Be,p.wood,0,Xt,0)};Wn(Re,we,ye);{let Me=Re,Ee=ye;if(T.step){let Ge=T.step,$n=Ge.h*.6/T.k,Ws=(Ge.y-T.eye)/T.k;Me=on*$n/(Ws+$n),Ee=V(Ge.y),Wn(Me,Ge.h*.4/T.k*(on-Me)/on,Ee)}let Xt=Me*.56,ie=Y(T.pt.h,Xt)/2.3,xe=I(T.pt.x+T.pt.w*.4,Xt);J.all.position.set(xe,Ee,Xt),J.all.scale.setScalar(ie);let Ze=(I(T.W-Math.max(12,T.W-T.pic.x-T.pic.w),Xt)-xe)/ie;J.reach(Ze),T.pot={x:xe,y:Ee,z:Xt,u:ie,d:Me,reach:Ze,mid:new F(I(T.pt.x+T.pt.w/2,Xt),V(T.pt.y+T.pt.h/2,Xt),Xt)};let Be=9*ie,Ve=W(new Oe(new _n(Be,Me),b(ns(512,128,(Ge,$n,Ws)=>{let si=$n/Be,as=Ws/Me;if(T.step){let yo=Ge.createLinearGradient(0,0,0,Ws*.5);yo.addColorStop(0,"rgba(50,20,0,.30)"),yo.addColorStop(1,"rgba(50,20,0,0)")}Ai(Ge,.3*ie*as,.62,yo=>yo.ellipse($n/2-3*ie*si,Xt*as,.5*ie*si,.34*ie*as,0,0,7))}))));Ve.rotation.x=-Math.PI/2,Ve.position.set(xe+3*ie,Ee+.005,Me/2),Ve.renderOrder=1,U.add(Ve);let Xe=W(new Oe(new _n(4.6*ie,4.4*ie),b(ns(138,132,(Ge,$n,Ws)=>{let si=$n/4.6;Ai(Ge,13,.24,as=>as.rect(1.78*si,2.72*si,1*si,.86*si)),Ai(Ge,16,.17,as=>as.ellipse(2.62*si,2.12*si,.74*si,.46*si,.2,0,7))}),1)));Xe.position.set(xe+.3*ie,Ee+1.35*ie,.007),Xe.renderOrder=2,U.add(Xe),T.blobs=J.shadow().map(Ge=>{let $n=W(new Oe(new _n(1,1),b(ns(64,64,(Ws,si)=>Ai(Ws,9,.6,as=>as.arc(si/2,si/2,si*.26,0,7))))));return $n.rotation.x=-Math.PI/2,$n.renderOrder=2,U.add($n),$n})}if(Jt.w){let Me=Y(Jt.w-8),Ee=Y(Jt.h-2),Xt=I(Jt.x+Jt.w/2),ie=V(Jt.y+Jt.h/2);de(is(Me,Ee,.09,.03),p.plate,Xt,ie,.045),T.rock=de(is(Me*.42,Ee*.56,.12,.025),p.rocker,Xt,ie,.1)}{let Me=Y(zt.w),Ee=Y(zt.h),Xt=new xn;Xt.position.set(I(zt.x+zt.w/2),V(zt.y+zt.h/2),0),U.add(Xt);let ie=mp(Me,Ee,.06,.06),xe=.17,Ze=new Ls;Ze.moveTo(-Me/2+xe,xe),Ze.lineTo(-Me/2+xe,Ee-xe),Ze.lineTo(Me/2-xe,Ee-xe),Ze.lineTo(Me/2-xe,xe),Ze.closePath(),ie.holes.push(Ze),de(Lu(ie,.46,.035),p.wood,0,-Ee/2,0,!0,!0,Xt).geometry.attributes.uv.array.forEach((Be,Ve,Xe)=>Xe[Ve]=Be*.16),T.photo={x:I(zt.x+zt.w/2),y:V(zt.y+zt.h/2),w:Me-xe,h:Ee-xe,ow:Me-2*xe,oh:Ee-2*xe},Pt.fit(Me-xe,Ee-xe),de(new _n(Me-xe,Ee-xe),Pt.glass,0,0,.03,!1,!1,Xt)}{let Me=Re*.6,Ee=Y(he.w,Me),Xt=I(he.x+he.w/2,Me),ie=Ee*.476;T.stand={x:Xt,z:Me,r:ie};let xe=new xn;xe.position.set(Xt,ye,Me),U.add(xe);let Ze=.17*ie,Be=.11*ie;de(is(1.5*ie,Ze,.62*ie,.03),p.wood,0,Be+Ze/2,0,!0,!0,xe).geometry.attributes.uv.array.forEach((Ve,Xe,Ge)=>Ge[Xe]=Ve*.22);for(let Ve of[-1,1]){de(is(.2*ie,Be+.02,.5*ie,.02),p.dark,Ve*.55*ie,Be/2,0,!0,!0,xe);let Xe=de(is(.13*ie,1.15*ie,.09*ie,.02),p.dark,Ve*.34*ie,Be+.62*ie,-.24*ie,!0,!0,xe);Xe.rotation.x=-.2,Xe.rotation.z=Ve*.14}T.cast=W(new Oe(new _n(4*ie,4*ie),b(ns(128,128,(Ve,Xe)=>{Ai(Ve,26,.42,Ge=>Ge.arc(Xe/2,Xe/2,Xe*.235,0,7)),Ai(Ve,10,.22,Ge=>Ge.arc(Xe/2,Xe/2,Xe*.225,0,7))}),1))),T.cast.position.set(Xt*on/(on-Me)*.985,ye+Be+ie*.86,.006),T.cast.renderOrder=2,U.add(T.cast),X.pivot.scale.setScalar(ie),T.rest=new F(Xt,ye+Be+Ze*.62+ie*.985,Me+.03),T.lean=-.12}{let Me=Re*.5,Ee=ci<0?he.x+he.w:he.x,Xt=ci<0?jt.x:jt.x+jt.w,ie=Math.abs(Xt-Ee)/T.k,xe=(Ee+Xt)/2-(ie<.8?ci*-0+ci*(.34-ie/2)*T.k*-1:0),Ze=.27,Be=I(xe,Me),Ve=new xn;Ve.position.set(Be,ye,Me),U.add(Ve);let Xe=[[0,0],[.2,0],[.215,.015],[.215,.05],[.19,.07],[.075,.085],[.055,.11],[.055,.2],[.09,.225],[.12,.25],[.12,.27],[0,.27]].map(([Ge,$n])=>new wt(Ge,$n));de(new $i(Xe,40),p.brass,0,0,0,!0,!0,Ve),T.globe=de(new wi(Ze,40,28),p.globe,0,.25+Ze*.94,0,!1,!1,Ve),T.lamp=new F(Be,ye+.25+Ze*.94,Me),T.glow=W(new Ra(new kr({map:_t,color:16753229,blending:Ei,transparent:!0,depthWrite:!1,opacity:0}))),T.glow.userData.own=!1,T.glow.scale.setScalar(5.2),T.glow.position.copy(T.lamp).z+=.3,U.add(T.glow)}Dt(de),it(),C.target.position.set(fe+ci*1.4,ye+.4,.6),C.target.updateMatrixWorld();let Cn=C.shadow.camera,Pn=Math.max(4.6,Math.abs(T.stand.x-fe)+2);Cn.left=-Pn,Cn.right=Pn,Cn.top=5,Cn.bottom=-4,Cn.near=1,Cn.far=34,Cn.updateProjectionMatrix(),z.target.position.set(0,ye+1,0),z.target.updateMatrixWorld(),z.position.set(-ci*4.5,5,9),q.position.copy(T.lamp)}let _t=ns(128,128,(I,V)=>{let Y=I.createRadialGradient(V/2,V/2,0,V/2,V/2,V/2);Y.addColorStop(0,"rgba(255,255,255,.5)"),Y.addColorStop(.16,"rgba(255,255,255,.26)"),Y.addColorStop(.4,"rgba(255,255,255,.08)"),Y.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=Y,I.fillRect(0,0,V,V)});function Dt(){let{W:I,H:V,k:Y,X:jt,Y:zt,win:Jt,sill:he,pic:Re,sw:we,med:de,depth:fe,wx:me,base:ye,stand:tn}=T,ge=Math.min(.5,700/Math.max(I,V)),Pe=3*Y,ci=ns(Math.ceil((I+2*Pe)*ge),Math.ceil((V+2*Pe)*ge),(Ue,en,Wn)=>{Ue.setTransform(1,0,0,1,0,0);let Cn=(ie,xe,Ze,Be=0)=>Ve=>Ve.rect((ie.x+Pe+xe-Be)*ge,(ie.y+Pe+Ze-Be)*ge,(ie.w+2*Be)*ge,(ie.h+2*Be)*ge);Ai(Ue,26*Y/100*ge*2,.3,Cn(Jt,0,.05*Y,.03*Y)),Ai(Ue,60*Y/100*ge*2,.16,Cn(Jt,0,.16*Y,.1*Y)),Ai(Ue,20*Y/100*ge*2,.42,Cn(Re,.03*Y,.1*Y)),Ai(Ue,60*Y/100*ge*2,.24,Cn(Re,.08*Y,.3*Y)),we.w&&Ai(Ue,8*Y/100*ge*2,.4,Cn({x:we.x+4,y:we.y+1,w:we.w-8,h:we.h-2},.01*Y,.04*Y));let Pn=(he.y+Pe)*ge,Me=(he.y+he.h*.5+Pe)*ge,Ee=Y*ge,Xt=Ue.createLinearGradient(0,Pn-Ee*.6,0,Pn);if(Xt.addColorStop(0,"rgba(60,25,0,0)"),Xt.addColorStop(1,"rgba(60,25,0,.26)"),Ue.fillStyle=Xt,Ue.fillRect(0,Pn-Ee*.6,en,Ee*.6),Xt=Ue.createLinearGradient(0,Me,0,Me+Ee*2.6),Xt.addColorStop(0,"rgba(58,24,0,.50)"),Xt.addColorStop(.22,"rgba(58,24,0,.27)"),Xt.addColorStop(1,"rgba(58,24,0,.05)"),Ue.fillStyle=Xt,Ue.fillRect(0,Pn,en,Wn-Pn),T.step){let ie=(T.step.y+Pe)*ge,xe=(T.step.y+T.step.h*.5+Pe)*ge;Xt=Ue.createLinearGradient(0,xe,0,xe+Ee*2.2),Xt.addColorStop(0,"rgba(58,24,0,.42)"),Xt.addColorStop(.25,"rgba(58,24,0,.2)"),Xt.addColorStop(1,"rgba(58,24,0,0)"),Ue.fillStyle=Xt,Ue.fillRect(0,ie,en,Wn-ie)}Xt=Ue.createRadialGradient(en*.5,(T.eye+Pe)*ge,Math.min(en,Wn)*.42,en*.5,(T.eye+Pe)*ge,Math.hypot(en,Wn)*.62),Xt.addColorStop(0,"rgba(70,28,0,0)"),Xt.addColorStop(1,"rgba(70,28,0,.24)"),Ue.fillStyle=Xt,Ue.fillRect(0,0,en,Wn),Ue.clearRect((Jt.x+Pe+.17*Y)*ge,(Jt.y+Pe+.17*Y)*ge,(Jt.w-.34*Y)*ge,(Jt.h-.17*Y)*ge)}),Rn=W(new Oe(new _n((I+2*Pe)/Y,(V+2*Pe)/Y),b(ci)));Rn.position.set(0,(zt(-Pe)+zt(V+Pe))/2,.003),Rn.renderOrder=1,U.add(Rn),T.shade=Rn;let Jn=I/Y+2,Vn=ns(1024,128,(Ue,en,Wn)=>{let Cn=en/Jn,Pn=Wn/fe,Me=(Xt,ie,xe,Ze,Be,Ve)=>Ai(Ue,Be*Pn,Ve,Xe=>Xe.ellipse((Xt+Jn/2)*Cn,ie*Pn,xe*Cn,Ze*Pn,0,0,7)),Ee=Ue.createLinearGradient(0,0,0,Wn*.5);Ee.addColorStop(0,"rgba(50,20,0,.42)"),Ee.addColorStop(1,"rgba(50,20,0,0)"),Ue.fillStyle=Ee,Ue.fillRect(0,0,(me-go/2+Jn/2)*Cn,Wn*.5),Ue.fillRect((me+go/2+Jn/2)*Cn,0,en,Wn*.5),Me(tn.x,tn.z,.8*tn.r,.36*tn.r,.24,.6),Me(T.lamp.x,T.lamp.z,.24,.24,.16,.55)}),hn=W(new Oe(new _n(Jn,fe),b(Vn)));hn.rotation.x=-Math.PI/2,hn.position.set(0,ye+.004,fe/2),hn.renderOrder=1,U.add(hn)}let pt=new an({transparent:!0,depthWrite:!1,blending:Ei,toneMapped:!1,uniforms:{pane:{value:new $e},cross:{value:0},ray:{value:new F},tint:{value:new ue("#ffe7ae")},power:{value:0},deep:{value:2.6}},vertexShader:"varying vec3 w; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:`varying vec3 w; uniform vec4 pane; uniform float cross,power,deep; uniform vec3 ray,tint;
      float slot(float v,float a,float b,float s){ return smoothstep(a-s,a+s,v)*(1.-smoothstep(b-s,b+s,v)); }
      void main(){ vec3 d=normalize(w-cameraPosition); d/=-d.z; float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), sum=0.;
        for(int i=0;i<12;i++){ float t=(float(i)+n)/12.*deep-(deep-w.z); vec3 p=w+d*t; vec3 o=p-ray*(p.z/ray.z); float s=.05+p.z*.10; vec2 q=o.xy-pane.xy;
          float x=slot(q.x,-pane.z*.5+.1,-.06,s)+slot(q.x,.06,pane.z*.5-.1,s), y=slot(q.y,.13,cross-.06,s)+slot(q.y,cross+.06,pane.w-.1,s); sum+=x*y*smoothstep(.1,1.,p.z)*(1.-smoothstep(1.3,2.6,p.z))*exp(-p.z*.15); }
        gl_FragColor=vec4(tint*(sum/12.*power+(n-.5)/255.),1.); }`.replaceAll("cross","bar_")});pt.uniforms.bar_=pt.uniforms.cross,delete pt.uniforms.cross;function it(){let I=W(new Oe(new _n(T.wide,T.high-T.low),pt));I.userData.own=!1,I.position.set(0,(T.high+T.low)/2,T.stand.z-.45*T.stand.r),I.renderOrder=5,U.add(I),pt.uniforms.pane.value.set(T.pane.x,T.pane.y,T.pane.w,T.pane.h),pt.uniforms.bar_.value=T.pane.h*.73}let Mt=d?26:54,st={at:new Float32Array(Mt*3),go:new Float32Array(Mt*3)},bt=new Ke;bt.setAttribute("position",new ai(st.at,3));{let I=xo(5),V=new Float32Array(Mt);for(let Y=0;Y<Mt;Y++)V[Y]=.4+I()*.9;bt.setAttribute("big",new ai(V,1))}let $t=new an({transparent:!0,depthWrite:!1,blending:Ei,uniforms:{size:{value:1},tint:{value:new ue}},vertexShader:"attribute float big; uniform float size; varying float a; void main(){ vec4 q=viewMatrix*vec4(position,1.); a=big; gl_Position=projectionMatrix*q; gl_PointSize=size*big*11./-q.z; }",fragmentShader:"uniform vec3 tint; varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(tint*smoothstep(.5,.08,d)*a,1.); }"}),tt=new js(bt,$t);tt.frustumCulled=!1,tt.renderOrder=6,m.add(tt);function xt(){let I=xo(5);for(let V=0;V<Mt;V++)st.at[V*3]=T.wx+T.side*(I()*4.6-1.6),st.at[V*3+1]=T.base+.2+I()*3.6,st.at[V*3+2]=.3+I()*2.2;bt.attributes.position.needsUpdate=!0}let mt=new xn;{let I=[[0,0],[.86,0],[.93,.05],[.95,.12],[.95,.5],[.9,.56],[.62,.62],[.6,.7],[.6,2.6],[.55,2.66],[0,2.66]].map(([zt,Jt])=>new wt(zt,Jt)),V=new Oe(new $i(I,64),p.steel);V.rotation.x=Math.PI/2,mt.add(V);let Y=new Hr(new Ui(.05,.05,1.5),p.steelDark,36),jt=new ke;for(let zt=0;zt<36;zt++){let Jt=zt/36*Math.PI*2;Y.setMatrixAt(zt,jt.makeRotationZ(Jt).setPosition(Math.cos(Jt)*.6,Math.sin(Jt)*.6,1.6))}mt.add(Y),mt.traverse(zt=>{zt.castShadow=!0}),mt.visible=!1,m.add(mt)}let St=new Oe(new _n(2.6,2.6),new Di({map:ns(256,256,(I,V)=>{let Y=I.createRadialGradient(V/2,V/2,V*.3,V/2,V/2,V*.49);Y.addColorStop(0,"rgba(255,236,176,0)"),Y.addColorStop(.66,"rgba(255,232,164,.42)"),Y.addColorStop(.8,"rgba(255,246,214,1)"),Y.addColorStop(1,"rgba(255,220,140,0)"),I.fillStyle=Y,I.fillRect(0,0,V,V)}),transparent:!0,depthWrite:!1,blending:Ei,toneMapped:!1}));St.visible=!1,m.add(St);let Et=d?12:22,Ht=new Hr(new Ui(.075,.028,.012),new Di({color:16764770,toneMapped:!1}),Et),nt=[];Ht.frustumCulled=!1,Ht.visible=!1,m.add(Ht);{let I=xo(21);for(let V=0;V<Et;V++){let Y=V/Et*Math.PI*2+I()*.3;nt.push({a:Y,out:3.2+I()*3.6,up:1.2+I()*2.6,fwd:.6+I()*2.4,spin:8+I()*16,s:.6+I()*.9})}}let qt=matchMedia("(prefers-color-scheme:dark)"),Ot=I=>new F(...[1,3,5].map(V=>parseInt(I.slice(V,V+2),16)/255)),H=new Oe(new _n(2,2),new an({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:new F},b:{value:new F},shade:{value:new $e},spot:{value:new F},size:{value:new wt(1,1)},depth:{value:0},on:{value:0},set:{value:0},side:{value:new F},col:{value:0}},vertexShader:"uniform float depth; varying vec2 u; void main(){ u=vec2(position.x*.5+.5,.5-position.y*.5); gl_Position=vec4(position.xy,depth,1.); }",fragmentShader:`varying vec2 u; uniform vec3 a,b,spot,side; uniform vec4 shade; uniform vec2 size; uniform float on,set,col; // col: Mettle is a column this wide, 0 for the whole window
      void main(){ vec3 c=mix(a,b,clamp(length((u-vec2(.5,0.))/vec2(1.2,.7)),0.,1.)); vec2 r=vec2(.80,.14)*spot.z, p=u*size-spot.xy; float f=length(p/r), d=f*(f-1.)/max(length(p/(r*r)),1e-4); // how many px a point is outside the ellipse; Mettle blurs its edge by 15
        c=mix(c,shade.rgb,shade.a*set*(1.-smoothstep(-28.,28.,d))); float o=abs(u.x-.5)*size.x-col*.5; if(col>0.&&o>0.) c=mix(side,shade.rgb,shade.a*.13*exp(-o/24.)); float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); gl_FragColor=vec4(c+(n-.5)/255.,on); }`}));H.frustumCulled=!1,H.renderOrder=9,H.visible=!1,m.add(H);let A=null,It=null,kt=()=>{It!==qt.matches&&(It=qt.matches,A?.dispose(),A=Qf(x,It),H.material.uniforms.shade.value.fromArray(zi.shade[It?"dark":"light"]))};kt(),await es();let Q={x:0,y:0,tx:0,ty:0},ht={t:0,at:0},le=new F,Yt=new F,Pt=await hp({up:t,room:i,fits:c,dialog:document.querySelector(".aloft"),cam:g,lens:R,R:x,look:Q,place:()=>({...T.photo,k:T.k,W:T.W,eye:T.eye}),night:()=>et,render:I=>{rt.tick(I,Nn),x.render(m,g)},wake:Ye,done:_o});await es();function R(I,V,Y,jt,zt=Y/2){let Jt=2*Math.max(V,jt-V),he=2*Math.max(zt,Y-zt);g.fov=vi.radToDeg(2*Math.atan(Jt/2/I)),g.aspect=he/Jt,g.setViewOffset(he,Jt,he/2-zt,Jt/2-V,Y,jt),g.updateProjectionMatrix(),rt.lens(I*M)}function _(){let{W:I,H:V,k:Y,eye:jt}=T;x.setPixelRatio(M),x.setSize(I,V,!1),$t.uniforms.size.value=M*Math.max(2.4,T.k*.045),g.near=1,R(Y*on,jt,I,V)}let G=null,ut=null,et=e()?0:1,yt=et,Tt=-1,at=(I,V,Y)=>new ue(I).lerp(new ue(V),Y),ot=new F;function Nt(){let I=et,V=Math.sin(Math.PI*I),Y=wn.sine(dn(I,0,.62)),jt=wn.out(dn(I,.6,.78)),zt=T.side;p.wall.color.copy(y[0]).lerp(y[1],Y),p.wood.color.copy(w[0]).lerp(w[1],Y),p.paint.color.copy(E[0]).lerp(E[1],Y),k.color.copy(at("#fff6e4","#7480c8",Y)),k.groundColor.copy(at("#ffdf9c","#2b2a50",Y)),k.intensity=Gn(2.6,1.25,Y),z.color.copy(at("#fff1d2","#8b98e6",Y)),z.intensity=Gn(.8,.42,Y);let Jt=dn(I,.55,1),he=dn(I,0,.5);C.color.copy(Jt>0?new ue("#9fb4ff"):at("#fff0cc","#ff8a3c",he)),C.intensity=Jt>0?1.5*Jt:Gn(12,0,wn.in(he));let Re=Jt>0?.95:Gn(.92,.34,he);ot.set(zt*2.05,-Re*1.55,1).normalize(),C.position.copy(C.target.position).addScaledVector(ot,-18),pt.uniforms.ray.value.copy(ot),pt.uniforms.tint.value.copy(C.color),pt.uniforms.power.value=Jt>0?.07*Jt:(d?.5:.66)*(1-wn.in(he))+V*.02,q.intensity=jt*46,p.globe.emissiveIntensity=jt*2.6,T.glow.material.opacity=jt*.85,p.plate.emissiveIntensity=Y*.55,p.rocker.emissiveIntensity=Y*.5,$t.uniforms.tint.value.copy(C.color).multiplyScalar(Jt>0?.12*Jt:.34*(1-he)),rt.light(Y),L.uniforms.tint.value.copy(at("#dff1ff","#5c6cb4",Y)),Pt.night(Y),T.shade.material.opacity=Gn(1,.8,Y),T.cast.userData.full=Gn(1,.55,Y),G||(T.cast.material.opacity=T.cast.userData.full),T.rock&&(T.rock.rotation.x=Gn(-.16,.16,dn(I,.1,.3)));let we=I<.5?0:1;if(we!==Tt){Tt=we;for(let fe of[p.brass,p.steel,p.steelDark,p.globe,...X.metals])fe.envMap=B[we]}J.wear(B[we],Y);let de=.35+.65*Math.abs(2*I-1);X.glow(de*(we?1.25:1)),p.brass.envMapIntensity=p.steel.envMapIntensity=de,p.globe.envMapIntensity=.4*de,x.shadowMap.needsUpdate=!0}let Kt=0,D=0,lt={x:0,y:0},gt=null,Ct=new F,Wt=new F,Gt=new F,_e=new F;function At(I){let V=wn.sine(Kt),Y=X.pivot,jt=0,zt=0;if(gt){let Jt=(I-gt.t)/1e3;if(Jt>1.1)gt=null;else{let he=Math.exp(-4.2*Jt);jt=Math.sin(Jt*13)*.09*he,zt=(gt.back,0)}}Y.position.copy(T.rest),Y.position.y+=V*.1*T.stand.r+zt,Y.position.z+=V*.22*T.stand.r,Y.rotation.set(T.lean+V*(.1-lt.y*.2),V*lt.x*.42+Q.x*.05,jt)}let ce=1.06,oe=.085,Bt=2.94,ee=[ce+.82,Bt-oe-.1],pn=7.2;function An(I){let V=(I-G.t)/1e3,Y=G,jt=X.pivot,zt=T.stand.r;!Y.hit&&V>=ce&&(Y.hit=!0,X.struck(!0),ht.t=1,ht.at=I,Ht.visible=!0);let Jt=V-ce;Jt>0&&(V=Jt<oe?ce:V-oe);let he=wn.io(dn(V,.06,.62)),Re=Math.sin(Math.PI*dn(V,0,.16))*.05,we=wn.io(dn(V,.14,.92))*Math.PI*3,de=dn(V,ce,ce+.42),fe=wn.io(dn(V,ce+.18,ce+.58)),me=dn(V,...ee),ye=wn.sine(wn.sine(me)),tn=wn.io(dn(V,ce+.2,ce+.78))*(1-ye),ge=pn,Pe=Math.min(T.W,T.H*1.4)/T.k/2*(on-ge)/on,ci=Math.min(1.12,Pe*.74/zt);Wt.set(Gn(T.stand.x*(on-ge)/on,0,.72),(Y.py-Y.h*.47)/T.k*(on-ge)/on,ge),Ct.copy(Y.from).lerp(Wt,he),Ct.y+=Math.sin(Math.PI*he)*.35-Re;let Rn=Gn(0,-.62,wn.sine(dn(V,.62,.95)))*(1-fe),Jn=de>0?Math.exp(-7*de)*Math.sin(de*15)*.75:0;jt.rotation.set(Gn(Y.lean,0,he)+Rn-fe*(1-ye)*.17+ye*bs.x,we-Z*.3*tn+Gn(Y.yaw,0,he)+(de>0?Math.sin(de*9)*.1*Math.exp(-5*de):0)+ye*(Math.PI+bs.y),0),Gt.set(0,Math.sin(-Rn),Math.cos(Rn)),Ct.addScaledVector(Gt,-Jn*zt);let[Vn,hn,Ue]=Y.box,en=(Vn+Ue/2-Y.w/2)/T.k,Wn=(Y.py-hn-Ue/2)/T.k,Cn=Ue/2/ws*(on-ge)/(on*T.k);Ct.lerp(_e.set(en,Wn,ge),ye),jt.position.copy(Ct),jt.scale.setScalar(Gn(zt*Gn(1,ci,he),Cn,ye));let Pn=zt*ci;if(Y.eye.set(en*ye,Wn*ye),R(T.k*on,Y.py-Wn*ye*T.k,Y.w,Y.h,Y.w/2+en*ye*T.k),me>0&&!Y.home){Y.home=!0,X.visit(A,It),H.visible=!0;let Xt=H.material.uniforms,ie=g.projectionMatrix.elements,xe=zi.ground.findLast(Xe=>Y.w>=Xe.from),[Ze,Be,Ve=Ze]=xe[It?"dark":"light"];Xt.a.value.copy(Ot(Ze)),Xt.b.value.copy(Ot(Be)),Xt.side.value.copy(Ot(Ve)),Xt.col.value=xe.col,Xt.size.value.set(Y.w,Y.h),Xt.spot.value.set(Vn+Ue/2,hn+Ue*.96,Ue/2),Xt.depth.value=(ie[14]-ie[10]*(on-4.4))/(on-4.4)}me>0&&(H.material.uniforms.on.value=wn.sine(dn(me,.02,.62)),H.material.uniforms.set.value=wn.sine(dn(me,.6,1)),z.intensity=Y.front*(1-dn(me,.1,.6)),q.intensity=Y.lamp*(1-dn(me,.1,.6)));let Me=dn(V,.76,ce),Ee=wn.out(dn(V,ce,ce+.34));if(mt.visible=V>.76&&Ee<1,mt.visible){let Xt=V<ce?(1-wn.in(Me))*9:Ee*11;mt.position.copy(Ct).addScaledVector(Gt,(Xt+.09)*Pn),mt.scale.setScalar(Pn*.98),mt.quaternion.setFromUnitVectors(_e.set(0,0,1),Gt)}{let Xt=dn(V,ce,ce+.42);St.visible=Xt>0&&Xt<1,St.visible&&(St.position.copy(Ct).addScaledVector(Gt,.02*Pn),St.quaternion.setFromUnitVectors(_e.set(0,0,1),Gt),St.scale.setScalar(Pn*Gn(1,2.5,wn.out(Xt))),St.material.opacity=.9*Math.pow(1-Xt,1.6))}if(T.cast.material.opacity=(1-he)*T.cast.userData.full,X.heat(Y.hit?Math.exp(-4.6*Math.max(0,V-ce)):0),Ht.visible){let Xt=Math.max(0,V-ce),ie=new ke,xe=new hi,Ze=new kn,Be=new F,Ve=new F,Xe=new F(0,Gt.z,-Gt.y);nt.forEach((Ge,$n)=>{Be.copy(Wt),Be.x+=Math.cos(Ge.a)*(Pn+Ge.out*Xt*.9),Be.addScaledVector(Xe,Math.sin(Ge.a)*(Pn+Ge.out*Xt*.9)),Be.addScaledVector(Gt,Ge.fwd*Xt),Be.y+=Ge.up*Xt-7.5*Xt*Xt,xe.set(Ge.spin*Xt,Ge.spin*Xt*.7,Ge.a),Ve.setScalar(Ge.s*Pn*ss(1.5-Xt*1.6,0,1)),Ht.setMatrixAt($n,ie.compose(Be,Ze.setFromEuler(xe),Ve))}),Ht.instanceMatrix.needsUpdate=!0,Xt>.95&&(Ht.visible=!1)}x.shadowMap.needsUpdate=!0}let bs={x:.1,y:-.14},ws=1.035,Es=3.5,Ts=.12;function Vs(I){let V=i.getBoundingClientRect().top;sn={t:performance.now(),py:T.eye+V,from:g.position.clone(),turn:g.quaternion.clone(),n:et,to:a()?1:0,go:I,w:T.W,h:innerHeight,spot:Ft},gt=null,Kt=D=0,Yn=null,x.setSize(sn.w,sn.h,!1),l.classList.add("flying"),Zn(!0),rt.plant(2.2),rt.burst(),sn.air=pt.uniforms.power.value}function li(I){let V=sn,Y=(I-V.t)/1e3,jt=dn(Y,.16,Es),zt=1-Math.pow(1-Math.pow(jt,1.75),2.7);T.latch.rotation.z=wn.out(dn(Y,0,.16))*1.5,De(wn.out(dn(Y,.1,1.05)));let Jt=rt.fly(zt,V.py,V.from);g.near=.08,g.position.copy(Jt.at),g.rotation.set(Jt.pitch,-Jt.yaw,Jt.roll,"YXZ"),Y<.8&&g.quaternion.slerp(V.turn,1-wn.io(Y/.8)),R(Jt.f,Jt.py,V.w,V.h),pt.uniforms.power.value=V.air*(1-dn(Y,.2,.75)),rt.light(Gn(V.n,V.to,wn.sine(dn(Y,.9,Es-.55))));let he=Jt.at.z>-1.6;U.visible!==he&&(U.visible=X.pivot.visible=tt.visible=he),he&&Y<1.1&&(x.shadowMap.needsUpdate=!0)}let Vt=2.2,Qt=0,ve=0;function Zt(I,V){Vt+=V*Nn,Qt+=(ve-Qt)*(1-Math.exp(-V*7)),ut?J.leap((I-ut.t)/1e3,ut.glass):J.at(Vt,1,Qt),J.shadow().forEach((Y,jt)=>{let zt=T.blobs[jt],Jt=T.pot.u,he=1/(1+2.2*Math.max(0,Y.y));zt.visible=Y.x<T.pot.reach+.2&&he>.25,zt.position.set(T.pot.x+Y.x*Jt,T.pot.y+.007,T.pot.z+Y.z*Jt),zt.scale.set(3.1*Y.r*Jt*(2-he),2.5*Y.r*Jt*(2-he),1),zt.material.opacity=he})}function Ut(I){let V=T.W,Y=innerHeight,jt=T.eye+i.getBoundingClientRect().top,zt=T.k*on,Jt=4,he=V/2/zt,Re=Math.max(jt,Y-jt)/zt,we=Jt*1.4*Math.hypot(he/.55,Y/2/zt/.33),de=T.pot.u;ut={t:performance.now(),go:I,spot:Rt,w:V,h:Y,glass:{x:-T.pot.x/de,y:((jt-Y/2)/zt*Jt-T.pot.y)/de,z:(on-Jt-T.pot.z)/de,s:we/de,face:Math.min(V,Y*1.2)*.84/zt/(.1875*we)}},gt=null,Kt=D=ve=0,l.classList.add("leaping"),Zn(!0),x.setSize(V,Y,!1),R(zt,jt,V,Y),cancelAnimationFrame(Ce),Ce=0,Ne=0,N=!1,v=performance.now(),se(v)}function Le(I,V,Y){let jt=document.createElement("canvas"),zt=Math.min(1,1500/I.w,1.6*I.w/u.width);return jt.width=Math.round(u.width*zt),jt.height=Math.round(u.height*zt),jt.getContext("2d").drawImage(u,0,0,jt.width,jt.height),{at:Date.now(),w:I.w,h:I.h,box:V,dark:Y,pic:jt.toDataURL("image/jpeg",.92)}}let De=I=>{for(let V of T.leaves)V.rotation.y=-V.userData.s*I*1.47},We=!1,nn=!0,Ne=0,Ce=0,un=[],Qe=0,Nn=1,v=0,N=!1,K=!1,$=!1,j=40,vt=o(".medal"),Ft=o(".window"),ft=o(".postcard"),Rt=o(".pot"),te=o(".switch"),ae=new F,be=new Qs,re=(I,V,Y,jt)=>{ae.copy(V).project(g),I.style.transform=`translate(${((ae.x+1)/2*T.W-Y).toFixed(1)}px,${((1-ae.y)/2*T.H-jt).toFixed(1)}px)`},Fe={},mn={};function ln(I,V,Y,jt,zt,Jt,he){let Re=1e9,we=1e9,de=-1e9,fe=-1e9;for(let me of[V,Y])for(let ye of[jt,zt])for(let tn of[Jt,he]){ae.set(me,ye,tn).project(g);let ge=(ae.x+1)/2*T.W,Pe=(ae.y+1)/2*T.H;Re=Math.min(Re,ge),we=Math.min(we,Pe),de=Math.max(de,ge),fe=Math.max(fe,Pe)}I.x=Math.max(0,Math.floor(Re)-2),I.y=Math.max(0,Math.floor(we)-2),I.w=Math.ceil(de)+2-I.x,I.h=Math.ceil(fe)+2-I.y}function cn(){let I=T.pane,V=T.pot,Y=V.u;ln(Fe,I.x-I.w/2,I.x+I.w/2,I.y,I.y+I.h,0,-Ss),ln(mn,V.x-1.15*Y,V.x+(V.reach+.5)*Y,V.y-.02,V.y+2.6*Y,V.z-.9*Y,V.z+1*Y)}function Ye(){v=performance.now(),N=!1,We&&nn&&!Ce&&!document.hidden&&(Ne=0,Ce=requestAnimationFrame(se))}function se(I){if(Ce=0,N&&Ne&&I-Ne<24){Ce=requestAnimationFrame(se);return}let V=Ne?Math.min(.3,(I-Ne)/1e3):1/60,Y=Math.min(.05,V);if(Ne&&!N&&Je(I-Ne),Ne=I,Pt.on){Pt.watch(V*1e3),Pt.step(Y),Pt.on&&!document.hidden&&(Ce||=requestAnimationFrame(se));return}let jt=1-Math.exp(-Y*6.5);if(Q.x+=(Q.tx-Q.x)*jt,Q.y+=(Q.ty-Q.y)*jt,Kt+=(D-Kt)*(1-Math.exp(-Y*9)),et!==yt&&(et=yt>et?Math.min(yt,et+Y/1.05):Math.max(yt,et-Y/.8),Nt()),G?An(I):sn||At(I),sn||Zt(I,Y),Nn+=((($||I-v>j*1e3)&&!G&&!sn&&!ut?0:1)-Nn)*(1-Math.exp(-Y*(Nn<.5?1.6:.9))),Nn<.02&&(Nn=0),Yn!==null){let me=(I-Yn)/900;De(.42*(1-wn.io(ss(me,0,1)))),T.latch.rotation.z=1.5*(1-dn(me,.8,1)),x.shadowMap.needsUpdate=!0,me>1&&(Yn=null)}let zt=0,Jt=0,he=0;if(ht.t>0){let me=Math.max(0,1-(I-ht.at)/520),ye=me*me,tn=(I-ht.at)/1e3;zt=Math.sin(tn*83)*.16*ye,Jt=Math.sin(tn*97+1)*.2*ye,he=Math.sin(tn*61)*.012*ye,me||(ht.t=0)}let Re=G??ut,we=Re?1-wn.io(dn((I-Re.t)/1e3,0,.6)):1;if(Yt.set(Q.x*2.3*we+zt,Q.y*.95*we+Jt,on),le.set(Q.x*.32*we+zt*.4,Q.y*.12*we+Jt*.4,0),sn?li(I):(g.position.copy(Yt),g.up.set(he,1,0),g.lookAt(le),G&&(g.position.x+=G.eye.x,g.position.y+=G.eye.y)),rt.mixUp(),rt.tick(sn?V:Y,Nn),Qe>.002){let me=st.go;for(let ye=0;ye<Mt;ye++){let tn=ye*3,ge=ye*2.399;st.at[tn]+=(me[tn]+Math.sin(I*7e-4+ge)*.05*Qe)*Y,st.at[tn+1]+=(me[tn+1]+Math.cos(I*6e-4+ge)*.05*Qe-.008*Qe)*Y;for(let Pe=0;Pe<3;Pe++)me[tn+Pe]*=1-Y*1.1;st.at[tn+1]<T.base+.05&&(st.at[tn+1]+=3.6)}Qe*=Math.exp(-V*1.1),bt.attributes.position.needsUpdate=!0}(Kt>.001||G||gt)&&(x.shadowMap.needsUpdate=!0),q.shadow.needsUpdate=x.shadowMap.needsUpdate&&et>.5;let de=!G&&!sn&&!ut&&Pt.inFrame(Y);if(N&&K){x.setScissorTest(!0);for(let me of[Fe,mn])x.setScissor(me.x,me.y,me.w,me.h),x.render(m,g);x.setScissorTest(!1)}else x.render(m,g),N&&cn();if(K=N,sn&&!sn.gone&&I-sn.t>=(Es+Ts)*1e3){sn.gone=!0;let me=rt.box;sn.go(Le(sn,[me.x,me.y,me.w,me.h],!!sn.to))}if(G&&!G.gone&&I-G.t>=Bt*1e3){G.gone=!0;let[me,ye,tn]=G.box;G.go(Le(G,[me,ye,tn,tn],It))}ut&&!ut.gone&&I-ut.t>=(J.STUCK+.22)*1e3&&(ut.gone=!0,ut.go(Le(ut,[0,0,ut.w,ut.h]))),!G&&!sn&&!ut&&(re(Rt,T.pot.mid,T.pt.x+T.pt.w/2,T.pt.y+T.pt.h/2),re(vt,T.rest,T.med.x+T.med.w/2,T.med.y+T.med.h*.46),T.rock&&re(te,T.rock.position,T.sw.x+T.sw.w/2,T.sw.y+T.sw.h/2));let fe=G&&!G.gone||ut&&!ut.gone||sn||de||Yn!==null||gt||ht.t>0||et!==yt||Math.abs(Q.tx-Q.x)+Math.abs(Q.ty-Q.y)>.0015||Math.abs(D-Kt)>.002||Math.abs(ve-Qt)>.002||Qe>.03;!fe&&!N&&(Q.x=Q.tx,Q.y=Q.ty,Kt=D,Qt=ve,Qe=0,K=!1),N=!fe,(fe||!G&&!ut&&(Nn>0||rt.flying))&&nn&&!document.hidden&&(Ce=requestAnimationFrame(se))}let zn=0;function Je(I){if(I>400||document.hidden||(un.push(I),un.length<24))return;let V=un.sort((Y,jt)=>Y-jt)[12];un=[],!(V<24||G||sn||ut)&&(zn++,M>1?(M=Math.max(1,M-.5),_()):q.castShadow?q.castShadow=!1:V>55&&zn>3&&(l.dataset.drawn="too slow: "+Math.round(V)+" ms a picture",vo()))}function rs(I,V){let Y=i.getBoundingClientRect(),jt=ss((I-Y.left)/Y.width*2-1,-1,1),zt=ss((V-Y.top)/Math.min(Y.height,innerHeight)*2-1,-1,1),Jt=jt-Q.tx,he=-zt-Q.ty;Q.tx=jt,Q.ty=-zt;let Re=Math.min(.6,Math.hypot(Jt,he));if(Re>.01){Qe=Math.min(1,Qe+Re*1.4);for(let me=0;me<Mt;me++){let ye=me*3;st.go[ye]+=Jt*(.35+.5*(me%5)/5),st.go[ye+1]+=he*(.3+.4*(me%3)/3),st.go[ye+2]+=Jt*.1*(me%7/3.5-1)}}let we=vt.getBoundingClientRect();lt.x=ss((I-we.left)/we.width*2-1,-1.2,1.2),lt.y=ss((V-we.top)/we.height*2-1,-1.2,1.2);let de=Ft.getBoundingClientRect();I>de.left&&I<de.right&&V>de.top&&V<de.bottom&&(ae.set((I-Y.left)/T.W*2-1,1-(V-Y.top)/T.H*2,.5).unproject(g),be.origin.copy(g.position),be.direction.copy(ae).sub(g.position).normalize(),rt.touch(be,Re*2.4));let fe=ft.getBoundingClientRect();I>fe.left-70&&I<fe.right+70&&V>fe.top-70&&V<fe.bottom+70&&Pt.near(),Ye()}let fn=null,sn=null,Yn=null,Hi=new AbortController,pe=(I,V,Y,jt)=>I.addEventListener(V,Y,{signal:Hi.signal,...jt});pe(i,"pointermove",I=>{yn()||(I.pointerType==="mouse"?rs(I.clientX,I.clientY):fn&&(Q.tx=ss(fn.lx-(I.clientX-fn.x)/T.W*2.2,-1,1),Q.ty=ss(fn.ly+(I.clientY-fn.y)/T.H*1.4,-1,1),Qe=Math.min(1,Qe+.05),Ye()))}),pe(i,"pointerdown",I=>{I.pointerType!=="mouse"&&(fn={x:I.clientX,y:I.clientY,lx:Q.tx,ly:Q.ty})});for(let I of["pointerup","pointercancel"])pe(window,I,V=>{V.pointerType!=="mouse"&&fn&&(fn=null,Q.tx=Q.ty=0,D=ve=0,Ye())});pe(i,"pointerleave",I=>{I.pointerType==="mouse"&&!yn()&&(Q.tx=Q.ty=0,Ye())});for(let I of[vt,o(".mettle .btn")])pe(I,"pointerenter",()=>{G||(I!==vt&&(lt.x=0,lt.y=0),D=1,Ye())}),pe(I,"pointerleave",()=>{D=0,Ye()});pe(ft,"pointerenter",I=>{I.pointerType==="mouse"&&Pt.hover(!0)}),pe(ft,"pointerleave",()=>Pt.hover(!1));for(let I of["pointerdown","focus"])pe(ft,I,()=>Pt.near());for(let I of[Rt,o(".overgrowth .btn")])pe(I,"pointerenter",()=>{r(Rt.href),!yn()&&(ve=1,Ye())}),pe(I,"pointerleave",()=>{ve=0,Ye()});for(let I of[vt,Ft,ft,Rt])pe(I,"dragstart",V=>V.preventDefault());for(let I of[Ft,o(".oakling .btn")])pe(I,"pointerenter",()=>r(Ft.href));let vn=I=>I.button||I.ctrlKey||I.metaKey||I.shiftKey||I.altKey,yn=()=>G??sn??ut,je=()=>{let I=yn();I&&!I.gone&&(I.gone=!0,s(I.spot.href))};pe(vt,"click",I=>{if(vn(I))return;if(I.preventDefault(),yn())return je();r(vt.href),X.struck(!1),kt();let V=T.W,Y=innerHeight,jt=Yv(V,Y);G={t:performance.now(),spot:vt,go:zt=>s(vt.href,zt),from:X.pivot.position.clone(),lean:X.pivot.rotation.x,yaw:X.pivot.rotation.y,w:V,h:Y,py:T.eye+i.getBoundingClientRect().top,box:jt,eye:new wt,front:z.intensity,lamp:q.intensity},gt=null,l.classList.add("striking"),Zn(!0),x.setSize(V,Y,!1),cancelAnimationFrame(Ce),Ce=0,Ne=0,N=!1,v=performance.now(),se(v)}),pe(Ft,"click",I=>{if(!vn(I)){if(I.preventDefault(),yn())return je();r(Ft.href),Vs(V=>s(Ft.href,V)),v=performance.now(),cancelAnimationFrame(Ce),Ce=0,Ne=0,N=!1,se(performance.now())}}),pe(Rt,"click",I=>{if(!vn(I)){if(I.preventDefault(),yn())return je();r(Rt.href),Ut(V=>s(Rt.href,V))}}),pe(ft,"click",I=>{vn(I)||(I.preventDefault(),!(yn()||Pt.on)&&(l.classList.add("flying"),gt=Yn=null,Kt=D=0,Pt.go(),cancelAnimationFrame(Ce),Ce=0,Ne=0,N=!1,se(performance.now())))}),pe(document,"click",I=>{let V=yn();V&&!V.gone&&performance.now()-V.t>150&&!V.spot.contains(I.target)&&(I.preventDefault(),je())},{capture:!0}),pe(document,"keydown",I=>{I.key==="Escape"&&yn()&&(I.preventDefault(),je())});let Tn=I=>I.preventDefault(),Zn=I=>{for(let V of["wheel","touchmove"])document[I?"addEventListener":"removeEventListener"](V,Tn,{passive:!1})};function _o(){l.classList.remove("flying"),Q.x=Q.y=Q.tx=Q.ty=0,Hc()||_(),Nt(),v=performance.now(),N=K=!1,Ce||Ye()}function gp(I){if(Pt.on)return Ye();let V=sn,Y=G,jt=ut;G=sn=ut=null,Qt=ve=0,Zn(!1),jt&&(l.classList.remove("leaping"),J.home(),_()),Y&&(X.home(),H.visible=!1,Tt=-1,Nt(),_()),V&&(l.classList.remove("flying"),U.visible=X.pivot.visible=tt.visible=!0,T.latch.rotation.z=0,De(0),rt.home(),Nt(),_(),Yn=performance.now()),Kt=D=0,fn=null,mt.visible=Ht.visible=St.visible=!1,T.cast.material.opacity=T.cast.userData.full,ht.t=0,X.struck(!1),X.heat(0),Q.x=Q.y=Q.tx=Q.ty=0,X.pivot.scale.setScalar(T.stand.r),l.classList.remove("striking"),gt={t:performance.now(),back:I},x.shadowMap.needsUpdate=!0,Ye()}let Du="";function Hc(){let I=i.clientWidth+"x"+i.offsetHeight;return I===Du||!c()?!1:(Du=I,dt(),_(),xt(),Tt=-1,Nt(),X.pivot.scale.setScalar(T.stand.r),!0)}let Nu=new ResizeObserver(()=>{!yn()&&!Pt.on&&Hc()&&Ye()}),Uu=new IntersectionObserver(([I])=>{nn=I.isIntersecting,nn&&Ye()});function vo(){We=!1,Zn(!1),Pt.end(),Fu(!1),cancelAnimationFrame(Ce),Hi.abort(),Nu.disconnect(),Uu.disconnect(),l.classList.remove("built3d","striking","flying","leaping"),vt.style.transform=te.style.transform=Rt.style.transform="",u.remove(),x.dispose()}pe(u,"webglcontextlost",I=>{I.preventDefault(),l.dataset.drawn="the graphics card stopped",vo()}),pe(document,"visibilitychange",Ye),pe(window,"pageshow",I=>{I.persisted&&gp(!0)});function Fu(I){I?(ft.removeAttribute("aria-hidden"),ft.setAttribute("role","button"),ft.setAttribute("aria-label",ft.dataset.fly),ft.tabIndex=0):(ft.setAttribute("aria-hidden","true"),ft.removeAttribute("role"),ft.removeAttribute("aria-label"),ft.tabIndex=-1)}let Ou=matchMedia("(prefers-reduced-motion:reduce)");pe(Ou,"change",()=>Ou.matches&&vo()),await h(),Hc(),At(performance.now()),Zt(performance.now(),0),J.shown(!0),mt.visible=Ht.visible=St.visible=H.visible=!0,X.struck(!0),X.all(!0),X.heat(.5),rt.showAll(!0),g.position.set(0,0,on),g.lookAt(0,0,0),i.prepend(u),await es(),await x.compileAsync(m,g);{let I=[];m.traverse(V=>{(V.isMesh||V.isPoints||V.isSprite)&&I.push(V)});for(let V of I)V.layers.disableAll();for(let V=0;V<I.length;V+=3){for(let Y of I.slice(V,V+3))Y.layers.enable(0);await es(),x.shadowMap.needsUpdate=q.shadow.needsUpdate=!0,x.render(m,g)}}return mt.visible=Ht.visible=St.visible=H.visible=!1,X.struck(!1),X.all(!1),X.heat(0),We=!0,x.shadowMap.needsUpdate=!0,se(performance.now()),Nu.observe(i),Uu.observe(u),{show(){l.classList.add("built3d"),Fu(!0),gt={t:performance.now()},Qe=.4,Ye()},light(){yt=e()?0:1,Ye()},still(I){$=I,Ye()},end:vo,stats:()=>({...x.info.render,ratio:M,programs:x.info.programs?.length,breeze:Nn,easy:N,waiting:rt.waiting,flight:!!sn,isle:Pt.stats()})}}export{lS as build,Yv as medalBox};
