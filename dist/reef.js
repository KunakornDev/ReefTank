var k0=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),Gc=Object.freeze({height:.03,rate:.9});function H0({from:n,way:t,ease:e},i){let s=Math.exp(-i/e),r=Gc.rate*i+n[0]*4;return{x:n[0]+t*(1-s),y:n[1]+Gc.height*Math.sin(r),z:n[2],vx:t/e*s,vy:Gc.height*Gc.rate*Math.cos(r),heading:Math.sign(t)}}var Hs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mm=0,Vf=1,Sm=2;var pr=1,bm=2,yo=3,Vi=0,ke=1,Fe=2,Gi=0,vo=1,Ha=2,Gf=3,Wf=4,Em=5;var mr=100,wm=101,Tm=102,Am=103,Rm=104,Cm=200,Im=201,Pm=202,Lm=203,Xf=204,Yf=205,Nm=206,Dm=207,Om=208,Um=209,Fm=210,Bm=211,zm=212,km=213,Hm=214,ml=0,gl=1,_l=2,ro=3,xl=4,yl=5,vl=6,Ml=7,qf=0,Vm=1,Gm=2,Ri=0,Zf=1,jf=2,Kf=3,$f=4,Jf=5,Qf=6,Va=7,Lf="attached",Wm="detached",td=300,Gs=301,gr=302,Xl=303,Yl=304,Ga=306,bi=1e3,ci=1001,Sl=1002,on=1003,Xm=1004;var Wa=1005;var Ue=1006,ql=1007;var Wi=1008;var bn=1009,ed=1010,nd=1011,Mo=1012,Zl=1013,Ci=1014,Jn=1015,Qn=1016,jl=1017,Kl=1018,So=1020,id=35902,sd=35899,rd=1021,od=1022,ti=1023,ki=1026,Ws=1027,bo=1028,$l=1029,Xi=1030,Jl=1031;var Ql=1033,Xa=33776,Ya=33777,qa=33778,Za=33779,th=35840,eh=35841,nh=35842,ih=35843,sh=36196,rh=37492,oh=37496,ah=37488,ch=37489,ja=37490,lh=37491,hh=37808,uh=37809,fh=37810,dh=37811,ph=37812,mh=37813,gh=37814,_h=37815,xh=37816,yh=37817,vh=37818,Mh=37819,Sh=37820,bh=37821,Eh=36492,wh=36494,Th=36495,Ah=36283,Rh=36284,Ka=36285,Ch=36286;var Ma=2300,bl=2301,dl=2302,Nf=2303,Df=2400,Of=2401,Uf=2402;var Ym=3200;var Ih=0,qm=1,Ii="",ze="srgb",Sa="srgb-linear",ba="linear",pe="srgb";var pl=7680;var Zm=519,jm=512,Km=513,$m=514,Ph=515,Jm=516,Qm=517,Lh=518,tg=519,eg=35044;var ad="300 es",Si=2e3,oo=2001;function sM(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ng(){let n=Ea("canvas");return n.style.display="block",n}var V0={},ao=null;function cd(...n){let t="THREE."+n.shift();ao?ao("log",t,...n):console.log(t,...n)}function ig(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=ig(n);let t="THREE."+n.shift();if(ao)ao("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=ig(n);let t="THREE."+n.shift();if(ao)ao("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function lr(...n){let t=n.join(" ");t in V0||(V0[t]=!0,Gt(...n))}function sg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var rg={[ml]:gl,[_l]:vl,[xl]:Ml,[ro]:yl,[gl]:ml,[vl]:_l,[Ml]:xl,[yl]:ro},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],G0=1234567,ya=Math.PI/180,co=180/Math.PI;function _r(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function ld(n,t){return(n%t+t)%t}function oM(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function aM(n,t,e){return n!==t?(e-n)/(t-n):0}function va(n,t,e){return(1-e)*n+e*t}function cM(n,t,e,i){return va(n,t,1-Math.exp(-e*i))}function lM(n,t=1){return t-Math.abs(ld(n,t*2)-t)}function hM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function uM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dM(n,t){return n+Math.random()*(t-n)}function pM(n){return n*(.5-Math.random())}function mM(n){n!==void 0&&(G0=n);let t=G0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gM(n){return n*ya}function _M(n){return n*co}function xM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function yM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function MM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function io(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var hd={DEG2RAD:ya,RAD2DEG:co,generateUUID:_r,clamp:jt,euclideanModulo:ld,mapLinear:oM,inverseLerp:aM,lerp:va,damp:cM,pingpong:lM,smoothstep:hM,smootherstep:uM,randInt:fM,randFloat:dM,randFloatSpread:pM,seededRandom:mM,degToRad:gM,radToDeg:_M,isPowerOfTwo:xM,ceilPowerOfTwo:yM,floorPowerOfTwo:vM,setQuaternionFromProperEuler:MM,normalize:Pn,denormalize:io},Mt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==m){let p=c*f+l*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),A=Math.sin(x);g=Math.sin(g*x)/A,a=Math.sin(a*x)/A,c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+_*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+_*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(W0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(W0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cf.copy(this).projectOnVector(t),this.sub(cf)}reflect(t){return this.sub(cf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cf=new v,W0=new Ht,Zt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],x=s[1],A=s[4],S=s[7],b=s[2],w=s[5],R=s[8];return r[0]=o*_+a*x+c*b,r[3]=o*p+a*A+c*w,r[6]=o*g+a*S+c*R,r[1]=l*_+h*x+u*b,r[4]=l*p+h*A+u*w,r[7]=l*g+h*S+u*R,r[2]=f*_+d*x+m*b,r[5]=f*p+d*A+m*w,r[8]=f*g+d*S+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lf.makeScale(t,e)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lf.makeRotation(-t)),this}translate(t,e){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lf=new Zt,X0=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y0=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function SM(){let n={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sa]:{primaries:t,whitePoint:i,transfer:ba,toXYZ:X0,fromXYZ:Y0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:X0,fromXYZ:Y0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}var se=SM();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function so(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=Ea("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hs(e[i]/255)*255):e[i]=hs(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bM=0,lo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hf(s[o].image)):r.push(hf(s[o]))}else r=hf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var EM=0,uf=new v,Ln=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ci,s=ci,r=Ue,o=Wi,a=ti,c=bn,l=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:EM++}),this.uuid=_r(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(uf).x}get height(){return this.source.getSize(uf).y}get depth(){return this.source.getSize(uf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=td;Ln.DEFAULT_ANISOTROPY=1;var oe=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,S=(d+1)/2,b=(g+1)/2,w=(h+f)/4,R=(u+_)/4,y=(m+p)/4;return A>S&&A>b?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=w/i,r=R/i):S>b?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=y/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=R/r,s=y/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Ln(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wa=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wM,t,TM)}lookAt(t,e,i){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ps.crossVectors(i,Yn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ps.crossVectors(i,Yn)),Ps.normalize(),Wc.crossVectors(Yn,Ps),s[0]=Ps.x,s[4]=Wc.x,s[8]=Yn.x,s[1]=Ps.y,s[5]=Wc.y,s[9]=Yn.y,s[2]=Ps.z,s[6]=Wc.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],x=i[3],A=i[7],S=i[11],b=i[15],w=s[0],R=s[4],y=s[8],T=s[12],C=s[1],P=s[5],N=s[9],F=s[13],L=s[2],z=s[6],j=s[10],X=s[14],Q=s[3],H=s[7],K=s[11],W=s[15];return r[0]=o*w+a*C+c*L+l*Q,r[4]=o*R+a*P+c*z+l*H,r[8]=o*y+a*N+c*j+l*K,r[12]=o*T+a*F+c*X+l*W,r[1]=h*w+u*C+f*L+d*Q,r[5]=h*R+u*P+f*z+d*H,r[9]=h*y+u*N+f*j+d*K,r[13]=h*T+u*F+f*X+d*W,r[2]=m*w+_*C+p*L+g*Q,r[6]=m*R+_*P+p*z+g*H,r[10]=m*y+_*N+p*j+g*K,r[14]=m*T+_*F+p*X+g*W,r[3]=x*w+A*C+S*L+b*Q,r[7]=x*R+A*P+S*z+b*H,r[11]=x*y+A*N+S*j+b*K,r[15]=x*T+A*F+S*X+b*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=c*d-l*f,A=a*d-l*u,S=a*f-c*u,b=o*d-l*h,w=o*f-c*h,R=o*u-a*h;return e*(_*x-p*A+g*S)-i*(m*x-p*b+g*w)+s*(m*A-_*b+g*R)-r*(m*S-_*w+p*R)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*a-i*o,A=e*c-s*o,S=e*l-r*o,b=i*c-s*a,w=i*l-r*a,R=s*l-r*c,y=h*_-u*m,T=h*p-f*m,C=h*g-d*m,P=u*p-f*_,N=u*g-d*_,F=f*g-d*p,L=x*F-A*N+S*P+b*C-w*T+R*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(a*F-c*N+l*P)*z,t[1]=(s*N-i*F-r*P)*z,t[2]=(_*R-p*w+g*b)*z,t[3]=(f*w-u*R-d*b)*z,t[4]=(c*C-o*F-l*T)*z,t[5]=(e*F-s*C+r*T)*z,t[6]=(p*S-m*R-g*A)*z,t[7]=(h*R-f*S+d*A)*z,t[8]=(o*N-a*C+l*y)*z,t[9]=(i*C-e*N-r*y)*z,t[10]=(m*w-_*S+g*x)*z,t[11]=(u*S-h*w-d*x)*z,t[12]=(a*T-o*P-c*y)*z,t[13]=(e*P-i*T+s*y)*z,t[14]=(_*A-m*b-p*x)*z,t[15]=(h*b-u*A+f*x)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,_=o*h,p=o*u,g=a*u,x=c*l,A=c*h,S=c*u,b=i.x,w=i.y,R=i.z;return s[0]=(1-(_+g))*b,s[1]=(d+S)*b,s[2]=(m-A)*b,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+g))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(m+A)*R,s[9]=(p-x)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),c=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let l=1/o,h=1/a,u=1/c;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Si,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===Si)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===oo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===Si)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===oo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Wr=new v,yi=new wt,wM=new v(0,0,0),TM=new v(1,1,1),Ps=new v,Wc=new v,Yn=new v,q0=new wt,Z0=new Ht,Qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return q0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(q0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},AM=0,j0=new v,Xr=new Ht,ss=new wt,Xc=new v,fa=new v,RM=new v,CM=new Ht,K0=new v(1,0,0),$0=new v(0,1,0),J0=new v(0,0,1),Q0={type:"added"},IM={type:"removed"},Yr={type:"childadded",child:null},ff={type:"childremoved",child:null},an=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new v,e=new Qe,i=new Ht,s=new v(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Zt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(K0,t)}rotateY(t){return this.rotateOnAxis($0,t)}rotateZ(t){return this.rotateOnAxis(J0,t)}translateOnAxis(t,e){return j0.copy(t).applyQuaternion(this.quaternion),this.position.add(j0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(K0,t)}translateY(t){return this.translateOnAxis($0,t)}translateZ(t){return this.translateOnAxis(J0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xc.copy(t):Xc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(fa,Xc,this.up):ss.lookAt(Xc,fa,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(ss),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Q0),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(IM),ff.child=t,this.dispatchEvent(ff),ff.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Q0),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,RM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,CM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new v(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},PM={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Yc={h:0,s:0,l:0};function df(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=ld(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=df(o,r,t+1/3),this.g=df(o,r,t),this.b=df(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=og[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return se.workingToColorSpace(vn.copy(this),t),Math.round(jt(vn.r*255,0,255))*65536+Math.round(jt(vn.g*255,0,255))*256+Math.round(jt(vn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=ze){se.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Yc);let i=va(Ls.h,Yc.h,e),s=va(Ls.s,Yc.s,e),r=va(Ls.l,Yc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new tt;tt.NAMES=og;var hr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new v,rs=new v,pf=new v,os=new v,qr=new v,Zr=new v,tm=new v,mf=new v,gf=new v,_f=new v,xf=new oe,yf=new oe,vf=new oe,Us=class n{constructor(t=new v,e=new v,i=new v){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vi.subVectors(s,e),rs.subVectors(i,e),pf.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(rs),c=vi.dot(pf),l=rs.dot(rs),h=rs.dot(pf),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return xf.setScalar(0),yf.setScalar(0),vf.setScalar(0),xf.fromBufferAttribute(t,e),yf.fromBufferAttribute(t,i),vf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xf,r.x),o.addScaledVector(yf,r.y),o.addScaledVector(vf,r.z),o}static isFrontFacing(t,e,i,s){return vi.subVectors(i,e),rs.subVectors(t,e),vi.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),vi.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,i),Zr.subVectors(r,i),mf.subVectors(t,i);let c=qr.dot(mf),l=Zr.dot(mf);if(c<=0&&l<=0)return e.copy(i);gf.subVectors(t,s);let h=qr.dot(gf),u=Zr.dot(gf);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(qr,o);_f.subVectors(t,r);let d=qr.dot(_f),m=Zr.dot(_f);if(m>=0&&d<=m)return e.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Zr,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return tm.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(tm,a);let g=1/(p+_+f);return o=_*g,a=f*g,e.copy(i).addScaledVector(qr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new v(1/0,1/0,1/0),e=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qc.copy(i.boundingBox)),qc.applyMatrix4(t.matrixWorld),this.union(qc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(da),Zc.subVectors(this.max,da),jr.subVectors(t.a,da),Kr.subVectors(t.b,da),$r.subVectors(t.c,da),Ns.subVectors(Kr,jr),Ds.subVectors($r,Kr),rr.subVectors(jr,$r);let e=[0,-Ns.z,Ns.y,0,-Ds.z,Ds.y,0,-rr.z,rr.y,Ns.z,0,-Ns.x,Ds.z,0,-Ds.x,rr.z,0,-rr.x,-Ns.y,Ns.x,0,-Ds.y,Ds.x,0,-rr.y,rr.x,0];return!Mf(e,jr,Kr,$r,Zc)||(e=[1,0,0,0,1,0,0,0,1],!Mf(e,jr,Kr,$r,Zc))?!1:(jc.crossVectors(Ns,Ds),e=[jc.x,jc.y,jc.z],Mf(e,jr,Kr,$r,Zc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new v,new v,new v,new v,new v,new v,new v,new v],Mi=new v,qc=new wi,jr=new v,Kr=new v,$r=new v,Ns=new v,Ds=new v,rr=new v,da=new v,Zc=new v,jc=new v,or=new v;function Mf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){or.fromArray(n,r);let a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=t.dot(or),l=e.dot(or),h=i.dot(or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ls=LM();function LM(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function NM(n){Math.abs(n)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),n=jt(n,-65504,65504),ls.floatView[0]=n;let t=ls.uint32View[0],e=t>>23&511;return ls.baseTable[e]+((t&8388607)>>ls.shiftTable[e])}function DM(n){let t=n>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[t]+(n&1023)]+ls.exponentTable[t],ls.floatView[0]}var Ta=class{static toHalfFloat(t){return NM(t)}static fromHalfFloat(t){return DM(t)}},Xe=new v,Kc=new Mt,OM=0,Ne=class extends Ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=eg,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Kc.fromBufferAttribute(this,e),Kc.applyMatrix3(t),this.setXY(e,Kc.x,Kc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=io(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=io(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=io(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=io(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=io(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ur=class extends Ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Aa=class extends Ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends Ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},UM=new wi,pa=new v,Sf=new v,Ti=class{constructor(t=new v,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):UM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(Sf)),this.expandByPoint(pa.copy(t.center).sub(Sf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},FM=0,ai=new wt,bf=new an,Jr=new v,qn=new wi,ma=new wi,rn=new v,ce=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FM++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sM(t)?Aa:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return bf.lookAt(t),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(qn.min,ma.min),qn.expandByPoint(rn),rn.addVectors(qn.max,ma.max),qn.expandByPoint(rn)):(qn.expandByPoint(ma.min),qn.expandByPoint(ma.max))}qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(t,l),rn.add(Jr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new v,c[y]=new v;let l=new v,h=new v,u=new v,f=new Mt,d=new Mt,m=new Mt,_=new v,p=new v;function g(y,T,C){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,C),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,C),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[y].add(_),a[T].add(_),a[C].add(_),c[y].add(p),c[T].add(p),c[C].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,T=x.length;y<T;++y){let C=x[y],P=C.start,N=C.count;for(let F=P,L=P+N;F<L;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new v,S=new v,b=new v,w=new v;function R(y){b.fromBufferAttribute(s,y),w.copy(b);let T=a[y];A.copy(T),A.sub(b.multiplyScalar(b.dot(T))).normalize(),S.crossVectors(w,T);let P=S.dot(c[y])<0?-1:1;o.setXYZW(y,A.x,A.y,A.z,P)}for(let y=0,T=x.length;y<T;++y){let C=x[y],P=C.start,N=C.count;for(let F=P,L=P+N;F<L;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new v,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v,u=new v;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new Ne(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ef=new v,BM=new v,zM=new Zt,Zn=class{constructor(t=new v(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ef.subVectors(i,e).cross(BM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ef),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zM.getNormalMatrix(t),s=this.coplanarPoint(Ef).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kM=0,us=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kM++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=vo,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xf,this.blendDst=Yf,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cs=new v,wf=new v,$c=new v,Jc=new v,fs=class{constructor(t=new v,e=new v(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wf.copy(t).add(e).multiplyScalar(.5),$c.copy(e).sub(t).normalize(),Jc.copy(this.origin).sub(wf);let r=t.distanceTo(e)*.5,o=-this.direction.dot($c),a=Jc.dot(this.direction),c=-Jc.dot($c),l=Jc.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wf).addScaledVector($c,f),d}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=i.x-o.x,x=i.y-o.y,A=i.z-o.z,S=Math.abs(c),b=Math.abs(l),w=Math.abs(h),R,y,T,C,P,N,F,L,z,j,X,Q;if(S>=b&&S>=w?(T=c,N=u,z=m,Q=g,c>=0?(R=l,y=h,C=f,P=d,F=_,L=p,j=x,X=A):(R=h,y=l,C=d,P=f,F=p,L=_,j=A,X=x)):b>=w?(T=l,N=f,z=_,Q=x,l>=0?(R=h,y=c,C=d,P=u,F=p,L=m,j=A,X=g):(R=c,y=h,C=u,P=d,F=m,L=p,j=g,X=A)):(T=h,N=d,z=p,Q=A,h>=0?(R=c,y=l,C=u,P=f,F=m,L=_,j=g,X=x):(R=l,y=c,C=f,P=u,F=_,L=m,j=x,X=g)),T===0)return null;let H=R/T,K=y/T,W=1/T,st=C-H*N,at=P-K*N,Ut=F-H*z,it=L-K*z,rt=j-H*Q,B=X-K*Q,q=rt*it-B*Ut,ht=st*B-at*rt,mt=Ut*at-it*st;if(s){if(q<0||ht<0||mt<0)return null}else if((q<0||ht<0||mt<0)&&(q>0||ht>0||mt>0))return null;let ut=q+ht+mt;if(ut===0)return null;let Pt=W*(q*N+ht*z+mt*Q);return(ut>0?Pt<0:Pt>0)?null:this.at(Pt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},em=new wt,ar=new fs,Qc=new Ti,nm=new v,tl=new v,el=new v,nl=new v,Tf=new v,il=new v,im=new v,sl=new v,Dt=class extends an{constructor(t=new ce,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Tf.fromBufferAttribute(u,t),o?il.addScaledVector(Tf,h):il.addScaledVector(Tf.sub(e),h))}e.add(il)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(r),ar.copy(t.ray).recast(t.near),!(Qc.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Qc,nm)===null||ar.origin.distanceToSquared(nm)>(t.far-t.near)**2))&&(em.copy(r).invert(),ar.copy(t.ray).applyMatrix4(em),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ar)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),A=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,b=A;S<b;S+=3){let w=a.getX(S),R=a.getX(S+1),y=a.getX(S+2);s=rl(this,g,t,i,l,h,u,w,R,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=a.getX(p),A=a.getX(p+1),S=a.getX(p+2);s=rl(this,o,t,i,l,h,u,x,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),A=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,b=A;S<b;S+=3){let w=S,R=S+1,y=S+2;s=rl(this,g,t,i,l,h,u,w,R,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=p,A=p+1,S=p+2;s=rl(this,o,t,i,l,h,u,x,A,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function HM(n,t,e,i,s,r,o,a){let c;if(t.side===ke?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Vi,a),c===null)return null;sl.copy(a),sl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(sl);return l<e.near||l>e.far?null:{distance:l,point:sl.clone(),object:n}}function rl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,tl),n.getVertexPosition(c,el),n.getVertexPosition(l,nl);let h=HM(n,t,e,i,tl,el,nl,im);if(h){let u=new v;Us.getBarycoord(im,tl,el,nl,u),s&&(h.uv=Us.getInterpolatedAttribute(s,a,c,l,u,new Mt)),r&&(h.uv1=Us.getInterpolatedAttribute(r,a,c,l,u,new Mt)),o&&(h.normal=Us.getInterpolatedAttribute(o,a,c,l,u,new v),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new v,materialIndex:0};Us.getNormal(tl,el,nl,f.normal),h.face=f,h.barycoord=u}return h}var ga=new oe,sm=new oe,rm=new oe,VM=new oe,om=new wt,ol=new v,Af=new Ti,am=new wt,Rf=new fs,Ra=class extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lf,this.bindMatrix=new wt,this.bindMatrixInverse=new wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ol),this.boundingSphere.expandByPoint(ol)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Af.copy(this.boundingSphere),Af.applyMatrix4(s),t.ray.intersectsSphere(Af)!==!1&&(am.copy(s).invert(),Rf.copy(t.ray).applyMatrix4(am),!(this.boundingBox!==null&&Rf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;sm.fromBufferAttribute(s.attributes.skinIndex,t),rm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ga.copy(e),e.set(0,0,0,0)):(ga.set(...e,1),e.set(0,0,0)),ga.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=rm.getComponent(r);if(o!==0){let a=sm.getComponent(r);om.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(VM.copy(ga).applyMatrix4(om),o)}}return e.isVector4&&(e.w=ga.w),e.applyMatrix4(this.bindMatrixInverse)}},po=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hi=class extends Ln{constructor(t=null,e=1,i=1,s,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cm=new wt,GM=new wt,Ca=class n{constructor(t=[],e=[]){this.uuid=_r(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:GM;cm.multiplyMatrices(a,e[r]),cm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Hi(e,t,t,ti,Jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Gt("Skeleton: No bone found with UUID:",r),o=new po),this.bones.push(o),this.boneInverses.push(new wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Ai=class extends Ne{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new wt,lm=new wt,al=[],hm=new wi,WM=new wt,_a=new Dt,xa=new Ti,dn=class extends Dt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,WM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),hm.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(hm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),xa.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(i),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),lm.multiplyMatrices(i,Qr),_a.matrixWorld=lm,_a.raycast(t,al);for(let o=0,a=al.length;o<a;o++){let c=al[o];c.instanceId=r,c.object=this,e.push(c)}al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(s*this.count),s,this.count,bo,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new Ti,XM=new Mt(.5,.5),cl=new v,mo=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],A=r[13],S=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-m,b-x).normalize(),s[1].setComponents(l+o,d+h,g+m,b+x).normalize(),s[2].setComponents(l+a,d+u,g+_,b+A).normalize(),s[3].setComponents(l-a,d-u,g-_,b-A).normalize(),i)s[4].setComponents(c,f,p,S).normalize(),s[5].setComponents(l-c,d-f,g-p,b-S).normalize();else if(s[4].setComponents(l-c,d-f,g-p,b-S).normalize(),e===Si)s[5].setComponents(l+c,d+f,g+p,b+S).normalize();else if(e===oo)s[5].setComponents(c,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=XM.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tl=class extends us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},um=new wt,Ff=new fs,ll=new Ti,hl=new v,Ia=class extends an{constructor(t=new ce,e=new Tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;um.copy(s).invert(),Ff.copy(t.ray).applyMatrix4(um);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let p=l.getX(m);hl.fromBufferAttribute(u,p),fm(hl,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)hl.fromBufferAttribute(u,m),fm(hl,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fm(n,t,e,i,s,r,o){let a=Ff.distanceSqToPoint(n);if(a<e){let c=new v;Ff.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends Ln{constructor(t=[],e=Gs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends Ln{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends Ln{constructor(t,e,i=Ci,s,r,o,a=on,c=on,l,h=ki,u=1){if(h!==ki&&h!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Al=class extends Fs{constructor(t,e=Ci,i=Gs,s,r,o=on,a=on,c,l=ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class n extends ce{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(_,p,g,x,A,S,b,w,R,y,T){let C=S/R,P=b/y,N=S/2,F=b/2,L=w/2,z=R+1,j=y+1,X=0,Q=0,H=new v;for(let K=0;K<j;K++){let W=K*P-F;for(let st=0;st<z;st++){let at=st*C-N;H[_]=at*x,H[p]=W*A,H[g]=L,l.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[g]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(st/R),u.push(1-K/y),X+=1}}for(let K=0;K<y;K++)for(let W=0;W<R;W++){let st=f+W+z*K,at=f+W+z*(K+1),Ut=f+(W+1)+z*(K+1),it=f+(W+1)+z*K;c.push(st,at,it),c.push(at,Ut,it),Q+=6}a.addGroup(d,Q,T),d+=Q,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fr=class n extends ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new v,h=new Mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class n extends ce{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],p=i/2,g=0;x(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(d,2));function x(){let S=new v,b=new v,w=0,R=(e-t)/i;for(let y=0;y<=r;y++){let T=[],C=y/r,P=C*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,L=F*c+a,z=Math.sin(L),j=Math.cos(L);b.x=P*z,b.y=-C*i+p,b.z=P*j,u.push(b.x,b.y,b.z),S.set(z,R,j).normalize(),f.push(S.x,S.y,S.z),d.push(F,1-C),T.push(m++)}_.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let C=_[T][y],P=_[T+1][y],N=_[T+1][y+1],F=_[T][y+1];(t>0||T!==0)&&(h.push(C,P,F),w+=3),(e>0||T!==r-1)&&(h.push(P,N,F),w+=3)}l.addGroup(g,w,0),g+=w}function A(S){let b=m,w=new Mt,R=new v,y=0,T=S===!0?t:e,C=S===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),m++;let P=m;for(let N=0;N<=s;N++){let L=N/s*c+a,z=Math.cos(L),j=Math.sin(L);R.x=T*j,R.y=p*C,R.z=T*z,u.push(R.x,R.y,R.z),f.push(0,C,0),w.x=z*.5+.5,w.y=j*.5*C+.5,d.push(w.x,w.y),m++}for(let N=0;N<s;N++){let F=b+N,L=P+N;S===!0?h.push(L,L+1,F):h.push(L+1,L,F),y+=3}l.addGroup(g,y,S===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Mt:new v);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new v,s=[],r=[],o=[],a=new v,c=new wt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new v)}r[0]=new v,o[0]=new v;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function YM(n,t){let e=1-n;return e*e*t}function qM(n,t){return 2*(1-n)*n*t}function ZM(n,t){return n*n*t}function Cf(n,t,e,i){return YM(n,t)+qM(n,e)+ZM(n,i)}var Na=class extends Rl{constructor(t=new v,e=new v,i=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new v){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Cf(t,s.x,r.x,o.x),Cf(t,s.y,r.y,o.y),Cf(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var dr=class n extends ce{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new v,f=new Mt,d=new v,m=new v,_=new v,p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){let A=i+x*h*s,S=Math.sin(A),b=Math.cos(A);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*S,u.y=t[w].y,u.z=t[w].x*b,o.push(u.x,u.y,u.z),f.x=x/e,f.y=w/(t.length-1),a.push(f.x,f.y);let R=c[3*w+0]*S,y=c[3*w+1],T=c[3*w+0]*b;l.push(R,y,T)}}for(let x=0;x<e;x++)for(let A=0;A<t.length-1;A++){let S=A+x*t.length,b=S,w=S+t.length,R=S+t.length+1,y=S+1;r.push(b,w,y),r.push(R,y,w)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var cn=class n extends ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let x=g*f-o;for(let A=0;A<l;A++){let S=A*u-r;m.push(S,-x,0),_.push(0,0,1),p.push(A/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let A=x+l*g,S=x+l*(g+1),b=x+1+l*(g+1),w=x+1+l*g;d.push(A,S,w),d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class n extends ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new v,f=new v,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let x=[],A=g/i,S=o+A*a,b=t*Math.cos(S),w=Math.sqrt(t*t-b*b),R=0;g===0&&o===0?R=.5/e:g===i&&c===Math.PI&&(R=-.5/e);for(let y=0;y<=e;y++){let T=y/e,C=s+T*r;u.x=-w*Math.cos(C),u.y=b,u.z=w*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(T+R,1-A),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let A=h[g][x+1],S=h[g][x],b=h[g+1][x],w=h[g+1][x+1];(g!==0||o>0)&&d.push(A,S,w),(g!==i-1||c<Math.PI)&&d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Da=class n extends ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new v,d=new v,m=new v;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,A=(s+1)*(_-1)+p,S=(s+1)*_+p;c.push(g,x,S),c.push(x,A,S)}this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(dm(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(dm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=xr(n[e]);for(let s in i)t[s]=i[s]}return t}function dm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ud(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var ag={clone:xr,merge:En},KM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$M=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KM,this.fragmentShader=$M,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=jM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new v().fromArray(s.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kn=class extends Nn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Il=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function to(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function If(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends Bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Of:r=t,a=2*e-i;break;case Uf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Of:o=t,c=2*i-e;break;case Uf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,x=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,A=(-1-d)*p+(1.5+d)*_+.5*m,S=d*p-d*_;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[l+b]+A*o[c+b]+S*o[u+b];return r}},Nl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Dl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends Bs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let _=o[l+m],p=o[c+m],g=d*f+m*2,x=u[g],A=u[g+1],S=t*f+m*2,b=h[S],w=h[S+1],R=QM(i,e,x,b,s);r[m]=cg(R,_,A,w,p)}return r}};function cg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function JM(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function QM(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=cg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=JM(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var $n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),If(t.settings)&&(i.settings={inTangents:to(t.settings.inTangents,Array),outTangents:to(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case Nf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Nf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;If(this.settings)&&(pm(this.settings.inTangents,t),pm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&rM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,If(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=bl;var zs=class extends $n{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ma;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="number";var Bl=class extends Bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ht.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oa=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends $n{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ma;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lg=new kl,Hl=class{constructor(t){this.manager=t!==void 0?t:lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fa=class extends Ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pf=new wt,mm=new v,gm=new v,Vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(mm),gm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===oo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new v,fl=new Ht,zi=new v,Ba=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,fl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ul,fl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new v,_m=new Mt,xm=new Mt,Mn=class extends Ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Os.x,Os.y).multiplyScalar(-t/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-t/Os.z)}getViewSize(t,e){return this.getViewBounds(t,_m,xm),e.subVectors(xm,_m)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var go=class extends Ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bf=class extends Vl{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Bf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var eo=-90,no=1,Gl=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(eo,no,t,e);s.layers=this.layers,this.add(s);let r=new Mn(eo,no,t,e);r.layers=this.layers,this.add(r);let o=new Mn(eo,no,t,e);o.layers=this.layers,this.add(o);let a=new Mn(eo,no,t,e);a.layers=this.layers,this.add(a);let c=new Mn(eo,no,t,e);c.layers=this.layers,this.add(c);let l=new Mn(eo,no,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var fd="\\[\\]\\.:\\/",tS=new RegExp("["+fd+"]","g"),dd="[^"+fd+"]",eS="[^"+fd.replace("\\.","")+"]",nS=/((?:WC+[\/:])*)/.source.replace("WC",dd),iS=/(WCOD+)?/.source.replace("WCOD",eS),sS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),rS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),oS=new RegExp("^"+nS+iS+sS+rS+"$"),aS=["material","materials","bones","map"],zf=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tS,"")}static parseTrackName(t){let e=oS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);aS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=zf;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rD=new Float32Array(1);var ym=new wt,za=class{constructor(t,e,i=0,s=1/0){this.ray=new fs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ym.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ym),this}intersectObject(t,e=!0,i=[]){return kf(t,this,i,e),i.sort(vm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kf(t[s],this,i,e);return i.sort(vm),i}};function vm(n,t){return n.distance-t.distance}function kf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)kf(r[o],t,e,!0)}}var xo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Hf=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var ka=class extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pd(n,t,e,i){let s=cS(i);switch(e){case rd:return n*t;case bo:return n*t/s.components*s.byteLength;case $l:return n*t/s.components*s.byteLength;case Xi:return n*t*2/s.components*s.byteLength;case Jl:return n*t*2/s.components*s.byteLength;case od:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case Ql:return n*t*4/s.components*s.byteLength;case Xa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qa:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:case ih:return Math.max(n,16)*Math.max(t,8)/4;case th:case nh:return Math.max(n,8)*Math.max(t,8)/2;case sh:case rh:case ah:case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oh:case ja:case lh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eh:case wh:case Th:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ka:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cS(n){switch(n){case bn:case ed:return{byteLength:1,components:1};case Mo:case nd:case Qn:return{byteLength:2,components:1};case jl:case Kl:return{byteLength:2,components:4};case Ci:case Zl:case Jn:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Pg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function mS(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var gS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_S=`#ifdef USE_ALPHAHASH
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
#endif`,xS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,SS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ES=`#ifdef USE_BATCHING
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
#endif`,wS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,TS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,RS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,CS=`#ifdef USE_IRIDESCENCE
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
#endif`,IS=`#ifdef USE_BUMPMAP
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
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,US=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,FS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zS=`#define PI 3.141592653589793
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
} // validated`,kS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,HS=`vec3 transformedNormal = objectNormal;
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
#endif`,VS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,XS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YS="gl_FragColor = linearToOutputTexel( gl_FragColor );",qS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ZS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,KS=`#ifdef USE_ENVMAP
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
#endif`,$S=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JS=`#ifdef USE_ENVMAP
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
#endif`,QS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ib=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ab=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,cb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ub=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,db=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,pb=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mb=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,yb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tb=`#if defined( USE_POINTS_UV )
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
#endif`,Ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`#ifdef USE_MORPHTARGETS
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
#endif`,Nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Db=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zb=`#ifdef USE_NORMALMAP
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
#endif`,kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eE=`float getShadowMask() {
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
}`,nE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iE=`#ifdef USE_SKINNING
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
#endif`,sE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rE=`#ifdef USE_SKINNING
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
#endif`,oE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hE=`#ifdef USE_TRANSMISSION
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
#endif`,uE=`#ifdef USE_TRANSMISSION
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
#endif`,fE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_E=`uniform sampler2D t2D;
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
}`,xE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ME=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SE=`#include <common>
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
}`,bE=`#if DEPTH_PACKING == 3200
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
}`,EE=`#define DISTANCE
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
}`,wE=`#define DISTANCE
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
}`,TE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RE=`uniform float scale;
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
}`,CE=`uniform vec3 diffuse;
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
}`,IE=`#include <common>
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
}`,PE=`uniform vec3 diffuse;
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
}`,LE=`#define LAMBERT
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
}`,NE=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,DE=`#define MATCAP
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
}`,OE=`#define MATCAP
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
}`,UE=`#define NORMAL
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
}`,FE=`#define NORMAL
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
}`,BE=`#define PHONG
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
}`,zE=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,kE=`#define STANDARD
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
}`,HE=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,VE=`#define TOON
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
}`,GE=`#define TOON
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
}`,WE=`uniform float size;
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
}`,XE=`uniform vec3 diffuse;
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
}`,YE=`#include <common>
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
}`,qE=`uniform vec3 color;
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
}`,ZE=`uniform float rotation;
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
}`,jE=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:gS,alphahash_pars_fragment:_S,alphamap_fragment:xS,alphamap_pars_fragment:yS,alphatest_fragment:vS,alphatest_pars_fragment:MS,aomap_fragment:SS,aomap_pars_fragment:bS,batching_pars_vertex:ES,batching_vertex:wS,begin_vertex:TS,beginnormal_vertex:AS,bsdfs:RS,iridescence_fragment:CS,bumpmap_pars_fragment:IS,clipping_planes_fragment:PS,clipping_planes_pars_fragment:LS,clipping_planes_pars_vertex:NS,clipping_planes_vertex:DS,color_fragment:OS,color_pars_fragment:US,color_pars_vertex:FS,color_vertex:BS,common:zS,cube_uv_reflection_fragment:kS,defaultnormal_vertex:HS,displacementmap_pars_vertex:VS,displacementmap_vertex:GS,emissivemap_fragment:WS,emissivemap_pars_fragment:XS,colorspace_fragment:YS,colorspace_pars_fragment:qS,envmap_fragment:ZS,envmap_common_pars_fragment:jS,envmap_pars_fragment:KS,envmap_pars_vertex:$S,envmap_physical_pars_fragment:cb,envmap_vertex:JS,fog_vertex:QS,fog_pars_vertex:tb,fog_fragment:eb,fog_pars_fragment:nb,gradientmap_pars_fragment:ib,lightmap_pars_fragment:sb,lights_lambert_fragment:rb,lights_lambert_pars_fragment:ob,lights_pars_begin:ab,lights_toon_fragment:lb,lights_toon_pars_fragment:hb,lights_phong_fragment:ub,lights_phong_pars_fragment:fb,lights_physical_fragment:db,lights_physical_pars_fragment:pb,lights_fragment_begin:mb,lights_fragment_maps:gb,lights_fragment_end:_b,lightprobes_pars_fragment:xb,logdepthbuf_fragment:yb,logdepthbuf_pars_fragment:vb,logdepthbuf_pars_vertex:Mb,logdepthbuf_vertex:Sb,map_fragment:bb,map_pars_fragment:Eb,map_particle_fragment:wb,map_particle_pars_fragment:Tb,metalnessmap_fragment:Ab,metalnessmap_pars_fragment:Rb,morphinstance_vertex:Cb,morphcolor_vertex:Ib,morphnormal_vertex:Pb,morphtarget_pars_vertex:Lb,morphtarget_vertex:Nb,normal_fragment_begin:Db,normal_fragment_maps:Ob,normal_pars_fragment:Ub,normal_pars_vertex:Fb,normal_vertex:Bb,normalmap_pars_fragment:zb,clearcoat_normal_fragment_begin:kb,clearcoat_normal_fragment_maps:Hb,clearcoat_pars_fragment:Vb,iridescence_pars_fragment:Gb,opaque_fragment:Wb,packing:Xb,premultiplied_alpha_fragment:Yb,project_vertex:qb,dithering_fragment:Zb,dithering_pars_fragment:jb,roughnessmap_fragment:Kb,roughnessmap_pars_fragment:$b,shadowmap_pars_fragment:Jb,shadowmap_pars_vertex:Qb,shadowmap_vertex:tE,shadowmask_pars_fragment:eE,skinbase_vertex:nE,skinning_pars_vertex:iE,skinning_vertex:sE,skinnormal_vertex:rE,specularmap_fragment:oE,specularmap_pars_fragment:aE,tonemapping_fragment:cE,tonemapping_pars_fragment:lE,transmission_fragment:hE,transmission_pars_fragment:uE,uv_pars_fragment:fE,uv_pars_vertex:dE,uv_vertex:pE,worldpos_vertex:mE,background_vert:gE,background_frag:_E,backgroundCube_vert:xE,backgroundCube_frag:yE,cube_vert:vE,cube_frag:ME,depth_vert:SE,depth_frag:bE,distance_vert:EE,distance_frag:wE,equirect_vert:TE,equirect_frag:AE,linedashed_vert:RE,linedashed_frag:CE,meshbasic_vert:IE,meshbasic_frag:PE,meshlambert_vert:LE,meshlambert_frag:NE,meshmatcap_vert:DE,meshmatcap_frag:OE,meshnormal_vert:UE,meshnormal_frag:FE,meshphong_vert:BE,meshphong_frag:zE,meshphysical_vert:kE,meshphysical_frag:HE,meshtoon_vert:VE,meshtoon_frag:GE,points_vert:WE,points_frag:XE,shadow_vert:YE,shadow_frag:qE,sprite_vert:ZE,sprite_frag:jE},bt={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new v},probesMax:{value:new v},probesResolution:{value:new v}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},qi={basic:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:En([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:En([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new tt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:En([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:En([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:En([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:En([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:En([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:En([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:En([bt.common,bt.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:En([bt.lights,bt.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};qi.physical={uniforms:En([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Nh={r:0,b:0,g:0},KE=new wt,Lg=new Zt;Lg.set(-1,0,0,0,1,0,0,0,1);function $E(n,t,e,i,s,r){let o=new tt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let A=x.isScene===!0?x.background:null;if(A&&A.isTexture){let S=x.backgroundBlurriness>0;A=t.get(A,S)}return A}function m(x){let A=!1,S=d(x);S===null?p(o,a):S&&S.isColor&&(p(S,1),A=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,A){let S=d(A);S&&(S.isCubeTexture||S.mapping===Ga)?(l===void 0&&(l=new Dt(new Sn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:xr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(KE.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lg),l.material.toneMapped=se.getTransfer(S.colorSpace)!==pe,(h!==S||u!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Dt(new cn(2,2),new Ye({name:"BackgroundMaterial",uniforms:xr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=se.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,A){x.getRGB(Nh,ud(n)),e.buffers.color.setClear(Nh.r,Nh.g,Nh.b,A,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,A=1){o.set(x),a=A,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function JE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(P,N,F,L,z){let j=!1,X=u(P,L,F,N);r!==X&&(r=X,l(r.object)),j=d(P,L,F,z),j&&m(P,L,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,S(P,N,F,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,N,F,L){let z=L.wireframe===!0,j=i[N.id];j===void 0&&(j={},i[N.id]=j);let X=P.isInstancedMesh===!0?P.id:0,Q=j[X];Q===void 0&&(Q={},j[X]=Q);let H=Q[F.id];H===void 0&&(H={},Q[F.id]=H);let K=H[z];return K===void 0&&(K=f(c()),H[z]=K),K}function f(P){let N=[],F=[],L=[];for(let z=0;z<e;z++)N[z]=0,F[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,N,F,L){let z=r.attributes,j=N.attributes,X=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let W=z[H],st=j[H];if(st===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function m(P,N,F,L){let z={},j=N.attributes,X=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let W=j[H];W===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),z[H]=st,X++}r.attributes=z,r.attributesNum=X,r.index=L}function _(){let P=r.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function p(P){g(P,0)}function g(P,N){let F=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;F[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),z[P]!==N&&(n.vertexAttribDivisor(P,N),z[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let F=0,L=N.length;F<L;F++)N[F]!==P[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function A(P,N,F,L,z,j,X){X===!0?n.vertexAttribIPointer(P,N,F,z,j):n.vertexAttribPointer(P,N,F,L,z,j)}function S(P,N,F,L){_();let z=L.attributes,j=F.getAttributes(),X=N.defaultAttributeValues;for(let Q in j){let H=j[Q];if(H.location>=0){let K=z[Q];if(K===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let W=K.normalized,st=K.itemSize,at=t.get(K);if(at===void 0)continue;let Ut=at.buffer,it=at.type,rt=at.bytesPerElement,B=it===n.INT||it===n.UNSIGNED_INT||K.gpuType===Zl;if(K.isInterleavedBufferAttribute){let q=K.data,ht=q.stride,mt=K.offset;if(q.isInstancedInterleavedBuffer){for(let ut=0;ut<H.locationSize;ut++)g(H.location+ut,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let ut=0;ut<H.locationSize;ut++)A(H.location+ut,st/H.locationSize,it,W,ht*rt,(mt+st/H.locationSize*ut)*rt,B)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)g(H.location+q,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<H.locationSize;q++)p(H.location+q);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let q=0;q<H.locationSize;q++)A(H.location+q,st/H.locationSize,it,W,st*rt,st/H.locationSize*q*rt,B)}}else if(X!==void 0){let W=X[Q];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(H.location,W);break;case 3:n.vertexAttrib3fv(H.location,W);break;case 4:n.vertexAttrib4fv(H.location,W);break;default:n.vertexAttrib1fv(H.location,W)}}}}x()}function b(){T();for(let P in i){let N=i[P];for(let F in N){let L=N[F];for(let z in L){let j=L[z];for(let X in j)h(j[X].object),delete j[X];delete L[z]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let F in N){let L=N[F];for(let z in L){let j=L[z];for(let X in j)h(j[X].object),delete j[X];delete L[z]}}delete i[P.id]}function R(P){for(let N in i){let F=i[N];for(let L in F){let z=F[L];if(z[P.id]===void 0)continue;let j=z[P.id];for(let X in j)h(j[X].object),delete j[X];delete z[P.id]}}}function y(P){for(let N in i){let F=i[N],L=P.isInstancedMesh===!0?P.id:0,z=F[L];if(z!==void 0){for(let j in z){let X=z[j];for(let Q in X)h(X[Q].object),delete X[Q];delete z[j]}delete F[L],Object.keys(F).length===0&&delete i[N]}}}function T(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function QE(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tw(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ti&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let y=R===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==bn&&R!==Jn&&!y&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:A,maxFragmentUniforms:S,maxSamples:b,samples:w}}function ew(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Zn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,A=x*4,S=g.clippingState||null;c.value=S,S=h(m,f,A,d);for(let b=0;b!==A;++b)S[b]=e[b];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,S=d;A!==_;++A,S+=4)o.copy(u[A]).applyMatrix4(x,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var wo=4,nw=6,iw=20,sw=256,$a=new go,hg=new tt,md=null,gd=0,_d=0,xd=!1,rw=new v,yr=new v,Ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=rw}=r;md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(md,gd,_d),this._renderer.xr.enabled=xd,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Qn,format:ti,colorSpace:Sa,depthBuffer:!1},s=ug(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ug(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ow(r)),this._blurMaterial=cw(r,t,e),this._ggxMaterial=aw(r,t,e)}return s}_compileMaterial(t){let e=new Dt(new ce,t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,i,s,r){let c=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(hg),u.toneMapping=Ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Dt(new Sn,new tn({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,g=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(hg),g=!0);for(let A=0;A<6;A++){let S=A%3;S===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):S===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));let b=this._cubeSize;Eo(s,S*b,A>2?b:0,b,b),u.setRenderTarget(s),g&&u.render(_,c),u.render(t,c)}u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Gs||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Eo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,$a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=l*1.25,d=u*f,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-wo?i-m+wo:0),g=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=m-e,Eo(r,p,g,3*_,2*_),s.setRenderTarget(r),s.render(a,$a),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-i,Eo(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,$a)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-wo?s-this._lodMax+wo:0),f=4*(this._cubeSize-h);Eo(e,u,f,3*h,2*h),o.setRenderTarget(e),o.render(c,$a)}};function ow(n){let t=[],e=[],i=n,s=n-wo+1+nw;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,f=6,d=3,m=new Float32Array(d*f*u),_=new Float32Array(d*f*u);for(let g=0;g<u;g++){let x=g%3*2/3-1,A=g>2?0:-1,S=[x,A,0,x+2/3,A,0,x+2/3,A+1,0,x,A,0,x+2/3,A+1,0,x,A+1,0];m.set(S,d*f*g);for(let b=0;b<f;b++){let w=h[b*2]*2-1,R=h[b*2+1]*2-1;g===0?yr.set(1,R,w):g===1?yr.set(-w,1,-R):g===2?yr.set(-w,R,1):g===3?yr.set(-1,R,-w):g===4?yr.set(-w,-1,R):yr.set(w,R,-1),yr.toArray(_,(g*f+b)*d)}}let p=new ce;p.setAttribute("position",new Ne(m,d)),p.setAttribute("outputDirection",new Ne(_,d)),e.push(new Dt(p,null)),i>wo&&i--}return{lodMeshes:e,sizeLods:t}}function ug(n,t,e){let i=new zn(n,t,e);return i.texture.mapping=Ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Eo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function aw(n,t,e){return new Ye({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sw,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function cw(n,t,e){return new Ye({name:"SphericalGaussianBlur",defines:{SAMPLES:iw,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function fg(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function dg(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Fh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Oh=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:Gi});r.uniforms.tEquirect.value=e;let o=new Dt(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Ue),new Gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function lw(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Xl||d===Yl)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Oh(m.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,m=d===Xl||d===Yl,_=d===Gs||d===gr;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ao(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return m&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new Ao(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Xl?f.mapping=Gs:d===Yl&&(f.mapping=gr),f}function c(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function hw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&lr("WebGLRenderer: "+i+" extension not supported."),s}}}function uw(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,_=0;if(m===void 0)return;if(d!==null){let x=d.array;_=d.version;for(let A=0,S=x.length;A<S;A+=3){let b=x[A+0],w=x[A+1],R=x[A+2];f.push(b,w,w,R,R,b)}}else{let x=m.array;_=m.version;for(let A=0,S=x.length/3-1;A<S;A+=3){let b=A+0,w=A+1,R=A+2;f.push(b,w,w,R,R,b)}}let p=new(m.count>=65535?Aa:ur)(f,1);p.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fw(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function dw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function pw(n,t,e){let i=new WeakMap,s=new oe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],A=0;d===!0&&(A=1),m===!0&&(A=2),_===!0&&(A=3);let S=a.attributes.position.count*A,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*b*4*u),R=new wa(w,S,b,u);R.type=Jn,R.needsUpdate=!0;let y=A*4;for(let C=0;C<u;C++){let P=p[C],N=g[C],F=x[C],L=S*b*4*C;for(let z=0;z<P.count;z++){let j=z*y;d===!0&&(s.fromBufferAttribute(P,z),w[L+j+0]=s.x,w[L+j+1]=s.y,w[L+j+2]=s.z,w[L+j+3]=0),m===!0&&(s.fromBufferAttribute(N,z),w[L+j+4]=s.x,w[L+j+5]=s.y,w[L+j+6]=s.z,w[L+j+7]=0),_===!0&&(s.fromBufferAttribute(F,z),w[L+j+8]=s.x,w[L+j+9]=s.y,w[L+j+10]=s.z,w[L+j+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Mt(S,b)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function mw(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var gw={[Zf]:"LINEAR_TONE_MAPPING",[jf]:"REINHARD_TONE_MAPPING",[Kf]:"CINEON_TONE_MAPPING",[$f]:"ACES_FILMIC_TONE_MAPPING",[Qf]:"AGX_TONE_MAPPING",[Va]:"NEUTRAL_TONE_MAPPING",[Jf]:"CUSTOM_TONE_MAPPING"};function _w(n,t,e,i,s,r){let o=new zn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new ce;l.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new kt([0,2,0,0,2,0],2));let h=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Dt(l,h),f=new go(-1,1,1,-1,0,1),d=null,m=null,_=!1,p,g=null,x=[],A=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),c!==null&&c.setSize(S,b);for(let w=0;w<x.length;w++){let R=x[w];R.setSize&&R.setSize(S,b)}},this.setEffects=function(S){x=S,A=x.length>0&&x[0].isRenderPass===!0;let b=o.width,w=o.height;x.length>0&&a===null&&(a=new zn(b,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),c=new zn(b,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<x.length;R++){let y=x[R];y.setSize&&y.setSize(b,w)}},this.begin=function(S,b){if(_||S.toneMapping===Ri&&x.length===0)return!1;if(g=b,b!==null){let w=b.width,R=b.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return A===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return A},this.end=function(S,b){S.toneMapping=p,_=!0;let w=o,R=a;for(let y=0;y<x.length;y++){let T=x[y];T.enabled!==!1&&(T.render(S,R,w,b),T.needsSwap!==!1&&(w=R,R=R===a?c:a))}if(d!==S.outputColorSpace||m!==S.toneMapping){d=S.outputColorSpace,m=S.toneMapping,h.defines={},se.getTransfer(d)===pe&&(h.defines.SRGB_TRANSFER="");let y=gw[m];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(g),S.render(u,f),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Ng=new Ln,Md=new Fs(1,1),Dg=new wa,Og=new ho,Ug=new Pa,pg=[],mg=[],gg=new Float32Array(16),_g=new Float32Array(9),xg=new Float32Array(4);function Ro(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=pg[s];if(r===void 0&&(r=new Float32Array(s),pg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bh(n,t){let e=mg[t];e===void 0&&(e=new Int32Array(t),mg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function vw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function Mw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Sw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;xg.set(i),n.uniformMatrix2fv(this.addr,!1,xg),nn(e,i)}}function bw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;_g.set(i),n.uniformMatrix3fv(this.addr,!1,_g),nn(e,i)}}function Ew(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;gg.set(i),n.uniformMatrix4fv(this.addr,!1,gg),nn(e,i)}}function ww(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Tw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function Aw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function Rw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function Cw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Iw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Pw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Lw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function Nw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Md.compareFunction=e.isReversedDepthBuffer()?Lh:Ph,r=Md):r=Ng,e.setTexture2D(t||r,s)}function Dw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Og,s)}function Ow(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ug,s)}function Uw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dg,s)}function Fw(n){switch(n){case 5126:return xw;case 35664:return yw;case 35665:return vw;case 35666:return Mw;case 35674:return Sw;case 35675:return bw;case 35676:return Ew;case 5124:case 35670:return ww;case 35667:case 35671:return Tw;case 35668:case 35672:return Aw;case 35669:case 35673:return Rw;case 5125:return Cw;case 36294:return Iw;case 36295:return Pw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Nw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return Uw}}function Bw(n,t){n.uniform1fv(this.addr,t)}function zw(n,t){let e=Ro(t,this.size,2);n.uniform2fv(this.addr,e)}function kw(n,t){let e=Ro(t,this.size,3);n.uniform3fv(this.addr,e)}function Hw(n,t){let e=Ro(t,this.size,4);n.uniform4fv(this.addr,e)}function Vw(n,t){let e=Ro(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gw(n,t){let e=Ro(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ww(n,t){let e=Ro(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Xw(n,t){n.uniform1iv(this.addr,t)}function Yw(n,t){n.uniform2iv(this.addr,t)}function qw(n,t){n.uniform3iv(this.addr,t)}function Zw(n,t){n.uniform4iv(this.addr,t)}function jw(n,t){n.uniform1uiv(this.addr,t)}function Kw(n,t){n.uniform2uiv(this.addr,t)}function $w(n,t){n.uniform3uiv(this.addr,t)}function Jw(n,t){n.uniform4uiv(this.addr,t)}function Qw(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Md:o=Ng;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function tT(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Og,r[o])}function eT(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ug,r[o])}function nT(n,t,e){let i=this.cache,s=t.length,r=Bh(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dg,r[o])}function iT(n){switch(n){case 5126:return Bw;case 35664:return zw;case 35665:return kw;case 35666:return Hw;case 35674:return Vw;case 35675:return Gw;case 35676:return Ww;case 5124:case 35670:return Xw;case 35667:case 35671:return Yw;case 35668:case 35672:return qw;case 35669:case 35673:return Zw;case 5125:return jw;case 36294:return Kw;case 36295:return $w;case 36296:return Jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Qw;case 35679:case 36299:case 36307:return tT;case 35680:case 36300:case 36308:case 36293:return eT;case 36289:case 36303:case 36311:case 36292:return nT}}var Sd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fw(e.type)}},bd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iT(e.type)}},Ed=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yd=/(\w+)(\])?(\[|\.)?/g;function yg(n,t){n.seq.push(t),n.map[t.id]=t}function sT(n,t,e){let i=n.name,s=i.length;for(yd.lastIndex=0;;){let r=yd.exec(i),o=yd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yg(e,l===void 0?new Sd(a,n,t):new bd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ed(a),yg(e,u)),e=u}}}var To=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);sT(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function vg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var rT=37297,oT=0;function aT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Mg=new Zt;function cT(n){se._getMatrix(Mg,se.workingColorSpace,n);let t=`mat3( ${Mg.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case ba:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Sg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+aT(n.getShaderSource(t),a)}else return r}function lT(n,t){let e=cT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var hT={[Zf]:"Linear",[jf]:"Reinhard",[Kf]:"Cineon",[$f]:"ACESFilmic",[Qf]:"AgX",[Va]:"Neutral",[Jf]:"Custom"};function uT(n,t){let e=hT[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dh=new v;function fT(){se.getLuminanceCoefficients(Dh);let n=Dh.x.toFixed(4),t=Dh.y.toFixed(4),e=Dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function pT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qa(n){return n!==""}function bg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gT=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(n){return n.replace(gT,xT)}var _T=new Map;function xT(n,t){let e=Kt[t];if(e===void 0){let i=_T.get(t);if(i!==void 0)e=Kt[i],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return wd(e)}var yT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wg(n){return n.replace(yT,vT)}function vT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var MT={[pr]:"SHADOWMAP_TYPE_PCF",[yo]:"SHADOWMAP_TYPE_VSM"};function ST(n){return MT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bT={[Gs]:"ENVMAP_TYPE_CUBE",[gr]:"ENVMAP_TYPE_CUBE",[Ga]:"ENVMAP_TYPE_CUBE_UV"};function ET(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":bT[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var wT={[gr]:"ENVMAP_MODE_REFRACTION"};function TT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AT={[qf]:"ENVMAP_BLENDING_MULTIPLY",[Vm]:"ENVMAP_BLENDING_MIX",[Gm]:"ENVMAP_BLENDING_ADD"};function RT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":AT[n.combine]||"ENVMAP_BLENDING_NONE"}function CT(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function IT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ST(e),l=ET(e),h=TT(e),u=RT(e),f=CT(e),d=dT(e),m=pT(r),_=s.createProgram(),p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qa).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qa).join(`
`),g.length>0&&(g+=`
`)):(p=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),g=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?uT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,lT("linearToOutputTexel",e.outputColorSpace),fT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),o=wd(o),o=bg(o,e),o=Eg(o,e),a=wd(a),a=bg(a,e),a=Eg(a,e),o=wg(o),a=wg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=x+p+o,S=x+g+a,b=vg(s,s.VERTEX_SHADER,A),w=vg(s,s.FRAGMENT_SHADER,S);s.attachShader(_,b),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(w)||"",z=N.trim(),j=F.trim(),X=L.trim(),Q=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,w);else{let K=Sg(s,b,"vertex"),W=Sg(s,w,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+K+`
`+W)}else z!==""?Gt("WebGLProgram: Program Info Log:",z):(j===""||X==="")&&(H=!1);H&&(P.diagnostics={runnable:Q,programLog:z,vertexShader:{log:j,prefix:p},fragmentShader:{log:X,prefix:g}})}s.deleteShader(b),s.deleteShader(w),y=new To(s,_),T=mT(s,_)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,rT)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oT++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}var PT=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ad(t),e.set(t,i)),i}},Ad=class{constructor(t){this.id=PT++,this.code=t,this.usedTimes=0}};function LT(n){return n===Xi||n===ja||n===Ka}function NT(n,t,e,i,s,r){let o=new uo,a=new Td,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,T,C,P,N,F){let L=P.fog,z=N.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Q=t.get(y.envMap||j,X),H=Q&&Q.mapping===Ga?Q.image.height:null,K=d[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&Gt("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=W!==void 0?W.length:0,at=0;z.morphAttributes.position!==void 0&&(at=1),z.morphAttributes.normal!==void 0&&(at=2),z.morphAttributes.color!==void 0&&(at=3);let Ut,it,rt,B;if(K){let be=qi[K];Ut=be.vertexShader,it=be.fragmentShader}else{Ut=y.vertexShader,it=y.fragmentShader;let be=a.getVertexShaderStage(y),fe=a.getFragmentShaderStage(y);a.update(y,be,fe),rt=be.id,B=fe.id}let q=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),mt=N.isInstancedMesh===!0,ut=N.isBatchedMesh===!0,Pt=!!y.map,he=!!y.matcap,Yt=!!Q,$t=!!y.aoMap,re=!!y.lightMap,qt=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Ge=!!y.displacementMap,fn=!!y.emissiveMap,Te=!!y.metalnessMap,Ie=!!y.roughnessMap,U=y.anisotropy>0,_n=y.clearcoat>0,ge=y.dispersion>0,I=y.retroreflectivity>0,M=y.iridescence>0,k=y.sheen>0,Y=y.transmission>0,$=U&&!!y.anisotropyMap,dt=_n&&!!y.clearcoatMap,gt=_n&&!!y.clearcoatNormalMap,J=_n&&!!y.clearcoatRoughnessMap,nt=M&&!!y.iridescenceMap,_t=M&&!!y.iridescenceThicknessMap,Bt=k&&!!y.sheenColorMap,St=k&&!!y.sheenRoughnessMap,xt=!!y.specularMap,zt=!!y.specularColorMap,Wt=!!y.specularIntensityMap,Jt=Y&&!!y.transmissionMap,O=Y&&!!y.thicknessMap,yt=!!y.gradientMap,et=!!y.alphaMap,vt=y.alphaTest>0,At=!!y.alphaHash,ot=!!y.extensions,Vt=Ri;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let Ot={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:it,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:B,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ut,batchingColor:ut&&N._colorsTexture!==null,instancing:mt,instancingColor:mt&&N.instanceColor!==null,instancingMorph:mt&&N.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Pt,matcap:he,envMap:Yt,envMapMode:Yt&&Q.mapping,envMapCubeUVHeight:H,aoMap:$t,lightMap:re,bumpMap:qt,normalMap:xe,displacementMap:Ge,emissiveMap:fn,normalMapObjectSpace:xe&&y.normalMapType===qm,normalMapTangentSpace:xe&&y.normalMapType===Ih,packedNormalMap:xe&&y.normalMapType===Ih&&LT(y.normalMap.format),metalnessMap:Te,roughnessMap:Ie,anisotropy:U,anisotropyMap:$,clearcoat:_n,clearcoatMap:dt,clearcoatNormalMap:gt,clearcoatRoughnessMap:J,dispersion:ge,retroreflection:I,iridescence:M,iridescenceMap:nt,iridescenceThicknessMap:_t,sheen:k,sheenColorMap:Bt,sheenRoughnessMap:St,specularMap:xt,specularColorMap:zt,specularIntensityMap:Wt,transmission:Y,transmissionMap:Jt,thicknessMap:O,gradientMap:yt,opaque:y.transparent===!1&&y.blending===vo&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:vt,alphaHash:At,combine:y.combine,mapUv:Pt&&m(y.map.channel),aoMapUv:$t&&m(y.aoMap.channel),lightMapUv:re&&m(y.lightMap.channel),bumpMapUv:qt&&m(y.bumpMap.channel),normalMapUv:xe&&m(y.normalMap.channel),displacementMapUv:Ge&&m(y.displacementMap.channel),emissiveMapUv:fn&&m(y.emissiveMap.channel),metalnessMapUv:Te&&m(y.metalnessMap.channel),roughnessMapUv:Ie&&m(y.roughnessMap.channel),anisotropyMapUv:$&&m(y.anisotropyMap.channel),clearcoatMapUv:dt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:gt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:St&&m(y.sheenRoughnessMap.channel),specularMapUv:xt&&m(y.specularMap.channel),specularColorMapUv:zt&&m(y.specularColorMap.channel),specularIntensityMapUv:Wt&&m(y.specularIntensityMap.channel),transmissionMapUv:Jt&&m(y.transmissionMap.channel),thicknessMapUv:O&&m(y.thicknessMap.channel),alphaMapUv:et&&m(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xe||U),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Pt||et),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:at,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Pt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:fn&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fe,flipSided:y.side===ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)T.push(C),T.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(T,y),x(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function x(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function A(y){let T=d[y.type],C;if(T){let P=qi[T];C=ag.clone(P.uniforms)}else C=y.uniforms;return C}function S(y,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new IT(n,T,y,s),l.push(C),h.set(T,C)),C}function b(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:A,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:R}}function DT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function OT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ag(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,p,g){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},n[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=p,x.group=g),t++,x}function c(f,d,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let A=a(f,d,m,_,p,g);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):e.push(A)}function l(f,d,m,_,p,g){let x=a(f,d,m,_,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||OT),i.length>1&&i.sort(d||Ag),s.length>1&&s.sort(d||Ag)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function UT(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Rg,n.set(i,[o])):s>=r.length?(o=new Rg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function FT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new v,color:new tt};break;case"SpotLight":e={position:new v,direction:new v,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new v,color:new tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new v,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":e={color:new tt,position:new v,halfWidth:new v,halfHeight:new v};break}return n[t.id]=e,e}}}function BT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var zT=0;function kT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function HT(n){let t=new FT,e=BT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new v);let s=new v,r=new wt,o=new wt;function a(l){let h=0,u=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,x=0,A=0,S=0,b=0,w=0,R=0,y=0,T=0,C=0;l.sort(kT);for(let N=0,F=l.length;N<F;N++){let L=l[N],z=L.color,j=L.intensity,X=L.distance,Q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xi?Q=L.shadow.map.texture:Q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*j,u+=z.g*j,f+=z.b*j;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],j);C++}else if(L.isSunLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=Q;let st=K.getViewportCount();for(let at=0;at<st;at++)i.sunShadowMatrix[_+at]=K.getMatrix(at),i.sunShadowCascade[_+at]=K._cascadeData[at];_+=st,m++}i.sun[d]=H,d++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=L.shadow.matrix,b++}i.directional[p]=H,p++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(z).multiplyScalar(j),H.distance=X,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[x]=H;let K=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,K.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=K.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=Q,R++}x++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy(z).multiplyScalar(j),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=H,A++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=L.shadow.matrix,w++}i.point[g]=H,g++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(j),H.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[S]=H,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==A||P.hemiLength!==S||P.numSunShadows!==m||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==R||P.numSpotMaps!==y||P.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=A,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+y-T,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,P.sunLength=d,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=A,P.hemiLength=S,P.numSunShadows=m,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=R,P.numSpotMaps=y,P.numLightProbes=C,i.version=zT++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let x=0,A=l.length;x<A;x++){let S=l[x];if(S.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(S.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function Cg(n){let t=new HT(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function c(f){s.push(f)}function l(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function VT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cg(n),t.set(s,[a])):r>=o.length?(a=new Cg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var GT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WT=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XT=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],YT=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],Ig=new wt,Ja=new v,vd=new v;function qT(n,t,e){let i=new mo,s=new Mt,r=new Mt,o=new oe,a=new Il,c=new Pl,l={},h=e.maxTextureSize,u={[Vi]:ke,[ke]:Vi,[Fe]:Fe},f=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:GT,fragmentShader:WT}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Dt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(w,R,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===bm&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let T=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==this.type;F&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let j=w[L],X=j.shadow;if(X===void 0){Gt("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let Q=X.getFrameExtents();s.multiply(Q),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,X.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=H,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===yo){if(j.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new zn(s.x,s.y,{format:Xi,type:Qn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Fs(s.x,s.y,Jn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=ki,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on}else j.isPointLight?(X.map=new Oh(s.x),X.map.depthTexture=new Al(s.x,Ci)):(X.map=new zn(s.x,s.y),X.map.depthTexture=new Fs(s.x,s.y,Ci)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=ki,this.type===pr?(X.map.depthTexture.compareFunction=H?Lh:Ph,X.map.depthTexture.minFilter=Ue,X.map.depthTexture.magFilter=Ue):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,y);for(let W=0;W<K;W++){let st=X.getCamera(W);if(j.isPointLight){let at=X.camera,Ut=X.matrix,it=j.distance||at.far;it!==at.far&&(at.far=it,at.updateProjectionMatrix()),Ja.setFromMatrixPosition(j.matrixWorld),at.position.copy(Ja),vd.copy(at.position),vd.add(XT[W]),at.up.copy(YT[W]),at.lookAt(vd),at.updateMatrixWorld(),Ut.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Ig.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ig,at.coordinateSystem,at.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,W),n.clear();else{W===0&&(n.setRenderTarget(X.map),n.clear());let at=X.getViewport(W);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),N.viewport(o)}i=X.getFrustum(W),S(R,y,st,j,this.type)}X.isPointLightShadow!==!0&&this.type===yo&&x(X,y),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(T,C,P)};function x(w,R){let y=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new zn(s.x,s.y,{format:Xi,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,y,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,y,d,_,null)}function A(w,R,y,T){let C=null,P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=C.uuid,F=R.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let z=L[F];z===void 0&&(z=C.clone(),L[F]=z,R.addEventListener("dispose",b)),C=z}if(C.visible=R.visible,C.wireframe=R.wireframe,T===yo?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:u[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=y}return C}function S(w,R,y,T,C){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===yo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let F=t.update(w),L=w.material;if(Array.isArray(L)){let z=F.groups;for(let j=0,X=z.length;j<X;j++){let Q=z[j],H=L[Q.materialIndex];if(H&&H.visible){let K=A(w,H,T,C);w.onBeforeShadow(n,w,R,y,F,K,Q),n.renderBufferDirect(y,null,F,K,w,Q),w.onAfterShadow(n,w,R,y,F,K,Q)}}}else if(L.visible){let z=A(w,L,T,C);w.onBeforeShadow(n,w,R,y,F,z,null),n.renderBufferDirect(y,null,F,z,w,null),w.onAfterShadow(n,w,R,y,F,z,null)}}let N=w.children;for(let F=0,L=N.length;F<L;F++)S(N[F],R,y,T,C)}function b(w){w.target.removeEventListener("dispose",b);for(let y in l){let T=l[y],C=w.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function ZT(n,t){function e(){let O=!1,yt=new oe,et=null,vt=new oe(0,0,0,0);return{setMask:function(At){et!==At&&!O&&(n.colorMask(At,At,At,At),et=At)},setLocked:function(At){O=At},setClear:function(At,ot,Vt,Ot,be){be===!0&&(At*=Ot,ot*=Ot,Vt*=Ot),yt.set(At,ot,Vt,Ot),vt.equals(yt)===!1&&(n.clearColor(At,ot,Vt,Ot),vt.copy(yt))},reset:function(){O=!1,et=null,vt.set(-1,0,0,0)}}}function i(){let O=!1,yt=!1,et=null,vt=null,At=null;return{setReversed:function(ot){if(yt!==ot){let Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),yt=ot;let Ot=At;At=null,this.setClear(Ot)}},getReversed:function(){return yt},setTest:function(ot){ot?q(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(ot){et!==ot&&!O&&(n.depthMask(ot),et=ot)},setFunc:function(ot){if(yt&&(ot=rg[ot]),vt!==ot){switch(ot){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case ro:n.depthFunc(n.LEQUAL);break;case xl:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=ot}},setLocked:function(ot){O=ot},setClear:function(ot){At!==ot&&(At=ot,yt&&(ot=1-ot),n.clearDepth(ot))},reset:function(){O=!1,et=null,vt=null,At=null,yt=!1}}}function s(){let O=!1,yt=null,et=null,vt=null,At=null,ot=null,Vt=null,Ot=null,be=null;return{setTest:function(fe){O||(fe?q(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(fe){yt!==fe&&!O&&(n.stencilMask(fe),yt=fe)},setFunc:function(fe,xi,Fi){(et!==fe||vt!==xi||At!==Fi)&&(n.stencilFunc(fe,xi,Fi),et=fe,vt=xi,At=Fi)},setOp:function(fe,xi,Fi){(ot!==fe||Vt!==xi||Ot!==Fi)&&(n.stencilOp(fe,xi,Fi),ot=fe,Vt=xi,Ot=Fi)},setLocked:function(fe){O=fe},setClear:function(fe){be!==fe&&(n.clearStencil(fe),be=fe)},reset:function(){O=!1,yt=null,et=null,vt=null,At=null,ot=null,Vt=null,Ot=null,be=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,A=null,S=null,b=null,w=null,R=null,y=new tt(0,0,0),T=0,C=!1,P=null,N=null,F=null,L=null,z=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=Q>=2);let K=null,W={},st=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),Ut=new oe().fromArray(st),it=new oe().fromArray(at);function rt(O,yt,et,vt){let At=new Uint8Array(4),ot=n.createTexture();n.bindTexture(O,ot),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<et;Vt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(yt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return ot}let B={};B[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(ro),qt(!1),xe(Vf),q(n.CULL_FACE),$t(Gi);function q(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function ht(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function mt(O,yt){return f[O]!==yt?(n.bindFramebuffer(O,yt),f[O]=yt,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=yt),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function ut(O,yt){let et=m,vt=!1;if(O){et=d.get(yt),et===void 0&&(et=[],d.set(yt,et));let At=O.textures;if(et.length!==At.length||et[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Vt=At.length;ot<Vt;ot++)et[ot]=n.COLOR_ATTACHMENT0+ot;et.length=At.length,vt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,vt=!0);vt&&n.drawBuffers(et)}function Pt(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let he={[mr]:n.FUNC_ADD,[wm]:n.FUNC_SUBTRACT,[Tm]:n.FUNC_REVERSE_SUBTRACT};he[Am]=n.MIN,he[Rm]=n.MAX;let Yt={[Cm]:n.ZERO,[Im]:n.ONE,[Pm]:n.SRC_COLOR,[Xf]:n.SRC_ALPHA,[Fm]:n.SRC_ALPHA_SATURATE,[Om]:n.DST_COLOR,[Nm]:n.DST_ALPHA,[Lm]:n.ONE_MINUS_SRC_COLOR,[Yf]:n.ONE_MINUS_SRC_ALPHA,[Um]:n.ONE_MINUS_DST_COLOR,[Dm]:n.ONE_MINUS_DST_ALPHA,[Bm]:n.CONSTANT_COLOR,[zm]:n.ONE_MINUS_CONSTANT_COLOR,[km]:n.CONSTANT_ALPHA,[Hm]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(O,yt,et,vt,At,ot,Vt,Ot,be,fe){if(O===Gi){p===!0&&(ht(n.BLEND),p=!1);return}if(p===!1&&(q(n.BLEND),p=!0),O!==Em){if(O!==g||fe!==C){if((x!==mr||b!==mr)&&(n.blendEquation(n.FUNC_ADD),x=mr,b=mr),fe)switch(O){case vo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFunc(n.ONE,n.ONE);break;case Gf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gf:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}A=null,S=null,w=null,R=null,y.set(0,0,0),T=0,g=O,C=fe}return}At=At||yt,ot=ot||et,Vt=Vt||vt,(yt!==x||At!==b)&&(n.blendEquationSeparate(he[yt],he[At]),x=yt,b=At),(et!==A||vt!==S||ot!==w||Vt!==R)&&(n.blendFuncSeparate(Yt[et],Yt[vt],Yt[ot],Yt[Vt]),A=et,S=vt,w=ot,R=Vt),(Ot.equals(y)===!1||be!==T)&&(n.blendColor(Ot.r,Ot.g,Ot.b,be),y.copy(Ot),T=be),g=O,C=!1}function re(O,yt){O.side===Fe?ht(n.CULL_FACE):q(n.CULL_FACE);let et=O.side===ke;yt&&(et=!et),qt(et),O.blending===vo&&O.transparent===!1?$t(Gi):$t(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let vt=O.stencilWrite;a.setTest(vt),vt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function xe(O){O!==Mm?(q(n.CULL_FACE),O!==N&&(O===Vf?n.cullFace(n.BACK):O===Sm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),N=O}function Ge(O){O!==F&&(X&&n.lineWidth(O),F=O)}function fn(O,yt,et){O?(q(n.POLYGON_OFFSET_FILL),(L!==yt||z!==et)&&(L=yt,z=et,o.getReversed()&&(yt=-yt),n.polygonOffset(yt,et))):ht(n.POLYGON_OFFSET_FILL)}function Te(O){O?q(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Ie(O){O===void 0&&(O=n.TEXTURE0+j-1),K!==O&&(n.activeTexture(O),K=O)}function U(O,yt,et){et===void 0&&(K===null?et=n.TEXTURE0+j-1:et=K);let vt=W[et];vt===void 0&&(vt={type:void 0,texture:void 0},W[et]=vt),(vt.type!==O||vt.texture!==yt)&&(K!==et&&(n.activeTexture(et),K=et),n.bindTexture(O,yt||B[O]),vt.type=O,vt.texture=yt)}function _n(){let O=W[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function M(){try{n.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function k(){try{n.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function dt(){try{n.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function gt(){try{n.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function J(){try{n.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function nt(){try{n.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function _t(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function Bt(O,yt){u[O]!==yt&&(n.pixelStorei(O,yt),u[O]=yt)}function St(O){Ut.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ut.copy(O))}function xt(O){it.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),it.copy(O))}function zt(O,yt){let et=l.get(yt);et===void 0&&(et=new WeakMap,l.set(yt,et));let vt=et.get(O);vt===void 0&&(vt=n.getUniformBlockIndex(yt,O.name),et.set(O,vt))}function Wt(O,yt){let vt=l.get(yt).get(O);c.get(yt)!==vt&&(n.uniformBlockBinding(yt,vt,O.__bindingPointIndex),c.set(yt,vt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,W={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,A=null,S=null,b=null,w=null,R=null,y=new tt(0,0,0),T=0,C=!1,P=null,N=null,F=null,L=null,z=null,Ut.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ht,bindFramebuffer:mt,drawBuffers:ut,useProgram:Pt,setBlending:$t,setMaterial:re,setFlipSided:qt,setCullFace:xe,setLineWidth:Ge,setPolygonOffset:fn,setScissorTest:Te,activeTexture:Ie,bindTexture:U,unbindTexture:_n,compressedTexImage2D:ge,compressedTexImage3D:I,texImage2D:J,texImage3D:nt,pixelStorei:Bt,getParameter:_t,updateUBOMapping:zt,uniformBlockBinding:Wt,texStorage2D:dt,texStorage3D:gt,texSubImage2D:M,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:$,scissor:St,viewport:xt,reset:Jt}}function jT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,M){return m?new OffscreenCanvas(I,M):Ea("canvas")}function p(I,M,k){let Y=1,$=ge(I);if(($.width>k||$.height>k)&&(Y=k/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let dt=Math.floor(Y*$.width),gt=Math.floor(Y*$.height);f===void 0&&(f=_(dt,gt));let J=M?_(dt,gt):f;return J.width=dt,J.height=gt,J.getContext("2d").drawImage(I,0,0,dt,gt),Gt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+dt+"x"+gt+")."),J}else return"data"in I&&Gt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function g(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,M,k,Y,$,dt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let gt;Y&&(gt=t.get("EXT_texture_norm16"),gt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),k===n.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),M===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),k===n.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),k===n.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let nt=dt?ba:se.getTransfer($);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=nt===pe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),k===n.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(I,M){let k;return I?M===null||M===Ci||M===So?k=n.DEPTH24_STENCIL8:M===Jn?k=n.DEPTH32F_STENCIL8:M===Mo&&(k=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===So?k=n.DEPTH_COMPONENT24:M===Jn?k=n.DEPTH_COMPONENT32F:M===Mo&&(k=n.DEPTH_COMPONENT16),k}function w(I,M){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==Ue?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function R(I){let M=I.target;M.removeEventListener("dispose",R),T(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function y(I){let M=I.target;M.removeEventListener("dispose",y),P(M)}function T(I){let M=i.get(I);if(M.__webglInit===void 0)return;let k=I.source,Y=d.get(k);if(Y){let $=Y[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(I),Object.keys(Y).length===0&&d.delete(k)}i.remove(I)}function C(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let k=I.source,Y=d.get(k);delete Y[M.__cacheKey],o.memory.textures--}function P(I){let M=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let $=0;$<M.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(M.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)n.deleteFramebuffer(M.__webglFramebuffer[Y]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=I.textures;for(let Y=0,$=k.length;Y<$;Y++){let dt=i.get(k[Y]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(I)}let N=0;function F(){N=0}function L(){return N}function z(I){N=I}function j(){let I=N;return I>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function X(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Q(I,M){let k=i.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let Y=I.image;if(Y===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(k,I,M);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function H(I,M){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,M);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function K(I,M){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function W(I,M){let k=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){mt(k,I,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let st={[bi]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},at={[on]:n.NEAREST,[Xm]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[ql]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},Ut={[jm]:n.NEVER,[tg]:n.ALWAYS,[Km]:n.LESS,[Ph]:n.LEQUAL,[$m]:n.EQUAL,[Lh]:n.GEQUAL,[Jm]:n.GREATER,[Qm]:n.NOTEQUAL};function it(I,M){if(M.type===Jn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ue||M.magFilter===ql||M.magFilter===Wa||M.magFilter===Wi||M.minFilter===Ue||M.minFilter===ql||M.minFilter===Wa||M.minFilter===Wi)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,st[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,at[M.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,at[M.minFilter]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===on||M.minFilter!==Wa&&M.minFilter!==Wi||M.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function rt(I,M){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",R));let Y=M.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let dt=X(M);if(dt!==I.__cacheKey){$[dt]===void 0&&($[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[dt].usedTimes++;let gt=$[I.__cacheKey];gt!==void 0&&($[I.__cacheKey].usedTimes--,gt.usedTimes===0&&C(M)),I.__cacheKey=dt,I.__webglTexture=$[dt].texture}return k}function B(I,M,k){return Math.floor(Math.floor(I/k)/M)}function q(I,M,k,Y){let dt=I.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,Y,M.data);else{dt.sort((Bt,St)=>Bt.start-St.start);let gt=0;for(let Bt=1;Bt<dt.length;Bt++){let St=dt[gt],xt=dt[Bt],zt=St.start+St.count,Wt=B(xt.start,M.width,4),Jt=B(St.start,M.width,4);xt.start<=zt+1&&Wt===Jt&&B(xt.start+xt.count-1,M.width,4)===Wt?St.count=Math.max(St.count,xt.start+xt.count-St.start):(++gt,dt[gt]=xt)}dt.length=gt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Bt=0,St=dt.length;Bt<St;Bt++){let xt=dt[Bt],zt=Math.floor(xt.start/4),Wt=Math.ceil(xt.count/4),Jt=zt%M.width,O=Math.floor(zt/M.width),yt=Wt,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),e.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Jt,O,yt,et,k,Y,M.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ht(I,M,k){let Y=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=n.TEXTURE_3D);let $=rt(I,M),dt=M.source;e.bindTexture(Y,I.__webglTexture,n.TEXTURE0+k);let gt=i.get(dt);if(dt.version!==gt.__version||$===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let et=se.getPrimaries(se.workingColorSpace),vt=M.colorSpace===Ii?null:se.getPrimaries(M.colorSpace),At=M.colorSpace===Ii||et===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let nt=p(M.image,!1,s.maxTextureSize);nt=_n(M,nt);let _t=r.convert(M.format,M.colorSpace),Bt=r.convert(M.type),St=S(M.internalFormat,_t,Bt,M.normalized,M.colorSpace,M.isVideoTexture);it(Y,M);let xt,zt=M.mipmaps,Wt=M.isVideoTexture!==!0,Jt=gt.__version===void 0||$===!0,O=dt.dataReady,yt=w(M,nt);if(M.isDepthTexture)St=b(M.format===Ws,M.type),Jt&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,St,nt.width,nt.height,0,_t,Bt,null));else if(M.isDataTexture)if(zt.length>0){Wt&&Jt&&e.texStorage2D(n.TEXTURE_2D,yt,St,zt[0].width,zt[0].height);for(let et=0,vt=zt.length;et<vt;et++)xt=zt[et],Wt?O&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,xt.width,xt.height,_t,Bt,xt.data):e.texImage2D(n.TEXTURE_2D,et,St,xt.width,xt.height,0,_t,Bt,xt.data);M.generateMipmaps=!1}else Wt?(Jt&&e.texStorage2D(n.TEXTURE_2D,yt,St,nt.width,nt.height),O&&q(M,nt,_t,Bt)):e.texImage2D(n.TEXTURE_2D,0,St,nt.width,nt.height,0,_t,Bt,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Wt&&Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,St,zt[0].width,zt[0].height,nt.depth);for(let et=0,vt=zt.length;et<vt;et++)if(xt=zt[et],M.format!==ti)if(_t!==null)if(Wt){if(O)if(M.layerUpdates.size>0){let At=pd(xt.width,xt.height,M.format,M.type);for(let ot of M.layerUpdates){let Vt=xt.data.subarray(ot*At/xt.data.BYTES_PER_ELEMENT,(ot+1)*At/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,ot,xt.width,xt.height,1,_t,Vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,xt.width,xt.height,nt.depth,_t,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,St,xt.width,xt.height,nt.depth,0,xt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,xt.width,xt.height,nt.depth,_t,Bt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,St,xt.width,xt.height,nt.depth,0,_t,Bt,xt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Wt&&Jt&&e.texStorage2D(n.TEXTURE_2D,yt,St,zt[0].width,zt[0].height);for(let et=0,vt=zt.length;et<vt;et++)xt=zt[et],M.format!==ti?_t!==null?Wt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,St,xt.width,xt.height,0,xt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?O&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,xt.width,xt.height,_t,Bt,xt.data):e.texImage2D(n.TEXTURE_2D,et,St,xt.width,xt.height,0,_t,Bt,xt.data)}else if(M.isDataArrayTexture)if(Wt){if(Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,St,nt.width,nt.height,nt.depth),O)if(M.layerUpdates.size>0){let et=pd(nt.width,nt.height,M.format,M.type);for(let vt of M.layerUpdates){let At=nt.data.subarray(vt*et/nt.data.BYTES_PER_ELEMENT,(vt+1)*et/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,nt.width,nt.height,1,_t,Bt,At)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Bt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,_t,Bt,nt.data);else if(M.isData3DTexture)Wt?(Jt&&e.texStorage3D(n.TEXTURE_3D,yt,St,nt.width,nt.height,nt.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Bt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,_t,Bt,nt.data);else if(M.isFramebufferTexture){if(Jt)if(Wt)e.texStorage2D(n.TEXTURE_2D,yt,St,nt.width,nt.height);else{let et=nt.width,vt=nt.height;for(let At=0;At<yt;At++)e.texImage2D(n.TEXTURE_2D,At,St,et,vt,0,_t,Bt,null),et>>=1,vt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let et=n.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),nt.parentNode!==et){et.appendChild(nt),u.add(M),et.onpaint=vt=>{let At=vt.changedElements;for(let ot of u)At.includes(ot.image)&&(ot.needsUpdate=!0)},et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let At=n.RGBA,ot=n.RGBA,Vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,At,ot,Vt,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Wt&&Jt){let et=ge(zt[0]);e.texStorage2D(n.TEXTURE_2D,yt,St,et.width,et.height)}for(let et=0,vt=zt.length;et<vt;et++)xt=zt[et],Wt?O&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,_t,Bt,xt):e.texImage2D(n.TEXTURE_2D,et,St,_t,Bt,xt);M.generateMipmaps=!1}else if(Wt){if(Jt){let et=ge(nt);e.texStorage2D(n.TEXTURE_2D,yt,St,et.width,et.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Bt,nt)}else e.texImage2D(n.TEXTURE_2D,0,St,_t,Bt,nt);g(M)&&x(Y),gt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function mt(I,M,k){if(M.image.length!==6)return;let Y=rt(I,M),$=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let dt=i.get($);if($.version!==dt.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);let gt=se.getPrimaries(se.workingColorSpace),J=M.colorSpace===Ii?null:se.getPrimaries(M.colorSpace),nt=M.colorSpace===Ii||gt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let _t=M.isCompressedTexture||M.image[0].isCompressedTexture,Bt=M.image[0]&&M.image[0].isDataTexture,St=[];for(let ot=0;ot<6;ot++)!_t&&!Bt?St[ot]=p(M.image[ot],!0,s.maxCubemapSize):St[ot]=Bt?M.image[ot].image:M.image[ot],St[ot]=_n(M,St[ot]);let xt=St[0],zt=r.convert(M.format,M.colorSpace),Wt=r.convert(M.type),Jt=S(M.internalFormat,zt,Wt,M.normalized,M.colorSpace),O=M.isVideoTexture!==!0,yt=dt.__version===void 0||Y===!0,et=$.dataReady,vt=w(M,xt);it(n.TEXTURE_CUBE_MAP,M);let At;if(_t){O&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,xt.width,xt.height);for(let ot=0;ot<6;ot++){At=St[ot].mipmaps;for(let Vt=0;Vt<At.length;Vt++){let Ot=At[Vt];M.format!==ti?zt!==null?O?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Ot.width,Ot.height,zt,Ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,Jt,Ot.width,Ot.height,0,Ot.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Ot.width,Ot.height,zt,Wt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,Jt,Ot.width,Ot.height,0,zt,Wt,Ot.data)}}}else{if(At=M.mipmaps,O&&yt){At.length>0&&vt++;let ot=ge(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Jt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Bt){O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,St[ot].width,St[ot].height,zt,Wt,St[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,St[ot].width,St[ot].height,0,zt,Wt,St[ot].data);for(let Vt=0;Vt<At.length;Vt++){let be=At[Vt].image[ot].image;O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,be.width,be.height,zt,Wt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,Jt,be.width,be.height,0,zt,Wt,be.data)}}else{O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Wt,St[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,zt,Wt,St[ot]);for(let Vt=0;Vt<At.length;Vt++){let Ot=At[Vt];O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,zt,Wt,Ot.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,Jt,zt,Wt,Ot.image[ot])}}}g(M)&&x(n.TEXTURE_CUBE_MAP),dt.__version=$.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ut(I,M,k,Y,$,dt){let gt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),nt=S(k.internalFormat,gt,J,k.normalized,k.colorSpace),_t=i.get(M),Bt=i.get(k);if(Bt.__renderTarget=M,!_t.__hasExternalTextures){let St=Math.max(1,M.width>>dt),xt=Math.max(1,M.height>>dt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,dt,nt,St,xt,M.depth,0,gt,J,null):e.texImage2D($,dt,nt,St,xt,0,gt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,Bt.__webglTexture,0,Te(M)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,Bt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(I,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let Y=M.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,dt=b(M.stencilBuffer,$),gt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(M),dt,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(M),dt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,dt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,I)}else{let Y=M.textures;for(let $=0;$<Y.length;$++){let dt=Y[$],gt=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),nt=S(dt.internalFormat,gt,J,dt.normalized,dt.colorSpace);Ie(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(M),nt,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(M),nt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,nt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(I,M,k){let Y=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(M.depthTexture);if($.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y){if($.__webglInit===void 0&&($.__webglInit=!0,M.depthTexture.addEventListener("dispose",R)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),it(n.TEXTURE_CUBE_MAP,M.depthTexture);let _t=r.convert(M.depthTexture.format),Bt=r.convert(M.depthTexture.type),St;M.depthTexture.format===ki?St=n.DEPTH_COMPONENT24:M.depthTexture.format===Ws&&(St=n.DEPTH24_STENCIL8);for(let xt=0;xt<6;xt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,St,M.width,M.height,0,_t,Bt,null)}}else Q(M.depthTexture,0);let dt=$.__webglTexture,gt=Te(M),J=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,nt=M.depthTexture.format===Ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ki)Ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,J,dt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,nt,J,dt,0);else if(M.depthTexture.format===Ws)Ie(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,J,dt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,nt,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(I){let M=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=Y}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)he(M.__webglFramebuffer[Y],I,Y);else{let Y=I.texture.mipmaps;Y&&Y.length>0?he(M.__webglFramebuffer[0],I,0):he(M.__webglFramebuffer,I,0)}else if(k){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=n.createRenderbuffer(),Pt(M.__webglDepthbuffer[Y],I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,dt)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Pt(M.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,M,k){let Y=i.get(I);M!==void 0&&ut(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Yt(I)}function re(I){let M=I.texture,k=i.get(I),Y=i.get(M);I.addEventListener("dispose",y);let $=I.textures,dt=I.isWebGLCubeRenderTarget===!0,gt=$.length>1;if(gt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=M.version,o.memory.textures++),dt){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let nt=0;nt<M.mipmaps.length;nt++)k.__webglFramebuffer[J][nt]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(gt)for(let J=0,nt=$.length;J<nt;J++){let _t=i.get($[J]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ie(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let nt=$[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let _t=r.convert(nt.format,nt.colorSpace),Bt=r.convert(nt.type),St=S(nt.internalFormat,_t,Bt,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),xt=Te(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,St,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),it(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps&&M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)ut(k.__webglFramebuffer[J][nt],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,nt);else ut(k.__webglFramebuffer[J],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);g(M)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let J=0,nt=$.length;J<nt;J++){let _t=$[J],Bt=i.get(_t),St=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(St=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,Bt.__webglTexture),it(St,_t),ut(k.__webglFramebuffer,I,_t,n.COLOR_ATTACHMENT0+J,St,0),g(_t)&&x(St)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,Y.__webglTexture),it(J,M),M.mipmaps&&M.mipmaps.length>0)for(let nt=0;nt<M.mipmaps.length;nt++)ut(k.__webglFramebuffer[nt],I,M,n.COLOR_ATTACHMENT0,J,nt);else ut(k.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,J,0);g(M)&&x(J),e.unbindTexture()}I.depthBuffer&&Yt(I)}function qt(I){let M=I.textures;for(let k=0,Y=M.length;k<Y;k++){let $=M[k];if(g($)){let dt=A(I),gt=i.get($).__webglTexture;e.bindTexture(dt,gt),x(dt),e.unbindTexture()}}}let xe=[],Ge=[];function fn(I){if(I.samples>0){if(Ie(I)===!1){let M=I.textures,k=I.width,Y=I.height,$=n.COLOR_BUFFER_BIT,dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(I),J=M.length>1;if(J)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let nt=I.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[_t]);let Bt=i.get(M[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,$,n.NEAREST),c===!0&&(xe.length=0,Ge.length=0,xe.push(n.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(xe.push(dt),Ge.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,gt.__webglColorRenderbuffer[_t]);let Bt=i.get(M[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function Ie(I){let M=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(I){let M=o.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function _n(I,M){let k=I.colorSpace,Y=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Sa&&k!==Ii&&(se.getTransfer(k)===pe?(Y!==ti||$!==bn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",k)),M}function ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=F,this.getTextureUnits=L,this.setTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=$t,this.setupRenderTarget=re,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Ie,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function KT(n,t){function e(i,s=Ii){let r,o=se.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ed)return n.BYTE;if(i===nd)return n.SHORT;if(i===Mo)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===rd)return n.ALPHA;if(i===od)return n.RGB;if(i===ti)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===bo)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===Xi)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===Xa||i===Ya||i===qa||i===Za)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===eh||i===nh||i===ih)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===rh||i===oh||i===ah||i===ch||i===ja||i===lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sh||i===rh)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ah)return r.COMPRESSED_R11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===_h||i===xh||i===yh||i===vh||i===Mh||i===Sh||i===bh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eh||i===wh||i===Th)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Eh)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Rh||i===Ka||i===Ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $T=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JT=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ye({vertexShader:$T,fragmentShader:JT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Rd,g={},x=e.getContextAttributes(),A=null,S=null,b=[],w=[],R=new Mt,y=null,T=null,C=new Mn;C.viewport=new oe;let P=new Mn;P.viewport=new oe;let N=[C,P],F=new Wl,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=b[B];return q===void 0&&(q=new fo,b[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=b[B];return q===void 0&&(q=new fo,b[B]=q),q.getGripSpace()},this.getHand=function(B){let q=b[B];return q===void 0&&(q=new fo,b[B]=q),q.getHandSpace()};function j(B){let q=w.indexOf(B.inputSource);if(q===-1)return;let ht=b[q];ht!==void 0&&(ht.update(B.inputSource,B.frame,l||o),ht.dispatchEvent({type:B.type,data:B.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Q);for(let B=0;B<b.length;B++){let q=w[B];q!==null&&(w[B]=null,b[B].disconnect(q))}L=null,z=null,p.reset();for(let B in g)delete g[B];if(t.setRenderTarget(A),d=null,f=null,u=null,s=null,S=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),T!==null){let B=T.camera;B.fov=T.fov,B.zoom=T.zoom,B.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,mt=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Ws:ki,mt=x.stencil?So:Ci);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new zn(f.textureWidth,f.textureHeight,{format:ti,type:bn,depthTexture:new Fs(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new zn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(B){for(let q=0;q<B.removed.length;q++){let ht=B.removed[q],mt=w.indexOf(ht);mt>=0&&(w[mt]=null,b[mt].disconnect(ht))}for(let q=0;q<B.added.length;q++){let ht=B.added[q],mt=w.indexOf(ht);if(mt===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=w.length){w.push(ht),mt=Pt;break}else if(w[Pt]===null){w[Pt]=ht,mt=Pt;break}if(mt===-1)break}let ut=b[mt];ut&&ut.connect(ht)}}let H=new v,K=new v;function W(B,q,ht){H.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(ht.matrixWorld);let mt=H.distanceTo(K),ut=q.projectionMatrix.elements,Pt=ht.projectionMatrix.elements,he=ut[14]/(ut[10]-1),Yt=ut[14]/(ut[10]+1),$t=(ut[9]+1)/ut[5],re=(ut[9]-1)/ut[5],qt=(ut[8]-1)/ut[0],xe=(Pt[8]+1)/Pt[0],Ge=he*qt,fn=he*xe,Te=mt/(-qt+xe),Ie=Te*-qt;if(q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ie),B.translateZ(Te),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ut[10]===-1)B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let U=he+Te,_n=Yt+Te,ge=Ge-Ie,I=fn+(mt-Ie),M=$t*Yt/_n*U,k=re*Yt/_n*U;B.projectionMatrix.makePerspective(ge,I,M,k,U,_n),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function st(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let q=B.near,ht=B.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),F.near=P.near=C.near=q,F.far=P.far=C.far=ht,(L!==F.near||z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,z=F.far),F.layers.mask=B.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let mt=B.parent,ut=F.cameras;st(F,mt);for(let Pt=0;Pt<ut.length;Pt++)st(ut[Pt],mt);ut.length===2?W(F,C,P):F.projectionMatrix.copy(C.projectionMatrix),T===null&&B.isPerspectiveCamera&&(T={camera:B,fov:B.fov,zoom:B.zoom}),at(B,F,mt)};function at(B,q,ht){ht===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(ht.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=co*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(B){return g[B]};let Ut=null;function it(B,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let mt=!1;ht.length!==F.cameras.length&&(F.cameras.length=0,mt=!0);for(let Yt=0;Yt<ht.length;Yt++){let $t=ht[Yt],re=null;if(d!==null)re=d.getViewport($t);else{let xe=u.getViewSubImage(f,$t);re=xe.viewport,Yt===0&&(t.setRenderTargetTextures(S,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(S))}let qt=N[Yt];qt===void 0&&(qt=new Mn,qt.layers.enable(Yt),qt.viewport=new oe,N[Yt]=qt),qt.matrix.fromArray($t.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray($t.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(re.x,re.y,re.width,re.height),Yt===0&&(F.matrix.copy(qt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),mt===!0&&F.cameras.push(qt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Yt=u.getDepthInformation(ht[0]);Yt&&Yt.isValid&&Yt.texture&&p.init(Yt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Yt=0;Yt<ht.length;Yt++){let $t=ht[Yt].camera;if($t){let re=g[$t];re||(re=new La,g[$t]=re);let qt=u.getCameraImage($t);re.sourceTexture=qt}}}}for(let ht=0;ht<b.length;ht++){let mt=w[ht],ut=b[ht];mt!==null&&ut!==void 0&&ut.update(mt,q,l||o)}Ut&&Ut(B,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),m=null}let rt=new Pg;rt.setAnimationLoop(it),this.setAnimationLoop=function(B){Ut=B},this.dispose=function(){}}},QT=new wt,Fg=new Zt;Fg.set(-1,0,0,0,1,0,0,0,1);function tA(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,ud(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,A,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,x,A):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ke&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ke&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),A=x.envMap,S=x.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(QT.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Fg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=A*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eA(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let w=b.program;i.uniformBlockBinding(S,w)}function l(S,b){let w=s[S.id];w===void 0&&(p(S),w=h(S),s[S.id]=w,S.addEventListener("dispose",x));let R=b.program;i.updateUBOMapping(S,R);let y=t.render.frame;r[S.id]!==y&&(f(S),r[S.id]=y)}function h(S){let b=u();S.__bindingPointIndex=b;let w=n.createBuffer(),R=S.__size,y=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return Xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=s[S.id],w=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let y=0,T=w.length;y<T;y++){let C=w[y];if(Array.isArray(C))for(let P=0,N=C.length;P<N;P++)d(C[P],y,P,R);else d(C,y,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,b,w,R){if(_(S,b,w,R)===!0){let y=S.__offset,T=S.value;if(Array.isArray(T)){let C=0;for(let P=0;P<T.length;P++){let N=T[P],F=g(N);m(N,S.__data,C),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(C+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,S.__data)}}function m(S,b,w){typeof S=="number"||typeof S=="boolean"?b[0]=S:S.isMatrix3?(b[0]=S.elements[0],b[1]=S.elements[1],b[2]=S.elements[2],b[3]=0,b[4]=S.elements[3],b[5]=S.elements[4],b[6]=S.elements[5],b[7]=0,b[8]=S.elements[6],b[9]=S.elements[7],b[10]=S.elements[8],b[11]=0):ArrayBuffer.isView(S)?b.set(new S.constructor(S.buffer,S.byteOffset,b.length)):S.toArray(b,w)}function _(S,b,w,R){let y=S.value,T=b+"_"+w;if(R[T]===void 0)return typeof y=="number"||typeof y=="boolean"?R[T]=y:ArrayBuffer.isView(y)?R[T]=y.slice():R[T]=y.clone(),!0;{let C=R[T];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(S){let b=S.uniforms,w=0,R=16;for(let T=0,C=b.length;T<C;T++){let P=Array.isArray(b[T])?b[T]:[b[T]];for(let N=0,F=P.length;N<F;N++){let L=P[N],z=Array.isArray(L.value)?L.value:[L.value];for(let j=0,X=z.length;j<X;j++){let Q=z[j],H=g(Q),K=w%R,W=K%H.boundary,st=K+W;w+=W,st!==0&&R-st<H.storage&&(w+=R-st),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=H.storage}}}let y=w%R;return y>0&&(w+=R-y),S.__size=w,S.__cache={},this}function g(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){let b=S.target;b.removeEventListener("dispose",x);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function A(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:A}}var nA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function iA(){return Yi===null&&(Yi=new Hi(nA,16,16,Xi,Qn),Yi.name="DFG_LUT",Yi.minFilter=Ue,Yi.magFilter=Ue,Yi.wrapS=ci,Yi.wrapT=ci,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Uh=class{constructor(t={}){let{canvas:e=ng(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,p=new Set([Ql,Jl,$l]),g=new Set([bn,Ci,Mo,So,jl,Kl]),x=new Uint32Array(4),A=new Int32Array(4),S=new v,b=null,w=null,R=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,N=null,F=null,L=null,z=null;this._outputColorSpace=ze;let j=0,X=0,Q=null,H=-1,K=null,W=new oe,st=new oe,at=null,Ut=new tt(0),it=0,rt=e.width,B=e.height,q=1,ht=null,mt=null,ut=new oe(0,0,rt,B),Pt=new oe(0,0,rt,B),he=!1,Yt=new mo,$t=!1,re=!1,qt=new wt,xe=new v,Ge=new oe,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ie(){return Q===null?q:1}let U=i;function _n(E,D){return e.getContext(E,D)}let ge,I,M,k,Y,$,dt,gt,J,nt,_t,Bt,St,xt,zt,Wt,Jt,O,yt,et,vt,At,ot;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",xi,!1),U===null){let D="webgl2";if(U=_n(D,E),U===null)throw _n(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",xi,!1),Xt("WebGLRenderer: "+E.message),E}function Vt(){ge=new hw(U),ge.init(),vt=new KT(U,ge),I=new tw(U,ge,t,vt),M=new ZT(U,ge),I.reversedDepthBuffer&&f&&M.buffers.depth.setReversed(!0),F=U.createFramebuffer(),L=U.createFramebuffer(),z=U.createFramebuffer(),k=new dw(U),Y=new DT,$=new jT(U,ge,M,Y,I,vt,k),dt=new lw(C),gt=new mS(U),At=new JE(U,gt),J=new uw(U,gt,k,At),nt=new mw(U,J,gt,At,k),O=new pw(U,I,$),zt=new ew(Y),_t=new NT(C,dt,ge,I,At,zt),Bt=new tA(C,Y),St=new UT,xt=new VT(ge),Jt=new $E(C,dt,M,nt,m,c),Wt=new qT(C,nt,I),ot=new eA(U,k,I,M),yt=new QE(U,ge,k),et=new fw(U,ge,k),k.programs=_t.programs,C.capabilities=I,C.extensions=ge,C.properties=Y,C.renderLists=St,C.shadowMap=Wt,C.state=M,C.info=k}_!==bn&&(T=new _w(_,e.width,e.height,a,s,r));let Ot=new Cd(C,U);this.xr=Ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(rt,B,!1))},this.getSize=function(E){return E.set(rt,B)},this.setSize=function(E,D,Z=!0){if(Ot.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=E,B=D,e.width=Math.floor(E*q),e.height=Math.floor(D*q),Z===!0&&(e.style.width=E+"px",e.style.height=D+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(rt*q,B*q).floor()},this.setDrawingBufferSize=function(E,D,Z){rt=E,B=D,q=Z,e.width=Math.floor(E*Z),e.height=Math.floor(D*Z),this.setViewport(0,0,E,D)},this.setEffects=function(E){if(_===bn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let D=0;D<E.length;D++)if(E[D].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(W)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,D,Z,V){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,D,Z,V),M.viewport(W.copy(ut).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Pt)},this.setScissor=function(E,D,Z,V){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,D,Z,V),M.scissor(st.copy(Pt).multiplyScalar(q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(E){M.setScissorTest(he=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,Z=!0){let V=0;if(E){let G=!1;if(Q!==null){let Tt=Q.texture.format;G=p.has(Tt)}if(G){let Tt=Q.texture.type,It=g.has(Tt),Et=Jt.getClearColor(),Lt=Jt.getClearAlpha(),Ft=Et.r,Qt=Et.g,ie=Et.b;It?(x[0]=Ft,x[1]=Qt,x[2]=ie,x[3]=Lt,U.clearBufferuiv(U.COLOR,0,x)):(A[0]=Ft,A[1]=Qt,A[2]=ie,A[3]=Lt,U.clearBufferiv(U.COLOR,0,A))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",xi,!1),Jt.dispose(),St.dispose(),xt.dispose(),Y.dispose(),dt.dispose(),nt.dispose(),At.dispose(),ot.dispose(),_t.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",P0),Ot.removeEventListener("sessionend",L0),sr.stop()};function be(E){E.preventDefault(),cd("WebGLRenderer: Context Lost."),P=!0}function fe(){cd("WebGLRenderer: Context Restored."),P=!1;let E=k.autoReset,D=Wt.enabled,Z=Wt.autoUpdate,V=Wt.needsUpdate,G=Wt.type;Vt(),k.autoReset=E,Wt.enabled=D,Wt.autoUpdate=Z,Wt.needsUpdate=V,Wt.type=G}function xi(E){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fi(E){let D=E.target;D.removeEventListener("dispose",Fi),$1(D)}function $1(E){J1(E),Y.remove(E)}function J1(E){let D=Y.get(E).programs;D!==void 0&&(D.forEach(function(Z){_t.releaseProgram(Z)}),E.isShaderMaterial&&_t.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,Z,V,G,Tt){D===null&&(D=fn);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,Et=eM(E,D,Z,V,G);M.setMaterial(V,It);let Lt=Z.index,Ft=1;if(V.wireframe===!0){if(Lt=J.getWireframeAttribute(Z),Lt===void 0)return;Ft=2}let Qt=Z.drawRange,ie=Z.attributes.position,Nt=Qt.start*Ft,de=(Qt.start+Qt.count)*Ft;Tt!==null&&(Nt=Math.max(Nt,Tt.start*Ft),de=Math.min(de,(Tt.start+Tt.count)*Ft)),Lt!==null?(Nt=Math.max(Nt,0),de=Math.min(de,Lt.count)):ie!=null&&(Nt=Math.max(Nt,0),de=Math.min(de,ie.count));let We=de-Nt;if(We<0||We===1/0)return;At.setup(G,V,Et,Z,Lt);let Ae,Me=yt;if(Lt!==null&&(Ae=gt.get(Lt),Me=et,Me.setIndex(Ae)),G.isMesh)V.wireframe===!0?(M.setLineWidth(V.wireframeLinewidth*Ie()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(G.isLine){let xn=V.linewidth;xn===void 0&&(xn=1),M.setLineWidth(xn*Ie()),G.isLineSegments?Me.setMode(U.LINES):G.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else G.isPoints?Me.setMode(U.POINTS):G.isSprite&&Me.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let xn=G._multiDrawStarts,Ct=G._multiDrawCounts,In=G._multiDrawCount,le=Lt?gt.get(Lt).bytesPerElement:1,oi=Y.get(V).currentProgram.getUniforms();for(let Bi=0;Bi<In;Bi++)oi.setValue(U,"_gl_DrawID",Bi),Me.render(xn[Bi]/le,Ct[Bi])}else if(G.isInstancedMesh)Me.renderInstances(Nt,We,G.count);else if(Z.isInstancedBufferGeometry){let xn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,xn);Me.renderInstances(Nt,We,Ct)}else Me.render(Nt,We)};function I0(E,D,Z,V){N!==null&&E.isNodeMaterial&&N.setObject(V,E),$t===!0&&zt.setState(E,Z,!1),E.transparent===!0&&E.side===Fe&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,Vc(E,D,V),E.side=Vi,E.needsUpdate=!0,Vc(E,D,V),E.side=Fe):Vc(E,D,V)}this.compile=function(E,D,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,D,Z),w=xt.get(Z),w.init(D),y.push(w),Z.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),E!==Z&&E.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),re=this.localClippingEnabled,$t=zt.init(this.clippingPlanes,re),$t===!0&&zt.setGlobalState(this.clippingPlanes,D),N!==null&&Wt.render(w.state.shadowsArray,Z,D);let V=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Tt=G.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){let Et=Tt[It];I0(Et,Z,D,G),V.add(Et)}else I0(Tt,Z,D,G),V.add(Tt)}),w=y.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(E,D,Z=null){let V=this.compile(E,D,Z);return new Promise(G=>{function Tt(){if(V.forEach(function(It){let Lt=Y.get(It).currentProgram;(Lt===void 0||Lt.isReady())&&V.delete(It)}),V.size===0){G(E);return}setTimeout(Tt,10)}ge.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let of=null;function Q1(E){of&&of(E)}function P0(){sr.stop()}function L0(){sr.start()}let sr=new Pg;sr.setAnimationLoop(Q1),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(E){of=E,Ot.setAnimationLoop(E),E===null?sr.stop():sr.start()},Ot.addEventListener("sessionstart",P0),Ot.addEventListener("sessionend",L0),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,D);let Z=Ot.enabled===!0&&Ot.isPresenting===!0,V=T!==null&&(Q===null||Z)&&T.begin(C,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(D),D=Ot.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,D,Q),w=xt.get(E,y.length),w.init(D),w.state.textureUnits=$.getTextureUnits(),y.push(w),qt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Yt.setFromProjectionMatrix(qt,Si,D.reversedDepth),re=this.localClippingEnabled,$t=zt.init(this.clippingPlanes,re),b=St.get(E,R.length),b.init(),R.push(b),Ot.enabled===!0&&Ot.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&af(It,D,-1/0,C.sortObjects)}af(E,D,0,C.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&b.sort(ht,mt),Te=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Te&&Jt.addToRenderList(b,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$t===!0&&zt.beginShadows();let G=w.state.shadowsArray;if(Wt.render(G,E,D),$t===!0&&zt.endShadows(),(V&&T.hasRenderPass())===!1){let It=b.opaque,Et=b.transmissive;if(w.setupLights(),D.isArrayCamera){let Lt=D.cameras;if(Et.length>0)for(let Ft=0,Qt=Lt.length;Ft<Qt;Ft++){let ie=Lt[Ft];D0(It,Et,E,ie)}Te&&Jt.render(E);for(let Ft=0,Qt=Lt.length;Ft<Qt;Ft++){let ie=Lt[Ft];N0(b,E,ie,ie.viewport)}}else Et.length>0&&D0(It,Et,E,D),Te&&Jt.render(E),N0(b,E,D)}Q!==null&&X===0&&($.updateMultisampleRenderTarget(Q),$.updateRenderTargetMipmap(Q)),V&&T.end(C),E.isScene===!0&&E.onAfterRender(C,E,D),At.resetDefaultState(),H=-1,K=null,y.pop(),y.length>0?(w=y[y.length-1],$.setTextureUnits(w.state.textureUnits),$t===!0&&zt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?b=R[R.length-1]:b=null,N!==null&&N.renderEnd()};function af(E,D,Z,V){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLightProbeGrid)w.pushLightProbeGrid(E);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Yt)){V&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(qt);let It=nt.update(E),Et=E.material;Et.visible&&b.push(E,It,Et,Z,Ge.z,null,D)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Yt))){let It=nt.update(E),Et=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ge.copy(It.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(qt)),Array.isArray(Et)){let Lt=It.groups;for(let Ft=0,Qt=Lt.length;Ft<Qt;Ft++){let ie=Lt[Ft],Nt=Et[ie.materialIndex];Nt&&Nt.visible&&b.push(E,It,Nt,Z,Ge.z,ie,D)}}else Et.visible&&b.push(E,It,Et,Z,Ge.z,null,D)}}let Tt=E.children;for(let It=0,Et=Tt.length;It<Et;It++)af(Tt[It],D,Z,V)}function N0(E,D,Z,V){let{opaque:G,transmissive:Tt,transparent:It}=E;w.setupLightsView(Z),$t===!0&&zt.setGlobalState(C.clippingPlanes,Z),V&&M.viewport(W.copy(V)),G.length>0&&Hc(G,D,Z),Tt.length>0&&Hc(Tt,D,Z),It.length>0&&Hc(It,D,Z),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function D0(E,D,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Nt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new zn(1,1,{generateMipmaps:!0,type:Nt?Qn:bn,minFilter:Wi,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[V.id],It=V.viewport||W;Tt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Ft=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(Ut),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),Te&&Jt.render(Z);let Qt=C.toneMapping;C.toneMapping=Ri;let ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),$t===!0&&zt.setGlobalState(C.clippingPlanes,V),Hc(E,Z,V),$.updateMultisampleRenderTarget(Tt),$.updateRenderTargetMipmap(Tt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let de=0,We=D.length;de<We;de++){let Ae=D[de],{object:Me,geometry:xn,material:Ct,group:In}=Ae;if(Ct.side===Fe&&Me.layers.test(V.layers)){let le=Ct.side;Ct.side=ke,Ct.needsUpdate=!0,O0(Me,Z,V,xn,Ct,In),Ct.side=le,Ct.needsUpdate=!0,Nt=!0}}Nt===!0&&($.updateMultisampleRenderTarget(Tt),$.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,Lt,Ft),C.setClearColor(Ut,it),ie!==void 0&&(V.viewport=ie),C.toneMapping=Qt}function Hc(E,D,Z){let V=D.isScene===!0?D.overrideMaterial:null;for(let G=0,Tt=E.length;G<Tt;G++){let It=E[G],{object:Et,geometry:Lt,group:Ft}=It,Qt=It.material;Qt.allowOverride===!0&&V!==null&&(Qt=V),Et.layers.test(Z.layers)&&O0(Et,D,Z,Lt,Qt,Ft)}}function O0(E,D,Z,V,G,Tt){N!==null&&G.isNodeMaterial&&N.setObject(E,G),E.onBeforeRender(C,D,Z,V,G,Tt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(C,D,Z,V,E,Tt),G.transparent===!0&&G.side===Fe&&G.forceSinglePass===!1?(G.side=ke,G.needsUpdate=!0,C.renderBufferDirect(Z,D,V,G,E,Tt),G.side=Vi,G.needsUpdate=!0,C.renderBufferDirect(Z,D,V,G,E,Tt),G.side=Fe):C.renderBufferDirect(Z,D,V,G,E,Tt),E.onAfterRender(C,D,Z,V,G,Tt)}function Vc(E,D,Z){D.isScene!==!0&&(D=fn);let V=Y.get(E),G=w.state.lights,Tt=w.state.shadowsArray,It=G.state.version,Et=_t.getParameters(E,G.state,Tt,D,Z,w.state.lightProbeGridArray),Lt=_t.getProgramCacheKey(Et),Ft=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=dt.get(E.envMap||V.environment,Qt),V.envMapRotation=V.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",Fi),Ft=new Map,V.programs=Ft);let ie=Ft.get(Lt);if(ie!==void 0){if(V.currentProgram===ie&&V.lightsStateVersion===It)return F0(E,Et),ie}else Et.uniforms=_t.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,Et),E.onBeforeCompile(Et,C),ie=_t.acquireProgram(Et,Lt),Ft.set(Lt,ie),V.uniforms=Et.uniforms;let Nt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=zt.uniform),F0(E,Et),V.needsLights=iM(E),V.lightsStateVersion=It,V.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.sunLights.value=G.state.sun,Nt.sunLightShadows.value=G.state.sunShadow,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.sunShadowMatrix.value=G.state.sunShadowMatrix,Nt.sunShadowCascade.value=G.state.sunShadowCascade,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=ie,V.uniformsList=null,ie}function U0(E){if(E.uniformsList===null){let D=E.currentProgram.getUniforms();E.uniformsList=To.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function F0(E,D){let Z=Y.get(E);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function tM(E,D){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;S.setFromMatrixPosition(D.matrixWorld);for(let Z=0,V=E.length;Z<V;Z++){let G=E[Z];if(G.texture!==null&&G.boundingBox.containsPoint(S))return G}return null}function eM(E,D,Z,V,G){D.isScene!==!0&&(D=fn),$.resetTextureUnits();let Tt=D.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,Et=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:se.workingColorSpace,Lt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=dt.get(V.envMap||It,Lt),Qt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ie=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Nt=!!Z.morphAttributes.position,de=!!Z.morphAttributes.normal,We=!!Z.morphAttributes.color,Ae=Ri;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let Me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xn=Me!==void 0?Me.length:0,Ct=Y.get(V),In=w.state.lights;if($t===!0&&(re===!0||E!==K)){let Ee=E===K&&V.id===H;zt.setState(V,E,Ee)}let le=!1;V.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==In.state.version||Ct.outputColorSpace!==Et||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Ft||V.fog===!0&&Ct.fog!==Tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==zt.numPlanes||Ct.numIntersection!==zt.numIntersection)||Ct.vertexAlphas!==Qt||Ct.vertexTangents!==ie||Ct.morphTargets!==Nt||Ct.morphNormals!==de||Ct.morphColors!==We||Ct.toneMapping!==Ae||Ct.morphTargetsCount!==xn||!!Ct.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(le=!0):(le=!0,Ct.__version=V.version);let oi=Ct.currentProgram;le===!0&&(oi=Vc(V,D,G),N&&V.isNodeMaterial&&N.onUpdateProgram(V,oi,Ct));let Bi=!1,Rs=!1,Hr=!1,ye=oi.getUniforms(),Be=Ct.uniforms;if(M.useProgram(oi.program)&&(Bi=!0,Rs=!0,Hr=!0),V.id!==H&&(H=V.id,Rs=!0),Ct.needsLights){let Ee=tM(w.state.lightProbeGridArray,G);Ct.lightProbeGrid!==Ee&&(Ct.lightProbeGrid=Ee,Rs=!0)}if(Bi||K!==E){M.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ye.setValue(U,"projectionMatrix",E.projectionMatrix),ye.setValue(U,"viewMatrix",E.matrixWorldInverse);let Is=ye.map.cameraPosition;Is!==void 0&&Is.setValue(U,xe.setFromMatrixPosition(E.matrixWorld)),I.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,Rs=!0,Hr=!0)}if(Ct.needsLights&&(In.state.sunShadowMap.length>0&&ye.setValue(U,"sunShadowMap",In.state.sunShadowMap,$),In.state.directionalShadowMap.length>0&&ye.setValue(U,"directionalShadowMap",In.state.directionalShadowMap,$),In.state.spotShadowMap.length>0&&ye.setValue(U,"spotShadowMap",In.state.spotShadowMap,$),In.state.pointShadowMap.length>0&&ye.setValue(U,"pointShadowMap",In.state.pointShadowMap,$)),G.isSkinnedMesh){ye.setOptional(U,G,"bindMatrix"),ye.setOptional(U,G,"bindMatrixInverse");let Ee=G.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ye.setValue(U,"boneTexture",Ee.boneTexture,$))}G.isBatchedMesh&&(ye.setOptional(U,G,"batchingTexture"),ye.setValue(U,"batchingTexture",G._matricesTexture,$),ye.setOptional(U,G,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",G._indirectTexture,$),ye.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",G._colorsTexture,$));let Cs=Z.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&O.update(G,Z,oi),(Rs||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,ye.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Be.envMapIntensity.value=D.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=iA()),Rs){if(ye.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&nM(Be,Hr),Tt&&V.fog===!0&&Bt.refreshFogUniforms(Be,Tt),Bt.refreshMaterialUniforms(Be,V,q,B,w.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.lightProbeGrid){let Ee=Ct.lightProbeGrid;Be.probesSH.value=Ee.texture,Be.probesMin.value.copy(Ee.boundingBox.min),Be.probesMax.value.copy(Ee.boundingBox.max),Be.probesResolution.value.copy(Ee.resolution)}To.upload(U,U0(Ct),Be,$)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(To.upload(U,U0(Ct),Be,$),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(U,"center",G.center),ye.setValue(U,"modelViewMatrix",G.modelViewMatrix),ye.setValue(U,"normalMatrix",G.normalMatrix),ye.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Ee=V.uniformsGroups;for(let Is=0,Vr=Ee.length;Is<Vr;Is++){let z0=Ee[Is];ot.update(z0,oi),ot.bind(z0,oi)}}return oi}function nM(E,D){E.ambientLightColor.needsUpdate=D,E.lightProbe.needsUpdate=D,E.sunLights.needsUpdate=D,E.sunLightShadows.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function iM(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,D,Z){let V=Y.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Y.get(E.texture).__webglTexture=D,Y.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){let Z=Y.get(E);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,Z=0){Q=E,j=D,X=Z;let V=null,G=!1,Tt=!1;if(E){let Et=Y.get(E);if(Et.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(U.FRAMEBUFFER,Et.__webglFramebuffer),W.copy(E.viewport),st.copy(E.scissor),at=E.scissorTest,M.viewport(W),M.scissor(st),M.setScissorTest(at),H=-1;return}else if(Et.__webglFramebuffer===void 0)$.setupRenderTarget(E);else if(Et.__hasExternalTextures)$.rebindTextures(E,Y.get(E.texture).__webglTexture,Y.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Y.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(E)}}let Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Ft=Y.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?V=Ft[D][Z]:V=Ft[D],G=!0):E.samples>0&&$.useMultisampledRTT(E)===!1?V=Y.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[Z]:V=Ft,W.copy(E.viewport),st.copy(E.scissor),at=E.scissorTest}else W.copy(ut).multiplyScalar(q).floor(),st.copy(Pt).multiplyScalar(q).floor(),at=he;if(Z!==0&&(V=F),M.bindFramebuffer(U.FRAMEBUFFER,V)&&M.drawBuffers(E,V),M.viewport(W),M.scissor(st),M.setScissorTest(at),G){let Et=Y.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Et.__webglTexture,Z)}else if(Tt){let Et=D;for(let Lt=0;Lt<E.textures.length;Lt++){let Ft=Y.get(E.textures[Lt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Lt,Ft.__webglTexture,Z,Et)}}else if(E!==null&&Z!==0){let Et=Y.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,Z)}H=-1};function B0(E){let D=Y.get(E);return(D.__readFormat!==E.format||D.__readType!==E.type)&&(D.__readFormat=E.format,D.__readType=E.type,D.__formatReadable=I.textureFormatReadable(E.format),D.__typeReadable=I.textureTypeReadable(E.type)),D}this.readRenderTargetPixels=function(E,D,Z,V,G,Tt,It,Et=0){if(!(E&&E.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt){M.bindFramebuffer(U.FRAMEBUFFER,Lt);try{let Ft=E.textures[Et],Qt=Ft.format,ie=Ft.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let Nt=B0(Ft);if(Nt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-V&&Z>=0&&Z<=E.height-G&&U.readPixels(D,Z,V,G,vt.convert(Qt),vt.convert(ie),Tt)}finally{let Ft=Q!==null?Y.get(Q).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(E,D,Z,V,G,Tt,It,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Y.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt)if(D>=0&&D<=E.width-V&&Z>=0&&Z<=E.height-G){M.bindFramebuffer(U.FRAMEBUFFER,Lt);let Ft=E.textures[Et],Qt=Ft.format,ie=Ft.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let Nt=B0(Ft);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),U.readPixels(D,Z,V,G,vt.convert(Qt),vt.convert(ie),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let We=Q!==null?Y.get(Q).__webglFramebuffer:null;M.bindFramebuffer(U.FRAMEBUFFER,We);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sg(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(de),U.deleteSync(Ae),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,Z=0){let V=Math.pow(2,-Z),G=Math.floor(E.image.width*V),Tt=Math.floor(E.image.height*V),It=D!==null?D.x:0,Et=D!==null?D.y:0;$.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,It,Et,G,Tt),M.unbindTexture()},this.copyTextureToTexture=function(E,D,Z=null,V=null,G=0,Tt=0){let It,Et,Lt,Ft,Qt,ie,Nt,de,We,Ae=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(Z!==null)It=Z.max.x-Z.min.x,Et=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Ft=Z.min.x,Qt=Z.min.y,ie=Z.isBox3?Z.min.z:0;else{let Be=Math.pow(2,-G);It=Math.floor(Ae.width*Be),Et=Math.floor(Ae.height*Be),E.isDataArrayTexture?Lt=Ae.depth:E.isData3DTexture?Lt=Math.floor(Ae.depth*Be):Lt=1,Ft=0,Qt=0,ie=0}V!==null?(Nt=V.x,de=V.y,We=V.z):(Nt=0,de=0,We=0);let Me=vt.convert(D.format),xn=vt.convert(D.type),Ct;D.isData3DTexture?($.setTexture3D(D,0),Ct=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($.setTexture2DArray(D,0),Ct=U.TEXTURE_2D_ARRAY):($.setTexture2D(D,0),Ct=U.TEXTURE_2D),M.activeTexture(U.TEXTURE0),M.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),M.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),M.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let In=M.getParameter(U.UNPACK_ROW_LENGTH),le=M.getParameter(U.UNPACK_IMAGE_HEIGHT),oi=M.getParameter(U.UNPACK_SKIP_PIXELS),Bi=M.getParameter(U.UNPACK_SKIP_ROWS),Rs=M.getParameter(U.UNPACK_SKIP_IMAGES);M.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),M.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),M.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),M.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);let Hr=E.isDataArrayTexture||E.isData3DTexture,ye=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){let Be=Y.get(E),Cs=Y.get(D),Ee=Y.get(Be.__renderTarget),Is=Y.get(Cs.__renderTarget);M.bindFramebuffer(U.READ_FRAMEBUFFER,Ee.__webglFramebuffer),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,Is.__webglFramebuffer);for(let Vr=0;Vr<Lt;Vr++)Hr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(E).__webglTexture,G,ie+Vr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(D).__webglTexture,Tt,We+Vr)),U.blitFramebuffer(Ft,Qt,It,Et,Nt,de,It,Et,U.DEPTH_BUFFER_BIT,U.NEAREST);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Y.has(E)){let Be=Y.get(E),Cs=Y.get(D);M.bindFramebuffer(U.READ_FRAMEBUFFER,L),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let Ee=0;Ee<Lt;Ee++)Hr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.__webglTexture,G,ie+Ee):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Be.__webglTexture,G),ye?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Cs.__webglTexture,Tt,We+Ee):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Cs.__webglTexture,Tt),G!==0?U.blitFramebuffer(Ft,Qt,It,Et,Nt,de,It,Et,U.COLOR_BUFFER_BIT,U.NEAREST):ye?U.copyTexSubImage3D(Ct,Tt,Nt,de,We+Ee,Ft,Qt,It,Et):U.copyTexSubImage2D(Ct,Tt,Nt,de,Ft,Qt,It,Et);M.bindFramebuffer(U.READ_FRAMEBUFFER,null),M.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ye?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ct,Tt,Nt,de,We,It,Et,Lt,Me,xn,Ae.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,Tt,Nt,de,We,It,Et,Lt,Me,Ae.data):U.texSubImage3D(Ct,Tt,Nt,de,We,It,Et,Lt,Me,xn,Ae):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Tt,Nt,de,It,Et,Me,xn,Ae.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Tt,Nt,de,Ae.width,Ae.height,Me,Ae.data):U.texSubImage2D(U.TEXTURE_2D,Tt,Nt,de,It,Et,Me,xn,Ae);M.pixelStorei(U.UNPACK_ROW_LENGTH,In),M.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),M.pixelStorei(U.UNPACK_SKIP_PIXELS,oi),M.pixelStorei(U.UNPACK_SKIP_ROWS,Bi),M.pixelStorei(U.UNPACK_SKIP_IMAGES,Rs),Tt===0&&D.generateMipmaps&&U.generateMipmap(Ct),M.unbindTexture()},this.initRenderTarget=function(E){Y.get(E).__webglFramebuffer===void 0&&$.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$.setTextureCube(E,0):E.isData3DTexture?$.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$.setTexture2DArray(E,0):$.setTexture2D(E,0),M.unbindTexture()},this.resetState=function(){j=0,X=0,Q=null,M.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var pt=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),Xs=Object.freeze({flow:.22}),kn=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var tc=Object.freeze([{kind:"staghorn",sciName:"Acropora tortuosa",x:-1.6,z:-.55,scale:.95,tint:"blue",keepOut:.3},{kind:"staghorn",sciName:"Acropora yongei",x:0,z:-1.15,scale:.8,tint:"green",keepOut:.28},{kind:"torch",sciName:"Euphyllia glabrescens",x:-1.76,z:.74,scale:.9,keepOut:.36},{kind:"plate",sciName:"Montipora capricornis",x:1.82,z:.28,scale:.9,fromY:1.6,keepOut:.4},{kind:"brain",sciName:"Platygyra daedalea",x:1.32,z:1.5,scale:1,fromY:1,keepOut:.42},{kind:"toadstool",sciName:"Sarcophyton glaucum",x:-.22,z:-.38,scale:.72,keepOut:.3}]),Bg=Object.freeze([{x:-1.05,z:.36,fromY:1.1,color:16740270},{x:.62,z:.5,fromY:1.1,color:5234826},{x:1.35,z:.55,fromY:1,color:16754234},{x:-.5,z:.98,fromY:1,color:5814527},{x:-1.62,z:.1,fromY:1,color:13204479}]),pn=Object.freeze({bottle:Object.freeze({x:1.15,z:1.2}),feeder:Object.freeze({x:-2,z:.5})});function Ys(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var vr=(n,t,e)=>n+(t-n)*e,Id=n=>n*n*(3-2*n);function we(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=Id(n-i),a=Id(t-s),c=Id(e-r);return vr(vr(vr(Ys(i,s,r),Ys(i+1,s,r),o),vr(Ys(i,s+1,r),Ys(i+1,s+1,r),o),a),vr(vr(Ys(i,s,r+1),Ys(i+1,s,r+1),o),vr(Ys(i,s+1,r+1),Ys(i+1,s+1,r+1),o),a),c)}var sA=[[-1.4,.55,-.35,.72,.75,.85],[-1.55,1.45,-.5,.52,.75,.6],[-.8,2.2,-.4,.95,.27,.68],[-1.6,2.5,-.55,.4,.52,.42],[1.05,.5,-.2,1,.62,.9],[1.15,1.15,-.25,.68,.42,.62],[0,.62,-1.15,.5,.6,.4],[-.35,.36,.95,.4,.24,.3],[-1.75,.4,.75,.36,.3,.36]];function rA(n,t,e){let i=9;for(let[s,r,o,a,c,l]of sA){let h=(n-s)/a,u=(t-r)/c,f=(e-o)/l,d=Math.hypot(h,u,f),m=Math.hypot(h/a,u/c,f/l),_=m>1e-6?d*(d-1)/m:-.3,p=Math.max(0,1-Math.abs(i-_)/.2);i=Math.min(i,_)-p*p*.05}return i}function oA(n,t,e){let i=rA(n,t,e);return i<.7&&(i+=(we(n*1.9,t*2.1,e*1.9)-.5)*.36+(we(n*4.6+9,t*4.6,e*4.6)-.5)*.18+(we(n*11,t*11+3,e*11)-.5)*.06),i}var Co=(()=>{let s={x:-2.346,y:-.06,z:-1.9130000000000003},r=new Float32Array(3536*54),o=(a,c,l)=>a+68*(c+52*l);for(let a=0;a<54;a++)for(let c=0;c<52;c++)for(let l=0;l<68;l++)r[o(l,c,a)]=oA(s.x+l*.069,s.y+c*.069,s.z+a*.069);return{cell:.069,nx:68,ny:52,nz:54,origin:s,values:r,index:o}})();function ee(n,t,e){let{cell:i,nx:s,ny:r,nz:o,origin:a,values:c,index:l}=Co,h=Math.min(Math.max((n-a.x)/i,0),s-1.01),u=Math.min(Math.max((t-a.y)/i,0),r-1.01),f=Math.min(Math.max((e-a.z)/i,0),o-1.01),d=h|0,m=u|0,_=f|0,p=h-d,g=u-m,x=f-_,A=l(d,m,_),S=s,b=s*r,w=(R,y,T)=>R+(y-R)*T;return w(w(w(c[A],c[A+1],p),w(c[A+S],c[A+S+1],p),g),w(w(c[A+b],c[A+b+1],p),w(c[A+b+S],c[A+b+S+1],p),g),x)}function ps(n,t,e,i){return i.set(ee(n+.07,t,e)-ee(n-.07,t,e),ee(n,t+.07,e)-ee(n,t-.07,e),ee(n,t,e+.07)-ee(n,t,e-.07)).normalize()}function wn(n,t){return .34+(we(n*.8+3,1,t*.8)-.5)*.18+(we(n*2.4,5,t*2.4)-.5)*.05}var aA=3;function qe(n,t,e=4){let i=wn(n,t),s=e;for(let r=0;r<80&&s>i;r++){let o=ee(n,s,t);if(o<.012)return Math.max(cA(n,s,t),i);s-=Math.max(o*.7,.012)}return i}function cA(n,t,e){for(let i=0;i<aA;i++){let s=ee(n,t,e);if(s>=0)break;t-=s}return t}var ei=(()=>{let e=qe(1.12,-.12);return Object.freeze({x:1.12,z:-.12,y:e,crownY:e+.5})})();var ft=Math.PI*2,Rt=(n,t,e)=>Math.min(Math.max(n,t),e),Ze=n=>Rt(n,0,1),ct=(n,t,e)=>n+(t-n)*e;function lt(n,t,e){let i=Ze((e-n)/(t-n));return i*i*(3-2*i)}var ne=(n,t)=>1-Math.exp(-n*t),Mr=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function Pd(n,t="seed"){let e=()=>{n[t]=n[t]+1831565813|0;let i=n[t];return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,s)=>i+e()*(s-i),pick:i=>i[Math.floor(e()*i.length)],chance:i=>e()<i}}function ln(n){return Pd({seed:n})}function lA(){let{nx:n,ny:t,nz:e,values:i}=Co,s=Uint16Array.from(i,Ta.toHalfFloat),r=new ho(s,n,t,e);return r.format=bo,r.type=Qn,r.minFilter=Ue,r.magFilter=Ue,r.unpackAlignment=1,r.needsUpdate=!0,r}var{cell:zg,nx:hA,ny:uA,nz:fA,origin:Ld}=Co,kg={uRockField:{value:lA()},uRockOrigin:{value:new v(Ld.x,Ld.y,Ld.z)},uRockSize:{value:new v(hA,uA,fA).multiplyScalar(zg)}},Hg=`
  uniform highp sampler3D uRockField;
  uniform vec3 uRockOrigin, uRockSize;

  const float ROCK_SKIN = 0.006;
  const float FARTHEST = 0.08; // what is deeper in than this stays in: better hidden than torn

  float rockAt(vec3 p) {
    return texture(uRockField, (p - uRockOrigin + ${(zg/2).toFixed(5)}) / uRockSize).r;
  }

  // The field is steeper than the real distance where the rock is rough, so
  // the way out is measured by its slope, and walked in two goes.
  vec3 outOfRock(vec3 p) {
    const vec2 e = vec2(0.04, 0.0);
    vec3 start = p;
    for (int go = 0; go < 2; go++) {
      float depth = ROCK_SKIN - rockAt(p);
      if (depth <= 0.0) break;
      vec3 slope = vec3(
        rockAt(p + e.xyy) - rockAt(p - e.xyy),
        rockAt(p + e.yxy) - rockAt(p - e.yxy),
        rockAt(p + e.yyx) - rockAt(p - e.yyx)
      ) / (2.0 * e.x);
      p += slope * depth / max(dot(slope, slope), 1.0);
    }
    vec3 moved = p - start;
    float far = length(moved);
    return start + moved * min(1.0, FARTHEST / max(far, 1e-5));
  }
`;var dA=`
  vec2 reflectance(float r, float dotNV) {
    float lost = r * (0.425 + r * (-0.563 + 0.216 * r)
      + dotNV * (-1.038 + r * (3.108 - 0.648 * r) + dotNV * (0.106 - 0.935 * r)));
    float bias = exp2(0.273 + r * (-4.818 - 1.182 * r)
      + dotNV * (-9.98 + r * (47.038 + r * (-78.735 + 37.954 * r))
      + dotNV * r * (-56.831 + 60.624 * r)));
    return vec2(1.0 - lost - bias, bias);
  }
`,pA="uniform sampler2D dfgLUT;",mA=/texture2D\( dfgLUT, vec2\( ([\w.]+), (\w+) \) \)\.rg/g;for(let n of["lights_physical_pars_fragment","lights_fragment_begin"])Kt[n]=Kt[n].replace(pA,dA).replace(mA,"reflectance($1, $2)");function qs(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t.call(n,i,s),i.vertexShader=`#undef USE_SHADOWMAP
${i.vertexShader}`,i.fragmentShader=`#undef USE_SHADOWMAP
${i.fragmentShader}`},n.customProgramCacheKey=()=>`${e}:shadowless`,n}var Vg=`
  // The dancing net of light that a rippled surface casts below it.
  float caustics(vec2 p, float t) {
    float sum = 0.0;
    p *= 1.15;
    for (int i = 0; i < 3; i++) {
      p = mat2(0.8, 0.6, -0.6, 0.8) * p * 1.22
        + vec2(sin(p.y * 1.6 + t), cos(p.x * 1.4 - t * 0.8)) * 0.55;
      sum += 1.0 - min(abs(sin(p.x * 1.5) + cos(p.y * 1.5)), 1.0);
    }
    return pow(sum / 3.0, 2.6) * 4.0;
  }
`,Gg=`
  // The slow push and pull of the current. Neighbours feel almost the same
  // value, so soft things sway together instead of each on its own.
  vec3 current(vec3 p, float t) {
    float a = sin(t * 0.31 + p.x * 0.9 + p.z * 0.6);
    float b = sin(t * 0.23 - p.z * 1.1 + p.x * 0.4 + 1.7);
    float c = sin(t * 0.47 + p.y * 0.8 + p.x * 0.3 + 4.1);
    return vec3(a + 0.35 * c, 0.25 * b * c, b + 0.35 * a) * uFlow;
  }
`;var Zi={uTime:{value:0},uLight:{value:1},uFlow:{value:Xs.flow},uLevel:{value:pt.waterLevel},uTankMin:{value:new v(-pt.halfWidth,0,-pt.halfDepth)},uTankMax:{value:new v(pt.halfWidth,pt.waterLevel,pt.halfDepth)},uScatter:{value:new tt(880294)}},ec=`
  uniform float uTime, uLight, uFlow, uLevel;
  uniform vec3 uTankMin, uTankMax, uScatter;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  float valueNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash31(i), hash31(i + vec3(1, 0, 0)), f.x),
          mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x),
          mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }

  // Length of the sight line, camera to point, that runs through water.
  float waterPath(vec3 point) {
    vec3 ray = point - cameraPosition;
    float reach = length(ray);
    vec3 dir = ray / reach + 1e-5;
    vec3 a = (uTankMin - cameraPosition) / dir;
    vec3 b = (uTankMax - cameraPosition) / dir;
    vec3 lo = min(a, b);
    vec3 hi = max(a, b);
    float enter = max(max(max(lo.x, lo.y), lo.z), 0.0);
    float leave = min(min(min(hi.x, hi.y), hi.z), reach);
    return max(leave - enter, 0.0);
  }

  ${Vg}

  // Colour after its trip through water: red fades first, blue haze builds.
  vec3 seenThroughWater(vec3 color, vec3 point) {
    float path = waterPath(point);
    return color * exp(-path * vec3(0.060, 0.020, 0.012))
      + uScatter * uLight * (1.0 - exp(-path * 0.045));
  }

  ${Gg}
`,gA=`
  // Tilts a normal by the slope of a height that was computed in the shader.
  vec3 bumpNormal(vec3 normal, vec3 viewPosition, float height) {
    vec3 dpdx = dFdx(viewPosition);
    vec3 dpdy = dFdy(viewPosition);
    vec3 r1 = cross(dpdy, normal);
    vec3 r2 = cross(normal, dpdx);
    float det = dot(dpdx, r1);
    vec3 slope = sign(det) * (dFdx(height) * r1 + dFdy(height) * r2);
    return normalize(abs(det) * normal - slope);
  }
`,Wg=`
  varying vec3 vWorld;
  varying float vFacingUp;
`,_A=(n,t)=>`
  vec4 tankPosition = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    tankPosition = instanceMatrix * tankPosition;
  #endif
  tankPosition = modelMatrix * tankPosition;
  ${t?"tankPosition.xyz = outOfRock(tankPosition.xyz);":""}
  ${n?"tankPosition.xyz = clamp(tankPosition.xyz, uTankMin + 0.05, uTankMax - vec3(0.05, 0.03, 0.05));":""}
  vec4 mvPosition = viewMatrix * tankPosition;
  gl_Position = projectionMatrix * mvPosition;
  vWorld = tankPosition.xyz;
  vFacingUp = inverseTransformDirection(transformedNormal, viewMatrix).y;
`,xA=`
  {
    float depth = max(uLevel - vWorld.y, 0.0);
    float ripple = caustics(vWorld.xz + vWorld.y * 0.25, uTime * 0.55);
    float exposed = smoothstep(-0.3, 0.6, vFacingUp) * smoothstep(0.0, 0.5, depth);
    reflectedLight.directDiffuse *=
      mix(1.0, 0.62 + ripple * 1.1, exposed) * exp(-depth * vec3(0.07, 0.025, 0.012));
  }
`;function Tn(n,t={}){let{key:e="",uniforms:i={},vertexHead:s="",vertexNormal:r="",vertex:o="",keepInsideTank:a=!1,keepOutOfRock:c=!1,fragmentHead:l="",albedo:h="",normal:u="",emissive:f=""}=t;return n.onBeforeCompile=d=>{Object.assign(d.uniforms,Zi,c?kg:{},i);let m=c?Hg:"";d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${ec}${m}${Wg}${s}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${r}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${o}`).replace("#include <project_vertex>",_A(a,c)),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
${ec}${gA}${Wg}${l}`).replace("#include <color_fragment>",`#include <color_fragment>
${h}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${u}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${f}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${xA}`).replace("#include <opaque_fragment>",`outgoingLight = seenThroughWater(outgoingLight, vWorld);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`submerged:${e}:${a}:${c}`,n}var Xg=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function yA(){let{halfWidth:n,halfDepth:t,waterLevel:e}=pt,i=new Ye({side:ke,transparent:!0,depthWrite:!1,uniforms:Zi,vertexShader:Xg,fragmentShader:`
      ${ec}
      varying vec3 vWorld;

      void main() {
        float haze = 1.0 - exp(-waterPath(vWorld) * 0.085);
        float height = smoothstep(0.0, uLevel, vWorld.y);

        float slant = vWorld.x * 0.9 + vWorld.z * 0.6 - vWorld.y * 0.22;
        float shafts = pow(valueNoise(vec3(slant * 1.7, uTime * 0.08, 3.0)), 2.0)
          * valueNoise(vec3(slant * 4.1, uTime * 0.13, 9.0)) * height;

        vec3 color = uScatter * (0.55 + 0.9 * height) + vec3(0.4, 0.72, 0.95) * shafts * 0.7;
        gl_FragColor = vec4(color * uLight, clamp(haze + shafts * 0.22, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),s=new Dt(new Sn(1,1,1),i);return s.scale.set(n*2,e,t*2),s.position.y=e/2,s.renderOrder=-2,s}function vA(){let{halfWidth:n,halfDepth:t,waterLevel:e}=pt,i=new cn(n*2,t*2).rotateX(-Math.PI/2),s=new Ye({side:Fe,transparent:!0,depthWrite:!1,uniforms:Zi,vertexShader:Xg,fragmentShader:`
      ${ec}
      varying vec3 vWorld;

      float rippleHeight(vec2 p, float t) {
        return valueNoise(vec3(p * 1.5, t * 0.45))
          + 0.45 * valueNoise(vec3(p * 3.8 - t * 0.3, t * 0.8));
      }

      void main() {
        float t = uTime * (0.3 + uFlow * 1.4);
        vec2 p = vWorld.xz;
        float e = 0.09;
        float h = rippleHeight(p, t);
        vec2 slope = vec2(rippleHeight(p + vec2(e, 0.0), t) - h, rippleHeight(p + vec2(0.0, e), t) - h) / e;
        vec3 normal = normalize(vec3(-slope.x * 0.35, 1.0, -slope.y * 0.35));

        vec3 toCamera = normalize(cameraPosition - vWorld);
        bool fromBelow = toCamera.y < 0.0;
        if (fromBelow) normal.y = -normal.y;

        vec3 toLamp = normalize(vec3(0.1, fromBelow ? -1.0 : 1.0, 0.15));
        float glint = pow(max(dot(reflect(-toCamera, normal), toLamp), 0.0), fromBelow ? 14.0 : 60.0);
        float grazing = pow(1.0 - abs(toCamera.y), 3.0);

        vec3 color;
        float alpha;
        if (fromBelow) {
          float sway = clamp(slope.x + slope.y, -0.5, 1.0);
          vec3 mirror = uScatter * (1.05 + 0.45 * sway) + vec3(0.02, 0.07, 0.11);
          color = mirror + vec3(0.75, 0.9, 1.0) * glint * 0.8;
          alpha = 0.92;
        } else {
          color = vec3(0.55, 0.75, 0.9) * (0.25 + grazing) + vec3(1.0) * glint * 1.6;
          alpha = clamp(0.1 + grazing * 0.5 + glint, 0.0, 0.9);
        }

        gl_FragColor = vec4(color * uLight, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),r=new Dt(i,s);return r.position.y=e,r.renderOrder=3,r}function MA(n=70){let{halfWidth:t,halfDepth:e,waterLevel:i}=pt,s=new Float32Array(n*3);for(let c=0;c<n;c++)s[c*3]=(Math.random()*2-1)*(t-.1),s[c*3+1]=Math.random()*(i-.3)+.2,s[c*3+2]=(Math.random()*2-1)*(e-.1);let r=new ce;r.setAttribute("position",new Ne(s,3));let o=new Ye({transparent:!0,depthWrite:!1,uniforms:Zi,vertexShader:`
      ${ec}
      void main() {
        vec3 p = position + current(position, uTime) * 0.5;
        p.x += sin(uTime * 0.05 + position.z * 4.0) * 0.3;
        p = clamp(p, uTankMin + 0.06, uTankMax - 0.06);
        vec4 view = viewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(11.0 / -view.z, 1.0, 3.0);
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      uniform float uLight;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(0.75, 0.9, 1.0, smoothstep(0.5, 0.1, d) * 0.2 * uLight);
      }
    `}),a=new Ia(r,o);return a.frustumCulled=!1,a.renderOrder=2,a}function Yg(n){return n.add(yA(),vA(),MA()),{setTime(t){Zi.uTime.value=t},update(t){Zi.uTime.value+=t}}}var Nd=`
  // Coral pigments soak up the lamp's blue light and give it back in their
  // own, purer colour: the glow that makes a reef tank look lit from within.
  vec3 fluorescence(vec3 pigment, float strength) {
    float peak = max(max(pigment.r, pigment.g), pigment.b);
    return pigment * pigment / max(peak, 0.001) * strength * uLight;
  }

  // 1 while detail of the given size (tank units) is large enough on screen
  // to draw cleanly; fades to 0 before it would turn into sparkle.
  float resolved(float size) {
    float pixel = length(fwidth(vWorld));
    return 1.0 - smoothstep(0.35, 1.0, pixel / size);
  }
`,nc=[];function je({glsl:n,declarations:t="",uniforms:e={},instanced:i=!1}){let s={id:nc.length,glsl:n,declarations:t,uniforms:e,instanced:i};return nc.push(s),s}var qg=n=>nc.map(t=>`#if${t.instanced?"":"n"}def INSTANCED_SURFACE
${n(t)}
#endif
`).join(""),SA=()=>({key:`surfaces-${nc.length}`,vertexHead:`
    attribute float glow;
    varying float vGlow;
    varying vec2 vPatch;
  `,vertex:`
    vGlow = glow;
    vPatch = uv;
  `,fragmentHead:`
    uniform int uSurface;
    uniform float uFluorescence;
    varying float vGlow;
    varying vec2 vPatch;
    ${Nd}
    ${qg(({declarations:n})=>n)}
  `,albedo:`
    float glow = vGlow;
    float relief = 0.0;
    ${qg(({id:n,glsl:t})=>`if (uSurface == ${n}) {
${t}
}`)}
  `,normal:`
    normal = bumpNormal(normal, -vViewPosition, relief);
  `,emissive:`
    totalEmissiveRadiance += fluorescence(diffuseColor.rgb, glow * uFluorescence);
  `});function Ke(n,{fluorescence:t=.3,roughness:e=.8}={}){let i=new Nn({vertexColors:!0,roughness:e,side:n.instanced?Fe:Vi});return n.instanced&&(i.defines.INSTANCED_SURFACE=""),Tn(i,{...SA(),uniforms:{...Object.assign({},...nc.map(({uniforms:s})=>s)),uSurface:{value:n.id},uFluorescence:{value:t}}})}function Io(n,t){let{count:e}=n.attributes.position,i=new tt(t).toArray(),s=Float32Array.from({length:e*3},(r,o)=>i[o%3]);n.setAttribute("color",new Ne(s,3))}var Od=.46,ic=270,Dd={radius:.9,height:.42},bA=2.39996,zh={column:11035738,stalk:10704463,bulb:15622013,tip:16762575};function EA(){let n=new li(1,1,1,9,16,!0);n.translate(0,.5,0);let t=n.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,1-(1-t.getY(e))**1.8);return n}var wA=`
  attribute float aPhase;   // each tentacle's own rhythm
  attribute float aBulb;    // how swollen its tip is, 0..1
  uniform float uOpen;      // 0.8 drawn in .. 1.05 wide open
  uniform vec4 uGuestA;     // a clownfish: position and the radius it clears
  uniform vec4 uGuestB;
  varying float vAlong;
  varying float vBulb;

  vec3 pushedAside(vec3 point, vec4 guest) {
    vec3 away = point - guest.xyz;
    float distance = length(away);
    return away / max(distance, 0.05) * smoothstep(guest.w, 0.0, distance) * guest.w * 0.8;
  }
`,TA=`
  float along = position.y;
  vAlong = along;
  vBulb = aBulb;

  // Shape: a tapering stalk, a bulb below the tip, then a small rounded nub.
  float stalk = 1.0 - 0.3 * along;
  float bulb = aBulb * 1.2 * exp(-pow((along - 0.83) / 0.1, 2.0));
  float nub = mix(1.0, 0.55, smoothstep(0.9, 0.95, along))
    * sqrt(max(0.0, 1.0 - pow(max(along - 0.95, 0.0) / 0.05, 2.0)));
  transformed.xz *= (stalk + bulb) * nub;
  transformed.y *= mix(0.8, 1.0, smoothstep(0.78, 1.0, uOpen));

  // Lean, in world space: the shared current, a trace of its own wobble,
  // a slight droop, and room made for the clownfish.
  mat3 frame = mat3(modelMatrix) * mat3(instanceMatrix);
  vec3 root = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec3 here = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
  vec3 lean = current(root, uTime) * 0.16;
  lean += vec3(sin(uTime * 0.9 + aPhase), 0.0, cos(uTime * 0.7 + aPhase * 1.7)) * 0.012;
  lean.y -= 0.03;
  lean += pushedAside(here, uGuestA) + pushedAside(here, uGuestB);
  vec3 stretch = vec3(dot(frame[0], frame[0]), dot(frame[1], frame[1]), dot(frame[2], frame[2]));
  transformed += ((lean * along * along) * frame) / stretch;
`,AA=`
  vec3 flesh = mix(uStalk, uBulbColor, smoothstep(0.4, 0.8, vAlong));
  flesh = mix(flesh, uTipColor, smoothstep(0.91, 0.98, vAlong));
  // The pale band that rings a bubble tip.
  flesh = mix(flesh, vec3(1.0, 0.93, 0.9), smoothstep(0.035, 0.0, abs(vAlong - 0.83)) * 0.45 * vBulb);
  flesh *= 0.82 + 0.36 * valueNoise(vWorld * 38.0);
  diffuseColor.rgb = flesh;
`,RA=`
  float edge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
  totalEmissiveRadiance += diffuseColor.rgb * (0.1 + 0.16 * vAlong + 0.22 * edge) * uLight;
`;function CA(n){let t=ln(7),e=new dn(EA(),Tn(new Kn({roughness:.4,clearcoat:.25}),{key:"anemone-tentacle",uniforms:n,keepInsideTank:!0,vertexHead:wA,vertex:TA,fragmentHead:`
        uniform vec3 uStalk, uBulbColor, uTipColor;
        varying float vAlong;
        varying float vBulb;
      `,albedo:AA,emissive:RA}),ic),i=new Float32Array(ic),s=new Float32Array(ic),r=new wt,o=new Ht,a=new v,c=new v,l=new v,h=new v(0,1,0);for(let u=0;u<ic;u++){let f=Math.sqrt((u+.5)/ic),d=Od*(.16+.84*f),m=u*bA;a.set(Math.cos(m)*d,.03-.07*f*f,Math.sin(m)*d),c.set(Math.cos(m)*f*1.1,1.05-.6*f,Math.sin(m)*f*1.1).normalize(),o.setFromUnitVectors(h,c);let _=.36+.22*f+t.range(0,.14),p=t.range(.026,.034);l.set(p,_,p),e.setMatrixAt(u,r.compose(a,o,l)),i[u]=t.range(0,ft),s[u]=t.range(.55,1)}return e.geometry.setAttribute("aPhase",new Ai(i,1)),e.geometry.setAttribute("aBulb",new Ai(s,1)),e.frustumCulled=!1,e}function IA(){let n=new Dt(new ds(1,20,5,0,ft,0,Math.PI/2),new tn({colorWrite:!1,depthWrite:!1,side:Fe}));return n.scale.set(Dd.radius,Dd.height,Dd.radius),n.castShadow=!0,n}var PA=je({glsl:`
    // Fine pale lines radiate across the disc from the mouth.
    float rays = 0.5 + 0.5 * sin(atan(vPatch.y, vPatch.x) * 46.0);
    diffuseColor.rgb *= 0.85 + 0.3 * valueNoise(vWorld * 30.0);
    diffuseColor.rgb *= 1.0 + 0.15 * rays * vGlow;
    glow = 1.0;
  `});function LA(){let n=[[.2,-.34],[.2,-.12],[.27,-.03],[Od+.02,0],[Od,.035],[.25,.045],[.09,.03],[.06,.05],[.03,.045],[0,.025]].map(([o,a])=>new Mt(o,a)),t=new dr(n,40);Io(t,zh.column);let{position:e,uv:i}=t.attributes,s=new Float32Array(e.count);for(let o=0;o<e.count;o++)i.setXY(o,e.getX(o),e.getZ(o)),s[o]=lt(-.02,.02,e.getY(o));t.setAttribute("glow",new Ne(s,1));let r=new Dt(t,Ke(PA,{roughness:.5,fluorescence:.12}));return r.castShadow=!0,r.receiveShadow=!0,r}function Zg(n){let t={uOpen:{value:1},uGuestA:{value:new oe(0,-9,0,.01)},uGuestB:{value:new oe(0,-9,0,.01)},uStalk:{value:new tt(zh.stalk)},uBulbColor:{value:new tt(zh.bulb)},uTipColor:{value:new tt(zh.tip)}},e=new ae;e.add(LA(),CA(t),IA()),e.position.set(ei.x,ei.y+.1,ei.z),n.add(e);let i=[t.uGuestA.value,t.uGuestB.value];return{object:e,named:{sciName:"Entacmaea quadricolor",position:new v(ei.x,ei.y+.4,ei.z),radius:.85},update(s,r){let o=t.uOpen;o.value+=(r.anemone.openness-o.value)*ne(.6,s),e.scale.setScalar(.9+.1*o.value);let a=0;for(let c of r.animals){if(c.species!=="clown"||a>=i.length)continue;let{x:l,y:h,z:u}=c.view.position;i[a++].set(l,h,u,.12+c.length*.28)}}}}function Kg(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ce,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=jg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=jg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function jg(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ne(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var $g=new Hi(new Uint8Array([255,255,255,255]),1,1);$g.needsUpdate=!0;function ms(n,{color:t,roughness:e,metalness:i=0,reflection:s=0}){return qs(new Nn({color:t,roughness:e,metalness:i,envMap:n,envMapIntensity:s}))}function Zs(n,{color:t=16777215,picture:e=$g,relief:i=0,roughness:s,reflection:r}){return new Nn({color:t,map:e,bumpMap:e,bumpScale:i,roughness:s,envMap:n,envMapIntensity:r})}var NA=Object.freeze({lift:.95,shake:2.6,back:1.05}),sc=.4,Ud=(n,t)=>{let e=n.map(([s,r])=>new Mt(s,r)),i=new Dt(new dr(e,48),t);return i.castShadow=!0,i.receiveShadow=!0,i};function DA(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i);let s="#17130f",r=()=>{n.beginPath(),n.ellipse(0,0,78,45,0,0,ft)};for(let[o,a]of[[s,1],["#f47a1c",.86]])n.fillStyle=o,n.beginPath(),n.moveTo(66,0),n.quadraticCurveTo(98,-44*a,118+4*a,-30*a),n.quadraticCurveTo(124+7*a,0,118+4*a,30*a),n.quadraticCurveTo(98,44*a,66,0),n.fill();n.fillStyle="#e4660f",n.beginPath(),n.moveTo(-34,-38),n.quadraticCurveTo(-8,-72,18,-48),n.quadraticCurveTo(38,-62,54,-28),n.lineTo(40,-10),n.lineTo(-34,-20),n.fill(),n.beginPath(),n.moveTo(-6,38),n.quadraticCurveTo(16,68,40,30),n.fill(),r(),n.fillStyle="#f98324",n.fill(),n.save(),r(),n.clip();for(let[o,a]of[[-42,15],[6,22],[58,13]])n.fillStyle=s,n.fillRect(o-a/2-4,-60,a+8,120),n.fillStyle="#ffffff",n.fillRect(o-a/2,-60,a,120);n.restore(),n.fillStyle=s,n.beginPath(),n.arc(-60,-8,6.5,0,ft),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(-62,-10,2.2,0,ft),n.fill(),n.restore()}function OA(){let n=document.createElement("canvas");n.width=1024,n.height=400;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,400);e.addColorStop(0,"#0a6a96"),e.addColorStop(1,"#084a70"),t.fillStyle=e,t.fillRect(0,0,1024,400),t.fillStyle="#0d7fa8";for(let r=0;r<=1024;r+=128)t.beginPath(),t.ellipse(r,404,96,70,0,0,ft),t.fill();t.strokeStyle="#ff8a5c",t.lineCap="round";for(let[r,o]of[[250,-1],[770,1]])for(let a=-2;a<=2;a++)t.lineWidth=12-Math.abs(a)*2,t.beginPath(),t.moveTo(r,385),t.quadraticCurveTo(r+a*14,320,r+a*34+o*8,262+Math.abs(a)*16),t.stroke();t.fillStyle="rgba(255, 255, 255, 0.35)";for(let[r,o,a]of[[398,150,9],[380,118,6],[650,190,8],[664,160,5],[140,170,8],[884,120,8]])t.beginPath(),t.arc(r,o,a,0,ft),t.fill();let i=["#e2553a","#e9a23b","#7aa83c","#b5652a"];for(let r=0;r<26;r++)t.fillStyle=i[r%i.length],t.beginPath(),t.ellipse(60+r*197%900,40+r*71%70,9,5,r,0,ft),t.fill();DA(t,512,215,1.3),t.fillStyle="#f3ead2",t.fillRect(0,0,1024,14),t.fillRect(0,386,1024,14);let s=new jn(n);return s.colorSpace=ze,s.anisotropy=8,s}function Jg(n,{home:t,environment:e}){let i=new ae,s=Zs(e,{color:15985362,roughness:.3,reflection:1}),r=Zs(e,{color:14239754,roughness:.3,reflection:1}),o=Zs(e,{color:7030054,roughness:1,reflection:0});i.add(Ud([[0,0],[.38,0],[.43,.03],[.44,.08],[.44,1.02],[.42,1.1],[.35,1.17],[.33,1.2],[.33,1.24]],s),Ud([[.37,1.19],[.375,1.21],[.375,1.33],[.36,1.35],[.2,1.35],[.2,1.33]],r));let a=new Dt(new li(.446,.446,.8,64,1,!0,Math.PI,ft),Zs(e,{picture:OA(),roughness:.36,reflection:1}));a.position.y=.55,i.add(a);let c=new Sn(.014,.11,.014).translate(0,1.27,.377),l=new Dt(Kg(Array.from({length:36},(S,b)=>c.clone().rotateY(b/36*ft))),r),h=new Dt(new fr(.2,24).rotateX(-Math.PI/2),o);h.position.y=1.335;let u=new ae,f=Ud([[0,0],[.235,0],[.235,.03],[.22,.045],[0,.045]],r);f.position.x=-.24,u.position.set(.24,1.352,0),u.add(f),i.add(l,h,u);let d=new Dt(new li(.62,.62,1.75,12),new tn({visible:!1}));d.position.y=.7,i.add(d);let m=-.2,_=new v(pn.bottle.x+1.12,pt.height+1.25,pn.bottle.z);i.position.copy(t),i.rotation.y=m,n.add(i);let p=-1,g=null,x=!1,A=0;return{object:i,hitTarget:d,mouth:new v(pn.bottle.x+.2,pt.height+.75,pn.bottle.z),get busy(){return p>=0},pour(S){p>=0||(p=0,x=!1,g=S)},refuse(){A=.5},update(S){if(A>0&&(A=Math.max(0,A-S),i.rotation.z=Math.sin(A*38)*.06*A*2),p<0)return;p+=S;let{lift:b,shake:w,back:R}=NA,y=Mr(Ze(p/b)),T=Mr(Ze((p-b-w)/R)),C=y*(1-T),P=Mr(Ze((p-b*.55)/(b*.6)))*(1-Mr(Ze((p-b-w+.1)/(R*.55)))),N=p>b&&p<b+w?Math.sin((p-b)*21):0;!x&&p>b-.05&&(x=!0,g?.()),i.position.lerpVectors(t,_,C),i.position.x+=Math.sin(C*Math.PI)*.55,i.position.y+=Math.max(0,Math.min(C*3,1)-C)*2.2+N*.07,i.rotation.set(0,m*(1-C),P*2.25+N*.07),u.rotation.z=-P*2.3,p>b+w+R&&(p=-1,i.position.copy(t),i.rotation.set(0,m,0),u.rotation.z=0)}}}var Qg={type:"change"},Bd={type:"start"},e_={type:"end"},kh=new fs,t_=new Zn,UA=Math.cos(70*hd.DEG2RAD),sn=new v,Hn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fd=1e-6,Hh=class extends ka{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new Ht,this._lastTargetPosition=new v,this._quat=new Ht().setFromUnitVectors(t.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xo,this._sphericalDelta=new xo,this._scale=1,this._panOffset=new v,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new v,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BA.bind(this),this._onPointerDown=FA.bind(this),this._onPointerUp=zA.bind(this),this._onContextMenu=YA.bind(this),this._onMouseWheel=VA.bind(this),this._onKeyDown=GA.bind(this),this._onTouchStart=WA.bind(this),this._onTouchMove=XA.bind(this),this._onMouseDown=kA.bind(this),this._onMouseMove=HA.bind(this),this._interceptControlDown=qA.bind(this),this._interceptControlUp=ZA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qg),this.update(),this.state=_e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;sn.copy(e).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Hn:i>Math.PI&&(i-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=sn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new v(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new v(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(kh.origin.copy(this.object.position),kh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kh.direction))<UA?this.object.lookAt(this.target):(t_.setFromNormalAndCoplanarPoint(this.object.up,this.target),kh.intersectPlane(t_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fd||this._lastTargetPosition.distanceToSquared(this.target)>Fd?(this.dispatchEvent(Qg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hn/60*this.autoRotateSpeed*t:Hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){sn.setFromMatrixColumn(e,0),sn.multiplyScalar(-t),this._panOffset.add(sn)}_panUp(t,e){this.screenSpacePanning===!0?sn.setFromMatrixColumn(e,1):(sn.setFromMatrixColumn(e,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(t),this._panOffset.add(sn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function FA(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function BA(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function zA(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(e_),this.state=_e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function kA(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=_e.DOLLY;break;case Hs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}break;case Hs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Bd)}function HA(n){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function VA(n){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(n.preventDefault(),this.dispatchEvent(Bd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(e_))}function GA(n){this.enabled!==!1&&this._handleKeyDown(n)}function WA(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=_e.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=_e.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Bd)}function XA(n){switch(this._trackPointer(n),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=_e.NONE}}function YA(n){this.enabled!==!1&&n.preventDefault()}function qA(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZA(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var jA=n=>n*Math.PI/180,zd={target:[.38,3.3,0],from:[.5,4.6]},KA={target:[.45,3.05,0],from:[1.6,4.3]},kd=Object.freeze({wide:Gh({narrowest:1,size:[2e3,908],...KA,distance:12,slope:Vh(38)}),square:Gh({narrowest:4/5,size:[1598,1600],...zd,distance:10.8,slope:Vh(44)}),card:Gh({narrowest:5/8,size:[1120,1800],...zd,distance:12.36,slope:Vh(44)*.72/(1120/1800)}),tall:Gh({narrowest:0,size:[900,2140],...zd,distance:17.8,slope:Vh(44)*.5/(900/2140)})});function Vh(n){return Math.tan(jA(n)/2)}function Gh({narrowest:n,size:t,from:e,distance:i,target:s,slope:r}){let o=[...e,i];return Object.freeze({narrowest:n,size:t,aspect:t[0]/t[1],position:o,target:s,slope:r})}function $A(n){return Object.keys(kd).find(t=>n>=kd[t].narrowest)}function Hd(n,t=$A(n)){let{position:e,target:i,slope:s,aspect:r}=kd[t];return{position:e,target:i,slope:n>r?s*r/n:s}}var JA=1.4,QA=.036,n_=.55,tR=new v(-pt.halfWidth+.2,.3,-pt.halfDepth+.2),eR=new v(pt.halfWidth+.9,pt.waterLevel,pt.halfDepth-.2);function i_(n,t){let e=new Mn(38,1,.04,90),i=new Hh(e,n);Object.assign(i,{enableDamping:!0,dampingFactor:.07,minDistance:.7,maxDistance:24,minPolarAngle:.5,maxPolarAngle:1.62,panSpeed:.6,rotateSpeed:.55,zoomSpeed:.8});let s=1,r=.016,o=0,a=null;function c(){let{position:m,target:_}=Hd(e.aspect);return{position:new v(...m),target:new v(..._)}}function l(){let m=n.clientWidth,_=n.clientHeight;!m||!_||(t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)*s),t.setSize(m,_,!1),e.aspect=m/_,e.fov=Math.atan(Hd(e.aspect).slope)*360/Math.PI,e.updateProjectionMatrix())}function h(){let{position:m,target:_}=c();a={progress:0,fromPosition:e.position.clone(),fromTarget:i.target.clone(),position:m,target:_}}function u(m){if(a){a.progress=Math.min(1,a.progress+m/JA);let _=1-(1-a.progress)**3;e.position.lerpVectors(a.fromPosition,a.position,_),i.target.lerpVectors(a.fromTarget,a.target,_),a.progress>=1&&(a=null)}i.target.clamp(tR,eR),e.position.y<.25&&(e.position.y=.25),i.update()}function f(m){o++,r+=(m-r)*.03,o>90&&r>QA&&s>n_&&(s=Math.max(n_,s-.15),r=.02,o=0,l())}new ResizeObserver(l).observe(n),i.addEventListener("start",()=>a=null),l();let d=c();return e.position.copy(d.position),i.target.copy(d.target),i.update(),{camera:e,controls:i,update:u,goHome:h,resize:l,watchFrameTime:f}}var nR={key:"chitin",vertexHead:`
    attribute vec3 thinOffset;
    varying vec3 vRest;

    // Half-width that a thin part keeps on screen, as a share of the picture's height.
    const float THINNEST = 0.0008;
  `,vertex:`
    vRest = position;
    float thinRadius = length(thinOffset);
    if (thinRadius > 0.0) {
      float distanceToEye = length(cameraPosition - modelMatrix[3].xyz);
      float visibleRadius = THINNEST * distanceToEye / projectionMatrix[1][1];
      transformed += thinOffset * (max(visibleRadius / thinRadius, 1.0) - 1.0);
    }
  `,fragmentHead:`
    uniform float uGrain, uMottle, uFlecks, uGlow;
    uniform vec3 uFleckColor;
    varying vec3 vRest;
  `,albedo:`
    float mottle = valueNoise(vRest * uGrain) * 0.6 + valueNoise(vRest * uGrain * 2.7) * 0.4;
    diffuseColor.rgb *= 1.0 + uMottle * (mottle - 0.5);
    float fleck = smoothstep(0.74, 0.8, valueNoise(vRest * uGrain * 1.6 + 17.0));
    diffuseColor.rgb = mix(diffuseColor.rgb, uFleckColor, fleck * uFlecks);
  `,emissive:`
    float edgeOn = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5);
    totalEmissiveRadiance += diffuseColor.rgb * edgeOn * uGlow * uLight;
    diffuseColor.a = mix(diffuseColor.a, 1.0, edgeOn * 0.8);
  `};function rc({glass:n=!1,grain:t=220,mottle:e=.25,flecks:i=0,fleckColor:s=16777215,glow:r=.3}={}){let o=new Kn({vertexColors:!0,roughness:.38,clearcoat:.8,clearcoatRoughness:.22,transparent:n});return Tn(o,{...nR,keepInsideTank:!0,keepOutOfRock:!0,uniforms:{uGrain:{value:t},uMottle:{value:e},uFlecks:{value:i},uFleckColor:{value:new tt(s)},uGlow:{value:r}}})}var iR=new Qe,s_=new Ht,r_=new v,Sr=new v,Po=new v,o_=new wt;function me(n,t=0,e=0,i=0){s_.setFromEuler(iR.set(t,e,i)),n.quaternion.multiplyQuaternions(n.userData.rest,s_)}function De(n,t){return .6*Math.sin(n+t*12.9898)+.4*Math.sin(n*1.618+t*78.233)}function a_(n,t,e,i){let s=n/t+i*3.7,r=Math.floor(s),o=.15+.6*Math.abs(Math.sin(r*91.7+i*47.3)),a=(s-r-o)*t/e;return a<=0||a>=1?0:Math.sin(a*Math.PI)**2}function Wh(n,t,e,i){Sr.copy(i).normalize(),Po.copy(e).addScaledVector(Sr,-e.dot(Sr)),Po.lengthSq()<1e-8&&Po.set(Sr.y,0,-Sr.x),Po.normalize(),r_.crossVectors(Sr,Po),o_.makeBasis(r_,Sr,Po),n.quaternion.setFromRotationMatrix(o_),n.position.copy(t)}var c_=new v(1,0,0),Lo=new v,br=new v,Xh=new v,Vd=new v,l_=new wt;function No({upper:n,middle:t,lower:e},{lengths:i,wrist:s=[.15,1.2]}){let[r,o,a]=i,l=(r+(h=>Math.sqrt(o**2+a**2+2*o*a*Math.cos(h)))(s[0]))*.985;return{upper:n,middle:t,lower:e,upperLength:r,middleLength:o,lowerLength:a,wrist:s,longest:l,shortest:l*.12,stretch:0}}function Do(n,t,e){let{upper:i,middle:s,lower:r,upperLength:o,middleLength:a,lowerLength:c,wrist:l}=n;Lo.subVectors(t,i.position);let h=Rt(Lo.length(),n.shortest,n.longest);Lo.normalize(),n.stretch=(h-n.shortest)/(n.longest-n.shortest);let u=ct(l[1],l[0],lt(0,1,n.stretch)),f=Math.sqrt(a**2+c**2+2*a*c*Math.cos(u)),d=Math.atan2(c*Math.sin(u),a+c*Math.cos(u)),m=(o**2+h**2-f**2)/(2*o*h),_=(o**2+f**2-h**2)/(2*o*f),p=Math.acos(Rt(m,-1,1)),g=Math.PI-Math.acos(Rt(_,-1,1));br.crossVectors(e,Lo),br.lengthSq()<1e-10&&br.set(1,0,0),br.normalize(),Xh.crossVectors(Lo,br),Vd.copy(Lo).multiplyScalar(Math.cos(p)).addScaledVector(Xh,Math.sin(p)),Xh.crossVectors(Vd,br),l_.makeBasis(br,Xh,Vd),i.quaternion.setFromRotationMatrix(l_),s.quaternion.setFromAxisAngle(c_,g-d),r.quaternion.setFromAxisAngle(c_,u)}var sR=[1,.72,.46],Gd=.003,oc=new v,Yh=new v,Wd=new v,Er=new v,wr=new v,rR=new v;function Xd(n){let t=(n.y-wn(n.x,n.z))*.9;return Math.min(ee(n.x,n.y,n.z),t)}function qh(n,t){let e=n.map(({home:h,hip:u,reach:f,neighbours:d})=>({home:h,hip:u,reach:f,neighbours:d,position:new v,lift:0,rest:new v,from:new v,to:new v,swing:-1,duration:0,strain:0})),i=0,s=null,r=(h,u,f)=>{let d=t.reachUp+t.reachDown,m=!1;for(let _ of sR)if(wr.lerpVectors(Wd,h,_).addScaledVector(Er,t.reachUp),!(Xd(wr)<=0)){m=!0;for(let p=0;p<d;){let g=Xd(wr);if(g<Gd)break;let x=Math.max(g*.8,Gd*.5);wr.addScaledVector(Er,-x),p+=x}if(Xd(wr)<Gd&&wr.distanceTo(u)<f*.96){h.copy(wr);return}}h.lerpVectors(Wd,h,.3),m&&h.addScaledVector(Er,-t.reachDown*.5)},o=(h,u,f)=>rR.copy(h.hip).applyMatrix4(s).addScaledVector(oc,f*u),a=h=>h.neighbours.every(u=>e[u].swing<0);function c(h,u){let f=t.stride/t.swing[1];h.duration=Rt(.42*t.stride/Math.max(u,1e-4),t.swing[0],t.swing[1]);let d=u*h.duration+t.stride*.45*Ze(u/f);h.from.copy(h.position),h.to.copy(h.rest).addScaledVector(oc,d),r(h.to,o(h,h.duration,u),h.reach),h.swing=0}let l=h=>{s=h,Wd.setFromMatrixPosition(h),Er.setFromMatrixColumn(h,1).normalize()};return{feet:e,gait:t,airborne:0,plantAll(h){l(h),oc.set(0,0,0);for(let u of e)u.position.copy(u.home).applyMatrix4(h),r(u.position,o(u,0,0),u.reach),u.swing=-1,u.lift=0},update(h,u,f){l(h);let d=u.length();oc.copy(u),d>1e-5&&oc.divideScalar(d),i=d<t.stride*.2?i+f:0;let m=0;for(let p of e)p.rest.copy(p.home).applyMatrix4(h),p.swing>=0&&(p.swing+=f/p.duration,p.swing>=1?(p.position.copy(p.to),p.swing=-1,p.lift=0):(p.lift=Math.sin(p.swing*Math.PI),p.position.lerpVectors(p.from,p.to,lt(0,1,p.swing)).addScaledVector(Er,t.lift*p.lift))),m+=p.lift,Yh.subVectors(p.position,p.rest),Yh.addScaledVector(Er,-Yh.dot(Er)),p.strain=Yh.length(),p.position.distanceTo(o(p,0,0))>p.reach&&(p.strain+=t.stride);this.airborne=m/e.length;let _=t.stride*(i>.6?.2:.5);for(;;){let p=null;for(let g of e)g.swing>=0||g.strain<_||p&&p.strain>=g.strain||a(g)&&(p=g);if(!p)break;c(p,d)}}}}var oR=18,aR=5,cR=.35,h_=1.3,lR=2.5;function u_(n){let t=[n[0]];for(;t.length<Math.min(oR,n.length);){let e=null,i=-1;for(let s of n){let r=Math.min(...t.map(o=>o.distanceToSquared(s)));r<=i||(i=r,e=s)}t.push(e)}return t}function f_(){let n=new Ht,t=new Ht,e=new Ht,i=new Ht,s=new Ht,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v;function u(f,d,m){let _=0;i.multiplyQuaternions(n,f.quaternion);for(let p of d){r.copy(p).applyQuaternion(i),o.copy(r).add(f.position).applyMatrix4(m);let g=-ee(o.x,o.y,o.z);g<=_||(_=g,a.copy(r),c.copy(o))}return _}return function(d,m,_,p){n.slerp(t,ne(lR,p)),s.setFromRotationMatrix(_).invert();for(let g=0;g<aR;g++){let x=u(d,m,_);if(x===0)break;ps(c.x,c.y,c.z,l).applyQuaternion(s);let A=h.crossVectors(a,l).length();if(A<1e-4)break;e.setFromAxisAngle(h.divideScalar(A),Math.min(x/A,cR)),n.premultiply(e);let S=n.angleTo(t);S>h_&&n.slerp(t,1-h_/S)}d.quaternion.premultiply(n)}}var Oo=0,ac=1;function mn(n,t=0,e=1){let i=[];for(let s=0;s<=n;s++)i.push(ct(t,e,s/n));return i}function $e(n){return mn(n,0,ft).slice(0,n)}function Dn(n){return t=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++){let[i,s]=n[e];if(t>i)continue;let[r,o]=n[e-1],a=(t-r)/(i-r);return ct(o,s,a*a*(3-2*a))}return n[n.length-1][1]}}function js(n,t,e){let i=Math.abs(n-t)/e;return i>=1?0:(1-i*i)**2}function Zh(){let n=[],t=[],e=[],i=[],s=[],r=[],o=[],a=[[],[]],c=new wt,l=new wt().makeScale(-1,1,1),h=new v,u=new v,f=new Mt,d=new tt,m=new v,_=new v,p=new v,g={bone:null,next:null,blend:0};function x(w,R=[0,0,0],y=[0,0,0]){let T=new po;return T.position.fromArray(R),T.rotation.fromArray(y),T.userData.rest=T.quaternion.clone(),T.userData.index=n.length,n.push(T),w&&w.add(T),T}function A(w,R){let{stations:y,angles:T,section:C,paint:P}=R,{spine:N,frame:F,skin:L,glass:z=!1,thin:j=!1,mirror:X=!1}=R;w.updateWorldMatrix(!0,!1),c.copy(w.matrixWorld),X&&c.multiply(l),F&&c.multiply(F);let Q=t.length/3,H=T.length;for(let st of y){N?N(st,h.set(0,0,0)):h.set(0,0,st),g.bone=w,g.next=null,g.blend=0,L&&L(st,g);for(let at of T){C(st,at,f.set(0,0)),u.set(h.x+f.x,h.y+f.y,h.z).applyMatrix4(c),t.push(u.x,u.y,u.z),e.push(0,0,0);let Ut=P(st,at,d.setRGB(1,1,1))??1;i.push(d.r,d.g,d.b,Ut),j?(p.copy(h).applyMatrix4(c),s.push(u.x-p.x,u.y-p.y,u.z-p.z)):s.push(0,0,0);let it=g.next?g.next.userData.index:0;r.push(g.bone.userData.index,it,0,0),o.push(1-g.blend,g.blend,0,0)}}let K=a[z?ac:Oo],W=K.length;for(let st=0;st<y.length-1;st++)for(let at=0;at<H;at++){let Ut=Q+st*H+at,it=Ut+H,rt=Q+st*H+(at+1)%H,B=rt+H;X?K.push(Ut,rt,it,it,rt,B):K.push(Ut,it,rt,it,B,rt)}S(K,W,Q,y.length*H)}function S(w,R,y,T){for(let C=R;C<w.length;C+=3){p.fromArray(t,w[C]*3),m.fromArray(t,w[C+1]*3).sub(p),_.fromArray(t,w[C+2]*3).sub(p),m.cross(_);for(let P=0;P<3;P++){let N=w[C+P]*3;e[N]+=m.x,e[N+1]+=m.y,e[N+2]+=m.z}}for(let C=y;C<y+T;C++)p.fromArray(e,C*3),p.lengthSq()<1e-20&&p.set(0,1,0),p.normalize().toArray(e,C*3)}function b(w,R){let y=new ce;y.setAttribute("position",new kt(t,3)),y.setAttribute("normal",new kt(e,3)),y.setAttribute("color",new kt(i,4)),y.setAttribute("thinOffset",new kt(s,3)),y.setAttribute("skinIndex",new ur(r,4)),y.setAttribute("skinWeight",new kt(o,4));let T=R&&a[ac].length>0;y.setIndex(T?a[Oo].concat(a[ac]):a[Oo]),T&&(y.addGroup(0,a[Oo].length,Oo),y.addGroup(a[Oo].length,a[ac].length,ac));let C=new Ra(y,T?[w,R]:w);return n[0].updateMatrixWorld(!0),C.bind(new Ca(n)),C.frustumCulled=!1,C.castShadow=!0,C.receiveShadow=!0,C}return{bone:x,tube:A,build:b}}function jh(n,t,e,i,{wrap:s=!1,flipped:r=!1}={}){let o=new ImageData(t,e),a=new Uint32Array(o.data.buffer),c=r?i:-i,l=t-1;for(let h=0;h<e;h++){let u=h*t,f=Math.max(h-1,0)*t,d=Math.min(h+1,e-1)*t;for(let m=0;m<t;m++){let _=u+(m>0?m-1:s?l:0),p=u+(m<l?m+1:s?0:l),g=(n[_]-n[p])*i,x=(n[d+m]-n[f+m])*c,A=127.5/Math.sqrt(g*g+x*x+1);a[u+m]=4278190080|A+127.5<<16|x*A+127.5<<8|g*A+127.5}}return o}var Pe=512,Oe=512,ni=.9,Vn=(n,t)=>{let e=n>>16&255,i=n>>8&255,s=n&255;return`rgba(${e}, ${i}, ${s}, ${t})`};function hR(n){let t=document.createElement("canvas");t.width=Pe,t.height=Oe;let e=t.getContext("2d"),i=ln(n),s=r=>{for(let o of[-Pe,0,Pe])e.save(),e.translate(o,0),r(),e.restore()};return{canvas:t,random:i,wash(r,o){let a=e.createLinearGradient(0,0,0,Oe);a.addColorStop(0,Vn(r,1)),a.addColorStop(1,Vn(o,1)),e.fillStyle=a,e.fillRect(0,0,Pe,Oe)},clouds(r,{color:o,alpha:a,size:c,from:l=0,to:h=ni}){for(let u=0;u<r;u++){let f=i.next()*Pe,d=i.range(l,h)*Oe,m=i.range(c*.5,c);s(()=>{let _=e.createRadialGradient(f,d,0,f,d,m);_.addColorStop(0,Vn(o,a)),_.addColorStop(1,Vn(o,0)),e.fillStyle=_,e.fillRect(f-m,d-m,m*2,m*2)})}},spiralBand(r,o,{color:a,alpha:c,ragged:l=.004}){e.fillStyle=Vn(a,c);let h=4,u=()=>(i.next()-.5)*2*l*Oe,f=u(),d=u();for(let m=0;m<Pe;m+=h){f=ct(f,u(),.5),d=ct(d,u(),.5);let _=r*Oe+f;e.fillRect(m,_,h,o*Oe+d-_)}},marks(r,o,{color:a,alpha:c,length:l,thickness:h,offset:u=0,jitter:f=.25,gaps:d=0}){e.fillStyle=Vn(a,c);for(let m=0;m<o;m++){if(i.next()<d)continue;let _=(m+u+(i.next()-.5)*f)/o*Pe,p=r*Oe+(i.next()-.5)*h*.4,g=l*i.range(.7,1.2);s(()=>{e.beginPath(),e.ellipse(_,p,g/2,h/2,0,0,ft),e.fill()})}},flames(r,{color:o,alpha:a,from:c,to:l,width:h,slant:u,zigzag:f,gaps:d=0}){e.fillStyle=Vn(o,a);let m=9;for(let _=0;_<r;_++){if(i.next()<d)continue;let p=(_+i.range(-.2,.2))/r*Pe,g=[],x=[];for(let S=0;S<=m;S++){let b=S/m,w=ct(c,l,b)*Oe,R=(S%2===0?-1:1)*f+i.range(-.3,.3)*f,y=p+u*b+R,T=h/2*i.range(.6,1.2)*Math.sin(ct(.25,.9,b)*Math.PI);g.push([y-T,w]),x.push([y+T,w])}let A=[...g,...x.reverse()];s(()=>{e.beginPath(),e.moveTo(...A[0]);for(let S of A)e.lineTo(...S);e.closePath(),e.fill()})}},zigzag(r,o,{color:a,alpha:c,height:l,weight:h}){let u=Array.from({length:o*2},()=>i.range(.6,1.1));e.strokeStyle=Vn(a,c),e.lineWidth=h,e.lineJoin="round",s(()=>{e.beginPath();for(let f=0;f<=o*2;f++){let d=f%2?.5:-.5,m=f/(o*2)*Pe,_=(r+d*l*u[f%u.length])*Oe;f===0?e.moveTo(m,_):e.lineTo(m,_)}e.stroke()})},growthLines(r,{color:o,alpha:a}){for(let c=0;c<r;c++)e.fillStyle=Vn(o,a*i.range(.3,1)),e.fillRect(i.next()*Pe,0,i.range(.6,1.6),ni*Oe)},wornCrests(r,{color:o,alpha:a,width:c,from:l,to:h}){for(let u=0;u<r;u++){let f=u/r*Pe;s(()=>{let d=e.createLinearGradient(f-c,0,f+c,0);d.addColorStop(0,Vn(o,0)),d.addColorStop(.5,Vn(o,a*i.range(.6,1))),d.addColorStop(1,Vn(o,0)),e.fillStyle=d,e.fillRect(f-c,l*Oe,c*2,(h-l)*Oe)})}},flecks(r,{color:o,alpha:a,size:c=1.5,from:l=0,to:h=ni}){e.fillStyle=Vn(o,a);for(let u=0;u<r;u++){let f=i.range(.5,c);e.fillRect(i.next()*Pe,i.range(l,h)*Oe,f,f)}},shade(r,{width:o,alpha:a}){let c=r*Oe,l=o*Oe,h=e.createLinearGradient(0,c-l,0,c+l);h.addColorStop(0,"rgba(30, 18, 12, 0)"),h.addColorStop(.5,`rgba(30, 18, 12, ${a})`),h.addColorStop(1,"rgba(30, 18, 12, 0)"),e.fillStyle=h,e.fillRect(0,c-l,Pe,l*2)},plain(r){e.fillStyle=Vn(r,1),e.fillRect(0,ni*Oe,Pe,Oe)}}}var uR=[function(t,{upper:e,lower:i,ribCount:s}){t.wash(15327696,14208438),t.clouds(46,{color:9206370,alpha:.3,size:60}),t.clouds(20,{color:5193780,alpha:.26,size:34,from:e,to:i}),t.growthLines(110,{color:6048312,alpha:.16});let r=5;for(let o=0;o<r;o++){let a=ct(e,i,(o+.5)/r),c={color:3350810,alpha:.85,length:11,thickness:5.5,gaps:.18};t.marks(a,s*2,{...c,offset:.5}),t.marks(a,s,{color:16512746,alpha:.7,length:9,thickness:7,jitter:.1})}for(let o=0;o<7;o++){let a=ct(i+.02,ni-.04,o/6);t.marks(a,22,{color:3810844,alpha:.7,length:9,thickness:3.5,gaps:.25})}t.flecks(900,{color:4008994,alpha:.4}),t.shade(e,{width:.022,alpha:.5}),t.plain(15853786)},function(t,{upper:e,lower:i}){t.wash(15391170,14863796),t.clouds(30,{color:12881798,alpha:.22,size:70}),t.clouds(18,{color:8227406,alpha:.16,size:80});let s={color:8135732,from:e-.01,to:i+.01};t.flames(8,{...s,alpha:.82,width:40,slant:46,zigzag:7,gaps:.08}),t.flames(8,{...s,alpha:.5,width:16,slant:46,zigzag:9,gaps:.3}),t.flames(16,{color:9057088,alpha:.7,from:i+.01,to:ni-.06,width:15,slant:-30,zigzag:4,gaps:.15}),t.growthLines(90,{color:4992038,alpha:.12});let r=6;for(let o=0;o<r;o++){let a=ct(e,i,(o+.5)/r);t.marks(a,40,{color:16314080,alpha:.42,length:7,thickness:6,jitter:.1})}t.flecks(600,{color:4860458,alpha:.3}),t.shade(e,{width:.02,alpha:.5}),t.shade(i,{width:.014,alpha:.25}),t.plain(15328991)},function(t,{upper:e,lower:i,ribCount:s}){t.wash(13809034,13017975),t.clouds(36,{color:10910798,alpha:.3,size:60});let r={color:6175522,alpha:.78,ragged:.006};t.spiralBand(e+.004,e+.034,r),t.spiralBand(ct(e,i,.62),ct(e,i,.86),r),t.spiralBand(i+.11,i+.17,{...r,alpha:.6});for(let o=0;o<22;o++){let a=ct(e,ni-.03,o/21);t.spiralBand(a,a+.003,{color:5059104,alpha:.28,ragged:.001})}t.wornCrests(s,{color:15983558,alpha:.6,width:10,from:e,to:i+.12}),t.growthLines(80,{color:4861982,alpha:.13}),t.flecks(700,{color:4139548,alpha:.3}),t.shade(e,{width:.022,alpha:.55}),t.plain(15918800)},function(t,{upper:e}){t.wash(15186326,14457714),t.clouds(30,{color:13204046,alpha:.28,size:90}),t.clouds(24,{color:16047300,alpha:.3,size:70}),t.spiralBand(e-.01,e+.035,{color:16248029,alpha:.9,ragged:.005});let i=ni-.2-e;for(let s=0;s<3;s++){let r=e+i*(.24+s*.3);t.spiralBand(r-.03,r+.03,{color:16114380,alpha:.75,ragged:.006}),t.zigzag(r,26,{color:7289378,alpha:.8,height:.042,weight:3})}t.spiralBand(ni-.17,ni,{color:16183010,alpha:.9,ragged:.01}),t.growthLines(130,{color:8012840,alpha:.1}),t.shade(e,{width:.016,alpha:.4}),t.plain(16248804)}],fR=[{cords:5,baseCords:7,cordHeight:1,beads:.75,beadsPerTurn:26,growth:.1,strength:5},{cords:6,baseCords:9,cordHeight:.8,beads:.9,beadsPerTurn:40,growth:.1,strength:4.5},{cords:9,baseCords:8,cordHeight:.5,beads:.35,beadsPerTurn:12,growth:.16,strength:3.5},{cords:0,baseCords:0,cordHeight:0,beads:0,beadsPerTurn:0,growth:.1,strength:1.6}];function dR(n,{upper:t,lower:e},i){let s=new Float32Array(Pe*Oe),r=new Float32Array(Pe);for(let c=0;c<Pe;c++)r[c]=i.next()<.12?i.next():0;let o=c=>.5+.5*Math.cos(c*ft),a=new Float32Array(Pe);for(let c=0;c<Pe;c++)a[c]=ct(1,o(c/Pe*n.beadsPerTurn),n.beads);for(let c=0;c<Oe;c++){let l=c/Oe,h=lt(t-.01,t+.01,l)*lt(e+.01,e-.01,l),u=lt(e,e+.02,l)*lt(ni,ni-.04,l),f=o((l-t)/(e-t)*n.cords+.5)**1.5,d=o((l-e)/(ni-e)*n.baseCords)**1.5,m=(f*h+d*u*.7)*n.cordHeight,_=Math.max(h,u);for(let p=0;p<Pe;p++)s[c*Pe+p]=m*a[p]-r[p]*n.growth*_}return s}function pR(n,t){let e=document.createElement("canvas");return e.width=Pe,e.height=Oe,e.getContext("2d").putImageData(jh(n,Pe,Oe,t,{wrap:!0}),0,0),e}function d_(n,t){let e=new jn(n);return e.colorSpace=t,e.wrapS=bi,e.wrapT=ci,e.flipY=!1,e.anisotropy=4,e}function p_(n,t,e){let i={upper:(e.axis-e.upper)/ft,lower:(e.axis-e.lower)/ft,ribCount:t.ribs?t.ribs.count:0},s=hR(101+n*37);uR[n](s,i);let r=fR[n],o=dR(r,i,s.random),a=pR(o,r.strength);return{pigment:d_(s.canvas,ze),relief:d_(a,Ii)}}var x_=[{name:"cerith",turns:9.4,growth:1.235,centre:{out:.085,down:.79},reach:{out:.112,down:.172},squareness:2.5,lean:-.1,spout:{toward:-1.95,length:.32,width:.3},ribs:{count:13,height:.05,sharpness:1.4},detail:[4,2,2,1],lip:{flare:.05,wall:.09,slant:.42,varix:0},size:1,rest:{roll:2.1}},{name:"top shell",turns:6.6,growth:1.55,centre:{out:.262,down:.735},reach:{out:.3,down:.215},squareness:3.6,lean:-.42,spout:null,ribs:{count:16,height:.035,sharpness:1},detail:[3,2,1],lip:{flare:.02,wall:.07,slant:.2,varix:0},size:.6,rest:{roll:2.6}},{name:"nassa",turns:6.6,growth:1.42,centre:{out:.138,down:.7},reach:{out:.2,down:.265},squareness:2.2,lean:-.06,spout:{toward:-1.9,length:.22,width:.26},ribs:{count:12,height:.085,sharpness:1.7},detail:[4,2,2,1],lip:{flare:.04,wall:.13,slant:.3,varix:.09},size:.66,rest:{roll:2.2}},{name:"moon snail",turns:3.9,growth:2.35,centre:{out:.25,down:.52},reach:{out:.36,down:.4},squareness:2.15,lean:.12,spout:null,ribs:null,detail:[44,30,20,14],lip:{flare:.015,wall:.06,slant:.34,varix:0},size:.52,rest:{roll:2.5}}],m_=.34,g_=3,jd=n=>Math.exp(-n*n);function y_(n,t){let e=(n-t)%ft;return e>Math.PI?e-ft:e<-Math.PI?e+ft:e}function Yd(n,t,e){let i=[];for(let s=0;s<=e;s++)i.push(ct(n,t,s/e));return i}function Zd(n,t){let{reach:e,squareness:i,lean:s,spout:r}=n,o=Math.abs(Math.cos(t-s))/e.out,a=Math.abs(Math.sin(t-s))/e.down,c=(o**i+a**i)**(-1/i);return r?c*(1+r.length*jd(y_(t,r.toward)/r.width)):c}function mR(n){let{centre:t,growth:e}=n,i=.004,s=l=>{let h=Zd(n,l);return[t.out+h*Math.cos(l),-t.down+h*Math.sin(l)]},r=(l,h)=>{let u=l-t.out,f=h+t.down;return Math.hypot(u,f)<Zd(n,Math.atan2(f,u))},o=Math.PI/2;for(;o<Math.PI&&s(o)[0]>0;)o+=i;let a=o;for(;a>-Math.PI/2;a-=i){let[l,h]=s(a);if(!r(l*e,h*e))break}let c=a-i;for(;c>-Math.PI;c-=i){let[l,h]=s(c);if(r(l/e,h/e))break}return{axis:o,upper:a,lower:c}}function gR(n,t){let{centre:e,growth:i,ribs:s,lip:r,reach:o}=n,a=(c,l)=>{if(!s)return 0;let h=(.5+.5*Math.cos(c*ft*s.count))**s.sharpness,u=lt(t.upper+.05,t.upper-.35,l)*lt(t.lower-.9,t.lower+.1,l);return s.height*h*u};return function(l,h,u,f){let d=Zd(n,h),m=lt(-.26,0,l),_=l+r.slant*m*(d*Math.sin(h)/o.down)*.16,p=i**_*(1+r.flare*lt(-.14,0,l)),g=r.varix*jd((l+.05)/.035),x=d*(1+(a(_,h)+g)*(1-u))*(1-r.wall*u),A=p*(e.out+x*Math.cos(h)),S=p*(-e.down+x*Math.sin(h)),b=_*ft;return f.set(A*Math.cos(b),S,A*Math.sin(b))}}function _R(){let n={position:[],normal:[],uv:[],color:[],age:[],index:[]},t=new v,e=new v,i=new v;function s(o,a,c,l=!1){let h=n.position.length/3,u={position:new v,normal:new v,uv:new Mt,color:new tt,age:0};for(let d=0;d<o;d++)for(let m=0;m<a;m++)u.normal.set(0,0,0),c(d,m,u),n.position.push(u.position.x,u.position.y,u.position.z),n.normal.push(u.normal.x,u.normal.y,u.normal.z),n.uv.push(u.uv.x,u.uv.y),n.color.push(u.color.r,u.color.g,u.color.b),n.age.push(u.age);let f=(d,m)=>h+d*a+m;for(let d=0;d<o-1;d++)for(let m=0;m<a-1;m++)n.index.push(f(d,m),f(d+1,m),f(d,m+1)),n.index.push(f(d+1,m),f(d+1,m+1),f(d,m+1));l&&r(h,o*a,(o-1)*(a-1)*6)}function r(o,a,c){let{position:l,normal:h,index:u}=n;for(let f=u.length-c;f<u.length;f+=3){t.fromArray(l,u[f]*3),e.fromArray(l,u[f+1]*3).sub(t),i.fromArray(l,u[f+2]*3).sub(t),e.cross(i);for(let d=0;d<3;d++){let m=u[f+d]*3;h[m]+=e.x,h[m+1]+=e.y,h[m+2]+=e.z}}for(let f=o;f<o+a;f++)t.fromArray(h,f*3).normalize().toArray(h,f*3)}return{data:n,addGrid:s}}function xR(n){let{turns:t,ribs:e,detail:i}=n,s=[0];for(let r=0;r<t;r++){let o=i[Math.min(r,i.length-1)],a=e?o*e.count:o;for(let c=1;c<=a;c++){let l=-r-c/a;l>-t&&s.push(l)}}return s.push(-t),s.reverse()}function yR(n){let t=mR(n),e=gR(n,t),{data:i,addGrid:s}=_R(),{turns:r,lip:o}=n,a=[t.axis,ct(t.axis,t.upper,.55)],c=Yd(t.upper,t.lower,7),l=[...a,...c,t.lower-.45],h=Yd(t.lower-.45,t.axis-ft,15).slice(1),u=[...l,...h],f=xR(n),d=f.findIndex(X=>X>=-1),m=f.slice(0,d+1),_=f.slice(d),p=new v,g=new v,x=new v,A=new v,S=new tt(16777215),b=(X,Q,H)=>{e(X,Q,0,H.position);let K=.002;A.subVectors(e(X,Q+K,0,g),e(X,Q-K,0,p)),x.subVectors(e(X+K,Q,0,g),e(X-K,Q,0,p)),H.normal.crossVectors(A,x),H.normal.lengthSq()<1e-16&&H.normal.set(0,1,0),H.normal.normalize(),H.uv.set(X,(t.axis-Q)/ft),H.age=Rt(-X/r,0,1);let W=jd(y_(Q,t.upper)/.1);H.color.copy(S).multiplyScalar(1-.3*W)};s(m.length,l.length,(X,Q,H)=>{let K=X===0?t.axis:l[Q];b(m[X],K,H)}),s(_.length,u.length,(X,Q,H)=>{b(_[X],u[Q],H)});let w=.955,R=new tt(15984338),y=new tt(7030320),T=new tt(657158);s(g_+1,u.length,(X,Q,H)=>{let K=X/g_,W=.012*Math.sin(K*Math.PI);e(W,u[Q],K,H.position),H.uv.set(0,w),H.color.copy(R).lerp(y,K*.35),H.age=0},!0);let C=Yd(0,-m_,9);s(C.length+1,u.length,(X,Q,H)=>{let K=X===C.length,W=C[Math.min(X,C.length-1)];e(W,u[Q],K?1/o.wall:1,H.position);let st=-W/m_;H.uv.set(W,w),H.color.copy(R).lerp(y,lt(0,.25,st)),H.color.lerp(T,lt(.12,.8,st)),H.age=0},!0);let P=new ce;P.setAttribute("position",new kt(i.position,3)),P.setAttribute("normal",new kt(i.normal,3)),P.setAttribute("uv",new kt(i.uv,2)),P.setAttribute("color",new kt(i.color,3)),P.setAttribute("age",new kt(i.age,1)),P.setIndex(i.index),P.computeBoundingBox();let N=P.boundingBox,F=Math.max(N.max.y-N.min.y,N.max.x-N.min.x,N.max.z-N.min.z),L=n.size/F;P.scale(L,L,L),P.computeBoundingSphere();let z=e(0,0,1/o.wall,new v).multiplyScalar(L),j=(n.reach.out+n.reach.down)/2*(1-o.wall)*L;return{geometry:P,seams:t,opening:z,openingRadius:j}}var vR={vertexHead:`
    attribute float age;
    varying float vAge;
    varying vec3 vShell;
  `,vertex:`
    vAge = age;
    vShell = position;
  `,fragmentHead:`
    uniform float uShellSeed;
    varying float vAge;
    varying vec3 vShell;
  `,albedo:`
    vec3 crustAt = vShell * 7.0 + uShellSeed;
    float crustNoise = valueNoise(crustAt) * 0.5 + valueNoise(crustAt * 2.7) * 0.32
      + valueNoise(crustAt * 9.0) * 0.18;
    float weathered = smoothstep(0.0, 0.03, vAge);
    float crust = smoothstep(0.63, 0.68, crustNoise + vAge * 0.16) * weathered;
    float film = smoothstep(0.4, 0.8, valueNoise(crustAt * 0.6 + 5.0)) * weathered;
    float chalky = smoothstep(0.62, 1.0, vAge + (crustNoise - 0.5) * 0.3);

    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.71, 0.66), chalky * 0.6);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.74, 0.42), film * 0.45);
    vec3 coralline = mix(vec3(0.3, 0.13, 0.24), vec3(0.56, 0.3, 0.4), valueNoise(crustAt * 6.0));
    diffuseColor.rgb = mix(diffuseColor.rgb, coralline, crust * 0.88);
  `,emissive:`
    roughnessFactor = mix(roughnessFactor, 0.9, max(crust, chalky * 0.7));
  `};function MR(n,t,e){let{pigment:i,relief:s}=p_(t,n,e),r=new Kn({map:i,normalMap:s,normalScale:new Mt(1,1),vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});return Tn(r,{key:"shell",uniforms:{uShellSeed:{value:t*13.7}},...vR})}function SR(n,t){let e=n.attributes.position,i=[],s=new v;for(let f=0;f<e.count;f+=3){let d=new v().fromBufferAttribute(e,f);i.push(d),s.add(d)}s.divideScalar(i.length);let r=new v,o=f=>{let d=1/0;for(let m of i)d=Math.min(d,r.copy(m).applyQuaternion(f).y);return r.copy(s).applyQuaternion(f).y-d},a=t.clone(),c=new Ht,l=new Ht,h=[new v(1,0,0),new v(0,0,1)],u=o(a);for(let f=.2;f>.002;f*=.7)for(let d=0;d<4;d++)for(let m of h)for(let _ of[-1,1]){l.setFromAxisAngle(m,f*_),c.multiplyQuaternions(l,a);let p=o(c);p<u-1e-6&&(u=p,a.copy(c))}return{rotation:a,centre:s,height:u}}var qd=[];function v_(n){if(!qd[n]){let t=x_[n],{geometry:e,seams:i,opening:s,openingRadius:r}=yR(t),o=MR(t,n,i),a=new Ht().setFromAxisAngle(new v(0,0,1),t.rest.roll).multiply(new Ht().setFromAxisAngle(new v(1,0,0),-Math.PI/2)),c=SR(e,a);qd[n]={geometry:e,material:o,opening:s,openingRadius:r,rest:c}}return qd[n]}function M_(n){let t=new Dt(n.geometry,n.material);return t.castShadow=!0,t.receiveShadow=!0,t}function S_(n,{length:t}){let e=v_(n),{rotation:i,centre:s,height:r}=e.rest,o=M_(e);o.quaternion.copy(i),o.scale.setScalar(t),o.position.copy(s).applyQuaternion(i).multiplyScalar(-t),o.position.y+=(r-.035*x_[n].size)*t;let a=new ae;return a.add(o),a}var __=new Ht().setFromRotationMatrix(new wt().makeBasis(new v(-1,0,0),new v(0,0,-1),new v(0,-1,0)));function b_(n,{length:t}){let e=v_(n),i=M_(e);i.quaternion.copy(__),i.scale.setScalar(t),i.position.copy(e.opening).applyQuaternion(__).multiplyScalar(-t);let s=new ae;return s.add(i),s.userData.openingRadius=e.openingRadius*t,s}function Kh(n,{curl:t,sweep:e,ripple:i,pace:s=1,seed:r}){let o=n.length-1;return{bones:n,update(a,c,l,h){let u=e*(.45+1.1*c),f=a*s*(1+.9*c);me(n[0],u*De(f*.53,r),u*De(f*.41,r+5));let d=i*(.5+1.2*c);for(let m=1;m<=o;m++){let p=.35+.65*(m/o),g=m*.85;me(n[m],t[0]+d*p*Math.sin(f*2.1-g+r*9)-h*p,t[1]+d*p*Math.sin(f*1.7-g+r*4)+l*p)}}}}var $h=new tt(1721284),Uo=new tt(925542),Ks=new tt(15620634),Jd=new tt(15975482),A_=new tt(1709072),R_=new tt(5657139),bR=new tt(11901043),$d=new tt(15129796),ER=new tt(460552),cc={height:.17,ahead:.14},E_={height:.12,ahead:.24},w_={pitch:.3,yaw:.42},wR=.68,Kd={distance:.36,pause:.34},TR=new v(0,0,1),AR=[[1,2],[0,3],[3,0],[2,1]];function hi(n,t,e){let{length:i,girth:s,paint:r,mirror:o,flat:a=.72,rise:c=0,rings:l=7,sides:h=8}=e;n.tube(t,{stations:mn(l,0,i),angles:$e(h),spine:(u,f)=>f.set(0,u*c,u),section:(u,f,d)=>{let m=s(u/i);d.set(Math.sin(f)*m*a,Math.cos(f)*m)},paint:(u,f,d)=>r(u/i,d,f),mirror:o})}function lc(n,t){t.copy(Uo).lerp($h,lt(0,.3,n)),t.lerp(Jd,lt(.7,.74,n)*lt(.82,.78,n)),t.lerp(Ks,lt(.79,.83,n)),t.lerp(A_,.5*lt(.97,1,n))}var hc=n=>Dn([[0,n*.62],[.2,n*.9],[.75,n],[.93,n*.95],[1,n*.6]]);function RR(n,t,e){let i=Dn([[-.2,.01],[-.17,.045],[-.09,.062],[-.02,.068],[.03,.064],[.058,.052],[.07,.03],[.074,.002]]);n.tube(t,{stations:[-.2,-.17,-.13,-.09,-.05,-.02,.005,.03,.045,.058,.07,.074],angles:$e(14),spine:(r,o)=>o.set(0,0,r*e),section:(r,o,a)=>{let c=Math.cos(o),l=(c>0?.034:.028)*(i(r)/.068)**.6;a.set(Math.sin(o)*i(r),c*l).multiplyScalar(e)},paint:(r,o,a)=>{let c=.5+.5*Math.sin(r*260+Math.sin(o*3)*2.2);a.copy(R_).lerp($d,.38*c*lt(-.3,.6,Math.cos(o))),a.lerp(Uo,.35*lt(.03,.07,r)),a.lerp(bR,lt(-.015,-.05,r))}});let s=[];for(let r of[1,-1]){let o=n.bone(t,[r*.024*e,.02*e,.064*e],[-.85,r*.26,0]),a=.125,c=Dn([[0,.0135],[.3,.0105],[.78,.0105],[.88,.0135],[.96,.012],[1,.003]]);n.tube(o,{stations:[0,.15,.3,.55,.74,.8,.86,.9,.94,.975,1].map(l=>l*a*e),angles:$e(8),section:(l,h,u)=>{let f=c(l/(a*e))*e;u.set(Math.sin(h)*f,Math.cos(h)*f)},paint:(l,h,u)=>{let f=l/(a*e);u.copy(Uo).lerp(Ks,.25*lt(.5,0,f)),u.lerp($d,js(f,.77,.05)),f>.81&&u.copy(ER)},mirror:r<0}),s.push({bone:o,side:r})}return s}function CR(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=[.055,.05,.034].map(u=>u*e),a=n.bone(t,[s*.009*e,.006*e,.07*e],[-.55,s*.12,0]),c=n.bone(a,[0,0,o[0]],[1.05,0,0]),l=n.bone(c,[0,0,o[1]],[.25,0,0]),h=(u,f)=>f.copy($h).lerp(Uo,.4*js(u,0,.3));hi(n,a,{length:o[0],girth:u=>ct(.0075,.006,u)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),hi(n,c,{length:o[1],girth:u=>ct(.006,.0052,u)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),hi(n,l,{length:o[2],girth:u=>ct(.0058,.0012,u**1.3)*e,paint:(u,f)=>f.copy(Ks).lerp(Jd,.4*u),mirror:r,flat:1.5,rings:4,sides:6}),i.push({first:a,second:c,brush:l,side:s})}return i}function IR(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=.065*e,a=n.bone(t,[s*.047*e,.004*e,.056*e],[-.2,s*.55,0]);hi(n,a,{length:o,girth:f=>ct(.0095,.0065,f)*e,paint:(f,d)=>d.copy(Uo).lerp(Ks,lt(.5,1,f)),mirror:r,flat:1,rings:4,sides:6});let c=6,l=.3*e,h=l/c,u=[n.bone(a,[0,0,o],[-.25,s*.1,0])];for(let f=1;f<c;f++)u.push(n.bone(u[f-1],[0,0,h]));n.tube(u[0],{stations:mn(c*3,0,l),angles:$e(4),section:(f,d,m)=>{let _=ct(.0052,.0012,(f/l)**.8)*e;m.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(f,d,m)=>{m.copy(Ks).lerp(Jd,.35*(f/l))},skin:(f,d)=>{let m=Math.min(f/h,c-1e-6),_=Math.floor(m),p=m-_,g=p<.5?_-1:_+1;d.bone=u[_],g>=0&&g<c&&(d.next=u[g],d.blend=Math.abs(p-.5))},thin:!0,mirror:r}),i.push({stalk:a,bones:u,side:s})}return i}function PR(n,t,e){let i=[];for(let s of[1,-1]){let r=[.05,.045].map(l=>l*e),o=n.bone(t,[s*.017*e,-.02*e,.055*e],[.75,s*-.1,0]),a=n.bone(o,[0,0,r[0]],[-1.1,0,0]),c=(l,h)=>h.copy(R_).lerp(Ks,.5*l);hi(n,o,{length:r[0],girth:l=>ct(.0095,.0078,l)*e,paint:c,mirror:s<0,rings:3,sides:6}),hi(n,a,{length:r[1],girth:l=>ct(.0078,.002,l**1.4)*e,paint:c,mirror:s<0,rings:3,sides:6}),i.push({base:o,end:a,side:s})}return i}function T_(n,t,e,i){let s=i<0,r=.1*e,o=.07*e,a=.135*e,c=.075*e,l=n.bone(t,[i*.048*e,-.022*e,.04*e]),h=n.bone(l,[0,0,r]),u=n.bone(h,[0,0,o]),f=n.bone(u,[-.011*e,0,c]);hi(n,l,{length:r,girth:p=>hc(.024)(p)*e,paint:lc,mirror:s}),hi(n,h,{length:o,girth:p=>hc(.026)(p)*e,paint:lc,mirror:s,flat:.85,rings:5});let d=(p,g)=>{g.copy(Uo).lerp($h,.35),g.lerp(Ks,lt(.78,.93,p)).lerp($d,lt(.93,1,p))},m=Dn([[0,.6],[.2,1],[.55,1],[.62,.55],[.9,.3],[1,.05]]);n.tube(u,{stations:mn(10,0,a),angles:$e(10),spine:(p,g)=>g.set(.012*e*lt(.5,.7,p/a),0,p),section:(p,g,x)=>{let A=p/a;x.set(Math.sin(g)*.024*m(A),Math.cos(g)*.021*m(A)**.7),x.multiplyScalar(e)},paint:(p,g,x)=>d(p/a,x),mirror:s});let _=a-c;return n.tube(f,{stations:mn(5,0,_),angles:$e(8),section:(p,g,x)=>{let A=p/_,S=ct(.0125,.0015,A**1.3)*e;x.set(Math.sin(g)*S,Math.cos(g)*S*1.25)},paint:(p,g,x)=>d(ct(.56,1,p/_),x),mirror:s}),{limb:No({upper:l,middle:h,lower:u},{lengths:[r,o,a],wrist:[.3,1.5]}),finger:f,side:i,pole:new v(i*.7,.7,-.15).normalize()}}function LR(n,t,e){let i=[[.058,-.02,.022],[.062,-.02,-.022]],s=[[.25,0,cc.ahead+.3],[.34,0,cc.ahead+.02]],r=.14*e,o=.09*e,a=.11*e,c=.1*e,l=.5,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),u=a*Math.cos(h)+c*Math.cos(l-h),f=[];for(let d of[1,-1]){let m=d<0;i.forEach((_,p)=>{let g=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(g,[0,0,r]),A=n.bone(x,[0,0,o]),S=n.bone(A,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);hi(n,g,{length:r,girth:b=>hc(.0235)(b)*e,paint:lc,mirror:m,flat:.6}),hi(n,x,{length:o,girth:b=>hc(.021)(b)*e,paint:lc,mirror:m,rings:5}),hi(n,A,{length:a*Math.cos(h),girth:b=>hc(.018)(b)*e,paint:lc,mirror:m,rise:Math.tan(h)}),hi(n,S,{length:c,girth:b=>ct(.0135,.0012,b**.85)*e,paint:(b,w)=>{w.copy($h).lerp(Ks,js(b,.5,.2)).lerp(A_,lt(.78,.95,b))},mirror:m,rings:6}),f.push({limb:No({upper:g,middle:x,lower:A},{lengths:[r,o,u],wrist:[.25,1.5]}),tip:S,side:d,hip:new v(d*_[0],_[1]+E_.height,_[2]+E_.ahead).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.25,1,p===0?.25:-.2).normalize(),folded:new v(d*(.03+p*.022),-.035,.1-p*.035).multiplyScalar(e)})})}return f}function NR(n,t){let e=n.children[0];e.updateMatrix();let i=e.geometry.attributes.position,s=[];for(let f=0;f<i.count;f+=3)s.push(new v().fromBufferAttribute(i,f).applyMatrix4(e.matrix));let r=new Ht,o=new Qe(0,0,0,"YXZ"),a=new v,c=f=>{r.setFromEuler(o.set(w_.pitch,w_.yaw,f));let d=1/0;for(let m of s)d=Math.min(d,a.copy(m).applyQuaternion(r).y);return-d},l=0,h=1.25;for(let f=0;f<12;f++){let d=(l+h)/2;c(d)>t?l=d:h=d}let u=c(h);return{hold:r.clone(),height:u,feelers:u_(s)}}function C_({length:n}){let t=n,e=Zh(),i=e.bone(null),s=e.bone(i),r=RR(e,s,t),o=CR(e,s,t),a=IR(e,s,t),c=PR(e,s,t),l=[T_(e,s,t,1),T_(e,s,t,-1)],h=LR(e,s,t),u=e.build(rc({grain:700,mottle:.3,flecks:.4,fleckColor:10468607,glow:.12})),f=new ae;i.add(f);let d=new ae;d.add(i,u);let m=a.map(({bones:it,side:rt},B)=>Kh(it,{curl:[-.05,rt*.07],sweep:.3,ripple:.1,pace:1.3,seed:B*2.3+.7})),_=qh(h.map(({home:it,hip:rt,limb:B},q)=>({home:it,hip:rt,reach:B.longest,neighbours:AR[q]})),{stride:.2*t,lift:.055*t,swing:[.07,.2],reachUp:.14*t,reachDown:.1*t}),p=f_(),g=[],x={clock:0,started:!1,worn:-1,fit:null,tucked:0,wasTucked:!1,busy:0,walked:0,drag:0,rise:0,roll:0},A=new v,S=new v,b=new wt,w=new wt,R=new wt,y=new Ht,T=new Ht,C=new Ht,P=new Qe,N=new v,F=new v,L=new v,z=new v,j=new v,X=new v;function Q(it){if(x.worn>=0&&f.remove(g[x.worn].object),!g[it]){let rt=b_(it,{length:n});g[it]={object:rt,...NR(rt,cc.height*t)}}f.add(g[it].object),x.fit=g[it],x.worn=it}function H(){let it=Kd.distance*t,rt=x.walked/it%1,B=Kd.pause;return-(rt<B?rt:B*(1-rt)/(1-B))*it}function K(it,rt,B){let{fit:q,tucked:ht}=x,mt=1-ht,ut=0,Pt=0,he=0;_.feet.forEach((fn,Te)=>{F.subVectors(fn.position,d.position);let Ie=F.dot(it.up)-fn.lift*_.gait.lift;ut+=Ie/4,Te<2?Pt+=Ie/2:he+=Ie/2});let Yt=ne(8,rt);x.rise=ct(x.rise,ut*.5*mt,Yt),x.roll=ct(x.roll,Math.atan2(Pt-he,.6*t)*.5*mt,Yt);let $t=_.airborne,re=Math.sin(x.walked*(ft/(Kd.distance*t))*2);i.position.set(0,x.rise,0),me(i,0,0,x.roll),x.drag=ct(x.drag,Ze(B/(.5*t))*mt,ne(6,rt)),P.set(.1*x.drag+.02*re*x.drag,0,.07*re*x.drag+.02*$t),T.setFromEuler(P),f.quaternion.multiplyQuaternions(T,q.hold),f.position.set(0,q.height,(cc.ahead-.035*x.drag)*t),i.updateMatrix(),b.multiplyMatrices(d.matrixWorld,i.matrix),p(f,q.feelers,b,rt);let qt=q.object.userData.openingRadius,xe=lt(.08,.8,ht),Ge=-$t*.012*t+.004*t*De(x.clock*1.1,2);N.set(0,1,0).applyQuaternion(f.quaternion),F.copy(f.position).addScaledVector(N,.7*qt),s.position.set(0,q.height-.55*qt+Ge,cc.ahead*t+qt).lerp(F,xe),me(s,-.12+.03*re*x.drag,0,.04*re*x.drag),C.setFromUnitVectors(TR,N.negate()),s.quaternion.slerp(C,xe*.8),s.scale.setScalar(1-wR*xe),s.updateMatrix(),w.multiplyMatrices(b,s.matrix),R.copy(w).invert()}function W(){let it=lt(.12,.9,x.tucked);for(let rt=0;rt<h.length;rt++){let B=h[rt],q=_.feet[rt];F.copy(q.position).applyMatrix4(R).lerp(B.folded,it),Do(B.limb,F,B.pole),me(B.tip,q.lift*.35+it*.5)}}function st(){let{clock:it,busy:rt,tucked:B}=x,q=-s.position.y-i.position.y,ht=lt(.2,.7,B);l.forEach((mt,ut)=>{let Pt=(it*.85+ut*.5)%1,he=lt(0,.28,Pt)*(1-lt(.42,.7,Pt)),Yt=De(it*.6,ut+4);F.set(mt.side*.075,q/t+.035+.012*De(it*1.2,ut),.2),F.multiplyScalar(t),L.set(mt.side*(.06+.03*Yt),q/t+.004,.2+.04*Yt),L.multiplyScalar(t),z.set(mt.side*.018,-.03,.085).multiplyScalar(t),F.lerp(z,rt*(1-he)*lt(.55,.85,Pt)).lerp(L,rt*he),j.set(mt.side*-.012,-.03+ut*.012,.085).multiplyScalar(t),F.lerp(j,ht),Do(mt.limb,F,mt.pole);let $t=ct(.3,lt(.3,.12,Pt)+lt(.85,1,Pt),rt);me(mt.finger,0,-.55*$t*(1-ht))});for(let mt of c){let ut=Math.sin(it*15+mt.side),Pt=.06*De(it*1.7,mt.side+12);me(mt.base,Pt+rt*.2*ut),me(mt.end,rt*.35*ut)}}function at(it){let{clock:rt,tucked:B}=x,q=lt(.35,.8,B);for(let{bone:ht,side:mt}of r){let ut=.12*De(rt*.7,mt+30),Pt=mt*.14*De(rt*.5,mt+33);me(ht,ut+q*1.15,Pt-mt*q*.2)}for(let{first:ht,second:mt,brush:ut,side:Pt}of o){let he=a_(rt,.42,.13,Pt+1.5);me(ht,.08*De(rt*1.3,Pt+40)+q*.6),me(mt,.55*he-q*.5),me(ut,.7*he+.12*Math.sin(rt*23+Pt))}y.copy(d.quaternion).invert(),F.copy(S).applyQuaternion(y).multiplyScalar(-.6/t),X.lerp(F,ne(5,it)),a.forEach(({stalk:ht,side:mt},ut)=>{me(ht,.1*De(rt*.9,ut+50)+q*.5,-mt*q*.5);let Pt=Rt(X.z,-.25,.25);m[ut].update(rt,.3*(1-q),mt*Pt*.5,Pt*.3-q*.12)})}function Ut(it,rt){x.clock+=rt,it.shell!==x.worn&&Q(it.shell),x.tucked=it.withdrawn;let B=1-x.tucked;Wh(d,it.position,it.forward,it.up),d.position.addScaledVector(it.forward,H()*B),d.updateWorldMatrix(!0,!1);let q=A.distanceTo(d.position)>n*.8;S.subVectors(d.position,A).divideScalar(Math.max(rt,1e-4)),A.copy(d.position);let ht=q?0:S.length();x.walked+=it.velocity.length()*rt;let mt=x.wasTucked&&x.tucked<.55;!x.started||q||mt?(_.plantAll(d.matrixWorld),S.set(0,0,0),x.started=!0,x.wasTucked=!1):x.tucked<.55&&_.update(d.matrixWorld,S,rt),x.tucked>.8&&(x.wasTucked=!0),x.busy=ct(x.busy,it.picking*B,ne(6,rt)),K(it,rt,ht),W(),st(),at(rt)}return{object:d,update:Ut}}var DR=.9,D_=.165,np=new tt(14262340),Ki=new tt(15520410),Ar=new tt(12849691),gs=new tt(16184038),OR=new tt(16184038).multiplyScalar(1.5),ep=new tt(7998742),UR=new tt(657673),FR=.15,BR=.88,O_=(()=>{let n=[.11,.19,.38,.6,.82,.94,1.2,1.5,1.8,2.1,2.36,2.513,2.72];return[0,...n,Math.PI,...n.map(t=>ft-t).reverse()]})(),U_=n=>n>Math.PI?ft-n:n;function F_(n,t){let e=U_(n);e<FR?t.copy(gs):e<BR?t.copy(Ar):t.copy(np).lerp(Ki,lt(1.3,2.6,e))}function B_(n,t,e,i,s){let r=U_(n)/Math.PI,o=n>Math.PI?-1:1,a=.8;if(r<=a){let h=(1-Math.cos(Math.PI*r/a))/2,u=Math.sin(Math.PI*.62*r/a)**.75;return s.set(o*t*u,e-i*h)}let c=(r-a)/(1-a),l=.945*(1-c);return s.set(o*t*l,e-i*(1-.2*lt(0,.5,c)))}function zR(n,t,e){let i=Dn([[-.137,.046],[-.08,.053],[0,.052],[.07,.047],[.115,.041],[.142,.035]]),s=Dn([[-.137,.096],[-.08,.108],[0,.106],[.07,.094],[.115,.076],[.142,.058]]),r=Dn([[-.137,.039],[-.08,.043],[0,.042],[.07,.036],[.115,.028],[.142,.021]]),o=Dn([[-.1375,.5],[-.137,1.02],[-.12,1],[.142,1],[.156,.55],[.162,0]]),a=[-.1375,-.137,-.12,-.08,-.04,0,.04,.07,.095,.115,.13];return a.push(.142,.151,.158,.162),n.tube(t,{stations:a,angles:O_,spine:(c,l)=>l.set(0,0,c*e),section:(c,l,h)=>{B_(l,r(c)*o(c),i(c),s(c),h),h.y=ct(i(c)-.012,h.y,o(c)),h.multiplyScalar(e)},paint:(c,l,h)=>{F_(l,h),h.lerp(Ki,.35*lt(-.12,-.137,c))}}),kR(n,t,e),{eyes:[I_(n,t,e,1),I_(n,t,e,-1)]}}function kR(n,t,e){let r=u=>(u-.085)/.195,o=u=>.04+.003*u+.012*u*u,a=u=>.0085*(1-u)**.7+7e-4,c=(u,f,d,m,_)=>{let p=(u-f)/(d-f)*m;if(p<0||p>m)return 0;let g=p-Math.floor(p),x=g<.78?g/.78:(1-g)/.22;return _*x*(1-.45*u)},l=new Set([0,1]);for(let u=0;u<=7;u++)l.add(.03+u/7*.87),u<7&&l.add(.03+(u+.78)/7*.87);for(let u=0;u<=4;u++)l.add(.42+u/4*.5),u<4&&l.add(.42+(u+.78)/4*.5);let h=[...l].sort((u,f)=>u-f).map(u=>ct(.085,.28,u));n.tube(t,{stations:h,angles:$e(4),spine:(u,f)=>f.set(0,o(r(u))*e,u*e),section:(u,f,d)=>{let m=r(u),_=a(m)+c(m,.03,.9,7,.0048),p=a(m)+c(m,.42,.92,4,.0036),g=.0034*(1-m)+6e-4,x=Math.cos(f);d.set(Math.sin(f)*g,x>0?x*_:x*p).multiplyScalar(e)},paint:(u,f,d)=>{d.copy(gs)}})}function I_(n,t,e,i){let s=n.bone(t,[i*.019*e,.021*e,.136*e],[-.25,i*.9,0]),r=.014,o=.0115,a=r+o*.55,c=[0,.005,.01,r];for(let h of mn(8,-1,Math.PI/2))c.push(a+Math.sin(h)*o);let l=h=>{if(h<=r)return ct(.0062,.0082,h/r);let u=(h-a)/o;return o*Math.sqrt(Math.max(0,1-u*u))};return n.tube(s,{stations:c.map(h=>h*e),angles:$e(10),section:(h,u,f)=>{let d=l(h/e)*e;f.set(Math.sin(u)*d,Math.cos(u)*d)},paint:(h,u,f)=>{let d=h/e;d>r+5e-4?f.copy(UR):f.copy(Ki).lerp(Ar,js(d,.008,.005))},mirror:i<0}),s}function Qd(n,t,{at:e,aim:i,length:s,joints:r,radius:o,unit:a,mirror:c}){let l=s*a/r,h=4,u=[n.bone(t,e,i)];for(let f=1;f<r;f++)u.push(n.bone(u[f-1],[0,0,l]));return n.tube(u[0],{stations:mn(r*h,0,s*a),angles:$e(4),section:(f,d,m)=>{let _=ct(o,o*.25,(f/(s*a))**.7)*a;m.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(f,d,m)=>{m.copy(ep).lerp(OR,lt(0,.035,f/(s*a)))},skin:(f,d)=>{let m=Math.min(f/l,r-1e-6),_=Math.floor(m),p=m-_,g=p<.5?_-1:_+1;d.bone=u[_],g>=0&&g<r&&(d.next=u[g],d.blend=Math.abs(p-.5))},thin:!0,mirror:c}),u}function HR(n,t,e){let i=[],s=[],r=(o,a)=>{let c=[[0,a[0]*.8]],l=0;return o.forEach((h,u)=>{c.push([l+h*.15,a[u]],[l+h*.85,a[u]]),l+=h,c.push([l,a[u]*.78])}),{girth:Dn(c),length:l}};for(let o of[1,-1]){let a=o<0,c=n.bone(t,[o*.011*e,.013*e,.14*e],[-.16,o*.16,0]),l=r([.046,.028,.026],[.008,.0068,.0058]);n.tube(c,{stations:mn(12,0,l.length*e),angles:$e(8),section:(p,g,x)=>{let A=l.girth(p/e)*e;x.set(Math.sin(g)*A,Math.cos(g)*A)},paint:(p,g,x)=>{x.copy(ep)},mirror:a});let h=l.length*e;i.push(Qd(n,c,{at:[o*.002*e,.003*e,h],aim:[-.5,o*.5,0],length:.9,joints:10,radius:.0042,unit:e,mirror:a}),Qd(n,c,{at:[o*-.002*e,-.002*e,h],aim:[-.12,o*.08,0],length:.78,joints:10,radius:.0038,unit:e,mirror:a}));let u=n.bone(t,[o*.026*e,-.006*e,.13*e],[.02,o*.5,0]),f=r([.03,.034],[.009,.0076]);n.tube(u,{stations:mn(8,0,f.length*e),angles:$e(8),section:(p,g,x)=>{let A=f.girth(p/e)*e;x.set(Math.sin(g)*A,Math.cos(g)*A)},paint:(p,g,x)=>{x.copy(ep)},mirror:a}),i.push(Qd(n,u,{at:[0,0,f.length*e],aim:[-.45,o*.45,0],length:1.5,joints:16,radius:.0046,unit:e,mirror:a})),s.push(c,u);let d=.115,m=Dn([[0,.007],[.03,.012],[.08,.0135],[.105,.0095],[d,.002]]),_=new wt().compose(new v(.03*e,-.012*e,.128*e),new Ht().setFromEuler(new Qe(.06,.2,-.35)),new v(1,1,1));n.tube(t,{frame:_,stations:mn(9,0,d*e),angles:$e(8),section:(p,g,x)=>{let A=m(p/e)*e;x.set(Math.sin(g)*A,Math.cos(g)*.0022*e)},paint:(p,g,x)=>(x.copy(Ki).lerp(Ar,.35*lt(.5,1,Math.sin(g))),.4),glass:!0,mirror:a})}return{whips:i,bases:s}}var uc=[{length:.05,height:.094,halfWidth:.039,droop:0},{length:.062,height:.099,halfWidth:.0395,droop:.04},{length:.08,height:.092,halfWidth:.036,droop:.13},{length:.066,height:.076,halfWidth:.031,droop:.17},{length:.06,height:.062,halfWidth:.026,droop:.14},{length:.085,height:.048,halfWidth:.021,droop:.1}],VR={height:.035,halfWidth:.0165},tp=.3;function GR(n,t,e){let i=[],s=t,r=[0,(.046-tp*uc[0].height)*e,-.13*e];return uc.forEach((o,a)=>{let c=uc[a+1]??VR,l=n.bone(s,r,[-o.droop,0,0]),{length:h}=o,u=[-1,-1,-.82,-.6,-.4,-.2,0,.16,.3,.32].map(g=>g*h),f=[.5,1.045,1,1,1,1,.96,.9,.86,.3],d=g=>f[u.indexOf(g)],m=(g,x,A)=>ct(x,A,Ze(-g/h)),_=[.16,.3,.2,.18,.14,0][a],p=g=>1+_*Math.sin(Ze(-g/h)*Math.PI);n.tube(l,{stations:u,angles:O_,spine:(g,x)=>x.set(0,0,g*e),section:(g,x,A)=>{let S=m(g,o.height,c.height),b=m(g,o.halfWidth,c.halfWidth)*d(g);B_(x,b,tp*S,S*p(g),A),A.y=ct(tp*S*.5,A.y,d(g)>.6?1:.6),A.multiplyScalar(e)},paint:(g,x,A)=>{F_(x,A),A.lerp(Ki,.4*lt(-.8*h,-h,g)),A.multiplyScalar(ct(1,.55,lt(-.05*h,.12*h,g)))}}),i.push(l),s=l,r=[0,0,-h*e]}),i}function P_(n,t,{length:e,width:i,unit:s,mirror:r,spotAt:o}){let a=Dn([[0,.3],[.2,.72],[.6,1],[.85,.82],[.96,.45],[1,.05]]);n.tube(t,{stations:mn(12,0,e*s),angles:$e(14),section:(c,l,h)=>{let u=c/(e*s),f=Math.sin(l),d=(.0034-.0016*u)*(1+.5*Math.max(0,-f));h.set(f*i*a(u),Math.cos(l)*d).multiplyScalar(s)},paint:(c,l,h)=>{let u=c/(e*s),f=Math.sin(l),d=Math.hypot((u-o)/.17,(f-.05)/.62);h.copy(Ar).lerp(gs,lt(1.12,.82,d)),h.lerp(gs,.8*lt(.93,1,u))},mirror:r})}function WR(n,t,e){let i=-uc[5].length*e,s=n.bone(t,[0,.004*e,i],[-.06,Math.PI,0]),r=.125,o=Dn([[0,.016],[.5,.0115],[.88,.0068],[.97,.0045],[1,5e-4]]);n.tube(s,{stations:[-.1,0,.12,.3,.5,.7,.88,.97,1].map(c=>c*r*e),angles:$e(10),section:(c,l,h)=>{let u=Math.max(c/(r*e),0),f=Math.cos(l),d=(.0075-.005*u)*(f>0?1:.5);h.set(Math.sin(l)*o(u),f*d).multiplyScalar(e)},paint:(c,l,h)=>{let u=c/(r*e);h.copy(gs).lerp(Ar,.85*lt(.18,0,u)*lt(.3,.9,Math.abs(Math.sin(l))))}});let a=[];for(let c of[1,-1]){let l=c<0,h=[c*.012*e,-.001*e,i+.004*e],u=n.bone(t,h,[-.1,c*(Math.PI-.34),c*.22]),f=n.bone(t,h,[-.08,c*(Math.PI-.13),c*.08]);P_(n,u,{length:.142,width:.0235,unit:e,mirror:l,spotAt:.6}),P_(n,f,{length:.128,width:.02,unit:e,mirror:l,spotAt:.56}),a.push({outer:u,inner:f,side:c})}return{telson:s,blades:a}}function XR(n,t,e){let i=[];for(let s=0;s<5;s++){let r=uc[s],o=s===0?.8:1;for(let a of[1,-1]){let c=a<0,l=.034*o*e,h=n.bone(t[s],[a*r.halfWidth*.5*e,-.5*r.height*e,-.5*r.length*e],[2.15,0,a*-.12]),u=n.bone(h,[0,0,l],[.25,0,0]);n.tube(h,{stations:mn(4,0,l),angles:$e(6),section:(d,m,_)=>{let p=ct(.0068,.0052,d/l)*e;_.set(Math.sin(m)*p,Math.cos(m)*p)},paint:(d,m,_)=>(_.copy(Ki).lerp(Ar,.25),.6),glass:!0,mirror:c});let f=.044*o*e;for(let d of[-1,1])n.tube(u,{frame:new wt().makeRotationY(d*.16).setPosition(d*.004*e,0,0),stations:mn(5,0,f),angles:$e(6),section:(m,_,p)=>{let g=m/f,x=.0075*Math.sin(ct(.5,Math.PI,g))**.6*e;p.set(Math.sin(_)*x,Math.cos(_)*.0016*e)},paint:(m,_,p)=>(p.copy(Ki).lerp(Ar,.18*(1-m/f)),.36),glass:!0,mirror:c});i.push({stalk:h,fan:u,pair:s})}}return i}var Tr=(n,t)=>Dn([[0,n*.8],[.08,n],[.5,(n+t)/2],[.9,t],[.97,t*1.12],[1,t*.7]]);function ji(n,t,{length:e,girth:i,paint:s,mirror:r,rise:o=0,rings:a=6}){n.tube(t,{stations:mn(a,0,e),angles:$e(7),spine:(c,l)=>l.set(0,c*o,c),section:(c,l,h)=>{let u=i(c/e);h.set(Math.sin(l)*u,Math.cos(l)*u)},paint:(c,l,h)=>s(c/e,h),glass:!0,thin:!0,mirror:r})}var z_=.56,Fo=(n,t)=>(t.copy(Ki).lerp(gs,.5*(js(n,0,.12)+js(n,1,.12))),z_);function YR(n,t,e){let i=[[.02,-.049,.028],[.021,-.051,-.006],[.021,-.051,-.04]],s=[[.215,0,.165],[.255,0,.02],[.225,0,-.135]],r=.15*e,o=.06*e,a=.112*e,c=.038*e,l=.4,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),u=a*Math.cos(h)+c*Math.cos(l-h),f=[];for(let d of[1,-1]){let m=d<0;i.forEach((_,p)=>{let g=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(g,[0,0,r]),A=n.bone(x,[0,0,o]),S=n.bone(A,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);ji(n,g,{length:r,girth:b=>Tr(.0062,.005)(b)*e,paint:Fo,mirror:m,rings:7}),ji(n,x,{length:o,girth:b=>Tr(.005,.0046)(b)*e,paint:Fo,mirror:m,rings:4}),ji(n,A,{length:a*Math.cos(h),girth:b=>Tr(.0044,.0034)(b)*e,paint:Fo,mirror:m,rise:Math.tan(h)}),ji(n,S,{length:c,girth:b=>ct(.0031,4e-4,b**.8)*e,paint:(b,w)=>(w.copy(Ki).lerp(np,b),.9),mirror:m,rings:3}),f.push({limb:No({upper:g,middle:x,lower:A},{lengths:[r,o,u],wrist:[.2,1.25]}),tip:S,side:d,hip:new v(d*_[0],_[1]+D_,_[2]).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.2,1,(1-p)*.18).normalize(),tucked:new v(d*.06,-.1,_[2]-.17).multiplyScalar(e)})})}return f}function L_(n,t,e,i,s){let{hip:r,lengths:o,thickness:a,banded:c}=s,[l,h,u]=o.map(x=>x*e),f=i<0,d=n.bone(t,[i*r[0]*e,r[1]*e,r[2]*e]),m=n.bone(d,[0,0,l]),_=n.bone(m,[0,0,h]),p=u*.55,g=n.bone(_,[0,a*.5*e,p]);return ji(n,d,{length:l,girth:x=>Tr(a,a*.85)(x)*e,paint:Fo,mirror:f}),ji(n,m,{length:h,girth:x=>Tr(a*.85,a*.8)(x)*e,paint:(x,A)=>(Fo(x,A),c&&A.lerp(np,.45*(.5+.5*Math.cos(x*ft*9))),z_),mirror:f,rings:c?18:5}),n.tube(_,{stations:mn(8,0,u),angles:$e(7),spine:(x,A)=>A.set(0,-a*.35*e*lt(p*.8,u,x),x),section:(x,A,S)=>{let b=x/u,w=(b<.55?ct(.85,1.25,Math.sin(b/.55*Math.PI)):ct(.62,.06,(b-.55)/.45))*a*e;S.set(Math.sin(A)*w*.9,Math.cos(A)*w)},paint:(x,A,S)=>(S.copy(Ki).lerp(gs,lt(.4,.9,x/u)),.88),glass:!0,thin:!0,mirror:f}),ji(n,g,{length:u-p,girth:x=>ct(.5,.06,x)*a*e,paint:(x,A)=>(A.copy(gs),.9),mirror:f,rings:3}),{limb:No({upper:d,middle:m,lower:_},{lengths:[l,h,u],wrist:[.25,1.3]}),finger:g,side:i,pole:new v(i*.75,.66,0).normalize()}}function N_(n,t,e,i){let s=i<0,r=[.105,.046,.05].map(h=>h*e),o=n.bone(t,[i*.011*e,-.042*e,.09*e],[.32,i*.1,0]),a=n.bone(o,[0,0,r[0]],[-.22,0,0]),c=n.bone(a,[0,0,r[1]],[-.1,0,0]);ji(n,o,{length:r[0],girth:h=>Tr(.0068,.0058)(h)*e,paint:Fo,mirror:s});let l=(h,u)=>(u.copy(gs),.95);return ji(n,a,{length:r[1],girth:h=>Tr(.0058,.0052)(h)*e,paint:l,mirror:s,rings:4}),ji(n,c,{length:r[2],girth:h=>ct(.0052,.0012,h**1.4)*e,paint:l,mirror:s,rings:4}),{base:o,middle:a,end:c,side:i}}var qR=[.1,.24,.5,.56,.5,.4],ZR=[[1,3],[0,2,4],[1,5],[4,0],[3,5,1],[4,2]];function jR(n){let t=[0,.24],e=.28,i=.48,s=[1.3,3.2],r=[.36,.22,.1],o=.13*n,a=new v,c=1/0,l=null,h=f=>f<=0||f>=1?0:f<.16?lt(0,.16,f):1-lt(.3,1,f);function u(f){let{position:d,forward:m}=f;a.set(0,0,0);for(let _ of r){let p=d.x-m.x*_*n,g=d.z-m.z*_*n,x=Math.abs(p)<pt.halfWidth-.6*n&&Math.abs(g)<pt.halfDepth-.6*n,A=qe(p,g,d.y+.25*n);if(x&&Math.abs(A-d.y)<.2*n){a.set(p-d.x,A-d.y,g-d.z);return}}}return{offset:new v,airborne:0,snap:0,landed:!1,update(f,d){l!==null&&f.alarm-l>.3&&(c=0,u(f)),l=f.alarm;let m=this.airborne>0;c+=d,this.snap=Math.max(h((c-t[0])/e),.8*h((c-t[1])/e)),this.airborne=c<i?1:0,this.landed=m&&this.airborne===0;let p=(.62*lt(t[0],t[0]+.12,c)+.38*lt(t[1],t[1]+.12,c))*(1-lt(s[0],s[1],c)),g=Math.sin(Ze(c/i)**.6*Math.PI)*o;this.offset.copy(a).multiplyScalar(p).addScaledVector(f.up,g)}}}function k_({length:n}){let t=n/DR,e=Zh(),i=e.bone(null),s=zR(e,i,t),r=HR(e,i,t),o=GR(e,i,t),a=WR(e,o[5],t),c=XR(e,o,t),l=[N_(e,i,t,1),N_(e,i,t,-1)],h=[];for(let W of[1,-1])h.push(L_(e,i,t,W,{hip:[.016,-.048,.064],lengths:[.075,.042,.058],thickness:.0072,banded:!1}),L_(e,i,t,W,{hip:[.018,-.049,.047],lengths:[.135,.105,.038],thickness:.0052,banded:!0}));let u=YR(e,i,t),f=e.build(rc({mottle:.22,glow:.35}),rc({glass:!0,mottle:.15,glow:.5})),d=new ae;d.add(i,f),i.updateWorldMatrix(!1,!0);let m=r.whips.map((W,st)=>{let at=W.length>10,Ut=st<3?1:-1,it=at?[-.026,Ut*.095]:[st%3===0?-.055:.012,Ut*.04],rt=Kh(W,{curl:it,sweep:at?.3:.26,ripple:at?.055:.065,pace:at?.8:1.1,seed:st*1.37+.4});return rt.fromBody=W[0].getWorldQuaternion(new Ht).invert(),rt}),_=qh(u.map(({home:W,hip:st,limb:at},Ut)=>({home:W,hip:st,reach:at.longest,neighbours:ZR[Ut]})),{stride:.17*t,lift:.045*t,swing:[.1,.3],reachUp:.13*t,reachDown:.11*t}),p=jR(n),g=D_*t,x={clock:0,started:!1,tuck:0,busy:0,calm:0,rise:0,pitch:0,roll:0,paddle:0,walked:0},A=new v,S=new v,b=new wt,w=new wt,R=new Ht,y=new v,T=new v,C=new v,P=new v,N=new v,F=new v;function L(W,st){let at=0,Ut=0,it=0,rt=0,B=0;_.feet.forEach(($t,re)=>{C.subVectors($t.position,d.position);let qt=C.dot(W.up)-$t.lift*_.gait.lift;at+=qt/6,re%3===0&&(Ut+=qt/2),re%3===2&&(it+=qt/2),re<3?rt+=qt/3:B+=qt/3});let q=0;if(W.client){C.subVectors(W.client,d.position);let $t=C.dot(W.forward);q=Rt(Math.atan2(C.dot(W.up)-g,Math.abs($t)),0,.6)*.6}let ht=ne(7,st),mt=1-x.tuck,ut=Math.atan2(it-Ut,.3*t)*.6*mt;x.rise=ct(x.rise,at*.7*mt,ht),x.pitch=ct(x.pitch,ut-q-.2*x.tuck,ht),x.roll=ct(x.roll,Math.atan2(rt-B,.45*t)*.6*mt,ht);let Pt=1-.14*W.alarm-.22*x.calm,he=-_.airborne*.012*t+De(x.clock*.9,3)*.002*t,Yt=Math.sin(Math.max(0,-x.pitch))*.14*t;i.position.set(0,g*Pt+x.rise+he+Yt,0),me(i,x.pitch,0,x.roll),i.updateMatrix(),b.multiplyMatrices(d.matrixWorld,i.matrix),w.copy(b).invert()}function z(){let W=lt(0,1,x.tuck);for(let st=0;st<u.length;st++){let at=u[st],Ut=_.feet[st];C.copy(Ut.position).applyMatrix4(w).lerp(at.tucked,W),Do(at.limb,C,at.pole),me(at.tip,Ut.lift*.5+W*.4)}}function j(W){let{clock:st,busy:at}=x,Ut=-i.position.y;W.client&&F.copy(W.client).applyMatrix4(w),h.forEach((it,rt)=>{let B=rt%2===1,ht=(st*(B?1.15:1.7)+rt*.37+(it.side>0?0:.5))%1,mt=lt(0,.3,ht)*(1-lt(.5,.85,ht)),ut=De(st*.7,rt+9);N.set(it.side*.01,-.062,.1).multiplyScalar(t),W.client?(P.copy(F),P.x+=(it.side*.05+ut*.04)*t,P.y+=(B?.02:-.03)*t):B?P.set(it.side*(.085+ut*.03)*t,Ut,(.2+ut*.04)*t):P.set(it.side*(.035+ut*.015)*t,Ut,(.15+ut*.02)*t);let Pt=B?[.07,-.13,.19]:[.028,-.1,.15];C.set(it.side*Pt[0],Pt[1]+.012*De(st*1.3,rt),Pt[2]),C.multiplyScalar(t);let he=at*(.25+.75*mt);C.lerp(N,at*(1-mt)*.85).lerp(P,he),Do(it.limb,C,it.pole);let Yt=ct(.25,lt(.3,.1,ht)+lt(.8,.95,ht),at);me(it.finger,-.6*Yt)});for(let it of l){let rt=Math.sin(st*9.5+it.side*1.3),B=De(st*.8,it.side+20);me(it.base,.05*B+at*.12*rt,it.side*.05*B),me(it.middle,at*.22*rt),me(it.end,.08*B-at*.2*rt)}}function X(W){let{clock:st,walked:at}=x,Ut=Ze(W/(.25*t));o.forEach((B,q)=>{let ht=.025*Ut*Math.sin(at*46-q*.8),mt=.012*De(st*.6,q*.3);me(B,-(ht+mt+p.snap*qR[q]))});let it=.22+.12*De(st*.5,7),rt=Ze(it+Math.max(p.snap,x.tuck)*.8);me(a.telson,.08*p.snap);for(let{outer:B,inner:q,side:ht}of a.blades)me(B,0,-ht*.52*rt),me(q,0,-ht*.24*rt)}function Q(W,st){let at=Ze(.18+W/(.3*t))*(1-.7*x.tuck)*(1-.6*x.calm);x.paddle+=st*ft*ct(1.4,3.6,at);for(let{stalk:Ut,fan:it,pair:rt}of c){let B=x.paddle-(4-rt)*1.15,q=Math.sin(B),ht=Math.max(0,-Math.cos(B));me(Ut,.42*at*q-.5*x.tuck),me(it,.75*at*ht)}}function H(W,st){R.copy(d.quaternion).invert(),T.copy(S).applyQuaternion(R).multiplyScalar(-.55/t),y.lerp(T,ne(4,st));let at=.2+.8*W.display+(W.client?.25:0),Ut=Ze(at)*(1-.7*x.calm);for(let it of m)C.copy(y).applyQuaternion(it.fromBody),it.update(x.clock,Ut,Rt(C.x,-.22,.22),Rt(C.y,-.22,.22));r.bases.forEach((it,rt)=>{let B=De(x.clock*.6,rt+30);me(it,.06*B*(1+Ut),.05*De(x.clock*.45,rt+40))}),s.eyes.forEach((it,rt)=>{me(it,.08*De(x.clock*1.1,rt+50),.1*De(x.clock*.7,rt+60))})}function K(W,st){x.clock+=st,p.update(W,st),Wh(d,W.position,W.forward,W.up),d.position.add(p.offset),d.updateWorldMatrix(!0,!1);let at=A.distanceTo(d.position)>n*.6;S.subVectors(d.position,A).divideScalar(Math.max(st,1e-4)),A.copy(d.position);let Ut=at?0:S.length();x.walked+=Ut*st,!x.started||at||p.landed?(_.plantAll(d.matrixWorld),S.set(0,0,0),x.started=!0):p.airborne===0&&_.update(d.matrixWorld,S,st),x.tuck=ct(x.tuck,p.airborne,ne(p.airborne?30:9,st)),x.busy=ct(x.busy,Math.max(W.picking,W.client?1:0),ne(5,st)),x.calm=ct(x.calm,W.resting?1:0,ne(1.5,st)),L(W,st),z(),j(W),X(Ut),Q(Ut,st),H(W,st)}return{object:d,update:K}}function V_(n,t,e,i,s){return .5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s)}function fc(n,t,e){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[Math.max(i-1,0)],r=n[i],o=n[i+1],a=n[Math.min(i+2,n.length-1)],c=Rt((t-r[0])/(o[0]-r[0]),0,1);return V_(s[e],r[e],o[e],a[e],c)}function ip(n,t,e){let i=Math.min(Math.floor(t),n.length-2),s=r=>n[Rt(r,0,n.length-1)][e];return V_(s(i-1),s(i),s(i+1),s(i+2),t-i)}function Bo(n,t){let e=r=>r>=t?1:Math.sqrt(Math.max(0,1-(1-r/t)**2)),i=r=>(fc(n,r,1)+fc(n,r,2))/2,s=r=>Math.max((fc(n,r,1)-fc(n,r,2))/2*e(r),.002);return{middle:i,halfDepth:s,top:r=>i(r)+s(r),bottom:r=>i(r)-s(r),halfWidth:r=>Math.max(fc(n,r,3)*e(r),.002)}}var H_=.012;function KR(n,t,e){switch(n.root){case"back":return[e,t.top(e)-H_];case"belly":return[e,t.bottom(e)+H_];case"tail":return[.985,t.middle(1)+e*t.halfDepth(1)*.92];default:return[n.root[0],n.root[1]+e]}}function Jh(n,t){let e=[],i=n.keys.length-1;for(let o=0;o<n.rays;o++){let a=o/(n.rays-1),c=a*i,l=ip(n.keys,c,2)*Math.PI/180;e.push({along:a,isRay:!0,base:KR(n,t,ip(n.keys,c,0)),direction:[Math.cos(l),Math.sin(l)],length:ip(n.keys,c,1)})}let s=[e[0]],r=n.scallop??.96;for(let o=1;o<e.length;o++){let a=e[o-1],c=e[o],l=a.direction[0]+c.direction[0],h=a.direction[1]+c.direction[1],u=Math.hypot(l,h);s.push({along:(a.along+c.along)/2,isRay:!1,base:[(a.base[0]+c.base[0])/2,(a.base[1]+c.base[1])/2],direction:[l/u,h/u],length:(a.length+c.length)/2*r},c)}return s}function Qh(n,t){return[n.base[0]+n.direction[0]*n.length*t,n.base[1]+n.direction[1]*n.length*t]}var $R=new ds(1,24,12,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),JR=`
  {
    vec3 onDome = normalize(vEye);
    vec3 gaze = normalize(vec3(uGaze, 1.0));
    float away = acos(clamp(dot(onDome, gaze), -1.0, 1.0));
    float around = atan(onDome.y - gaze.y, onDome.x - gaze.x);

    float streaks = 0.72 + 0.28 * valueNoise(vec3(around * 7.0, away * 5.0, 1.0));
    vec3 color = mix(uRim, uIris * streaks, smoothstep(uSize.y + 0.05, uSize.y - 0.03, away));
    color = mix(color, uRing, smoothstep(0.07, 0.0, abs(away - uSize.x - 0.05)) * 0.85);
    color = mix(color, vec3(0.012), smoothstep(uSize.x + 0.03, uSize.x - 0.03, away));
    // A fixed catchlight: the lamp mirrored in the wet cornea.
    color += vec3(0.9) * smoothstep(0.16, 0.04, distance(onDome.xy, vec2(0.0, 0.42)));
    diffuseColor.rgb = color;
  }
`;function G_(n){let t=Bo(n.profile,n.snout),{station:e,height:i,radius:s,iris:r,ring:o,rim:a}=n.eye,c=(i-t.middle(e))/t.halfDepth(e),l=t.halfWidth(e)*Math.sqrt(Math.max(0,1-c*c)),h=[1,-1].map(u=>{let f={uGaze:{value:new Mt(0,0)},uSize:{value:new Mt(.5,1.02)},uIris:{value:new tt(r)},uRing:{value:new tt(o)},uRim:{value:new tt(a)}},d=qs(Tn(new Kn({roughness:.2,clearcoat:1,clearcoatRoughness:.04}),{key:"eye",uniforms:f,vertexHead:"varying vec3 vEye;",vertex:"vEye = position;",fragmentHead:`
          varying vec3 vEye;
          uniform vec2 uGaze, uSize;
          uniform vec3 uIris, uRing, uRim;
        `,albedo:JR,emissive:"totalEmissiveRadiance += diffuseColor.rgb * 0.05 * uLight;"})),m=new Dt($R,d),_=new v(u,.1,.22).normalize();return m.quaternion.setFromUnitVectors(new v(0,0,1),_),m.position.set(u*l*.9,i,.5-e),m.scale.set(s,s,s*.55),{mesh:m,uniforms:f,side:u}});return{meshes:h.map(u=>u.mesh),glance(u,f){for(let d of h)d.uniforms.uGaze.value.set(-d.side*u*.45,f*.35)}}}var He=Object.freeze({sMin:-.06,sMax:1.46,yMin:-.62,yMax:.62,width:1024,height:836}),ko=Object.freeze([.03,-.43]),{sMin:pc,sMax:op,yMin:sp,yMax:rp,width:zo,height:dc}=He,An=n=>(n-pc)/(op-pc)*zo,Rn=n=>(rp-n)/(rp-sp)*dc,Ho=n=>n/(op-pc)*zo,Rr=n=>(n-pc)/(op-pc),Cr=n=>(n-sp)/(rp-sp);function tu(){let n=document.createElement("canvas");return n.width=zo,n.height=dc,n}function ui(n,t){n.beginPath(),t.forEach(([e,i],s)=>{s===0?n.moveTo(An(e),Rn(i)):n.lineTo(An(e),Rn(i))})}function fi(n,t,e=!1){n.beginPath();let i=t.length,s=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2];if(e){let r=s(t[i-1],t[0]);n.moveTo(An(r[0]),Rn(r[1]));for(let o=0;o<i;o++){let a=t[o],c=s(a,t[(o+1)%i]);n.quadraticCurveTo(An(a[0]),Rn(a[1]),An(c[0]),Rn(c[1]))}n.closePath();return}n.moveTo(An(t[0][0]),Rn(t[0][1]));for(let r=1;r<i-1;r++){let o=t[r],a=s(o,t[r+1]);n.quadraticCurveTo(An(o[0]),Rn(o[1]),An(a[0]),Rn(a[1]))}n.lineTo(An(t[i-1][0]),Rn(t[i-1][1]))}function di(n,t,e){fi(n,t,!0),n.fillStyle=e,n.fill()}function ue(n,t,e,i){fi(n,t),n.strokeStyle=e,n.lineWidth=Ho(i),n.lineCap="round",n.lineJoin="round",n.stroke()}function ap(n,t,e,i,s){n.beginPath(),n.arc(An(t),Rn(e),Ho(i),0,Math.PI*2),n.fillStyle=s,n.fill()}function Pi(n,t,e,i){let s=n.createLinearGradient(An(t[0]),Rn(t[1]),An(e[0]),Rn(e[1]));for(let[r,o]of i)s.addColorStop(r,o);return s}function gn(n,t,e){n.save(),t(),n.clip(),e(),n.restore()}function W_(n,t){let{data:e}=n.getContext("2d").getImageData(0,0,zo,dc),i=new Uint8Array(zo*dc);for(let r=0;r<i.length;r++)i[r]=e[r*4];let s=tu();return s.getContext("2d").putImageData(jh(i,zo,dc,t/255,{flipped:!0}),0,0),s}var Ir=Object.freeze({body:0,dorsalSpiny:1,dorsalSoft:2,anal:3,tail:4,pelvic:5,pectoral:6}),eu=56,pi=22,nu=5,X_=.5,Y_=.32,Go=n=>.5-n;function QR(){let n={position:[],uv:[],base:[],fin:[],index:[]};return n.add=(t,e,i,s,r,o,a)=>(n.position.push(t,e,i),n.uv.push(s,r),n.base.push(...o),n.fin.push(...a),n.position.length/3-1),n}function t2(n,t){let e=[0,0,Ir.body,0],i=[0,0,0],s=n.position.length/3;for(let h=0;h<=eu;h++){let u=(h/eu)**1.6*.9995+5e-4,f=t.middle(u),d=t.halfDepth(u),m=t.halfWidth(u);for(let _=0;_<pi;_++){let p=_/pi*ft,g=Math.cos(p),x=Math.sin(p),A=Math.sign(x)*Math.abs(x)**.85*m*(1+.1*g),S=f+d*g;n.add(A,S,Go(u),Rr(u),Cr(S),i,e)}}for(let h=0;h<eu;h++)for(let u=0;u<pi;u++){let f=s+h*pi+u,d=s+h*pi+(u+1)%pi;n.index.push(f,f+pi,d,d,f+pi,d+pi)}let r=t.middle(0),o=n.add(0,r,Go(0),Rr(0),Cr(r),i,e),a=t.middle(1),c=n.add(0,a,Go(1.002),Rr(1.002),Cr(a),i,e),l=s+eu*pi;for(let h=0;h<pi;h++){let u=(h+1)%pi;n.index.push(o,s+u,s+h),n.index.push(c,l+h,l+u)}}function Vo(n,t,e,i,s){let r=n.position.length/3;for(let a of t){let c=Qh(a,0),l=s.base(c);for(let h=0;h<=nu;h++){let u=h/nu,f=a.length*u,d=[a.direction[0]*f,a.direction[1]*f],[m,_,p]=s.vertex(l,d),[g,x]=s.texture(c,d);n.add(m,_,p,g,x,l,[f,a.along,e,i])}}let o=nu+1;for(let a=0;a<t.length-1;a++)for(let c=0;c<nu;c++){let l=r+a*o+c,h=l+o;n.index.push(l,h,l+1,l+1,h,h+1)}}var iu={base:([n,t])=>[0,t,Go(n)],vertex:(n,[t,e])=>[0,n[1]+e,n[2]-t],texture:([n,t],[e,i])=>[Rr(n+e),Cr(t+i)]},e2=(n,t)=>({base:([e,i])=>[t*n.halfWidth(e)*.42,i,Go(e)],vertex:(e,[i,s])=>[e[0]-t*s*Math.sin(X_),e[1]+s*Math.cos(X_),e[2]-i],texture:([e,i],[s,r])=>[Rr(e+s),Cr(i+r)]}),n2=(n,t,e)=>({base:([i,s])=>{let r=(s-n.middle(i))/n.halfDepth(i),o=n.halfWidth(i)*Math.sqrt(Math.max(0,1-r*r));return[t*o*.96,s,Go(i)]},vertex:(i,[s,r])=>[i[0]+t*s*Math.sin(Y_),i[1]+r,i[2]-s*Math.cos(Y_)],texture:([,i],[s,r])=>[Rr(ko[0]+s),Cr(ko[1]+(i-e[1])+r)]});function q_(n){let t=Bo(n.profile,n.snout),e=QR();t2(e,t);let{fins:i}=n,s=o=>Jh(o,t);i.dorsalSpiny&&Vo(e,s(i.dorsalSpiny),Ir.dorsalSpiny,1,iu),i.dorsalSoft&&Vo(e,s(i.dorsalSoft),Ir.dorsalSoft,1,iu),Vo(e,s(i.anal),Ir.anal,-1,iu),Vo(e,s(i.tail),Ir.tail,1,iu);for(let o of[1,-1])Vo(e,s(i.pelvic),Ir.pelvic,o,e2(t,o)),Vo(e,s(i.pectoral),Ir.pectoral,o,n2(t,o,i.pectoral.root));let r=new ce;return r.setAttribute("position",new kt(e.position,3)),r.setAttribute("uv",new kt(e.uv,2)),r.setAttribute("aBase",new kt(e.base,3)),r.setAttribute("aFin",new kt(e.fin,4)),r.setIndex(e.index),r.computeVertexNormals(),r}var i2=`
  uniform float uBeat;        // phase of the tail beat
  uniform float uStroke;      // strength of the beat, 0 gliding .. 1 pushing
  uniform float uCurl;        // steady bend of the body into a turn, -1 .. 1
  uniform float uBreath;      // phase of the breathing rhythm
  uniform float uTailSpread;  // how far the tail fin is fanned open
  uniform float uFinWave;     // phase of the ripple that runs along the fins
  uniform vec4 uErect;        // spiny dorsal, soft dorsal, anal, pelvic: 0 folded .. 1 raised
  uniform vec4 uRow;          // pectoral fins: left, right, then the same angles a moment ago
  uniform vec3 uSwim;         // wave number, tail swing in body lengths, share of it at the head
  uniform vec2 uHead;         // station of the gill opening, height of the mouth

  attribute vec3 aBase;
  attribute vec4 aFin;

  varying float vFin;

  // Sideways swing of the body at station s: 0 at the snout, 1 at the base of
  // the tail fin, and beyond 1 out along the tail fin.
  float swing(float s) {
    float envelope = uSwim.z + (1.0 - uSwim.z) * s * s;
    return uSwim.y * uStroke * envelope * sin(uSwim.x * s - uBeat) + uCurl * s * s * 0.2;
  }

  vec2 turned(vec2 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }
`,s2=`
  {
    float s = 0.5 - position.z;
    float slope = (swing(s + 0.01) - swing(s - 0.01)) / 0.02;
    objectNormal.z += slope * objectNormal.x;
  }
`,r2=`
  float kind = aFin.z;
  float reach = aFin.x;
  vFin = kind > 0.5 ? smoothstep(0.0, 0.06, reach) : 0.0;

  if (kind < 0.5) {
    // Body: the gill covers pump and the jaw works with each breath.
    float s = 0.5 - position.z;
    float gills = smoothstep(uHead.x - 0.09, uHead.x - 0.01, s) * smoothstep(uHead.x + 0.03, uHead.x, s);
    transformed.x *= 1.0 + 0.09 * gills * (0.5 + 0.5 * sin(uBreath));
    float jaw = smoothstep(0.085, 0.0, s) * step(position.y, uHead.y);
    transformed.y -= 0.013 * jaw * (0.5 + 0.5 * sin(uBreath + 1.3));
  } else if (kind < 3.5) {
    // Dorsal and anal fins fold back against the body, and ripple when raised.
    float raised = kind < 1.5 ? uErect.x : (kind < 2.5 ? uErect.y : uErect.z);
    transformed.yz = aBase.yz + turned(transformed.yz - aBase.yz, -aFin.w * (1.0 - raised) * 0.95);
    transformed.x += reach * 0.16 * raised * sin(uFinWave - aFin.y * 9.0);
  } else if (kind < 4.5) {
    // Tail fin: fanned for a push, closed in the glide.
    float open = mix(1.0, uTailSpread, smoothstep(0.0, 0.1, reach));
    transformed.y = aBase.y + (transformed.y - aBase.y) * open;
  } else if (kind < 5.5) {
    // Pelvic fins tuck up against the belly.
    transformed.yz = aBase.yz + turned(transformed.yz - aBase.yz, (1.0 - uErect.w) * 0.75);
    transformed.x += sign(aBase.x) * reach * 0.25 * uErect.w;
  } else {
    // Pectoral fins row about a vertical hinge; their soft tips trail behind.
    float now = aFin.w > 0.0 ? uRow.x : uRow.y;
    float before = aFin.w > 0.0 ? uRow.z : uRow.w;
    float angle = mix(now, before, smoothstep(0.0, 0.18, reach));
    vec2 swept = turned(vec2(transformed.x - aBase.x, transformed.z - aBase.z), aFin.w * angle);
    transformed.x = aBase.x + swept.x;
    transformed.z = aBase.z + swept.y;
    transformed.y += reach * 0.1 * sin(uFinWave * 1.6 - aFin.y * 5.0);
  }

  transformed.x += swing(0.5 - transformed.z);
`,o2=`
  totalEmissiveRadiance += diffuseColor.rgb * (0.08 + 0.1 * vFin) * uLight;
`;function Z_(n,t){let{swim:e,head:i}=t,s={uBeat:{value:0},uStroke:{value:.2},uCurl:{value:0},uBreath:{value:0},uTailSpread:{value:1},uFinWave:{value:0},uErect:{value:new oe(1,1,1,1)},uRow:{value:new oe(.3,.3,.3,.3)},uSwim:{value:new v(e.waveNumber,e.tailSwing,e.headShare)},uHead:{value:new Mt(i.gillStation,i.mouth[0][1])}},r=new Kn({map:n.map,normalMap:n.normalMap,normalScale:new Mt(.8,.8),roughness:.5,clearcoat:.3,clearcoatRoughness:.35,side:Fe});return qs(Tn(r,{key:"fish",uniforms:s,vertexHead:i2,vertexNormal:s2,vertex:r2,keepInsideTank:!0,keepOutOfRock:!0,fragmentHead:"varying float vFin;",emissive:o2})),{material:r,uniforms:s}}var su=64;function a2(n){let t=Bo(n.profile,n.snout),e=[];for(let s=0;s<=su;s++){let r=s/su;e.push([r,t.top(r)])}for(let s=su;s>=0;s--){let r=s/su;e.push([r,t.bottom(r)])}let i={};for(let[s,r]of Object.entries(n.fins)){let o=Jh(r,t),a=s==="pectoral"?[ko[0]-r.root[0],ko[1]-r.root[1]]:[0,0],c=(u,f)=>{let[d,m]=Qh(u,f);return[d+a[0],m+a[1]]},l=o.map(u=>c(u,-.08)),h=o.map(u=>c(u,1));i[s]={edge:h,outline:[...l,...h.slice().reverse()],rays:o.filter(u=>u.isRay).map(u=>[c(u,0),c(u,1)]),band:u=>o.map(f=>c(f,u))}}return{body:t,outline:e,fins:i}}function c2(n,t,{shade:e,shine:i}){for(let s of Object.values(t.fins))gn(n,()=>ui(n,s.outline),()=>{for(let[r,o]of s.rays)ue(n,[r,o],e,.0045),ue(n,[[r[0]+.004,r[1]],[o[0]+.004,o[1]]],i,.002)})}function j_(n,t,e){let{size:i,from:s}=t.scales,{body:r}=n,o=0;for(let a=-.4;a<.4;a+=i*.86,o++)for(let c=s+o%2*i*.5;c<1;c+=i)a<r.top(c)-i*.3&&a>r.bottom(c)+i*.3&&e(c,a)}function l2(n,t,e){let i=Ho(e.scales.size*.62);n.lineWidth=Math.max(1,i*.16),n.strokeStyle=e.scales.edge,j_(t,e,(s,r)=>{n.beginPath(),n.arc(An(s)-i*.5,Rn(r),i,-1.15,1.15),n.stroke()})}function h2(n,t){let{body:e}=t;gn(n,()=>fi(n,t.outline,!0),()=>{let i=e.top(.4),s=e.bottom(.4);n.fillStyle=Pi(n,[0,i],[0,s],[[0,"rgba(20, 10, 0, 0.30)"],[.3,"rgba(20, 10, 0, 0.0)"],[.72,"rgba(255, 255, 255, 0.0)"],[1,"rgba(255, 255, 255, 0.20)"]]),n.fillRect(0,0,He.width,He.height)})}function u2(n,t,{line:e,soft:i}){let{gillCover:s,cheek:r,mouth:o,nostril:a}=t.head;ue(n,s,i,.012),ue(n,s,e,.004),r&&ue(n,r,i,.006),ue(n,o.map(([c,l])=>[c,l+.008]),"rgba(255, 255, 255, 0.22)",.008),ue(n,o,e,.009),n.beginPath(),n.arc(An(a[0]),Rn(a[1]),Ho(.004),0,Math.PI*2),n.fillStyle=e,n.fill()}function f2(n,t){let e=tu(),i=e.getContext("2d");return n.paint(i,t),c2(i,t,n.rayInk),gn(i,()=>fi(i,t.outline,!0),()=>l2(i,t,n)),h2(i,t),u2(i,n,n.headInk),e}function d2(n,t){let e=tu(),i=e.getContext("2d",{willReadFrequently:!0});i.fillStyle="rgb(128, 128, 128)",i.fillRect(0,0,He.width,He.height);let s=Ho(n.scales.size*.6);gn(i,()=>fi(i,t.outline,!0),()=>{j_(t,n,(a,c)=>{let l=An(a),h=i.createLinearGradient(l-s,0,l+s*.6,0);h.addColorStop(0,"rgba(96, 96, 96, 0.9)"),h.addColorStop(1,"rgba(176, 176, 176, 0.9)"),i.fillStyle=h,i.beginPath(),i.arc(l-s*.4,Rn(c),s,-1.3,1.3),i.fill()})});for(let a of Object.values(t.fins))di(i,a.outline,"rgb(116, 116, 116)"),gn(i,()=>ui(i,a.outline),()=>{for(let c of a.rays)ue(i,c,"rgb(200, 200, 200)",.006)});let{gillCover:r,mouth:o}=n.head;return ue(i,r.map(([a,c])=>[a+.008,c]),"rgb(70, 70, 70)",.012),ue(i,r.map(([a,c])=>[a-.006,c]),"rgb(180, 180, 180)",.012),ue(i,o,"rgb(40, 40, 40)",.008),i.filter="blur(1.2px)",i.drawImage(e,0,0),i.filter="none",e}function K_(n){let t=a2(n),e=new jn(f2(n,t));e.colorSpace=ze,e.anisotropy=4;let i=new jn(W_(d2(n,t),2.2));return i.anisotropy=4,{map:e,normalMap:i}}var p2="#15100d",m2="#fbfaf3",g2=[{front:[[.178,.26],[.168,.12],[.174,-.04],[.192,-.2]],back:[[.262,.27],[.288,.1],[.28,-.06],[.252,-.23]]},{front:[[.5,.36],[.49,.2],[.412,.03],[.468,-.12],[.5,-.25]],back:[[.592,.36],[.606,.1],[.602,-.1],[.588,-.25]]},{front:[[.888,.14],[.874,0],[.888,-.13]],back:[[.946,.14],[.96,0],[.946,-.13]]}];function _2(n){for(let{front:t,back:e}of g2){let i=[...t,...e.slice().reverse()];fi(n,i,!0),n.strokeStyle=p2,n.lineWidth=9,n.stroke(),di(n,i,m2)}}function x2(n,t){for(let[e,i]of Object.entries(t.fins))di(n,i.outline,e==="pectoral"?"#f68b30":"#ef7519")}function y2(n,t){for(let[e,i]of Object.entries(t.fins))gn(n,()=>ui(n,i.outline),()=>{ue(n,i.edge,"rgba(21, 16, 13, 0.92)",e==="pectoral"?.018:.03),e==="tail"&&ue(n,i.edge,"rgba(255, 244, 225, 0.6)",.006)})}function v2(n,t){let{body:e}=t;n.fillStyle=Pi(n,[0,e.top(.4)],[0,e.bottom(.4)],[[0,"#cf4f0a"],[.4,"#f37318"],[1,"#fb9b3f"]]),n.fillRect(0,0,He.width,He.height),x2(n,t),_2(n),y2(n,t)}var $_={sciName:"Amphiprion ocellaris",totalLength:1.25,snout:.06,profile:[[0,.055,-.075,.05],[.05,.112,-.108,.07],[.11,.165,-.148,.088],[.19,.212,-.185,.1],[.29,.245,-.212,.108],[.4,.256,-.226,.108],[.52,.244,-.224,.098],[.64,.208,-.198,.08],[.76,.158,-.152,.058],[.86,.114,-.108,.04],[.94,.092,-.086,.026],[1,.088,-.082,.018]],fins:{dorsalSpiny:{root:"back",rays:11,scallop:.88,keys:[[.27,.05,82],[.31,.1,78],[.38,.112,70],[.47,.098,63],[.555,.07,56]]},dorsalSoft:{root:"back",rays:15,keys:[[.57,.085,60],[.63,.15,54],[.71,.172,43],[.79,.15,31],[.855,.09,18]]},anal:{root:"belly",rays:13,keys:[[.6,.06,-74],[.65,.135,-63],[.72,.162,-49],[.8,.14,-33],[.86,.085,-18]]},tail:{root:"tail",rays:17,keys:[[1,.19,26],[.5,.24,13],[0,.26,0],[-.5,.24,-13],[-1,.19,-26]]},pelvic:{root:"belly",rays:6,keys:[[.33,.11,-70],[.345,.2,-54],[.365,.2,-42],[.39,.12,-28]]},pectoral:{root:[.292,-.03],rays:17,keys:[[.03,.11,36],[.017,.17,19],[0,.195,2],[-.017,.18,-15],[-.03,.12,-33]]}},eye:{station:.125,height:.06,radius:.041,iris:12083484,ring:2759184,rim:3809296},head:{gillStation:.25,gillCover:[[.2,.15],[.245,.09],[.262,0],[.245,-.09],[.2,-.15]],cheek:[[.15,.03],[.17,-.04],[.155,-.11]],mouth:[[0,-.022],[.026,-.026],[.046,-.034]],nostril:[.05,.04]},scales:{size:.021,from:.27,edge:"rgba(110, 40, 0, 0.16)"},rayInk:{shade:"rgba(120, 45, 0, 0.3)",shine:"rgba(255, 215, 160, 0.25)"},headInk:{line:"rgba(90, 30, 0, 0.55)",soft:"rgba(120, 45, 0, 0.18)"},swim:{waveNumber:4.8,tailSwing:.15,headShare:.1,restBeat:2.2,beatPerSpeed:1.7,rowRate:2.4,waddle:.09},paint:v2};function M2(n,t){di(n,t.outline,"#f8f1c8"),gn(n,()=>ui(n,t.outline),()=>{n.fillStyle=Pi(n,[0,.12],[0,.6],[[0,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.9)"]]),n.fillRect(0,0,He.width,He.height),ue(n,t.rays[0],"#e2553a",.008)})}function J_(n,t){gn(n,()=>ui(n,t.outline),()=>{ue(n,t.band(.12),"rgba(250, 214, 120, 0.55)",.03),ue(n,t.band(.58),"rgba(140, 18, 30, 0.85)",.028),ue(n,t.edge,"#3a0c18",.03),ue(n,t.band(.86),"rgba(170, 90, 220, 0.7)",.006)})}function S2(n,t){gn(n,()=>ui(n,t.outline),()=>{let e=t.rays[0],i=t.rays[t.rays.length-1];ue(n,e,"#16060a",.05),ue(n,i,"#16060a",.05),ue(n,t.rays[4],"rgba(20, 6, 10, 0.7)",.014),ue(n,t.rays[t.rays.length-5],"rgba(20, 6, 10, 0.7)",.014),ue(n,t.edge,"rgba(240, 120, 60, 0.5)",.01)})}function b2(n,t){let{fins:e,body:i}=t;n.fillStyle=Pi(n,[0,0],[1.3,0],[[0,"#f4d75e"],[.07,"#f9eaa2"],[.16,"#f8f4ea"],[.3,"#f5efe6"],[.38,"#f8cf96"],[.46,"#f59448"],[.56,"#e44d2b"],[.66,"#b82022"],[.76,"#6e121a"],[.86,"#3d0a10"],[1,"#2a070c"]]),n.fillRect(0,0,He.width,He.height),gn(n,()=>fi(n,t.outline,!0),()=>{n.fillStyle=Pi(n,[0,i.top(.3)],[0,i.bottom(.3)],[[0,"rgba(190, 150, 220, 0.3)"],[.5,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.2)"]]),n.fillRect(0,0,He.width*.4,He.height);let s=[0,.05,.1,.16,.22].map(r=>[r,i.top(r)-.006]);ue(n,s,"rgba(176, 80, 200, 0.75)",.022)}),M2(n,e.dorsalSpiny),J_(n,e.dorsalSoft),J_(n,e.anal),S2(n,e.tail),di(n,e.pelvic.outline,"#efe6c8"),di(n,e.pectoral.outline,"#e9e2cc")}var Q_={sciName:"Nemateleotris magnifica",totalLength:1.22,snout:.04,profile:[[0,.04,-.045,.036],[.04,.066,-.066,.05],[.09,.084,-.084,.058],[.16,.097,-.098,.062],[.27,.104,-.106,.061],[.42,.105,-.107,.057],[.6,.096,-.098,.049],[.78,.079,-.079,.037],[.91,.061,-.06,.024],[1,.055,-.053,.015]],fins:{dorsalSpiny:{root:"back",rays:6,scallop:1,keys:[[.235,.52,76],[.25,.47,74],[.272,.3,69],[.3,.15,61],[.335,.1,53],[.37,.07,45]]},dorsalSoft:{root:"back",rays:24,scallop:.97,keys:[[.41,.07,63],[.5,.1,56],[.68,.115,50],[.85,.125,42],[.935,.1,25]]},anal:{root:"belly",rays:22,scallop:.97,keys:[[.47,.06,-63],[.56,.095,-56],[.72,.11,-50],[.86,.12,-42],[.935,.095,-25]]},tail:{root:"tail",rays:17,keys:[[1,.2,17],[.5,.232,8],[0,.215,0],[-.5,.232,-8],[-1,.2,-17]]},pelvic:{root:"belly",rays:6,keys:[[.2,.08,-68],[.215,.17,-57],[.235,.15,-47],[.255,.08,-36]]},pectoral:{root:[.215,-.012],rays:15,keys:[[.022,.07,34],[.012,.105,18],[0,.12,2],[-.012,.108,-14],[-.022,.07,-31]]}},eye:{station:.085,height:.03,radius:.035,iris:15327150,ring:3158074,rim:13613146},head:{gillStation:.2,gillCover:[[.165,.07],[.195,.04],[.206,0],[.195,-.045],[.165,-.075]],cheek:null,mouth:[[0,-.01],[.02,-.016],[.034,-.026]],nostril:[.03,.03]},scales:{size:.012,from:.22,edge:"rgba(80, 30, 20, 0.08)"},rayInk:{shade:"rgba(90, 20, 20, 0.22)",shine:"rgba(255, 235, 200, 0.2)"},headInk:{line:"rgba(120, 90, 40, 0.5)",soft:"rgba(140, 110, 60, 0.16)"},swim:{waveNumber:6.2,tailSwing:.095,headShare:.05,restBeat:2,beatPerSpeed:2,rowRate:2.8,waddle:0},paint:b2};var E2="#8f2bb6",tx="#ffd21c",mc=[.4,.62],w2=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function T2(n){let e=0;for(let i=-.4;i<.45;i+=.014*.86,e++){let s=0;for(let r=mc[0]+e%2*.014*.5;r<mc[1];r+=.014,s++){let o=(r-mc[0])/(mc[1]-mc[0]),a=w2(s,e)<o;r>.5===a||ap(n,r,i,.014*.46,a?tx:"#9632b8")}}}function A2(n){ue(n,[[0,0],[.06,.028],[.12,.048],[.215,.082]],"#1b0f24",.016),ue(n,[[.02,-.02],[.08,-.004],[.16,.012],[.22,.03]],"#f0b62a",.007)}function R2(n,t){let{fins:e}=t;gn(n,()=>ui(n,e.dorsalSpiny.outline),()=>ap(n,.325,.215,.03,"#120a18")),di(n,e.pelvic.outline,"#7a249e"),ue(n,e.pelvic.rays[1],"#c44ccc",.01),di(n,e.pectoral.outline,"#9a48bc");for(let i of["dorsalSpiny","dorsalSoft","anal"])gn(n,()=>ui(n,e[i].outline),()=>ue(n,e[i].edge,"rgba(120, 170, 255, 0.55)",.012))}function C2(n,t){n.fillStyle=Pi(n,[0,0],[1.25,0],[[0,"#7a22a8"],[.3,E2],[.4,"#a236b4"],[.42,tx],[.8,"#ffc41a"],[1,"#ffb420"]]),n.fillRect(0,0,He.width,He.height),T2(n),gn(n,()=>fi(n,t.outline,!0),()=>{n.fillStyle=Pi(n,[0,.02],[0,-.16],[[0,"rgba(214, 70, 170, 0)"],[1,"rgba(214, 70, 170, 0.28)"]]),n.fillRect(0,0,He.width*.42,He.height)}),R2(n,t),A2(n)}var ex={sciName:"Gramma loreto",totalLength:1.26,snout:.05,profile:[[0,.04,-.05,.036],[.05,.072,-.078,.05],[.11,.1,-.106,.062],[.19,.127,-.132,.072],[.3,.147,-.151,.077],[.43,.152,-.156,.076],[.57,.139,-.145,.067],[.71,.114,-.118,.053],[.84,.088,-.09,.037],[.93,.074,-.074,.026],[1,.07,-.07,.017]],fins:{dorsalSpiny:{root:"back",rays:12,scallop:.9,keys:[[.26,.05,80],[.3,.085,74],[.4,.095,67],[.5,.095,61],[.6,.09,56]]},dorsalSoft:{root:"back",rays:11,keys:[[.61,.1,56],[.68,.14,49],[.76,.168,39],[.83,.15,27],[.885,.09,14]]},anal:{root:"belly",rays:12,keys:[[.58,.05,-74],[.63,.11,-61],[.72,.15,-47],[.81,.152,-31],[.885,.09,-14]]},tail:{root:"tail",rays:17,keys:[[1,.27,27],[.6,.235,14],[0,.185,0],[-.6,.235,-14],[-1,.27,-27]]},pelvic:{root:"belly",rays:6,scallop:.9,keys:[[.3,.1,-60],[.31,.29,-31],[.33,.2,-25],[.352,.1,-18]]},pectoral:{root:[.27,-.03],rays:15,keys:[[.026,.09,34],[.014,.14,18],[0,.16,2],[-.014,.145,-14],[-.026,.09,-31]]}},eye:{station:.105,height:.042,radius:.034,iris:14263868,ring:1773348,rim:4856432},head:{gillStation:.235,gillCover:[[.19,.1],[.228,.06],[.243,0],[.228,-.065],[.19,-.105]],cheek:[[.14,.01],[.158,-.04],[.146,-.085]],mouth:[[0,-.014],[.028,-.02],[.048,-.03]],nostril:[.04,.04]},scales:{size:.02,from:.25,edge:"rgba(40, 0, 60, 0.14)"},rayInk:{shade:"rgba(60, 20, 70, 0.26)",shine:"rgba(255, 240, 200, 0.22)"},headInk:{line:"rgba(40, 8, 60, 0.6)",soft:"rgba(50, 10, 70, 0.2)"},swim:{waveNumber:5.6,tailSwing:.11,headShare:.06,restBeat:1.8,beatPerSpeed:1.9,rowRate:2,waddle:0},paint:C2};var ix=Object.freeze({clown:$_,gramma:ex,firefish:Q_}),cp=new Map;function I2(n){if(!cp.has(n)){let t=ix[n];cp.set(n,{geometry:q_(t),skin:K_(t)})}return cp.get(n)}var nx=new v(0,1,0),P2=new v,L2=new v(0,0,1),_s={matrix:new wt,target:new Ht,twist:new Ht},N2=n=>Math.atan2(Math.sin(n),Math.cos(n));function sx(n,{length:t}){let e=ix[n],{swim:i}=e,{geometry:s,skin:r}=I2(n),{material:o,uniforms:a}=Z_(r,e),c=G_(e),l=new Dt(s,o);l.castShadow=!0,l.frustumCulled=!1;let h=new ae;h.add(l,...c.meshes),h.scale.setScalar(t/e.totalLength);let u={beat:Math.random()*ft,row:Math.random()*ft,breath:Math.random()*ft,finWave:Math.random()*ft,stroke:.2,turn:0,heading:null,speed:0,braking:0,inverted:0,glanceTimer:0,glance:new Mt,glanceTarget:new Mt,placed:!1};function f(d,m){let _=d.velocity.length()/t,p=1-lt(.25,1.1,_),g=Math.max(d.effort,d.alarm,d.display*.8),x=Math.atan2(d.forward.x,d.forward.z),A=u.heading===null||m<=0?0:N2(x-u.heading)/m;u.heading=x,u.turn+=(Rt(A,-4,4)-u.turn)*ne(6,m);let S=Math.min(Math.abs(u.turn)/2,1),b=m>0?Rt((u.speed-_)/m/3,0,1):0;u.braking+=(b-u.braking)*ne(b>u.braking?12:3,m),u.speed=_;let w=.1+.9*g;u.stroke+=(w-u.stroke)*ne(w>u.stroke?14:3.5,m);let R=i.restBeat+i.beatPerSpeed*Math.min(_,3)+d.display*5;u.beat+=ft*R*m,a.uBeat.value=u.beat,a.uStroke.value=u.stroke,a.uCurl.value=Rt(u.turn*.4,-1,1),a.uTailSpread.value=.72+.36*u.stroke,u.row+=ft*i.rowRate*(.6+.8*p)*m;let y=.1+.32*p+.5*u.braking,T=.16+.44*p,C=y+T*(.5+.5*Math.sin(u.row))+Math.max(0,-u.turn)*.15,P=y+T*(.5+.5*Math.sin(u.row+Math.PI*.9))+Math.max(0,u.turn)*.15,N=a.uRow.value,F=ne(9,m);N.z+=(N.x-N.z)*F,N.w+=(N.y-N.w)*F,N.x=C,N.y=P;let L=Math.max(p*.8,S,d.alarm,d.display,u.braking),z=a.uErect.value,j=ne(5,m),X=.4+.6*L;if(n==="firefish"){let H=Math.sin(u.finWave*.42)>.1?1:.15,K=Math.max(0,Math.sin(u.finWave*1.15))*H;X=d.alarm>.3?.1:.5+.5*(d.display>0?K:.3)}z.x+=(X-z.x)*ne(n==="firefish"?16:5,m),z.y+=(.7+.3*L-z.y)*j,z.z+=(.65+.35*L-z.z)*j,z.w+=(.3+.7*Math.max(u.braking,p*.7,d.alarm)-z.w)*j,u.finWave+=(3+4*p)*m,a.uFinWave.value=u.finWave,u.breath+=ft*(1.4+1.3*g+(d.posing?.6:0))*m,a.uBreath.value=u.breath,u.glanceTimer-=m,u.glanceTimer<=0&&(u.glanceTimer=.5+Math.random()*1.6,u.glanceTarget.set(Math.random()*1.4-.4,Math.random()*1.2-.6)),u.glance.lerp(u.glanceTarget,ne(18,m)),c.glance(Rt(u.glance.x+S*.5,-1,1),u.glance.y),_s.matrix.lookAt(d.forward,P2,nx),_s.target.setFromRotationMatrix(_s.matrix);let Q=Rt(-u.turn*.12,-.4,.4);if(n==="gramma"){let{x:H,y:K,z:W}=d.position,st=ee(H,K+.4,W)<.1&&_<.9;u.inverted+=((st?1:0)-u.inverted)*ne(1.6,m),Q+=u.inverted*2.7}if(_s.target.multiply(_s.twist.setFromAxisAngle(L2,Q)),i.waddle){let H=Math.sin(u.beat)*i.waddle*(.4+.6*u.stroke);_s.target.multiply(_s.twist.setFromAxisAngle(nx,H))}u.placed?h.quaternion.slerp(_s.target,ne(14,m)):h.quaternion.copy(_s.target),u.placed=!0,h.position.copy(d.position)}return{object:h,update:f,sciName:e.sciName}}var rx=Object.freeze({clown:"Amphiprion ocellaris",gramma:"Gramma loreto",firefish:"Nemateleotris magnifica",shrimp:"Lysmata amboinensis",hermit:"Clibanarius tricolor"}),D2=.26;function O2(n){let t={length:n.length};return n.species==="shrimp"?k_(t):n.species==="hermit"?C_(t):sx(n.species,t)}function ox(n){let t=new Map,e=[];function i(s){s.forEach((r,o)=>{let a=e[o];if(a?.shell===r.shell)return;a&&n.remove(a.object);let c=S_(r.shell,{length:D2});c.position.copy(r.position),c.rotation.y=o*2.1,n.add(c),e[o]={shell:r.shell,object:c}})}return{add(s){let r=O2(s);t.set(s.id,r),n.add(r.object),r.update(s.view,0)},syncSpareShells:i,update(s,r){for(let o of s.animals)t.get(o.id).update(o.view,r);i(s.spareShells)}}}function ax(n){let t=new hr,e=(h,u,f)=>new tn({color:new tt(h,u,f)}),i=new Dt(new Sn(30,16,30),new tn({color:5918020,side:ke}));i.position.y=4;let s=new Dt(new cn(30,30),e(.05,.04,.03));s.rotation.x=-Math.PI/2,s.position.y=-3.9;let r=new Dt(new cn(9,7),e(7,7.4,8));r.position.set(-14.9,5.5,5),r.rotation.y=Math.PI/2;let o=new Dt(new cn(4,4),e(6,4.6,3));o.position.set(9,11.9,6),o.rotation.x=Math.PI/2;let a=new Dt(new cn(14,10),e(1.1,1.05,1));a.position.set(0,11.95,3),a.rotation.x=Math.PI/2,t.add(i,s,r,o,a);let c=new Ao(n),l=c.fromScene(t,.03).texture;return c.dispose(),l}var cx=80,ru=[13124908,14259514,7313978,10115628,14725722].map(n=>new tt(n)),U2=9,F2=new Ht().setFromEuler(new Qe(-Math.PI/2,0,0)),B2=je({instanced:!0,glsl:"glow = 1.0;"}),lx=new wt,hx=new Qe,ux=new Ht,ou=new v,fx=new v;function dx(n){let t=new fr(.03,6),e=t.attributes.position;for(let s=1;s<e.count;s++)e.setZ(s,(s%2?1:-1)*.006);t.computeVertexNormals(),Io(t,16777215);let i=new dn(t,Ke(B2,{fluorescence:.12}),cx);return i.frustumCulled=!1,i.count=0,i.setColorAt(0,ru[0]),n.add(i),{update(s,r){let o=0;for(let a of s){if(o>=cx||a.delay>sc)continue;if(ou.copy(a.position),a.delay>0){let l=Ze(a.delay/sc),h=r(a);ou.set(a.position.x,pt.waterLevel,a.position.z).lerp(h,l),ou.y+=Math.sin(l*Math.PI)*.12}let c=a.tumble-a.delay*U2;hx.set(c,c*.7,Math.sin(c*.6)),ux.setFromEuler(hx).slerp(F2,a.lying),fx.setScalar(.75+.5*(a.look*7.3%1)),lx.compose(ou,ux,fx),i.setMatrixAt(o,lx),i.setColorAt(o,ru[Math.floor(a.look*ru.length)%ru.length]),o++}i.count=o,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}}var Cn=Object.freeze(new v(0,1,0)),Wo=Math.PI*(3-Math.sqrt(5)),On=class{positions=[];colors=[];glows=[];uvs=[];indices=[];get vertexCount(){return this.positions.length/3}add(t,e,i=0,s=0,r=0){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.glows.push(i),this.uvs.push(s,r),this.vertexCount-1}toGeometry(){let t=new ce;return t.setAttribute("position",new kt(this.positions,3)),t.setAttribute("color",new kt(this.colors,3)),t.setAttribute("glow",new kt(this.glows,1)),t.setAttribute("uv",new kt(this.uvs,2)),t.setIndex(this.indices),t.computeVertexNormals(),t}};function Ve(n,t,e,i,{wrap:s=!1,flip:r=!1}={}){let o=s?i:i-1;for(let a=0;a<e-1;a++)for(let c=0;c<o;c++){let l=t+a*i+c,h=t+a*i+(c+1)%i,u=l+i,f=h+i;r?n.push(l,h,u,h,f,u):n.push(l,u,h,h,u,f)}}function Gn(n,t,e,i){for(let s=0;s<e;s++){let r=t+s,o=t+(s+1)%e;n.push(r,i,o)}}function au(n,t,e,i){t?e.copy(t):e.set(n.y,-n.x,.013),e.addScaledVector(n,-e.dot(n)).normalize(),i.crossVectors(e,n)}function Xo(n,t,e,i){return i.copy(n.centre).addScaledVector(n.side,Math.cos(t)*e).addScaledVector(n.other,Math.sin(t)*e)}var gx=.12,z2=.08,lp=.004,k2=[["x",pt.halfWidth],["z",pt.halfDepth]],px=new v,mx=new v;function _x({x:n,z:t,fromY:e=4,scale:i=1},{sink:s=.04,upright:r=.5}={}){let o=qe(n,t,e),a=ps(n,o,t,new v);ee(n,o,t)>z2&&a.copy(Cn),a.lerp(Cn,r).normalize();let c=new v(n,o-s,t),l=new Ht().setFromUnitVectors(Cn,a),h=new wt().compose(c,l,new v(i,i,i));return{position:c,quaternion:l,scale:i,up:a,matrix:h,inverse:h.clone().invert()}}function xx(n,t){return n.position.copy(t.position),n.quaternion.copy(t.quaternion),n.scale.setScalar(t.scale),n}function cu(n,t){let e=n.y-wn(n.x,n.z);if(ee(n.x,n.y,n.z)<e){for(let i=0;i<8;i++)ps(n.x,n.y,n.z,t),n.addScaledVector(t,-.9*ee(n.x,n.y,n.z));if(ps(n.x,n.y,n.z,t),n.y>=wn(n.x,n.z))return!0}return n.y=wn(n.x,n.z),t.copy(Cn),!1}function yx(n,t,e,i){let s=0,r=ee(n.x,n.y,n.z);for(;r>lp&&s<e;){let o=Math.max(r*.7,lp);n.addScaledVector(t,o),s+=o,r=ee(n.x,n.y,n.z)}return ps(n.x,n.y,n.z,i),r<=lp&&n.y>=wn(n.x,n.z)}function hp(n,t,e=0){let i=1/0;for(let[s,r]of k2){let o=r-gx-e,a=t[s];a>1e-6&&(i=Math.min(i,(o-n[s])/a)),a<-1e-6&&(i=Math.min(i,(-o-n[s])/a))}return Math.max(i,0)}function vx(n,t,e,i=0){return px.copy(t).applyMatrix4(n.matrix),mx.copy(e).transformDirection(n.matrix),hp(px,mx,i)/n.scale}function up(n,t,e=0){let i=gx+e;return Math.abs(n)<=pt.halfWidth-i&&Math.abs(t)<=pt.halfDepth-i}var H2=1.35*Xs.flow,lu=`
  // What the water does to a soft thing at 'anchor' (tank space): the shared
  // current, plus a small motion of its own that 'phase' sets apart from its
  // neighbours'. Scaled so that it swings between about -1 and 1 at the
  // tank's normal flow: multiply by how far the tip should travel.
  vec3 drift(vec3 anchor, float phase) {
    vec3 own = vec3(sin(uTime * 0.83 + phase), 0.0, cos(uTime * 0.61 + phase * 1.7));
    return (current(anchor, uTime) + own * uFlow * 0.16) / ${H2.toFixed(4)};
  }

  // Turns a nudge given in tank space into the space 'transformed' lives in.
  vec3 tankToLocal(vec3 nudge) {
    return inverse(mat3(modelMatrix) * mat3(instanceMatrix)) * nudge;
  }
`;var uu={sciName:"Caulerpa prolifera",baseColor:1532970,tipColor:8376134,sway:.1,curl:.07,twist:1.1,wave:.5,midrib:!0,castShadow:!0},Mx={sciName:"Chlorodesmis fastigiata",baseColor:1799206,tipColor:9429072,sway:.04,curl:.05,twist:2,wave:0},mp={sciName:"Gracilaria hayi",baseColor:6033190,tipColor:13779808,sway:.03,curl:0,twist:.6,wave:.3},V2=[{x:-1.8,z:-1.45,radius:.4,blades:50,length:.95,halfWidth:.06},{x:1.85,z:-1.4,radius:.4,blades:50,length:1.2,halfWidth:.06},{x:-.6,z:-1.6,radius:.3,blades:26,length:.95,halfWidth:.055},{x:.8,z:-1.65,radius:.28,blades:20,length:.7,halfWidth:.055},{x:-2,z:-1,radius:.22,blades:18,length:.75,halfWidth:.055},{x:1.95,z:-.8,radius:.26,blades:26,length:.75,halfWidth:.055},{x:-.72,z:.92,radius:.13,blades:12,length:.42,halfWidth:.045}],G2=.95,hu=.125,W2=10,bx={x:-.18,z:.88,fromY:1.2,radius:.11,hairs:800},X2=3,Y2=[{x:-1.95,z:.28,fromY:1.2,stems:5,jointLength:.16},{x:.5,z:-.95,fromY:1.2,stems:4,jointLength:.15},{x:1.9,z:-.62,fromY:1.4,stems:4,jointLength:.15}],Sx=4,fp=.78,q2=3,Z2=.3,j2=`
  attribute vec4 root;    // xyz: where the plant holds on (tank space); w: how far it reaches

  uniform float uSway;    // how far the current carries the tips, in tank units
  uniform float uCurl;    // lasting bend of every plant, as the offset of its tips
  uniform float uTwist;   // most that a ribbon turns about its own length, in radians
  uniform float uWave;    // depth of the ripples along a ribbon, in half-widths

  varying vec2 vRibbon;   // across the ribbon (0..1) and along it (0 at its foot .. 1 at its end)
  varying float vSeed;    // a number of its own for every ribbon, 0..1

  ${lu}

  vec2 turned(vec2 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }
`,K2=`
  float ribbonSeed = fract(float(gl_InstanceID) * 0.6180339 + 0.17);
  float ribbonTwist = uTwist * (ribbonSeed * 2.0 - 1.0) * position.y;
  objectNormal.xz = turned(objectNormal.xz, ribbonTwist);
`,$2=`
  {
    vRibbon = uv;
    vSeed = ribbonSeed;

    transformed.z += uWave * sin(position.y * 7.0 + ribbonSeed * 20.0) * position.y;
    transformed.xz = turned(transformed.xz, ribbonTwist);

    // Everything that grows from one root leans as one plant; the farther
    // from the root, the farther the water carries it.
    vec3 rest = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
    float lever = min(distance(rest, root.xyz) / root.w, 1.2);
    float plant = hash31(root.xyz * 7.3);
    float bearing = plant * 40.0;
    vec3 lean = drift(rest, plant * 6.2832) * uSway;
    lean += vec3(cos(bearing), -0.3, sin(bearing)) * uCurl;
    transformed += tankToLocal(lean * lever * lever);
  }
`,J2=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uMidrib;  // 1 for blades with a midrib, 0 for plain ribbons

  varying vec2 vRibbon;
  varying float vSeed;
`,Q2=`
  float fromMidrib = abs(vRibbon.x - 0.5) * 2.0;
  vec3 frond = mix(uBaseColor, uTipColor, vRibbon.y * vRibbon.y) * mix(0.7, 1.25, vSeed);
  frond *= 1.0 - 0.3 * uMidrib * smoothstep(0.14, 0.0, fromMidrib);
  frond *= 0.84 + 0.32 * valueNoise(vec3(vRibbon * vec2(5.0, 24.0), vSeed * 50.0));
  diffuseColor.rgb = frond;
`,t3=`
  totalEmissiveRadiance += frond * 0.16 * uLight;
`;function e3(n){let t=.16+.84*Math.min(1,n/.3)**2,e=Math.sqrt(Math.max(0,1-Math.max(0,(n-.8)/.2)**2));return t*e}var n3=n=>1-.7*n;function i3(n){let t=.55+.45*Math.min(n/.7,1),e=1-Math.max(0,n-.7);return t*e}function dp(n,t,e){let i=e?[-1,0,1]:[-1,1],s=[],r=[];for(let c=0;c<=n;c++){let l=1-(1-c/n)**1.5,h=t(l);for(let u of i)s.push(u*h,l,u===0?-h*Z2:0),r.push((u+1)/2,l)}let o=[];Ve(o,0,n+1,i.length);let a=new ce;return a.setAttribute("position",new kt(s,3)),a.setAttribute("uv",new kt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function pp(n,t,e,i){let s=Tn(new Nn({roughness:.5,side:Fe}),{key:"garden-ribbons",uniforms:{uSway:{value:e.sway},uCurl:{value:e.curl},uTwist:{value:e.twist},uWave:{value:e.wave},uBaseColor:{value:new tt(e.baseColor)},uTipColor:{value:new tt(e.tipColor)},uMidrib:{value:e.midrib?1:0}},vertexHead:j2,vertexNormal:K2,vertex:$2,keepInsideTank:!0,fragmentHead:J2,albedo:Q2,emissive:t3}),r=new dn(t,s,n.length),o=new Float32Array(n.length*4),a=new wt,c=new Ht,l=new Ht,h=new v;return n.forEach(({position:u,direction:f,length:d,halfWidth:m,root:_,reach:p},g)=>{c.setFromUnitVectors(Cn,f).multiply(l.setFromAxisAngle(Cn,i.range(0,ft))),h.set(m,d,m),r.setMatrixAt(g,a.compose(u,c,h)),o.set([_.x,_.y,_.z,p],g*4)}),t.setAttribute("root",new Ai(o,4)),r.castShadow=!!e.castShadow,r.receiveShadow=!0,r}function s3(n,t,e){for(let i=0,s=0;s<n.blades&&i<n.blades*8;i++){let r=t.range(0,ft),o=Math.sqrt(t.next())*n.radius,a=n.x+Math.cos(r)*o,c=n.z+Math.sin(r)*o,l=new v(t.range(-hu,hu),1,t.range(-hu,hu)).normalize(),h=n.length*t.range(.45,1.1),u=n.halfWidth*t.range(.8,1.2),f=new v(a,qe(a,c)-.02,c),d=uu.sway+uu.curl+u,m=up(a,c,d)&&hp(f,l,d)>=h;f.y>G2||!m||(e.push({position:f,direction:l,length:h,halfWidth:u,root:f,reach:h}),s++)}}function r3(n){let{x:t,z:e,fromY:i,radius:s,hairs:r}=bx,o=[];for(let a=0;a<r;a++){let c=n.range(0,ft),l=Math.sqrt(n.next())*s,h=Math.cos(c)*l,u=Math.sin(c)*l,f=t+h,d=e+u,m=new v(f,qe(f,d,i)-.01,d),_=new v(h*5+n.range(-.3,.3),1,u*5+n.range(-.3,.3)).normalize(),p=n.range(.16,.34);o.push({position:m,direction:_,length:p,halfWidth:n.range(.0045,.0065),root:m,reach:p})}return o}function o3(n,t,e){let i=new v(n.x,qe(n.x,n.z,n.fromY),n.z),s=n.jointLength*(1-fp**(Sx+1))/(1-fp),r=(o,a,c,l)=>{let h=o.clone().addScaledVector(a,c*.8),u=c*.2;if(!up(h.x,h.z,mp.sway+u)||(e.push({position:o,direction:a,length:c,halfWidth:u,root:i,reach:s}),l===0))return;let f=t.chance(.35)?3:2;for(let d=0;d<f;d++){let m=a.clone();m.x+=t.range(-.7,.7),m.y+=.15,m.z+=t.range(-.7,.7),r(h,m.normalize(),c*fp*t.range(.8,1.15),l-1)}};for(let o=0;o<n.stems;o++){let a=t.range(0,ft),c=i.clone();c.x+=Math.cos(a)*.05,c.z+=Math.sin(a)*.05;let l=new v(Math.cos(a)*.6,.9,Math.sin(a)*.6).normalize();r(c,l,n.jointLength,Sx)}return i}function Ex(){let n=ln(41),t=[],e=[];for(let a of V2){s3(a,n,e);let c=new v(a.x,qe(a.x,a.z)+a.length*.45,a.z);t.push({sciName:uu.sciName,position:c,radius:Math.max(a.radius,a.length*.45)})}let i=r3(n),s=bx;t.push({sciName:Mx.sciName,position:new v(s.x,qe(s.x,s.z,s.fromY)+.14,s.z),radius:.26});let r=[];for(let a of Y2){let c=o3(a,n,r);t.push({sciName:mp.sciName,position:c.clone().setY(c.y+.2),radius:.3})}return{objects:[pp(e,dp(W2,e3,!0),uu,n),pp(i,dp(X2,n3,!1),Mx,n),pp(r,dp(q2,i3,!1),mp,n)],named:t}}var a3=.27,c3=new v(1.1,.86,1),l3=.06,wx=1.9,gp=22,fu=72,_p=128,xp=2,h3=2.3,u3=2,f3=3,d3=16,Tx=.2,yp=3,p3=5623690,m3=8014388,Ax=je({declarations:`
  // r: height, 0 in a valley .. 1 on the crest of a wall; g: fine ribs down the walls
  uniform sampler2D uMaze;
  uniform vec3 uValleyColor;
  uniform vec3 uWallColor;
`,uniforms:{uMaze:{value:null},uValleyColor:{value:new tt(p3)},uWallColor:{value:new tt(m3)}},glsl:`
  vec2 maze = texture2D(uMaze, vPatch).rg;
  float wall = smoothstep(0.2, 0.62, maze.r);
  float ribs = (maze.g - 0.5) * wall * resolved(0.004);

  // Valley floors are bright, darker along the middle where the mouths lie;
  // the walls are dull, and worn paler along their crests.
  vec3 valley = uValleyColor * (0.6 + 0.4 * smoothstep(0.0, 0.2, maze.r));
  vec3 skeleton = mix(valley, uWallColor, wall);
  skeleton = mix(skeleton, uWallColor * 1.6, 0.5 * smoothstep(0.8, 1.0, maze.r));
  diffuseColor.rgb *= skeleton * (1.0 + 0.9 * ribs) * (0.85 + 0.3 * valueNoise(vWorld * 30.0));

  relief = (maze.r + 0.5 * ribs) * 0.024;
  glow = 1.0 - wall;
`}),Pr=new v;function du(n,t,e,i,s,r){let o=2*i+1;for(let a=0;a<e;a++){let c=h=>a*r+(h+e)%e*s,l=0;for(let h=-i;h<=i;h++)l+=n[c(h)];for(let h=0;h<e;h++)t[c(h)]=l/o,l+=n[c(h+i+1)]-n[c(h-i)]}}function vp(n,t,e,i,s){du(n,e,i,s,1,i),du(e,t,i,s,i,1),du(t,e,i,s,1,i),du(e,t,i,s,i,1)}function g3(n,t){let e=Float32Array.from({length:n*n},()=>t.range(-1,1)),i=new Float32Array(e.length),s=new Float32Array(e.length),r=new Float32Array(e.length);for(let o=0;o<d3;o++){vp(e,i,r,n,u3),vp(e,s,r,n,f3);let a=1/0,c=-1/0;for(let l=0;l<e.length;l++)e[l]+=i[l]>s[l]?Tx:-Tx,a=Math.min(a,e[l]),c=Math.max(c,e[l]);for(let l=0;l<e.length;l++)e[l]=ct(-1,1,(e[l]-a)/(c-a))}return e}function _3(n,t,e){let i=t*e,s=new Float32Array(i*i),r=(o,a)=>n[a%t*t+o%t];for(let o=0;o<i;o++){let a=Math.floor(o/e),c=o/e-a;for(let l=0;l<i;l++){let h=Math.floor(l/e),u=l/e-h,f=ct(r(h,a),r(h+1,a),u),d=ct(r(h,a+1),r(h+1,a+1),u);s[o*i+l]=ct(f,d,c)}}return s}function x3(n,t,e){let i=Float32Array.from(n,()=>e.next()),s=new Float32Array(n.length),r=a=>(a+t)%t,o=(a,c)=>n[r(c)*t+r(a)];for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=o(c+1,a)-o(c-1,a),h=o(c,a+1)-o(c,a-1),u=Math.hypot(l,h)||1,f=0;for(let d=-yp;d<=yp;d++){let m=r(Math.round(c+l/u*d)),_=r(Math.round(a+h/u*d));f+=i[_*t+m]}s[a*t+c]=f/(2*yp+1)}return s}function y3(){let n=ln(5),t=_p*xp,e=_3(g3(_p,n),_p,xp),i=new Float32Array(e.length);vp(e,i,new Float32Array(e.length),t,xp);let s=x3(i,t,n),r=new Uint8Array(t*t*2);for(let a=0;a<i.length;a++)r[a*2]=Rt(i[a]*.62+.5,0,1)*255,r[a*2+1]=Rt(.5+(s[a]-.5)*2.4,0,1)*255;let o=new Hi(r,t,t,Xi,bn);return o.wrapS=bi,o.wrapT=bi,o.magFilter=Ue,o.minFilter=Wi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function v3(){let n=new On,t=new tt,e=(r,o)=>{Pr.set(Math.sin(r)*Math.cos(o),Math.cos(r),Math.sin(r)*Math.sin(o));let a=1+.14*(we(Pr.x*2.1+4,Pr.y*2.1,Pr.z*2.1)-.5);Pr.multiplyScalar(a3*a).multiply(c3),Pr.y+=l3,t.setScalar(ct(.4,1,lt(1.8,1.1,r)));let c=.5*h3*r/wx;return n.add(Pr,t,0,.5+c*Math.cos(o),.5+c*Math.sin(o))},i=e(0,0),s=n.vertexCount;for(let r=1;r<=gp;r++)for(let o=0;o<fu;o++)e(r/gp*wx,o/fu*ft);return Gn(n.indices,s,fu,i),Ve(n.indices,s,gp,fu,{wrap:!0,flip:!0}),n.toGeometry()}function Rx(){Ax.uniforms.uMaze.value=y3();let n=new Dt(v3(),Ke(Ax,{fluorescence:.26}));return n.castShadow=!0,n.receiveShadow=!0,n}var pu=4,mu=18,M3=.1,Cx=.012,S3=.03,Mp=new v,Ix=new v;function Yo(n,t,{radius:e,thickness:i,colorAt:s,edgeGlow:r=.6,seed:o=0}){let a=(h,u,f)=>(Mp.set(Math.cos(h)*u,M3,Math.sin(h)*u).applyMatrix4(t.matrix),cu(Mp,Ix),Mp.addScaledVector(Ix,f*t.scale).applyMatrix4(t.inverse)),c=n.add(a(0,0,Cx+i),s(0)),l=n.vertexCount;for(let h=1;h<=pu+1;h++){let u=h>pu,f=Math.min(h/pu,1),d=u?-S3:Cx+i*(1-f*f);for(let m=0;m<mu;m++){let _=m/mu*ft,p=.7+.6*we(Math.cos(_)*1.4+o,Math.sin(_)*1.4,o),g=e*p*(u?1.05:f);n.add(a(_,g,d),s(f),r*f**3)}}Gn(n.indices,l,mu,c),Ve(n.indices,l,pu+1,mu,{wrap:!0,flip:!0})}var b3=[{height:.03,radius:.5,facing:.9,span:4.9,lift:.06,climb:.05},{height:.1,radius:.41,facing:.2,span:4.5,lift:.07,climb:-.06},{height:.17,radius:.31,facing:1.7,span:4.7,lift:.07,climb:.06},{height:.24,radius:.19,facing:.6,span:5.3,lift:.07,climb:-.05}],Sp=52,bp=9,E3=13787692,w3=16767416,T3=je({instanced:!0,glsl:`
  // vPatch: the angle around the whorl, and 0 at its middle .. 1 at the rim.
  float ridgePhase = vPatch.x * 110.0 + valueNoise(vWorld * 5.0);
  float ridges = sin(ridgePhase) * (1.0 - smoothstep(0.6, 2.0, fwidth(ridgePhase)));
  float polyps = smoothstep(0.55, 0.75, valueNoise(vWorld * 120.0)) * resolved(0.008);
  float mottle = valueNoise(vWorld * 24.0);
  diffuseColor.rgb *= 0.86 + 0.05 * ridges + 0.24 * mottle - 0.2 * polyps;
  relief = ridges * 0.002 * smoothstep(0.1, 0.6, vPatch.y) + polyps * 0.003;

  // The underside never sees the lamp: paler, duller, and it does not glow.
  if (!gl_FrontFacing) {
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.47, 0.38), 0.5) * 0.85;
    glow *= 0.2;
  }
`}),gu=new v,gc=new tt;function A3(n,t,e,i){let s=n.vertexCount;for(let r=0;r<=Sp;r++){let o=r/Sp,a=t.facing+(o-.5)*t.span,c=Math.sin(Math.PI*o)**.4,l=.86+.2*we(a*2.2+e*9,e*5,2)+.05*Math.sin(a*7+e*4),h=Math.sin(a*6+e*8)*.07*t.radius;for(let u=0;u<=bp;u++){let f=u/bp,d=t.radius*(.08+.92*f)*l*c,m=(we(a*9,f*9,e)-.5)*.02,_=t.height+t.lift*f**2+t.climb*(o-.5)*f+(h*f+m)*f;gu.set(Math.cos(a)*d,_,Math.sin(a)*d);let p=.78+.44*we(a*14,f*16,e*3);gc.copy(i.body).multiplyScalar(p*(.6+.4*lt(0,.5,f))).lerp(i.rim,lt(.88,1,f)*.9),n.add(gu,gc,lt(.75,1,f),a,f)}}Ve(n.indices,s,Sp+1,bp+1)}function R3(n,t){let i=[{height:-.06,radius:.11},{height:.12,radius:.075},{height:.26,radius:.03}],s=n.vertexCount;gc.copy(t.body).multiplyScalar(.55);for(let{height:r,radius:o}of i)for(let a=0;a<8;a++){let c=a/8*ft;gu.set(Math.cos(c)*o,r,Math.sin(c)*o),n.add(gu,gc)}Ve(n.indices,s,i.length,8,{wrap:!0})}function Px(n){let t={body:new tt(E3),rim:new tt(w3)},e=new On;b3.forEach((r,o)=>A3(e,r,o,t)),R3(e,t),Yo(e,n,{radius:.24,thickness:.03,seed:5,colorAt:r=>gc.copy(t.body).multiplyScalar(.6).lerp(t.rim,lt(.7,1,r)*.8)});let i=Ke(T3,{fluorescence:.35,roughness:.7}),s=new dn(e.toGeometry(),i,1);return s.setMatrixAt(0,new wt),s.setColorAt(0,new tt(1,1,1)),s.castShadow=!0,s.receiveShadow=!0,s}var Lx=.27,Dx=.078,Ep=Dx/2.5,Nx=.14,wp=.04,_c=7,Tp=12,qo={column:0,disc:1,fringe:2},C3=je({instanced:!0,glsl:`
  // vPatch.x: distance from the mouth, 1 at the edge of the disc; vPatch.y: which part.
  vec3 body = diffuseColor.rgb;
  float toEdge = vPatch.x;

  if (vPatch.y < 0.5) {
    // The column: dull, half hidden under the disc.
    diffuseColor.rgb = mix(body, vec3(0.25, 0.18, 0.12), 0.65) * 0.5;
    glow = 0.05;
  } else if (vPatch.y < 1.5) {
    // The disc: a dark mouth, a centre in a contrasting colour, then the
    // mat's own colour out to a darker lip.
    vec3 heart = body.gbr;
    vec3 face = mix(heart, body, smoothstep(0.34, 0.5, toEdge));
    face *= 1.0 - 0.45 * smoothstep(0.8, 1.0, toEdge);
    face *= 0.25 + 0.75 * smoothstep(0.04, 0.13, toEdge);
    diffuseColor.rgb = face * (0.85 + 0.3 * valueNoise(vWorld * 60.0));
    glow = mix(1.0, 0.55, smoothstep(0.3, 0.55, toEdge));
  } else {
    // The fringe of tentacles: muted, paler toward the tips.
    vec3 skirt = mix(body, vec3(0.5, 0.45, 0.28), 0.45);
    diffuseColor.rgb = skirt * (0.65 + 0.5 * smoothstep(0.9, 1.45, toEdge));
    glow = 0.3;
  }
`}),xc=new v,Lr=new v;function I3(){let n=new On,t=new tt(1,1,1),e=(a,c,l)=>{for(let h=0;h<_c;h++){let u=h/_c*ft;xc.set(Math.cos(u)*a,c,Math.sin(u)*a),n.add(xc,t,0,a/wp,l)}};e(.022,-.012,qo.column),e(.037,.044,qo.column),Ve(n.indices,0,2,_c,{wrap:!0});let i=n.vertexCount;e(.016,.044,qo.disc),e(wp,.05,qo.disc),Ve(n.indices,i,2,_c,{wrap:!0,flip:!0});let s=n.add(xc.set(0,.041,0),t,0,0,qo.disc);Gn(n.indices,i,_c,s);let r=[{turn:0,rootRadius:.038,rootHeight:.05,tipRadius:.059,tipHeight:.054},{turn:.5,rootRadius:.035,rootHeight:.051,tipRadius:.051,tipHeight:.065}],o=.55*Math.PI/Tp;for(let{turn:a,rootRadius:c,rootHeight:l,tipRadius:h,tipHeight:u}of r)for(let f=0;f<Tp;f++){let d=(f+a)/Tp*ft,m=[[d-o,c,l],[d+o,c,l],[d,h,u]];for(let[_,p,g]of m)xc.set(Math.cos(_)*p,g,Math.sin(_)*p),n.indices.push(n.add(xc,t,0,p/wp,qo.fringe))}return n.toGeometry()}function P3(n,t){let e=[],i=Math.ceil(Lx/Ep);for(let s=-i;s<=i;s++)for(let r=-i;r<=i;r++){let o=(r+n.range(-.4,.4))*Ep,a=(s+n.range(-.4,.4))*Ep,c=Math.hypot(o,a)/Lx,l=.7+.5*we(o*9+t,a*9,t);c<=l&&e.push({across:o,along:a,fromMiddle:c})}return e.sort((s,r)=>s.fromMiddle-r.fromMiddle)}function L3({x:n,z:t,fromY:e},i){let s=new v(n,qe(n,t,e),t);cu(s,Lr);let r=new Ht().setFromUnitVectors(Cn,Lr),o=Lr.clone().multiplyScalar(Nx),a=Lr.clone().negate(),c=[];for(let{across:l,along:h,fromMiddle:u}of P3(i,n*7+t*13)){let f=new v(l,0,h).applyQuaternion(r).add(s).add(o),d=yx(f,a,Nx*3,Lr),m=i.range(.75,1)*(1-.3*u*u),_=c.some(p=>p.position.distanceTo(f)<Dx*(m+p.size)/2);!d||Lr.y<-.1||_||c.push({position:f,size:m,facing:Lr.clone()})}return{middle:s,polyps:c}}function Ox(n){let t=ln(97),e=[],i=[];for(let u of n){let f=L3(u,t);e.push(f.middle);for(let d of f.polyps)i.push({...d,color:u.color})}let s=Ke(C3,{fluorescence:.32,roughness:.6}),r=new dn(I3(),s,i.length),o=new wt,a=new Ht,c=new Ht,l=new v,h=new tt;return i.forEach(({position:u,size:f,facing:d,color:m},_)=>{d.x+=t.range(-.12,.12),d.z+=t.range(-.12,.12),a.setFromUnitVectors(Cn,d.normalize()),a.multiply(c.setFromAxisAngle(Cn,t.range(0,ft))),l.set(f,f*t.range(.8,1.3),f),r.setMatrixAt(_,o.compose(u,a,l)),r.setColorAt(_,h.set(m).multiplyScalar(t.range(.62,.9)))}),r.receiveShadow=!0,{object:r,middles:e}}var N3={blue:{seed:41,bodyColor:3812508,tipColor:12178687,limbs:9,limbLength:.48,limbRadius:.066,spread:1,wander:.2},green:{seed:77,bodyColor:2920277,tipColor:16052169,limbs:8,limbLength:.56,limbRadius:.058,spread:.8,wander:.11}},Fx=[{steps:7,sides:8,forkChance:.5},{steps:5,sides:7,forkChance:.3},{steps:4,sides:6,forkChance:0}],D3=.36,O3=1.3,U3=.85,F3=540,Ap=5,B3=1.7,z3=1.5,k3=je({glsl:`
  // Between the modelled cups the skin is crowded with smaller ones, each a
  // raised lip round a dark pit. They sit on a loose lattice through space;
  // the branch cuts through it, so they come out in uneven sizes.
  vec3 lattice = vWorld * 58.0;
  vec3 cell = floor(lattice);
  vec3 nudge = vec3(hash31(cell), hash31(cell + 17.0), hash31(cell + 43.0)) - 0.5;
  float toCup = length(lattice - cell - 0.5 - 0.4 * nudge);
  float seen = resolved(0.012);
  float lip = smoothstep(0.44, 0.3, toCup) * smoothstep(0.1, 0.24, toCup) * seen;
  float pit = smoothstep(0.2, 0.08, toCup) * seen;

  float grain = valueNoise(vWorld * 30.0);
  diffuseColor.rgb *= (0.8 + 0.3 * grain) * (1.0 + 0.18 * lip - 0.55 * pit);
  relief = lip * 0.004 - pit * 0.004 + grain * 0.003;
`}),H3=je({instanced:!0,glsl:`
  // The hollow of a cup lies in shadow; its lip catches the light.
  diffuseColor.rgb *= gl_FrontFacing ? 0.7 + 0.3 * vPatch.y : 0.3;
`}),Un=new v,Ux=new v,Bx=new tt,zx=n=>lt(.8,1,n)**1.5;function kx(n,t,e){let i=.55+.45*lt(-.05,.3,e);return Bx.copy(n.bodyColor).lerp(n.tipColor,zx(t)).multiplyScalar(i)}function V3(n,t,e,i,s,r){let{random:o,variety:a}=n,c=[],l=t.clone(),h=e.clone();for(let u=0;u<=r;u++){let f=1-(1-u/r)**O3;u>0&&(h.x+=o.range(-1,1)*a.wander,h.z+=o.range(-1,1)*a.wander,h.y+=.09,h.normalize(),l.addScaledVector(h,(f-c.at(-1).along)*i));let d={along:f,centre:l.clone(),axis:h.clone(),side:new v,other:new v,radius:s*ct(1,D3,f**1.6)*o.range(.93,1.07)};au(d.axis,c.at(-1)?.side,d.side,d.other),c.push(d)}return c}function G3(n,t,e){let i=t*(n.length-1),s=Math.min(Math.floor(i),n.length-2),r=i-s,o=n[s],a=n[s+1];return e.along=ct(o.along,a.along,r),e.centre.lerpVectors(o.centre,a.centre,r),e.axis.lerpVectors(o.axis,a.axis,r).normalize(),e.side.lerpVectors(o.side,a.side,r).normalize(),e.other.crossVectors(e.side,e.axis),e.radius=ct(o.radius,a.radius,r),e}function W3(n,t,e){let{mesh:i}=n,s=i.vertexCount;for(let a of t)for(let c=0;c<e;c++){Xo(a,c/e*ft,a.radius,Un);let l=.88+.24*we(Un.x*17,Un.y*17,Un.z*17);Un.sub(a.centre).multiplyScalar(l).add(a.centre),i.add(Un,kx(n,a.along,Un.y),zx(a.along))}Ve(i.indices,s,t.length,e,{wrap:!0});let r=t.at(-1);Un.copy(r.centre).addScaledVector(r.axis,r.radius);let o=i.add(Un,n.tipColor,1);Gn(i.indices,o-e,e,o)}function X3(n,t,e){let{cups:i,random:s}=n,r=(t[0].radius+t.at(-1).radius)/2,o=Math.round(ft*r*e*F3),a=s.range(0,ft),c={centre:new v,axis:new v,side:new v,other:new v};for(let h=0;h<o;h++)G3(t,(h+s.next())/o*.95,c),Xo(c,a+h*Wo,c.radius*.9,Un),Ux.subVectors(Un,c.centre).normalize(),i.push({position:Un.clone(),direction:Ux.clone().addScaledVector(c.axis,.8).normalize(),size:c.radius*.19+.003,stretch:1,tint:kx(n,c.along,Un.y).lerp(n.tipColor,.12).clone()});let l=t.at(-1);i.push({position:l.centre.clone().addScaledVector(l.axis,l.radius*.5),direction:l.axis.clone(),size:l.radius*.5,stretch:z3,tint:n.tipColor})}function Y3(n,t,e,i){let{random:s}=n;for(let r of t.slice(1,-2)){if(!s.chance(Fx[i].forkChance))continue;let o=s.range(0,ft),a=r.axis.clone().multiplyScalar(.8).addScaledVector(r.side,Math.cos(o)*.8).addScaledVector(r.other,Math.sin(o)*.8);a.x+=r.centre.x*1.2,a.y+=.25,a.z+=r.centre.z*1.2,a.normalize(),Hx(n,r.centre,a,e*s.range(.5,.75),r.radius*U3,i+1)}}function Hx(n,t,e,i,s,r){let{steps:o,sides:a}=Fx[r],c=V3(n,t,e,i,s,o);W3(n,c,a),X3(n,c,i),Y3(n,c,i,r)}function q3(n){let{random:t,variety:e}=n;for(let i=0;i<e.limbs;i++){let s=i/e.limbs*ft+t.range(0,.5),r=(i%3===0?.25:.85)*e.spread,o=new v(Math.cos(s)*.09,-.08,Math.sin(s)*.09),a=new v(Math.cos(s)*r,.85,Math.sin(s)*r).normalize();Hx(n,o,a,e.limbLength*t.range(.85,1.1),e.limbRadius,0)}}function Z3(){let n=new On,t=new tt(1,1,1),e=[{height:0,radius:1},{height:B3,radius:.8}];return e.forEach(({height:i,radius:s},r)=>{for(let o=0;o<Ap;o++){let a=o/Ap*ft;Un.set(Math.cos(a)*s,i,Math.sin(a)*s),n.add(Un,t,r*.5,0,r)}}),Ve(n.indices,0,e.length,Ap,{wrap:!0}),n.toGeometry()}function j3(n){let t=Ke(H3,{fluorescence:.4}),e=new dn(Z3(),t,n.length),i=new wt,s=new Ht,r=new v;return n.forEach(({position:o,direction:a,size:c,stretch:l,tint:h},u)=>{s.setFromUnitVectors(Cn,a),r.set(c,c*l,c),e.setMatrixAt(u,i.compose(o,s,r)),e.setColorAt(u,h)}),e.receiveShadow=!0,e}function Vx(n,{tint:t}){let e=N3[t],i={variety:e,random:ln(e.seed),bodyColor:new tt(e.bodyColor),tipColor:new tt(e.tipColor),mesh:new On,cups:[]};q3(i),Yo(i.mesh,n,{radius:.24,thickness:.03,seed:e.seed,edgeGlow:.4,colorAt:r=>Bx.copy(i.bodyColor).multiplyScalar(.75).lerp(i.tipColor,lt(.75,1,r)*.6)});let s=new Dt(i.mesh.toGeometry(),Ke(k3,{fluorescence:.4}));return s.castShadow=!0,s.receiveShadow=!0,new ae().add(s,j3(i.cups))}var K3=Array.from({length:9},(n,t)=>1-(1-t/9)**1.6),$3=`
  uniform float uSway;    // how far the current carries a tip, in tank units
  uniform float uCurl;    // lasting bend of every tentacle, as the offset of its tip
  uniform float uExtend;  // 1 at full length, less when drawn in

  varying float vAlong;   // 0 at the root .. 1 at the tip
  varying float vSeed;    // a number of its own for every tentacle, 0..1

  ${lu}
`,J3=`
  {
    vAlong = position.y;
    vSeed = fract(float(gl_InstanceID) * 0.6180339 + 0.31);

    // Drawn in, a tentacle is shorter and thicker: the same flesh.
    transformed.y *= uExtend;
    transformed.xz /= sqrt(uExtend);

    mat3 toTank = mat3(modelMatrix) * mat3(instanceMatrix);
    vec3 rest = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
    vec3 axis = normalize(toTank[1]);

    float bearing = vSeed * 40.0;
    vec3 lean = drift(rest, vSeed * 6.2832) * uSway;
    lean += vec3(cos(bearing), -0.4, sin(bearing)) * uCurl;
    lean -= axis * dot(lean, axis); // bend, never stretch
    vec3 nudge = lean * vAlong * vAlong; // the root holds on; the tip moves most
    transformed += inverse(toTank) * nudge;
  }
`,Q3=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform vec2 uTipSpan;  // where along the tentacle the tip colour begins, and where it is full
  uniform float uGlow;

  varying float vAlong;
  varying float vSeed;

  ${Nd}
`,tC=`
  float tipness = smoothstep(uTipSpan.x, uTipSpan.y, vAlong);
  vec3 flesh = mix(uBaseColor, uTipColor, tipness);
  flesh *= mix(0.8, 1.15, vSeed); // no two tentacles are quite the same shade
  flesh *= 0.55 + 0.45 * smoothstep(0.0, 0.5, vAlong); // little light reaches down among the roots
  diffuseColor.rgb = flesh;
`,eC=`
  float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += fluorescence(flesh, uGlow * (0.25 + 0.75 * tipness));
  totalEmissiveRadiance += flesh * edge * edge * 0.2 * uLight;
`;function nC(n,t,e){let i=[];for(let a of t){let c=n(a);for(let l=0;l<e;l++){let h=l/e*ft;i.push(Math.cos(h)*c,a,Math.sin(h)*c)}}let s=i.length/3;i.push(0,1,0);let r=[];Ve(r,0,t.length,e,{wrap:!0}),Gn(r,s-e,e,s);let o=new ce;return o.setAttribute("position",new kt(i,3)),o.setIndex(r),o.computeVertexNormals(),o}function _u(n,t,e={}){let{baseColor:i=5925690,tipColor:s=15925168,tipStart:r=.8,tipEnd:o=Math.min(r+.12,1),sway:a=.05,curl:c=0,glow:l=.3,stations:h=K3,sides:u=6,castShadow:f=!1}=e,d={uBaseColor:{value:new tt(i)},uTipColor:{value:new tt(s)},uTipSpan:{value:new Mt(r,o)},uSway:{value:a},uCurl:{value:c},uGlow:{value:l},uExtend:{value:1}},m=Tn(new Nn({roughness:.42}),{key:"garden-tentacles",uniforms:d,vertexHead:$3,vertex:J3,keepInsideTank:!0,fragmentHead:Q3,albedo:tC,emissive:eC}),_=new dn(nC(t,h,u),m,n.length),p=new wt,g=new Ht,x=new v;return n.forEach(({position:A,normal:S,length:b,radius:w},R)=>{g.setFromUnitVectors(Cn,S),x.set(w,b,w),_.setMatrixAt(R,p.compose(A,g,x))}),_.castShadow=f,_.receiveShadow=!0,_.userData.uniforms=d,_}var vc=.43,yc=64,Gx=[[.2,-.2],[.15,-.08],[.125,.08],[.13,.22],[.18,.31],[.28,.36],[.38,.39],[.43,.41],[.44,.43]],iC=[.425,.36,.28,.2,.11],Yx=5,Wx=700,sC=[0,.6,.86],rC=.01,oC=13349004,aC=12163694,cC=12098154,lC=16183752,hC=je({glsl:`
  // vPatch: under the cap and down the stalk, a unit vector that points round
  // the axis; nothing on top. Leather: faint wrinkles down the stalk and out
  // under the cap, and a fine, even grain all over.
  float around = atan(vPatch.y, vPatch.x + 1e-5);
  float blotches = valueNoise(vWorld * 9.0);
  float wrinkles = sin(around * 30.0 + 12.0 * blotches) + 0.6 * sin(around * 13.0 - 9.0 * blotches);
  wrinkles *= length(vPatch) * resolved(0.014);
  float grain = valueNoise(vWorld * 70.0) * resolved(0.012);
  diffuseColor.rgb *= 0.8 + 0.02 * wrinkles + 0.14 * grain + 0.2 * blotches;
  relief = wrinkles * 0.0005 + grain * 0.003;
`}),Rp=new v,Xx=new tt,yu=n=>.42+.03*lt(0,.38,n);function qx(n,t){let e=Math.atan2(t,n),i=lt(.16,vc,Math.hypot(n,t));return(Math.sin(e*Yx+.6)*.075+Math.sin(e*3+2)*.03)*i}function Zx(n,t,e,i){let s=1+.05*Math.sin(e*Yx+.6)*lt(.16,vc,n);return i.set(Math.cos(e)*n*s,0,Math.sin(e)*n*s),i.y=t+qx(i.x,i.z),i}function uC(){let n=new On,t=new tt(oC),e=new tt(aC),i=[...Gx,...iC.map(r=>[r,yu(r)])];i.forEach(([r,o],a)=>{let c=a>=Gx.length,l=c?0:1;Xx.copy(t).lerp(e,lt(.2,.4,o));for(let h=0;h<yc;h++){let u=h/yc*ft;Zx(r,o,u,Rp),n.add(Rp,Xx,c?.5:.15,l*Math.cos(u),l*Math.sin(u))}}),Ve(n.indices,0,i.length,yc,{wrap:!0});let s=n.add(Rp.set(0,yu(0),0),e,.5);return Gn(n.indices,s-yc,yc,s),n.toGeometry()}var xu=(n,t)=>yu(Math.hypot(n,t))+qx(n,t),fC=n=>n<.6?1:1+1.1*Math.sin(Math.PI*(n-.6)/.4);function dC(){let n=ln(61),t=[],e=.01;for(let i=0;i<Wx;i++){let s=(.05+.92*Math.sqrt((i+.5)/Wx))*vc,r=Zx(s,yu(s),i*Wo,new v),{x:o,z:a}=r,c=(xu(o+e,a)-xu(o-e,a))/(2*e),l=(xu(o,a+e)-xu(o,a-e))/(2*e),h=new v(-c+.5*o/vc,1,-l+.5*a/vc);t.push({position:r,normal:h.normalize(),length:n.range(.05,.085),radius:n.range(.0042,.0054)})}return _u(t,fC,{baseColor:cC,tipColor:lC,tipStart:.5,tipEnd:.8,sway:rC,curl:.008,glow:.3,stations:sC,sides:3})}function jx(){let n=new Dt(uC(),Ke(hC,{fluorescence:.25,roughness:.65}));return n.castShadow=!0,n.receiveShadow=!0,new ae().add(n,dC())}var pC=[{x:.03,z:0,height:.28},{x:.23,z:.07,height:.21},{x:-.19,z:.1,height:.2},{x:.06,z:-.23,height:.22},{x:0,z:.24,height:.15}],Kx=5,Mc=10,mC=.048,gC=.09,$x=.012,Jx=46,ey=.06,ny=.12,iy=1.35,Mu=.94,Cp=.042,_C=[-1.1,-.5,0,.5,.84].map(n=>Mu+n*Cp),xC=[0,.4,.75,..._C],yC=13616550,vC=7038795,Qx=5202736,MC=15004316,SC=je({glsl:`
  // vPatch: on the bone, a unit vector that points round the stalk; nothing
  // on the flesh. Fine ribs run down the outside of every cup, and the old
  // skeleton is pitted.
  float ribs = sin(atan(vPatch.y, vPatch.x + 1e-5) * 16.0) * length(vPatch) * resolved(0.01);
  float pitting = valueNoise(vWorld * 42.0);
  diffuseColor.rgb *= 0.78 + 0.12 * ribs + 0.3 * pitting;
  relief = ribs * 0.004 + pitting * 0.007;
`}),vu=new v,ty=new tt;function bC(n){let t=1-.35*n,e=iy*Math.sqrt(Math.max(0,1-((n-Mu)/Cp)**2));return Math.max(t,e)}function EC({x:n,z:t,height:e}){let i=new v(n*.3,-.1,t*.3),s=new v(n*.75,e*.4,t*.75),r=new v(n,e,t),o=new Na(i,s,r),a=[];for(let c=0;c<=Kx;c++){let l=c/Kx,h={along:l,centre:o.getPoint(l),axis:o.getTangent(l),side:new v,other:new v,radius:ct(mC,gC-$x,l)+$x*lt(.7,1,l)};au(h.axis,a.at(-1)?.side,h.side,h.other),a.push(h)}return a}function wC(n,t,e){let i=n.vertexCount,s=t.at(-1),r=(a,c,l,h,u,f)=>{for(let d=0;d<Mc;d++){let m=d/Mc*ft;Xo(a,m,c,vu).addScaledVector(a.axis,l),n.add(vu,h,u,f?Math.cos(m):0,f?Math.sin(m):0)}};for(let a of t)ty.copy(e.agedBone).lerp(e.bone,a.along**.7),r(a,a.radius,0,ty,0,!0);r(s,s.radius*.86,.006,e.bone,0,!1),r(s,s.radius*.8,.002,e.flesh,.2,!1),r(s,s.radius*.45,.022,e.flesh,.4,!1),Ve(n.indices,i,t.length+3,Mc,{wrap:!0}),vu.copy(s.centre).addScaledVector(s.axis,.028);let o=n.add(vu,e.flesh,.6);Gn(n.indices,o-Mc,Mc,o)}function TC(n,t,e,i,s){let r=new v;for(let o=0;o<Jx;o++){let a=Math.sqrt((o+.5)/Jx),c=o*Wo+s,l=Xo(t,c,a*t.radius*.8,new v);r.subVectors(l,t.centre).normalize(),l.addScaledVector(t.axis,.02*(1-a*a));let h=t.axis.clone().multiplyScalar(1.15-.8*a).addScaledVector(r,1.1*a);h.x+=i.range(-.15,.15),h.y-=.12*a,h.z+=i.range(-.15,.15),h.normalize();let u=i.range(.014,.018),f=i.range(.3,.46)*ct(1.1,.85,a),d=vx(e,l,h,ey+ny+u*iy);n.push({position:l,normal:h,radius:u,length:Math.min(f,d)})}}function sy(n){let t=ln(23),e={bone:new tt(yC),agedBone:new tt(vC),flesh:new tt(Qx)},i=new On,s=[];pC.forEach((a,c)=>{let l=EC(a);wC(i,l,e),TC(s,l.at(-1),n,t,c)}),Yo(i,n,{radius:.2,thickness:.05,seed:23,edgeGlow:0,colorAt:()=>e.agedBone});let r=new Dt(i.toGeometry(),Ke(SC,{roughness:.9}));r.castShadow=!0,r.receiveShadow=!0;let o=_u(s,bC,{baseColor:Qx,tipColor:MC,tipStart:Mu-Cp,tipEnd:Mu-.02,sway:ey,curl:ny,glow:.22,stations:xC,sides:8,castShadow:!0});return new ae().add(r,o)}var AC={staghorn:{build:Vx,seating:{},tap:{height:.32,radius:.42}},torch:{build:sy,seating:{},tap:{height:.36,radius:.5}},plate:{build:Px,seating:{sink:.02,upright:.75},tap:{height:.2,radius:.48}},brain:{build:Rx,seating:{sink:.05},tap:{height:.1,radius:.32}},toadstool:{build:jx,seating:{sink:.03},tap:{height:.3,radius:.46}}},RC="Zoanthus sp.",CC=.3;function ry(n){let t=[];for(let s of tc){let{build:r,seating:o,tap:a}=AC[s.kind],c=_x(s,o);n.add(xx(r(c,s),c)),t.push({sciName:s.sciName,position:c.position.clone().addScaledVector(c.up,a.height*c.scale),radius:a.radius*c.scale})}let e=Ox(Bg);n.add(e.object);for(let s of e.middles)t.push({sciName:RC,position:s,radius:CC});let i=Ex();return n.add(...i.objects),t.push(...i.named),{named:t}}function oy(n){let t=new _o(15134719,3.7);t.position.set(.9,11,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-.002,t.shadow.normalBias=.02,Object.assign(t.shadow.camera,{left:-pt.halfWidth-1.1,right:pt.halfWidth+2.1,top:pt.halfDepth+.9,bottom:-pt.halfDepth-.9,near:4,far:13});let e=new Fa(14085887,9073488,1.1),i=new _o(14281983,.75);return i.position.set(0,2.5,8),n.add(t,e,i),{lamp:t,bounce:e,room:i}}var IC=9,PC=500,LC=350,NC=24,Su=new za,ay=new Mt,bu=new v,xs=new v;function cy({canvas:n,camera:t,getLife:e,bottleTarget:i,scenery:s,on:r}){function o(f){for(let d=1;d<24;d++)if(xs.lerpVectors(t.position,f,d/24),Math.abs(xs.x)<pt.halfWidth&&Math.abs(xs.z)<pt.halfDepth&&xs.distanceTo(f)>.14&&ee(xs.x,xs.y,xs.z)<0)return!0;return!1}function a(f,d,m,_){let p=null,g=NC,x=_/2/Math.tan(t.fov*Math.PI/360);for(let A of e().animals){let{position:S}=A.view;if(bu.copy(S).project(t),bu.z>1)continue;let b=(bu.x*.5+.5)*m-f,w=(.5-bu.y*.5)*_-d,R=A.length*.4/t.position.distanceTo(S)*x,y=Math.hypot(b,w)-R;y<g&&!o(S)&&(g=y,p=A)}return p&&{animal:p,miss:g}}function c(){let f=null,d=1/0;for(let m of s){let _=Su.ray.distanceSqToPoint(m.position);if(_>m.radius*m.radius)continue;let p=t.position.distanceTo(m.position)-Math.sqrt(m.radius*m.radius-_);Su.ray.at(p,xs),p<d&&!o(xs.clone())&&(d=p,f=m)}return f}let l=-1/0;function h(f,d,m,_){ay.set(f/m*2-1,1-d/_*2),Su.setFromCamera(ay,t);let p=Su.intersectObject(i)[0],g=a(f,d,m,_),x=g&&p&&t.position.distanceTo(g.animal.view.position)<p.distance;if(p&&!x){r.bottle();return}let A=c();if(g&&!(A&&g.miss>7)){let{animal:b}=g;r.name({sciName:rx[b.species],anchor:w=>w.copy(b.view.position).setY(b.view.position.y+b.length*.4+.1)});return}if(A){r.name({sciName:A.sciName,anchor:b=>b.copy(A.position).setY(A.position.y+A.radius*.75)});return}r.nothing();let S=performance.now();S-l<LC&&r.home(),l=S}let u=null;return n.addEventListener("pointerdown",f=>{u=f.isPrimary?{x:f.clientX,y:f.clientY,at:performance.now()}:null}),n.addEventListener("pointerup",f=>{if(!u)return;let d=Math.hypot(f.clientX-u.x,f.clientY-u.y),m=performance.now()-u.at;if(u=null,d>IC||m>PC)return;let _=n.getBoundingClientRect();h(f.clientX-_.left,f.clientY-_.top,_.width,_.height)}),{tap:h}}var DC=[[0,0,0,1,0,0],[0,1,0,1,1,0],[0,0,1,1,0,1],[0,1,1,1,1,1],[0,0,0,0,1,0],[1,0,0,1,1,0],[0,0,1,0,1,1],[1,0,1,1,1,1],[0,0,0,0,0,1],[1,0,0,1,0,1],[0,1,0,0,1,1],[1,1,0,1,1,1]];function OC(){let{cell:n,nx:t,ny:e,nz:i,origin:s,values:r,index:o}=Co,a=[],c=[],l=new Int32Array(r.length).fill(-1),h=(m,_,p)=>r[o(m,_,p)]<0;for(let m=0;m<i-1;m++)for(let _=0;_<e-1;_++)for(let p=0;p<t-1;p++){let g=0,x=0,A=0,S=0;for(let[b,w,R,y,T,C]of DC){let P=r[o(p+b,_+w,m+R)],N=r[o(p+y,_+T,m+C)];if(P<0==N<0)continue;let F=P/(P-N);g+=b+(y-b)*F,x+=w+(T-w)*F,A+=R+(C-R)*F,S++}S!==0&&(l[o(p,_,m)]=a.length/3,a.push(s.x+(p+g/S)*n,s.y+(_+x/S)*n,s.z+(m+A/S)*n))}let u=(m,_,p,g,x)=>{m<0||_<0||p<0||g<0||(x?c.push(m,p,_,m,g,p):c.push(m,_,p,m,p,g))},f=(m,_,p)=>l[o(m,_,p)];for(let m=1;m<i-1;m++)for(let _=1;_<e-1;_++)for(let p=1;p<t-1;p++){let g=h(p,_,m);g!==h(p+1,_,m)&&u(f(p,_-1,m-1),f(p,_,m-1),f(p,_,m),f(p,_-1,m),!g),g!==h(p,_+1,m)&&u(f(p-1,_,m-1),f(p-1,_,m),f(p,_,m),f(p,_,m-1),!g),g!==h(p,_,m+1)&&u(f(p-1,_-1,m),f(p,_-1,m),f(p,_,m),f(p-1,_,m),!g)}let d=new ce;return d.setAttribute("position",new kt(a,3)),d.setIndex(c),d.computeVertexNormals(),d}function UC(n){let t=n.attributes.position,e=n.attributes.normal,i=new Float32Array(t.count*3),s=new tt(11048058),r=new tt(7170876),o=new tt(9060210),a=new tt(12745366),c=new tt(3878952),l=new tt;for(let h=0;h<t.count;h++){let u=t.getX(h),f=t.getY(h),d=t.getZ(h),m=we(u*2.3,f*2.3,d*2.3+20),_=we(u*6+4,f*6,d*6),p=we(u*1.2+30,f*1.2,d*1.2);l.copy(s).lerp(r,Math.max(0,p-.55)*1.1);let g=Math.min(1,Math.max(0,(m-.5)*4));l.lerp(_>.58?a:o,g*.82);let x=ee(u+e.getX(h)*.35,f+e.getY(h)*.35,d+e.getZ(h)*.35),A=Math.min(1,Math.max(.12,(x+.02)/.3));l.lerp(c,(1-A)*.8).multiplyScalar(.75+_*.5),l.toArray(i,h*3)}n.setAttribute("color",new Ne(i,3))}var FC=je({glsl:`
    float rockGrain = valueNoise(vWorld * 14.0) * 0.4
      + valueNoise(vWorld * 31.0) * 0.35
      + valueNoise(vWorld * 83.0) * 0.25;
    float rockPores = smoothstep(0.2, 0.45, valueNoise(vWorld * 22.0));
    diffuseColor.rgb *= (0.5 + rockGrain * 1.1) * (0.62 + 0.38 * rockPores);

    // Relief is kept coarser than the colour: fine bumps turn to speckle at a distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float rockRelief = valueNoise(vWorld * 8.0) * 0.7 + valueNoise(vWorld * 19.0) * 0.3 * closeUp;
    relief = rockRelief * 0.07 + rockPores * 0.015 * closeUp;
  `}),BC=je({glsl:`
    // Detail finer than a pixel would only flicker, so it fades out with distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float fineGrain = mix(0.5, valueNoise(vWorld * 130.0), closeUp);
    float sandGrain = valueNoise(vWorld * 46.0) * 0.4 + fineGrain * 0.6;
    float sandPatch = valueNoise(vWorld * 5.0);
    diffuseColor.rgb *= 0.68 + sandGrain * 0.42 + sandPatch * 0.12;

    // Coral sand is not all one colour: darker grains and pale shell grit lie scattered in it.
    float grit = smoothstep(4.0, 1.2, length(vViewPosition));
    float darkGrains = smoothstep(0.73, 0.77, valueNoise(vWorld * 170.0 + 3.0)) * grit;
    float shellGrit = smoothstep(0.76, 0.8, valueNoise(vWorld * 135.0 + 11.0)) * grit;
    diffuseColor.rgb *= 1.0 - 0.26 * darkGrains;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.94, 0.88), shellGrit * 0.35);

    relief = valueNoise(vWorld * 7.0) * 0.02;
  `}),ly={fluorescence:0};function zC(){let n=OC();UC(n);let t=new Dt(n,Ke(FC,{roughness:.95,...ly}));return t.castShadow=!0,t.receiveShadow=!0,t}function kC(n){let t=pt.halfWidth*2-.04,e=pt.halfDepth*2-.04,i=new cn(t,e,70,60).rotateX(-Math.PI/2),s=i.attributes.position;for(let a=0;a<s.count;a++)s.setY(a,wn(s.getX(a),s.getZ(a)));i.computeVertexNormals(),Io(i,15129803);let r=new Dt(i,Ke(BC,{roughness:1,...ly}));r.receiveShadow=!0;let o=new Dt(new Sn(t,.3,e),ms(n,{color:12431514,roughness:1}));return o.position.y=.1,[r,o]}function hy(n,t=null){n.add(zC(),...kC(t))}var{halfWidth:mi,halfDepth:Fn,height:gi,waterLevel:uy,glassThickness:hn}=pt,Nr=-.1;function Wn(n,t,e,i){return new Dt(new Sn(n,t,e),i)}function fy(n,t){let e=document.createElement("canvas");e.width=e.height=128;let i=e.getContext("2d"),s=i.createRadialGradient(64,64,0,64,64,64);return s.addColorStop(0,n),s.addColorStop(1,t),i.fillStyle=s,i.fillRect(0,0,128,128),new jn(e)}function HC(){let n=new Ye({side:ke,depthWrite:!1,uniforms:Zi,vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uLight;
      varying vec3 vDirection;

      void main() {
        vec3 dir = normalize(vDirection);
        float wall = smoothstep(-0.3, 0.45, dir.y) * (1.0 - 0.5 * smoothstep(0.3, 1.0, dir.y));
        vec3 color = mix(vec3(0.045, 0.034, 0.028), vec3(0.20, 0.165, 0.14), wall);
        // Daylight falls from the left; the lamp throws blue up the wall behind the tank.
        color *= 0.8 + 0.35 * smoothstep(0.6, -0.9, dir.x);
        float spill = exp(-pow(length(vec2(dir.x * 1.4, dir.y - 0.28)) * 2.4, 2.0)) * step(dir.z, 0.0);
        color += vec3(0.02, 0.07, 0.13) * spill * uLight;
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `});return new Dt(new ds(45,32,16),n)}function VC(){let n=document.createElement("canvas");n.width=1024,n.height=512;let t=n.getContext("2d"),e=ln(5),i=4,s=n.height/i;for(let o=0;o<i;o++){let a=o*s;t.fillStyle=`hsl(${e.range(25,29)} 42% ${e.range(42,50)}%)`,t.fillRect(0,a,n.width,s),t.save(),t.beginPath(),t.rect(0,a,n.width,s),t.clip();let c=e.range(200,800),l=a+e.range(30,100);for(let h=0;h<52;h++){let u=a+h*2.6+e.range(0,2);t.strokeStyle=`hsla(${e.range(18,26)} 55% ${e.range(20,36)}% / ${e.range(.1,.38)})`,t.lineWidth=e.range(.5,2.2),t.beginPath();for(let f=0;f<=n.width;f+=16){let d=Math.exp(-(((f-c)/120)**2)),m=u>l?1:-1,_=d*m*20*Math.exp(-Math.abs(u-l)/40);t.lineTo(f,u+Math.sin(f*.006+o*2)*5+_)}t.stroke()}t.fillStyle="rgba(40, 18, 6, 0.75)",t.fillRect(0,a,n.width,2),t.restore()}let r=new jn(n);return r.colorSpace=ze,r.anisotropy=8,r.wrapS=r.wrapT=bi,r}function GC(n){let t=new ae,e=VC(),i=e.clone();i.repeat.set(1,.12);let s={roughness:.42,reflection:.55},r=Zs(n,{picture:e,relief:.5,...s}),o=Zs(n,{picture:i,...s}),a=Wn(12.5,.42,7.6,[o,o,r,r,o,o]);a.position.y=Nr-.21,a.receiveShadow=!0,t.add(a);for(let h of[3.2,-3.2]){let u=Wn(11.3,.75,.22,o);u.position.set(0,Nr-.8,h),t.add(u)}for(let h of[-5.6,5.6])for(let u of[-3.2,3.2]){let f=Wn(.5,9,.5,o);f.position.set(h,Nr-4.9,u),t.add(f)}let c=new Dt(new cn(mi*2+2.2,Fn*2+2.2),new tn({map:fy("rgba(0, 0, 0, 0.55)","rgba(0, 0, 0, 0)"),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=Nr+.004;let l=new Dt(new cn(mi*2+5,Fn*2+4.5),new tn({map:fy("rgba(70, 150, 230, 0.33)","rgba(70, 150, 230, 0)"),transparent:!0,depthWrite:!1,blending:Ha}));return l.rotation.x=-Math.PI/2,l.position.y=Nr+.006,t.add(c,l),t}function WC(n){let t=new Nn({color:14480108,roughness:.03,transparent:!0,opacity:.05,depthWrite:!1,envMap:n,envMapIntensity:1.15});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
        float glassAlpha = clamp(diffuseColor.a + dot(totalSpecular, vec3(0.3, 0.5, 0.2)), 0.0, 1.0);
        outgoingLight = (totalDiffuse * diffuseColor.a + totalSpecular) / max(glassAlpha, 1e-3);
        diffuseColor.a = glassAlpha;
        #include <opaque_fragment>
      `)},qs(t)}function XC(){let n=new Ye({side:Fe,uniforms:Zi,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uLight;
      varying vec2 vUv;
      void main() {
        vec3 blue = mix(vec3(0.004, 0.035, 0.085), vec3(0.015, 0.14, 0.30), smoothstep(0.0, 1.0, vUv.y));
        vec3 color = gl_FrontFacing ? blue * (0.35 + 0.65 * uLight) : vec3(0.012);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `}),t=new Dt(new cn(mi*2,gi),n);return t.position.set(0,gi/2,-(Fn+hn+.006)),t}function YC(n){let t=new ae,e=WC(n),i=(mi+hn)*2,s=[[i,hn,0,Fn+hn/2],[i,hn,0,-(Fn+hn/2)],[hn,Fn*2,mi+hn/2,0],[hn,Fn*2,-(mi+hn/2),0]];for(let[h,u,f,d]of s){let m=Wn(h,gi,u,e);m.position.set(f,gi/2,d),m.renderOrder=6,t.add(m)}let r=new tn({color:12578530,transparent:!0,opacity:.4,depthWrite:!1}),o=new tn({color:725267,transparent:!0,opacity:.45,depthWrite:!1}),a=new tn({color:13627391,transparent:!0,opacity:.35,depthWrite:!1}),c=(h,u,f,d,m,_,p=.02)=>{let g=Wn(h,p,u,_);g.position.set(f,d,m),g.renderOrder=7,t.add(g)};for(let h of[1,-1]){c(i,hn,0,gi,h*(Fn+hn/2),r),c(hn,Fn*2,h*(mi+hn/2),gi,0,r),c(mi*2,.012,0,uy,h*(Fn-.006),a,.014),c(.012,Fn*2,h*(mi-.006),uy,0,a,.014);for(let u of[1,-1])c(.03,.03,h*(mi-.015),gi/2,u*(Fn-.015),o,gi)}let l=Wn(i+.1,.07,(Fn+hn)*2+.1,ms(n,{color:1185046,roughness:.95}));return l.position.y=Nr+.035,t.add(l,XC()),t}function qC(n){let t=new ae,e=ms(n,{color:1842977,roughness:.35,metalness:.7,reflection:1}),i=new tn({color:new tt(1.6,1.8,2.2)}),s=gi+1,r=Wn(3.5,.11,1.05,e);r.position.set(0,s,0);let o=Wn(3.2,.02,.8,i);o.position.set(0,s-.06,0),t.add(r,o);let a=-(Fn+hn);for(let c of[-1.5,1.5]){let l=Wn(.06,1.15,.06,e);l.position.set(c,gi+.45,a);let h=Wn(.06,.06,Fn+.2,e);h.position.set(c,s,a/2-.05);let u=Wn(.2,.22,.22,e);u.position.set(c,gi-.05,a),t.add(l,h,u)}return{lamp:t,diffuser:i}}function ZC(n){let t=new ae,e=ms(n,{color:1382683,roughness:.5}),i=new Dt(new li(.17,.19,.3,24),e);i.rotation.z=Math.PI/2,i.position.x=.17;let s=new Dt(new li(.16,.16,.14,24),e);s.rotation.z=Math.PI/2,s.position.x=-hn-.07,t.add(i,s);for(let r of[.05,.1,.15]){let o=new Dt(new Da(r,.008,6,24),e);o.rotation.y=Math.PI/2,o.position.x=.33,t.add(o)}return t.position.set(-mi,4.2,-1.2),t}function jC(n){let t=new ae,e=ms(n,{color:15328991,roughness:.4,reflection:.5}),i=ms(n,{color:2369578,roughness:.5}),s=ms(n,{color:13208122,roughness:.2,reflection:1});Object.assign(s,{transparent:!0,opacity:.78});let r=Wn(.3,.4,.6,e);r.position.set(-.06,.25,0);let o=Wn(.16,.3,.4,i);o.position.set(-.02,-.08,0);let a=new Dt(new li(.19,.19,.34,28),s);a.rotation.z=Math.PI/2,a.position.set(.26,.25,0);let c=Wn(.3,.05,.1,i);c.position.set(0,-.19,0),a.add(c),t.add(r,o,a),t.position.set(-(mi+hn/2),gi,pn.feeder.z);let l=-1;return{object:t,turn(){l=0},update(h){l<0||(l+=h/2.2,a.rotation.x=Mr(Math.min(l,1))*ft,l>=1&&(l=-1))}}}function dy(n,t){let{lamp:e,diffuser:i}=qC(t),s=jC(t);return n.add(HC(),GC(t),YC(t),e,ZC(t),s.object),{tableTop:Nr,feeder:s,update(r){s.update(r);let o=Zi.uLight.value;i.color.setRGB(1.6*o,1.8*o,2.2*o)}}}var py=[3.02,1.85],KC=()=>new Promise(n=>setTimeout(n)),$C=()=>new Promise(n=>{requestAnimationFrame(n),setTimeout(n,100)});async function my(n,t,e){let i=new Uh({canvas:n,antialias:!0,powerPreference:"high-performance"});i.toneMapping=Va,i.shadowMap.enabled=!0,i.shadowMap.type=pr;let s=new hr,r=i_(n,i);oy(s);let o=[];async function a(R){let y=s.children.length,T=R();for(let C of s.children.slice(y))o.push({object:C,compiled:i.compileAsync(C,r.camera,s)});return await KC(),T}let c=t(),l=await a(()=>ax(i)),h=await a(()=>Yg(s));await a(()=>hy(s,l));let u=await a(()=>ry(s)),f=await a(()=>Zg(s)),d=ox(s);for(let R of c.animals)await a(()=>d.add(R));await a(()=>d.syncSpareShells(c.spareShells));let m=await a(()=>dx(s)),_=await a(()=>dy(s,l)),p=await a(()=>Jg(s,{home:new v(py[0],_.tableTop,py[1]),environment:l})),g=new v(-pt.halfWidth+.3,pt.height+.1,pn.feeder.z),x=R=>R.position.x>(pn.bottle.x+pn.feeder.x)/2?p.mouth:g;function A(){p.busy||p.pour(()=>{e.feed({...pn.bottle,delay:sc})||p.refuse()})}cy({canvas:n,camera:r.camera,getLife:t,bottleTarget:p.hitTarget,scenery:[...u.named,f.named],on:{bottle:A,name:e.name,nothing:()=>e.name(null),home:r.goHome}});let S=new v,b=0;async function w(){let R=new Set,y=T=>{let C=R.size;return T.traverse(({material:P})=>{for(let N of P?[P].flat():[])R.add(i.properties.get(N).currentProgram)}),R.size>C};for(let{object:T}of o)T.visible=!1;i.setViewport(0,0,4,4);for(let{object:T,compiled:C}of o)await C,T.visible=!0,i.render(s,r.camera),T.visible=!1,y(T)&&await $C();for(let{object:T}of o)T.visible=!0;i.shadowMap.autoUpdate=!1,r.resize()}return r.camera.updateMatrixWorld(),await w(),{debug:{renderer:i,scene:s,camera:r.camera,controls:r.controls},setTime:h.setTime,frame(R){let y=t();h.update(R),_.update(R),p.update(R),d.update(y,R),f.update(R,y),m.update(y.foods,x),r.update(R),r.watchFrameTime(R),i.shadowMap.needsUpdate=b++%2===0,i.render(s,r.camera)},feederTurns(){_.feeder.turn()},toScreen(R){return R(S).project(r.camera),S.z>1?null:[(S.x*.5+.5)*n.clientWidth,(.5-S.y*.5)*n.clientHeight]}}}function Eu(n,t,e){return Object.freeze(new v(n,t,e))}var ve=Eu(ei.x,ei.crownY,ei.z),vs=.5,JC=1.15;function bc(n){return n.distanceTo(ve)<JC}var gy=.2,Ms=Object.freeze({x:pt.halfWidth-gy,z:pt.halfDepth-gy}),QC=Object.freeze([...tc.map(n=>Object.freeze({x:n.x,z:n.z,radius:n.keepOut})),Object.freeze({x:ei.x,z:ei.z,radius:vs})]);function ii(n,t){for(let e of QC)if(Math.hypot(n-e.x,t-e.z)<e.radius)return!0;return!1}var $i=Object.freeze(tc.map(n=>{let t=qe(n.x,n.z,n.fromY??4);return Object.freeze({center:Eu(n.x,t+n.keepOut,n.z),radius:n.keepOut})}));function ys(n,t,e){return Eu(n,qe(n,t,e),t)}function _y(n){let t={};for(let[e,[i,s]]of Object.entries(n))ii(i,s)||(t[e]=Object.freeze({position:ys(i,s)}));return Object.freeze(t)}function Ip(n){let t=n.filter(([e,i])=>!ii(e,i));return Object.freeze(t.map(([e,i])=>ys(e,i)))}function Zo(n,t,e,i,s,r){return Object.freeze({position:Eu(n,t,e),outward:Object.freeze(new v(i,s,r).normalize())})}var si=Object.freeze({arch:Zo(-.5,1.72,-.3,.25,-.1,1),shelf:Zo(-.45,1.83,.17,.1,0,1),nook:Zo(-1.93,2.03,-.2,-.2,.1,1),back:Zo(-1.16,1.74,-1.13,.3,.1,-1),gate:Zo(-1.1,1.55,0,.5,0,1),gap:Zo(.45,1,-.67,-.2,.2,.8)}),Xn=ys(.15,1.02),Sc=ys(-.62,-.22),wu=Ip([[-.62,-.22],[-.5,-.06],[-.78,-.1],[-.7,-.38]]);function xy(n,t){return t.set(Sc.x-.08,Sc.y+.34+n*.2,Sc.z+.18)}var yy=ys(-1.46,-.23,2.55),Tu=_y({"pillar-foot":[-1,-.42],"shelf-tip":[0,-.05],"shelf-back":[-.45,-.75],"shelf-left":[-1.1,-.1],"shelf-lip":[-.3,0],"shelf-middle":[-.75,-.55]}),Ec=ys(.3,1.35),wc=Object.freeze({minX:-1.9,maxX:.85,minZ:1,maxZ:1.65}),Tc=_y({"left-foot":[-1.1,.55],"left-shoulder":[-1.3,.3],"front-stone":[-.35,.95],"right-foot":[.35,.3],"right-step":[.6,.25],"anemone-rock":[.56,.06]}),vy=Ip([[.2,.95],[.95,.95],[1.7,.95]]),My=Ip([[-2.2,1],[-2.22,-.4],[-1.9,-1.6]]),jo=Object.freeze([ys(-.95,1.45),ys(.55,1.5),ys(1.75,1.05)]),Sy=Object.freeze({clown:Object.freeze([]),gramma:Object.freeze(Object.keys(si)),firefish:Object.freeze([]),shrimp:Object.freeze(Object.keys(Tu)),hermit:Object.freeze(Object.keys(Tc))});var tI=Object.freeze({clown:Object.freeze({swims:!0,hosted:!0,cruise:.95,fleePace:3.6,tilt:0}),gramma:Object.freeze({swims:!0,hosted:!1,cruise:.95,fleePace:3.6,tilt:0}),firefish:Object.freeze({swims:!0,hosted:!1,cruise:.8,fleePace:5.5,tilt:.2}),shrimp:Object.freeze({swims:!1,hosted:!1,stride:.24,stepUp:.1,turnRate:2.4,carriage:.09,girth:.05,lurches:!1}),hermit:Object.freeze({swims:!1,hosted:!1,stride:.17,stepUp:.05,turnRate:1.5,carriage:.12,girth:.085,lurches:!0})}),by=Object.freeze(["bold","curious","social","active"]);function Ko(n,t,e,i,s,r,o){return Object.freeze({id:n,species:t,length:e,traits:Object.freeze(i),rest:s,start:Object.freeze(r),heading:o})}function Pp(n,t,e,i){return new v(n.x+t,n.y+e,n.z+i)}var Ss=Object.freeze([Ko("clown-female","clown",.8,{bold:.82,curious:.45,social:.6,active:.55},90,Pp(ve,.12,.2,.15),.4),Ko("clown-male","clown",.59,{bold:.5,curious:.75,social:.85,active:.8},58,Pp(ve,-.15,.26,.2),-.5),Ko("gramma","gramma",.6,{bold:.4,curious:.7,social:.3,active:.6},74,si.arch.position.clone(),.25),Ko("firefish","firefish",.63,{bold:.18,curious:.5,social:.5,active:.4},46,Pp(Xn,0,.55,.05),-.9),Ko("shrimp","shrimp",.5,{bold:.6,curious:.55,social:.9,active:.5},66,Sc.clone(),.3),Ko("hermit","hermit",.34,{bold:.7,curious:.85,social:.2,active:.35},82,Ec.clone(),-1.2)]),eI=4,nI=6,iI=5,sI=14,rI=1.1;function Ey(){return{position:new v,forward:new v(0,0,1),up:new v(0,1,0),velocity:new v,effort:0,alarm:0,display:0,picking:0,withdrawn:0}}function oI(){return{...Ey(),feeding:!1,resting:!1,posing:!1,shell:0,client:null}}function aI(){return{aim:new v,pace:1,gaze:new v,gazing:!1,hovering:!1,display:!1,posing:!1,picking:!1,feeding:!1,resting:!1,withdrawn:!1,outing:!1,client:null}}function wy(n){let{intent:t}=n;t.aim.copy(n.position),t.pace=1,t.gazing=!1,t.hovering=!1,t.display=!1,t.posing=!1,t.picking=!1,t.feeding=!1,t.resting=!1,t.withdrawn=!1,t.outing=!1,t.client=null}function Ty(n,t,e,i){let s={id:n.id,species:n.species,length:n.length,view:oI(),index:t,role:n,kind:tI[n.species],habits:i,mind:e,position:n.start.clone(),velocity:new v,forward:new v(Math.sin(n.heading),0,Math.cos(n.heading)),up:new v(0,1,0),effort:0,alarm:0,display:0,picking:0,withdrawn:0,before:Ey(),intent:aI(),activity:"home",goal:null,lastChoice:null,recentPlaces:[],blocked:!1,startled:0,dash:0,chase:{target:null,timeLeft:0,struck:!1},carrying:null,quarry:null,quarryFor:0,chewing:0,lastMealAt:-1/0,wasOut:!1,bitesThisOuting:0,motion:null};return Au(s),Ru(s,1),s}function Au(n){let{before:t}=n;t.position.copy(n.position),t.forward.copy(n.forward),t.up.copy(n.up),t.velocity.copy(n.velocity),t.effort=n.effort,t.alarm=n.alarm,t.display=n.display,t.picking=n.picking,t.withdrawn=n.withdrawn}function Ay(n,t){let{intent:e}=n,i=e.withdrawn?sI:rI;n.alarm=Math.max(0,n.alarm-t/eI),n.chewing=Math.max(0,n.chewing-t),n.display=ct(n.display,e.display?1:0,ne(nI,t)),n.picking=ct(n.picking,e.picking?1:0,ne(iI,t)),n.withdrawn=ct(n.withdrawn,e.withdrawn?1:0,ne(i,t))}function Ru(n,t){let{view:e,before:i,intent:s}=n;e.position.lerpVectors(i.position,n.position,t),e.velocity.lerpVectors(i.velocity,n.velocity,t),e.up.lerpVectors(i.up,n.up,t).normalize(),e.forward.lerpVectors(i.forward,n.forward,t).normalize(),e.effort=ct(i.effort,n.effort,t),e.alarm=ct(i.alarm,n.alarm,t),e.display=ct(i.display,n.display,t),e.picking=ct(i.picking,n.picking,t),e.withdrawn=ct(i.withdrawn,n.withdrawn,t),e.feeding=s.feeding||n.chewing>0,e.resting=s.resting,e.posing=s.posing,e.client=s.client?s.client.view.position:null}var cI=130,Ac=960,Ry=Object.freeze({digesting:.8,idle:.975}),lI=Object.freeze([Object.freeze({size:.045,rate:.07}),Object.freeze({size:.03,rate:.023})]),hI=.1;function Iy(n){return n.anemone.sinceMeal>=Ac}function Py(n){n.anemone.sinceMeal=0}function Cy(n,t){if(n.anemone.sinceMeal<cI)return Ry.digesting;let e=Ry.idle;for(let i of lI)e+=Math.sin(t*i.rate)*i.size;return e}function Ly(n){let t={openness:Cy(n,0)};return{view:t,digest(e){n.anemone.sinceMeal=Math.min(Ac,n.anemone.sinceMeal+e)},follow(e,i){t.openness=ct(t.openness,Cy(n,i),ne(hI,e))}}}var Dr=Object.freeze({fullness:38,rest:20,calm:45}),Ji=100,Ny=Object.freeze({down:.15,up:.25}),Dy=Object.freeze({min:.05,max:.98}),Lp=40,Np=5,uI=.9,fI=900,Oy=Object.freeze({pair:.92,neighbours:.35}),Uy=Object.freeze({pair:.8,neighbours:.12}),dI=.05,pI=.13,mI=.35,gI=.9,Fy=(n,t)=>n.species==="clown"&&t.species==="clown";function Dp(n,t){let e=n.traits[t];return{min:Math.max(Dy.min,e-Ny.down),max:Math.min(Dy.max,e+Ny.up)}}function Li(n,t,e){let{traits:i}=n.mind,{min:s,max:r}=Dp(n.role,t);i[t]=Rt(i[t]+e,s,r)}function $s(n,t,e=0,i=1){let{mind:s}=n;s.confidence=Rt(s.confidence+t,e,i)}function Or(n,t,e){let{places:i}=n.mind.memory;i[t]=Rt((i[t]??0)+e,0,Lp)}function Rc(n,t){return n.mind.memory.places[t]??0}function By(n,t,e,i){let{scares:s}=n.mind.memory;s.unshift({x:t,z:e,weight:i}),s.length=Math.min(s.length,Np)}function Op(n,t,e){let i=0;for(let s of n.mind.memory.scares){let r=Math.hypot(s.x-t,s.z-e);i+=s.weight*Rt(1-r/uI,0,1)}return i}function Up(n,t){let{scares:e}=n.mind.memory;for(let i=e.length-1;i>=0;i--)e[i].weight-=t/fI,e[i].weight<=0&&e.splice(i,1)}function Cu(n,t){return`${n}+${t}`}function zy(n,t){return n.index<t.index?Cu(n.id,t.id):Cu(t.id,n.id)}function ky(n,t){return Fy(n,t)?Oy.pair:Oy.neighbours}function Fp(n,t){return{min:Fy(n,t)?Uy.pair:Uy.neighbours,max:1}}function $o(n,t,e){return n.bonds[zy(t,e)]}function Qi(n,t,e,i){let s=zy(t,e),r=n.bonds[s],o=i>0?i*(1.05-r)*.8:i,{min:a,max:c}=Fp(t,e);n.bonds[s]=Rt(r+o,a,c)}function Jo(n,t){let{needs:e}=n.mind;e.fullness=Math.min(Ji,e.fullness+t)}function Cc(n,t){let{needs:e}=n.mind;e.calm=Rt(e.calm+t,Dr.calm,Ji)}function _I(n){return pI*(1.3-.6*n.mind.traits.active)}function Hy(n,t){let{needs:e}=n.mind,i=n.activity==="home"||n.activity==="nap";e.fullness=Math.max(Dr.fullness,e.fullness-dI*t),n.intent.resting||(e.rest=Math.max(Dr.rest,e.rest-_I(n)*t)),e.calm=Math.min(Ji,e.calm+(i?gI:mI)*t),Up(n,t)}var Bp=!0,xI=2,yI=.25,vI=.02,MI=.06,SI=.7,bI=2,Js=Object.freeze({tries:30,pickyTries:24,unease:.5,maxX:2.05,maxZ:1.7,rockClearance:.32,coralClearance:.25,anemoneClearance:.4}),EI=Object.freeze(new v(0,3.4,.9));function Se(n,t,e,i=null){return{kind:n,timeLeft:t,run:e,finish:i,client:null}}function Vy(n,t,e){n.goal||(n.goal=n.habits.plan(n,t));let{goal:i}=n;n.activity=i.kind,i.timeLeft-=e,n.blocked&&(i.timeLeft=Math.min(i.timeLeft,xI)),(i.run(e)===Bp||i.timeLeft<=0)&&n.goal===i&&(n.goal=null,i.finish&&i.finish())}function Iu(n){n.goal=null}function ts(n,t,e){let i=([c,l])=>Math.max(vI,l)*(c===n.lastChoice?yI:1),s=0;for(let c of e)s+=i(c);let r=t.random.next()*s,o=e[e.length-1];for(let c of e)if(r-=i(c),r<=0){o=c;break}let[a]=o;return n.lastChoice=a,a(n,t)}function Ur(n,t,e){let i=null,s=-1/0;for(let r in e){let{position:o}=e[r],a=n.recentPlaces.includes(r),c=Rc(n,r)*MI+t.random.next()-Op(n,o.x,o.z)-(a?SI:0);c>s&&(s=c,i=r)}return n.recentPlaces.unshift(i),n.recentPlaces.length=Math.min(n.recentPlaces.length,bI),i}function Ce(n,t){return n.position.distanceTo(n.intent.aim)<t}function Ni(n,t){let{position:e,intent:i}=n;return Math.hypot(i.aim.x-e.x,i.aim.z-e.z)<t}function bs(n,t,e,i){n.intent.gaze.set(t,e,i),n.intent.gazing=!0}function Qs(n,t){n.intent.gaze.copy(t).sub(n.position),n.intent.gazing=!0}function Ic(n,t,e,i,s){return{minX:n-e,maxX:n+e,minY:i,maxY:s,minZ:t-e,maxZ:t+e}}function zp(n,t){return{minX:-2,maxX:2,minY:n,maxY:t,minZ:-1.5,maxZ:1.6}}function wI(n,t){if(Math.abs(t.x)>Js.maxX||Math.abs(t.z)>Js.maxZ||ee(t.x,t.y,t.z)<Js.rockClearance)return!1;let e=vs+Js.anemoneClearance;if(!n.kind.hosted&&t.distanceTo(ve)<e)return!1;for(let i of $i)if(t.distanceTo(i.center)<i.radius+Js.coralClearance)return!1;return!0}function tr(n,t,e,i){let{random:s}=t;for(let r=0;r<Js.tries;r++)if(i.set(s.range(e.minX,e.maxX),s.range(e.minY,e.maxY),s.range(e.minZ,e.maxZ)),!(!wI(n,i)||Op(n,i.x,i.z)>Js.unease&&r<Js.pickyTries))return i;return i.copy(EI)}var Fr=24,TI=.28;function Gy(n){return n*kn.tankMinutesPerSecond/60}function kp(n){return n*60/kn.tankMinutesPerSecond}function Pc(n){return n.day-1+n.hour/Fr}function Hp(n,t){let e=(n.day-1)*Fr+n.hour+t,i=Math.floor(e/Fr)+1,s=i-n.day;return n.hour=e-(i-1)*Fr,n.day=i,s}function Lc(n,t){let e=0;for(let i of kn.mealTimes)i<=t&&e++;return(n-1)*kn.mealTimes.length+e}function Vp(n,t){for(let e of n){let i=e-t;if(i>0&&i<TI)return!0}return!1}var Gp=1,Wy=8,AI=20261224,Pu=4,RI=1.5,Wp=3,jy=1e9,CI=1e9,II=4,Ky=Fr-1e-4,Xy=Object.freeze({min:-(2**31),max:2**31-1}),Yy=1e4,$y=Ss.filter(n=>n.species==="clown").map(n=>n.id),Jy=Ss.flatMap((n,t)=>Ss.slice(t+1).map(e=>({key:Cu(n.id,e.id),first:n,second:e})));function PI(n){return{id:n.id,traits:{...n.traits},confidence:n.traits.bold,needs:{fullness:72,rest:n.rest,calm:88},memory:{places:{},scares:[],meals:0,feederSpot:null,keeperSpot:null,keeperHours:[],trust:.25}}}function Qy(){let n={};for(let{key:t,first:e,second:i}of Jy)n[t]=ky(e,i);return{version:Gp,seed:AI,day:1,hour:Wy,mealsServed:0,turn:$y[1],anemone:{sinceMeal:Ac},shells:{worn:0,spare:[1,2,3],wornSince:Wy/Fr-RI},bonds:n,animals:Ss.map(PI)}}function un(n){if(!n)throw new Error("damaged save")}var Di=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),LI=Object.freeze({number(n,t,e){return un(typeof n=="number"&&Number.isFinite(n)),Rt(n,t,e)},whole(n,t,e){return un(Number.isInteger(n)),Rt(n,t,e)}}),NI=Object.freeze({number:(n,t,e)=>Rt(Math.round(n*Yy)/Yy,t,e),whole:(n,t,e)=>Rt(n,t,e)});function qy(n,t){return n===null?null:(un(Di(n)),{x:t.number(n.x,-pt.halfWidth,pt.halfWidth),z:t.number(n.z,-pt.halfDepth,pt.halfDepth)})}function DI(n,t){return un(Di(n)),{x:t.number(n.x,-pt.halfWidth,pt.halfWidth),z:t.number(n.z,-pt.halfDepth,pt.halfDepth),weight:t.number(n.weight,0,II)}}function Zy(n,t,e,i){un(Array.isArray(n)&&n.length<=t);let s=[];for(let r=0;r<n.length;r++)s.push(e(n[r],i));return s}function OI(n,t,e){un(Di(n));let i={};for(let s of Sy[t.species])Object.hasOwn(n,s)&&(i[s]=e.number(n[s],0,Lp));return i}function UI(n,t,e){return un(Di(n)),{places:OI(n.places,t,e),scares:Zy(n.scares,Np,DI,e),meals:e.whole(n.meals,0,CI),feederSpot:qy(n.feederSpot,e),keeperSpot:qy(n.keeperSpot,e),keeperHours:Zy(n.keeperHours,Wp,i=>e.number(i,0,Ky),e),trust:e.number(n.trust,0,1)}}function FI(n,t,e){un(Di(n));let i={};for(let s of by){let{min:r,max:o}=Dp(t,s);i[s]=e.number(n[s],r,o)}return i}function BI(n,t){return un(Di(n)),{fullness:t.number(n.fullness,Dr.fullness,Ji),rest:t.number(n.rest,Dr.rest,Ji),calm:t.number(n.calm,Dr.calm,Ji)}}function zI(n,t,e){return un(Di(n)&&n.id===t.id),{id:t.id,traits:FI(n.traits,t,e),confidence:e.number(n.confidence,0,1),needs:BI(n.needs,e),memory:UI(n.memory,t,e)}}function kI(n,t){un(Di(n));let e={};for(let{key:i,first:s,second:r}of Jy){let{min:o,max:a}=Fp(s,r);e[i]=t.number(n[i],o,a)}return e}function HI(n,t,e){un(Di(n)),un(Array.isArray(n.spare)&&n.spare.length===Pu-1);let i=e.whole(n.worn,0,Pu-1),s=n.spare.map(r=>e.whole(r,0,Pu-1));return un(new Set([i,...s]).size===Pu),{worn:i,spare:s,wornSince:e.number(n.wornSince,-jy,t)}}function tv(n,t){un(Di(n)&&n.version===Gp),un(Di(n.anemone)),un($y.includes(n.turn)),un(Array.isArray(n.animals)&&n.animals.length===Ss.length);let e=t.whole(n.day,1,jy),i=t.number(n.hour,0,Ky);return{version:Gp,seed:t.whole(n.seed,Xy.min,Xy.max),day:e,hour:i,mealsServed:t.whole(n.mealsServed,0,Lc(e,i)),turn:n.turn,anemone:{sinceMeal:t.number(n.anemone.sinceMeal,0,Ac)},shells:HI(n.shells,Pc({day:e,hour:i}),t),bonds:kI(n.bonds,t),animals:Ss.map((s,r)=>zI(n.animals[r],s,t))}}function ev(n){try{return tv(n,LI)}catch{return null}}function nv(n){return tv(n,NI)}var iv=Object.freeze({min:2.2,max:4.5}),VI=.5,Xp=Object.freeze({calm:9,confidence:.006,bold:.001}),GI=.12,Lu=Object.freeze({pace:2.7,strike:.55,weight:2,grudge:.012}),Yp=Object.freeze({past:.6,overWalker:.3}),WI=1.6,XI=.85,YI=96,qp=Object.freeze({fullness:3.5,calm:1,chewTime:.6}),sv=Object.freeze({swimmer:1.9,walker:1.5}),rv=Object.freeze({fixed:.1,lengths:.45}),ov=Object.freeze({across:.14,up:.3}),av=Object.freeze({walker:3,swimmer:8}),qI=30,cv=Object.freeze({trust:.02,bold:.003}),ZI=1,jI=78,lv=Object.freeze({height:.25,reach:.3}),hv=new v;function Zp(n){return n.mind.needs.fullness<YI}function KI(n,t,e){let{mind:i,position:s}=n,r=i.traits.bold*.55+i.confidence*.35;return t.random.next()>e*(1.25-r)?!1:(n.startled=t.random.range(iv.min,iv.max)*(1.35-r),n.dash=VI,n.alarm=1,n.carrying&&(n.carrying.carrier=null,n.carrying=null),Iu(n),Cc(n,-Xp.calm*e),By(n,s.x,s.z,e),Li(n,"bold",-Xp.bold),n.species==="firefish"&&$s(n,-Xp.confidence,GI),!0)}function $I(n,t,e){if(n.startled<=0)return!1;n.startled-=e,n.activity="hide";let{intent:i}=n;return n.kind.swims?(n.habits.refuge(n,t,i.aim),i.pace=n.kind.fleePace):(i.pace=0,i.withdrawn=!0),!0}function JI(n,t,e){let{chase:i,intent:s,position:r}=n,{target:o}=i;if(!o)return!1;i.timeLeft-=e;let a=o.position.distanceTo(ve)>WI,c=r.distanceTo(ve)>XI;return i.timeLeft<0||a||c?(i.target=null,!1):(n.activity="chase",s.aim.copy(o.position),o.kind.swims?(hv.copy(o.position).sub(r).setLength(Yp.past),s.aim.add(hv)):s.aim.y+=Yp.overWalker,s.pace=Lu.pace,!i.struck&&r.distanceTo(s.aim)<Lu.strike+(o.kind.swims?Yp.past:0)&&(i.struck=!0,KI(o,t,Lu.weight),Qi(t.state,n,o,-Lu.grudge)),!0)}function QI(n,t){if(!n.carrying)return!1;let{intent:e}=n;return n.activity="feed-anemone",e.feeding=!0,e.aim.copy(ve),e.aim.y+=lv.height,e.pace=1,Ce(n,lv.reach)&&(n.carrying.eaten=!0,Py(t.state)),!0}function tP(n,t){let e=null,i=1/0;for(let s of t.food.pieces){if(s.delay>0||s.eaten||s.carrier||s.shunnedBy.includes(n)||!n.habits.wantsFlake(n,s,t))continue;let r=s.spot.distanceTo(n.position);r<i&&(e=s,i=r)}return e}function eP(n,t){let{position:e,length:i}=n;return n.kind.swims?t.spot.distanceTo(e)<rv.fixed+i*rv.lengths:Math.hypot(t.spot.x-e.x,t.spot.z-e.z)<ov.across&&t.spot.y-e.y<ov.up}function nP(n,t,e){return n.kind.swims?(n.quarryFor=n.quarry===t?n.quarryFor+e:0,n.quarry=t,n.blocked||n.quarryFor>av.swimmer):n.motion.stuckFor>av.walker}function iP(n,t){if(!n.kind.hosted||n.mind.needs.fullness<=jI||!Iy(t.state))return!1;for(let e of t.animals)if(e.carrying)return!1;return!0}function sP(n,t){let{memory:e}=n.mind;e.trust=Rt(e.trust+cv.trust,0,1),Li(n,"bold",cv.bold);let i=Math.round(t.state.hour*2)/2,s=e.keeperHours.includes(i),r=kn.mealTimes.some(o=>Math.abs(o-i)<ZI);s||r||(e.keeperHours.unshift(i),e.keeperHours.length=Math.min(e.keeperHours.length,Wp))}function rP(n,t,e){let{memory:i}=n.mind,s=t.source==="keeper",r={x:t.origin.x,z:t.origin.z};s?i.keeperSpot=r:i.feederSpot=r,e.time-n.lastMealAt>qI&&(i.meals+=1,s&&sP(n,e)),n.lastMealAt=e.time}function oP(n,t,e){if(n.intent.outing&&(n.bitesThisOuting+=1),iP(n,e)){n.carrying=t,t.carrier=n;return}t.eaten=!0,n.chewing=qp.chewTime,Jo(n,qp.fullness),Cc(n,qp.calm),rP(n,t,e)}function aP(n,t,e){if(!Zp(n))return!1;let i=tP(n,t);if(!i)return!1;let{intent:s,kind:r}=n;return n.activity="food",s.feeding=!0,s.aim.copy(i.spot),s.pace=r.swims?sv.swimmer:sv.walker,s.picking=!r.swims,s.outing=r.hosted&&!bc(i.spot),eP(n,i)?oP(n,i,t):nP(n,i,e)&&i.shunnedBy.push(n),!0}function uv(n,t,e){return $I(n,t,e)||JI(n,t,e)||QI(n,t)||aP(n,t,e)}var cP=30,lP=2,jp=Object.freeze({shortest:60,longest:150,travelTime:20}),fv=Object.freeze({far:.8,pace:.9}),hP=2,Nc=Object.freeze({z:pt.halfDepth-.38,spread:1.2,low:1.9,high:3.2}),Nu=Object.freeze({height:3.9,sway:.45,bob:.12,seconds:14}),Du=Object.freeze({maxX:1.6,minZ:-1,maxZ:1.2}),uP=2,fP=35,Qo=Object.freeze({patience:26,reach:.75,enough:8,worthIt:4,bond:.02,calm:10}),dP=.5,dv=vs+.4,Kp=Object.freeze({bond:.012,closeEnough:1.2,rockClearance:.15}),$p=new v;function ta(n){return n.goal!==null&&n.goal.kind==="nap"}function es(n,t){if(n.mind.needs.rest>=cP)return!1;let e=0;for(let i of t.animals)ta(i)&&e++;return e<lP}function ns(n,t,e,i){let{needs:s}=n.mind,r=t.random.range(jp.shortest,jp.longest),o=(Ji-s.rest)/r,a=n.kind.swims?Ce:Ni,c=!1,l=0;return Se("nap",r+jp.travelTime,h=>{let{intent:u}=n;return e(u),c=a(n,c?i*hP:i),c?(u.resting=!0,s.rest=Math.min(Ji,s.rest+o*h),l+=h,l>=r):(u.pace>0&&!a(n,fv.far)&&(u.pace=fv.pace),!1)})}function ea(n,t){let{random:e}=t,i=e.range(-Nc.spread,Nc.spread),s=e.range(Nc.low,Nc.high);return Se("keeper",e.range(7,12),()=>{let{intent:r,position:o}=n;r.aim.set(i+Math.sin(t.time*.7)*.12,s+Math.sin(t.time*1.1)*.06,Nc.z),r.pace=Ce(n,.5)?.3:.9,Ce(n,.4)&&bs(n,o.x*.4,0,1)})}function Br(n,t){let{memory:e}=n.mind,{hour:i}=t.state;return e.meals<=uP?null:e.feederSpot&&Vp(kn.mealTimes,i)?e.feederSpot:e.keeperSpot&&Vp(e.keeperHours,i)?e.keeperSpot:null}function na(n,t,e=Nu.height,i=null){let s=Br(n,t)??n.position,r=Rt(s.x,-Du.maxX,Du.maxX),o=Rt(s.z,Du.minZ,Du.maxZ),a=n.index*2.4;return Se("wait",Nu.seconds,()=>{let{intent:c}=n;c.aim.set(r+Math.sin(t.time*.5+a)*Nu.sway,e+Math.sin(t.time*.8+a)*Nu.bob,o),i&&c.aim.sub(i.center).clampLength(0,i.radius).add(i.center),c.pace=Ce(n,.4)?.4:.9})}function Ou(n){for(let t of n.animals)if(t.goal!==null&&t.goal.kind==="cleaning")return t;return null}function ia(n){let{shrimp:t}=n.cast,e=t.goal!==null&&t.goal.kind==="work"&&t.intent.display,i=n.time-n.station.lastVisit>fP;return e&&i&&Ou(n)===null}function sa(n,t){let{shrimp:e}=t.cast,i=xy(n.length,new v),s=0;return t.station.lastVisit=t.time,Se("cleaning",Qo.patience,r=>{let{intent:o,position:a}=n;return o.aim.copy(i),o.pace=Ce(n,.4)?.35:.85,Ce(n,.3)?(o.posing=!0,e.goal!==null&&e.goal.client===n&&e.position.distanceTo(a)<Qo.reach&&(s+=r),s>Qo.enough):!1},()=>{s<=Qo.worthIt||(Qi(t.state,n,e,Qo.bond),Cc(n,Qo.calm),Li(e,"social",.001))})}function Uu(n,t,e){let{position:i}=n;return ii(t.spot.x,t.spot.z)||Math.abs(t.spot.y-i.y)>dP?!1:t.spot.distanceTo(i)<e}function pP(n){$p.copy(n).sub(ve),!($p.length()>=dv)&&n.copy(ve).add($p.setLength(dv))}function Fu(n,t,e){let{random:i}=t,s=new v(i.range(-.5,.5),i.range(.05,.35),i.range(.2,.6));return Se("social",i.range(6,11),()=>{let{intent:r}=n;r.aim.copy(e.position).add(s),ee(r.aim.x,r.aim.y,r.aim.z)<Kp.rockClearance&&r.aim.copy(e.position),n.kind.hosted||pP(r.aim),r.pace=Ce(n,.4)?.35:.75,Ce(n,.6)&&Qs(n,e.position)},()=>{n.position.distanceTo(e.position)<Kp.closeEnough&&Qi(t.state,n,e,Kp.bond)})}var pv=Object.freeze({female:Object.freeze(new v(.08,.06,-.04)),male:Object.freeze(new v(-.14,.1,.1))}),ra=Object.freeze({halfX:.3,minY:.05,maxY:.3,minZ:-.22,maxZ:.34}),Dc=Object.freeze({radius:.68,height:.42,swell:.16,turnRate:.6}),mP=.8,Oc=Object.freeze({aside:.3,behind:.12,above:.08}),gP=.7,vv=Object.freeze(new v(0,.35,0).add(ve)),Mv=3,mv=Object.freeze({swimmer:1,walker:.85}),gv=Object.freeze({swimmer:.4,walker:.05}),_v=Object.freeze({female:1.2,male:.7}),_P=1.8,oa=(n,t)=>n===t.cast.clownFemale,Uc=(n,t)=>oa(n,t)?t.cast.clownMale:t.cast.clownFemale,Sv=(n,t)=>oa(n,t)?pv.female:pv.male,Fc=n=>bc(n.position),Bu=n=>n.intent.outing||!Fc(n);function xP(n,t){let e=Uc(n,t);return Fc(n)&&!Bu(e)&&!ta(e)}function yP(n,t){let e=Uc(n,t);return Bu(e)?!1:Zp(e)&&e.startled<=0?n.wasOut?n.bitesThisOuting<Mv:t.state.turn===n.id:!0}function zu(n,t){let{run:e}=t;return t.run=i=>(n.intent.outing=!0,n.bitesThisOuting>=Mv?Bp:e(i)),t}function bv(n){n.sub(ve).clampLength(0,mP).add(ve)}function vP(n,t){let{random:e}=t,i=oa(n,t)?0:.06,s=new v,r=0;return Se("home",e.range(8,15),o=>{let{intent:a}=n;a.aim.copy(ve).add(s),a.pace=.55,a.hovering=!0,r-=o,!(r>0&&!Ce(n,.1))&&(r=e.range(1.2,3),s.set(e.range(-ra.halfX,ra.halfX),e.range(ra.minY,ra.maxY)+i,e.range(ra.minZ,ra.maxZ)))})}function MP(n,t){let{random:e}=t,i=e.chance(.5)?1:-1,s=e.range(0,6);return Se("guard",e.range(9,14),r=>{let{intent:o}=n;s+=r*Dc.turnRate*i,o.aim.set(ve.x+Math.cos(s)*Dc.radius,ve.y+Dc.height+Math.sin(s*2)*Dc.swell,ve.z+Math.sin(s)*Dc.radius),o.pace=.8})}function SP(n,t){let e=Uc(n,t),i=t.random.chance(.5)?Oc.aside:-Oc.aside;return Se("social",t.random.range(8,13),()=>{let{intent:s}=n,{forward:r}=e;s.aim.copy(e.position),s.aim.x+=r.z*i-r.x*Oc.behind,s.aim.y+=Oc.above,s.aim.z+=-r.x*i-r.z*Oc.behind,bv(s.aim),s.pace=.9},()=>Qi(t.state,n,e,.004))}function bP(n,t){let e=Uc(n,t);return Se("social",t.random.range(4,6),()=>{let{intent:i}=n;i.aim.copy(e.position),i.aim.x+=.38,i.aim.y+=.02,i.aim.z+=.18,bv(i.aim),i.pace=.7,Ce(n,.35)&&(i.display=!0,Qs(n,e.position))},()=>Qi(t.state,n,e,.005))}function EP(n,t){let e=[tr(n,t,Ic(.3,.5,1.5,2.2,4.1),new v),tr(n,t,Ic(-.2,.6,1.3,1.7,3.9),new v),vv],i=0,s=Se("explore",24,()=>{let{intent:r}=n;return r.aim.copy(e[i]),r.pace=.85,Ce(n,.22)&&i++,i===e.length},()=>Li(n,"curious",.001));return zu(n,s)}function wP(n){return Se("return",12,()=>{let{intent:t}=n;return t.aim.copy(vv),t.pace=1.2,Ce(n,gP)})}function TP(n,t){let e=Sv(n,t);return ns(n,t,s=>{s.aim.copy(ve).add(e),s.pace=.3,s.hovering=!0},.25)}var AP=(n,t)=>zu(n,sa(n,t)),RP=(n,t)=>zu(n,ea(n,t)),CP=(n,t)=>zu(n,na(n,t));function IP(n,t){let{traits:e,needs:i,memory:s}=n.mind,r=Uc(n,t);if(!Fc(n))return wP(n);if(es(n,t)&&!ta(r)&&!Bu(r))return TP(n,t);let o=[[vP,3],[MP,oa(n,t)?3.4:1.3],[SP,1.2+e.social]];if(oa(n,t)||o.push([bP,.8]),xP(n,t)){let a=lt(50,85,i.calm);t.state.turn===n.id&&o.push([EP,(1.6+e.curious*2.4)*a]),ia(t)&&o.push([AP,.35]),s.trust>.4&&o.push([RP,s.trust*.9*a]),Br(n,t)&&o.push([CP,9])}return ts(n,t,o)}function PP(n,t,e){return e.copy(ve).add(Sv(n,t))}function LP(n,t,e){return bc(t.spot)||yP(n,e)}var Ev=Object.freeze({plan:IP,refuge:PP,wantsFlake:LP});function xv(n,t,e){let i=Bu(n);n.wasOut&&!i&&(e.turn=t.id,n.bitesThisOuting=0),n.wasOut=i;let s=n.intent.outing||n.startled>0||n.chase.target!==null,r=!Fc(n)&&!s,o=n.goal!==null&&(n.goal.kind==="return"||ta(n));r&&n.goal!==null&&!o&&Iu(n)}function wv(n){let{clownFemale:t,clownMale:e}=n.cast;xv(t,e,n.state),xv(e,t,n.state)}function NP(n){let t=n.kind.swims?mv.swimmer:mv.walker;return n.startled<=0&&n.position.distanceTo(ve)<t}function yv(n,t){if(!(Fc(n)&&!n.intent.outing&&!n.intent.feeding&&!ta(n)&&n.startled<=0&&n.chase.target===null))return;let i=oa(n,t)?_v.female:_v.male;for(let s of t.animals){if(s.kind.hosted||!NP(s))continue;let r=s.kind.swims?gv.swimmer:gv.walker,o=1.3-$o(t.state,n,s);if(t.random.chance(r*o*i)){n.chase.target=s,n.chase.timeLeft=_P,n.chase.struck=!1;return}}}function Tv(n){yv(n.cast.clownFemale,n),yv(n.cast.clownMale,n)}var aa=Object.freeze({max:.95,perQuietDay:.006,perTrip:.003,perHourAway:.001}),ku=Object.freeze({height:.42,withConfidence:.75,sway:.16,bob:.06}),Jp=Object.freeze({x:-.75,y:.12,z:.55}),Bc=Object.freeze({range:.6,rangeWithConfidence:1.5,low:1.1,high:1.5,highWithConfidence:2.2}),Av=Object.freeze(new v(0,.08,0).add(Xn)),Qp=Object.freeze(new v(-.15,0,1)),t0=Object.freeze({fixed:1,withConfidence:2.2,whenHungry:.9}),e0=Object.freeze({below:70,starved:40}),DP=2.1,Rv=n=>ku.height+n.mind.confidence*ku.withConfidence,Cv=n=>Bc.range+n.mind.confidence*Bc.rangeWithConfidence;function OP(n,t){let e=Rv(n),i=t.random.range(0,6);return Se("home",t.random.range(11,18),()=>{let{intent:s}=n;s.aim.set(Xn.x+Math.sin(t.time*.35+i)*ku.sway,Xn.y+e+Math.sin(t.time*.9)*ku.bob,Xn.z+.05),s.pace=.5,s.hovering=!0,s.display=!0,Ce(n,.3)&&bs(n,Jp.x,Jp.y,Jp.z)})}function UP(n,t){let{confidence:e}=n.mind,i=Bc.high+e*Bc.highWithConfidence,s=tr(n,t,Ic(Xn.x,Xn.z,Cv(n),Bc.low,i),new v),r=new v(Xn.x,Xn.y+Rv(n),Xn.z),o=!1;return Se("explore",18,()=>{let{intent:a}=n;return a.aim.copy(o?r:s),a.pace=o?1:.6,a.display=!0,Ce(n,.2)?o?!0:(o=!0,!1):!1},()=>{$s(n,aa.perTrip,0,aa.max),Li(n,"bold",.002)})}function FP(n,t){return ns(n,t,i=>{i.aim.copy(Av),i.pace=.5,i.hovering=!0,Ce(n,.3)&&bs(n,Qp.x,Qp.y,Qp.z)},.2)}var BP=(n,t)=>Fu(n,t,t.cast.gramma);function zP(n,t){let e={center:Xn,radius:Cv(n)};return na(n,t,DP,e)}function kP(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(es(n,t))return FP(n,t);let o=lt(50,85,i.calm),a=$o(t.state,n,t.cast.gramma),c=[[OP,3.6-r],[UP,(.7+r*2+e.curious*.6)*o],[BP,a*r*1.6*o]];return r>.4&&ia(t)&&c.push([sa,.5]),s.trust>.6&&r>.5&&c.push([ea,.5*o]),Br(n,t)&&c.push([zP,5]),ts(n,t,c)}function HP(n,t,e){return e.copy(Av)}function VP(n,t){let{confidence:e,needs:i}=n.mind,s=Rt((e0.below-i.fullness)/(e0.below-e0.starved),0,1),r=t0.fixed+e*t0.withConfidence+s*t0.whenHungry;return t.spot.distanceTo(Xn)<r}function GP(n){$s(n,aa.perQuietDay,0,aa.max)}function WP(n,t){$s(n,aa.perHourAway*t,0,aa.max)}var Iv=Object.freeze({plan:kP,refuge:HP,wantsFlake:VP,newDay:GP,whileAway:WP});var n0=Object.freeze({reach:.18,withConfidence:.4,rate:.9}),Pv=3,XP=.02,Lv=Object.freeze({fixed:2.6,withConfidence:1.5});function YP(n,t){let e=Ur(n,t,si),{position:i,outward:s}=si[e],r=n0.reach+n.mind.confidence*n0.withConfidence,o=0;return Se("home",t.random.range(12,20),a=>{let{intent:c}=n;o+=a;let l=Math.max(0,Math.sin(o*n0.rate-1))*r;c.aim.copy(i).addScaledVector(s,l),c.pace=Ce(n,.6)?.5:.85,c.hovering=!0,n.position.distanceTo(i)<.7&&bs(n,s.x,s.y,s.z)},()=>Or(n,e,1))}function qP(n,t){let e=[];for(let s=0;s<Pv;s++)e.push(Ur(n,t,si));let i=0;return Se("explore",28,()=>{let{intent:s}=n;return s.aim.copy(si[e[i]].position),s.pace=.8,s.hovering=Ce(n,.6),Ce(n,.22)?(Or(n,e[i],.4),i++,i===Pv):!1},()=>Li(n,"curious",.001))}function ZP(n,t){let e=[tr(n,t,zp(2.7,4.2),new v),tr(n,t,zp(2.4,4.4),new v)],i=0;return Se("explore",18,()=>{let{intent:s}=n;return s.aim.copy(e[i]),s.pace=.75,Ce(n,.22)&&i++,i===e.length},()=>$s(n,.003))}function jP(n){let t="arch",e=0;for(let i in si){let s=Rc(n,i);s>e&&(e=s,t=i)}return si[t]}function KP(n,t){let e=jP(n);return ns(n,t,s=>{s.aim.copy(e.position),s.pace=.3,s.hovering=!0},.25)}var $P=(n,t)=>Fu(n,t,t.cast.firefish);function JP(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(es(n,t))return KP(n,t);let o=lt(50,85,i.calm),a=[[YP,3.4-e.active],[qP,1+e.curious*1.8],[ZP,(.5+r*1.8)*o],[$P,.3+$o(t.state,n,t.cast.firefish)]];return ia(t)&&a.push([sa,.9]),s.trust>.45&&a.push([ea,s.trust*.8*o]),Br(n,t)&&a.push([na,8]),ts(n,t,a)}function QP(n,t,e){let i=si.arch,s=1/0;for(let r in si){let o=si[r],a=o.position.distanceTo(n.position)-Rc(n,r)*XP;a<s&&(s=a,i=o)}return e.copy(i.position)}function tL(n,t){let e=Lv.fixed+n.mind.confidence*Lv.withConfidence;return t.spot.distanceTo(n.position)<e}var Nv=Object.freeze({plan:JP,refuge:QP,wantsFlake:tL});var i0=Object.freeze({reached:.12,minLinger:1,maxLinger:4}),eL=.85,Dv=Object.freeze({spots:3,tries:12}),Ov=2,nL=1.8,er=Object.freeze({beside:Object.freeze({x:.17,z:.1}),arrived:.16,inspectTime:5,swapAfter:.6,outAfter:1.2}),iL=3;function Hu(n,t,e,i,s,r,o=null,a=null){let{random:c}=t,l=0,h=-1;return Se(e,i,u=>{let{intent:f}=n;return f.picking=r,l===s.length?(f.pace=0,h-=u,h<0):(f.aim.copy(s[l]),f.pace=eL,Ni(n,i0.reached)&&(o&&o(l),l++,l===s.length&&(h=c.range(i0.minLinger,i0.maxLinger))),!1)},a)}function Uv(n,t){let e=t[0],i=t[t.length-1],{position:s}=n;return s.distanceTo(e)<=s.distanceTo(i)?t:[...t].reverse()}function sL(n){for(let t=0;t<Dv.tries;t++){let e=n.range(wc.minX,wc.maxX),i=n.range(wc.minZ,wc.maxZ);if(!ii(e,i))return new v(e,Ec.y,i)}return Ec}function rL(n,t){let e=[];for(let i=0;i<Dv.spots;i++)e.push(sL(t.random));return Hu(n,t,"food",40,e,!0,null,()=>Jo(n,5))}function oL(n,t){let e=[];for(let r=0;r<Ov;r++)e.push(Ur(n,t,Tc));let i=e.map(r=>Tc[r].position);return Hu(n,t,"explore",40,i,!1,r=>Or(n,e[r],.5))}function aL(n,t){let e=Uv(n,vy);return Hu(n,t,"explore",60,e,!1)}function cL(n,t){let e=Uv(n,My);return Hu(n,t,"explore",70,e,!1)}function Fv(){let n=[];for(let t=0;t<jo.length;t++){let e=jo[t];ii(e.x+er.beside.x,e.z+er.beside.z)||n.push(t)}return n}function lL(n){return Pc(n)-n.shells.wornSince>nL}function hL(n,t){let{shells:e}=t.state,i=t.random.pick(Fv()),s=jo[i],r=0,o=0,a=!1;return Se("home",70,c=>{let{intent:l}=n;if(l.aim.set(s.x+er.beside.x,s.y,s.z+er.beside.z),l.pace=.95,!Ni(n,er.arrived))return!1;if(l.pace=0,Qs(n,s),r<er.inspectTime)return r+=c,l.picking=!0,!1;if(l.withdrawn=!0,o+=c,!a&&o>er.swapAfter){a=!0;let h=e.worn;e.worn=e.spare[i],e.spare[i]=h,e.wornSince=Pc(t.state)}return o>er.outAfter})}function uL(n,t){return ns(n,t,i=>{i.pace=0,i.withdrawn=!0},.1)}function fL(n,t){let{traits:e,needs:i}=n.mind;if(es(n,t))return uL(n,t);let s=(70-i.fullness)*.03,r=[[rL,3+s],[aL,.9],[cL,.7]];return Object.keys(Tc).length>=Ov&&r.push([oL,1+e.curious*1.4]),lL(t.state)&&Fv().length>0&&r.push([hL,14]),ts(n,t,r)}function dL(n,t){return Uu(n,t,iL)}var Bv=Object.freeze({plan:fL,wantsFlake:dL});var zv=Object.freeze({arrived:.05,inPlace:.12}),kv=Object.freeze({x:.25,z:1}),Es=Object.freeze({radius:.14,arrived:.05,minPick:1.5,maxPick:3.5}),s0=Object.freeze({seconds:11,near:.5,creep:.15}),pL=1.7,Hv=.2;function Vv(n,t){let{random:e,station:i}=t;i.perch=(i.perch+1+Math.floor(e.next()*(wu.length-1)))%wu.length;let s=wu[i.perch];return Se("work",e.range(14,24),()=>{let{intent:r}=n;if(r.aim.copy(s),r.pace=Ni(n,zv.arrived)?0:.9,!Ni(n,zv.inPlace))return!1;r.display=!0,bs(n,kv.x,0,kv.z);let o=Ou(t);return o!==null&&o.intent.posing})}function mL(n,t,e){let i=Se("work",s0.seconds,()=>{let{intent:s}=n;return s.aim.copy(e.position),s.pace=Ni(n,s0.near)?s0.creep:1,s.display=!0,s.client=e,Qs(n,e.position),e.goal===null||e.goal.kind!=="cleaning"});return i.client=e,i}function gL(n,t,e){e.set(n.x+t.range(-Es.radius,Es.radius),n.y,n.z+t.range(-Es.radius,Es.radius)),ii(e.x,e.z)&&e.copy(n)}function _L(n,t){let{random:e}=t,i=Ur(n,t,Tu),s=Tu[i].position,r=s.clone(),o=e.range(Es.minPick,Es.maxPick),a=0;return Se("food",e.range(14,22),c=>{let{intent:l}=n;l.aim.copy(r),l.pace=.8,l.picking=!0,Ni(n,Es.arrived)&&(a+=c,!(a<o)&&(a=0,o=e.range(Es.minPick,Es.maxPick),gL(s,e,r)))},()=>{Jo(n,4),Or(n,i,.5)})}function xL(n,t){return ns(n,t,i=>{i.aim.copy(yy),i.pace=Ni(n,Hv)?0:.6},Hv)}function yL(n,t){let{traits:e,needs:i}=n.mind,s=Ou(t);if(s!==null)return s.intent.posing?mL(n,t,s):Vv(n,t);if(es(n,t))return xL(n,t);let r=(70-i.fullness)*.03;return ts(n,t,[[Vv,3+e.social],[_L,1.4+e.active+r]])}function vL(n,t){return Uu(n,t,pL)}var Gv=Object.freeze({plan:yL,wantsFlake:vL});var ML=120,SL=Object.freeze({keeper:20,feeder:18}),bL=24,EL=.42,wL=.12,Xv=.2,TL=.05,AL=.16,Wv=.25,Vu=Object.freeze({rate:2.3,slide:.06,brake:.3}),RL=.22,CL=1.3,IL=.02,PL=.6,LL=.55,Gu=pt.halfWidth-Xv,Wu=pt.halfDepth-Xv,r0=new v;function NL(n,t,e,i,s){let r=n.range(0,ft),o=EL*Math.sqrt(n.next()),a=new v(Rt(t+Math.cos(r)*o,-Gu,Gu),pt.waterLevel-TL,Rt(e+Math.sin(r)*o,-Wu,Wu));return{position:a.clone(),age:0,delay:i,tumble:n.range(0,ft),lying:0,look:n.next(),spot:a,lastSpot:a.clone(),sinkRate:AL*n.range(1-Wv,1+Wv),phase:n.range(0,ft),source:s,origin:Object.freeze({x:t,z:e}),settled:!1,shunnedBy:[],carrier:null,eaten:!1}}function DL(n,t,e){let{spot:i,phase:s}=n,r=Math.sin(n.age*Vu.rate+s),o=RL*Xs.flow;i.x+=(Math.sin(e*.5+s)*o+Math.cos(s*3)*r*Vu.slide)*t,i.z+=(Math.cos(e*.6+s)*o+Math.sin(s*3)*r*Vu.slide)*t,i.x=Rt(i.x,-Gu,Gu),i.z=Rt(i.z,-Wu,Wu),i.y-=n.sinkRate*(1-Vu.brake*Math.abs(r))*t,n.tumble+=CL*t;let a=qe(i.x,i.z,i.y+.1)+IL;i.y<=a&&(i.y=a,n.settled=!0),OL(n)}function OL(n){let{spot:t}=n;for(let e of $i){r0.copy(t).sub(e.center);let i=r0.length();if(!(i>=e.radius)){t.copy(e.center).addScaledVector(r0,e.radius/Math.max(i,1e-6)),n.settled=!0;return}}}function UL(n){let{carrier:t}=n;n.spot.copy(t.position).addScaledVector(t.forward,t.length*LL)}function Yv(n){let t=[];return{pieces:t,isPlentiful:()=>t.length>bL,drop(e,i,s,r){for(let o=0;o<SL[r];o++){let a=(o+n.next())*wL;t.push(NL(n,e,i,s+a,r))}},remember(){for(let e of t)e.lastSpot.copy(e.spot)},step(e,i){for(let s=t.length-1;s>=0;s--){let r=t[s];if(r.delay>0){r.delay=Math.max(0,r.delay-e);continue}r.age+=e,r.carrier?UL(r):r.settled?r.lying=Math.min(1,r.lying+e/PL):DL(r,e,i),(r.eaten||r.age>ML)&&(r.carrier&&(r.carrier.carrying=null),t.splice(s,1))}},refreshView(e){for(let i of t)i.position.lerpVectors(i.lastSpot,i.spot,e)}}}var FL=1,qv=6,BL=.006,Zv=n=>n.startled<=0&&n.chase.target===null;function jv(n){let t=n.length,e=new Float32Array(t*t);return function(s,r){for(let o=0;o<t;o++)for(let a=o+1;a<t;a++){let c=n[o],l=n[a];if(!(Zv(c)&&Zv(l)&&c.position.distanceTo(l.position)<FL))continue;let u=o*t+a;e[u]+=r,!(e[u]<qv)&&(e[u]-=qv,Qi(s,c,l,BL))}}}var Le=(n,t,e,i)=>Object.freeze({at:n,above:t,below:e,aside:i}),Kv=Object.freeze({clown:Object.freeze([Le(.4,.03,.03,.03),Le(.35,.15,.14,.08),Le(.2,.22,.2,.09),Le(0,.23,.2,.09),Le(-.2,.2,.19,.075),Le(-.36,.15,.15,.06),Le(-.47,.12,.12,.05),Le(-.56,.11,.11,.04)]),gramma:Object.freeze([Le(.4,.03,.03,.03),Le(.35,.09,.09,.055),Le(.2,.13,.14,.065),Le(0,.145,.145,.065),Le(-.2,.135,.135,.055),Le(-.36,.11,.11,.045),Le(-.47,.12,.12,.04),Le(-.57,.15,.15,.03)]),firefish:Object.freeze([Le(.4,.03,.03,.03),Le(.35,.08,.08,.052),Le(.2,.09,.1,.052),Le(0,.11,.11,.05),Le(-.2,.105,.105,.045),Le(-.36,.09,.09,.045),Le(-.47,.09,.09,.04),Le(-.57,.09,.09,.03)])}),zL=.09,kL=Object.freeze([Object.freeze([0,1]),Object.freeze([0,-1]),Object.freeze([1,0]),Object.freeze([-1,0])]),$v=.02,HL=12,o0=Object.freeze({turning:5,sliding:3}),VL=.4,GL=.8,WL=2.2,zr=.04,qu=new v,a0=new v,c0=new v,Xu=new v,Bn=new v,Yu=new v;function nr(n,t,e,i){let s=Math.min(ee(n,t,e),pt.halfWidth-Math.abs(n),pt.halfDepth-Math.abs(e),pt.waterLevel-t);t<GL&&(s=Math.min(s,t-wn(n,e)));for(let{center:r,radius:o}of $i)s=Math.min(s,Math.hypot(n-r.x,t-r.y,e-r.z)-o);if(!i){let{x:r,y:o,z:a}=ve;s=Math.min(s,Math.hypot(n-r,t-o,e-a)-vs)}return s}function XL({x:n,y:t,z:e},i,s){s.set(nr(n+zr,t,e,i)-nr(n-zr,t,e,i),nr(n,t+zr,e,i)-nr(n,t-zr,e,i),nr(n,t,e+zr,i)-nr(n,t,e-zr,i)).divideScalar(2*zr);let r=s.length();return s.normalize(),Math.max(r,1)}function Jv(n,t){let e=Math.cos(t);qu.set(Math.sin(n)*e,Math.sin(t),Math.cos(n)*e),a0.set(-Math.sin(n)*Math.sin(t),e,-Math.cos(n)*Math.sin(t)),c0.set(Math.cos(n),0,-Math.sin(n))}function YL(n,t,e){let{position:i,length:s,motion:r}=n,{hosted:o}=n.kind,a=$v-nr(Bn.x,Bn.y,Bn.z,o);if(a<=0)return!1;let c=XL(Bn,o,Yu),l=e?t.at*HL:0,h=a/c/(1+l*t.at);return i.addScaledVector(Yu,h),r.yaw+=Yu.dot(c0)*l*h/s,r.pitch+=Yu.dot(a0)*l*h/s,!0}function Qv(n){let{position:t,length:e,motion:i}=n,{hosted:s}=n.kind,r=i.yaw;for(let o=0;o<o0.turning+o0.sliding;o++){let a=!1;Jv(i.yaw,i.pitch);for(let c of Kv[n.species]){Xu.copy(t).addScaledVector(qu,c.at*e);let l=Math.max(c.above,c.below,c.aside)*e+$v;if(!(nr(Xu.x,Xu.y,Xu.z,s)>l*WL))for(let[h,u]of kL)Bn.copy(t).addScaledVector(qu,c.at*e).addScaledVector(c0,h*c.aside*e).addScaledVector(a0,u*(u>0?c.above:c.below)*e),YL(n,c,o<o0.turning)&&(a=!0)}if(!a)break}(i.yaw-r)*i.yawRate<0&&(i.yawRate*=VL)}function t1(n,t,e){let{position:i,length:s,motion:r}=n,o=1/0;Jv(r.yaw,r.pitch);for(let c of Kv[n.species]){Bn.copy(i).addScaledVector(qu,c.at*s);let l=ee(Bn.x,Bn.y,Bn.z)-c.aside*s;l>=o||(o=l,e.copy(Bn))}Bn.copy(n.velocity).setLength(s*t),Bn.add(i);let a=ee(Bn.x,Bn.y,Bn.z)-zL*s;return Math.min(o,a)}var Ts=.25,l0=Object.freeze({rock:.1,coral:.08,sand:.06}),h0=Object.freeze({rock:.05,coral:0,spacing:.1}),e1=.18,qL=12,is=Math.ceil(pt.halfWidth*2/Ts),ws=Math.ceil(pt.waterLevel/Ts),ju=Math.ceil(pt.halfDepth*2/Ts),Ku=is*ws*ju,_i=is,Oi=is*ws,Zu=-1,c1=n=>-pt.halfWidth+(n+.5)*Ts,l1=n=>(n+.5)*Ts,h1=n=>-pt.halfDepth+(n+.5)*Ts,n1=n=>Math.min(Math.max(Math.floor((n+pt.halfWidth)/Ts),0),is-1),i1=n=>Math.min(Math.max(Math.floor(n/Ts),0),ws-1),s1=n=>Math.min(Math.max(Math.floor((n+pt.halfDepth)/Ts),0),ju-1);function u1(n,t,e,i){for(let s of $i){let r=s.radius+i,o=n-s.center.x,a=t-s.center.y,c=e-s.center.z;if(o*o+a*a+c*c<r*r)return!0}return!1}function ZL(n,t,e){return t>pt.waterLevel||t<wn(n,e)+l0.sand?!1:ee(n,t,e)>l0.rock&&!u1(n,t,e,l0.coral)}var jL=(()=>{let n=new Uint8Array(Ku);for(let t=0;t<ju;t++)for(let e=0;e<ws;e++)for(let i=0;i<is;i++){let s=ZL(c1(i),l1(e),h1(t));n[i+_i*e+Oi*t]=s?1:0}return n})(),ri=new Int16Array(Ku),f0=new Int32Array(Ku),u0=new Int32Array(Ku),r1=new v,d0=0;function p0(n,t){let e=n.distanceTo(t),i=Math.ceil(e/h0.spacing);for(let s=1;s<i;s++){let r=s/i*e;if(r<e1||e-r<e1)continue;let o=s/i,a=n.x+(t.x-n.x)*o,c=n.y+(t.y-n.y)*o,l=n.z+(t.z-n.z)*o;if(ee(a,c,l)<h0.rock||u1(a,c,l,h0.coral))return!1}return!0}function ca(n,t,e){ri[n]!==Zu||jL[n]===0&&n!==e||(ri[n]=t,f0[d0++]=n)}function KL(n,t){ri.fill(Zu),ri[n]=0,f0[0]=n,d0=1;for(let e=0;e<d0&&ri[t]===Zu;e++){let i=f0[e],s=ri[i]+1,r=i%is,o=Math.floor(i/_i)%ws,a=Math.floor(i/Oi);r>0&&ca(i-1,s,t),r<is-1&&ca(i+1,s,t),o>0&&ca(i-_i,s,t),o<ws-1&&ca(i+_i,s,t),a>0&&ca(i-Oi,s,t),a<ju-1&&ca(i+Oi,s,t)}return ri[t]!==Zu}function o1(n){let t=ri[n]-1,e=n%is,i=Math.floor(n/_i)%ws,s=Math.floor(n/Oi);return e>0&&ri[n-1]===t?n-1:e<is-1&&ri[n+1]===t?n+1:i>0&&ri[n-_i]===t?n-_i:i<ws-1&&ri[n+_i]===t?n+_i:s>0&&ri[n-Oi]===t?n-Oi:n+Oi}function a1(n,t){return t.set(c1(n%is),l1(Math.floor(n/_i)%ws),h1(Math.floor(n/Oi)))}function f1(n,t,e){let i=n1(n.x)+_i*i1(n.y)+Oi*s1(n.z),s=n1(t.x)+_i*i1(t.y)+Oi*s1(t.z);if(i===s)return e.copy(t),!0;if(!KL(s,i))return!1;let r=0;for(let a=o1(i);a!==s;a=o1(a))u0[r++]=a;if(r===0)return e.copy(t),!0;let o=Math.max(1,Math.ceil(r/qL));for(let a=r-1;a>0;a-=o)if(p0(n,a1(u0[a],r1)))return e.copy(r1),!0;return a1(u0[0],e),!0}var $L=1.15,JL=.02,QL=1.6,tN=5,d1=Object.freeze({relaxed:2.4,hurried:6}),eN=1.2,p1=Object.freeze({below:.3,above:.8}),m1=Object.freeze({from:.6,fully:1.6}),m0=Object.freeze({checkEvery:.25,aimShift:.3,reached:.2}),nN=.35,iN=.85,sN=.25,g1=Object.freeze({min:.25,max:.4}),_1=Object.freeze({min:.5,max:1.5}),rN=.15,x1=Object.freeze({relaxed:Object.freeze({push:1.6,glide:.5}),hurried:Object.freeze({push:1.15,glide:.95})}),oN=Object.freeze({push:7,glide:1.6}),aN=Object.freeze({push:18,glide:2.5}),cN=.2,g0=Object.freeze({relaxed:4,hurried:7,startled:12}),lN=16,_0=Object.freeze({relaxed:2.8,hurried:5,startled:14}),$u=Object.freeze({below:.15,above:.6}),hN=.55,y1=.58,uN=.6,fN=3,v1=2,x0=Object.freeze({follow:.4,limit:.3}),dN=.3,M1=Object.freeze({reach:.12,rate:.45}),pN=.05,mN=.3,y0=Object.freeze({open:.2,snug:.05,extra:.03}),gN=.5,S1=Object.freeze({lengths:.25,extra:.05}),b1=vs+.25,E1=Object.freeze({neighbours:.6,pair:.36}),w1=Object.freeze({fixed:.16,lengths:.35}),_N=.3,v0=Object.freeze({fixed:.1,lengths:.2,snug:.05}),Ju=4,Je=new v,As=new v,Qu=new v,tf=new v,T1=n=>n-ft*Math.round(n/ft);function A1(n,t){return{drive:new v,travelling:0,way:{direct:!0,point:new v,aim:new v,checkIn:0},yaw:n,pitch:0,yawRate:0,pushing:!1,strokeTime:0,surge:1,power:0,driftPhase:t*17.3}}function R1({motion:n,forward:t,velocity:e}){n.drive.copy(e),n.yaw=Math.atan2(t.x,t.z),n.pitch=0,n.yawRate=0}function C1(n,t,e){let{motion:i,intent:s,position:r,velocity:o,length:a}=n,c=Rt((s.pace-1)/eN,0,1),l=s.hovering||n.startled>0;yN(n,t,l,e),i.drive.lerp(Je,ne(ct(d1.relaxed,d1.hurried,c),e)),n.dash=Math.max(0,n.dash-e);let{drive:h}=i,u=Math.hypot(h.x,h.z),f=s.gazing&&h.length()<hN*a,d=lt(p1.below*a,p1.above*a,u),m=f?0:Math.max(d,i.travelling);TN(i,t.random,c,e),AN(n,f,c,e);let _=Math.sin(i.yaw),p=Math.cos(i.yaw),g=Math.max(h.x*_+h.z*p,u*sN),x=Math.min(1,nN*a/Math.max(u,1e-9)),A=m*iN,S=ct(1,i.surge,m);o.set(ct(h.x*x,_*g,A)*S,h.y,ct(h.z*x,p*g,A)*S),r.addScaledVector(o,e),Qv(n);let b=Math.cos(i.pitch);n.forward.set(Math.sin(i.yaw)*b,Math.sin(i.pitch),Math.cos(i.yaw)*b),n.effort=i.power*ct(cN,1,Math.max(m,c))}function xN(n,t){let{intent:e,position:i}=n,{way:s}=n.motion;s.checkIn-=t;let r=s.aim.distanceTo(e.aim)>m0.aimShift,o=!s.direct&&i.distanceTo(s.point)<m0.reached;if(s.checkIn>0&&!r&&!o)return;if(s.checkIn=m0.checkEvery,s.aim.copy(e.aim),p0(i,e.aim)){s.direct=!0,n.blocked=!1;return}let a=f1(i,e.aim,s.point);s.direct=!a,n.blocked=!a}function yN(n,t,e,i){let{motion:s,intent:r,position:o,length:a}=n,c=n.kind.cruise*a,l=c*$L*r.pace+JL,h=Math.max(l,mN);xN(n,i),s.way.direct?(Je.copy(r.aim),r.hovering&&vN(Je,n,t.time)):Je.copy(s.way.point),Je.sub(o);let u=s.way.direct?Je.length():o.distanceTo(r.aim);s.travelling=lt(m1.from*a,m1.fully*a,u),Je.setLength(Math.min(l,u*QL)),n.dash>0&&Je.setLength(c*tN),Je.x+=Math.sin(t.time*.37+o.z)*pN*Xs.flow,MN(n,t.animals,h),SN(n,h,e),bN(n,h),n.kind.hosted||EN(o),wN(n,e)}function vN(n,t,e){let i=t.length*M1.reach,s=e*M1.rate,r=t.motion.driftPhase;n.x+=(we(s,r,.5)-.5)*2*i,n.y+=(we(s,r,7.5)-.5)*i,n.z+=(we(s,r,13.5)-.5)*2*i}function MN(n,t,e){let{position:i,length:s}=n;for(let r of t){if(r===n||!r.kind.swims)continue;let o=n.kind.hosted&&r.kind.hosted,a=(s+r.length)*(o?E1.pair:E1.neighbours);As.copy(i).sub(r.position);let c=As.length();c>=a||c<.001||Je.addScaledVector(As,(a-c)/a/c*e*1.2)}}function SN(n,t,e){let{intent:i,position:s,length:r}=n,o=r*(e?y0.snug:y0.open)+y0.extra,a=Math.max(0,t1(n,gN,Qu));if(a>=o)return;ps(Qu.x,Qu.y,Qu.z,tf),Je.addScaledVector(tf,(o-a)/o*t*2.2);let c=Je.dot(tf);c<0&&Je.addScaledVector(tf,-c*.8),Je.y+=.05*Math.sign(i.aim.y-s.y||1)}function bN(n,t){let{position:e,length:i}=n,s=i*S1.lengths+S1.extra;for(let r of $i){As.copy(e).sub(r.center);let o=As.length(),a=r.radius+s;o>=a||o<.001||Je.addScaledVector(As,(a-o)/s/o*t*1.5)}}function EN(n){As.copy(n).sub(ve);let t=As.length();t>=b1||t<.001||Je.addScaledVector(As,(b1-t)/t*.9)}function wN(n,t){let{position:e,length:i}=n,s=w1.fixed+i*w1.lengths,r=pt.halfWidth-s,o=pt.halfDepth-s,a=pt.waterLevel-_N,c=t?v0.snug:v0.fixed+i*v0.lengths,l=wn(e.x,e.z)+c;Math.abs(e.x)>r&&(Je.x-=Math.sign(e.x)*(Math.abs(e.x)-r)*Ju),Math.abs(e.z)>o&&(Je.z-=Math.sign(e.z)*(Math.abs(e.z)-o)*Ju),e.y>a&&(Je.y-=(e.y-a)*Ju),e.y<l&&(Je.y+=(l-e.y)*Ju)}function TN(n,t,e,i){n.strokeTime-=i,n.strokeTime<=0&&(n.pushing=!n.pushing,n.strokeTime=n.pushing?t.range(g1.min,g1.max):ct(t.range(_1.min,_1.max),rN,e));let s=n.pushing?"push":"glide",r=ct(x1.relaxed[s],x1.hurried[s],e);n.surge=ct(n.surge,r,ne(oN[s],i)),n.power=ct(n.power,n.pushing?1:e,ne(aN[s],i))}function AN(n,t,e,i){let{motion:s,intent:r,length:o}=n,{drive:a}=s,c=Math.hypot(a.x,a.z),l=(r.resting?0:n.kind.tilt)+(r.posing?dN:0),h=s.yaw,u=0,f=1;if(t){let{gaze:x}=r,A=Math.atan2(x.y,Math.hypot(x.x,x.z))*x0.follow;h=Math.atan2(x.x,x.z),u=l+Rt(A,-x0.limit,x0.limit)}else{let x=lt($u.below*o,$u.above*o,c);f=Math.max(x,s.travelling),c>1e-6&&(h=Math.atan2(a.x,a.z));let A=lt($u.below*o,$u.above*o,a.length());u=ct(l,Math.atan2(a.y*uN,c),A)}let d=n.dash>0,m=d?g0.startled:ct(g0.relaxed,g0.hurried,e),_=d?_0.startled:ct(_0.relaxed,_0.hurried,e),p=Rt(T1(h-s.yaw)*m*f,-_,_);s.yawRate=d?p:ct(s.yawRate,p,ne(lN,i)),s.yaw=T1(s.yaw+s.yawRate*i);let g=Rt(u,-y1,y1)-s.pitch;s.pitch+=Rt(g*fN,-v1,v1)*i}var RN=.03,CN=Object.freeze([.06,.14,.24]),IN=.014,PN=3,I1=Object.freeze({reach:.38,room:.02}),P1=Object.freeze([0,.6,-.6,1.2,-1.2,1.9,-1.9]),LN=.5,M0=Object.freeze({slowest:.55,swing:.45,rate:1.3}),NN=.15,DN=.5,ON=4,L1=Object.freeze({distance:.15,pace:.2}),la=Object.freeze({ringStep:.06,radius:.6,points:12,maxClimb:.4}),ha=Object.freeze({probes:8,radius:.05,tolerance:.06,enough:6}),UN=.2,FN=.015,N1=Object.freeze({gain:3,ease:10}),S0=Object.freeze({rate:4,reach:.4,steepest:1.1}),kr=new v,ef=new v,D1=new v,O1=new v,U1=new v,F1=n=>n-ft*Math.round(n/ft);function B1(n){return{yaw:n,yawRate:0,detour:0,stuckFor:0,backingOut:!1,wayOut:new v}}function zc(n,t,e){for(let i of CN)if(ee(n,e+i,t)>IN)return qe(n,t,e+i);return null}function z1(n,t,e){let{motion:i,intent:s,position:r,velocity:o}=n,a=n.withdrawn>NN;kr.set(s.aim.x-r.x,0,s.aim.z-r.z);let c=kr.length(),l=c>RN&&s.pace>0&&!a&&!i.backingOut,h=!1;if(l){kr.divideScalar(c);let f=n.kind.stride*s.pace*BN(n,t.time);h=zN(n,t.random,Math.min(c,f*e),e)}let u=c>L1.distance&&s.pace>L1.pace&&!a&&!i.backingOut;i.stuckFor=u&&!h?i.stuckFor+e:0,n.blocked=i.stuckFor>DN,i.stuckFor>ON&&(i.stuckFor=0,i.backingOut=kN(n,i.wayOut)),i.backingOut&&(h=VN(n,e)),h||o.multiplyScalar(.8),GN(n,e),WN(n,e),XN(n,h,e)}function BN(n,t){return n.kind.lurches?M0.slowest+M0.swing*Math.max(0,Math.sin(t*M0.rate)):1}function zN(n,t,e,i){let{motion:s,position:r,velocity:o}=n,a=n.kind.stepUp+e*PN,c=ii(r.x,r.z),l=b0(n,r.x,r.y,r.z);for(let h=-1;h<P1.length;h++){let u=h<0?s.detour:P1[h],f=Math.cos(u),d=Math.sin(u),m=Rt(r.x+(kr.x*f-kr.z*d)*e,-Ms.x,Ms.x),_=Rt(r.z+(kr.x*d+kr.z*f)*e,-Ms.z,Ms.z),p=zc(m,_,r.y);if(p===null||Math.abs(p-r.y)>a||ii(m,_)&&!c)continue;let g=b0(n,m,p,_);if(g<0&&g<=l)continue;let x=Math.hypot(m-r.x,_-r.z),A=x/Math.max(Math.hypot(x,p-r.y),1e-9);return o.set(m-r.x,p-r.y,_-r.z).multiplyScalar(A/i),r.addScaledVector(o,i),s.detour=t.chance(LN*i)?0:u,!0}return!1}function b0(n,t,e,i){let{kind:s,forward:r,length:o}=n,a=e+s.carriage,c=o*I1.reach,l=ee(t+r.x*c,a+r.y*c,i+r.z*c);return Math.min(ee(t,a,i)-s.girth,l-I1.room)}function kN(n,t){let{intent:e,position:i}=n;for(let s=la.ringStep;s<la.radius;s+=la.ringStep){let r=1/0;for(let o=0;o<la.points;o++){let a=o/la.points*ft,c=Rt(i.x+Math.cos(a)*s,-Ms.x,Ms.x),l=Rt(i.z+Math.sin(a)*s,-Ms.z,Ms.z),h=zc(c,l,i.y+.1);if(h===null||Math.abs(h-i.y)>la.maxClimb||ii(c,l)||!HN(c,h,l)||b0(n,c,h,l)<0)continue;let u=Math.hypot(c-e.aim.x,l-e.aim.z)+s;u<r&&(r=u,t.set(c,h,l))}if(r<1/0)return!0}return!1}function HN(n,t,e){let i=0;for(let s=0;s<ha.probes;s++){let r=s/ha.probes*ft,o=zc(n+Math.cos(r)*ha.radius,e+Math.sin(r)*ha.radius,t);o!==null&&Math.abs(o-t)<ha.tolerance&&i++}return i>=ha.enough}function VN(n,t){let{motion:e,position:i,velocity:s}=n;ef.copy(e.wayOut).sub(i);let r=ef.length();if(r<FN)return e.backingOut=!1,!1;let o=Math.min(r,UN*t);return s.copy(ef).setLength(o/t),i.addScaledVector(ef,o/r),!0}function GN(n,t){let{position:e}=n;if(n.motion.backingOut)return;let i=zc(e.x,e.z,e.y);i!==null&&(e.y+=Rt(i-e.y,-t,t))}function nf(n,t,e,i){let s=zc(n.x+t*i,n.z+e*i,n.y),r=S0.steepest*i;return s===null?0:Rt(s-n.y,-r,r)}function WN(n,t){let{motion:e,position:i,up:s,length:r}=n,o=r*S0.reach,a=Math.sin(e.yaw),c=Math.cos(e.yaw),l=nf(i,a,c,o)-nf(i,-a,-c,o),h=nf(i,c,-a,o)-nf(i,-c,a,o);D1.set(a,l/(2*o),c),O1.set(c,h/(2*o),-a),U1.crossVectors(D1,O1).normalize(),s.lerp(U1,ne(S0.rate,t)).normalize()}function XN(n,t,e){let{motion:i,intent:s,velocity:r,forward:o,up:a}=n,c=i.yaw;t&&Math.hypot(r.x,r.z)>1e-6?c=Math.atan2(r.x,r.z):s.gazing&&(c=Math.atan2(s.gaze.x,s.gaze.z));let l=n.kind.turnRate,h=Rt(F1(c-i.yaw)*N1.gain,-l,l);i.yawRate=ct(i.yawRate,h,ne(N1.ease,e)),i.yaw=F1(i.yaw+i.yawRate*e),o.set(Math.sin(i.yaw),0,Math.cos(i.yaw)),o.addScaledVector(a,-o.dot(a)).normalize()}var YN=Object.freeze({clown:Ev,gramma:Nv,firefish:Iv,shrimp:Gv,hermit:Bv}),qN=.5,E0=.5,ZN=.5,k1=.3,jN=10,H1=Object.freeze({shortest:.5,longest:72}),sf=Object.freeze({fed:80,hungerPerHour:2,hungriest:45,calm:95}),w0=(n,t)=>Number.isFinite(n)?n:t;function V1(n){let t=ev(n)??Qy(),e=Pd(t),i=Yv(e),s=Ly(t),r=[],o=Ss.map((R,y)=>{let T=Ty(R,y,t.animals[y],YN[R.species]);return T.motion=T.kind.swims?A1(R.heading,y):B1(R.heading),T}),[a,c,l,h,u,f]=o,d=jo.map((R,y)=>({shell:t.shells.spare[y],position:R.clone()})),m={state:t,random:e,time:0,animals:o,cast:{clownFemale:a,clownMale:c,gramma:l,firefish:h,shrimp:u,hermit:f},food:i,station:{lastVisit:-1/0,perch:0}},_=jv(o),p=0,g=E0;function x(R){if(Hp(t,Gy(R))>0)for(let C of o)C.habits.newDay?.(C);let T=Lc(t.day,t.hour);T<=t.mealsServed||(t.mealsServed=T,i.drop(pn.feeder.x,pn.feeder.z,ZN,"feeder"),r.push({type:"meal"}))}function A(R,y){Hy(R,y),wy(R),uv(R,m,y)||Vy(R,m,y),R.kind.swims?C1(R,m,y):z1(R,m,y),Ay(R,y)}function S(){let R=kn.step;for(let y of o)Au(y);i.remember(),m.time+=R,x(R),s.digest(R);for(let y of o)A(y,R);wv(m),g-=R,g<=0&&(g+=E0,_(t,E0),Tv(m)),i.step(R,m.time)}function b(R){for(let y of o)Ru(y,R);i.refreshView(R),f.view.shell=t.shells.worn;for(let y=0;y<d.length;y++)d[y].shell=t.shells.spare[y]}function w(R,y,T){let{needs:C,memory:P}=R.mind,N=C.fullness-y*sf.hungerPerHour;C.fullness=T>0?sf.fed:Math.max(sf.hungriest,N),C.calm=sf.calm,P.meals+=T,Up(R,kp(y)),R.habits.whileAway?.(R,y)}return b(1),{animals:o,foods:i.pieces,spareShells:d,anemone:s.view,get time(){return m.time+p},step(R){let y=Number.isFinite(R)&&R>0?R:0;for(p=Math.min(p+y,qN);p>=kn.step;)p-=kn.step,S();b(p/kn.step),s.follow(y,m.time+p)},place(R,{x:y,y:T,z:C,vx:P,vy:N,heading:F}){let L=o.find(z=>z.id===R);L.position.set(y,T,C),L.velocity.set(P,N,0),L.forward.set(F,0,0),R1(L),Au(L),Ru(L,1)},feed(R){if(i.isPlentiful())return!1;let{x:y,z:T,delay:C}=R??{},P=pt.halfWidth-k1,N=pt.halfDepth-k1;return i.drop(Rt(w0(y,pn.bottle.x),-P,P),Rt(w0(T,pn.bottle.z),-N,N),Rt(w0(C,0),0,jN),"keeper"),!0},elapse(R){if(!Number.isFinite(R)||R<H1.shortest)return;let y=Math.min(R,H1.longest);Hp(t,y);let T=Lc(t.day,t.hour),C=T-t.mealsServed;t.mealsServed=T,s.digest(kp(y));for(let P of o)w(P,y,C)},drainEvents(){return r.splice(0)},save(){return nv(t)}}}var G1="reef-tank",KN="reef-tank";function W1(){let n=null,t=!1;function e(){try{return JSON.parse(localStorage.getItem(G1))}catch{return null}}function i(r){let o={at:Date.now(),data:r};try{localStorage.setItem(G1,JSON.stringify(o))}catch{}if(!n||t)return;t=!0;let a=setTimeout(()=>t=!1,15e3);n.set({at:o.at,json:JSON.stringify(r)}).catch(c=>console.warn("reef-tank: cloud save failed",c)).finally(()=>{clearTimeout(a),t=!1})}async function s(){if(!window.claude?.use)return null;try{let[r,o]=await Promise.all([window.claude.use("db"),window.claude.use("user")]),a=r&&o?await o.id():null;if(!a)return null;let c=r.doc(`data/users/${a}/${KN}`),l=await c.get();for(let f=0;f<3&&l.metadata?.fromCache;f++)await new Promise(d=>setTimeout(d,4e3)),l=await c.get();if(l.metadata?.fromCache||(n=c,!l.exists))return null;let{at:h,json:u}=l.data();return{at:h,data:JSON.parse(u)}}catch(r){return console.warn("reef-tank: cloud storage unavailable",r),null}}return{loadLocal:e,save:i,connectCloud:s}}var $N=15,JN=4.5,QN=6e4,tD=.6,ua=W1(),eD=n=>(Date.now()-n)/36e5,{opening:A0}=window;function X1(n){let t=V1(n?.data);return n?.at&&t.elapse(eD(n.at)),t}var Y1=ua.loadLocal(),Ui=X1(Y1),q1=!1;function Z1(){let n=A0.time();for(let t of k0)Ui.place(t.id,H0(t,n))}Z1();var rf=document.getElementById("name"),ir=null;function j1(n){ir=n&&{...n,until:performance.now()+JN*1e3},ir&&(rf.textContent=ir.sciName)}function nD(n){ir&&n>ir.until&&(ir=null);let t=ir&&kc.toScreen(ir.anchor);if(rf.classList.toggle("on",!!t),!t)return;let e=rf.offsetWidth/2+12,i=Math.min(Math.max(t[0],e),window.innerWidth-e),s=Math.max(t[1],44);rf.style.transform=`translate(${i}px, ${s}px) translate(-50%, -100%)`}var kc=await my(document.getElementById("tank"),()=>Ui,{name:j1,feed(n){q1=!0;let t=Ui.feed(n);return t&&ua.save(Ui.save()),t}});ua.connectCloud().then(n=>{n&&n.at>(Y1?.at??0)+QN&&!q1&&(Ui=X1(n),j1(null))});var R0=tD;function iD(n){kc.setTime(A0.time()),Z1(),R0-=n,R0<=0&&A0.close()}var C0=performance.now(),T0=0;function K1(n){requestAnimationFrame(K1);let t=Math.min((n-C0)/1e3,.1);if(C0=n,!document.hidden){R0>0?iD(t):Ui.step(t);for(let e of Ui.drainEvents())e.type==="meal"&&kc.feederTurns();kc.frame(t),nD(n),document.body.classList.add("live"),T0+=t,T0>$N&&(T0=0,ua.save(Ui.save()))}}document.addEventListener("visibilitychange",()=>{C0=performance.now(),document.hidden&&ua.save(Ui.save())});window.addEventListener("pagehide",()=>ua.save(Ui.save()));requestAnimationFrame(K1);window.ready=!0;new URLSearchParams(window.location.search).has("debug")&&(window.reef={scene:kc,get life(){return Ui}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
