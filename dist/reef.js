var Dm=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),Fc=Object.freeze({height:.03,rate:.9});function Om({from:n,way:t,ease:e},i){let s=Math.exp(-i/e),r=Fc.rate*i+n[0]*4;return{x:n[0]+t*(1-s),y:n[1]+Fc.height*Math.sin(r),z:n[2],vx:t/e*s,vy:Fc.height*Fc.rate*Math.cos(r),heading:Math.sign(t)}}var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},g0=0,Xf=1,_0=2;var Zs=1,x0=2,ro=3,mi=0,nn=1,hn=2,gi=0,oo=1,qf=2,Yf=3,jf=4,Da=5;var Ks=100,y0=101,v0=102,M0=103,S0=104,b0=200,Oa=201,E0=202,w0=203,Zf=204,Ua=205,T0=206,A0=207,R0=208,C0=209,I0=210,P0=211,L0=212,N0=213,D0=214,ll=0,Xr=1,hl=2,qr=3,ul=4,fl=5,dl=6,pl=7,Kf=0,O0=1,U0=2,Qn=0,$f=1,Jf=2,Qf=3,td=4,Fa=5,ed=6,nd=7,Df="attached",F0="detached",id=300,Ss=301,$s=302,Ol=303,Ul=304,Ba=306,fs=1e3,Bn=1001,ml=1002,$e=1003,B0=1004;var za=1005;var Ue=1006,Fl=1007;var _i=1008;var _n=1009,sd=1010,rd=1011,ao=1012,Bl=1013,ti=1014,Rn=1015,Cn=1016,zl=1017,kl=1018,co=1020,od=35902,ad=35899,cd=1021,ld=1022,In=1023,di=1026,bs=1027,lo=1028,Hl=1029,xi=1030,Vl=1031;var Gl=1033,ka=33776,Ha=33777,Va=33778,Ga=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,jl=36196,Zl=37492,Kl=37496,$l=37488,Jl=37489,Wa=37490,Ql=37491,th=37808,eh=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,ch=37816,lh=37817,hh=37818,uh=37819,fh=37820,dh=37821,ph=36492,mh=36494,gh=36495,_h=36283,xh=36284,Xa=36285,yh=36286;var ua=2300,gl=2301,al=2302,Of=2303,Uf=2400,Ff=2401,Bf=2402;var z0=3200;var vh=0,k0=1,Pn="",We="srgb",fa="srgb-linear",da="linear",de="srgb";var cl=7680,hd=7681;var Mh=514;var ud=517;var ho=519,H0=512,V0=513,G0=514,Sh=515,W0=516,X0=517,bh=518,q0=519,Y0=35044;var fd="300 es",Yn=2e3,Yr=2001;function HM(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function VM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){let n=pa("canvas");return n.style.display="block",n}var Um={},jr=null;function dd(...n){let t="THREE."+n.shift();jr?jr("log",t,...n):console.log(t,...n)}function Z0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=Z0(n);let t="THREE."+n.shift();if(jr)jr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=Z0(n);let t="THREE."+n.shift();if(jr)jr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Vs(...n){let t=n.join(" ");t in Um||(Um[t]=!0,kt(...n))}function K0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var $0={[ll]:Xr,[hl]:dl,[ul]:pl,[qr]:fl,[Xr]:ll,[dl]:hl,[pl]:ul,[fl]:qr},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fm=1234567,la=Math.PI/180,Gs=180/Math.PI;function Js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function pd(n,t){return(n%t+t)%t}function GM(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function WM(n,t,e){return n!==t?(e-n)/(t-n):0}function ha(n,t,e){return(1-e)*n+e*t}function XM(n,t,e,i){return ha(n,t,1-Math.exp(-e*i))}function qM(n,t=1){return t-Math.abs(pd(n,t*2)-t)}function YM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ZM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function KM(n,t){return n+Math.random()*(t-n)}function $M(n){return n*(.5-Math.random())}function JM(n){n!==void 0&&(Fm=n);let t=Fm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function QM(n){return n*la}function tS(n){return n*Gs}function eS(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nS(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function iS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sS(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function dn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var md={DEG2RAD:la,RAD2DEG:Gs,generateUUID:Js,clamp:Qt,euclideanModulo:pd,mapLinear:GM,inverseLerp:WM,lerp:ha,damp:XM,pingpong:qM,smoothstep:YM,smootherstep:jM,randInt:ZM,randFloat:KM,randFloatSpread:$M,seededRandom:JM,degToRad:QM,radToDeg:tS,isPowerOfTwo:eS,ceilPowerOfTwo:nS,floorPowerOfTwo:iS,setQuaternionFromProperEuler:sS,normalize:dn,denormalize:Gr},bt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||c!==u||l!==d||h!==g){let m=c*u+l*d+h*g+f*_;m<0&&(u=-u,d=-d,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let x=Math.acos(m),T=Math.sin(x);p=Math.sin(p*x)/T,a=Math.sin(a*x)/T,c=c*p+u*a,l=l*p+d*a,h=h*p+g*a,f=f*p+_*a}else{c=c*p+u*a,l=l*p+d*a,h=h*p+g*a,f=f*p+_*a;let x=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=x,l*=x,h*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hf.copy(this).projectOnVector(t),this.sub(hf)}reflect(t){return this.sub(hf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hf=new b,Bm=new Jt,Yt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],x=s[1],T=s[4],M=s[7],E=s[2],S=s[5],R=s[8];return r[0]=o*_+a*x+c*E,r[3]=o*m+a*T+c*S,r[6]=o*p+a*M+c*R,r[1]=l*_+h*x+f*E,r[4]=l*m+h*T+f*S,r[7]=l*p+h*M+f*R,r[2]=u*_+d*x+g*E,r[5]=u*m+d*T+g*S,r[8]=u*p+d*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uf.makeScale(t,e)),this}rotate(t){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uf.makeRotation(-t)),this}translate(t,e){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uf=new Yt,zm=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),km=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rS(){let n={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fa]:{primaries:t,whitePoint:i,transfer:da,toXYZ:zm,fromXYZ:km,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:i,transfer:de,toXYZ:zm,fromXYZ:km,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),n}var se=rS();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cr,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cr===void 0&&(Cr=pa("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},oS=0,Zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oS++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ff(s[o].image)):r.push(ff(s[o]))}else r=ff(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ff(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var aS=0,df=new b,Xe=class n extends jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bn,s=Bn,r=Ue,o=_i,a=In,c=_n,l=n.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aS++}),this.uuid=Js(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=id;Xe.DEFAULT_ANISOTROPY=1;var ne=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(d+1)/2,E=(p+1)/2,S=(h+u)/4,R=(f+_)/4,y=(g+m)/4;return T>M&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=R/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=y/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends jn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Xe(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends xl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pi=class extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ut=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,f,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,d,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,f,u,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,_=l*f;e[0]=u-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,_=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+_,e[1]=c*f,e[5]=_*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+_,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cS,t,lS)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),os.crossVectors(i,bn),os.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),os.crossVectors(i,bn)),os.normalize(),Bc.crossVectors(bn,os),s[0]=os.x,s[4]=Bc.x,s[8]=bn.x,s[1]=os.y,s[5]=Bc.y,s[9]=bn.y,s[2]=os.z,s[6]=Bc.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],x=i[3],T=i[7],M=i[11],E=i[15],S=s[0],R=s[4],y=s[8],A=s[12],C=s[1],P=s[5],N=s[9],B=s[13],L=s[2],F=s[6],Z=s[10],V=s[14],K=s[3],H=s[7],$=s[11],G=s[15];return r[0]=o*S+a*C+c*L+l*K,r[4]=o*R+a*P+c*F+l*H,r[8]=o*y+a*N+c*Z+l*$,r[12]=o*A+a*B+c*V+l*G,r[1]=h*S+f*C+u*L+d*K,r[5]=h*R+f*P+u*F+d*H,r[9]=h*y+f*N+u*Z+d*$,r[13]=h*A+f*B+u*V+d*G,r[2]=g*S+_*C+m*L+p*K,r[6]=g*R+_*P+m*F+p*H,r[10]=g*y+_*N+m*Z+p*$,r[14]=g*A+_*B+m*V+p*G,r[3]=x*S+T*C+M*L+E*K,r[7]=x*R+T*P+M*F+E*H,r[11]=x*y+T*N+M*Z+E*$,r[15]=x*A+T*B+M*V+E*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15],x=c*d-l*u,T=a*d-l*f,M=a*u-c*f,E=o*d-l*h,S=o*u-c*h,R=o*f-a*h;return e*(_*x-m*T+p*M)-i*(g*x-m*E+p*S)+s*(g*T-_*E+p*R)-r*(g*M-_*S+m*R)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=e*a-i*o,T=e*c-s*o,M=e*l-r*o,E=i*c-s*a,S=i*l-r*a,R=s*l-r*c,y=h*_-f*g,A=h*m-u*g,C=h*p-d*g,P=f*m-u*_,N=f*p-d*_,B=u*p-d*m,L=x*B-T*N+M*P+E*C-S*A+R*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return t[0]=(a*B-c*N+l*P)*F,t[1]=(s*N-i*B-r*P)*F,t[2]=(_*R-m*S+p*E)*F,t[3]=(u*S-f*R-d*E)*F,t[4]=(c*C-o*B-l*A)*F,t[5]=(e*B-s*C+r*A)*F,t[6]=(m*M-g*R-p*T)*F,t[7]=(h*R-u*M+d*T)*F,t[8]=(o*N-a*C+l*y)*F,t[9]=(i*C-e*N-r*y)*F,t[10]=(g*S-_*M+p*x)*F,t[11]=(f*M-h*S-d*x)*F,t[12]=(a*A-o*P-c*y)*F,t[13]=(e*P-i*A+s*y)*F,t[14]=(_*T-g*E-m*x)*F,t[15]=(h*E-f*T+u*x)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,_=o*h,m=o*f,p=a*f,x=c*l,T=c*h,M=c*f,E=i.x,S=i.y,R=i.z;return s[0]=(1-(_+p))*E,s[1]=(d+M)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(u+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+T)*R,s[9]=(m-x)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let l=1/o,h=1/a,f=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,e.setFromRotationMatrix(Wn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Yn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Yr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yn,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Yn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Yr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ir=new b,Wn=new Ut,cS=new b(0,0,0),lS=new b(1,1,1),os=new b,Bc=new b,bn=new b,Hm=new Ut,Vm=new Jt,qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vm.setFromEuler(this),this.setFromQuaternion(Vm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hS=0,Gm=new b,Pr=new Jt,Di=new Ut,zc=new b,ea=new b,uS=new b,fS=new Jt,Wm=new b(1,0,0),Xm=new b(0,1,0),qm=new b(0,0,1),Ym={type:"added"},dS={type:"removed"},Lr={type:"childadded",child:null},pf={type:"childremoved",child:null},He=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new b,e=new qe,i=new Jt,s=new b(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Yt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(Wm,t)}rotateY(t){return this.rotateOnAxis(Xm,t)}rotateZ(t){return this.rotateOnAxis(qm,t)}translateOnAxis(t,e){return Gm.copy(t).applyQuaternion(this.quaternion),this.position.add(Gm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wm,t)}translateY(t){return this.translateOnAxis(Xm,t)}translateZ(t){return this.translateOnAxis(qm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zc.copy(t):zc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(ea,zc,this.up):Di.lookAt(zc,ea,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Di),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ym),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dS),pf.child=t,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ym),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,uS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,fS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new b(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ce=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},pS={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pS)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},kc={h:0,s:0,l:0};function mf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=pd(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=mf(o,r,t+1/3),this.g=mf(o,r,t),this.b=mf(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=J0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return se.workingToColorSpace(ln.copy(this),t),Math.round(Qt(ln.r*255,0,255))*65536+Math.round(Qt(ln.g*255,0,255))*256+Math.round(Qt(ln.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=We){se.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(kc);let i=ha(as.h,kc.h,e),s=ha(as.s,kc.s,e),r=ha(as.l,kc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ut;ut.NAMES=J0;var Ws=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new b,Oi=new b,gf=new b,Ui=new b,Nr=new b,Dr=new b,jm=new b,_f=new b,xf=new b,yf=new b,vf=new ne,Mf=new ne,Sf=new ne,us=class n{constructor(t=new b,e=new b,i=new b){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),Oi.subVectors(i,e),gf.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(Oi),c=Xn.dot(gf),l=Oi.dot(Oi),h=Oi.dot(gf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return vf.setScalar(0),Mf.setScalar(0),Sf.setScalar(0),vf.fromBufferAttribute(t,e),Mf.fromBufferAttribute(t,i),Sf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vf,r.x),o.addScaledVector(Mf,r.y),o.addScaledVector(Sf,r.z),o}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),Oi.subVectors(t,e),Xn.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),Xn.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,i),Dr.subVectors(r,i),_f.subVectors(t,i);let c=Nr.dot(_f),l=Dr.dot(_f);if(c<=0&&l<=0)return e.copy(i);xf.subVectors(t,s);let h=Nr.dot(xf),f=Dr.dot(xf);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Nr,o);yf.subVectors(t,r);let d=Nr.dot(yf),g=Dr.dot(yf);if(g>=0&&d<=g)return e.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Dr,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return jm.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(jm,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(Nr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},en=class{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hc.copy(i.boundingBox)),Hc.applyMatrix4(t.matrixWorld),this.union(Hc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),Vc.subVectors(this.max,na),Or.subVectors(t.a,na),Ur.subVectors(t.b,na),Fr.subVectors(t.c,na),cs.subVectors(Ur,Or),ls.subVectors(Fr,Ur),Bs.subVectors(Or,Fr);let e=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Bs.y,Bs.x,0];return!bf(e,Or,Ur,Fr,Vc)||(e=[1,0,0,0,1,0,0,0,1],!bf(e,Or,Ur,Fr,Vc))?!1:(Gc.crossVectors(cs,ls),e=[Gc.x,Gc.y,Gc.z],bf(e,Or,Ur,Fr,Vc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new b,new b,new b,new b,new b,new b,new b,new b],qn=new b,Hc=new en,Or=new b,Ur=new b,Fr=new b,cs=new b,ls=new b,Bs=new b,na=new b,Vc=new b,Gc=new b,zs=new b;function bf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zs.fromArray(n,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=t.dot(zs),l=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var zi=mS();function mS(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function gS(n){Math.abs(n)>65504&&kt("DataUtils.toHalfFloat(): Value out of range."),n=Qt(n,-65504,65504),zi.floatView[0]=n;let t=zi.uint32View[0],e=t>>23&511;return zi.baseTable[e]+((t&8388607)>>zi.shiftTable[e])}function _S(n){let t=n>>10;return zi.uint32View[0]=zi.mantissaTable[zi.offsetTable[t]+(n&1023)]+zi.exponentTable[t],zi.floatView[0]}var ga=class{static toHalfFloat(t){return gS(t)}static fromHalfFloat(t){return _S(t)}},ke=new b,Wc=new bt,xS=0,ve=class extends jn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xS++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Y0,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wc.fromBufferAttribute(this,e),Wc.applyMatrix3(t),this.setXY(e,Wc.x,Wc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=dn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=dn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=dn(e,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Xs=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _a=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},yS=new en,ia=new b,Ef=new b,Zn=class{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yS.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ef.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(Ef)),this.expandByPoint(ia.copy(t.center).sub(Ef))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vS=0,Fn=new Ut,wf=new He,Br=new b,En=new en,sa=new en,Ke=new b,le=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vS++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(HM(t)?_a:Xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return wf.lookAt(t),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(En.min,sa.min),En.expandByPoint(Ke),Ke.addVectors(En.max,sa.max),En.expandByPoint(Ke)):(En.expandByPoint(sa.min),En.expandByPoint(sa.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ke.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(t,l),Ke.add(Br)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new b,c[y]=new b;let l=new b,h=new b,f=new b,u=new bt,d=new bt,g=new bt,_=new b,m=new b;function p(y,A,C){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,C),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[y].add(_),a[A].add(_),a[C].add(_),c[y].add(m),c[A].add(m),c[C].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,A=x.length;y<A;++y){let C=x[y],P=C.start,N=C.count;for(let B=P,L=P+N;B<L;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let T=new b,M=new b,E=new b,S=new b;function R(y){E.fromBufferAttribute(s,y),S.copy(E);let A=a[y];T.copy(A),T.sub(E.multiplyScalar(E.dot(A))).normalize(),M.crossVectors(S,A);let P=M.dot(c[y])<0?-1:1;o.setXYZW(y,T.x,T.y,T.z,P)}for(let y=0,A=x.length;y<A;++y){let C=x[y],P=C.start,N=C.count;for(let B=P,L=P+N;B<L;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new b,r=new b,o=new b,a=new b,c=new b,l=new b,h=new b,f=new b;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new ve(u,h,f)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tf=new b,MS=new b,SS=new Yt,wn=class{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tf.subVectors(i,e).cross(MS.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||SS.getNormalMatrix(t),s=this.coplanarPoint(Tf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bS=0,Hi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=oo,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zf,this.blendDst=Ua,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ho,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new b,Af=new b,Xc=new b,qc=new b,Kn=class{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Af.copy(t).add(e).multiplyScalar(.5),Xc.copy(e).sub(t).normalize(),qc.copy(this.origin).sub(Af);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xc),a=qc.dot(this.direction),c=-qc.dot(Xc),l=qc.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Af).addScaledVector(Xc,u),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,p=i.x-o.x,x=i.y-o.y,T=i.z-o.z,M=Math.abs(c),E=Math.abs(l),S=Math.abs(h),R,y,A,C,P,N,B,L,F,Z,V,K;if(M>=E&&M>=S?(A=c,N=f,F=g,K=p,c>=0?(R=l,y=h,C=u,P=d,B=_,L=m,Z=x,V=T):(R=h,y=l,C=d,P=u,B=m,L=_,Z=T,V=x)):E>=S?(A=l,N=u,F=_,K=x,l>=0?(R=h,y=c,C=d,P=f,B=m,L=g,Z=T,V=p):(R=c,y=h,C=f,P=d,B=g,L=m,Z=p,V=T)):(A=h,N=d,F=m,K=T,h>=0?(R=c,y=l,C=f,P=u,B=g,L=_,Z=p,V=x):(R=l,y=c,C=u,P=f,B=_,L=g,Z=x,V=p)),A===0)return null;let H=R/A,$=y/A,G=1/A,it=C-H*N,ot=P-$*N,Nt=B-H*F,nt=L-$*F,st=Z-H*K,z=V-$*K,Y=st*nt-z*Nt,at=it*z-ot*st,ft=Nt*ot-nt*it;if(s){if(Y<0||at<0||ft<0)return null}else if((Y<0||at<0||ft<0)&&(Y>0||at>0||ft>0))return null;let ct=Y+at+ft;if(ct===0)return null;let It=G*(Y*N+at*F+ft*K);return(ct>0?It<0:It>0)?null:this.at(It/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zm=new Ut,ks=new Kn,Yc=new Zn,Km=new b,jc=new b,Zc=new b,Kc=new b,Rf=new b,$c=new b,$m=new b,Jc=new b,te=class extends He{constructor(t=new le,e=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){$c.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Rf.fromBufferAttribute(f,t),o?$c.addScaledVector(Rf,h):$c.addScaledVector(Rf.sub(e),h))}e.add($c)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Yc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Yc,Km)===null||ks.origin.distanceToSquared(Km)>(t.far-t.near)**2))&&(Zm.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Zm),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,E=T;M<E;M+=3){let S=a.getX(M),R=a.getX(M+1),y=a.getX(M+2);s=Qc(this,p,t,i,l,h,f,S,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=Qc(this,o,t,i,l,h,f,x,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),T=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=x,E=T;M<E;M+=3){let S=M,R=M+1,y=M+2;s=Qc(this,p,t,i,l,h,f,S,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let x=m,T=m+1,M=m+2;s=Qc(this,o,t,i,l,h,f,x,T,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ES(n,t,e,i,s,r,o,a){let c;if(t.side===nn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===mi,a),c===null)return null;Jc.copy(a),Jc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Jc);return l<e.near||l>e.far?null:{distance:l,point:Jc.clone(),object:n}}function Qc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,jc),n.getVertexPosition(c,Zc),n.getVertexPosition(l,Kc);let h=ES(n,t,e,i,jc,Zc,Kc,$m);if(h){let f=new b;us.getBarycoord($m,jc,Zc,Kc,f),s&&(h.uv=us.getInterpolatedAttribute(s,a,c,l,f,new bt)),r&&(h.uv1=us.getInterpolatedAttribute(r,a,c,l,f,new bt)),o&&(h.normal=us.getInterpolatedAttribute(o,a,c,l,f,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new b,materialIndex:0};us.getNormal(jc,Zc,Kc,u.normal),h.face=u,h.barycoord=f}return h}var ra=new ne,Jm=new ne,Qm=new ne,wS=new ne,t0=new Ut,tl=new b,Cf=new Zn,e0=new Ut,If=new Kn,xa=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Df,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,tl),this.boundingSphere.expandByPoint(tl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cf.copy(this.boundingSphere),Cf.applyMatrix4(s),t.ray.intersectsSphere(Cf)!==!1&&(e0.copy(s).invert(),If.copy(t.ray).applyMatrix4(e0),!(this.boundingBox!==null&&If.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,If)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===F0?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Jm.fromBufferAttribute(s.attributes.skinIndex,t),Qm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ra.copy(e),e.set(0,0,0,0)):(ra.set(...e,1),e.set(0,0,0)),ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Qm.getComponent(r);if(o!==0){let a=Jm.getComponent(r);t0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(wS.copy(ra).applyMatrix4(t0),o)}}return e.isVector4&&(e.w=ra.w),e.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},ds=class extends Xe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=$e,h=$e,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},n0=new Ut,TS=new Ut,ya=class n{constructor(t=[],e=[]){this.uuid=Js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Ut;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:TS;n0.multiplyMatrices(a,e[r]),n0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ds(e,t,t,In,Rn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(kt("Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new Ut().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Qr=class extends ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Ut,i0=new Ut,el=[],s0=new en,AS=new Ut,oa=new te,aa=new Zn,va=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,AS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new en),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),s0.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(s0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),aa.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),i0.multiplyMatrices(i,zr),oa.matrixWorld=i0,oa.raycast(t,el);for(let o=0,a=el.length;o<a;o++){let c=el[o];c.instanceId=r,c.object=this,e.push(c)}el.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,lo,Rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new Zn,RS=new bt(.5,.5),nl=new b,to=class{constructor(t=new wn,e=new wn,i=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,p-g,E-x).normalize(),s[1].setComponents(l+o,d+h,p+g,E+x).normalize(),s[2].setComponents(l+a,d+f,p+_,E+T).normalize(),s[3].setComponents(l-a,d-f,p-_,E-T).normalize(),i)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,d-u,p-m,E-M).normalize();else if(s[4].setComponents(l-c,d-u,p-m,E-M).normalize(),e===Yn)s[5].setComponents(l+c,d+u,p+m,E+M).normalize();else if(e===Yr)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=RS.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(nl.x=s.normal.x>0?t.max.x:t.min.x,nl.y=s.normal.y>0?t.max.y:t.min.y,nl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var yl=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},r0=new Ut,zf=new Kn,il=new Zn,sl=new b,Ma=class extends He{constructor(t=new le,e=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;r0.copy(s).invert(),zf.copy(t.ray).applyMatrix4(r0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,_=d;g<_;g++){let m=l.getX(g);sl.fromBufferAttribute(f,m),o0(sl,m,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,_=d;g<_;g++)sl.fromBufferAttribute(f,g),o0(sl,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function o0(n,t,e,i,s,r,o){let a=zf.distanceSqToPoint(n);if(a<e){let c=new b;zf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sa=class extends Xe{constructor(t=[],e=Ss,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qs=class extends Xe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Xe{constructor(t,e,i=ti,s,r,o,a=$e,c=$e,l,h=di,f=1){if(h!==di&&h!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vl=class extends ps{constructor(t,e=ti,i=Ss,s,r,o=$e,a=$e,c,l=di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function g(_,m,p,x,T,M,E,S,R,y,A){let C=M/R,P=E/y,N=M/2,B=E/2,L=S/2,F=R+1,Z=y+1,V=0,K=0,H=new b;for(let $=0;$<Z;$++){let G=$*P-B;for(let it=0;it<F;it++){let ot=it*C-N;H[_]=ot*x,H[m]=G*T,H[p]=L,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[p]=S>0?1:-1,h.push(H.x,H.y,H.z),f.push(it/R),f.push(1-$/y),V+=1}}for(let $=0;$<y;$++)for(let G=0;G<R;G++){let it=u+G+F*$,ot=u+G+F*($+1),Nt=u+(G+1)+F*($+1),nt=u+(G+1)+F*$;c.push(it,ot,nt),c.push(ot,Nt,nt),K+=6}a.addGroup(d,K,A),d+=K,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ys=class n extends le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new b,h=new bt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ms=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,_=[],m=i/2,p=0;x(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(u,3)),this.setAttribute("uv",new $t(d,2));function x(){let M=new b,E=new b,S=0,R=(e-t)/i;for(let y=0;y<=r;y++){let A=[],C=y/r,P=C*(e-t)+t;for(let N=0;N<=s;N++){let B=N/s,L=B*c+a,F=Math.sin(L),Z=Math.cos(L);E.x=P*F,E.y=-C*i+m,E.z=P*Z,f.push(E.x,E.y,E.z),M.set(F,R,Z).normalize(),u.push(M.x,M.y,M.z),d.push(B,1-C),A.push(g++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let C=_[A][y],P=_[A+1][y],N=_[A+1][y+1],B=_[A][y+1];(t>0||A!==0)&&(h.push(C,P,B),S+=3),(e>0||A!==r-1)&&(h.push(P,N,B),S+=3)}l.addGroup(p,S,0),p+=S}function T(M){let E=g,S=new bt,R=new b,y=0,A=M===!0?t:e,C=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let L=N/s*c+a,F=Math.cos(L),Z=Math.sin(L);R.x=A*Z,R.y=m*C,R.z=A*F,f.push(R.x,R.y,R.z),u.push(0,C,0),S.x=F*.5+.5,S.y=Z*.5*C+.5,d.push(S.x,S.y),g++}for(let N=0;N<s;N++){let B=E+N,L=P+N;M===!0?h.push(L,L+1,B):h.push(L+1,L,B),y+=3}l.addGroup(p,y,M===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ea=class n extends le{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new b,u=new bt,d=new b,g=new b,_=new b,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let x=0;x<=e;x++){let T=i+x*h*s,M=Math.sin(T),E=Math.cos(T);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*E,o.push(f.x,f.y,f.z),u.x=x/e,u.y=S/(t.length-1),a.push(u.x,u.y);let R=c[3*S+0]*M,y=c[3*S+1],A=c[3*S+0]*E;l.push(R,y,A)}}for(let x=0;x<e;x++)for(let T=0;T<t.length-1;T++){let M=T+x*t.length,E=M,S=M+t.length,R=M+t.length+1,y=M+1;r.push(E,S,y),r.push(R,y,S)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Tn=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*u-o;for(let T=0;T<l;T++){let M=T*f-r;g.push(M,-x,0),_.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let T=x+l*p,M=x+l*(p+1),E=x+1+l*(p+1),S=x+1+l*p;d.push(T,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var js=class n extends le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new b,u=new b,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let x=[],T=p/i,M=o+T*a,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),R=0;p===0&&o===0?R=.5/e:p===i&&c===Math.PI&&(R=-.5/e);for(let y=0;y<=e;y++){let A=y/e,C=s+A*r;f.x=-S*Math.cos(C),f.y=E,f.z=S*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(A+R,1-T),x.push(l++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let T=h[p][x+1],M=h[p][x],E=h[p+1][x],S=h[p+1][x+1];(p!==0||o>0)&&d.push(T,M,S),(p!==i-1||c<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(a0(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(a0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function a0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function CS(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var Eh={clone:Qs,merge:un},IS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IS,this.fragmentShader=PS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=CS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new b().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ml=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gs=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jn=class extends gs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Sl=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends _s{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uf,endingEnd:Uf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ff:r=t,a=2*e-i;break;case Bf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ff:o=t,c=2*i-e;break;case Bf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+x*o[l+E]+T*o[c+E]+M*o[f+E];return r}},wl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Tl=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends _s{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),_=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[l+g],m=o[c+g],p=d*u+g*2,x=f[p],T=f[p+1],M=t*u+g*2,E=h[M],S=h[M+1],R=NS(i,e,x,E,s);r[g]=Q0(R,_,T,S,m)}return r}};function Q0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function LS(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function NS(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Q0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=LS(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var An=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Pf(t.settings)&&(i.settings={inTangents:kr(t.settings.inTangents,Array),outTangents:kr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case al:e=this.InterpolantFactoryMethodSmooth;break;case Of:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return al;case this.InterpolantFactoryMethodBezier:return Of}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Pf(this.settings)&&(c0(this.settings.inTangents,t),c0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Gt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&VM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Gt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===al,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function c0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=gl;var xs=class extends An{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ua;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="number";var Il=class extends _s{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Jt.slerpFlat(r,0,o,l-a,o,l,c);return r}},wa=class extends An{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends An{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ua;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends An{constructor(t,e,i,s){super(t,e,i,s)}};Pl.prototype.ValueTypeName="vector";var ca={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(l0(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!l0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function l0(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tg=new Ll,Ta=class{constructor(t){this.manager=t!==void 0?t:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Aa=class extends eo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lf=new Ut,h0=new b,u0=new b,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new to,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;h0.setFromMatrixPosition(t.matrixWorld),e.position.copy(h0),u0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(u0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Lf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Yr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rl=new b,ol=new Jt,fi=new b,Ca=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rl,ol,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(rl,ol,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,ol,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new b,f0=new bt,d0=new bt,tn=class extends Ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,f0,d0),e.subVectors(d0,f0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},kf=class extends Ra{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Gs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ia=class extends eo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var no=class extends Ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hf=class extends Ra{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Hf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Nf=new WeakMap,Pa=class extends Ta{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ca.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{Nf.has(o)===!0?(s&&s(Nf.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ca.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Nf.set(c,l),ca.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});ca.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hr=-90,Vr=1,Nl=class extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Hr,Vr,t,e);s.layers=this.layers,this.add(s);let r=new tn(Hr,Vr,t,e);r.layers=this.layers,this.add(r);let o=new tn(Hr,Vr,t,e);o.layers=this.layers,this.add(o);let a=new tn(Hr,Vr,t,e);a.layers=this.layers,this.add(a);let c=new tn(Hr,Vr,t,e);c.layers=this.layers,this.add(c);let l=new tn(Hr,Vr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Dl=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _d="\\[\\]\\.:\\/",DS=new RegExp("["+_d+"]","g"),xd="[^"+_d+"]",OS="[^"+_d.replace("\\.","")+"]",US=/((?:WC+[\/:])*)/.source.replace("WC",xd),FS=/(WCOD+)?/.source.replace("WCOD",OS),BS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd),zS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd),kS=new RegExp("^"+US+FS+BS+zS+"$"),HS=["material","materials","bones","map"],Vf=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(DS,"")}static parseTrackName(t){let e=kS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);HS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Vf;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NL=new Float32Array(1);var p0=new Ut,La=class{constructor(t,e,i=0,s=1/0){this.ray=new Kn(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Gt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return p0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(p0),this}intersectObject(t,e=!0,i=[]){return Gf(t,this,i,e),i.sort(m0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Gf(t[s],this,i,e);return i.sort(m0),i}};function m0(n,t){return n.distance-t.distance}function Gf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Gf(r[o],t,e,!0)}}var so=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wf=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Na=class extends jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function yd(n,t,e,i){let s=VS(i);switch(e){case cd:return n*t;case lo:return n*t/s.components*s.byteLength;case Hl:return n*t/s.components*s.byteLength;case xi:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case ld:return n*t*3/s.components*s.byteLength;case In:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case ka:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Va:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case jl:case Zl:case $l:case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:case Wa:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ph:case mh:case gh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _h:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xa:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function VS(n){switch(n){case _n:case sd:return{byteLength:1,components:1};case ao:case rd:case Cn:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case ti:case Bl:case Rn:return{byteLength:4,components:1};case od:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Sg(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ZS(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var KS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$S=`#ifdef USE_ALPHAHASH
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
#endif`,JS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nb=`#ifdef USE_AOMAP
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
#endif`,ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sb=`#ifdef USE_BATCHING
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
#endif`,rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ab=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lb=`#ifdef USE_IRIDESCENCE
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
#endif`,hb=`#ifdef USE_BUMPMAP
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yb=`#define PI 3.141592653589793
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
} // validated`,vb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mb=`vec3 transformedNormal = objectNormal;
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
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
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
#endif`,Nb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ob=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fb=`#ifdef USE_GRADIENTMAP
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
}`,Bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yb=`PhysicalMaterial material;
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
#endif`,jb=`uniform sampler2D dfgLUT;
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
}`,Zb=`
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
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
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
#endif`,$b=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jb=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,B1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,k1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nE=`#include <common>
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
}`,iE=`#if DEPTH_PACKING == 3200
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
}`,sE=`#define DISTANCE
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
}`,rE=`#define DISTANCE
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
}`,oE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cE=`uniform float scale;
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
}`,lE=`uniform vec3 diffuse;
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
}`,hE=`#include <common>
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
}`,uE=`uniform vec3 diffuse;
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
}`,fE=`#define LAMBERT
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
}`,dE=`#define LAMBERT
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
}`,pE=`#define MATCAP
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
}`,mE=`#define MATCAP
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
}`,gE=`#define NORMAL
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
}`,_E=`#define NORMAL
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
}`,xE=`#define PHONG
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
}`,yE=`#define PHONG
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
}`,vE=`#define STANDARD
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
}`,ME=`#define STANDARD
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
}`,SE=`#define TOON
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
}`,bE=`#define TOON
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
}`,EE=`uniform float size;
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
}`,wE=`uniform vec3 diffuse;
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
}`,TE=`#include <common>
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
}`,AE=`uniform vec3 color;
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
}`,RE=`uniform float rotation;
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
}`,CE=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:KS,alphahash_pars_fragment:$S,alphamap_fragment:JS,alphamap_pars_fragment:QS,alphatest_fragment:tb,alphatest_pars_fragment:eb,aomap_fragment:nb,aomap_pars_fragment:ib,batching_pars_vertex:sb,batching_vertex:rb,begin_vertex:ob,beginnormal_vertex:ab,bsdfs:cb,iridescence_fragment:lb,bumpmap_pars_fragment:hb,clipping_planes_fragment:ub,clipping_planes_pars_fragment:fb,clipping_planes_pars_vertex:db,clipping_planes_vertex:pb,color_fragment:mb,color_pars_fragment:gb,color_pars_vertex:_b,color_vertex:xb,common:yb,cube_uv_reflection_fragment:vb,defaultnormal_vertex:Mb,displacementmap_pars_vertex:Sb,displacementmap_vertex:bb,emissivemap_fragment:Eb,emissivemap_pars_fragment:wb,colorspace_fragment:Tb,colorspace_pars_fragment:Ab,envmap_fragment:Rb,envmap_common_pars_fragment:Cb,envmap_pars_fragment:Ib,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:Vb,envmap_vertex:Lb,fog_vertex:Nb,fog_pars_vertex:Db,fog_fragment:Ob,fog_pars_fragment:Ub,gradientmap_pars_fragment:Fb,lightmap_pars_fragment:Bb,lights_lambert_fragment:zb,lights_lambert_pars_fragment:kb,lights_pars_begin:Hb,lights_toon_fragment:Gb,lights_toon_pars_fragment:Wb,lights_phong_fragment:Xb,lights_phong_pars_fragment:qb,lights_physical_fragment:Yb,lights_physical_pars_fragment:jb,lights_fragment_begin:Zb,lights_fragment_maps:Kb,lights_fragment_end:$b,lightprobes_pars_fragment:Jb,logdepthbuf_fragment:Qb,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:s1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:c1,morphinstance_vertex:l1,morphcolor_vertex:h1,morphnormal_vertex:u1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:_1,normal_vertex:x1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:M1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:b1,opaque_fragment:E1,packing:w1,premultiplied_alpha_fragment:T1,project_vertex:A1,dithering_fragment:R1,dithering_pars_fragment:C1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:N1,shadowmap_vertex:D1,shadowmask_pars_fragment:O1,skinbase_vertex:U1,skinning_pars_vertex:F1,skinning_vertex:B1,skinnormal_vertex:z1,specularmap_fragment:k1,specularmap_pars_fragment:H1,tonemapping_fragment:V1,tonemapping_pars_fragment:G1,transmission_fragment:W1,transmission_pars_fragment:X1,uv_pars_fragment:q1,uv_pars_vertex:Y1,uv_vertex:j1,worldpos_vertex:Z1,background_vert:K1,background_frag:$1,backgroundCube_vert:J1,backgroundCube_frag:Q1,cube_vert:tE,cube_frag:eE,depth_vert:nE,depth_frag:iE,distance_vert:sE,distance_frag:rE,equirect_vert:oE,equirect_frag:aE,linedashed_vert:cE,linedashed_frag:lE,meshbasic_vert:hE,meshbasic_frag:uE,meshlambert_vert:fE,meshlambert_frag:dE,meshmatcap_vert:pE,meshmatcap_frag:mE,meshnormal_vert:gE,meshnormal_frag:_E,meshphong_vert:xE,meshphong_frag:yE,meshphysical_vert:vE,meshphysical_frag:ME,meshtoon_vert:SE,meshtoon_frag:bE,points_vert:EE,points_frag:wE,shadow_vert:TE,shadow_frag:AE,sprite_vert:RE,sprite_frag:CE},yt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new b},probesMax:{value:new b},probesResolution:{value:new b}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},vi={basic:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:un([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:un([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:un([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ut(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:un([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:un([yt.points,yt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:un([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:un([yt.common,yt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:un([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:un([yt.sprite,yt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:un([yt.common,yt.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:un([yt.lights,yt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};vi.physical={uniforms:un([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var wh={r:0,b:0,g:0},IE=new Ut,bg=new Yt;bg.set(-1,0,0,0,1,0,0,0,1);function PE(n,t,e,i,s,r){let o=new ut(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){let M=x.backgroundBlurriness>0;T=t.get(T,M)}return T}function g(x){let T=!1,M=d(x);M===null?m(o,a):M&&M.isColor&&(m(M,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,T){let M=d(T);M&&(M.isCubeTexture||M.mapping===Ba)?(l===void 0&&(l=new te(new $n(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Qs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(IE.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bg),l.material.toneMapped=se.getTransfer(M.colorSpace)!==de,(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new te(new Tn(2,2),new we({name:"BackgroundMaterial",uniforms:Qs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,T){x.getRGB(wh,gd(n)),e.buffers.color.setClear(wh.r,wh.g,wh.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,T=1){o.set(x),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:_,dispose:p}}function LE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,N,B,L,F){let Z=!1,V=f(P,L,B,N);r!==V&&(r=V,l(r.object)),Z=d(P,L,B,F),Z&&g(P,L,B,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(P,N,B,L),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function f(P,N,B,L){let F=L.wireframe===!0,Z=i[N.id];Z===void 0&&(Z={},i[N.id]=Z);let V=P.isInstancedMesh===!0?P.id:0,K=Z[V];K===void 0&&(K={},Z[V]=K);let H=K[B.id];H===void 0&&(H={},K[B.id]=H);let $=H[F];return $===void 0&&($=u(c()),H[F]=$),$}function u(P){let N=[],B=[],L=[];for(let F=0;F<e;F++)N[F]=0,B[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,N,B,L){let F=r.attributes,Z=N.attributes,V=0,K=B.getAttributes();for(let H in K)if(K[H].location>=0){let G=F[H],it=Z[H];if(it===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),G===void 0||G.attribute!==it||it&&G.data!==it.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(P,N,B,L){let F={},Z=N.attributes,V=0,K=B.getAttributes();for(let H in K)if(K[H].location>=0){let G=Z[H];G===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(G=P.instanceColor));let it={};it.attribute=G,G&&G.data&&(it.data=G.data),F[H]=it,V++}r.attributes=F,r.attributesNum=V,r.index=L}function _(){let P=r.newAttributes;for(let N=0,B=P.length;N<B;N++)P[N]=0}function m(P){p(P,0)}function p(P,N){let B=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;B[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),F[P]!==N&&(n.vertexAttribDivisor(P,N),F[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let B=0,L=N.length;B<L;B++)N[B]!==P[B]&&(n.disableVertexAttribArray(B),N[B]=0)}function T(P,N,B,L,F,Z,V){V===!0?n.vertexAttribIPointer(P,N,B,F,Z):n.vertexAttribPointer(P,N,B,L,F,Z)}function M(P,N,B,L){_();let F=L.attributes,Z=B.getAttributes(),V=N.defaultAttributeValues;for(let K in Z){let H=Z[K];if(H.location>=0){let $=F[K];if($===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let G=$.normalized,it=$.itemSize,ot=t.get($);if(ot===void 0)continue;let Nt=ot.buffer,nt=ot.type,st=ot.bytesPerElement,z=nt===n.INT||nt===n.UNSIGNED_INT||$.gpuType===Bl;if($.isInterleavedBufferAttribute){let Y=$.data,at=Y.stride,ft=$.offset;if(Y.isInstancedInterleavedBuffer){for(let ct=0;ct<H.locationSize;ct++)p(H.location+ct,Y.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let ct=0;ct<H.locationSize;ct++)T(H.location+ct,it/H.locationSize,nt,G,at*st,(ft+it/H.locationSize*ct)*st,z)}else{if($.isInstancedBufferAttribute){for(let Y=0;Y<H.locationSize;Y++)p(H.location+Y,$.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Y=0;Y<H.locationSize;Y++)m(H.location+Y);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let Y=0;Y<H.locationSize;Y++)T(H.location+Y,it/H.locationSize,nt,G,it*st,it/H.locationSize*Y*st,z)}}else if(V!==void 0){let G=V[K];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(H.location,G);break;case 3:n.vertexAttrib3fv(H.location,G);break;case 4:n.vertexAttrib4fv(H.location,G);break;default:n.vertexAttrib1fv(H.location,G)}}}}x()}function E(){A();for(let P in i){let N=i[P];for(let B in N){let L=N[B];for(let F in L){let Z=L[F];for(let V in Z)h(Z[V].object),delete Z[V];delete L[F]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let B in N){let L=N[B];for(let F in L){let Z=L[F];for(let V in Z)h(Z[V].object),delete Z[V];delete L[F]}}delete i[P.id]}function R(P){for(let N in i){let B=i[N];for(let L in B){let F=B[L];if(F[P.id]===void 0)continue;let Z=F[P.id];for(let V in Z)h(Z[V].object),delete Z[V];delete F[P.id]}}}function y(P){for(let N in i){let B=i[N],L=P.isInstancedMesh===!0?P.id:0,F=B[L];if(F!==void 0){for(let Z in F){let V=F[Z];for(let K in V)h(V[K].object),delete V[K];delete F[Z]}delete B[L],Object.keys(B).length===0&&delete i[N]}}}function A(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function NE(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function DE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==In&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let y=R===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==_n&&R!==Rn&&!y&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:S}}function OE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new wn,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,T=x*4,M=p.clippingState||null;c.value=M,M=h(g,u,T,d);for(let E=0;E!==T;++E)M[E]=e[E];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=d;T!==_;++T,M+=4)o.copy(f[T]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var fo=4,UE=6,FE=20,BE=256,qa=new no,eg=new ut,vd=null,Md=0,Sd=0,bd=!1,zE=new b,tr=new b,Ah=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=zE}=r;vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(vd,Md,Sd),this._renderer.xr.enabled=bd,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Cn,format:In,colorSpace:fa,depthBuffer:!1},s=ng(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ng(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=kE(r)),this._blurMaterial=VE(r,t,e),this._ggxMaterial=HE(r,t,e)}return s}_compileMaterial(t){let e=new te(new le,t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,i,s,r){let c=new tn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(eg),f.toneMapping=Qn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new te(new $n,new Vi({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,x=t.background;x?x.isColor&&(m.color.copy(x),t.background=null,p=!0):(m.color.copy(eg),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let E=this._cubeSize;uo(s,M*E,T>2?E:0,E,E),f.setRenderTarget(s),p&&f.render(_,c),f.render(t,c)}f.toneMapping=d,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ss||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ig());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;uo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,qa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=l*1.25,d=f*u,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-fo?i-g+fo:0),p=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=g-e,uo(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,qa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,uo(t,m,p,3*_,2*_),s.setRenderTarget(t),s.render(a,qa)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-fo?s-this._lodMax+fo:0),u=4*(this._cubeSize-h);uo(e,f,u,3*h,2*h),o.setRenderTarget(e),o.render(c,qa)}};function kE(n){let t=[],e=[],i=n,s=n-fo+1+UE;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,u=6,d=3,g=new Float32Array(d*u*f),_=new Float32Array(d*u*f);for(let p=0;p<f;p++){let x=p%3*2/3-1,T=p>2?0:-1,M=[x,T,0,x+2/3,T,0,x+2/3,T+1,0,x,T,0,x+2/3,T+1,0,x,T+1,0];g.set(M,d*u*p);for(let E=0;E<u;E++){let S=h[E*2]*2-1,R=h[E*2+1]*2-1;p===0?tr.set(1,R,S):p===1?tr.set(-S,1,-R):p===2?tr.set(-S,R,1):p===3?tr.set(-1,R,-S):p===4?tr.set(-S,-1,R):tr.set(S,R,-1),tr.toArray(_,(p*u+E)*d)}}let m=new le;m.setAttribute("position",new ve(g,d)),m.setAttribute("outputDirection",new ve(_,d)),e.push(new te(m,null)),i>fo&&i--}return{lodMeshes:e,sizeLods:t}}function ng(n,t,e){let i=new gn(n,t,e);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function HE(n,t,e){return new we({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:BE,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function VE(n,t,e){return new we({name:"SphericalGaussianBlur",defines:{SAMPLES:FE,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ig(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function sg(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ih(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Rh=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:gi});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=Ue),new Nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function GE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ol||d===Ul)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Rh(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",l),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,g=d===Ol||d===Ul,_=d===Ss||d===$s;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ah(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new Ah(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===Ol?u.mapping=Ss:d===Ul&&(u.mapping=$s),u}function c(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function l(u){let d=u.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function WE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vs("WebGLRenderer: "+i+" extension not supported."),s}}}function XE(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,_=0;if(g===void 0)return;if(d!==null){let x=d.array;_=d.version;for(let T=0,M=x.length;T<M;T+=3){let E=x[T+0],S=x[T+1],R=x[T+2];u.push(E,S,S,R,R,E)}}else{let x=g.array;_=g.version;for(let T=0,M=x.length/3-1;T<M;T+=3){let E=T+0,S=T+1,R=T+2;u.push(E,S,S,R,R,E)}}let m=new(g.count>=65535?_a:Xs)(u,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function qE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function YE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jE(n,t,e){let i=new WeakMap,s=new ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let A=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=a.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*f),R=new ma(S,M,E,f);R.type=Rn,R.needsUpdate=!0;let y=T*4;for(let C=0;C<f;C++){let P=m[C],N=p[C],B=x[C],L=M*E*4*C;for(let F=0;F<P.count;F++){let Z=F*y;d===!0&&(s.fromBufferAttribute(P,F),S[L+Z+0]=s.x,S[L+Z+1]=s.y,S[L+Z+2]=s.z,S[L+Z+3]=0),g===!0&&(s.fromBufferAttribute(N,F),S[L+Z+4]=s.x,S[L+Z+5]=s.y,S[L+Z+6]=s.z,S[L+Z+7]=0),_===!0&&(s.fromBufferAttribute(B,F),S[L+Z+8]=s.x,S[L+Z+9]=s.y,S[L+Z+10]=s.z,S[L+Z+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new bt(M,E)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ZE(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var KE={[$f]:"LINEAR_TONE_MAPPING",[Jf]:"REINHARD_TONE_MAPPING",[Qf]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[nd]:"NEUTRAL_TONE_MAPPING",[Fa]:"CUSTOM_TONE_MAPPING"};function $E(n,t,e,i,s,r){let o=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new le;l.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new $t([0,2,0,0,2,0],2));let h=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new te(l,h),u=new no(-1,1,1,-1,0,1),d=null,g=null,_=!1,m,p=null,x=[],T=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),c!==null&&c.setSize(M,E);for(let S=0;S<x.length;S++){let R=x[S];R.setSize&&R.setSize(M,E)}},this.setEffects=function(M){x=M,T=x.length>0&&x[0].isRenderPass===!0;let E=o.width,S=o.height;x.length>0&&a===null&&(a=new gn(E,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(E,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<x.length;R++){let y=x[R];y.setSize&&y.setSize(E,S)}},this.begin=function(M,E){if(_||M.toneMapping===Qn&&x.length===0)return!1;if(p=E,E!==null){let S=E.width,R=E.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return T===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Qn,!0},this.hasRenderPass=function(){return T},this.end=function(M,E){M.toneMapping=m,_=!0;let S=o,R=a;for(let y=0;y<x.length;y++){let A=x[y];A.enabled!==!1&&(A.render(M,R,S,E),A.needsSwap!==!1&&(S=R,R=R===a?c:a))}if(d!==M.outputColorSpace||g!==M.toneMapping){d=M.outputColorSpace,g=M.toneMapping,h.defines={},se.getTransfer(d)===de&&(h.defines.SRGB_TRANSFER="");let y=KE[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(p),M.render(f,u),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Eg=new Xe,Td=new ps(1,1),wg=new ma,Tg=new pi,Ag=new Sa,rg=[],og=[],ag=new Float32Array(16),cg=new Float32Array(9),lg=new Float32Array(4);function mo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=rg[s];if(r===void 0&&(r=new Float32Array(s),rg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ph(n,t){let e=og[t];e===void 0&&(e=new Int32Array(t),og[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function JE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function QE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function tw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function ew(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function nw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;lg.set(i),n.uniformMatrix2fv(this.addr,!1,lg),je(e,i)}}function iw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;cg.set(i),n.uniformMatrix3fv(this.addr,!1,cg),je(e,i)}}function sw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;ag.set(i),n.uniformMatrix4fv(this.addr,!1,ag),je(e,i)}}function rw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ow(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function aw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function cw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function lw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function uw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function fw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function dw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Td.compareFunction=e.isReversedDepthBuffer()?bh:Sh,r=Td):r=Eg,e.setTexture2D(t||r,s)}function pw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Tg,s)}function mw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ag,s)}function gw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wg,s)}function _w(n){switch(n){case 5126:return JE;case 35664:return QE;case 35665:return tw;case 35666:return ew;case 35674:return nw;case 35675:return iw;case 35676:return sw;case 5124:case 35670:return rw;case 35667:case 35671:return ow;case 35668:case 35672:return aw;case 35669:case 35673:return cw;case 5125:return lw;case 36294:return hw;case 36295:return uw;case 36296:return fw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}function xw(n,t){n.uniform1fv(this.addr,t)}function yw(n,t){let e=mo(t,this.size,2);n.uniform2fv(this.addr,e)}function vw(n,t){let e=mo(t,this.size,3);n.uniform3fv(this.addr,e)}function Mw(n,t){let e=mo(t,this.size,4);n.uniform4fv(this.addr,e)}function Sw(n,t){let e=mo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bw(n,t){let e=mo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ew(n,t){let e=mo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ww(n,t){n.uniform1iv(this.addr,t)}function Tw(n,t){n.uniform2iv(this.addr,t)}function Aw(n,t){n.uniform3iv(this.addr,t)}function Rw(n,t){n.uniform4iv(this.addr,t)}function Cw(n,t){n.uniform1uiv(this.addr,t)}function Iw(n,t){n.uniform2uiv(this.addr,t)}function Pw(n,t){n.uniform3uiv(this.addr,t)}function Lw(n,t){n.uniform4uiv(this.addr,t)}function Nw(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Td:o=Eg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Dw(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Tg,r[o])}function Ow(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ag,r[o])}function Uw(n,t,e){let i=this.cache,s=t.length,r=Ph(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wg,r[o])}function Fw(n){switch(n){case 5126:return xw;case 35664:return yw;case 35665:return vw;case 35666:return Mw;case 35674:return Sw;case 35675:return bw;case 35676:return Ew;case 5124:case 35670:return ww;case 35667:case 35671:return Tw;case 35668:case 35672:return Aw;case 35669:case 35673:return Rw;case 5125:return Cw;case 36294:return Iw;case 36295:return Pw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Nw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return Uw}}var Ad=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_w(e.type)}},Rd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fw(e.type)}},Cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function hg(n,t){n.seq.push(t),n.map[t.id]=t}function Bw(n,t,e){let i=n.name,s=i.length;for(Ed.lastIndex=0;;){let r=Ed.exec(i),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hg(e,l===void 0?new Ad(a,n,t):new Rd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Cd(a),hg(e,f)),e=f}}}var po=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Bw(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ug(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var zw=37297,kw=0;function Hw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var fg=new Yt;function Vw(n){se._getMatrix(fg,se.workingColorSpace,n);let t=`mat3( ${fg.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case da:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function dg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Hw(n.getShaderSource(t),a)}else return r}function Gw(n,t){let e=Vw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Ww={[$f]:"Linear",[Jf]:"Reinhard",[Qf]:"Cineon",[td]:"ACESFilmic",[ed]:"AgX",[nd]:"Neutral",[Fa]:"Custom"};function Xw(n,t){let e=Ww[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Th=new b;function qw(){se.getLuminanceCoefficients(Th);let n=Th.x.toFixed(4),t=Th.y.toFixed(4),e=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function jw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ja(n){return n!==""}function pg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Id(n){return n.replace(Kw,Jw)}var $w=new Map;function Jw(n,t){let e=Wt[t];if(e===void 0){let i=$w.get(t);if(i!==void 0)e=Wt[i],kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Id(e)}var Qw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gg(n){return n.replace(Qw,tT)}function tT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _g(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var eT={[Zs]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function nT(n){return eT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iT={[Ss]:"ENVMAP_TYPE_CUBE",[$s]:"ENVMAP_TYPE_CUBE",[Ba]:"ENVMAP_TYPE_CUBE_UV"};function sT(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":iT[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var rT={[$s]:"ENVMAP_MODE_REFRACTION"};function oT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aT={[Kf]:"ENVMAP_BLENDING_MULTIPLY",[O0]:"ENVMAP_BLENDING_MIX",[U0]:"ENVMAP_BLENDING_ADD"};function cT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aT[n.combine]||"ENVMAP_BLENDING_NONE"}function lT(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function hT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=nT(e),l=sT(e),h=oT(e),f=cT(e),u=lT(e),d=Yw(e),g=jw(r),_=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ja).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ja).join(`
`),p.length>0&&(p+=`
`)):(m=[_g(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),p=[_g(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Xw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Gw("linearToOutputTexel",e.outputColorSpace),qw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ja).join(`
`)),o=Id(o),o=pg(o,e),o=mg(o,e),a=Id(a),a=pg(a,e),a=mg(a,e),o=gg(o),a=gg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=x+m+o,M=x+p+a,E=ug(s,s.VERTEX_SHADER,T),S=ug(s,s.FRAGMENT_SHADER,M);s.attachShader(_,E),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(S)||"",F=N.trim(),Z=B.trim(),V=L.trim(),K=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,S);else{let $=dg(s,E,"vertex"),G=dg(s,S,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+$+`
`+G)}else F!==""?kt("WebGLProgram: Program Info Log:",F):(Z===""||V==="")&&(H=!1);H&&(P.diagnostics={runnable:K,programLog:F,vertexShader:{log:Z,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(E),s.deleteShader(S),y=new po(s,_),A=Zw(s,_)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,zw)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kw++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}var uT=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ld(t),e.set(t,i)),i}},Ld=class{constructor(t){this.id=uT++,this.code=t,this.usedTimes=0}};function fT(n){return n===xi||n===Wa||n===Xa}function dT(n,t,e,i,s,r){let o=new Kr,a=new Pd,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,A,C,P,N,B){let L=P.fog,F=N.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=t.get(y.envMap||Z,V),H=K&&K.mapping===Ba?K.image.height:null,$=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&kt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let G=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=G!==void 0?G.length:0,ot=0;F.morphAttributes.position!==void 0&&(ot=1),F.morphAttributes.normal!==void 0&&(ot=2),F.morphAttributes.color!==void 0&&(ot=3);let Nt,nt,st,z;if($){let be=vi[$];Nt=be.vertexShader,nt=be.fragmentShader}else{Nt=y.vertexShader,nt=y.fragmentShader;let be=a.getVertexShaderStage(y),ue=a.getFragmentShaderStage(y);a.update(y,be,ue),st=be.id,z=ue.id}let Y=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),ft=N.isInstancedMesh===!0,ct=N.isBatchedMesh===!0,It=!!y.map,ce=!!y.matcap,Xt=!!K,Zt=!!y.aoMap,re=!!y.lightMap,qt=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,Be=!!y.displacementMap,Qe=!!y.emissiveMap,Te=!!y.metalnessMap,Pe=!!y.roughnessMap,U=y.anisotropy>0,on=y.clearcoat>0,me=y.dispersion>0,I=y.retroreflectivity>0,v=y.iridescence>0,k=y.sheen>0,q=y.transmission>0,J=U&&!!y.anisotropyMap,ht=on&&!!y.clearcoatMap,dt=on&&!!y.clearcoatNormalMap,Q=on&&!!y.clearcoatRoughnessMap,et=v&&!!y.iridescenceMap,mt=v&&!!y.iridescenceThicknessMap,Ft=k&&!!y.sheenColorMap,vt=k&&!!y.sheenRoughnessMap,gt=!!y.specularMap,Bt=!!y.specularColorMap,Vt=!!y.specularIntensityMap,Kt=q&&!!y.transmissionMap,O=q&&!!y.thicknessMap,_t=!!y.gradientMap,tt=!!y.alphaMap,xt=y.alphaTest>0,wt=!!y.alphaHash,rt=!!y.extensions,zt=Qn;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(zt=n.toneMapping);let Dt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Nt,fragmentShader:nt,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:ct,batchingColor:ct&&N._colorsTexture!==null,instancing:ft,instancingColor:ft&&N.instanceColor!==null,instancingMorph:ft&&N.morphTexture!==null,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:ce,envMap:Xt,envMapMode:Xt&&K.mapping,envMapCubeUVHeight:H,aoMap:Zt,lightMap:re,bumpMap:qt,normalMap:_e,displacementMap:Be,emissiveMap:Qe,normalMapObjectSpace:_e&&y.normalMapType===k0,normalMapTangentSpace:_e&&y.normalMapType===vh,packedNormalMap:_e&&y.normalMapType===vh&&fT(y.normalMap.format),metalnessMap:Te,roughnessMap:Pe,anisotropy:U,anisotropyMap:J,clearcoat:on,clearcoatMap:ht,clearcoatNormalMap:dt,clearcoatRoughnessMap:Q,dispersion:me,retroreflection:I,iridescence:v,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:k,sheenColorMap:Ft,sheenRoughnessMap:vt,specularMap:gt,specularColorMap:Bt,specularIntensityMap:Vt,transmission:q,transmissionMap:Kt,thicknessMap:O,gradientMap:_t,opaque:y.transparent===!1&&y.blending===oo&&y.alphaToCoverage===!1,alphaMap:tt,alphaTest:xt,alphaHash:wt,combine:y.combine,mapUv:It&&g(y.map.channel),aoMapUv:Zt&&g(y.aoMap.channel),lightMapUv:re&&g(y.lightMap.channel),bumpMapUv:qt&&g(y.bumpMap.channel),normalMapUv:_e&&g(y.normalMap.channel),displacementMapUv:Be&&g(y.displacementMap.channel),emissiveMapUv:Qe&&g(y.emissiveMap.channel),metalnessMapUv:Te&&g(y.metalnessMap.channel),roughnessMapUv:Pe&&g(y.roughnessMap.channel),anisotropyMapUv:J&&g(y.anisotropyMap.channel),clearcoatMapUv:ht&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:vt&&g(y.sheenRoughnessMap.channel),specularMapUv:gt&&g(y.specularMap.channel),specularColorMapUv:Bt&&g(y.specularColorMap.channel),specularIntensityMapUv:Vt&&g(y.specularIntensityMap.channel),transmissionMapUv:Kt&&g(y.transmissionMap.channel),thicknessMapUv:O&&g(y.thicknessMap.channel),alphaMapUv:tt&&g(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_e||U),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(It||tt),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ot,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:Qe&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function m(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)A.push(C),A.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(p(A,y),x(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function p(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function x(y,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function T(y){let A=d[y.type],C;if(A){let P=vi[A];C=Eh.clone(P.uniforms)}else C=y.uniforms;return C}function M(y,A){let C=h.get(A);return C!==void 0?++C.usedTimes:(C=new hT(n,A,y,s),l.push(C),h.set(A,C)),C}function E(y){if(--y.usedTimes===0){let A=l.indexOf(y);l[A]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:T,acquireProgram:M,releaseProgram:E,releaseShaderCache:S,programs:l,dispose:R}}function pT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function mT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,_,m,p){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=g,x.materialVariant=o(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=p),t++,x}function c(u,d,g,_,m,p,x){x.reversedDepth===!0&&(m=-m);let T=a(u,d,g,_,m,p);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(u,d,g,_,m,p){let x=a(u,d,g,_,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||mT),i.length>1&&i.sort(d||xg),s.length>1&&s.sort(d||xg)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function gT(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new yg,n.set(i,[o])):s>=r.length?(o=new yg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function _T(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new b,color:new ut};break;case"SpotLight":e={position:new b,direction:new b,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new b,halfWidth:new b,halfHeight:new b};break}return n[t.id]=e,e}}}function xT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var yT=0;function vT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function MT(n){let t=new _T,e=xT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new b);let s=new b,r=new Ut,o=new Ut;function a(l){let h=0,f=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,x=0,T=0,M=0,E=0,S=0,R=0,y=0,A=0,C=0;l.sort(vT);for(let N=0,B=l.length;N<B;N++){let L=l[N],F=L.color,Z=L.intensity,V=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xi?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*Z,f+=F.g*Z,u+=F.b*Z;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],Z);C++}else if(L.isSunLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,G=e.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=G,i.sunShadowMap[g]=K;let it=$.getViewportCount();for(let ot=0;ot<it;ot++)i.sunShadowMatrix[_+ot]=$.getMatrix(ot),i.sunShadowCascade[_+ot]=$._cascadeData[ot];_+=it,g++}i.sun[d]=H,d++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,G=e.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=H,m++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(F).multiplyScalar(Z),H.distance=V,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[x]=H;let $=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,$.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=$.matrix,L.castShadow){let G=e.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=K,R++}x++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy(F).multiplyScalar(Z),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=H,T++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let $=L.shadow,G=e.get(L);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=L.shadow.matrix,S++}i.point[p]=H,p++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(Z),H.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[M]=H,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==T||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==S||P.numSpotShadows!==R||P.numSpotMaps!==y||P.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=T,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.sunLength=d,P.directionalLength=m,P.pointLength=p,P.spotLength=x,P.rectAreaLength=T,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=S,P.numSpotShadows=R,P.numSpotMaps=y,P.numLightProbes=C,i.version=yT++)}function c(l,h){let f=0,u=0,d=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let x=0,T=l.length;x<T;x++){let M=l[x];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:i}}function vg(n){let t=new MT(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function o(u){e.push(u)}function a(u){i.push(u)}function c(u){s.push(u)}function l(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function ST(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vg(n),t.set(s,[a])):r>=o.length?(a=new vg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var bT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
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
}`,wT=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],TT=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],Mg=new Ut,Ya=new b,wd=new b;function AT(n,t,e){let i=new to,s=new bt,r=new bt,o=new ne,a=new Sl,c=new bl,l={},h=e.maxTextureSize,f={[mi]:nn,[nn]:mi,[hn]:hn},u=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:bT,fragmentShader:ET}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new te(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(S,R,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===x0&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(gi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==this.type;B&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=S.length;L<F;L++){let Z=S[L],V=Z.shadow;if(V===void 0){kt("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ro){if(Z.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new gn(s.x,s.y,{format:xi,type:Cn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new ps(s.x,s.y,Rn),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=di,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=$e,V.map.depthTexture.magFilter=$e}else Z.isPointLight?(V.map=new Rh(s.x),V.map.depthTexture=new vl(s.x,ti)):(V.map=new gn(s.x,s.y),V.map.depthTexture=new ps(s.x,s.y,ti)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=di,this.type===Zs?(V.map.depthTexture.compareFunction=H?bh:Sh,V.map.depthTexture.minFilter=Ue,V.map.depthTexture.magFilter=Ue):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=$e,V.map.depthTexture.magFilter=$e);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let $=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,y);for(let G=0;G<$;G++){let it=V.getCamera(G);if(Z.isPointLight){let ot=V.camera,Nt=V.matrix,nt=Z.distance||ot.far;nt!==ot.far&&(ot.far=nt,ot.updateProjectionMatrix()),Ya.setFromMatrixPosition(Z.matrixWorld),ot.position.copy(Ya),wd.copy(ot.position),wd.add(wT[G]),ot.up.copy(TT[G]),ot.lookAt(wd),ot.updateMatrixWorld(),Nt.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Mg.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Mg,ot.coordinateSystem,ot.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,G),n.clear();else{G===0&&(n.setRenderTarget(V.map),n.clear());let ot=V.getViewport(G);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),N.viewport(o)}i=V.getFrustum(G),M(R,y,it,Z,this.type)}V.isPointLightShadow!==!0&&this.type===ro&&x(V,y),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(A,C,P)};function x(S,R){let y=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new gn(s.x,s.y,{format:xi,type:Cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,y,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,y,d,_,null)}function T(S,R,y,A){let C=null,P=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=C.uuid,B=R.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let F=L[B];F===void 0&&(F=C.clone(),L[B]=F,R.addEventListener("dispose",E)),C=F}if(C.visible=R.visible,C.wireframe=R.wireframe,A===ro?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:f[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=y}return C}function M(S,R,y,A,C){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===ro)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let B=t.update(S),L=S.material;if(Array.isArray(L)){let F=B.groups;for(let Z=0,V=F.length;Z<V;Z++){let K=F[Z],H=L[K.materialIndex];if(H&&H.visible){let $=T(S,H,A,C);S.onBeforeShadow(n,S,R,y,B,$,K),n.renderBufferDirect(y,null,B,$,S,K),S.onAfterShadow(n,S,R,y,B,$,K)}}}else if(L.visible){let F=T(S,L,A,C);S.onBeforeShadow(n,S,R,y,B,F,null),n.renderBufferDirect(y,null,B,F,S,null),S.onAfterShadow(n,S,R,y,B,F,null)}}let N=S.children;for(let B=0,L=N.length;B<L;B++)M(N[B],R,y,A,C)}function E(S){S.target.removeEventListener("dispose",E);for(let y in l){let A=l[y],C=S.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function RT(n,t){function e(){let O=!1,_t=new ne,tt=null,xt=new ne(0,0,0,0);return{setMask:function(wt){tt!==wt&&!O&&(n.colorMask(wt,wt,wt,wt),tt=wt)},setLocked:function(wt){O=wt},setClear:function(wt,rt,zt,Dt,be){be===!0&&(wt*=Dt,rt*=Dt,zt*=Dt),_t.set(wt,rt,zt,Dt),xt.equals(_t)===!1&&(n.clearColor(wt,rt,zt,Dt),xt.copy(_t))},reset:function(){O=!1,tt=null,xt.set(-1,0,0,0)}}}function i(){let O=!1,_t=!1,tt=null,xt=null,wt=null;return{setReversed:function(rt){if(_t!==rt){let zt=t.get("EXT_clip_control");rt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),_t=rt;let Dt=wt;wt=null,this.setClear(Dt)}},getReversed:function(){return _t},setTest:function(rt){rt?Y(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(rt){tt!==rt&&!O&&(n.depthMask(rt),tt=rt)},setFunc:function(rt){if(_t&&(rt=$0[rt]),xt!==rt){switch(rt){case ll:n.depthFunc(n.NEVER);break;case Xr:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case qr:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=rt}},setLocked:function(rt){O=rt},setClear:function(rt){wt!==rt&&(wt=rt,_t&&(rt=1-rt),n.clearDepth(rt))},reset:function(){O=!1,tt=null,xt=null,wt=null,_t=!1}}}function s(){let O=!1,_t=null,tt=null,xt=null,wt=null,rt=null,zt=null,Dt=null,be=null;return{setTest:function(ue){O||(ue?Y(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(ue){_t!==ue&&!O&&(n.stencilMask(ue),_t=ue)},setFunc:function(ue,Gn,hi){(tt!==ue||xt!==Gn||wt!==hi)&&(n.stencilFunc(ue,Gn,hi),tt=ue,xt=Gn,wt=hi)},setOp:function(ue,Gn,hi){(rt!==ue||zt!==Gn||Dt!==hi)&&(n.stencilOp(ue,Gn,hi),rt=ue,zt=Gn,Dt=hi)},setLocked:function(ue){O=ue},setClear:function(ue){be!==ue&&(n.clearStencil(ue),be=ue)},reset:function(){O=!1,_t=null,tt=null,xt=null,wt=null,rt=null,zt=null,Dt=null,be=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],_=null,m=!1,p=null,x=null,T=null,M=null,E=null,S=null,R=null,y=new ut(0,0,0),A=0,C=!1,P=null,N=null,B=null,L=null,F=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=K>=2);let $=null,G={},it=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),Nt=new ne().fromArray(it),nt=new ne().fromArray(ot);function st(O,_t,tt,xt){let wt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(O,rt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<tt;zt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(_t+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return rt}let z={};z[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(qr),qt(!1),_e(Xf),Y(n.CULL_FACE),Zt(gi);function Y(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function at(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ft(O,_t){return u[O]!==_t?(n.bindFramebuffer(O,_t),u[O]=_t,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function ct(O,_t){let tt=g,xt=!1;if(O){tt=d.get(_t),tt===void 0&&(tt=[],d.set(_t,tt));let wt=O.textures;if(tt.length!==wt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,zt=wt.length;rt<zt;rt++)tt[rt]=n.COLOR_ATTACHMENT0+rt;tt.length=wt.length,xt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,xt=!0);xt&&n.drawBuffers(tt)}function It(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let ce={[Ks]:n.FUNC_ADD,[y0]:n.FUNC_SUBTRACT,[v0]:n.FUNC_REVERSE_SUBTRACT};ce[M0]=n.MIN,ce[S0]=n.MAX;let Xt={[b0]:n.ZERO,[Oa]:n.ONE,[E0]:n.SRC_COLOR,[Zf]:n.SRC_ALPHA,[I0]:n.SRC_ALPHA_SATURATE,[R0]:n.DST_COLOR,[T0]:n.DST_ALPHA,[w0]:n.ONE_MINUS_SRC_COLOR,[Ua]:n.ONE_MINUS_SRC_ALPHA,[C0]:n.ONE_MINUS_DST_COLOR,[A0]:n.ONE_MINUS_DST_ALPHA,[P0]:n.CONSTANT_COLOR,[L0]:n.ONE_MINUS_CONSTANT_COLOR,[N0]:n.CONSTANT_ALPHA,[D0]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(O,_t,tt,xt,wt,rt,zt,Dt,be,ue){if(O===gi){m===!0&&(at(n.BLEND),m=!1);return}if(m===!1&&(Y(n.BLEND),m=!0),O!==Da){if(O!==p||ue!==C){if((x!==Ks||E!==Ks)&&(n.blendEquation(n.FUNC_ADD),x=Ks,E=Ks),ue)switch(O){case oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qf:n.blendFunc(n.ONE,n.ONE);break;case Yf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",O);break}else switch(O){case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yf:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jf:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",O);break}T=null,M=null,S=null,R=null,y.set(0,0,0),A=0,p=O,C=ue}return}wt=wt||_t,rt=rt||tt,zt=zt||xt,(_t!==x||wt!==E)&&(n.blendEquationSeparate(ce[_t],ce[wt]),x=_t,E=wt),(tt!==T||xt!==M||rt!==S||zt!==R)&&(n.blendFuncSeparate(Xt[tt],Xt[xt],Xt[rt],Xt[zt]),T=tt,M=xt,S=rt,R=zt),(Dt.equals(y)===!1||be!==A)&&(n.blendColor(Dt.r,Dt.g,Dt.b,be),y.copy(Dt),A=be),p=O,C=!1}function re(O,_t){O.side===hn?at(n.CULL_FACE):Y(n.CULL_FACE);let tt=O.side===nn;_t&&(tt=!tt),qt(tt),O.blending===oo&&O.transparent===!1?Zt(gi):Zt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let xt=O.stencilWrite;a.setTest(xt),xt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Qe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function _e(O){O!==g0?(Y(n.CULL_FACE),O!==N&&(O===Xf?n.cullFace(n.BACK):O===_0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),N=O}function Be(O){O!==B&&(V&&n.lineWidth(O),B=O)}function Qe(O,_t,tt){O?(Y(n.POLYGON_OFFSET_FILL),(L!==_t||F!==tt)&&(L=_t,F=tt,o.getReversed()&&(_t=-_t),n.polygonOffset(_t,tt))):at(n.POLYGON_OFFSET_FILL)}function Te(O){O?Y(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function Pe(O){O===void 0&&(O=n.TEXTURE0+Z-1),$!==O&&(n.activeTexture(O),$=O)}function U(O,_t,tt){tt===void 0&&($===null?tt=n.TEXTURE0+Z-1:tt=$);let xt=G[tt];xt===void 0&&(xt={type:void 0,texture:void 0},G[tt]=xt),(xt.type!==O||xt.texture!==_t)&&($!==tt&&(n.activeTexture(tt),$=tt),n.bindTexture(O,_t||z[O]),xt.type=O,xt.texture=_t)}function on(){let O=G[$];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function v(){try{n.texSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function k(){try{n.texSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function ht(){try{n.texStorage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function dt(){try{n.texStorage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Q(){try{n.texImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function et(){try{n.texImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function mt(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function Ft(O,_t){f[O]!==_t&&(n.pixelStorei(O,_t),f[O]=_t)}function vt(O){Nt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Nt.copy(O))}function gt(O){nt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),nt.copy(O))}function Bt(O,_t){let tt=l.get(_t);tt===void 0&&(tt=new WeakMap,l.set(_t,tt));let xt=tt.get(O);xt===void 0&&(xt=n.getUniformBlockIndex(_t,O.name),tt.set(O,xt))}function Vt(O,_t){let xt=l.get(_t).get(O);c.get(_t)!==xt&&(n.uniformBlockBinding(_t,xt,O.__bindingPointIndex),c.set(_t,xt))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},$=null,G={},u={},d=new WeakMap,g=[],_=null,m=!1,p=null,x=null,T=null,M=null,E=null,S=null,R=null,y=new ut(0,0,0),A=0,C=!1,P=null,N=null,B=null,L=null,F=null,Nt.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:at,bindFramebuffer:ft,drawBuffers:ct,useProgram:It,setBlending:Zt,setMaterial:re,setFlipSided:qt,setCullFace:_e,setLineWidth:Be,setPolygonOffset:Qe,setScissorTest:Te,activeTexture:Pe,bindTexture:U,unbindTexture:on,compressedTexImage2D:me,compressedTexImage3D:I,texImage2D:Q,texImage3D:et,pixelStorei:Ft,getParameter:mt,updateUBOMapping:Bt,uniformBlockBinding:Vt,texStorage2D:ht,texStorage3D:dt,texSubImage2D:v,texSubImage3D:k,compressedTexSubImage2D:q,compressedTexSubImage3D:J,scissor:vt,viewport:gt,reset:Kt}}function CT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,v){return g?new OffscreenCanvas(I,v):pa("canvas")}function m(I,v,k){let q=1,J=me(I);if((J.width>k||J.height>k)&&(q=k/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ht=Math.floor(q*J.width),dt=Math.floor(q*J.height);u===void 0&&(u=_(ht,dt));let Q=v?_(ht,dt):u;return Q.width=ht,Q.height=dt,Q.getContext("2d").drawImage(I,0,0,ht,dt),kt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ht+"x"+dt+")."),Q}else return"data"in I&&kt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function p(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,v,k,q,J,ht=!1){if(I!==null){if(n[I]!==void 0)return n[I];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let dt;q&&(dt=t.get("EXT_texture_norm16"),dt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=v;if(v===n.RED&&(k===n.FLOAT&&(Q=n.R32F),k===n.HALF_FLOAT&&(Q=n.R16F),k===n.UNSIGNED_BYTE&&(Q=n.R8),k===n.UNSIGNED_SHORT&&dt&&(Q=dt.R16_EXT),k===n.SHORT&&dt&&(Q=dt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.R8UI),k===n.UNSIGNED_SHORT&&(Q=n.R16UI),k===n.UNSIGNED_INT&&(Q=n.R32UI),k===n.BYTE&&(Q=n.R8I),k===n.SHORT&&(Q=n.R16I),k===n.INT&&(Q=n.R32I)),v===n.RG&&(k===n.FLOAT&&(Q=n.RG32F),k===n.HALF_FLOAT&&(Q=n.RG16F),k===n.UNSIGNED_BYTE&&(Q=n.RG8),k===n.UNSIGNED_SHORT&&dt&&(Q=dt.RG16_EXT),k===n.SHORT&&dt&&(Q=dt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RG8UI),k===n.UNSIGNED_SHORT&&(Q=n.RG16UI),k===n.UNSIGNED_INT&&(Q=n.RG32UI),k===n.BYTE&&(Q=n.RG8I),k===n.SHORT&&(Q=n.RG16I),k===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),k===n.UNSIGNED_INT&&(Q=n.RGB32UI),k===n.BYTE&&(Q=n.RGB8I),k===n.SHORT&&(Q=n.RGB16I),k===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),k===n.UNSIGNED_INT&&(Q=n.RGBA32UI),k===n.BYTE&&(Q=n.RGBA8I),k===n.SHORT&&(Q=n.RGBA16I),k===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGB16_EXT),k===n.SHORT&&dt&&(Q=dt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let et=ht?da:se.getTransfer(J);k===n.FLOAT&&(Q=n.RGBA32F),k===n.HALF_FLOAT&&(Q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Q=et===de?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&dt&&(Q=dt.RGBA16_EXT),k===n.SHORT&&dt&&(Q=dt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function E(I,v){let k;return I?v===null||v===ti||v===co?k=n.DEPTH24_STENCIL8:v===Rn?k=n.DEPTH32F_STENCIL8:v===ao&&(k=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ti||v===co?k=n.DEPTH_COMPONENT24:v===Rn?k=n.DEPTH_COMPONENT32F:v===ao&&(k=n.DEPTH_COMPONENT16),k}function S(I,v){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==Ue?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function R(I){let v=I.target;v.removeEventListener("dispose",R),A(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&f.delete(v)}function y(I){let v=I.target;v.removeEventListener("dispose",y),P(v)}function A(I){let v=i.get(I);if(v.__webglInit===void 0)return;let k=I.source,q=d.get(k);if(q){let J=q[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(I),Object.keys(q).length===0&&d.delete(k)}i.remove(I)}function C(I){let v=i.get(I);n.deleteTexture(v.__webglTexture);let k=I.source,q=d.get(k);delete q[v.__cacheKey],o.memory.textures--}function P(I){let v=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let J=0;J<v.__webglFramebuffer[q].length;J++)n.deleteFramebuffer(v.__webglFramebuffer[q][J]);else n.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)n.deleteFramebuffer(v.__webglFramebuffer[q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=I.textures;for(let q=0,J=k.length;q<J;q++){let ht=i.get(k[q]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),o.memory.textures--),i.remove(k[q])}i.remove(I)}let N=0;function B(){N=0}function L(){return N}function F(I){N=I}function Z(){let I=N;return I>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function V(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function K(I,v){let k=i.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let q=I.image;if(q===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(k,I,v);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function H(I,v){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){at(k,I,v);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function $(I,v){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){at(k,I,v);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function G(I,v){let k=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){ft(k,I,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}let it={[fs]:n.REPEAT,[Bn]:n.CLAMP_TO_EDGE,[ml]:n.MIRRORED_REPEAT},ot={[$e]:n.NEAREST,[B0]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[_i]:n.LINEAR_MIPMAP_LINEAR},Nt={[H0]:n.NEVER,[q0]:n.ALWAYS,[V0]:n.LESS,[Sh]:n.LEQUAL,[G0]:n.EQUAL,[bh]:n.GEQUAL,[W0]:n.GREATER,[X0]:n.NOTEQUAL};function nt(I,v){if(v.type===Rn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ue||v.magFilter===Fl||v.magFilter===za||v.magFilter===_i||v.minFilter===Ue||v.minFilter===Fl||v.minFilter===za||v.minFilter===_i)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,it[v.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,it[v.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,it[v.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ot[v.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ot[v.minFilter]),v.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Nt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$e||v.minFilter!==za&&v.minFilter!==_i||v.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function st(I,v){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",R));let q=v.source,J=d.get(q);J===void 0&&(J={},d.set(q,J));let ht=V(v);if(ht!==I.__cacheKey){J[ht]===void 0&&(J[ht]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[ht].usedTimes++;let dt=J[I.__cacheKey];dt!==void 0&&(J[I.__cacheKey].usedTimes--,dt.usedTimes===0&&C(v)),I.__cacheKey=ht,I.__webglTexture=J[ht].texture}return k}function z(I,v,k){return Math.floor(Math.floor(I/k)/v)}function Y(I,v,k,q){let ht=I.updateRanges;if(ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,q,v.data);else{ht.sort((Ft,vt)=>Ft.start-vt.start);let dt=0;for(let Ft=1;Ft<ht.length;Ft++){let vt=ht[dt],gt=ht[Ft],Bt=vt.start+vt.count,Vt=z(gt.start,v.width,4),Kt=z(vt.start,v.width,4);gt.start<=Bt+1&&Vt===Kt&&z(gt.start+gt.count-1,v.width,4)===Vt?vt.count=Math.max(vt.count,gt.start+gt.count-vt.start):(++dt,ht[dt]=gt)}ht.length=dt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Ft=0,vt=ht.length;Ft<vt;Ft++){let gt=ht[Ft],Bt=Math.floor(gt.start/4),Vt=Math.ceil(gt.count/4),Kt=Bt%v.width,O=Math.floor(Bt/v.width),_t=Vt,tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),e.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Kt,O,_t,tt,k,q,v.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function at(I,v,k){let q=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=n.TEXTURE_3D);let J=st(I,v),ht=v.source;e.bindTexture(q,I.__webglTexture,n.TEXTURE0+k);let dt=i.get(ht);if(ht.version!==dt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let tt=se.getPrimaries(se.workingColorSpace),xt=v.colorSpace===Pn?null:se.getPrimaries(v.colorSpace),wt=v.colorSpace===Pn||tt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let et=m(v.image,!1,s.maxTextureSize);et=on(v,et);let mt=r.convert(v.format,v.colorSpace),Ft=r.convert(v.type),vt=M(v.internalFormat,mt,Ft,v.normalized,v.colorSpace,v.isVideoTexture);nt(q,v);let gt,Bt=v.mipmaps,Vt=v.isVideoTexture!==!0,Kt=dt.__version===void 0||J===!0,O=ht.dataReady,_t=S(v,et);if(v.isDepthTexture)vt=E(v.format===bs,v.type),Kt&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,vt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,vt,et.width,et.height,0,mt,Ft,null));else if(v.isDataTexture)if(Bt.length>0){Vt&&Kt&&e.texStorage2D(n.TEXTURE_2D,_t,vt,Bt[0].width,Bt[0].height);for(let tt=0,xt=Bt.length;tt<xt;tt++)gt=Bt[tt],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,gt.width,gt.height,mt,Ft,gt.data):e.texImage2D(n.TEXTURE_2D,tt,vt,gt.width,gt.height,0,mt,Ft,gt.data);v.generateMipmaps=!1}else Vt?(Kt&&e.texStorage2D(n.TEXTURE_2D,_t,vt,et.width,et.height),O&&Y(v,et,mt,Ft)):e.texImage2D(n.TEXTURE_2D,0,vt,et.width,et.height,0,mt,Ft,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Vt&&Kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,vt,Bt[0].width,Bt[0].height,et.depth);for(let tt=0,xt=Bt.length;tt<xt;tt++)if(gt=Bt[tt],v.format!==In)if(mt!==null)if(Vt){if(O)if(v.layerUpdates.size>0){let wt=yd(gt.width,gt.height,v.format,v.type);for(let rt of v.layerUpdates){let zt=gt.data.subarray(rt*wt/gt.data.BYTES_PER_ELEMENT,(rt+1)*wt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,rt,gt.width,gt.height,1,mt,zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,vt,gt.width,gt.height,et.depth,0,gt.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,gt.width,gt.height,et.depth,mt,Ft,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,vt,gt.width,gt.height,et.depth,0,mt,Ft,gt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Vt&&Kt&&e.texStorage2D(n.TEXTURE_2D,_t,vt,Bt[0].width,Bt[0].height);for(let tt=0,xt=Bt.length;tt<xt;tt++)gt=Bt[tt],v.format!==In?mt!==null?Vt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,vt,gt.width,gt.height,0,gt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?O&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,gt.width,gt.height,mt,Ft,gt.data):e.texImage2D(n.TEXTURE_2D,tt,vt,gt.width,gt.height,0,mt,Ft,gt.data)}else if(v.isDataArrayTexture)if(Vt){if(Kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,vt,et.width,et.height,et.depth),O)if(v.layerUpdates.size>0){let tt=yd(et.width,et.height,v.format,v.type);for(let xt of v.layerUpdates){let wt=et.data.subarray(xt*tt/et.data.BYTES_PER_ELEMENT,(xt+1)*tt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,et.width,et.height,1,mt,Ft,wt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,Ft,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,vt,et.width,et.height,et.depth,0,mt,Ft,et.data);else if(v.isData3DTexture)Vt?(Kt&&e.texStorage3D(n.TEXTURE_3D,_t,vt,et.width,et.height,et.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,Ft,et.data)):e.texImage3D(n.TEXTURE_3D,0,vt,et.width,et.height,et.depth,0,mt,Ft,et.data);else if(v.isFramebufferTexture){if(Kt)if(Vt)e.texStorage2D(n.TEXTURE_2D,_t,vt,et.width,et.height);else{let tt=et.width,xt=et.height;for(let wt=0;wt<_t;wt++)e.texImage2D(n.TEXTURE_2D,wt,vt,tt,xt,0,mt,Ft,null),tt>>=1,xt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let tt=n.canvas;if(tt.hasAttribute("layoutsubtree")||tt.setAttribute("layoutsubtree","true"),et.parentNode!==tt){tt.appendChild(et),f.add(v),tt.onpaint=xt=>{let wt=xt.changedElements;for(let rt of f)wt.includes(rt.image)&&(rt.needsUpdate=!0)},tt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{let wt=n.RGBA,rt=n.RGBA,zt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,wt,rt,zt,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Vt&&Kt){let tt=me(Bt[0]);e.texStorage2D(n.TEXTURE_2D,_t,vt,tt.width,tt.height)}for(let tt=0,xt=Bt.length;tt<xt;tt++)gt=Bt[tt],Vt?O&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,mt,Ft,gt):e.texImage2D(n.TEXTURE_2D,tt,vt,mt,Ft,gt);v.generateMipmaps=!1}else if(Vt){if(Kt){let tt=me(et);e.texStorage2D(n.TEXTURE_2D,_t,vt,tt.width,tt.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Ft,et)}else e.texImage2D(n.TEXTURE_2D,0,vt,mt,Ft,et);p(v)&&x(q),dt.__version=ht.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function ft(I,v,k){if(v.image.length!==6)return;let q=st(I,v),J=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let ht=i.get(J);if(J.version!==ht.__version||q===!0){e.activeTexture(n.TEXTURE0+k);let dt=se.getPrimaries(se.workingColorSpace),Q=v.colorSpace===Pn?null:se.getPrimaries(v.colorSpace),et=v.colorSpace===Pn||dt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let mt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ft=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let rt=0;rt<6;rt++)!mt&&!Ft?vt[rt]=m(v.image[rt],!0,s.maxCubemapSize):vt[rt]=Ft?v.image[rt].image:v.image[rt],vt[rt]=on(v,vt[rt]);let gt=vt[0],Bt=r.convert(v.format,v.colorSpace),Vt=r.convert(v.type),Kt=M(v.internalFormat,Bt,Vt,v.normalized,v.colorSpace),O=v.isVideoTexture!==!0,_t=ht.__version===void 0||q===!0,tt=J.dataReady,xt=S(v,gt);nt(n.TEXTURE_CUBE_MAP,v);let wt;if(mt){O&&_t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Kt,gt.width,gt.height);for(let rt=0;rt<6;rt++){wt=vt[rt].mipmaps;for(let zt=0;zt<wt.length;zt++){let Dt=wt[zt];v.format!==In?Bt!==null?O?tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,Dt.width,Dt.height,Bt,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,Kt,Dt.width,Dt.height,0,Dt.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,0,0,Dt.width,Dt.height,Bt,Vt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt,Kt,Dt.width,Dt.height,0,Bt,Vt,Dt.data)}}}else{if(wt=v.mipmaps,O&&_t){wt.length>0&&xt++;let rt=me(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,Kt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Ft){O?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,vt[rt].width,vt[rt].height,Bt,Vt,vt[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Kt,vt[rt].width,vt[rt].height,0,Bt,Vt,vt[rt].data);for(let zt=0;zt<wt.length;zt++){let be=wt[zt].image[rt].image;O?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,be.width,be.height,Bt,Vt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,Kt,be.width,be.height,0,Bt,Vt,be.data)}}else{O?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Bt,Vt,vt[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Kt,Bt,Vt,vt[rt]);for(let zt=0;zt<wt.length;zt++){let Dt=wt[zt];O?tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,0,0,Bt,Vt,Dt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,zt+1,Kt,Bt,Vt,Dt.image[rt])}}}p(v)&&x(n.TEXTURE_CUBE_MAP),ht.__version=J.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function ct(I,v,k,q,J,ht){let dt=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),et=M(k.internalFormat,dt,Q,k.normalized,k.colorSpace),mt=i.get(v),Ft=i.get(k);if(Ft.__renderTarget=v,!mt.__hasExternalTextures){let vt=Math.max(1,v.width>>ht),gt=Math.max(1,v.height>>ht);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,ht,et,vt,gt,v.depth,0,dt,Q,null):e.texImage2D(J,ht,et,vt,gt,0,dt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Pe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,J,Ft.__webglTexture,0,Te(v)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,J,Ft.__webglTexture,ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(I,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),v.depthBuffer){let q=v.depthTexture,J=q&&q.isDepthTexture?q.type:null,ht=E(v.stencilBuffer,J),dt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(v),ht,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(v),ht,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ht,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,I)}else{let q=v.textures;for(let J=0;J<q.length;J++){let ht=q[J],dt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),et=M(ht.internalFormat,dt,Q,ht.normalized,ht.colorSpace);Pe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(v),et,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(v),et,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,et,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(I,v,k){let q=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(v.depthTexture);if(J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q){if(J.__webglInit===void 0&&(J.__webglInit=!0,v.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),nt(n.TEXTURE_CUBE_MAP,v.depthTexture);let mt=r.convert(v.depthTexture.format),Ft=r.convert(v.depthTexture.type),vt;v.depthTexture.format===di?vt=n.DEPTH_COMPONENT24:v.depthTexture.format===bs&&(vt=n.DEPTH24_STENCIL8);for(let gt=0;gt<6;gt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,vt,v.width,v.height,0,mt,Ft,null)}}else K(v.depthTexture,0);let ht=J.__webglTexture,dt=Te(v),Q=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,et=v.depthTexture.format===bs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===di)Pe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,Q,ht,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,et,Q,ht,0);else if(v.depthTexture.format===bs)Pe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,Q,ht,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,et,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(I){let v=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=q}if(I.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let q=0;q<6;q++)ce(v.__webglFramebuffer[q],I,q);else{let q=I.texture.mipmaps;q&&q.length>0?ce(v.__webglFramebuffer[0],I,0):ce(v.__webglFramebuffer,I,0)}else if(k){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=n.createRenderbuffer(),It(v.__webglDepthbuffer[q],I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ht)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),It(v.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ht)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(I,v,k){let q=i.get(I);v!==void 0&&ct(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Xt(I)}function re(I){let v=I.texture,k=i.get(I),q=i.get(v);I.addEventListener("dispose",y);let J=I.textures,ht=I.isWebGLCubeRenderTarget===!0,dt=J.length>1;if(dt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=v.version,o.memory.textures++),ht){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let et=0;et<v.mipmaps.length;et++)k.__webglFramebuffer[Q][et]=n.createFramebuffer()}else k.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)k.__webglFramebuffer[Q]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Q=0,et=J.length;Q<et;Q++){let mt=i.get(J[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Pe(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let et=J[Q];k.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let mt=r.convert(et.format,et.colorSpace),Ft=r.convert(et.type),vt=M(et.internalFormat,mt,Ft,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),gt=Te(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,vt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),It(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ht){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),nt(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0)for(let et=0;et<v.mipmaps.length;et++)ct(k.__webglFramebuffer[Q][et],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,et);else ct(k.__webglFramebuffer[Q],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(v)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let Q=0,et=J.length;Q<et;Q++){let mt=J[Q],Ft=i.get(mt),vt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,Ft.__webglTexture),nt(vt,mt),ct(k.__webglFramebuffer,I,mt,n.COLOR_ATTACHMENT0+Q,vt,0),p(mt)&&x(vt)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,q.__webglTexture),nt(Q,v),v.mipmaps&&v.mipmaps.length>0)for(let et=0;et<v.mipmaps.length;et++)ct(k.__webglFramebuffer[et],I,v,n.COLOR_ATTACHMENT0,Q,et);else ct(k.__webglFramebuffer,I,v,n.COLOR_ATTACHMENT0,Q,0);p(v)&&x(Q),e.unbindTexture()}I.depthBuffer&&Xt(I)}function qt(I){let v=I.textures;for(let k=0,q=v.length;k<q;k++){let J=v[k];if(p(J)){let ht=T(I),dt=i.get(J).__webglTexture;e.bindTexture(ht,dt),x(ht),e.unbindTexture()}}}let _e=[],Be=[];function Qe(I){if(I.samples>0){if(Pe(I)===!1){let v=I.textures,k=I.width,q=I.height,J=n.COLOR_BUFFER_BIT,ht=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(I),Q=v.length>1;if(Q)for(let mt=0;mt<v.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);let et=I.texture.mipmaps;et&&et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let mt=0;mt<v.length;mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[mt]);let Ft=i.get(v[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,J,n.NEAREST),c===!0&&(_e.length=0,Be.length=0,_e.push(n.COLOR_ATTACHMENT0+mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(_e.push(ht),Be.push(ht),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<v.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,dt.__webglColorRenderbuffer[mt]);let Ft=i.get(v[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let v=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function Pe(I){let v=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function U(I){let v=o.render.frame;h.get(I)!==v&&(h.set(I,v),I.update())}function on(I,v){let k=I.colorSpace,q=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==fa&&k!==Pn&&(se.getTransfer(k)===de?(q!==In||J!==_n)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",k)),v}function me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=B,this.getTextureUnits=L,this.setTextureUnits=F,this.setTexture2D=K,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Zt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Pe,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function IT(n,t){function e(i,s=Pn){let r,o=se.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sd)return n.BYTE;if(i===rd)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===cd)return n.ALPHA;if(i===ld)return n.RGB;if(i===In)return n.RGBA;if(i===di)return n.DEPTH_COMPONENT;if(i===bs)return n.DEPTH_STENCIL;if(i===lo)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===xi)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===ka||i===Ha||i===Va||i===Ga)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Zl||i===Kl||i===$l||i===Jl||i===Wa||i===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Zl)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$l)return r.COMPRESSED_R11_EAC;if(i===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wa)return r.COMPRESSED_RG11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh||i===fh||i===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===th)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ih)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ch)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dh)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ph||i===mh||i===gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ph)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_h||i===xh||i===Xa||i===yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var PT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LT=`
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

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:PT,fragmentShader:LT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends jn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Nd,p={},x=e.getContextAttributes(),T=null,M=null,E=[],S=[],R=new bt,y=null,A=null,C=new tn;C.viewport=new ne;let P=new tn;P.viewport=new ne;let N=[C,P],B=new Dl,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=E[z];return Y===void 0&&(Y=new $r,E[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=E[z];return Y===void 0&&(Y=new $r,E[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=E[z];return Y===void 0&&(Y=new $r,E[z]=Y),Y.getHandSpace()};function Z(z){let Y=S.indexOf(z.inputSource);if(Y===-1)return;let at=E[Y];at!==void 0&&(at.update(z.inputSource,z.frame,l||o),at.dispatchEvent({type:z.type,data:z.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let z=0;z<E.length;z++){let Y=S[z];Y!==null&&(S[z]=null,E[z].disconnect(Y))}L=null,F=null,m.reset();for(let z in p)delete p[z];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,M=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),A!==null){let z=A.camera;z.fov=A.fov,z.zoom=A.zoom,z.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ft=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=x.stencil?bs:di,ft=x.stencil?co:ti);let It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new gn(u.textureWidth,u.textureHeight,{format:In,type:_n,depthTexture:new ps(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let at={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new gn(d.framebufferWidth,d.framebufferHeight,{format:In,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(z){for(let Y=0;Y<z.removed.length;Y++){let at=z.removed[Y],ft=S.indexOf(at);ft>=0&&(S[ft]=null,E[ft].disconnect(at))}for(let Y=0;Y<z.added.length;Y++){let at=z.added[Y],ft=S.indexOf(at);if(ft===-1){for(let It=0;It<E.length;It++)if(It>=S.length){S.push(at),ft=It;break}else if(S[It]===null){S[It]=at,ft=It;break}if(ft===-1)break}let ct=E[ft];ct&&ct.connect(at)}}let H=new b,$=new b;function G(z,Y,at){H.setFromMatrixPosition(Y.matrixWorld),$.setFromMatrixPosition(at.matrixWorld);let ft=H.distanceTo($),ct=Y.projectionMatrix.elements,It=at.projectionMatrix.elements,ce=ct[14]/(ct[10]-1),Xt=ct[14]/(ct[10]+1),Zt=(ct[9]+1)/ct[5],re=(ct[9]-1)/ct[5],qt=(ct[8]-1)/ct[0],_e=(It[8]+1)/It[0],Be=ce*qt,Qe=ce*_e,Te=ft/(-qt+_e),Pe=Te*-qt;if(Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Pe),z.translateZ(Te),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ct[10]===-1)z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let U=ce+Te,on=Xt+Te,me=Be-Pe,I=Qe+(ft-Pe),v=Zt*Xt/on*U,k=re*Xt/on*U;z.projectionMatrix.makePerspective(me,I,v,k,U,on),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function it(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let Y=z.near,at=z.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(at=m.depthFar)),B.near=P.near=C.near=Y,B.far=P.far=C.far=at,(L!==B.near||F!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,F=B.far),B.layers.mask=z.layers.mask|6,C.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let ft=z.parent,ct=B.cameras;it(B,ft);for(let It=0;It<ct.length;It++)it(ct[It],ft);ct.length===2?G(B,C,P):B.projectionMatrix.copy(C.projectionMatrix),A===null&&z.isPerspectiveCamera&&(A={camera:z,fov:z.fov,zoom:z.zoom}),ot(z,B,ft)};function ot(z,Y,at){at===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(at.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Gs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(z){return p[z]};let Nt=null;function nt(z,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ft=!1;at.length!==B.cameras.length&&(B.cameras.length=0,ft=!0);for(let Xt=0;Xt<at.length;Xt++){let Zt=at[Xt],re=null;if(d!==null)re=d.getViewport(Zt);else{let _e=f.getViewSubImage(u,Zt);re=_e.viewport,Xt===0&&(t.setRenderTargetTextures(M,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(M))}let qt=N[Xt];qt===void 0&&(qt=new tn,qt.layers.enable(Xt),qt.viewport=new ne,N[Xt]=qt),qt.matrix.fromArray(Zt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Zt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(re.x,re.y,re.width,re.height),Xt===0&&(B.matrix.copy(qt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ft===!0&&B.cameras.push(qt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Xt=f.getDepthInformation(at[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(ct&&ct.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Xt=0;Xt<at.length;Xt++){let Zt=at[Xt].camera;if(Zt){let re=p[Zt];re||(re=new ba,p[Zt]=re);let qt=f.getCameraImage(Zt);re.sourceTexture=qt}}}}for(let at=0;at<E.length;at++){let ft=S[at],ct=E[at];ft!==null&&ct!==void 0&&ct.update(ft,Y,l||o)}Nt&&Nt(z,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let st=new Sg;st.setAnimationLoop(nt),this.setAnimationLoop=function(z){Nt=z},this.dispose=function(){}}},NT=new Ut,Rg=new Yt;Rg.set(-1,0,0,0,1,0,0,0,1);function DT(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,gd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),T=x.envMap,M=x.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(NT.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OT(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let S=E.program;i.uniformBlockBinding(M,S)}function l(M,E){let S=s[M.id];S===void 0&&(m(M),S=h(M),s[M.id]=S,M.addEventListener("dispose",x));let R=E.program;i.updateUBOMapping(M,R);let y=t.render.frame;r[M.id]!==y&&(u(M),r[M.id]=y)}function h(M){let E=f();M.__bindingPointIndex=E;let S=n.createBuffer(),R=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Gt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let E=s[M.id],S=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,A=S.length;y<A;y++){let C=S[y];if(Array.isArray(C))for(let P=0,N=C.length;P<N;P++)d(C[P],y,P,R);else d(C,y,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,E,S,R){if(_(M,E,S,R)===!0){let y=M.__offset,A=M.value;if(Array.isArray(A)){let C=0;for(let P=0;P<A.length;P++){let N=A[P],B=p(N);g(N,M.__data,C),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(C+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function g(M,E,S){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,S)}function _(M,E,S,R){let y=M.value,A=E+"_"+S;if(R[A]===void 0)return typeof y=="number"||typeof y=="boolean"?R[A]=y:ArrayBuffer.isView(y)?R[A]=y.slice():R[A]=y.clone(),!0;{let C=R[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function m(M){let E=M.uniforms,S=0,R=16;for(let A=0,C=E.length;A<C;A++){let P=Array.isArray(E[A])?E[A]:[E[A]];for(let N=0,B=P.length;N<B;N++){let L=P[N],F=Array.isArray(L.value)?L.value:[L.value];for(let Z=0,V=F.length;Z<V;Z++){let K=F[Z],H=p(K),$=S%R,G=$%H.boundary,it=$+G;S+=G,it!==0&&R-it<H.storage&&(S+=R-it),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=H.storage}}}let y=S%R;return y>0&&(S+=R-y),M.__size=S,M.__cache={},this}function p(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",M),E}function x(M){let E=M.target;E.removeEventListener("dispose",x);let S=o.indexOf(E.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function T(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:T}}var UT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function FT(){return yi===null&&(yi=new ds(UT,16,16,xi,Cn),yi.name="DFG_LUT",yi.minFilter=Ue,yi.magFilter=Ue,yi.wrapS=Bn,yi.wrapT=Bn,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ch=class{constructor(t={}){let{canvas:e=j0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=_n}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,m=new Set([Gl,Vl,Hl]),p=new Set([_n,ti,ao,co,zl,kl]),x=new Uint32Array(4),T=new Int32Array(4),M=new b,E=null,S=null,R=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,N=null,B=null,L=null,F=null;this._outputColorSpace=We;let Z=0,V=0,K=null,H=-1,$=null,G=new ne,it=new ne,ot=null,Nt=new ut(0),nt=0,st=e.width,z=e.height,Y=1,at=null,ft=null,ct=new ne(0,0,st,z),It=new ne(0,0,st,z),ce=!1,Xt=new to,Zt=!1,re=!1,qt=new Ut,_e=new b,Be=new ne,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Pe(){return K===null?Y:1}let U=i;function on(w,D){return e.getContext(w,D)}let me,I,v,k,q,J,ht,dt,Q,et,mt,Ft,vt,gt,Bt,Vt,Kt,O,_t,tt,xt,wt,rt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Gn,!1),U===null){let D="webgl2";if(U=on(D,w),U===null)throw on(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(w){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Gn,!1),Gt("WebGLRenderer: "+w.message),w}function zt(){me=new WE(U),me.init(),xt=new IT(U,me),I=new DE(U,me,t,xt),v=new RT(U,me),I.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),B=U.createFramebuffer(),L=U.createFramebuffer(),F=U.createFramebuffer(),k=new YE(U),q=new pT,J=new CT(U,me,v,q,I,xt,k),ht=new GE(C),dt=new ZS(U),wt=new LE(U,dt),Q=new XE(U,dt,k,wt),et=new ZE(U,Q,dt,wt,k),O=new jE(U,I,J),Bt=new OE(q),mt=new dT(C,ht,me,I,wt,Bt),Ft=new DT(C,q),vt=new gT,gt=new ST(me),Kt=new PE(C,ht,v,et,g,c),Vt=new AT(C,et,I),rt=new OT(U,k,I,v),_t=new NE(U,me,k),tt=new qE(U,me,k),k.programs=mt.programs,C.capabilities=I,C.extensions=me,C.properties=q,C.renderLists=vt,C.shadowMap=Vt,C.state=v,C.info=k}_!==_n&&(A=new $E(_,e.width,e.height,a,s,r));let Dt=new Dd(C,U);this.xr=Dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(st,z,!1))},this.getSize=function(w){return w.set(st,z)},this.setSize=function(w,D,j=!0){if(Dt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=w,z=D,e.width=Math.floor(w*Y),e.height=Math.floor(D*Y),j===!0&&(e.style.width=w+"px",e.style.height=D+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(st*Y,z*Y).floor()},this.setDrawingBufferSize=function(w,D,j){st=w,z=D,Y=j,e.width=Math.floor(w*j),e.height=Math.floor(D*j),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(_===_n){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(ct)},this.setViewport=function(w,D,j,W){w.isVector4?ct.set(w.x,w.y,w.z,w.w):ct.set(w,D,j,W),v.viewport(G.copy(ct).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,D,j,W){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,D,j,W),v.scissor(it.copy(It).multiplyScalar(Y).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){v.setScissorTest(ce=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,j=!0){let W=0;if(w){let X=!1;if(K!==null){let Et=K.texture.format;X=m.has(Et)}if(X){let Et=K.texture.type,Rt=p.has(Et),St=Kt.getClearColor(),Pt=Kt.getClearAlpha(),Ot=St.r,ee=St.g,ie=St.b;Rt?(x[0]=Ot,x[1]=ee,x[2]=ie,x[3]=Pt,U.clearBufferuiv(U.COLOR,0,x)):(T[0]=Ot,T[1]=ee,T[2]=ie,T[3]=Pt,U.clearBufferiv(U.COLOR,0,T))}else W|=U.COLOR_BUFFER_BIT}D&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Gn,!1),Kt.dispose(),vt.dispose(),gt.dispose(),q.dispose(),ht.dispose(),et.dispose(),wt.dispose(),rt.dispose(),mt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",wm),Dt.removeEventListener("sessionend",Tm),Fs.stop()};function be(w){w.preventDefault(),dd("WebGLRenderer: Context Lost."),P=!0}function ue(){dd("WebGLRenderer: Context Restored."),P=!1;let w=k.autoReset,D=Vt.enabled,j=Vt.autoUpdate,W=Vt.needsUpdate,X=Vt.type;zt(),k.autoReset=w,Vt.enabled=D,Vt.autoUpdate=j,Vt.needsUpdate=W,Vt.type=X}function Gn(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function hi(w){let D=w.target;D.removeEventListener("dispose",hi),DM(D)}function DM(w){OM(w),q.remove(w)}function OM(w){let D=q.get(w).programs;D!==void 0&&(D.forEach(function(j){mt.releaseProgram(j)}),w.isShaderMaterial&&mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,j,W,X,Et){D===null&&(D=Qe);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,St=BM(w,D,j,W,X);v.setMaterial(W,Rt);let Pt=j.index,Ot=1;if(W.wireframe===!0){if(Pt=Q.getWireframeAttribute(j),Pt===void 0)return;Ot=2}let ee=j.drawRange,ie=j.attributes.position,Lt=ee.start*Ot,fe=(ee.start+ee.count)*Ot;Et!==null&&(Lt=Math.max(Lt,Et.start*Ot),fe=Math.min(fe,(Et.start+Et.count)*Ot)),Pt!==null?(Lt=Math.max(Lt,0),fe=Math.min(fe,Pt.count)):ie!=null&&(Lt=Math.max(Lt,0),fe=Math.min(fe,ie.count));let ze=fe-Lt;if(ze<0||ze===1/0)return;wt.setup(X,W,St,j,Pt);let Ae,ye=_t;if(Pt!==null&&(Ae=dt.get(Pt),ye=tt,ye.setIndex(Ae)),X.isMesh)W.wireframe===!0?(v.setLineWidth(W.wireframeLinewidth*Pe()),ye.setMode(U.LINES)):ye.setMode(U.TRIANGLES);else if(X.isLine){let an=W.linewidth;an===void 0&&(an=1),v.setLineWidth(an*Pe()),X.isLineSegments?ye.setMode(U.LINES):X.isLineLoop?ye.setMode(U.LINE_LOOP):ye.setMode(U.LINE_STRIP)}else X.isPoints?ye.setMode(U.POINTS):X.isSprite&&ye.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(me.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let an=X._multiDrawStarts,At=X._multiDrawCounts,fn=X._multiDrawCount,ae=Pt?dt.get(Pt).bytesPerElement:1,Un=q.get(W).currentProgram.getUniforms();for(let ui=0;ui<fn;ui++)Un.setValue(U,"_gl_DrawID",ui),ye.render(an[ui]/ae,At[ui])}else if(X.isInstancedMesh)ye.renderInstances(Lt,ze,X.count);else if(j.isInstancedBufferGeometry){let an=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,At=Math.min(j.instanceCount,an);ye.renderInstances(Lt,ze,At)}else ye.render(Lt,ze)};function Em(w,D,j,W){N!==null&&w.isNodeMaterial&&N.setObject(W,w),Zt===!0&&Bt.setState(w,j,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Uc(w,D,W),w.side=mi,w.needsUpdate=!0,Uc(w,D,W),w.side=hn):Uc(w,D,W)}this.compile=function(w,D,j=null){j===null&&(j=w),N!==null&&N.renderStart(w,D,j),S=gt.get(j),S.init(D),y.push(S),j.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),w!==j&&w.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),re=this.localClippingEnabled,Zt=Bt.init(this.clippingPlanes,re),Zt===!0&&Bt.setGlobalState(this.clippingPlanes,D),N!==null&&Vt.render(S.state.shadowsArray,j,D);let W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Et=X.material;if(Et)if(Array.isArray(Et))for(let Rt=0;Rt<Et.length;Rt++){let St=Et[Rt];Em(St,j,D,X),W.add(St)}else Em(Et,j,D,X),W.add(Et)}),S=y.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(w,D,j=null){let W=this.compile(w,D,j);return new Promise(X=>{function Et(){if(W.forEach(function(Rt){let Pt=q.get(Rt).currentProgram;(Pt===void 0||Pt.isReady())&&W.delete(Rt)}),W.size===0){X(w);return}setTimeout(Et,10)}me.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let cf=null;function UM(w){cf&&cf(w)}function wm(){Fs.stop()}function Tm(){Fs.start()}let Fs=new Sg;Fs.setAnimationLoop(UM),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(w){cf=w,Dt.setAnimationLoop(w),w===null?Fs.stop():Fs.start()},Dt.addEventListener("sessionstart",wm),Dt.addEventListener("sessionend",Tm),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(w,D);let j=Dt.enabled===!0&&Dt.isPresenting===!0,W=A!==null&&(K===null||j)&&A.begin(C,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(D),D=Dt.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,D,K),S=gt.get(w,y.length),S.init(D),S.state.textureUnits=J.getTextureUnits(),y.push(S),qt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Xt.setFromProjectionMatrix(qt,Yn,D.reversedDepth),re=this.localClippingEnabled,Zt=Bt.init(this.clippingPlanes,re),E=vt.get(w,R.length),E.init(),R.push(E),Dt.enabled===!0&&Dt.isPresenting===!0){let Rt=C.xr.getDepthSensingMesh();Rt!==null&&lf(Rt,D,-1/0,C.sortObjects)}lf(w,D,0,C.sortObjects),E.finish(),N!==null&&N.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(at,ft),Te=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Te&&Kt.addToRenderList(E,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Zt===!0&&Bt.beginShadows();let X=S.state.shadowsArray;if(Vt.render(X,w,D),Zt===!0&&Bt.endShadows(),(W&&A.hasRenderPass())===!1){let Rt=E.opaque,St=E.transmissive;if(S.setupLights(),D.isArrayCamera){let Pt=D.cameras;if(St.length>0)for(let Ot=0,ee=Pt.length;Ot<ee;Ot++){let ie=Pt[Ot];Rm(Rt,St,w,ie)}Te&&Kt.render(w);for(let Ot=0,ee=Pt.length;Ot<ee;Ot++){let ie=Pt[Ot];Am(E,w,ie,ie.viewport)}}else St.length>0&&Rm(Rt,St,w,D),Te&&Kt.render(w),Am(E,w,D)}K!==null&&V===0&&(J.updateMultisampleRenderTarget(K),J.updateRenderTargetMipmap(K)),W&&A.end(C),w.isScene===!0&&w.onAfterRender(C,w,D),wt.resetDefaultState(),H=-1,$=null,y.pop(),y.length>0?(S=y[y.length-1],J.setTextureUnits(S.state.textureUnits),Zt===!0&&Bt.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,R.pop(),R.length>0?E=R[R.length-1]:E=null,N!==null&&N.renderEnd()};function lf(w,D,j,W){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLightProbeGrid)S.pushLightProbeGrid(w);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(Xt)){W&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qt);let Rt=et.update(w),St=w.material;St.visible&&E.push(w,Rt,St,j,Be.z,null,D)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(Xt))){let Rt=et.update(w),St=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Be.copy(Rt.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(qt)),Array.isArray(St)){let Pt=Rt.groups;for(let Ot=0,ee=Pt.length;Ot<ee;Ot++){let ie=Pt[Ot],Lt=St[ie.materialIndex];Lt&&Lt.visible&&E.push(w,Rt,Lt,j,Be.z,ie,D)}}else St.visible&&E.push(w,Rt,St,j,Be.z,null,D)}}let Et=w.children;for(let Rt=0,St=Et.length;Rt<St;Rt++)lf(Et[Rt],D,j,W)}function Am(w,D,j,W){let{opaque:X,transmissive:Et,transparent:Rt}=w;S.setupLightsView(j),Zt===!0&&Bt.setGlobalState(C.clippingPlanes,j),W&&v.viewport(G.copy(W)),X.length>0&&Oc(X,D,j),Et.length>0&&Oc(Et,D,j),Rt.length>0&&Oc(Rt,D,j),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Rm(w,D,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Lt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new gn(1,1,{generateMipmaps:!0,type:Lt?Cn:_n,minFilter:_i,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Et=S.state.transmissionRenderTarget[W.id],Rt=W.viewport||G;Et.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),Pt=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor(Nt),nt=C.getClearAlpha(),nt<1&&C.setClearColor(16777215,.5),C.clear(),Te&&Kt.render(j);let ee=C.toneMapping;C.toneMapping=Qn;let ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Zt===!0&&Bt.setGlobalState(C.clippingPlanes,W),Oc(w,j,W),J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et),me.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let fe=0,ze=D.length;fe<ze;fe++){let Ae=D[fe],{object:ye,geometry:an,material:At,group:fn}=Ae;if(At.side===hn&&ye.layers.test(W.layers)){let ae=At.side;At.side=nn,At.needsUpdate=!0,Cm(ye,j,W,an,At,fn),At.side=ae,At.needsUpdate=!0,Lt=!0}}Lt===!0&&(J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et))}C.setRenderTarget(St,Pt,Ot),C.setClearColor(Nt,nt),ie!==void 0&&(W.viewport=ie),C.toneMapping=ee}function Oc(w,D,j){let W=D.isScene===!0?D.overrideMaterial:null;for(let X=0,Et=w.length;X<Et;X++){let Rt=w[X],{object:St,geometry:Pt,group:Ot}=Rt,ee=Rt.material;ee.allowOverride===!0&&W!==null&&(ee=W),St.layers.test(j.layers)&&Cm(St,D,j,Pt,ee,Ot)}}function Cm(w,D,j,W,X,Et){N!==null&&X.isNodeMaterial&&N.setObject(w,X),w.onBeforeRender(C,D,j,W,X,Et),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(C,D,j,W,w,Et),X.transparent===!0&&X.side===hn&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,C.renderBufferDirect(j,D,W,X,w,Et),X.side=mi,X.needsUpdate=!0,C.renderBufferDirect(j,D,W,X,w,Et),X.side=hn):C.renderBufferDirect(j,D,W,X,w,Et),w.onAfterRender(C,D,j,W,X,Et)}function Uc(w,D,j){D.isScene!==!0&&(D=Qe);let W=q.get(w),X=S.state.lights,Et=S.state.shadowsArray,Rt=X.state.version,St=mt.getParameters(w,X.state,Et,D,j,S.state.lightProbeGridArray),Pt=mt.getProgramCacheKey(St),Ot=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;let ee=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=ht.get(w.envMap||W.environment,ee),W.envMapRotation=W.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",hi),Ot=new Map,W.programs=Ot);let ie=Ot.get(Pt);if(ie!==void 0){if(W.currentProgram===ie&&W.lightsStateVersion===Rt)return Pm(w,St),ie}else St.uniforms=mt.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,j,St),w.onBeforeCompile(St,C),ie=mt.acquireProgram(St,Pt),Ot.set(Pt,ie),W.uniforms=St.uniforms;let Lt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Lt.clippingPlanes=Bt.uniform),Pm(w,St),W.needsLights=kM(w),W.lightsStateVersion=Rt,W.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.lightProbe.value=X.state.probe,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=S.state.lightProbeGridArray.length>0,W.currentProgram=ie,W.uniformsList=null,ie}function Im(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=po.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Pm(w,D){let j=q.get(w);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function FM(w,D){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;M.setFromMatrixPosition(D.matrixWorld);for(let j=0,W=w.length;j<W;j++){let X=w[j];if(X.texture!==null&&X.boundingBox.containsPoint(M))return X}return null}function BM(w,D,j,W,X){D.isScene!==!0&&(D=Qe),J.resetTextureUnits();let Et=D.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,St=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:se.workingColorSpace,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=ht.get(W.envMap||Rt,Pt),ee=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ie=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,ze=!!j.morphAttributes.color,Ae=Qn;W.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let ye=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,an=ye!==void 0?ye.length:0,At=q.get(W),fn=S.state.lights;if(Zt===!0&&(re===!0||w!==$)){let Ee=w===$&&W.id===H;Bt.setState(W,w,Ee)}let ae=!1;W.version===At.__version?(At.needsLights&&At.lightsStateVersion!==fn.state.version||At.outputColorSpace!==St||X.isBatchedMesh&&At.batching===!1||!X.isBatchedMesh&&At.batching===!0||X.isBatchedMesh&&At.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&At.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&At.instancing===!1||!X.isInstancedMesh&&At.instancing===!0||X.isSkinnedMesh&&At.skinning===!1||!X.isSkinnedMesh&&At.skinning===!0||X.isInstancedMesh&&At.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&At.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&At.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&At.instancingMorph===!1&&X.morphTexture!==null||At.envMap!==Ot||W.fog===!0&&At.fog!==Et||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Bt.numPlanes||At.numIntersection!==Bt.numIntersection)||At.vertexAlphas!==ee||At.vertexTangents!==ie||At.morphTargets!==Lt||At.morphNormals!==fe||At.morphColors!==ze||At.toneMapping!==Ae||At.morphTargetsCount!==an||!!At.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(ae=!0):(ae=!0,At.__version=W.version);let Un=At.currentProgram;ae===!0&&(Un=Uc(W,D,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,Un,At));let ui=!1,is=!1,Ar=!1,xe=Un.getUniforms(),Fe=At.uniforms;if(v.useProgram(Un.program)&&(ui=!0,is=!0,Ar=!0),W.id!==H&&(H=W.id,is=!0),At.needsLights){let Ee=FM(S.state.lightProbeGridArray,X);At.lightProbeGrid!==Ee&&(At.lightProbeGrid=Ee,is=!0)}if(ui||$!==w){v.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xe.setValue(U,"projectionMatrix",w.projectionMatrix),xe.setValue(U,"viewMatrix",w.matrixWorldInverse);let rs=xe.map.cameraPosition;rs!==void 0&&rs.setValue(U,_e.setFromMatrixPosition(w.matrixWorld)),I.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,is=!0,Ar=!0)}if(At.needsLights&&(fn.state.sunShadowMap.length>0&&xe.setValue(U,"sunShadowMap",fn.state.sunShadowMap,J),fn.state.directionalShadowMap.length>0&&xe.setValue(U,"directionalShadowMap",fn.state.directionalShadowMap,J),fn.state.spotShadowMap.length>0&&xe.setValue(U,"spotShadowMap",fn.state.spotShadowMap,J),fn.state.pointShadowMap.length>0&&xe.setValue(U,"pointShadowMap",fn.state.pointShadowMap,J)),X.isSkinnedMesh){xe.setOptional(U,X,"bindMatrix"),xe.setOptional(U,X,"bindMatrixInverse");let Ee=X.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),xe.setValue(U,"boneTexture",Ee.boneTexture,J))}X.isBatchedMesh&&(xe.setOptional(U,X,"batchingTexture"),xe.setValue(U,"batchingTexture",X._matricesTexture,J),xe.setOptional(U,X,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",X._indirectTexture,J),xe.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",X._colorsTexture,J));let ss=j.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&O.update(X,j,Un),(is||At.receiveShadow!==X.receiveShadow)&&(At.receiveShadow=X.receiveShadow,xe.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(Fe.envMapIntensity.value=D.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=FT()),is){if(xe.setValue(U,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&zM(Fe,Ar),Et&&W.fog===!0&&Ft.refreshFogUniforms(Fe,Et),Ft.refreshMaterialUniforms(Fe,W,Y,z,S.state.transmissionRenderTarget[w.id]),At.needsLights&&At.lightProbeGrid){let Ee=At.lightProbeGrid;Fe.probesSH.value=Ee.texture,Fe.probesMin.value.copy(Ee.boundingBox.min),Fe.probesMax.value.copy(Ee.boundingBox.max),Fe.probesResolution.value.copy(Ee.resolution)}po.upload(U,Im(At),Fe,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(po.upload(U,Im(At),Fe,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(U,"center",X.center),xe.setValue(U,"modelViewMatrix",X.modelViewMatrix),xe.setValue(U,"normalMatrix",X.normalMatrix),xe.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ee=W.uniformsGroups;for(let rs=0,Rr=Ee.length;rs<Rr;rs++){let Nm=Ee[rs];rt.update(Nm,Un),rt.bind(Nm,Un)}}return Un}function zM(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function kM(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,D,j){let W=q.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),q.get(w.texture).__webglTexture=D,q.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let j=q.get(w);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,j=0){K=w,Z=D,V=j;let W=null,X=!1,Et=!1;if(w){let St=q.get(w);if(St.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(U.FRAMEBUFFER,St.__webglFramebuffer),G.copy(w.viewport),it.copy(w.scissor),ot=w.scissorTest,v.viewport(G),v.scissor(it),v.setScissorTest(ot),H=-1;return}else if(St.__webglFramebuffer===void 0)J.setupRenderTarget(w);else if(St.__hasExternalTextures)J.rebindTextures(w,q.get(w.texture).__webglTexture,q.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ee=w.depthTexture;if(St.__boundDepthTexture!==ee){if(ee!==null&&q.has(ee)&&(w.width!==ee.image.width||w.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Et=!0);let Ot=q.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?W=Ot[D][j]:W=Ot[D],X=!0):w.samples>0&&J.useMultisampledRTT(w)===!1?W=q.get(w).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[j]:W=Ot,G.copy(w.viewport),it.copy(w.scissor),ot=w.scissorTest}else G.copy(ct).multiplyScalar(Y).floor(),it.copy(It).multiplyScalar(Y).floor(),ot=ce;if(j!==0&&(W=B),v.bindFramebuffer(U.FRAMEBUFFER,W)&&v.drawBuffers(w,W),v.viewport(G),v.scissor(it),v.setScissorTest(ot),X){let St=q.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,St.__webglTexture,j)}else if(Et){let St=D;for(let Pt=0;Pt<w.textures.length;Pt++){let Ot=q.get(w.textures[Pt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Pt,Ot.__webglTexture,j,St)}}else if(w!==null&&j!==0){let St=q.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,j)}H=-1};function Lm(w){let D=q.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=I.textureFormatReadable(w.format),D.__typeReadable=I.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,j,W,X,Et,Rt,St=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt){v.bindFramebuffer(U.FRAMEBUFFER,Pt);try{let Ot=w.textures[St],ee=Ot.format,ie=Ot.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+St);let Lt=Lm(Ot);if(Lt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-W&&j>=0&&j<=w.height-X&&U.readPixels(D,j,W,X,xt.convert(ee),xt.convert(ie),Et)}finally{let Ot=K!==null?q.get(K).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,D,j,W,X,Et,Rt,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Pt=Pt[Rt]),Pt)if(D>=0&&D<=w.width-W&&j>=0&&j<=w.height-X){v.bindFramebuffer(U.FRAMEBUFFER,Pt);let Ot=w.textures[St],ee=Ot.format,ie=Ot.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+St);let Lt=Lm(Ot);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.bufferData(U.PIXEL_PACK_BUFFER,Et.byteLength,U.STREAM_READ),U.readPixels(D,j,W,X,xt.convert(ee),xt.convert(ie),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let ze=K!==null?q.get(K).__webglFramebuffer:null;v.bindFramebuffer(U.FRAMEBUFFER,ze);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await K0(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Et),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(fe),U.deleteSync(Ae),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,j=0){let W=Math.pow(2,-j),X=Math.floor(w.image.width*W),Et=Math.floor(w.image.height*W),Rt=D!==null?D.x:0,St=D!==null?D.y:0;J.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,Rt,St,X,Et),v.unbindTexture()},this.copyTextureToTexture=function(w,D,j=null,W=null,X=0,Et=0){let Rt,St,Pt,Ot,ee,ie,Lt,fe,ze,Ae=w.isCompressedTexture?w.mipmaps[Et]:w.image;if(j!==null)Rt=j.max.x-j.min.x,St=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,Ot=j.min.x,ee=j.min.y,ie=j.isBox3?j.min.z:0;else{let Fe=Math.pow(2,-X);Rt=Math.floor(Ae.width*Fe),St=Math.floor(Ae.height*Fe),w.isDataArrayTexture?Pt=Ae.depth:w.isData3DTexture?Pt=Math.floor(Ae.depth*Fe):Pt=1,Ot=0,ee=0,ie=0}W!==null?(Lt=W.x,fe=W.y,ze=W.z):(Lt=0,fe=0,ze=0);let ye=xt.convert(D.format),an=xt.convert(D.type),At;D.isData3DTexture?(J.setTexture3D(D,0),At=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(J.setTexture2DArray(D,0),At=U.TEXTURE_2D_ARRAY):(J.setTexture2D(D,0),At=U.TEXTURE_2D),v.activeTexture(U.TEXTURE0),v.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),v.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),v.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let fn=v.getParameter(U.UNPACK_ROW_LENGTH),ae=v.getParameter(U.UNPACK_IMAGE_HEIGHT),Un=v.getParameter(U.UNPACK_SKIP_PIXELS),ui=v.getParameter(U.UNPACK_SKIP_ROWS),is=v.getParameter(U.UNPACK_SKIP_IMAGES);v.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),v.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),v.pixelStorei(U.UNPACK_SKIP_ROWS,ee),v.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);let Ar=w.isDataArrayTexture||w.isData3DTexture,xe=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let Fe=q.get(w),ss=q.get(D),Ee=q.get(Fe.__renderTarget),rs=q.get(ss.__renderTarget);v.bindFramebuffer(U.READ_FRAMEBUFFER,Ee.__webglFramebuffer),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,rs.__webglFramebuffer);for(let Rr=0;Rr<Pt;Rr++)Ar&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,q.get(w).__webglTexture,X,ie+Rr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,q.get(D).__webglTexture,Et,ze+Rr)),U.blitFramebuffer(Ot,ee,Rt,St,Lt,fe,Rt,St,U.DEPTH_BUFFER_BIT,U.NEAREST);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||q.has(w)){let Fe=q.get(w),ss=q.get(D);v.bindFramebuffer(U.READ_FRAMEBUFFER,L),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Ee=0;Ee<Pt;Ee++)Ar?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fe.__webglTexture,X,ie+Ee):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,X),xe?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ss.__webglTexture,Et,ze+Ee):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ss.__webglTexture,Et),X!==0?U.blitFramebuffer(Ot,ee,Rt,St,Lt,fe,Rt,St,U.COLOR_BUFFER_BIT,U.NEAREST):xe?U.copyTexSubImage3D(At,Et,Lt,fe,ze+Ee,Ot,ee,Rt,St):U.copyTexSubImage2D(At,Et,Lt,fe,Ot,ee,Rt,St);v.bindFramebuffer(U.READ_FRAMEBUFFER,null),v.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xe?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(At,Et,Lt,fe,ze,Rt,St,Pt,ye,an,Ae.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(At,Et,Lt,fe,ze,Rt,St,Pt,ye,Ae.data):U.texSubImage3D(At,Et,Lt,fe,ze,Rt,St,Pt,ye,an,Ae):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Et,Lt,fe,Rt,St,ye,an,Ae.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Et,Lt,fe,Ae.width,Ae.height,ye,Ae.data):U.texSubImage2D(U.TEXTURE_2D,Et,Lt,fe,Rt,St,ye,an,Ae);v.pixelStorei(U.UNPACK_ROW_LENGTH,fn),v.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),v.pixelStorei(U.UNPACK_SKIP_PIXELS,Un),v.pixelStorei(U.UNPACK_SKIP_ROWS,ui),v.pixelStorei(U.UNPACK_SKIP_IMAGES,is),Et===0&&D.generateMipmaps&&U.generateMipmap(At),v.unbindTexture()},this.initRenderTarget=function(w){q.get(w).__webglFramebuffer===void 0&&J.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?J.setTextureCube(w,0):w.isData3DTexture?J.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?J.setTexture2DArray(w,0):J.setTexture2D(w,0),v.unbindTexture()},this.resetState=function(){Z=0,V=0,K=null,v.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var Mt=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),Es=Object.freeze({flow:.22,stillness:.18,dance:1.745}),xn=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var Ln=1.333,{halfWidth:go,halfDepth:Od,waterLevel:_o,glassThickness:ws}=Mt,xo=Object.freeze([Lh("front",[0,0,1],Od+ws,["left","right","top"]),Lh("left",[-1,0,0],go+ws,["front","top"]),Lh("right",[1,0,0],go+ws,["front","top"]),Lh("top",[0,1,0],_o,["front","left","right"])]);function Lh(n,t,e,i){return Object.freeze({name:n,normal:t,at:e,mirrors:i})}var Ts=(n,t)=>n[0]*t[0]+n[1]*t[1]+n[2]*t[2];function Cg({normal:n,at:t}){let e=t===_o?t:t-ws;return{scale:n.map(i=>1-2*Math.abs(i)),shift:n.map(i=>2*e*i)}}var Nh=n=>xo.filter(({normal:t,at:e})=>Ts(t,n)>e),BT=([n,t,e])=>Math.abs(n)<go+ws&&t>0&&t<_o&&Math.abs(e)<Od+ws;function zT(n,t,e){let i=e/Math.hypot(e,n+t)/Ln,s=t*i/Math.sqrt(1-i*i);for(let r=0;r<2;r++){let o=e-s,a=Math.hypot(o,n),c=Math.hypot(s,t),l=Ln*s/c-o/a;s-=l/(n*n/a**3+Ln*t*t/c**3)}return e-s}function kT(n,t,e){if(!e)return[...n];let{normal:i,at:s}=e,r=Ts(i,t)-s,o=s-Ts(i,n);if(r<=0||o<=0)return[...n];let a=t.map((u,d)=>u-i[d]*r),c=n.map((u,d)=>u+i[d]*o-a[d]),l=Math.hypot(...c),h=o/Ln,f=l>1e-6?zT(r,o,l)*(1+h/r)/l:0;return a.map((u,d)=>u+c[d]*f-i[d]*h)}function Dh(n,t){let e=[...n];for(let i of Nh(t)){let s=kT(n,t,i),{normal:r,at:o}=i,a=(Ts(r,t)-o)/(Ts(r,t)-Ts(r,s)),c=t.map((l,h)=>l+(s[h]-l)*a);if(Ig(c,i))return s;e=s}return e}function Ig([n,t,e],{name:i}){return(i==="left"||i==="right"||Math.abs(n)<=go+ws+.001)&&(i==="top"||t>=-.001&&t<=_o+.001)&&(i==="front"||Math.abs(e)<=Od+ws+.001)}function Pg(n,t){if(BT(n))return{from:[...n],towards:[...t],travelled:0};for(let e of Nh(n)){let{normal:i,at:s}=e,r=Ts(i,t);if(r>=0)continue;let o=(s-Ts(i,n))/r,a=n.map((f,u)=>f+t[u]*o);if(!Ig(a,e))continue;let c=1/Ln,l=Math.sqrt(1-c*c*(1-r*r)),h=t.map((f,u)=>c*(f-i[u]*r)-i[u]*l);return{from:a,towards:h,travelled:o}}return null}var Lg=`
  uniform vec4 uFace;

  // Where a point seems to be, and in w how far the light comes through water.
  vec4 seenAt(vec3 point, vec3 eye) {
    float height = dot(uFace.xyz, eye) - uFace.w;
    float depth = uFace.w - dot(uFace.xyz, point);
    if (dot(uFace.xyz, uFace.xyz) < 0.5 || height <= 0.0) return vec4(point, distance(point, eye));
    if (depth <= 0.0) return vec4(point, 0.0);

    vec3 foot = eye - uFace.xyz * height;
    vec3 aside = point + uFace.xyz * depth - foot;
    float reach = max(length(aside), 1e-5);
    float shallow = depth / ${Ln};
    float slant = reach / length(vec2(reach, height + depth)) / ${Ln};
    float rest = depth * slant / sqrt(1.0 - slant * slant);
    for (int i = 0; i < 2; i++) {
      float along = reach - rest;
      float air = length(vec2(along, height));
      float water = length(vec2(rest, depth));
      rest -= (${Ln} * rest / water - along / air)
        / (height * height / (air * air * air) + ${Ln} * depth * depth / (water * water * water));
    }
    float x = reach - rest;
    return vec4(
      foot + aside * (x * (1.0 + shallow / height) / reach) - uFace.xyz * shallow,
      length(vec2(rest, depth))
    );
  }
`,VO=`
  vec3 truePlace(vec3 seen, vec3 eye) {
    const float FRONT = ${xo[0].at.toFixed(3)};
    if (seen.z > FRONT || eye.z <= FRONT) return seen;
    vec3 ray = normalize(seen - eye);
    vec3 door = eye + ray * ((FRONT - eye.z) / ray.z);
    vec2 slant = ray.xy / ${Ln};
    float depth = (FRONT - seen.z) * ${Ln};
    vec3 place = door + vec3(slant / sqrt(1.0 - dot(slant, slant)), -1.0) * depth;
    // What seems to lie beyond a pane or the surface is a mirror image.
    place.x = abs(place.x) > ${go.toFixed(2)} ? sign(place.x) * ${(2*go).toFixed(2)} - place.x : place.x;
    place.y = place.y > ${_o.toFixed(2)} ? ${(2*_o).toFixed(2)} - place.y : place.y;
    return place;
  }
`;var er=(n,t)=>Object.freeze({size:n,offset:t}),Ud=Object.freeze([{kind:"staghorn",sciName:"Acropora tortuosa",x:-1.6,z:-.55,scale:.95,tint:"blue",keepOut:.3,spread:er([.55,.3,.44],[.03,-.05,.04])},{kind:"staghorn",sciName:"Acropora yongei",x:0,z:-1.15,scale:.8,tint:"green",keepOut:.28,spread:er([.42,.26,.38],[-.02,-.06,.01])},{kind:"torch",sciName:"Euphyllia glabrescens",x:-1.76,z:.74,scale:.9,keepOut:.36,spread:er([.54,.31,.58],[.06,-.07,-.06])},{kind:"plate",sciName:"Montipora capricornis",x:1.82,z:.28,scale:.9,fromY:1.6,keepOut:.4,spread:er([.48,.24,.48],[-.03,-.17,-.06])},{kind:"brain",sciName:"Platygyra daedalea",x:1.32,z:1.5,scale:1,fromY:1,keepOut:.42,spread:er([.41,.15,.38],[0,-.28,0])},{kind:"toadstool",sciName:"Sarcophyton glaucum",x:-.22,z:-.38,scale:.72,keepOut:.3,spread:er([.48,.24,.47],[.04,.12,.02])}]),WO=Object.freeze([{x:-1.05,z:.36,fromY:1.1,color:16740270},{x:.62,z:.5,fromY:1.1,color:5234826},{x:1.35,z:.55,fromY:1,color:16754234},{x:-.5,z:.98,fromY:1,color:5814527},{x:-1.62,z:.1,fromY:1,color:13204479}]),Ng=er([.95,.27,.95],[0,-.17,0]),Za=Object.freeze({y:4.2,z:-1.2,radius:.19,length:.34}),sn=Object.freeze({bottle:Object.freeze({x:1.15,z:1.2}),feeder:Object.freeze({x:-2,z:.5})});function Oh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Dg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][u]);let g=Dg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Dg(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ve(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);a.setComponent(u+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ka(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0}),e}var Ht=Math.PI*2,Tt=(n,t,e)=>Math.min(Math.max(n,t),e),Ve=n=>Tt(n,0,1),lt=(n,t,e)=>n+(t-n)*e,nr=(n,t,e)=>Math.sqrt(n*n+t*t+e*e);function pt(n,t,e){let i=Ve((e-n)/(t-n));return i*i*(3-2*i)}var jt=(n,t)=>1-Math.exp(-n*t),ir=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;var HT=`
  vec2 reflectance(float r, float dotNV) {
    float lost = r * (0.425 + r * (-0.563 + 0.216 * r)
      + dotNV * (-1.038 + r * (3.108 - 0.648 * r) + dotNV * (0.106 - 0.935 * r)));
    float bias = exp2(0.273 + r * (-4.818 - 1.182 * r)
      + dotNV * (-9.98 + r * (47.038 + r * (-78.735 + 37.954 * r))
      + dotNV * r * (-56.831 + 60.624 * r)));
    return vec2(1.0 - lost - bias, bias);
  }
`,VT="uniform sampler2D dfgLUT;",GT=/texture2D\( dfgLUT, vec2\( ([\w.]+), (\w+) \) \)\.rg/g;for(let n of["lights_physical_pars_fragment","lights_fragment_begin"])Wt[n]=Wt[n].replace(VT,HT).replace(GT,"reflectance($1, $2)");var WT=Array.from({length:5},(n,t)=>{let e=Math.sqrt((t+.5)/5),i=t*2.399963229728653;return`vec2(${(Math.cos(i)*e).toFixed(6)}, ${(Math.sin(i)*e).toFixed(6)})`});Wt.shadowmap_pars_fragment=Wt.shadowmap_pars_fragment.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",`float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
    mat2 turn = mat2( cos( phi ), sin( phi ), - sin( phi ), cos( phi ) );`).replace(/vogelDiskSample\( (\d), 5, phi \)/g,(n,t)=>`turn * ${WT[t]}`);var Gi={blending:Da,blendSrcAlpha:Oa},Uh={blending:Da,blendSrc:Oa,blendDst:Ua};function Fh(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t.call(n,i,s),i.vertexShader=`#undef USE_SHADOWMAP
${i.vertexShader}`,i.fragmentShader=`#undef USE_SHADOWMAP
${i.fragmentShader}`},n.customProgramCacheKey=()=>`${e}:shadowless`,n}var $a={value:null},Bh=`
  uniform sampler2D uAround;

  vec3 roomLight(vec3 from, float rough) {
    vec3 dir = normalize(from);
    vec2 at = vec2(
      atan(dir.x, -dir.z) / 6.2831853 + 0.5,
      asin(clamp(dir.y, -1.0, 1.0)) / 3.1415927 + 0.5
    );
    vec3 light = textureLod(uAround, at, rough * 7.0).rgb;
    return light * light * 8.0;
  }
`,XT=`
  {
    vec3 mirrored = mix(reflect(-geometryViewDir, geometryNormal), geometryNormal, pow2(material.roughness));
    radiance += roomLight(inverseTransformDirection(mirrored, viewMatrix), material.roughness) * uReflection;
    iblIrradiance += roomLight(inverseTransformDirection(geometryNormal, viewMatrix), 0.85) * PI;
  }
`,Og=new ds(new Uint8Array([255,255,255,255]),1,1);Og.needsUpdate=!0;function ei({color:n=16777215,picture:t=Og,roughness:e,reflection:i=0,opacity:s=1}){let r=new gs({color:n,map:t,roughness:e,...s<1?{opacity:s,transparent:!0}:Gi});return r.onBeforeCompile=o=>{o.uniforms.uReflection={value:i},o.uniforms.uAround=$a,o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uReflection;
${Bh}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${XT}`)},r.customProgramCacheKey=()=>"room",r}var qT=Object.freeze({lift:.95,shake:2.6,back:1.05}),Ja=.4,Fd=(n,t)=>{let e=n.map(([s,r])=>new bt(s,r)),i=new te(new Ea(e,48),t);return i.castShadow=!0,i.receiveShadow=!0,i};function YT(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i);let s="#17130f",r=()=>{n.beginPath(),n.ellipse(0,0,78,45,0,0,Ht)};for(let[o,a]of[[s,1],["#f47a1c",.86]])n.fillStyle=o,n.beginPath(),n.moveTo(66,0),n.quadraticCurveTo(98,-44*a,118+4*a,-30*a),n.quadraticCurveTo(124+7*a,0,118+4*a,30*a),n.quadraticCurveTo(98,44*a,66,0),n.fill();n.fillStyle="#e4660f",n.beginPath(),n.moveTo(-34,-38),n.quadraticCurveTo(-8,-72,18,-48),n.quadraticCurveTo(38,-62,54,-28),n.lineTo(40,-10),n.lineTo(-34,-20),n.fill(),n.beginPath(),n.moveTo(-6,38),n.quadraticCurveTo(16,68,40,30),n.fill(),r(),n.fillStyle="#f98324",n.fill(),n.save(),r(),n.clip();for(let[o,a]of[[-42,15],[6,22],[58,13]])n.fillStyle=s,n.fillRect(o-a/2-4,-60,a+8,120),n.fillStyle="#ffffff",n.fillRect(o-a/2,-60,a,120);n.restore(),n.fillStyle=s,n.beginPath(),n.arc(-60,-8,6.5,0,Ht),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(-62,-10,2.2,0,Ht),n.fill(),n.restore()}function jT(){let n=Ka(1024,400),t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,400);e.addColorStop(0,"#0a6a96"),e.addColorStop(1,"#084a70"),t.fillStyle=e,t.fillRect(0,0,1024,400),t.fillStyle="#0d7fa8";for(let r=0;r<=1024;r+=128)t.beginPath(),t.ellipse(r,404,96,70,0,0,Ht),t.fill();t.strokeStyle="#ff8a5c",t.lineCap="round";for(let[r,o]of[[250,-1],[770,1]])for(let a=-2;a<=2;a++)t.lineWidth=12-Math.abs(a)*2,t.beginPath(),t.moveTo(r,385),t.quadraticCurveTo(r+a*14,320,r+a*34+o*8,262+Math.abs(a)*16),t.stroke();t.fillStyle="rgba(255, 255, 255, 0.35)";for(let[r,o,a]of[[398,150,9],[380,118,6],[650,190,8],[664,160,5],[140,170,8],[884,120,8]])t.beginPath(),t.arc(r,o,a,0,Ht),t.fill();let i=["#e2553a","#e9a23b","#7aa83c","#b5652a"];for(let r=0;r<26;r++)t.fillStyle=i[r%i.length],t.beginPath(),t.ellipse(60+r*197%900,40+r*71%70,9,5,r,0,Ht),t.fill();YT(t,512,215,1.3),t.fillStyle="#f3ead2",t.fillRect(0,0,1024,14),t.fillRect(0,386,1024,14);let s=new qs(n);return s.colorSpace=We,s.anisotropy=8,s}function Ug(n,{home:t}){let e=new Ce;e.name="jar";let i=ei({color:15985362,roughness:.3,reflection:1}),s=ei({color:14239754,roughness:.3,reflection:1}),r=ei({color:7030054,roughness:1,reflection:0});e.add(Fd([[0,0],[.38,0],[.43,.03],[.44,.08],[.44,1.02],[.42,1.1],[.35,1.17],[.33,1.2],[.33,1.24]],i),Fd([[.37,1.19],[.375,1.21],[.375,1.33],[.36,1.35],[.2,1.35],[.2,1.33]],s));let o=new te(new ms(.446,.446,.8,64,1,!0,Math.PI,Ht),ei({picture:jT(),roughness:.36,reflection:1}));o.position.y=.55,e.add(o);let a=new $n(.014,.11,.014).translate(0,1.27,.377),c=new te(Oh(Array.from({length:36},(T,M)=>a.clone().rotateY(M/36*Ht))),s),l=new te(new Ys(.2,24).rotateX(-Math.PI/2),r);l.position.y=1.335;let h=new Ce,f=Fd([[0,0],[.235,0],[.235,.03],[.22,.045],[0,.045]],s);f.position.x=-.24,h.position.set(.24,1.352,0),h.add(f),e.add(c,l,h);let u=new te(new ms(.62,.62,1.75,12),new Vi({visible:!1}));u.position.y=.7,e.add(u);let d=-.2,g=new b(sn.bottle.x+1.12,Mt.height+1.25,sn.bottle.z);e.position.copy(t),e.rotation.y=d,n.add(e);let _=-1,m=null,p=!1,x=0;return{object:e,hitTarget:u,mouth:new b(sn.bottle.x+.2,Mt.height+.75,sn.bottle.z),get busy(){return _>=0},pour(T){_>=0||(_=0,p=!1,m=T)},refuse(){x=.5},update(T){if(x>0&&(x=Math.max(0,x-T),e.rotation.z=Math.sin(x*38)*.06*x*2),_<0)return;_+=T;let{lift:M,shake:E,back:S}=qT,R=ir(Ve(_/M)),y=ir(Ve((_-M-E)/S)),A=R*(1-y),C=ir(Ve((_-M*.55)/(M*.6)))*(1-ir(Ve((_-M-E+.1)/(S*.55)))),P=_>M&&_<M+E?Math.sin((_-M)*21):0;!p&&_>M-.05&&(p=!0,m?.()),e.position.lerpVectors(t,g,A),e.position.x+=Math.sin(A*Math.PI)*.55,e.position.y+=Math.max(0,Math.min(A*3,1)-A)*2.2+P*.07,e.rotation.set(0,d*(1-A),C*2.25+P*.07),h.rotation.z=-C*2.3,_>M+E+S&&(_=-1,e.position.copy(t),e.rotation.set(0,d,0),h.rotation.z=0)}}}var Fg={type:"change"},zd={type:"start"},zg={type:"end"},zh=new Kn,Bg=new wn,ZT=Math.cos(70*md.DEG2RAD),Ze=new b,yn=2*Math.PI,ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bd=1e-6,kh=class extends Na{constructor(t,e=null){super(t,e),this.state=ge.NONE,this.target=new b,this.cursor=new b,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:Ms.ROTATE,TWO:Ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new b,this._lastQuaternion=new Jt,this._lastTargetPosition=new b,this._quat=new Jt().setFromUnitVectors(t.up,new b(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new so,this._sphericalDelta=new so,this._scale=1,this._panOffset=new b,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new b,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$T.bind(this),this._onPointerDown=KT.bind(this),this._onPointerUp=JT.bind(this),this._onContextMenu=rA.bind(this),this._onMouseWheel=eA.bind(this),this._onKeyDown=nA.bind(this),this._onTouchStart=iA.bind(this),this._onTouchMove=sA.bind(this),this._onMouseDown=QT.bind(this),this._onMouseMove=tA.bind(this),this._interceptControlDown=oA.bind(this),this._interceptControlUp=aA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ge.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fg),this.update(),this.state=ge.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ze.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new b(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new b(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zh.origin.copy(this.object.position),zh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zh.direction))<ZT?this.object.lookAt(this.target):(Bg.setFromNormalAndCoplanarPoint(this.object.up,this.target),zh.intersectPlane(Bg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bd||this._lastTargetPosition.distanceToSquared(this.target)>Bd?(this.dispatchEvent(Fg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function KT(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $T(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function JT(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zg),this.state=ge.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function QT(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ge.DOLLY;break;case vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}break;case vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ge.PAN}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(zd)}function tA(n){switch(this.state){case ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function eA(n){this.enabled===!1||this.enableZoom===!1||this.state!==ge.NONE||(n.preventDefault(),this.dispatchEvent(zd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(zg))}function nA(n){this.enabled!==!1&&this._handleKeyDown(n)}function iA(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ms.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ge.TOUCH_ROTATE;break;case Ms.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ge.TOUCH_PAN;break;default:this.state=ge.NONE}break;case 2:switch(this.touches.TWO){case Ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ge.TOUCH_DOLLY_PAN;break;case Ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ge.TOUCH_DOLLY_ROTATE;break;default:this.state=ge.NONE}break;default:this.state=ge.NONE}this.state!==ge.NONE&&this.dispatchEvent(zd)}function sA(n){switch(this._trackPointer(n),this.state){case ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ge.NONE}}function rA(n){this.enabled!==!1&&n.preventDefault()}function oA(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aA(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var cA=n=>n*Math.PI/180,kd={target:[.38,3.3,0],from:[.5,4.6]},lA={target:[.45,3.05,0],from:[1.6,4.3]},Hd=Object.freeze({wide:Vh({narrowest:1,size:[2e3,908],...lA,distance:12,slope:Hh(38)}),square:Vh({narrowest:4/5,size:[1598,1600],...kd,distance:10.8,slope:Hh(44)}),card:Vh({narrowest:5/8,size:[1120,1800],...kd,distance:12.36,slope:Hh(44)*.72/(1120/1800)}),tall:Vh({narrowest:0,size:[900,2140],...kd,distance:17.8,slope:Hh(44)*.5/(900/2140)})});function Hh(n){return Math.tan(cA(n)/2)}function Vh({narrowest:n,size:t,from:e,distance:i,target:s,slope:r}){let o=[...e,i];return Object.freeze({narrowest:n,size:t,aspect:t[0]/t[1],position:o,target:s,slope:r})}function hA(n){return Object.keys(Hd).find(t=>n>=Hd[t].narrowest)}function Vd(n,t=hA(n)){let{position:e,target:i,slope:s,aspect:r}=Hd[t];return{position:e,target:i,slope:n>r?s*r/n:s}}function As(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var sr=(n,t,e)=>n+(t-n)*e,Gd=n=>n*n*(3-2*n);function Mi(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=Gd(n-i),a=Gd(t-s),c=Gd(e-r);return sr(sr(sr(As(i,s,r),As(i+1,s,r),o),sr(As(i,s+1,r),As(i+1,s+1,r),o),a),sr(sr(As(i,s,r+1),As(i+1,s,r+1),o),sr(As(i,s+1,r+1),As(i+1,s+1,r+1),o),a),c)}var uA=[[-1.4,.55,-.35,.72,.75,.85],[-1.55,1.45,-.5,.52,.75,.6],[-.8,2.2,-.4,.95,.27,.68],[-1.6,2.5,-.55,.4,.52,.42],[1.05,.5,-.2,1,.62,.9],[1.15,1.15,-.25,.68,.42,.62],[0,.62,-1.15,.5,.6,.4],[-.35,.36,.95,.4,.24,.3],[-1.75,.4,.75,.36,.3,.36]];function fA(n,t,e){let i=9;for(let[s,r,o,a,c,l]of uA){let h=(n-s)/a,f=(t-r)/c,u=(e-o)/l,d=Math.hypot(h,f,u),g=Math.hypot(h/a,f/c,u/l),_=g>1e-6?d*(d-1)/g:-.3,m=Math.max(0,1-Math.abs(i-_)/.2);i=Math.min(i,_)-m*m*.05}return i}function dA(n,t,e){let i=fA(n,t,e);return i<.7&&(i+=(Mi(n*1.9,t*2.1,e*1.9)-.5)*.36+(Mi(n*4.6+9,t*4.6,e*4.6)-.5)*.18+(Mi(n*11,t*11+3,e*11)-.5)*.06),i}var Gh=(()=>{let s={x:-2.346,y:-.06,z:-1.9130000000000003},r=new Float32Array(3536*54),o=(a,c,l)=>a+68*(c+52*l);for(let a=0;a<54;a++)for(let c=0;c<52;c++)for(let l=0;l<68;l++)r[o(l,c,a)]=dA(s.x+l*.069,s.y+c*.069,s.z+a*.069);return{cell:.069,nx:68,ny:52,nz:54,origin:s,values:r,index:o}})();function oe(n,t,e){let{cell:i,nx:s,ny:r,nz:o,origin:a,values:c,index:l}=Gh,h=Math.min(Math.max((n-a.x)/i,0),s-1.01),f=Math.min(Math.max((t-a.y)/i,0),r-1.01),u=Math.min(Math.max((e-a.z)/i,0),o-1.01),d=h|0,g=f|0,_=u|0,m=h-d,p=f-g,x=u-_,T=l(d,g,_),M=s,E=s*r,S=(R,y,A)=>R+(y-R)*A;return S(S(S(c[T],c[T+1],m),S(c[T+M],c[T+M+1],m),p),S(S(c[T+E],c[T+E+1],m),S(c[T+E+M],c[T+E+M+1],m),p),x)}function yo(n,t,e,i){return i.set(oe(n+.07,t,e)-oe(n-.07,t,e),oe(n,t+.07,e)-oe(n,t-.07,e),oe(n,t,e+.07)-oe(n,t,e-.07)).normalize()}function ni(n,t){return .34+(Mi(n*.8+3,1,t*.8)-.5)*.18+(Mi(n*2.4,5,t*2.4)-.5)*.05}var pA=3;function Si(n,t,e=4){let i=ni(n,t),s=e;for(let r=0;r<80&&s>i;r++){let o=oe(n,s,t);if(o<.012)return Math.max(mA(n,s,t),i);s-=Math.max(o*.7,.012)}return i}function mA(n,t,e){for(let i=0;i<pA;i++){let s=oe(n,t,e);if(s>=0)break;t-=s}return t}var bi=(()=>{let e=Si(1.12,-.12);return Object.freeze({x:1.12,z:-.12,y:e,crownY:e+.5})})();var gA=1.4,_A=.05,xA=2,kg=13,yA=.03,vA=.1,MA=120,SA=.1,Hg=.15,Vg=.55,Wd=.12,bA=.25,EA=new b(-Mt.halfWidth+.2,.3,-Mt.halfDepth+.2),wA=new b(Mt.halfWidth+.9,Mt.waterLevel,Mt.halfDepth-.2),TA=new b;function Gg(n,t){let e=new tn(38,1,.04,90),i=new kh(e,n);Object.assign(i,{enableDamping:!0,dampingFactor:.07,minDistance:.7,maxDistance:24,minPolarAngle:.5,maxPolarAngle:1.62,panSpeed:.6,rotateSpeed:.55,zoomSpeed:.8});let s=1,r=!1,o={frames:0,seconds:0},a=null,c=null;function l(){let{position:S,target:R}=Vd(e.aspect);return{position:new b(...S),target:new b(...R)}}function h(){let S=n.clientWidth,R=n.clientHeight;if(r=!1,!S||!R)return;let y=Math.min(window.devicePixelRatio||1,xA)*s;n.width===Math.floor(S*y)&&n.height===Math.floor(R*y)||(t.setPixelRatio(y),t.setSize(S,R,!1));let C=u(),P=f();e.aspect=S/R,e.fov=Math.atan(Vd(e.aspect).slope)*360/Math.PI,e.updateProjectionMatrix(),P?d(l()):g(C/u())}function f(){let{position:S,target:R}=l();return e.position.distanceTo(S)+i.target.distanceTo(R)<_A}function u(){return Math.tan(e.fov*Math.PI/360)*Math.min(e.aspect,1)}function d({position:S,target:R}){c=null,e.position.copy(S),i.target.copy(R)}function g(S){e.position.sub(i.target).multiplyScalar(S).add(i.target),c&&Object.assign(c,l())}function _(){let{position:S,target:R}=l();c={progress:0,fromPosition:e.position.clone(),fromTarget:i.target.clone(),position:S,target:R}}function m(S){if(r&&h(),c){c.progress=Math.min(1,c.progress+S/gA);let R=1-(1-c.progress)**3;e.position.lerpVectors(c.fromPosition,c.position,R),i.target.lerpVectors(c.fromTarget,c.target,R),c.progress>=1&&(c=null)}i.target.clamp(EA,wA),p(e.position),i.update()}function p(S){if(S.y=Math.max(S.y,bA),!(Math.abs(S.x)<Mt.halfWidth&&Math.abs(S.z)<Mt.halfDepth)||S.y>Mt.waterLevel)return;S.y=Math.max(S.y,ni(S.x,S.z)+Wd);let y=oe(S.x,S.y,S.z);y<Wd&&S.addScaledVector(yo(S.x,S.y,S.z,TA),Wd-y)}function x(){t.setViewport(0,0,n.clientWidth,n.clientHeight)}function T(S){s=Math.min(Math.max(S,Vg),1),h()}function M(S){S>kg&&T(Math.sqrt(kg/S))}function E(S){if(!o||S>vA||(o.frames++,o.seconds+=S,o.frames<MA))return;let R=o.seconds/o.frames;o={frames:0,seconds:0},a&&R>a*(1-SA)?(T(s+Hg),o=null):R>yA&&s>Vg?(a=R,T(s-Hg)):a=null}return new ResizeObserver(()=>r=!0).observe(n),i.addEventListener("start",()=>c=null),h(),d(l()),i.update(),{camera:e,controls:i,update:m,goHome:_,fillCanvas:x,fitTo:M,watchFrameTime:E}}function AA(){let{nx:n,ny:t,nz:e,values:i}=Gh,s=Uint16Array.from(i,ga.toHalfFloat),r=new pi(s,n,t,e);return r.format=lo,r.type=Cn,r.minFilter=Ue,r.magFilter=Ue,r.unpackAlignment=1,r.needsUpdate=!0,r}var{cell:Wg,nx:RA,ny:CA,nz:IA,origin:Xd}=Gh,Xg={uRockField:{value:AA()},uRockOrigin:{value:new b(Xd.x,Xd.y,Xd.z)},uRockSize:{value:new b(RA,CA,IA).multiplyScalar(Wg)}},qg=`
  uniform highp sampler3D uRockField;
  uniform vec3 uRockOrigin, uRockSize;

  const float ROCK_SKIN = 0.006;
  const float FARTHEST = 0.08; // what is deeper in than this stays in: better hidden than torn

  float rockAt(vec3 p) {
    return texture(uRockField, (p - uRockOrigin + ${(Wg/2).toFixed(5)}) / uRockSize).r;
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
`;var Yg=`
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
`,jg=`
  // The slow push and pull of the current. Neighbours feel almost the same
  // value, so soft things sway together instead of each on its own.
  vec3 current(vec3 p, float t) {
    float a = sin(t * 0.31 + p.x * 0.9 + p.z * 0.6);
    float b = sin(t * 0.23 - p.z * 1.1 + p.x * 0.4 + 1.7);
    float c = sin(t * 0.47 + p.y * 0.8 + p.x * 0.3 + 4.1);
    return vec3(a + 0.35 * c, 0.25 * b * c, b + 0.35 * a) * uFlow;
  }
`;function PA(){let n=new pi(new Uint8Array([255,255,255,255]),1,1,1);return n.needsUpdate=!0,n}var ii={uTime:{value:0},uLight:{value:1},uFlow:{value:Es.flow},uLevel:{value:Mt.waterLevel},uTankMin:{value:new b(-Mt.halfWidth,0,-Mt.halfDepth)},uTankMax:{value:new b(Mt.halfWidth,Mt.waterLevel,Mt.halfDepth)},uFace:{value:new ne},uMirrorScale:{value:new b(1,1,1)},uMirrorShift:{value:new b},uShade:{value:PA()}},rr=`
  uniform float uTime, uLight, uFlow, uLevel;
  uniform vec3 uTankMin, uTankMax;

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

  ${Yg}

  // The lamp's ray at a point of the tank, gathered and thinned by the ripples; 1 on average.
  float rippledLight(vec3 point) {
    float ripple = caustics(point.xz + point.y * 0.25, uTime * 0.55);
    return ${Es.stillness.toFixed(3)} + ripple * ${Es.dance.toFixed(3)};
  }

  // Colour after its way through the water, from the surface down to a thing and from there to the
  // pane: red fades first.
  vec3 seenThroughWater(vec3 color, float path) {
    return color * exp(-path * vec3(0.0475, 0.014, 0.007));
  }

  ${jg}
`,vo=`
  uniform vec3 uMirrorScale, uMirrorShift;
  ${Lg}

  vec4 seenInTank(vec3 point) {
    vec3 unfolded = point * uMirrorScale + uMirrorShift;
    if (uMirrorScale.y < 0.0) {
      // The mirror under the surface is never quite still.
      float beyond = min(unfolded.y - uLevel, 1.5);
      vec2 at = unfolded.xz;
      unfolded.xz += beyond * 0.10 * vec2(
        sin(at.x * 5.1 + at.y * 2.3 + uTime * 1.1) + 0.6 * sin(at.x * 11.0 - at.y * 7.0 - uTime * 1.9),
        cos(at.y * 4.7 - at.x * 1.9 + uTime * 0.9));
      unfolded.y += beyond * 0.09 * sin(at.x * 7.3 + at.y * 3.1 + uTime * 1.4);
    }
    return seenAt(unfolded, cameraPosition);
  }
`,Zg=`
  varying vec3 vWorld;
  varying float vFacingUp;
  varying float vPath;
`,LA=(n,t)=>`
  vec4 tankPosition = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    tankPosition = instanceMatrix * tankPosition;
  #endif
  tankPosition = modelMatrix * tankPosition;
  ${t?"tankPosition.xyz = outOfRock(tankPosition.xyz);":""}
  ${n?"tankPosition.xyz = clamp(tankPosition.xyz, uTankMin + 0.05, uTankMax - vec3(0.05, 0.03, 0.05));":""}
  vec4 seen = seenInTank(tankPosition.xyz);
  vPath = seen.w;
  vec4 mvPosition = viewMatrix * vec4(seen.xyz, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  vWorld = tankPosition.xyz;
  vFacingUp = inverseTransformDirection(transformedNormal, viewMatrix).y;
`,NA=`
  {
    vec3 toLamp = vec3(0.15, 7.03, -0.15) - vWorld;
    vec2 open = texture(uShade, (vWorld - uTankMin) / (uTankMax - uTankMin)).rg;
    float strength = min(44.0 / dot(toLamp, toLamp), 2.5) * open.r;
    reflectedLight.directDiffuse *= strength * mix(1.0, rippledLight(vWorld), smoothstep(-0.3, 0.6, vFacingUp));
    reflectedLight.directSpecular *= strength;
    reflectedLight.indirectDiffuse *= open.g;
  }
`;function Wh(n,t=n.length){let e=n.map(i=>new bt(...[i,0].flat()));for(;e.length<t;)e.push(new bt);return{uNoises:{value:e},uNoiseCount:{value:n.length}}}var DA=n=>`
  for (int i = 0; i < uNoiseCount; i++) {
    noises[i] = valueNoise((${n}) * uNoises[i].x + uNoises[i].y);
  }
`;function Ei(n,t={}){let{key:e="",uniforms:i={},vertexHead:s="",vertexNormal:r="",vertex:o="",keepInsideTank:a=!1,keepOutOfRock:c=!1,fragmentHead:l="",noisesAt:h="",noiseRoom:f=1,albedo:u="",normal:d="",emissive:g=""}=t,_=h?`uniform vec2 uNoises[${f}]; uniform int uNoiseCount; float noises[${f}];`:"",m=h?DA(h):"";return n.onBeforeCompile=p=>{Object.assign(p.uniforms,ii,c?Xg:{},i);let x=c?qg:"";p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${rr}${vo}${x}${Zg}${s}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${r}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${o}`).replace("#include <project_vertex>",LA(a,c)),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform highp sampler3D uShade;
${rr}${Zg}${_}${l}`).replace("#include <color_fragment>",`#include <color_fragment>
${m}${u}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${d}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${g}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${NA}`).replace("#include <opaque_fragment>",`outgoingLight = seenThroughWater(outgoingLight, vPath + uLevel - vWorld.y);
#include <opaque_fragment>`)},Mo(n),n.customProgramCacheKey=()=>`submerged:${e}:${a}:${c}`,n}var Kg=[];function Mo(n){return Object.assign(n,{stencilWrite:!0,stencilWriteMask:0,stencilFunc:Mh}),Kg.push(n),n}function qd(n){for(let t of Kg)t.stencilRef=n,t.stencilFunc=n?Mh:ho}function OA(){let{halfWidth:n,halfDepth:t,waterLevel:e}=Mt,i=new Tn(n*2,t*2).rotateX(-Math.PI/2),s=new we({transparent:!0,depthWrite:!1,...Uh,uniforms:ii,vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      ${rr}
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
        vec3 normal = normalize(vec3(-slope.x * 0.07, 1.0, -slope.y * 0.07));
        vec3 toCamera = normalize(cameraPosition - vWorld);
        float mirrors = 0.02 + 0.98 * pow(1.0 - max(dot(normal, toCamera), 0.0), 5.0);

        // It mirrors the lamp above, three clusters of diodes in a dark bar, and the dim warm room.
        vec3 up = reflect(-toCamera, normal);
        vec2 bar = vWorld.xz + up.xz * (1.8 / max(up.y, 0.05));
        float cluster = abs(fract(bar.x + 0.5) - 0.5);
        float lit = smoothstep(0.34, 0.26, cluster) * smoothstep(1.4, 1.3, abs(bar.x)) * smoothstep(0.34, 0.26, abs(bar.y + 0.25));
        gl_FragColor = vec4(mix(vec3(0.10, 0.085, 0.07), vec3(9.0, 11.0, 14.0), lit), 1.0);
        #include <tonemapping_fragment>
        gl_FragColor *= mirrors; // see the panes in room.js
        #include <colorspace_fragment>
        gl_FragColor.a = mirrors;
      }
    `}),r=new te(i,s);return r.position.y=e,r.renderOrder=3,r}function UA(n=70){let{halfWidth:t,halfDepth:e,waterLevel:i}=Mt,s=new Float32Array(n*3);for(let c=0;c<n;c++)s[c*3]=(Math.random()*2-1)*(t-.1),s[c*3+1]=Math.random()*(i-.3)+.2,s[c*3+2]=(Math.random()*2-1)*(e-.1);let r=new le;r.setAttribute("position",new ve(s,3));let o=new we({transparent:!0,depthWrite:!1,uniforms:ii,vertexShader:`
      ${rr}
      ${vo}
      void main() {
        vec3 p = position + current(position, uTime) * 0.5;
        p.x += sin(uTime * 0.05 + position.z * 4.0) * 0.3;
        p = clamp(p, uTankMin + 0.06, uTankMax - 0.06);
        vec4 view = viewMatrix * vec4(seenInTank(p).xyz, 1.0);
        gl_PointSize = clamp(11.0 / -view.z, 1.0, 3.0);
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      uniform float uLight;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(0.75, 0.9, 1.0, smoothstep(0.5, 0.1, d) * 0.12 * uLight);
      }
    `}),a=new Ma(r,Mo(o));return a.frustumCulled=!1,a.renderOrder=2,a}function $g(n,t){return n.add(UA()),t.add(OA()),{setTime(e){ii.uTime.value=e},update(e){ii.uTime.value+=e}}}var FA={key:"chitin",vertexHead:`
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
    uniform float uMottle, uFlecks, uGlow;
    uniform vec3 uFleckColor;
    varying vec3 vRest;
  `,noisesAt:"vRest",noiseRoom:3,albedo:`
    float mottle = noises[0] * 0.6 + noises[1] * 0.4;
    diffuseColor.rgb *= 1.0 + uMottle * (mottle - 0.5);
    float fleck = smoothstep(0.74, 0.8, noises[2]);
    diffuseColor.rgb = mix(diffuseColor.rgb, uFleckColor, fleck * uFlecks);
  `,emissive:`
    float edgeOn = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5);
    totalEmissiveRadiance += diffuseColor.rgb * edgeOn * uGlow * uLight;
    diffuseColor.a = mix(diffuseColor.a, 1.0, edgeOn * 0.8);
  `};function Qa({glass:n=!1,grain:t=220,mottle:e=.25,flecks:i=0,fleckColor:s=16777215,glow:r=.3}={}){let o=new Jn({vertexColors:!0,roughness:.38,clearcoat:.8,clearcoatRoughness:.22,...n?{transparent:!0}:Gi});return Ei(o,{...FA,keepInsideTank:!0,keepOutOfRock:!0,uniforms:{...Wh([t,t*2.7,[t*1.6,17]]),uMottle:{value:e},uFlecks:{value:i},uFleckColor:{value:new ut(s)},uGlow:{value:r}}})}var BA=new qe,Jg=new Jt,Qg=new b,or=new b,So=new b,t_=new Ut;function pe(n,t=0,e=0,i=0){Jg.setFromEuler(BA.set(t,e,i)),n.quaternion.multiplyQuaternions(n.userData.rest,Jg)}function Ne(n,t){return .6*Math.sin(n+t*12.9898)+.4*Math.sin(n*1.618+t*78.233)}function e_(n,t,e,i){let s=n/t+i*3.7,r=Math.floor(s),o=.15+.6*Math.abs(Math.sin(r*91.7+i*47.3)),a=(s-r-o)*t/e;return a<=0||a>=1?0:Math.sin(a*Math.PI)**2}function Xh(n,t,e,i){or.copy(i).normalize(),So.copy(e).addScaledVector(or,-e.dot(or)),So.lengthSq()<1e-8&&So.set(or.y,0,-or.x),So.normalize(),Qg.crossVectors(or,So),t_.makeBasis(Qg,or,So),n.quaternion.setFromRotationMatrix(t_),n.position.copy(t)}var n_=new b(1,0,0),bo=new b,ar=new b,qh=new b,Yd=new b,i_=new Ut;function Eo({upper:n,middle:t,lower:e},{lengths:i,wrist:s=[.15,1.2]}){let[r,o,a]=i,l=(r+(h=>Math.sqrt(o**2+a**2+2*o*a*Math.cos(h)))(s[0]))*.985;return{upper:n,middle:t,lower:e,upperLength:r,middleLength:o,lowerLength:a,wrist:s,longest:l,shortest:l*.12,stretch:0}}function wo(n,t,e){let{upper:i,middle:s,lower:r,upperLength:o,middleLength:a,lowerLength:c,wrist:l}=n;bo.subVectors(t,i.position);let h=Tt(bo.length(),n.shortest,n.longest);bo.normalize(),n.stretch=(h-n.shortest)/(n.longest-n.shortest);let f=lt(l[1],l[0],pt(0,1,n.stretch)),u=Math.sqrt(a**2+c**2+2*a*c*Math.cos(f)),d=Math.atan2(c*Math.sin(f),a+c*Math.cos(f)),g=(o**2+h**2-u**2)/(2*o*h),_=(o**2+u**2-h**2)/(2*o*u),m=Math.acos(Tt(g,-1,1)),p=Math.PI-Math.acos(Tt(_,-1,1));ar.crossVectors(e,bo),ar.lengthSq()<1e-10&&ar.set(1,0,0),ar.normalize(),qh.crossVectors(bo,ar),Yd.copy(bo).multiplyScalar(Math.cos(m)).addScaledVector(qh,Math.sin(m)),qh.crossVectors(Yd,ar),i_.makeBasis(ar,qh,Yd),i.quaternion.setFromRotationMatrix(i_),s.quaternion.setFromAxisAngle(n_,p-d),r.quaternion.setFromAxisAngle(n_,f)}var zA=[1,.72,.46],jd=.003,tc=new b,Yh=new b,Zd=new b,cr=new b,lr=new b,kA=new b;function Kd(n){let t=(n.y-ni(n.x,n.z))*.9;return Math.min(oe(n.x,n.y,n.z),t)}function jh(n,t){let e=n.map(({home:h,hip:f,reach:u,neighbours:d})=>({home:h,hip:f,reach:u,neighbours:d,position:new b,lift:0,rest:new b,from:new b,to:new b,swing:-1,duration:0,strain:0})),i=0,s=null,r=(h,f,u)=>{let d=t.reachUp+t.reachDown,g=!1;for(let _ of zA)if(lr.lerpVectors(Zd,h,_).addScaledVector(cr,t.reachUp),!(Kd(lr)<=0)){g=!0;for(let m=0;m<d;){let p=Kd(lr);if(p<jd)break;let x=Math.max(p*.8,jd*.5);lr.addScaledVector(cr,-x),m+=x}if(Kd(lr)<jd&&lr.distanceTo(f)<u*.96){h.copy(lr);return}}h.lerpVectors(Zd,h,.3),g&&h.addScaledVector(cr,-t.reachDown*.5)},o=(h,f,u)=>kA.copy(h.hip).applyMatrix4(s).addScaledVector(tc,u*f),a=h=>h.neighbours.every(f=>e[f].swing<0);function c(h,f){let u=t.stride/t.swing[1];h.duration=Tt(.42*t.stride/Math.max(f,1e-4),t.swing[0],t.swing[1]);let d=f*h.duration+t.stride*.45*Ve(f/u);h.from.copy(h.position),h.to.copy(h.rest).addScaledVector(tc,d),r(h.to,o(h,h.duration,f),h.reach),h.swing=0}let l=h=>{s=h,Zd.setFromMatrixPosition(h),cr.setFromMatrixColumn(h,1).normalize()};return{feet:e,gait:t,airborne:0,plantAll(h){l(h),tc.set(0,0,0);for(let f of e)f.position.copy(f.home).applyMatrix4(h),r(f.position,o(f,0,0),f.reach),f.swing=-1,f.lift=0},update(h,f,u){l(h);let d=f.length();tc.copy(f),d>1e-5&&tc.divideScalar(d),i=d<t.stride*.2?i+u:0;let g=0;for(let m of e)m.rest.copy(m.home).applyMatrix4(h),m.swing>=0&&(m.swing+=u/m.duration,m.swing>=1?(m.position.copy(m.to),m.swing=-1,m.lift=0):(m.lift=Math.sin(m.swing*Math.PI),m.position.lerpVectors(m.from,m.to,pt(0,1,m.swing)).addScaledVector(cr,t.lift*m.lift))),g+=m.lift,Yh.subVectors(m.position,m.rest),Yh.addScaledVector(cr,-Yh.dot(cr)),m.strain=Yh.length(),m.position.distanceTo(o(m,0,0))>m.reach&&(m.strain+=t.stride);this.airborne=g/e.length;let _=t.stride*(i>.6?.2:.5);for(;;){let m=null;for(let p of e)p.swing>=0||p.strain<_||m&&m.strain>=p.strain||a(p)&&(m=p);if(!m)break;c(m,d)}}}}var HA=18,VA=5,GA=.35,s_=1.3,WA=2.5;function r_(n){let t=[n[0]];for(;t.length<Math.min(HA,n.length);){let e=null,i=-1;for(let s of n){let r=Math.min(...t.map(o=>o.distanceToSquared(s)));r<=i||(i=r,e=s)}t.push(e)}return t}function o_(){let n=new Jt,t=new Jt,e=new Jt,i=new Jt,s=new Jt,r=new b,o=new b,a=new b,c=new b,l=new b,h=new b;function f(u,d,g){let _=0;i.multiplyQuaternions(n,u.quaternion);for(let m of d){r.copy(m).applyQuaternion(i),o.copy(r).add(u.position).applyMatrix4(g);let p=-oe(o.x,o.y,o.z);p<=_||(_=p,a.copy(r),c.copy(o))}return _}return function(d,g,_,m){n.slerp(t,jt(WA,m)),s.setFromRotationMatrix(_).invert();for(let p=0;p<VA;p++){let x=f(d,g,_);if(x===0)break;yo(c.x,c.y,c.z,l).applyQuaternion(s);let T=h.crossVectors(a,l).length();if(T<1e-4)break;e.setFromAxisAngle(h.divideScalar(T),Math.min(x/T,GA)),n.premultiply(e);let M=n.angleTo(t);M>s_&&n.slerp(t,1-s_/M)}d.quaternion.premultiply(n)}}var To=0,ec=1;function rn(n,t=0,e=1){let i=[];for(let s=0;s<=n;s++)i.push(lt(t,e,s/n));return i}function Ge(n){return rn(n,0,Ht).slice(0,n)}function pn(n){return t=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++){let[i,s]=n[e];if(t>i)continue;let[r,o]=n[e-1],a=(t-r)/(i-r);return lt(o,s,a*a*(3-2*a))}return n[n.length-1][1]}}function Rs(n,t,e){let i=Math.abs(n-t)/e;return i>=1?0:(1-i*i)**2}function Zh(){let n=[],t=[],e=[],i=[],s=[],r=[],o=[],a=[[],[]],c=new Ut,l=new Ut().makeScale(-1,1,1),h=new b,f=new b,u=new bt,d=new ut,g=new b,_=new b,m=new b,p={bone:null,next:null,blend:0};function x(S,R=[0,0,0],y=[0,0,0]){let A=new Jr;return A.position.fromArray(R),A.rotation.fromArray(y),A.userData.rest=A.quaternion.clone(),A.userData.index=n.length,n.push(A),S&&S.add(A),A}function T(S,R){let{stations:y,angles:A,section:C,paint:P}=R,{spine:N,frame:B,skin:L,glass:F=!1,thin:Z=!1,mirror:V=!1}=R;S.updateWorldMatrix(!0,!1),c.copy(S.matrixWorld),V&&c.multiply(l),B&&c.multiply(B);let K=t.length/3,H=A.length;for(let it of y){N?N(it,h.set(0,0,0)):h.set(0,0,it),p.bone=S,p.next=null,p.blend=0,L&&L(it,p);for(let ot of A){C(it,ot,u.set(0,0)),f.set(h.x+u.x,h.y+u.y,h.z).applyMatrix4(c),t.push(f.x,f.y,f.z),e.push(0,0,0);let Nt=P(it,ot,d.setRGB(1,1,1))??1;i.push(d.r,d.g,d.b,Nt),Z?(m.copy(h).applyMatrix4(c),s.push(f.x-m.x,f.y-m.y,f.z-m.z)):s.push(0,0,0);let nt=p.next?p.next.userData.index:0;r.push(p.bone.userData.index,nt,0,0),o.push(1-p.blend,p.blend,0,0)}}let $=a[F?ec:To],G=$.length;for(let it=0;it<y.length-1;it++)for(let ot=0;ot<H;ot++){let Nt=K+it*H+ot,nt=Nt+H,st=K+it*H+(ot+1)%H,z=st+H;V?$.push(Nt,st,nt,nt,st,z):$.push(Nt,nt,st,nt,z,st)}M($,G,K,y.length*H)}function M(S,R,y,A){for(let C=R;C<S.length;C+=3){m.fromArray(t,S[C]*3),g.fromArray(t,S[C+1]*3).sub(m),_.fromArray(t,S[C+2]*3).sub(m),g.cross(_);for(let P=0;P<3;P++){let N=S[C+P]*3;e[N]+=g.x,e[N+1]+=g.y,e[N+2]+=g.z}}for(let C=y;C<y+A;C++)m.fromArray(e,C*3),m.lengthSq()<1e-20&&m.set(0,1,0),m.normalize().toArray(e,C*3)}function E(S,R){let y=new le;y.setAttribute("position",new $t(t,3)),y.setAttribute("normal",new $t(e,3)),y.setAttribute("color",new $t(i,4)),y.setAttribute("thinOffset",new $t(s,3)),y.setAttribute("skinIndex",new Xs(r,4)),y.setAttribute("skinWeight",new $t(o,4));let A=R&&a[ec].length>0;y.setIndex(A?a[To].concat(a[ec]):a[To]),A&&(y.addGroup(0,a[To].length,To),y.addGroup(a[To].length,a[ec].length,ec));let C=new xa(y,A?[S,R]:S);return n[0].updateMatrixWorld(!0),C.bind(new ya(n)),C.frustumCulled=!1,C.castShadow=!0,C.receiveShadow=!0,C}return{bone:x,tube:T,build:E}}function $d(n,t="seed"){let e=()=>{n[t]=n[t]+1831565813|0;let i=n[t];return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,s)=>i+e()*(s-i),pick:i=>i[Math.floor(e()*i.length)],chance:i=>e()<i}}function a_(n){return $d({seed:n})}function c_(n,t,e,i,{wrap:s=!1,flipped:r=!1}={}){let o=new ImageData(t,e),a=new Uint32Array(o.data.buffer),c=r?i:-i,l=t-1;for(let h=0;h<e;h++){let f=h*t,u=Math.max(h-1,0)*t,d=Math.min(h+1,e-1)*t;for(let g=0;g<t;g++){let _=f+(g>0?g-1:s?l:0),m=f+(g<l?g+1:s?0:l),p=(n[_]-n[m])*i,x=(n[d+g]-n[u+g])*c,T=127.5/Math.sqrt(p*p+x*x+1);a[f+g]=4278190080|T+127.5<<16|x*T+127.5<<8|p*T+127.5}}return o}var Le=512,De=512,Nn=.9,vn=(n,t)=>{let e=n>>16&255,i=n>>8&255,s=n&255;return`rgba(${e}, ${i}, ${s}, ${t})`};function XA(n){let t=Ka(Le,De),e=t.getContext("2d"),i=a_(n),s=r=>{for(let o of[-Le,0,Le])e.save(),e.translate(o,0),r(),e.restore()};return{canvas:t,random:i,wash(r,o){let a=e.createLinearGradient(0,0,0,De);a.addColorStop(0,vn(r,1)),a.addColorStop(1,vn(o,1)),e.fillStyle=a,e.fillRect(0,0,Le,De)},clouds(r,{color:o,alpha:a,size:c,from:l=0,to:h=Nn}){for(let f=0;f<r;f++){let u=i.next()*Le,d=i.range(l,h)*De,g=i.range(c*.5,c);s(()=>{let _=e.createRadialGradient(u,d,0,u,d,g);_.addColorStop(0,vn(o,a)),_.addColorStop(1,vn(o,0)),e.fillStyle=_,e.fillRect(u-g,d-g,g*2,g*2)})}},spiralBand(r,o,{color:a,alpha:c,ragged:l=.004}){e.fillStyle=vn(a,c);let h=4,f=()=>(i.next()-.5)*2*l*De,u=f(),d=f();for(let g=0;g<Le;g+=h){u=lt(u,f(),.5),d=lt(d,f(),.5);let _=r*De+u;e.fillRect(g,_,h,o*De+d-_)}},marks(r,o,{color:a,alpha:c,length:l,thickness:h,offset:f=0,jitter:u=.25,gaps:d=0}){e.fillStyle=vn(a,c);for(let g=0;g<o;g++){if(i.next()<d)continue;let _=(g+f+(i.next()-.5)*u)/o*Le,m=r*De+(i.next()-.5)*h*.4,p=l*i.range(.7,1.2);s(()=>{e.beginPath(),e.ellipse(_,m,p/2,h/2,0,0,Ht),e.fill()})}},flames(r,{color:o,alpha:a,from:c,to:l,width:h,slant:f,zigzag:u,gaps:d=0}){e.fillStyle=vn(o,a);let g=9;for(let _=0;_<r;_++){if(i.next()<d)continue;let m=(_+i.range(-.2,.2))/r*Le,p=[],x=[];for(let M=0;M<=g;M++){let E=M/g,S=lt(c,l,E)*De,R=(M%2===0?-1:1)*u+i.range(-.3,.3)*u,y=m+f*E+R,A=h/2*i.range(.6,1.2)*Math.sin(lt(.25,.9,E)*Math.PI);p.push([y-A,S]),x.push([y+A,S])}let T=[...p,...x.reverse()];s(()=>{e.beginPath(),e.moveTo(...T[0]);for(let M of T)e.lineTo(...M);e.closePath(),e.fill()})}},zigzag(r,o,{color:a,alpha:c,height:l,weight:h}){let f=Array.from({length:o*2},()=>i.range(.6,1.1));e.strokeStyle=vn(a,c),e.lineWidth=h,e.lineJoin="round",s(()=>{e.beginPath();for(let u=0;u<=o*2;u++){let d=u%2?.5:-.5,g=u/(o*2)*Le,_=(r+d*l*f[u%f.length])*De;u===0?e.moveTo(g,_):e.lineTo(g,_)}e.stroke()})},growthLines(r,{color:o,alpha:a}){for(let c=0;c<r;c++)e.fillStyle=vn(o,a*i.range(.3,1)),e.fillRect(i.next()*Le,0,i.range(.6,1.6),Nn*De)},wornCrests(r,{color:o,alpha:a,width:c,from:l,to:h}){for(let f=0;f<r;f++){let u=f/r*Le;s(()=>{let d=e.createLinearGradient(u-c,0,u+c,0);d.addColorStop(0,vn(o,0)),d.addColorStop(.5,vn(o,a*i.range(.6,1))),d.addColorStop(1,vn(o,0)),e.fillStyle=d,e.fillRect(u-c,l*De,c*2,(h-l)*De)})}},flecks(r,{color:o,alpha:a,size:c=1.5,from:l=0,to:h=Nn}){e.fillStyle=vn(o,a);for(let f=0;f<r;f++){let u=i.range(.5,c);e.fillRect(i.next()*Le,i.range(l,h)*De,u,u)}},shade(r,{width:o,alpha:a}){let c=r*De,l=o*De,h=e.createLinearGradient(0,c-l,0,c+l);h.addColorStop(0,"rgba(30, 18, 12, 0)"),h.addColorStop(.5,`rgba(30, 18, 12, ${a})`),h.addColorStop(1,"rgba(30, 18, 12, 0)"),e.fillStyle=h,e.fillRect(0,c-l,Le,l*2)},plain(r){e.fillStyle=vn(r,1),e.fillRect(0,Nn*De,Le,De)}}}var qA=[function(t,{upper:e,lower:i,ribCount:s}){t.wash(15327696,14208438),t.clouds(46,{color:9206370,alpha:.3,size:60}),t.clouds(20,{color:5193780,alpha:.26,size:34,from:e,to:i}),t.growthLines(110,{color:6048312,alpha:.16});let r=5;for(let o=0;o<r;o++){let a=lt(e,i,(o+.5)/r),c={color:3350810,alpha:.85,length:11,thickness:5.5,gaps:.18};t.marks(a,s*2,{...c,offset:.5}),t.marks(a,s,{color:16512746,alpha:.7,length:9,thickness:7,jitter:.1})}for(let o=0;o<7;o++){let a=lt(i+.02,Nn-.04,o/6);t.marks(a,22,{color:3810844,alpha:.7,length:9,thickness:3.5,gaps:.25})}t.flecks(900,{color:4008994,alpha:.4}),t.shade(e,{width:.022,alpha:.5}),t.plain(15853786)},function(t,{upper:e,lower:i}){t.wash(15391170,14863796),t.clouds(30,{color:12881798,alpha:.22,size:70}),t.clouds(18,{color:8227406,alpha:.16,size:80});let s={color:8135732,from:e-.01,to:i+.01};t.flames(8,{...s,alpha:.82,width:40,slant:46,zigzag:7,gaps:.08}),t.flames(8,{...s,alpha:.5,width:16,slant:46,zigzag:9,gaps:.3}),t.flames(16,{color:9057088,alpha:.7,from:i+.01,to:Nn-.06,width:15,slant:-30,zigzag:4,gaps:.15}),t.growthLines(90,{color:4992038,alpha:.12});let r=6;for(let o=0;o<r;o++){let a=lt(e,i,(o+.5)/r);t.marks(a,40,{color:16314080,alpha:.42,length:7,thickness:6,jitter:.1})}t.flecks(600,{color:4860458,alpha:.3}),t.shade(e,{width:.02,alpha:.5}),t.shade(i,{width:.014,alpha:.25}),t.plain(15328991)},function(t,{upper:e,lower:i,ribCount:s}){t.wash(13809034,13017975),t.clouds(36,{color:10910798,alpha:.3,size:60});let r={color:6175522,alpha:.78,ragged:.006};t.spiralBand(e+.004,e+.034,r),t.spiralBand(lt(e,i,.62),lt(e,i,.86),r),t.spiralBand(i+.11,i+.17,{...r,alpha:.6});for(let o=0;o<22;o++){let a=lt(e,Nn-.03,o/21);t.spiralBand(a,a+.003,{color:5059104,alpha:.28,ragged:.001})}t.wornCrests(s,{color:15983558,alpha:.6,width:10,from:e,to:i+.12}),t.growthLines(80,{color:4861982,alpha:.13}),t.flecks(700,{color:4139548,alpha:.3}),t.shade(e,{width:.022,alpha:.55}),t.plain(15918800)},function(t,{upper:e}){t.wash(15186326,14457714),t.clouds(30,{color:13204046,alpha:.28,size:90}),t.clouds(24,{color:16047300,alpha:.3,size:70}),t.spiralBand(e-.01,e+.035,{color:16248029,alpha:.9,ragged:.005});let i=Nn-.2-e;for(let s=0;s<3;s++){let r=e+i*(.24+s*.3);t.spiralBand(r-.03,r+.03,{color:16114380,alpha:.75,ragged:.006}),t.zigzag(r,26,{color:7289378,alpha:.8,height:.042,weight:3})}t.spiralBand(Nn-.17,Nn,{color:16183010,alpha:.9,ragged:.01}),t.growthLines(130,{color:8012840,alpha:.1}),t.shade(e,{width:.016,alpha:.4}),t.plain(16248804)}],YA=[{cords:5,baseCords:7,cordHeight:1,beads:.75,beadsPerTurn:26,growth:.1,strength:5},{cords:6,baseCords:9,cordHeight:.8,beads:.9,beadsPerTurn:40,growth:.1,strength:4.5},{cords:9,baseCords:8,cordHeight:.5,beads:.35,beadsPerTurn:12,growth:.16,strength:3.5},{cords:0,baseCords:0,cordHeight:0,beads:0,beadsPerTurn:0,growth:.1,strength:1.6}];function jA(n,{upper:t,lower:e},i){let s=new Float32Array(Le*De),r=new Float32Array(Le);for(let c=0;c<Le;c++)r[c]=i.next()<.12?i.next():0;let o=c=>.5+.5*Math.cos(c*Ht),a=new Float32Array(Le);for(let c=0;c<Le;c++)a[c]=lt(1,o(c/Le*n.beadsPerTurn),n.beads);for(let c=0;c<De;c++){let l=c/De,h=pt(t-.01,t+.01,l)*pt(e+.01,e-.01,l),f=pt(e,e+.02,l)*pt(Nn,Nn-.04,l),u=o((l-t)/(e-t)*n.cords+.5)**1.5,d=o((l-e)/(Nn-e)*n.baseCords)**1.5,g=(u*h+d*f*.7)*n.cordHeight,_=Math.max(h,f);for(let m=0;m<Le;m++)s[c*Le+m]=g*a[m]-r[m]*n.growth*_}return s}function ZA(n,t){let e=Ka(Le,De);return e.getContext("2d").putImageData(c_(n,Le,De,t,{wrap:!0}),0,0),e}function l_(n,t){let e=new qs(n);return e.colorSpace=t,e.wrapS=fs,e.wrapT=Bn,e.flipY=!1,e.anisotropy=4,e}function h_(n,t,e){let i={upper:(e.axis-e.upper)/Ht,lower:(e.axis-e.lower)/Ht,ribCount:t.ribs?t.ribs.count:0},s=XA(101+n*37);qA[n](s,i);let r=YA[n],o=jA(r,i,s.random),a=ZA(o,r.strength);return{pigment:l_(s.canvas,We),relief:l_(a,Pn)}}var p_=[{name:"cerith",turns:9.4,growth:1.235,centre:{out:.085,down:.79},reach:{out:.112,down:.172},squareness:2.5,lean:-.1,spout:{toward:-1.95,length:.32,width:.3},ribs:{count:13,height:.05,sharpness:1.4},detail:[4,2,2,1],lip:{flare:.05,wall:.09,slant:.42,varix:0},size:1,rest:{roll:2.1}},{name:"top shell",turns:6.6,growth:1.55,centre:{out:.262,down:.735},reach:{out:.3,down:.215},squareness:3.6,lean:-.42,spout:null,ribs:{count:16,height:.035,sharpness:1},detail:[3,2,1],lip:{flare:.02,wall:.07,slant:.2,varix:0},size:.6,rest:{roll:2.6}},{name:"nassa",turns:6.6,growth:1.42,centre:{out:.138,down:.7},reach:{out:.2,down:.265},squareness:2.2,lean:-.06,spout:{toward:-1.9,length:.22,width:.26},ribs:{count:12,height:.085,sharpness:1.7},detail:[4,2,2,1],lip:{flare:.04,wall:.13,slant:.3,varix:.09},size:.66,rest:{roll:2.2}},{name:"moon snail",turns:3.9,growth:2.35,centre:{out:.25,down:.52},reach:{out:.36,down:.4},squareness:2.15,lean:.12,spout:null,ribs:null,detail:[44,30,20,14],lip:{flare:.015,wall:.06,slant:.34,varix:0},size:.52,rest:{roll:2.5}}],u_=.34,f_=3,ep=n=>Math.exp(-n*n);function m_(n,t){let e=(n-t)%Ht;return e>Math.PI?e-Ht:e<-Math.PI?e+Ht:e}function Jd(n,t,e){let i=[];for(let s=0;s<=e;s++)i.push(lt(n,t,s/e));return i}function tp(n,t){let{reach:e,squareness:i,lean:s,spout:r}=n,o=Math.abs(Math.cos(t-s))/e.out,a=Math.abs(Math.sin(t-s))/e.down,c=(o**i+a**i)**(-1/i);return r?c*(1+r.length*ep(m_(t,r.toward)/r.width)):c}function KA(n){let{centre:t,growth:e}=n,i=.004,s=l=>{let h=tp(n,l);return[t.out+h*Math.cos(l),-t.down+h*Math.sin(l)]},r=(l,h)=>{let f=l-t.out,u=h+t.down;return Math.hypot(f,u)<tp(n,Math.atan2(u,f))},o=Math.PI/2;for(;o<Math.PI&&s(o)[0]>0;)o+=i;let a=o;for(;a>-Math.PI/2;a-=i){let[l,h]=s(a);if(!r(l*e,h*e))break}let c=a-i;for(;c>-Math.PI;c-=i){let[l,h]=s(c);if(r(l/e,h/e))break}return{axis:o,upper:a,lower:c}}function $A(n,t){let{centre:e,growth:i,ribs:s,lip:r,reach:o}=n,a=(c,l)=>{if(!s)return 0;let h=(.5+.5*Math.cos(c*Ht*s.count))**s.sharpness,f=pt(t.upper+.05,t.upper-.35,l)*pt(t.lower-.9,t.lower+.1,l);return s.height*h*f};return function(l,h,f,u){let d=tp(n,h),g=pt(-.26,0,l),_=l+r.slant*g*(d*Math.sin(h)/o.down)*.16,m=i**_*(1+r.flare*pt(-.14,0,l)),p=r.varix*ep((l+.05)/.035),x=d*(1+(a(_,h)+p)*(1-f))*(1-r.wall*f),T=m*(e.out+x*Math.cos(h)),M=m*(-e.down+x*Math.sin(h)),E=_*Ht;return u.set(T*Math.cos(E),M,T*Math.sin(E))}}function JA(){let n={position:[],normal:[],uv:[],color:[],age:[],index:[]},t=new b,e=new b,i=new b;function s(o,a,c,l=!1){let h=n.position.length/3,f={position:new b,normal:new b,uv:new bt,color:new ut,age:0};for(let d=0;d<o;d++)for(let g=0;g<a;g++)f.normal.set(0,0,0),c(d,g,f),n.position.push(f.position.x,f.position.y,f.position.z),n.normal.push(f.normal.x,f.normal.y,f.normal.z),n.uv.push(f.uv.x,f.uv.y),n.color.push(f.color.r,f.color.g,f.color.b),n.age.push(f.age);let u=(d,g)=>h+d*a+g;for(let d=0;d<o-1;d++)for(let g=0;g<a-1;g++)n.index.push(u(d,g),u(d+1,g),u(d,g+1)),n.index.push(u(d+1,g),u(d+1,g+1),u(d,g+1));l&&r(h,o*a,(o-1)*(a-1)*6)}function r(o,a,c){let{position:l,normal:h,index:f}=n;for(let u=f.length-c;u<f.length;u+=3){t.fromArray(l,f[u]*3),e.fromArray(l,f[u+1]*3).sub(t),i.fromArray(l,f[u+2]*3).sub(t),e.cross(i);for(let d=0;d<3;d++){let g=f[u+d]*3;h[g]+=e.x,h[g+1]+=e.y,h[g+2]+=e.z}}for(let u=o;u<o+a;u++)t.fromArray(h,u*3).normalize().toArray(h,u*3)}return{data:n,addGrid:s}}function QA(n){let{turns:t,ribs:e,detail:i}=n,s=[0];for(let r=0;r<t;r++){let o=i[Math.min(r,i.length-1)],a=e?o*e.count:o;for(let c=1;c<=a;c++){let l=-r-c/a;l>-t&&s.push(l)}}return s.push(-t),s.reverse()}function tR(n){let t=KA(n),e=$A(n,t),{data:i,addGrid:s}=JA(),{turns:r,lip:o}=n,a=[t.axis,lt(t.axis,t.upper,.55)],c=Jd(t.upper,t.lower,7),l=[...a,...c,t.lower-.45],h=Jd(t.lower-.45,t.axis-Ht,15).slice(1),f=[...l,...h],u=QA(n),d=u.findIndex(V=>V>=-1),g=u.slice(0,d+1),_=u.slice(d),m=new b,p=new b,x=new b,T=new b,M=new ut(16777215),E=(V,K,H)=>{e(V,K,0,H.position);let $=.002;T.subVectors(e(V,K+$,0,p),e(V,K-$,0,m)),x.subVectors(e(V+$,K,0,p),e(V-$,K,0,m)),H.normal.crossVectors(T,x),H.normal.lengthSq()<1e-16&&H.normal.set(0,1,0),H.normal.normalize(),H.uv.set(V,(t.axis-K)/Ht),H.age=Tt(-V/r,0,1);let G=ep(m_(K,t.upper)/.1);H.color.copy(M).multiplyScalar(1-.3*G)};s(g.length,l.length,(V,K,H)=>{let $=V===0?t.axis:l[K];E(g[V],$,H)}),s(_.length,f.length,(V,K,H)=>{E(_[V],f[K],H)});let S=.955,R=new ut(15984338),y=new ut(7030320),A=new ut(657158);s(f_+1,f.length,(V,K,H)=>{let $=V/f_,G=.012*Math.sin($*Math.PI);e(G,f[K],$,H.position),H.uv.set(0,S),H.color.copy(R).lerp(y,$*.35),H.age=0},!0);let C=Jd(0,-u_,9);s(C.length+1,f.length,(V,K,H)=>{let $=V===C.length,G=C[Math.min(V,C.length-1)];e(G,f[K],$?1/o.wall:1,H.position);let it=-G/u_;H.uv.set(G,S),H.color.copy(R).lerp(y,pt(0,.25,it)),H.color.lerp(A,pt(.12,.8,it)),H.age=0},!0);let P=new le;P.setAttribute("position",new $t(i.position,3)),P.setAttribute("normal",new $t(i.normal,3)),P.setAttribute("uv",new $t(i.uv,2)),P.setAttribute("color",new $t(i.color,3)),P.setAttribute("age",new $t(i.age,1)),P.setIndex(i.index),P.computeBoundingBox();let N=P.boundingBox,B=Math.max(N.max.y-N.min.y,N.max.x-N.min.x,N.max.z-N.min.z),L=n.size/B;P.scale(L,L,L),P.computeBoundingSphere();let F=e(0,0,1/o.wall,new b).multiplyScalar(L),Z=(n.reach.out+n.reach.down)/2*(1-o.wall)*L;return{geometry:P,seams:t,opening:F,openingRadius:Z}}var g_=[1,2.7,9,[.6,5],6],eR={vertexHead:`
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
  `,noisesAt:"vShell * 7.0 + uShellSeed",noiseRoom:g_.length,albedo:`
    float crustNoise = noises[0] * 0.5 + noises[1] * 0.32 + noises[2] * 0.18;
    float weathered = smoothstep(0.0, 0.03, vAge);
    float crust = smoothstep(0.63, 0.68, crustNoise + vAge * 0.16) * weathered;
    float film = smoothstep(0.4, 0.8, noises[3]) * weathered;
    float chalky = smoothstep(0.62, 1.0, vAge + (crustNoise - 0.5) * 0.3);

    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.71, 0.66), chalky * 0.6);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.66, 0.74, 0.42), film * 0.45);
    vec3 coralline = mix(vec3(0.3, 0.13, 0.24), vec3(0.56, 0.3, 0.4), noises[4]);
    diffuseColor.rgb = mix(diffuseColor.rgb, coralline, crust * 0.88);
  `,emissive:`
    roughnessFactor = mix(roughnessFactor, 0.9, max(crust, chalky * 0.7));
  `};function nR(n,t,e){let{pigment:i,relief:s}=h_(t,n,e),r=new Jn({map:i,normalMap:s,normalScale:new bt(1,1),vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});return Ei(r,{key:"shell",uniforms:{uShellSeed:{value:t*13.7},...Wh(g_)},...eR})}function iR(n,t){let e=n.attributes.position,i=[],s=new b;for(let u=0;u<e.count;u+=3){let d=new b().fromBufferAttribute(e,u);i.push(d),s.add(d)}s.divideScalar(i.length);let r=new b,o=u=>{let d=1/0;for(let g of i)d=Math.min(d,r.copy(g).applyQuaternion(u).y);return r.copy(s).applyQuaternion(u).y-d},a=t.clone(),c=new Jt,l=new Jt,h=[new b(1,0,0),new b(0,0,1)],f=o(a);for(let u=.2;u>.002;u*=.7)for(let d=0;d<4;d++)for(let g of h)for(let _ of[-1,1]){l.setFromAxisAngle(g,u*_),c.multiplyQuaternions(l,a);let m=o(c);m<f-1e-6&&(f=m,a.copy(c))}return{rotation:a,centre:s,height:f}}var Qd=[];function __(n){if(!Qd[n]){let t=p_[n],{geometry:e,seams:i,opening:s,openingRadius:r}=tR(t),o=nR(t,n,i),a=new Jt().setFromAxisAngle(new b(0,0,1),t.rest.roll).multiply(new Jt().setFromAxisAngle(new b(1,0,0),-Math.PI/2)),c=iR(e,a);Qd[n]={geometry:e,material:o,opening:s,openingRadius:r,rest:c}}return Qd[n]}function x_(n){let t=new te(n.geometry,n.material);return t.castShadow=!0,t.receiveShadow=!0,t}function y_(n,{length:t}){let e=__(n),{rotation:i,centre:s,height:r}=e.rest,o=x_(e);o.quaternion.copy(i),o.scale.setScalar(t),o.position.copy(s).applyQuaternion(i).multiplyScalar(-t),o.position.y+=(r-.035*p_[n].size)*t;let a=new Ce;return a.add(o),a}var d_=new Jt().setFromRotationMatrix(new Ut().makeBasis(new b(-1,0,0),new b(0,0,-1),new b(0,-1,0)));function v_(n,{length:t}){let e=__(n),i=x_(e);i.quaternion.copy(d_),i.scale.setScalar(t),i.position.copy(e.opening).applyQuaternion(d_).multiplyScalar(-t);let s=new Ce;return s.add(i),s.userData.openingRadius=e.openingRadius*t,s}function Kh(n,{curl:t,sweep:e,ripple:i,pace:s=1,seed:r}){let o=n.length-1;return{bones:n,update(a,c,l,h){let f=e*(.45+1.1*c),u=a*s*(1+.9*c);pe(n[0],f*Ne(u*.53,r),f*Ne(u*.41,r+5));let d=i*(.5+1.2*c);for(let g=1;g<=o;g++){let m=.35+.65*(g/o),p=g*.85;pe(n[g],t[0]+d*m*Math.sin(u*2.1-p+r*9)-h*m,t[1]+d*m*Math.sin(u*1.7-p+r*4)+l*m)}}}}var $h=new ut(1721284),Ao=new ut(925542),Cs=new ut(15620634),sp=new ut(15975482),E_=new ut(1709072),w_=new ut(5657139),sR=new ut(11901043),ip=new ut(15129796),rR=new ut(460552),nc={height:.17,ahead:.14},M_={height:.12,ahead:.24},S_={pitch:.3,yaw:.42},oR=.68,np={distance:.36,pause:.34},aR=new b(0,0,1),cR=[[1,2],[0,3],[3,0],[2,1]];function zn(n,t,e){let{length:i,girth:s,paint:r,mirror:o,flat:a=.72,rise:c=0,rings:l=7,sides:h=8}=e;n.tube(t,{stations:rn(l,0,i),angles:Ge(h),spine:(f,u)=>u.set(0,f*c,f),section:(f,u,d)=>{let g=s(f/i);d.set(Math.sin(u)*g*a,Math.cos(u)*g)},paint:(f,u,d)=>r(f/i,d,u),mirror:o})}function ic(n,t){t.copy(Ao).lerp($h,pt(0,.3,n)),t.lerp(sp,pt(.7,.74,n)*pt(.82,.78,n)),t.lerp(Cs,pt(.79,.83,n)),t.lerp(E_,.5*pt(.97,1,n))}var sc=n=>pn([[0,n*.62],[.2,n*.9],[.75,n],[.93,n*.95],[1,n*.6]]);function lR(n,t,e){let i=pn([[-.2,.01],[-.17,.045],[-.09,.062],[-.02,.068],[.03,.064],[.058,.052],[.07,.03],[.074,.002]]);n.tube(t,{stations:[-.2,-.17,-.13,-.09,-.05,-.02,.005,.03,.045,.058,.07,.074],angles:Ge(14),spine:(r,o)=>o.set(0,0,r*e),section:(r,o,a)=>{let c=Math.cos(o),l=(c>0?.034:.028)*(i(r)/.068)**.6;a.set(Math.sin(o)*i(r),c*l).multiplyScalar(e)},paint:(r,o,a)=>{let c=.5+.5*Math.sin(r*260+Math.sin(o*3)*2.2);a.copy(w_).lerp(ip,.38*c*pt(-.3,.6,Math.cos(o))),a.lerp(Ao,.35*pt(.03,.07,r)),a.lerp(sR,pt(-.015,-.05,r))}});let s=[];for(let r of[1,-1]){let o=n.bone(t,[r*.024*e,.02*e,.064*e],[-.85,r*.26,0]),a=.125,c=pn([[0,.0135],[.3,.0105],[.78,.0105],[.88,.0135],[.96,.012],[1,.003]]);n.tube(o,{stations:[0,.15,.3,.55,.74,.8,.86,.9,.94,.975,1].map(l=>l*a*e),angles:Ge(8),section:(l,h,f)=>{let u=c(l/(a*e))*e;f.set(Math.sin(h)*u,Math.cos(h)*u)},paint:(l,h,f)=>{let u=l/(a*e);f.copy(Ao).lerp(Cs,.25*pt(.5,0,u)),f.lerp(ip,Rs(u,.77,.05)),u>.81&&f.copy(rR)},mirror:r<0}),s.push({bone:o,side:r})}return s}function hR(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=[.055,.05,.034].map(f=>f*e),a=n.bone(t,[s*.009*e,.006*e,.07*e],[-.55,s*.12,0]),c=n.bone(a,[0,0,o[0]],[1.05,0,0]),l=n.bone(c,[0,0,o[1]],[.25,0,0]),h=(f,u)=>u.copy($h).lerp(Ao,.4*Rs(f,0,.3));zn(n,a,{length:o[0],girth:f=>lt(.0075,.006,f)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),zn(n,c,{length:o[1],girth:f=>lt(.006,.0052,f)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),zn(n,l,{length:o[2],girth:f=>lt(.0058,.0012,f**1.3)*e,paint:(f,u)=>u.copy(Cs).lerp(sp,.4*f),mirror:r,flat:1.5,rings:4,sides:6}),i.push({first:a,second:c,brush:l,side:s})}return i}function uR(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=.065*e,a=n.bone(t,[s*.047*e,.004*e,.056*e],[-.2,s*.55,0]);zn(n,a,{length:o,girth:u=>lt(.0095,.0065,u)*e,paint:(u,d)=>d.copy(Ao).lerp(Cs,pt(.5,1,u)),mirror:r,flat:1,rings:4,sides:6});let c=6,l=.3*e,h=l/c,f=[n.bone(a,[0,0,o],[-.25,s*.1,0])];for(let u=1;u<c;u++)f.push(n.bone(f[u-1],[0,0,h]));n.tube(f[0],{stations:rn(c*3,0,l),angles:Ge(4),section:(u,d,g)=>{let _=lt(.0052,.0012,(u/l)**.8)*e;g.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(u,d,g)=>{g.copy(Cs).lerp(sp,.35*(u/l))},skin:(u,d)=>{let g=Math.min(u/h,c-1e-6),_=Math.floor(g),m=g-_,p=m<.5?_-1:_+1;d.bone=f[_],p>=0&&p<c&&(d.next=f[p],d.blend=Math.abs(m-.5))},thin:!0,mirror:r}),i.push({stalk:a,bones:f,side:s})}return i}function fR(n,t,e){let i=[];for(let s of[1,-1]){let r=[.05,.045].map(l=>l*e),o=n.bone(t,[s*.017*e,-.02*e,.055*e],[.75,s*-.1,0]),a=n.bone(o,[0,0,r[0]],[-1.1,0,0]),c=(l,h)=>h.copy(w_).lerp(Cs,.5*l);zn(n,o,{length:r[0],girth:l=>lt(.0095,.0078,l)*e,paint:c,mirror:s<0,rings:3,sides:6}),zn(n,a,{length:r[1],girth:l=>lt(.0078,.002,l**1.4)*e,paint:c,mirror:s<0,rings:3,sides:6}),i.push({base:o,end:a,side:s})}return i}function b_(n,t,e,i){let s=i<0,r=.1*e,o=.07*e,a=.135*e,c=.075*e,l=n.bone(t,[i*.048*e,-.022*e,.04*e]),h=n.bone(l,[0,0,r]),f=n.bone(h,[0,0,o]),u=n.bone(f,[-.011*e,0,c]);zn(n,l,{length:r,girth:m=>sc(.024)(m)*e,paint:ic,mirror:s}),zn(n,h,{length:o,girth:m=>sc(.026)(m)*e,paint:ic,mirror:s,flat:.85,rings:5});let d=(m,p)=>{p.copy(Ao).lerp($h,.35),p.lerp(Cs,pt(.78,.93,m)).lerp(ip,pt(.93,1,m))},g=pn([[0,.6],[.2,1],[.55,1],[.62,.55],[.9,.3],[1,.05]]);n.tube(f,{stations:rn(10,0,a),angles:Ge(10),spine:(m,p)=>p.set(.012*e*pt(.5,.7,m/a),0,m),section:(m,p,x)=>{let T=m/a;x.set(Math.sin(p)*.024*g(T),Math.cos(p)*.021*g(T)**.7),x.multiplyScalar(e)},paint:(m,p,x)=>d(m/a,x),mirror:s});let _=a-c;return n.tube(u,{stations:rn(5,0,_),angles:Ge(8),section:(m,p,x)=>{let T=m/_,M=lt(.0125,.0015,T**1.3)*e;x.set(Math.sin(p)*M,Math.cos(p)*M*1.25)},paint:(m,p,x)=>d(lt(.56,1,m/_),x),mirror:s}),{limb:Eo({upper:l,middle:h,lower:f},{lengths:[r,o,a],wrist:[.3,1.5]}),finger:u,side:i,pole:new b(i*.7,.7,-.15).normalize()}}function dR(n,t,e){let i=[[.058,-.02,.022],[.062,-.02,-.022]],s=[[.25,0,nc.ahead+.3],[.34,0,nc.ahead+.02]],r=.14*e,o=.09*e,a=.11*e,c=.1*e,l=.5,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),f=a*Math.cos(h)+c*Math.cos(l-h),u=[];for(let d of[1,-1]){let g=d<0;i.forEach((_,m)=>{let p=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(p,[0,0,r]),T=n.bone(x,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);zn(n,p,{length:r,girth:E=>sc(.0235)(E)*e,paint:ic,mirror:g,flat:.6}),zn(n,x,{length:o,girth:E=>sc(.021)(E)*e,paint:ic,mirror:g,rings:5}),zn(n,T,{length:a*Math.cos(h),girth:E=>sc(.018)(E)*e,paint:ic,mirror:g,rise:Math.tan(h)}),zn(n,M,{length:c,girth:E=>lt(.0135,.0012,E**.85)*e,paint:(E,S)=>{S.copy($h).lerp(Cs,Rs(E,.5,.2)).lerp(E_,pt(.78,.95,E))},mirror:g,rings:6}),u.push({limb:Eo({upper:p,middle:x,lower:T},{lengths:[r,o,f],wrist:[.25,1.5]}),tip:M,side:d,hip:new b(d*_[0],_[1]+M_.height,_[2]+M_.ahead).multiplyScalar(e),home:new b(d*s[m][0],s[m][1],s[m][2]).multiplyScalar(e),pole:new b(d*.25,1,m===0?.25:-.2).normalize(),folded:new b(d*(.03+m*.022),-.035,.1-m*.035).multiplyScalar(e)})})}return u}function pR(n,t){let e=n.children[0];e.updateMatrix();let i=e.geometry.attributes.position,s=[];for(let u=0;u<i.count;u+=3)s.push(new b().fromBufferAttribute(i,u).applyMatrix4(e.matrix));let r=new Jt,o=new qe(0,0,0,"YXZ"),a=new b,c=u=>{r.setFromEuler(o.set(S_.pitch,S_.yaw,u));let d=1/0;for(let g of s)d=Math.min(d,a.copy(g).applyQuaternion(r).y);return-d},l=0,h=1.25;for(let u=0;u<12;u++){let d=(l+h)/2;c(d)>t?l=d:h=d}let f=c(h);return{hold:r.clone(),height:f,feelers:r_(s)}}function T_({length:n}){let t=n,e=Zh(),i=e.bone(null),s=e.bone(i),r=lR(e,s,t),o=hR(e,s,t),a=uR(e,s,t),c=fR(e,s,t),l=[b_(e,s,t,1),b_(e,s,t,-1)],h=dR(e,s,t),f=e.build(Qa({grain:700,mottle:.3,flecks:.4,fleckColor:10468607,glow:.12})),u=new Ce;i.add(u);let d=new Ce;d.add(i,f);let g=a.map(({bones:nt,side:st},z)=>Kh(nt,{curl:[-.05,st*.07],sweep:.3,ripple:.1,pace:1.3,seed:z*2.3+.7})),_=jh(h.map(({home:nt,hip:st,limb:z},Y)=>({home:nt,hip:st,reach:z.longest,neighbours:cR[Y]})),{stride:.2*t,lift:.055*t,swing:[.07,.2],reachUp:.14*t,reachDown:.1*t}),m=o_(),p=[],x={clock:0,started:!1,worn:-1,fit:null,tucked:0,wasTucked:!1,busy:0,walked:0,drag:0,rise:0,roll:0},T=new b,M=new b,E=new Ut,S=new Ut,R=new Ut,y=new Jt,A=new Jt,C=new Jt,P=new qe,N=new b,B=new b,L=new b,F=new b,Z=new b,V=new b;function K(nt){if(x.worn>=0&&u.remove(p[x.worn].object),!p[nt]){let st=v_(nt,{length:n});p[nt]={object:st,...pR(st,nc.height*t)}}u.add(p[nt].object),x.fit=p[nt],x.worn=nt}function H(){let nt=np.distance*t,st=x.walked/nt%1,z=np.pause;return-(st<z?st:z*(1-st)/(1-z))*nt}function $(nt,st,z){let{fit:Y,tucked:at}=x,ft=1-at,ct=0,It=0,ce=0;_.feet.forEach((Qe,Te)=>{B.subVectors(Qe.position,d.position);let Pe=B.dot(nt.up)-Qe.lift*_.gait.lift;ct+=Pe/4,Te<2?It+=Pe/2:ce+=Pe/2});let Xt=jt(8,st);x.rise=lt(x.rise,ct*.5*ft,Xt),x.roll=lt(x.roll,Math.atan2(It-ce,.6*t)*.5*ft,Xt);let Zt=_.airborne,re=Math.sin(x.walked*(Ht/(np.distance*t))*2);i.position.set(0,x.rise,0),pe(i,0,0,x.roll),x.drag=lt(x.drag,Ve(z/(.5*t))*ft,jt(6,st)),P.set(.1*x.drag+.02*re*x.drag,0,.07*re*x.drag+.02*Zt),A.setFromEuler(P),u.quaternion.multiplyQuaternions(A,Y.hold),u.position.set(0,Y.height,(nc.ahead-.035*x.drag)*t),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),m(u,Y.feelers,E,st);let qt=Y.object.userData.openingRadius,_e=pt(.08,.8,at),Be=-Zt*.012*t+.004*t*Ne(x.clock*1.1,2);N.set(0,1,0).applyQuaternion(u.quaternion),B.copy(u.position).addScaledVector(N,.7*qt),s.position.set(0,Y.height-.55*qt+Be,nc.ahead*t+qt).lerp(B,_e),pe(s,-.12+.03*re*x.drag,0,.04*re*x.drag),C.setFromUnitVectors(aR,N.negate()),s.quaternion.slerp(C,_e*.8),s.scale.setScalar(1-oR*_e),s.updateMatrix(),S.multiplyMatrices(E,s.matrix),R.copy(S).invert()}function G(){let nt=pt(.12,.9,x.tucked);for(let st=0;st<h.length;st++){let z=h[st],Y=_.feet[st];B.copy(Y.position).applyMatrix4(R).lerp(z.folded,nt),wo(z.limb,B,z.pole),pe(z.tip,Y.lift*.35+nt*.5)}}function it(){let{clock:nt,busy:st,tucked:z}=x,Y=-s.position.y-i.position.y,at=pt(.2,.7,z);l.forEach((ft,ct)=>{let It=(nt*.85+ct*.5)%1,ce=pt(0,.28,It)*(1-pt(.42,.7,It)),Xt=Ne(nt*.6,ct+4);B.set(ft.side*.075,Y/t+.035+.012*Ne(nt*1.2,ct),.2),B.multiplyScalar(t),L.set(ft.side*(.06+.03*Xt),Y/t+.004,.2+.04*Xt),L.multiplyScalar(t),F.set(ft.side*.018,-.03,.085).multiplyScalar(t),B.lerp(F,st*(1-ce)*pt(.55,.85,It)).lerp(L,st*ce),Z.set(ft.side*-.012,-.03+ct*.012,.085).multiplyScalar(t),B.lerp(Z,at),wo(ft.limb,B,ft.pole);let Zt=lt(.3,pt(.3,.12,It)+pt(.85,1,It),st);pe(ft.finger,0,-.55*Zt*(1-at))});for(let ft of c){let ct=Math.sin(nt*15+ft.side),It=.06*Ne(nt*1.7,ft.side+12);pe(ft.base,It+st*.2*ct),pe(ft.end,st*.35*ct)}}function ot(nt){let{clock:st,tucked:z}=x,Y=pt(.35,.8,z);for(let{bone:at,side:ft}of r){let ct=.12*Ne(st*.7,ft+30),It=ft*.14*Ne(st*.5,ft+33);pe(at,ct+Y*1.15,It-ft*Y*.2)}for(let{first:at,second:ft,brush:ct,side:It}of o){let ce=e_(st,.42,.13,It+1.5);pe(at,.08*Ne(st*1.3,It+40)+Y*.6),pe(ft,.55*ce-Y*.5),pe(ct,.7*ce+.12*Math.sin(st*23+It))}y.copy(d.quaternion).invert(),B.copy(M).applyQuaternion(y).multiplyScalar(-.6/t),V.lerp(B,jt(5,nt)),a.forEach(({stalk:at,side:ft},ct)=>{pe(at,.1*Ne(st*.9,ct+50)+Y*.5,-ft*Y*.5);let It=Tt(V.z,-.25,.25);g[ct].update(st,.3*(1-Y),ft*It*.5,It*.3-Y*.12)})}function Nt(nt,st){x.clock+=st,nt.shell!==x.worn&&K(nt.shell),x.tucked=nt.withdrawn;let z=1-x.tucked;Xh(d,nt.position,nt.forward,nt.up),d.position.addScaledVector(nt.forward,H()*z),d.updateWorldMatrix(!0,!1);let Y=T.distanceTo(d.position)>n*.8;M.subVectors(d.position,T).divideScalar(Math.max(st,1e-4)),T.copy(d.position);let at=Y?0:M.length();x.walked+=nt.velocity.length()*st;let ft=x.wasTucked&&x.tucked<.55;!x.started||Y||ft?(_.plantAll(d.matrixWorld),M.set(0,0,0),x.started=!0,x.wasTucked=!1):x.tucked<.55&&_.update(d.matrixWorld,M,st),x.tucked>.8&&(x.wasTucked=!0),x.busy=lt(x.busy,nt.picking*z,jt(6,st)),$(nt,st,at),G(),it(),ot(st)}return{object:d,update:Nt}}var mR=.9,P_=.165,cp=new ut(14262340),Ti=new ut(15520410),ur=new ut(12849691),Wi=new ut(16184038),gR=new ut(16184038).multiplyScalar(1.5),ap=new ut(7998742),_R=new ut(657673),xR=.15,yR=.88,L_=(()=>{let n=[.11,.19,.38,.6,.82,.94,1.2,1.5,1.8,2.1,2.36,2.513,2.72];return[0,...n,Math.PI,...n.map(t=>Ht-t).reverse()]})(),N_=n=>n>Math.PI?Ht-n:n;function D_(n,t){let e=N_(n);e<xR?t.copy(Wi):e<yR?t.copy(ur):t.copy(cp).lerp(Ti,pt(1.3,2.6,e))}function O_(n,t,e,i,s){let r=N_(n)/Math.PI,o=n>Math.PI?-1:1,a=.8;if(r<=a){let h=(1-Math.cos(Math.PI*r/a))/2,f=Math.sin(Math.PI*.62*r/a)**.75;return s.set(o*t*f,e-i*h)}let c=(r-a)/(1-a),l=.945*(1-c);return s.set(o*t*l,e-i*(1-.2*pt(0,.5,c)))}function vR(n,t,e){let i=pn([[-.137,.046],[-.08,.053],[0,.052],[.07,.047],[.115,.041],[.142,.035]]),s=pn([[-.137,.096],[-.08,.108],[0,.106],[.07,.094],[.115,.076],[.142,.058]]),r=pn([[-.137,.039],[-.08,.043],[0,.042],[.07,.036],[.115,.028],[.142,.021]]),o=pn([[-.1375,.5],[-.137,1.02],[-.12,1],[.142,1],[.156,.55],[.162,0]]),a=[-.1375,-.137,-.12,-.08,-.04,0,.04,.07,.095,.115,.13];return a.push(.142,.151,.158,.162),n.tube(t,{stations:a,angles:L_,spine:(c,l)=>l.set(0,0,c*e),section:(c,l,h)=>{O_(l,r(c)*o(c),i(c),s(c),h),h.y=lt(i(c)-.012,h.y,o(c)),h.multiplyScalar(e)},paint:(c,l,h)=>{D_(l,h),h.lerp(Ti,.35*pt(-.12,-.137,c))}}),MR(n,t,e),{eyes:[A_(n,t,e,1),A_(n,t,e,-1)]}}function MR(n,t,e){let r=f=>(f-.085)/.195,o=f=>.04+.003*f+.012*f*f,a=f=>.0085*(1-f)**.7+7e-4,c=(f,u,d,g,_)=>{let m=(f-u)/(d-u)*g;if(m<0||m>g)return 0;let p=m-Math.floor(m),x=p<.78?p/.78:(1-p)/.22;return _*x*(1-.45*f)},l=new Set([0,1]);for(let f=0;f<=7;f++)l.add(.03+f/7*.87),f<7&&l.add(.03+(f+.78)/7*.87);for(let f=0;f<=4;f++)l.add(.42+f/4*.5),f<4&&l.add(.42+(f+.78)/4*.5);let h=[...l].sort((f,u)=>f-u).map(f=>lt(.085,.28,f));n.tube(t,{stations:h,angles:Ge(4),spine:(f,u)=>u.set(0,o(r(f))*e,f*e),section:(f,u,d)=>{let g=r(f),_=a(g)+c(g,.03,.9,7,.0048),m=a(g)+c(g,.42,.92,4,.0036),p=.0034*(1-g)+6e-4,x=Math.cos(u);d.set(Math.sin(u)*p,x>0?x*_:x*m).multiplyScalar(e)},paint:(f,u,d)=>{d.copy(Wi)}})}function A_(n,t,e,i){let s=n.bone(t,[i*.019*e,.021*e,.136*e],[-.25,i*.9,0]),r=.014,o=.0115,a=r+o*.55,c=[0,.005,.01,r];for(let h of rn(8,-1,Math.PI/2))c.push(a+Math.sin(h)*o);let l=h=>{if(h<=r)return lt(.0062,.0082,h/r);let f=(h-a)/o;return o*Math.sqrt(Math.max(0,1-f*f))};return n.tube(s,{stations:c.map(h=>h*e),angles:Ge(10),section:(h,f,u)=>{let d=l(h/e)*e;u.set(Math.sin(f)*d,Math.cos(f)*d)},paint:(h,f,u)=>{let d=h/e;d>r+5e-4?u.copy(_R):u.copy(Ti).lerp(ur,Rs(d,.008,.005))},mirror:i<0}),s}function rp(n,t,{at:e,aim:i,length:s,joints:r,radius:o,unit:a,mirror:c}){let l=s*a/r,h=4,f=[n.bone(t,e,i)];for(let u=1;u<r;u++)f.push(n.bone(f[u-1],[0,0,l]));return n.tube(f[0],{stations:rn(r*h,0,s*a),angles:Ge(4),section:(u,d,g)=>{let _=lt(o,o*.25,(u/(s*a))**.7)*a;g.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(u,d,g)=>{g.copy(ap).lerp(gR,pt(0,.035,u/(s*a)))},skin:(u,d)=>{let g=Math.min(u/l,r-1e-6),_=Math.floor(g),m=g-_,p=m<.5?_-1:_+1;d.bone=f[_],p>=0&&p<r&&(d.next=f[p],d.blend=Math.abs(m-.5))},thin:!0,mirror:c}),f}function SR(n,t,e){let i=[],s=[],r=(o,a)=>{let c=[[0,a[0]*.8]],l=0;return o.forEach((h,f)=>{c.push([l+h*.15,a[f]],[l+h*.85,a[f]]),l+=h,c.push([l,a[f]*.78])}),{girth:pn(c),length:l}};for(let o of[1,-1]){let a=o<0,c=n.bone(t,[o*.011*e,.013*e,.14*e],[-.16,o*.16,0]),l=r([.046,.028,.026],[.008,.0068,.0058]);n.tube(c,{stations:rn(12,0,l.length*e),angles:Ge(8),section:(m,p,x)=>{let T=l.girth(m/e)*e;x.set(Math.sin(p)*T,Math.cos(p)*T)},paint:(m,p,x)=>{x.copy(ap)},mirror:a});let h=l.length*e;i.push(rp(n,c,{at:[o*.002*e,.003*e,h],aim:[-.5,o*.5,0],length:.9,joints:10,radius:.0042,unit:e,mirror:a}),rp(n,c,{at:[o*-.002*e,-.002*e,h],aim:[-.12,o*.08,0],length:.78,joints:10,radius:.0038,unit:e,mirror:a}));let f=n.bone(t,[o*.026*e,-.006*e,.13*e],[.02,o*.5,0]),u=r([.03,.034],[.009,.0076]);n.tube(f,{stations:rn(8,0,u.length*e),angles:Ge(8),section:(m,p,x)=>{let T=u.girth(m/e)*e;x.set(Math.sin(p)*T,Math.cos(p)*T)},paint:(m,p,x)=>{x.copy(ap)},mirror:a}),i.push(rp(n,f,{at:[0,0,u.length*e],aim:[-.45,o*.45,0],length:1.5,joints:16,radius:.0046,unit:e,mirror:a})),s.push(c,f);let d=.115,g=pn([[0,.007],[.03,.012],[.08,.0135],[.105,.0095],[d,.002]]),_=new Ut().compose(new b(.03*e,-.012*e,.128*e),new Jt().setFromEuler(new qe(.06,.2,-.35)),new b(1,1,1));n.tube(t,{frame:_,stations:rn(9,0,d*e),angles:Ge(8),section:(m,p,x)=>{let T=g(m/e)*e;x.set(Math.sin(p)*T,Math.cos(p)*.0022*e)},paint:(m,p,x)=>(x.copy(Ti).lerp(ur,.35*pt(.5,1,Math.sin(p))),.4),glass:!0,mirror:a})}return{whips:i,bases:s}}var rc=[{length:.05,height:.094,halfWidth:.039,droop:0},{length:.062,height:.099,halfWidth:.0395,droop:.04},{length:.08,height:.092,halfWidth:.036,droop:.13},{length:.066,height:.076,halfWidth:.031,droop:.17},{length:.06,height:.062,halfWidth:.026,droop:.14},{length:.085,height:.048,halfWidth:.021,droop:.1}],bR={height:.035,halfWidth:.0165},op=.3;function ER(n,t,e){let i=[],s=t,r=[0,(.046-op*rc[0].height)*e,-.13*e];return rc.forEach((o,a)=>{let c=rc[a+1]??bR,l=n.bone(s,r,[-o.droop,0,0]),{length:h}=o,f=[-1,-1,-.82,-.6,-.4,-.2,0,.16,.3,.32].map(p=>p*h),u=[.5,1.045,1,1,1,1,.96,.9,.86,.3],d=p=>u[f.indexOf(p)],g=(p,x,T)=>lt(x,T,Ve(-p/h)),_=[.16,.3,.2,.18,.14,0][a],m=p=>1+_*Math.sin(Ve(-p/h)*Math.PI);n.tube(l,{stations:f,angles:L_,spine:(p,x)=>x.set(0,0,p*e),section:(p,x,T)=>{let M=g(p,o.height,c.height),E=g(p,o.halfWidth,c.halfWidth)*d(p);O_(x,E,op*M,M*m(p),T),T.y=lt(op*M*.5,T.y,d(p)>.6?1:.6),T.multiplyScalar(e)},paint:(p,x,T)=>{D_(x,T),T.lerp(Ti,.4*pt(-.8*h,-h,p)),T.multiplyScalar(lt(1,.55,pt(-.05*h,.12*h,p)))}}),i.push(l),s=l,r=[0,0,-h*e]}),i}function R_(n,t,{length:e,width:i,unit:s,mirror:r,spotAt:o}){let a=pn([[0,.3],[.2,.72],[.6,1],[.85,.82],[.96,.45],[1,.05]]);n.tube(t,{stations:rn(12,0,e*s),angles:Ge(14),section:(c,l,h)=>{let f=c/(e*s),u=Math.sin(l),d=(.0034-.0016*f)*(1+.5*Math.max(0,-u));h.set(u*i*a(f),Math.cos(l)*d).multiplyScalar(s)},paint:(c,l,h)=>{let f=c/(e*s),u=Math.sin(l),d=Math.hypot((f-o)/.17,(u-.05)/.62);h.copy(ur).lerp(Wi,pt(1.12,.82,d)),h.lerp(Wi,.8*pt(.93,1,f))},mirror:r})}function wR(n,t,e){let i=-rc[5].length*e,s=n.bone(t,[0,.004*e,i],[-.06,Math.PI,0]),r=.125,o=pn([[0,.016],[.5,.0115],[.88,.0068],[.97,.0045],[1,5e-4]]);n.tube(s,{stations:[-.1,0,.12,.3,.5,.7,.88,.97,1].map(c=>c*r*e),angles:Ge(10),section:(c,l,h)=>{let f=Math.max(c/(r*e),0),u=Math.cos(l),d=(.0075-.005*f)*(u>0?1:.5);h.set(Math.sin(l)*o(f),u*d).multiplyScalar(e)},paint:(c,l,h)=>{let f=c/(r*e);h.copy(Wi).lerp(ur,.85*pt(.18,0,f)*pt(.3,.9,Math.abs(Math.sin(l))))}});let a=[];for(let c of[1,-1]){let l=c<0,h=[c*.012*e,-.001*e,i+.004*e],f=n.bone(t,h,[-.1,c*(Math.PI-.34),c*.22]),u=n.bone(t,h,[-.08,c*(Math.PI-.13),c*.08]);R_(n,f,{length:.142,width:.0235,unit:e,mirror:l,spotAt:.6}),R_(n,u,{length:.128,width:.02,unit:e,mirror:l,spotAt:.56}),a.push({outer:f,inner:u,side:c})}return{telson:s,blades:a}}function TR(n,t,e){let i=[];for(let s=0;s<5;s++){let r=rc[s],o=s===0?.8:1;for(let a of[1,-1]){let c=a<0,l=.034*o*e,h=n.bone(t[s],[a*r.halfWidth*.5*e,-.5*r.height*e,-.5*r.length*e],[2.15,0,a*-.12]),f=n.bone(h,[0,0,l],[.25,0,0]);n.tube(h,{stations:rn(4,0,l),angles:Ge(6),section:(d,g,_)=>{let m=lt(.0068,.0052,d/l)*e;_.set(Math.sin(g)*m,Math.cos(g)*m)},paint:(d,g,_)=>(_.copy(Ti).lerp(ur,.25),.6),glass:!0,mirror:c});let u=.044*o*e;for(let d of[-1,1])n.tube(f,{frame:new Ut().makeRotationY(d*.16).setPosition(d*.004*e,0,0),stations:rn(5,0,u),angles:Ge(6),section:(g,_,m)=>{let p=g/u,x=.0075*Math.sin(lt(.5,Math.PI,p))**.6*e;m.set(Math.sin(_)*x,Math.cos(_)*.0016*e)},paint:(g,_,m)=>(m.copy(Ti).lerp(ur,.18*(1-g/u)),.36),glass:!0,mirror:c});i.push({stalk:h,fan:f,pair:s})}}return i}var hr=(n,t)=>pn([[0,n*.8],[.08,n],[.5,(n+t)/2],[.9,t],[.97,t*1.12],[1,t*.7]]);function wi(n,t,{length:e,girth:i,paint:s,mirror:r,rise:o=0,rings:a=6}){n.tube(t,{stations:rn(a,0,e),angles:Ge(7),spine:(c,l)=>l.set(0,c*o,c),section:(c,l,h)=>{let f=i(c/e);h.set(Math.sin(l)*f,Math.cos(l)*f)},paint:(c,l,h)=>s(c/e,h),glass:!0,thin:!0,mirror:r})}var U_=.56,Ro=(n,t)=>(t.copy(Ti).lerp(Wi,.5*(Rs(n,0,.12)+Rs(n,1,.12))),U_);function AR(n,t,e){let i=[[.02,-.049,.028],[.021,-.051,-.006],[.021,-.051,-.04]],s=[[.215,0,.165],[.255,0,.02],[.225,0,-.135]],r=.15*e,o=.06*e,a=.112*e,c=.038*e,l=.4,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),f=a*Math.cos(h)+c*Math.cos(l-h),u=[];for(let d of[1,-1]){let g=d<0;i.forEach((_,m)=>{let p=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(p,[0,0,r]),T=n.bone(x,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);wi(n,p,{length:r,girth:E=>hr(.0062,.005)(E)*e,paint:Ro,mirror:g,rings:7}),wi(n,x,{length:o,girth:E=>hr(.005,.0046)(E)*e,paint:Ro,mirror:g,rings:4}),wi(n,T,{length:a*Math.cos(h),girth:E=>hr(.0044,.0034)(E)*e,paint:Ro,mirror:g,rise:Math.tan(h)}),wi(n,M,{length:c,girth:E=>lt(.0031,4e-4,E**.8)*e,paint:(E,S)=>(S.copy(Ti).lerp(cp,E),.9),mirror:g,rings:3}),u.push({limb:Eo({upper:p,middle:x,lower:T},{lengths:[r,o,f],wrist:[.2,1.25]}),tip:M,side:d,hip:new b(d*_[0],_[1]+P_,_[2]).multiplyScalar(e),home:new b(d*s[m][0],s[m][1],s[m][2]).multiplyScalar(e),pole:new b(d*.2,1,(1-m)*.18).normalize(),tucked:new b(d*.06,-.1,_[2]-.17).multiplyScalar(e)})})}return u}function C_(n,t,e,i,s){let{hip:r,lengths:o,thickness:a,banded:c}=s,[l,h,f]=o.map(x=>x*e),u=i<0,d=n.bone(t,[i*r[0]*e,r[1]*e,r[2]*e]),g=n.bone(d,[0,0,l]),_=n.bone(g,[0,0,h]),m=f*.55,p=n.bone(_,[0,a*.5*e,m]);return wi(n,d,{length:l,girth:x=>hr(a,a*.85)(x)*e,paint:Ro,mirror:u}),wi(n,g,{length:h,girth:x=>hr(a*.85,a*.8)(x)*e,paint:(x,T)=>(Ro(x,T),c&&T.lerp(cp,.45*(.5+.5*Math.cos(x*Ht*9))),U_),mirror:u,rings:c?18:5}),n.tube(_,{stations:rn(8,0,f),angles:Ge(7),spine:(x,T)=>T.set(0,-a*.35*e*pt(m*.8,f,x),x),section:(x,T,M)=>{let E=x/f,S=(E<.55?lt(.85,1.25,Math.sin(E/.55*Math.PI)):lt(.62,.06,(E-.55)/.45))*a*e;M.set(Math.sin(T)*S*.9,Math.cos(T)*S)},paint:(x,T,M)=>(M.copy(Ti).lerp(Wi,pt(.4,.9,x/f)),.88),glass:!0,thin:!0,mirror:u}),wi(n,p,{length:f-m,girth:x=>lt(.5,.06,x)*a*e,paint:(x,T)=>(T.copy(Wi),.9),mirror:u,rings:3}),{limb:Eo({upper:d,middle:g,lower:_},{lengths:[l,h,f],wrist:[.25,1.3]}),finger:p,side:i,pole:new b(i*.75,.66,0).normalize()}}function I_(n,t,e,i){let s=i<0,r=[.105,.046,.05].map(h=>h*e),o=n.bone(t,[i*.011*e,-.042*e,.09*e],[.32,i*.1,0]),a=n.bone(o,[0,0,r[0]],[-.22,0,0]),c=n.bone(a,[0,0,r[1]],[-.1,0,0]);wi(n,o,{length:r[0],girth:h=>hr(.0068,.0058)(h)*e,paint:Ro,mirror:s});let l=(h,f)=>(f.copy(Wi),.95);return wi(n,a,{length:r[1],girth:h=>hr(.0058,.0052)(h)*e,paint:l,mirror:s,rings:4}),wi(n,c,{length:r[2],girth:h=>lt(.0052,.0012,h**1.4)*e,paint:l,mirror:s,rings:4}),{base:o,middle:a,end:c,side:i}}var RR=[.1,.24,.5,.56,.5,.4],CR=[[1,3],[0,2,4],[1,5],[4,0],[3,5,1],[4,2]];function IR(n){let t=[0,.24],e=.28,i=.48,s=[1.3,3.2],r=[.36,.22,.1],o=.13*n,a=new b,c=1/0,l=null,h=u=>u<=0||u>=1?0:u<.16?pt(0,.16,u):1-pt(.3,1,u);function f(u){let{position:d,forward:g}=u;a.set(0,0,0);for(let _ of r){let m=d.x-g.x*_*n,p=d.z-g.z*_*n,x=Math.abs(m)<Mt.halfWidth-.6*n&&Math.abs(p)<Mt.halfDepth-.6*n,T=Si(m,p,d.y+.25*n);if(x&&Math.abs(T-d.y)<.2*n){a.set(m-d.x,T-d.y,p-d.z);return}}}return{offset:new b,airborne:0,snap:0,landed:!1,update(u,d){l!==null&&u.alarm-l>.3&&(c=0,f(u)),l=u.alarm;let g=this.airborne>0;c+=d,this.snap=Math.max(h((c-t[0])/e),.8*h((c-t[1])/e)),this.airborne=c<i?1:0,this.landed=g&&this.airborne===0;let m=(.62*pt(t[0],t[0]+.12,c)+.38*pt(t[1],t[1]+.12,c))*(1-pt(s[0],s[1],c)),p=Math.sin(Ve(c/i)**.6*Math.PI)*o;this.offset.copy(a).multiplyScalar(m).addScaledVector(u.up,p)}}}function F_({length:n}){let t=n/mR,e=Zh(),i=e.bone(null),s=vR(e,i,t),r=SR(e,i,t),o=ER(e,i,t),a=wR(e,o[5],t),c=TR(e,o,t),l=[I_(e,i,t,1),I_(e,i,t,-1)],h=[];for(let G of[1,-1])h.push(C_(e,i,t,G,{hip:[.016,-.048,.064],lengths:[.075,.042,.058],thickness:.0072,banded:!1}),C_(e,i,t,G,{hip:[.018,-.049,.047],lengths:[.135,.105,.038],thickness:.0052,banded:!0}));let f=AR(e,i,t),u=e.build(Qa({mottle:.22,glow:.35}),Qa({glass:!0,mottle:.15,glow:.5})),d=new Ce;d.add(i,u),i.updateWorldMatrix(!1,!0);let g=r.whips.map((G,it)=>{let ot=G.length>10,Nt=it<3?1:-1,nt=ot?[-.026,Nt*.095]:[it%3===0?-.055:.012,Nt*.04],st=Kh(G,{curl:nt,sweep:ot?.3:.26,ripple:ot?.055:.065,pace:ot?.8:1.1,seed:it*1.37+.4});return st.fromBody=G[0].getWorldQuaternion(new Jt).invert(),st}),_=jh(f.map(({home:G,hip:it,limb:ot},Nt)=>({home:G,hip:it,reach:ot.longest,neighbours:CR[Nt]})),{stride:.17*t,lift:.045*t,swing:[.1,.3],reachUp:.13*t,reachDown:.11*t}),m=IR(n),p=P_*t,x={clock:0,started:!1,tuck:0,busy:0,calm:0,rise:0,pitch:0,roll:0,paddle:0,walked:0},T=new b,M=new b,E=new Ut,S=new Ut,R=new Jt,y=new b,A=new b,C=new b,P=new b,N=new b,B=new b;function L(G,it){let ot=0,Nt=0,nt=0,st=0,z=0;_.feet.forEach((Zt,re)=>{C.subVectors(Zt.position,d.position);let qt=C.dot(G.up)-Zt.lift*_.gait.lift;ot+=qt/6,re%3===0&&(Nt+=qt/2),re%3===2&&(nt+=qt/2),re<3?st+=qt/3:z+=qt/3});let Y=0;if(G.client){C.subVectors(G.client,d.position);let Zt=C.dot(G.forward);Y=Tt(Math.atan2(C.dot(G.up)-p,Math.abs(Zt)),0,.6)*.6}let at=jt(7,it),ft=1-x.tuck,ct=Math.atan2(nt-Nt,.3*t)*.6*ft;x.rise=lt(x.rise,ot*.7*ft,at),x.pitch=lt(x.pitch,ct-Y-.2*x.tuck,at),x.roll=lt(x.roll,Math.atan2(st-z,.45*t)*.6*ft,at);let It=1-.14*G.alarm-.22*x.calm,ce=-_.airborne*.012*t+Ne(x.clock*.9,3)*.002*t,Xt=Math.sin(Math.max(0,-x.pitch))*.14*t;i.position.set(0,p*It+x.rise+ce+Xt,0),pe(i,x.pitch,0,x.roll),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),S.copy(E).invert()}function F(){let G=pt(0,1,x.tuck);for(let it=0;it<f.length;it++){let ot=f[it],Nt=_.feet[it];C.copy(Nt.position).applyMatrix4(S).lerp(ot.tucked,G),wo(ot.limb,C,ot.pole),pe(ot.tip,Nt.lift*.5+G*.4)}}function Z(G){let{clock:it,busy:ot}=x,Nt=-i.position.y;G.client&&B.copy(G.client).applyMatrix4(S),h.forEach((nt,st)=>{let z=st%2===1,at=(it*(z?1.15:1.7)+st*.37+(nt.side>0?0:.5))%1,ft=pt(0,.3,at)*(1-pt(.5,.85,at)),ct=Ne(it*.7,st+9);N.set(nt.side*.01,-.062,.1).multiplyScalar(t),G.client?(P.copy(B),P.x+=(nt.side*.05+ct*.04)*t,P.y+=(z?.02:-.03)*t):z?P.set(nt.side*(.085+ct*.03)*t,Nt,(.2+ct*.04)*t):P.set(nt.side*(.035+ct*.015)*t,Nt,(.15+ct*.02)*t);let It=z?[.07,-.13,.19]:[.028,-.1,.15];C.set(nt.side*It[0],It[1]+.012*Ne(it*1.3,st),It[2]),C.multiplyScalar(t);let ce=ot*(.25+.75*ft);C.lerp(N,ot*(1-ft)*.85).lerp(P,ce),wo(nt.limb,C,nt.pole);let Xt=lt(.25,pt(.3,.1,at)+pt(.8,.95,at),ot);pe(nt.finger,-.6*Xt)});for(let nt of l){let st=Math.sin(it*9.5+nt.side*1.3),z=Ne(it*.8,nt.side+20);pe(nt.base,.05*z+ot*.12*st,nt.side*.05*z),pe(nt.middle,ot*.22*st),pe(nt.end,.08*z-ot*.2*st)}}function V(G){let{clock:it,walked:ot}=x,Nt=Ve(G/(.25*t));o.forEach((z,Y)=>{let at=.025*Nt*Math.sin(ot*46-Y*.8),ft=.012*Ne(it*.6,Y*.3);pe(z,-(at+ft+m.snap*RR[Y]))});let nt=.22+.12*Ne(it*.5,7),st=Ve(nt+Math.max(m.snap,x.tuck)*.8);pe(a.telson,.08*m.snap);for(let{outer:z,inner:Y,side:at}of a.blades)pe(z,0,-at*.52*st),pe(Y,0,-at*.24*st)}function K(G,it){let ot=Ve(.18+G/(.3*t))*(1-.7*x.tuck)*(1-.6*x.calm);x.paddle+=it*Ht*lt(1.4,3.6,ot);for(let{stalk:Nt,fan:nt,pair:st}of c){let z=x.paddle-(4-st)*1.15,Y=Math.sin(z),at=Math.max(0,-Math.cos(z));pe(Nt,.42*ot*Y-.5*x.tuck),pe(nt,.75*ot*at)}}function H(G,it){R.copy(d.quaternion).invert(),A.copy(M).applyQuaternion(R).multiplyScalar(-.55/t),y.lerp(A,jt(4,it));let ot=.2+.8*G.display+(G.client?.25:0),Nt=Ve(ot)*(1-.7*x.calm);for(let nt of g)C.copy(y).applyQuaternion(nt.fromBody),nt.update(x.clock,Nt,Tt(C.x,-.22,.22),Tt(C.y,-.22,.22));r.bases.forEach((nt,st)=>{let z=Ne(x.clock*.6,st+30);pe(nt,.06*z*(1+Nt),.05*Ne(x.clock*.45,st+40))}),s.eyes.forEach((nt,st)=>{pe(nt,.08*Ne(x.clock*1.1,st+50),.1*Ne(x.clock*.7,st+60))})}function $(G,it){x.clock+=it,m.update(G,it),Xh(d,G.position,G.forward,G.up),d.position.add(m.offset),d.updateWorldMatrix(!0,!1);let ot=T.distanceTo(d.position)>n*.6;M.subVectors(d.position,T).divideScalar(Math.max(it,1e-4)),T.copy(d.position);let Nt=ot?0:M.length();x.walked+=Nt*it,!x.started||ot||m.landed?(_.plantAll(d.matrixWorld),M.set(0,0,0),x.started=!0):m.airborne===0&&_.update(d.matrixWorld,M,it),x.tuck=lt(x.tuck,m.airborne,jt(m.airborne?30:9,it)),x.busy=lt(x.busy,Math.max(G.picking,G.client?1:0),jt(5,it)),x.calm=lt(x.calm,G.resting?1:0,jt(1.5,it)),L(G,it),F(),Z(G),V(Nt),K(Nt,it),H(G,it)}return{object:d,update:$}}function z_(n,t,e,i,s){return .5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s)}function oc(n,t,e){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[Math.max(i-1,0)],r=n[i],o=n[i+1],a=n[Math.min(i+2,n.length-1)],c=Tt((t-r[0])/(o[0]-r[0]),0,1);return z_(s[e],r[e],o[e],a[e],c)}function lp(n,t,e){let i=Math.min(Math.floor(t),n.length-2),s=r=>n[Tt(r,0,n.length-1)][e];return z_(s(i-1),s(i),s(i+1),s(i+2),t-i)}function Jh(n,t){let e=r=>r>=t?1:Math.sqrt(Math.max(0,1-(1-r/t)**2)),i=r=>(oc(n,r,1)+oc(n,r,2))/2,s=r=>Math.max((oc(n,r,1)-oc(n,r,2))/2*e(r),.002);return{middle:i,halfDepth:s,top:r=>i(r)+s(r),bottom:r=>i(r)-s(r),halfWidth:r=>Math.max(oc(n,r,3)*e(r),.002)}}var B_=.012;function PR(n,t,e){switch(n.root){case"back":return[e,t.top(e)-B_];case"belly":return[e,t.bottom(e)+B_];case"tail":return[.985,t.middle(1)+e*t.halfDepth(1)*.92];default:return[n.root[0],n.root[1]+e]}}function k_(n,t){let e=[],i=n.keys.length-1;for(let o=0;o<n.rays;o++){let a=o/(n.rays-1),c=a*i,l=lp(n.keys,c,2)*Math.PI/180;e.push({along:a,isRay:!0,base:PR(n,t,lp(n.keys,c,0)),direction:[Math.cos(l),Math.sin(l)],length:lp(n.keys,c,1)})}let s=[e[0]],r=n.scallop??.96;for(let o=1;o<e.length;o++){let a=e[o-1],c=e[o],l=a.direction[0]+c.direction[0],h=a.direction[1]+c.direction[1],f=Math.hypot(l,h);s.push({along:(a.along+c.along)/2,isRay:!1,base:[(a.base[0]+c.base[0])/2,(a.base[1]+c.base[1])/2],direction:[l/f,h/f],length:(a.length+c.length)/2*r},c)}return s}function H_(n,t){return[n.base[0]+n.direction[0]*n.length*t,n.base[1]+n.direction[1]*n.length*t]}var LR=new js(1,24,12,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),NR=.62,DR=`
  vEye = position;
  vSight = position - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
`,OR=`
  float inEye;
  {
    vec3 sight = normalize(vSight);
    float depth = max(vEye.z - ${NR.toFixed(2)}, 0.0) / max(-sight.z, 0.25);
    vec2 at = vEye.xy + sight.xy * depth - uGaze * 0.22;
    // The pupil of a fish is not quite round: it is drawn out towards the snout.
    float radius = length(at * vec2(0.95, 1.0));
    float around = atan(at.y, at.x);

    float fibres = valueNoise(vec3(around * 9.0, radius * 3.0, 1.0)) * 0.6
      + valueNoise(vec3(around * 23.0, radius * 9.0, 5.0)) * 0.4;
    float mottled = valueNoise(vec3(at * 5.0, 2.0));
    vec3 color = uIris * (0.62 + 0.55 * fibres) * (0.75 + 0.5 * mottled);
    color = mix(color, color * vec3(0.30, 0.22, 0.20), smoothstep(0.55, 0.88, radius)); // darker to the rim
    color *= 0.70 + 0.30 * smoothstep(0.75, -0.2, at.y); // in the shade of the brow
    float pupil = uSize.x;
    color = mix(color, uRing, smoothstep(0.030, 0.0, abs(radius - pupil - 0.03)) * (0.15 + 0.75 * mottled * fibres));
    color = mix(color, vec3(0.006, 0.007, 0.010), smoothstep(pupil + 0.022, pupil - 0.022, radius));
    color = mix(color, uRim, smoothstep(uSize.y - 0.10, uSize.y, length(vEye.xy)));
    diffuseColor.rgb = color;
    inEye = 1.0 - smoothstep(0.80, 0.98, length(vEye.xy));
  }
`,UR=`
  {
    vec3 mirrored = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
    vec2 bar = mirrored.xz / max(mirrored.y, 0.05) - vec2(0.05, 0.25);
    float lamp = step(0.1, mirrored.y) * smoothstep(0.75, 0.6, abs(bar.x)) * smoothstep(0.24, 0.12, abs(bar.y));
    float room = smoothstep(0.35, 0.9, mirrored.z) * smoothstep(-0.2, 0.5, mirrored.y);
    totalEmissiveRadiance += (vec3(0.95, 1.0, 1.05) * lamp * 1.1 + vec3(0.35, 0.5, 0.6) * room * 0.07) * uLight * inEye;
    totalEmissiveRadiance += diffuseColor.rgb * 0.08 * uLight;
  }
`;function FR({profile:n,snout:t,eye:e}){let i=Jh(n,t),s=(e.height-i.middle(e.station))/i.halfDepth(e.station);return i.halfWidth(e.station)*Math.sqrt(Math.max(0,1-s*s))}function V_(n){let{station:t,height:e,radius:i,iris:s,ring:r,rim:o}=n.eye,a=n.eye.aside??FR(n)*.9,c=[1,-1].map(l=>{let h={uGaze:{value:new bt(0,0)},uSize:{value:new bt(.54,1)},uIris:{value:new ut(s)},uRing:{value:new ut(r)},uRim:{value:new ut(o)}},f=Fh(Ei(new Jn({roughness:.6,specularIntensity:.15}),{key:"eye",uniforms:h,vertexHead:"varying vec3 vEye, vSight;",vertex:DR,fragmentHead:`
          varying vec3 vEye, vSight;
          uniform vec2 uGaze, uSize;
          uniform vec3 uIris, uRing, uRim;
        `,albedo:OR,emissive:UR})),u=new te(LR,f),d=new b(l,.1,.22).normalize();return u.quaternion.setFromUnitVectors(new b(0,0,1),d),u.position.set(l*a,e,.5-t),u.scale.set(i,i,i*.55),{mesh:u,uniforms:h,side:l}});return{meshes:c.map(l=>l.mesh),glance(l,h){for(let f of c)f.uniforms.uGaze.value.set(-f.side*l*.45,h*.35)}}}var hp=Object.freeze([.03,-.43]),fr=n=>(n- -.06)/(1.46- -.06),dr=n=>(n- -.62)/(.62- -.62);var pr=Object.freeze({body:0,dorsalSpiny:1,dorsalSoft:2,anal:3,tail:4,pelvic:5,pectoral:6}),Qh=56,kn=22,tu=5,G_=.5,W_=.32,Io=n=>.5-n;function BR(){let n={position:[],uv:[],base:[],fin:[],index:[]};return n.add=(t,e,i,s,r,o,a)=>(n.position.push(t,e,i),n.uv.push(s,r),n.base.push(...o),n.fin.push(...a),n.position.length/3-1),n}function zR(n,t){let e=[0,0,pr.body,0],i=[0,0,0],s=n.position.length/3;for(let h=0;h<=Qh;h++){let f=(h/Qh)**1.6*.9995+5e-4,u=t.middle(f),d=t.halfDepth(f),g=t.halfWidth(f);for(let _=0;_<kn;_++){let m=_/kn*Ht,p=Math.cos(m),x=Math.sin(m),T=Math.sign(x)*Math.abs(x)**.85*g*(1+.1*p),M=u+d*p;n.add(T,M,Io(f),fr(f),dr(M),i,e)}}for(let h=0;h<Qh;h++)for(let f=0;f<kn;f++){let u=s+h*kn+f,d=s+h*kn+(f+1)%kn;n.index.push(u,u+kn,d,d,u+kn,d+kn)}let r=t.middle(0),o=n.add(0,r,Io(0),fr(0),dr(r),i,e),a=t.middle(1),c=n.add(0,a,Io(1.002),fr(1.002),dr(a),i,e),l=s+Qh*kn;for(let h=0;h<kn;h++){let f=(h+1)%kn;n.index.push(o,s+f,s+h),n.index.push(c,l+h,l+f)}}function Co(n,t,e,i,s){let r=n.position.length/3;for(let a of t){let c=H_(a,0),l=s.base(c);for(let h=0;h<=tu;h++){let f=h/tu,u=a.length*f,d=[a.direction[0]*u,a.direction[1]*u],[g,_,m]=s.vertex(l,d),[p,x]=s.texture(c,d);n.add(g,_,m,p,x,l,[u,a.along,e,i])}}let o=tu+1;for(let a=0;a<t.length-1;a++)for(let c=0;c<tu;c++){let l=r+a*o+c,h=l+o;n.index.push(l,h,l+1,l+1,h,h+1)}}var eu={base:([n,t])=>[0,t,Io(n)],vertex:(n,[t,e])=>[0,n[1]+e,n[2]-t],texture:([n,t],[e,i])=>[fr(n+e),dr(t+i)]},kR=(n,t)=>({base:([e,i])=>[t*n.halfWidth(e)*.42,i,Io(e)],vertex:(e,[i,s])=>[e[0]-t*s*Math.sin(G_),e[1]+s*Math.cos(G_),e[2]-i],texture:([e,i],[s,r])=>[fr(e+s),dr(i+r)]}),HR=(n,t,e)=>({base:([i,s])=>{let r=(s-n.middle(i))/n.halfDepth(i),o=n.halfWidth(i)*Math.sqrt(Math.max(0,1-r*r));return[t*o*.96,s,Io(i)]},vertex:(i,[s,r])=>[i[0]+t*s*Math.sin(W_),i[1]+r,i[2]-s*Math.cos(W_)],texture:([,i],[s,r])=>[fr(hp[0]+s),dr(hp[1]+(i-e[1])+r)]});function X_(n){let t=Jh(n.profile,n.snout),e=BR();zR(e,t);let{fins:i}=n,s=o=>k_(o,t);i.dorsalSpiny&&Co(e,s(i.dorsalSpiny),pr.dorsalSpiny,1,eu),i.dorsalSoft&&Co(e,s(i.dorsalSoft),pr.dorsalSoft,1,eu),Co(e,s(i.anal),pr.anal,-1,eu),Co(e,s(i.tail),pr.tail,1,eu);for(let o of[1,-1])Co(e,s(i.pelvic),pr.pelvic,o,kR(t,o)),Co(e,s(i.pectoral),pr.pectoral,o,HR(t,o,i.pectoral.root));let r=new le;return r.setAttribute("position",new $t(e.position,3)),r.setAttribute("uv",new $t(e.uv,2)),r.setAttribute("aBase",new $t(e.base,3)),r.setAttribute("aFin",new $t(e.fin,4)),r.setIndex(e.index),r.computeVertexNormals(),r}var VR={color:14869218,roughness:.46,specularIntensity:.55,transparent:!0,alphaTest:.04},GR=`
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
`,WR=`
  {
    float s = 0.5 - position.z;
    float slope = (swing(s + 0.01) - swing(s - 0.01)) / 0.02;
    objectNormal.z += slope * objectNormal.x;
  }
`,XR=`
  float kind = aFin.z;
  float reach = aFin.x;
  vFin = kind > 0.5 ? smoothstep(0.0, 0.06, reach) : 0.0;

  #ifdef SCULPTED
  if (kind < 0.5) {
    // Body: the mesh says how far each point goes with the gill cover and the lower jaw.
    float s = 0.5 - position.z;
    transformed.x += sign(position.x) * aFin.x * 0.0075 * (0.5 + 0.5 * sin(uBreath));
    float gape = aFin.y * (0.5 + 0.5 * sin(uBreath + 1.3));
    transformed.y -= 0.0060 * gape;
    transformed.z -= 0.0025 * gape;
  } else
  #endif
  if (kind < 0.5) {
    // Body: the gill covers pump and the jaw works with each breath.
    float s = 0.5 - position.z;
    float gills = smoothstep(uHead.x - 0.09, uHead.x - 0.01, s) * smoothstep(uHead.x + 0.03, uHead.x, s);
    transformed.x *= 1.0 + 0.09 * gills * (0.5 + 0.5 * sin(uBreath));
    float jaw = smoothstep(0.085, 0.0, s) * step(position.y, uHead.y);
    transformed.y -= 0.013 * jaw * (0.5 + 0.5 * sin(uBreath + 1.3));
  } else if (kind < 3.5) {
    // Dorsal and anal fins fold back against the body, and ripple when raised.
    #ifdef SCULPTED // one dorsal fin, spiny in front and soft behind
      float dorsal = mix(uErect.x, uErect.y, smoothstep(0.38, 0.62, aFin.y));
      float raised = kind < 1.5 ? dorsal : uErect.z;
    #else
      float raised = kind < 1.5 ? uErect.x : (kind < 2.5 ? uErect.y : uErect.z);
    #endif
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
`,qR=`
  {
    vec3 pigment = diffuseColor.rgb;
    float facing = saturate(dot(normal, normalize(vViewPosition)));
    float rim = pow(1.0 - facing, 2.5);
    float fromAbove = 0.5 + 0.5 * vFacingUp;
    float inBody = 0.05 + 0.07 * fromAbove + 0.12 * rim;
    float inFin = 0.26;
    totalEmissiveRadiance += pigment * mix(inBody, inFin, vFin) * uLight;
  }
`;function q_(n,t){let{swim:e,head:i}=t,s={uBeat:{value:0},uStroke:{value:.2},uCurl:{value:0},uBreath:{value:0},uTailSpread:{value:1},uFinWave:{value:0},uErect:{value:new ne(1,1,1,1)},uRow:{value:new ne(.3,.3,.3,.3)},uSwim:{value:new b(e.waveNumber,e.tailSwing,e.headShare)},uHead:{value:new bt(i.gillStation,i.mouth[0][1])}},{isSculpted:r}=t,o=new Jn({map:n.map,normalMap:n.normalMap,...VR,side:r?mi:hn});return r&&(o.defines.SCULPTED=""),Fh(Ei(o,{key:r?"fish-sculpted":"fish",uniforms:s,vertexHead:GR,vertexNormal:WR,vertex:XR,keepInsideTank:!0,keepOutOfRock:!0,fragmentHead:"varying float vFin;",albedo:"diffuseColor.a *= smoothstep(0.0, 0.62, diffuseColor.a);",emissive:qR})),{material:o,uniforms:s}}var Y_={sciName:"Amphiprion ocellaris",isSculpted:!0,totalLength:1.25,snout:.05,profile:[[0,.032,-.066,.04],[.025,.066,-.09,.054],[.06,.103,-.112,.069],[.1,.134,-.13,.08],[.15,.171,-.153,.092],[.22,.207,-.18,.102],[.3,.229,-.2,.107],[.4,.237,-.212,.107],[.5,.227,-.211,.099],[.6,.2,-.194,.085],[.7,.163,-.164,.067],[.8,.124,-.13,.049],[.88,.1,-.105,.036],[.94,.092,-.095,.026],[1,.094,-.096,.011]],eye:{station:.131,height:.05,radius:.0402,aside:.0735,iris:9191188,ring:13208133,rim:2756358},head:{mouth:[[0,-.019]],gillStation:.3},swim:{waveNumber:4.8,tailSwing:.15,headShare:.1,restBeat:2.2,beatPerSpeed:1.7,rowRate:2.4,waddle:.09}};var j_={sciName:"Nemateleotris magnifica",totalLength:1.22,snout:.04,profile:[[0,.04,-.045,.036],[.04,.066,-.066,.05],[.09,.084,-.084,.058],[.16,.097,-.098,.062],[.27,.104,-.106,.061],[.42,.105,-.107,.057],[.6,.096,-.098,.049],[.78,.079,-.079,.037],[.91,.061,-.06,.024],[1,.055,-.053,.015]],fins:{dorsalSpiny:{root:"back",rays:6,scallop:1,keys:[[.235,.52,76],[.25,.47,74],[.272,.3,69],[.3,.15,61],[.335,.1,53],[.37,.07,45]]},dorsalSoft:{root:"back",rays:24,scallop:.97,keys:[[.41,.07,63],[.5,.1,56],[.68,.115,50],[.85,.125,42],[.935,.1,25]]},anal:{root:"belly",rays:22,scallop:.97,keys:[[.47,.06,-63],[.56,.095,-56],[.72,.11,-50],[.86,.12,-42],[.935,.095,-25]]},tail:{root:"tail",rays:17,keys:[[1,.2,17],[.5,.232,8],[0,.215,0],[-.5,.232,-8],[-1,.2,-17]]},pelvic:{root:"belly",rays:6,keys:[[.2,.08,-68],[.215,.17,-57],[.235,.15,-47],[.255,.08,-36]]},pectoral:{root:[.215,-.012],rays:15,keys:[[.022,.07,34],[.012,.105,18],[0,.12,2],[-.012,.108,-14],[-.022,.07,-31]]}},eye:{station:.085,height:.03,radius:.035,iris:15327150,ring:3158074,rim:13613146},head:{gillStation:.2,gillCover:[[.165,.07],[.195,.04],[.206,0],[.195,-.045],[.165,-.075]],cheek:null,mouth:[[0,-.01],[.02,-.016],[.034,-.026]],nostril:[.03,.03]},swim:{waveNumber:6.2,tailSwing:.095,headShare:.05,restBeat:2,beatPerSpeed:2,rowRate:2.8,waddle:0}};var Z_={sciName:"Gramma loreto",totalLength:1.26,snout:.05,profile:[[0,.04,-.05,.036],[.05,.072,-.078,.05],[.11,.1,-.106,.062],[.19,.127,-.132,.072],[.3,.147,-.151,.077],[.43,.152,-.156,.076],[.57,.139,-.145,.067],[.71,.114,-.118,.053],[.84,.088,-.09,.037],[.93,.074,-.074,.026],[1,.07,-.07,.017]],fins:{dorsalSpiny:{root:"back",rays:12,scallop:.9,keys:[[.26,.05,80],[.3,.085,74],[.4,.095,67],[.5,.095,61],[.6,.09,56]]},dorsalSoft:{root:"back",rays:11,keys:[[.61,.1,56],[.68,.14,49],[.76,.168,39],[.83,.15,27],[.885,.09,14]]},anal:{root:"belly",rays:12,keys:[[.58,.05,-74],[.63,.11,-61],[.72,.15,-47],[.81,.152,-31],[.885,.09,-14]]},tail:{root:"tail",rays:17,keys:[[1,.27,27],[.6,.235,14],[0,.185,0],[-.6,.235,-14],[-1,.27,-27]]},pelvic:{root:"belly",rays:6,scallop:.9,keys:[[.3,.1,-60],[.31,.29,-31],[.33,.2,-25],[.352,.1,-18]]},pectoral:{root:[.27,-.03],rays:15,keys:[[.026,.09,34],[.014,.14,18],[0,.16,2],[-.014,.145,-14],[-.026,.09,-31]]}},eye:{station:.105,height:.042,radius:.034,iris:14263868,ring:1773348,rim:4856432},head:{gillStation:.235,gillCover:[[.19,.1],[.228,.06],[.243,0],[.228,-.065],[.19,-.105]],cheek:[[.14,.01],[.158,-.04],[.146,-.085]],mouth:[[0,-.014],[.028,-.02],[.048,-.03]],nostril:[.04,.04]},swim:{waveNumber:5.6,tailSwing:.11,headShare:.06,restBeat:1.8,beatPerSpeed:1.9,rowRate:2,waddle:0}};var $_=Object.freeze({clown:Y_,gramma:Z_,firefish:j_}),J_=new Map;function Q_(n){for(let[t,e]of Object.entries(n))J_.set(t,{...e})}function YR(n){let t=J_.get(n);return t.geometry??=X_($_[n]),t}var K_=new b(0,1,0),jR=new b,ZR=new b(0,0,1),Xi={matrix:new Ut,target:new Jt,twist:new Jt},KR=n=>Math.atan2(Math.sin(n),Math.cos(n));function tx(n,{length:t,isMirrored:e=!1}){let i=e?-1:1,s=$_[n],{swim:r}=s,{geometry:o,skin:a}=YR(n),{material:c,uniforms:l}=q_(a,s),h=V_(s),f=new te(o,c);f.castShadow=!0,f.frustumCulled=!1;let u=new Ce;u.add(f,...h.meshes),u.scale.setScalar(t/s.totalLength),u.scale.x*=i;let d={beat:Math.random()*Ht,row:Math.random()*Ht,breath:Math.random()*Ht,finWave:Math.random()*Ht,stroke:.2,turn:0,heading:null,speed:0,braking:0,inverted:0,glanceTimer:0,glance:new bt,glanceTarget:new bt,placed:!1};function g(_,m){let p=_.velocity.length()/t,x=1-pt(.25,1.1,p),T=Math.max(_.effort,_.alarm,_.display*.8),M=Math.atan2(_.forward.x,_.forward.z),E=d.heading===null||m<=0?0:KR(M-d.heading)/m;d.heading=M,d.turn+=(Tt(E,-4,4)-d.turn)*jt(6,m);let S=Math.min(Math.abs(d.turn)/2,1),R=m>0?Tt((d.speed-p)/m/3,0,1):0;d.braking+=(R-d.braking)*jt(R>d.braking?12:3,m),d.speed=p;let y=.1+.9*T;d.stroke+=(y-d.stroke)*jt(y>d.stroke?14:3.5,m);let A=r.restBeat+r.beatPerSpeed*Math.min(p,3)+_.display*5;d.beat+=Ht*A*m,l.uBeat.value=d.beat,l.uStroke.value=d.stroke;let C=d.turn*i;l.uCurl.value=Tt(C*.4,-1,1),l.uTailSpread.value=.72+.36*d.stroke,d.row+=Ht*r.rowRate*(.6+.8*x)*m;let P=.1+.32*x+.5*d.braking,N=.16+.44*x,B=P+N*(.5+.5*Math.sin(d.row))+Math.max(0,-C)*.15,L=P+N*(.5+.5*Math.sin(d.row+Math.PI*.9))+Math.max(0,C)*.15,F=l.uRow.value,Z=jt(9,m);F.z+=(F.x-F.z)*Z,F.w+=(F.y-F.w)*Z,F.x=B,F.y=L;let V=Math.max(x*.8,S,_.alarm,_.display,d.braking),K=l.uErect.value,H=jt(5,m),$=.4+.6*V;if(n==="firefish"){let it=Math.sin(d.finWave*.42)>.1?1:.15,ot=Math.max(0,Math.sin(d.finWave*1.15))*it;$=_.alarm>.3?.1:.5+.5*(_.display>0?ot:.3)}K.x+=($-K.x)*jt(n==="firefish"?16:5,m),K.y+=(.7+.3*V-K.y)*H,K.z+=(.65+.35*V-K.z)*H,K.w+=(.3+.7*Math.max(d.braking,x*.7,_.alarm)-K.w)*H,d.finWave+=(3+4*x)*m,l.uFinWave.value=d.finWave,d.breath+=Ht*(1.4+1.3*T+(_.posing?.6:0))*m,l.uBreath.value=d.breath,d.glanceTimer-=m,d.glanceTimer<=0&&(d.glanceTimer=.5+Math.random()*1.6,d.glanceTarget.set(Math.random()*1.4-.4,Math.random()*1.2-.6)),d.glance.lerp(d.glanceTarget,jt(18,m)),h.glance(Tt(d.glance.x+S*.5,-1,1),d.glance.y),Xi.matrix.lookAt(_.forward,jR,K_),Xi.target.setFromRotationMatrix(Xi.matrix);let G=Tt(-d.turn*.12,-.4,.4);if(n==="gramma"){let{x:it,y:ot,z:Nt}=_.position,nt=oe(it,ot+.4,Nt)<.1&&p<.9;d.inverted+=((nt?1:0)-d.inverted)*jt(1.6,m),G+=d.inverted*2.7}if(Xi.target.multiply(Xi.twist.setFromAxisAngle(ZR,G)),r.waddle){let it=Math.sin(d.beat)*i*r.waddle*(.4+.6*d.stroke);Xi.target.multiply(Xi.twist.setFromAxisAngle(K_,it))}d.placed?u.quaternion.slerp(Xi.target,jt(14,m)):u.quaternion.copy(Xi.target),d.placed=!0,u.position.copy(_.position)}return{object:u,update:g,sciName:s.sciName}}var ix=Object.freeze({clown:"Amphiprion ocellaris",gramma:"Gramma loreto",firefish:"Nemateleotris magnifica",shrimp:"Lysmata amboinensis",hermit:"Clibanarius tricolor"}),ex=.26,nx=1.3,up=(n,t,e=new en)=>e.setFromCenterAndSize(n,new b().setScalar(t*2));function $R(n){let t={length:n.length};return n.species==="shrimp"?F_(t):n.species==="hermit"?T_(t):tx(n.species,{...t,isMirrored:n.id==="clown-male"})}function sx(n){let t=new Map,e=[];function i(s){s.forEach((r,o)=>{let a=e[o];if(a?.shell===r.shell)return;a&&n.remove(a.object);let c=y_(r.shell,{length:ex});c.userData.box=up(r.position,ex),c.name=`shell-${o}`,c.position.copy(r.position),c.rotation.y=o*2.1,n.add(c),e[o]={shell:r.shell,object:c}})}return{add(s){let r=$R(s);t.set(s.id,r),r.object.name=s.id,r.object.userData.box=up(s.view.position,s.length*nx),n.add(r.object),r.update(s.view,0)},syncSpareShells:i,update(s,r){for(let o of s.animals){let a=t.get(o.id);a.update(o.view,r),up(o.view.position,o.length*nx,a.object.userData.box)}i(s.spareShells)}}}var rx=`
  const mat3 TO_WIDE = mat3(
    0.6274, 0.0691, 0.0164,
    0.3293, 0.9195, 0.0880,
    0.0433, 0.0113, 0.8956);
  const mat3 FROM_WIDE = mat3(
    1.6605, -0.1246, -0.0182,
    -0.5876, 1.1329, -0.1006,
    -0.0728, -0.0083, 1.1187);
  const mat3 FILM_IN = mat3(
    0.856627153, 0.137318973, 0.111898213,
    0.095121241, 0.761241991, 0.076799419,
    0.048251606, 0.101439036, 0.811302368);
  const mat3 FILM_OUT = mat3(
    1.127100582, -0.141329763, -0.141329763,
    -0.110606643, 1.157823702, -0.110606643,
    -0.016493939, -0.016493939, 1.251936407);
  const vec3 FILM_LUMA = vec3(0.2126, 0.7152, 0.0722);
  const float FILM_SPAN = 16.499999; // the film tells so many doublings of light apart
  const float FILM_CONTRAST = 1.5057;

  vec3 filmCurve(vec3 x) {
    return max((((((15.5 * x - 40.14) * x + 31.96) * x - 6.868) * x + 0.4298) * x + 0.1191) * x - 0.00232, 0.0);
  }

  // From how much of the film's span is used to a colour, still to be encoded for the screen.
  vec3 filmPrint(vec3 used) {
    vec3 color = pow(filmCurve(clamp(used, 0.0, 1.0)), vec3(0.5718));
    color = mix(vec3(dot(color, FILM_LUMA)), color, 1.0415);
    color = pow(max(FILM_OUT * color, 0.0), vec3(2.2));
    return clamp(FROM_WIDE * color, 0.0, 1.0);
  }

  vec3 filmed(vec3 light) {
    vec3 used = FILM_IN * (TO_WIDE * light * 0.4822);
    used = clamp((log2(max(used, 1e-10)) + 12.47393) / FILM_SPAN, 0.0, 1.0);
    return filmPrint((used - 0.6502) * FILM_CONTRAST + 0.6502);
  }
`;var JR="vec3 CustomToneMapping( vec3 color ) { return color; }";Wt.tonemapping_pars_fragment=Wt.tonemapping_pars_fragment.replace(JR,`${rx}
vec3 CustomToneMapping(vec3 color) { return filmed(color * toneMappingExposure); }`);function ox(n){n.toneMapping=Fa}var QR=new b(0,1.8,0),t2=9,e2=3.5,n2=1.4;function ax(n,t){let e=1-pt(e2,t2,t.distanceTo(QR));n.toneMappingExposure=1+(n2-1)*e}var cx=2e4,i2=4096;function s2(n){let[t,e]=new Uint32Array(n,0,2),i=8,s=(l,h)=>{let f=new l(n,i,h);return i+=f.byteLength,f},r=(l,h)=>Float32Array.from(l,f=>f/h),o=(l,h,f)=>new ve(l,h,f),a=new le,c=r(s(Int16Array,t*3),cx);return a.setAttribute("position",o(c,3)),a.setAttribute("aBase",o(r(s(Int16Array,t*3),cx),3)),a.setAttribute("aFin",o(r(s(Int16Array,t*4),i2),4)),a.setAttribute("uv",o(s(Uint16Array,t*2),2,!0)),a.setAttribute("normal",o(s(Int8Array,t*4),4,!0)),a.setIndex(o(s(Uint16Array,e),1)),a}async function lx(n,t){let e=new Image;e.src=n,await e.decode();let i=new Xe(e);return i.colorSpace=t,i.anisotropy=8,i.needsUpdate=!0,i}async function r2(n,t){let[e,i]=await Promise.all([lx(n(`${t}-color.webp`),We),lx(n(`${t}-normal.webp`),Pn)]);return{map:e,normalMap:i}}async function o2(n,t){let e=await fetch(n(`${t}.bin`));if(!e.ok)throw new Error(`reef-tank: no ${t} (${e.status})`);return s2(await e.arrayBuffer())}async function hx(n){let[t,e,i,s]=await Promise.all([o2(n,"clown"),...["clown","gramma","firefish"].map(r=>r2(n,r))]);return{clown:{geometry:t,skin:e},gramma:{skin:i},firefish:{skin:s}}}var ux=80,nu=[13124908,14259514,7313978,10115628,14725722].map(n=>new ut(n)),a2=9,c2=new Jt().setFromEuler(new qe(-Math.PI/2,0,0)),fx=new Ut,dx=new qe,px=new Jt,ac=new b,mx=new b;function gx({tank:n,room:t}){let e=new Ys(.03,6),i=e.attributes.position;for(let a=1;a<i.count;a++)i.setZ(a,(a%2?1:-1)*.006);e.computeVertexNormals();function s(a,c){c.side=hn;let l=new va(e,c,ux);return l.frustumCulled=!1,l.count=0,l.setColorAt(0,nu[0]),a.add(l),l}let r=s(n,Ei(new gs,{key:"flake"})),o=s(t,ei({roughness:.8}));return{update(a,c){r.count=0,o.count=0;for(let l of a.slice(0,ux)){if(l.delay>Ja)continue;if(ac.copy(l.position),l.delay>0){let u=Ve(l.delay/Ja),d=c(l);ac.set(l.position.x,Mt.waterLevel,l.position.z).lerp(d,u),ac.y+=Math.sin(u*Math.PI)*.12}let h=l.tumble-l.delay*a2;dx.set(h,h*.7,Math.sin(h*.6)),px.setFromEuler(dx).slerp(c2,l.lying),mx.setScalar(.75+.5*(l.look*7.3%1)),fx.compose(ac,px,mx);let f=ac.y>Mt.waterLevel?o:r;f.setMatrixAt(f.count,fx),f.setColorAt(f.count,nu[Math.floor(l.look*nu.length)%nu.length]),f.count++}for(let l of[r,o])l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0}}}var cc=Object.freeze([.15,7.03,-.15]);function _x(n,t){let e=new Ia(new ut(.8,.92,1),3.4);Object.assign(e,{angle:.99,decay:0,distance:0,castShadow:!0}),e.position.set(...cc),e.target.position.set(cc[0],0,cc[2]),e.shadow.mapSize.set(1024,1024),e.shadow.bias=-6e-4,e.shadow.normalBias=.015,Object.assign(e.shadow.camera,{near:1.4,far:9});let i=new Aa(new ut(.62,.82,1.25),new ut(.95,.98,.98),1);n.add(e,e.target,i);let s=new io(new ut(1,.72,.48),1.5);s.position.set(-8,6,5);let r=new io(new ut(.8,.92,1),2.2);r.position.set(-1.9,6,-1.2),t.add(s,r)}var l2="Acropora tortuosa",h2="Acropora yongei",u2="Euphyllia glabrescens",f2="Montipora capricornis",d2="Platygyra daedalea",p2="Sarcophyton glaucum",lc="Zoanthus sp.",m2="Entacmaea quadricolor",hc="Caulerpa prolifera",g2="Chlorodesmis fastigiata",fp="Gracilaria hayi",_2=[[l2,-1.54,3.15,-.53,.4],[h2,.02,1.3,-1.17,.34],[u2,-1.72,.95,.76,.48],[f2,1.85,.5,.32,.4],[d2,1.32,.36,1.5,.36],[p2,-.2,2.75,-.38,.42],[m2,1.17,1.95,-.1,.85],[lc,-1.05,.8,.36,.3],[lc,.62,.96,.5,.3],[lc,1.35,.91,.55,.3],[lc,-.5,.48,.98,.3],[lc,-1.62,1.3,.1,.36],[hc,2.26,.75,-.91,.4],[hc,2.13,.6,-.22,.28],[hc,-.86,.72,-1.51,.34],[hc,.5,.8,-1.61,.46],[hc,-.69,.47,1.21,.17],[g2,-.24,.6,.91,.22],[fp,-2.06,.48,1.07,.2],[fp,.57,1.09,-.54,.2],[fp,1.88,.87,-.12,.3]],xx=Object.freeze(_2.map(([n,t,e,i,s])=>Object.freeze({sciName:n,position:new b(t,e,i),radius:s})));var{halfWidth:mr,halfDepth:fc,waterLevel:dc,glassThickness:iu}=Mt,uc=.08,x2=`
  varying vec3 vPlace;
  void main() {
    bool isRim = abs(vPlace.x) > ${(mr-.15).toFixed(2)} && vPlace.y < 4.5 || vPlace.y < 0.15;
    gl_FragColor = vec4(isRim ? vec3(0.014, 0.022, 0.021) : vec3(0.017, 0.062, 0.166), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function y2(n,t){let e=2*(mr+iu),i=2*(fc+iu),s=dc+uc,r=c=>new Tn(c,s).translate(0,dc-s/2,0),o={front:()=>r(e),left:()=>r(i).rotateY(-Math.PI/2),right:()=>r(i).rotateY(Math.PI/2),top:()=>new Tn(2*mr,2*fc).rotateX(-Math.PI/2)},a=new te(o[n.name]().translate(...n.normal.map(c=>c*n.at)),new we({vertexShader:`
        varying vec3 vPlace;
        void main() {
          vPlace = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:x2,colorWrite:n.name==="front"||n.name==="top",depthWrite:!1,stencilWrite:!0,stencilRef:t,stencilFunc:ho,stencilZPass:hd}));return a.renderOrder=10,a.matrixAutoUpdate=!1,a}function v2(){let n=new te(new Tn(2,2),new we({colorWrite:!1,depthFunc:Xr,stencilWrite:!0,stencilWriteMask:0,stencilRef:0,stencilFunc:ud,vertexShader:"void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:"void main() { gl_FragColor = vec4(1.0); }"}));return n.frustumCulled=!1,n.renderOrder=11,n}function M2(){let n=r=>new Tn(iu,dc+uc).translate(r*(mr+iu/2),(dc-uc)/2,fc),t=new Tn(2*mr,uc).translate(0,-uc/2,fc),e=Oh([n(-1),n(1),t]),i=new we({side:hn,uniforms:ii,vertexShader:`
      uniform float uTime, uLevel;
      ${vo}
      void main() {
        gl_Position = projectionMatrix * viewMatrix * vec4(seenInTank(position).xyz, 1.0);
      }
    `,fragmentShader:`
      void main() {
        gl_FragColor = vec4(0.014, 0.022, 0.021, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),s=new te(e,Mo(i));return s.frustumCulled=!1,Object.assign(s.userData,{box:new en,isFine:!0}),s}function S2(n){let t=n.frontFace.bind(n),e=!1,i=n.CCW,s=()=>t(i===n.CCW!==e?n.CCW:n.CW);return n.frontFace=r=>{i=r,s()},r=>{r!==e&&(e=r,s())}}var yx={scale:[1,1,1],shift:[0,0,0]},dp=({normal:n},[t,e,i])=>n[0]*t+n[1]*e+n[2]*i,b2={front:2*fc,left:2*mr,right:2*mr,top:dc};function E2(n,t,e){let i=n.at-dp(n,e),s=dp(t,e)-t.at,r=i/Math.hypot(i,s)/Ln;return b2[t.name]*r/Math.sqrt(1-r*r)+.15}function vx(n,{room:t,tank:e,glass:i}){let s=S2(n.getContext()),{uFace:r,uMirrorScale:o,uMirrorShift:a}=ii;n.autoClear=!1,xo.forEach((f,u)=>t.add(y2(f,u+1))),t.add(v2()),e.add(M2());function c(f){e.traverse(u=>{u.userData.box&&(u.visible=f(u.userData))})}function l(f,{scale:u,shift:d}=yx){o.value.fromArray(u),a.value.fromArray(d),s(u!==yx.scale),n.render(e,f),s(!1)}function h(f,u,d){for(let g of u.mirrors){let _=xo.find(M=>M.name===g);if(dp(_,d)>=_.at)continue;let m=_.at-E2(_,u,d),p=_.normal.findIndex(Boolean),[x,T]=_.normal[p]>0?["max",1]:["min",-1];c(({box:M,isFine:E})=>M[x].getComponent(p)*T>m&&!E),l(f,Cg(_))}c(()=>!0)}return{draw(f){n.clear(),n.render(t,f);let u=f.position.toArray(),d=Nh(u);d.length===0&&(qd(0),r.value.set(0,0,0,0),l(f));for(let g of d)qd(xo.indexOf(g)+1),r.value.set(...g.normal,g.at),l(f),h(f,g,u);n.render(i,f)}}}var w2=9,T2=500,A2=350,R2=24,C2={shrimp:.12,hermit:.12},pp=new La,Mx=new bt,qi=new b,I2=new b,mp=new Kn,gp=new b;function Sx({canvas:n,camera:t,getLife:e,bottleTarget:i,scenery:s,on:r}){let o=(g,_)=>_.fromArray(Dh(g.toArray(),t.position.toArray()));function a(g){let _=Pg(t.position.toArray(),g.toArray());return _?(mp.origin.fromArray(_.from),mp.direction.fromArray(_.towards),mp):null}function c({x:g,y:_,z:m}){let p=I2.set(g,_,m),x=a(o(p,qi).sub(t.position).normalize());if(!x)return!0;let T=x.origin.distanceTo(p)-.14;for(let M=0;M<T;M+=.12)if(x.at(M,qi),oe(qi.x,qi.y,qi.z)<0)return!0;return!1}function l(g,_,m,p){let x=null,T=R2,M=p/2/Math.tan(t.fov*Math.PI/360);for(let E of e().animals){let{position:S,up:R}=E.view;if(gp.copy(S).addScaledVector(R,C2[E.species]??0),o(gp,qi).project(t),qi.z>1)continue;let y=(qi.x*.5+.5)*m-g,A=(.5-qi.y*.5)*p-_,C=E.length*.4/t.position.distanceTo(S)*M,P=Math.hypot(y,A)-C;P<T&&!c(gp)&&(T=P,x=E)}return x&&{animal:x,miss:T}}function h(){let g=a(pp.ray.direction);if(!g)return null;let _=g.clone(),m=null,p=1/0;for(let x of s){let T=_.distanceSqToPoint(x.position);if(T>x.radius*x.radius)continue;let M=_.origin.distanceTo(x.position)-Math.sqrt(x.radius*x.radius-T);M<p&&!c(_.at(M,new b))&&(p=M,m=x)}return m}let f=-1/0;function u(g,_,m,p){Mx.set(g/m*2-1,1-_/p*2),pp.setFromCamera(Mx,t);let x=pp.intersectObject(i)[0],T=l(g,_,m,p),M=T&&x&&t.position.distanceTo(T.animal.view.position)<x.distance;if(x&&!M){r.bottle();return}let E=h();if(T&&!(E&&T.miss>7)){let{animal:R}=T;r.name({sciName:ix[R.species],anchor:y=>y.copy(R.view.position).setY(R.view.position.y+R.length*.4+.1)});return}if(E){r.name({sciName:E.sciName,anchor:R=>R.copy(E.position).setY(E.position.y+E.radius*.75)});return}r.nothing();let S=performance.now();S-f<A2&&r.home(),f=S}let d=null;return n.addEventListener("pointerdown",g=>{d=g.isPrimary?{x:g.clientX,y:g.clientY,at:performance.now()}:null}),n.addEventListener("pointerup",g=>{if(!d)return;let _=Math.hypot(g.clientX-d.x,g.clientY-d.y),m=performance.now()-d.at;if(d=null,_>w2||m>T2)return;let p=n.getBoundingClientRect();u(g.clientX-p.left,g.clientY-p.top,p.width,p.height)}),{tap:u}}var bx={i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,u32:Uint32Array};function P2(n,{type:t,size:e,count:i,differences:s}){let r=bx[t],o=new r(e*i),a=r.BYTES_PER_ELEMENT,{length:c}=o;for(let l=0;l<c;l++){let h=0;for(let f=0;f<a;f++)h|=n[f*c+l]<<8*f;o[l]=s&&l>=e?h+o[l-e]:h}return o}async function su(n){if(!n.ok)throw new Error(`reef-tank: ${n.url}: ${n.status}`);let t=n.body.pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer()),i=e.indexOf(10),s=JSON.parse(new TextDecoder().decode(e.subarray(0,i))),r=i+1,o={};for(let[a,c]of Object.entries(s.arrays)){let l=c.size*c.count*bx[c.type].BYTES_PER_ELEMENT;o[a]=P2(e.subarray(r,r+l),c),r+=l}return{...s,arrays:o}}async function Po(n){let t=await new Pa().setOptions({imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"}).loadAsync(n),e=new Xe(t);return e.flipY=!1,e.minFilter=_i,e.anisotropy=4,e.needsUpdate=!0,e}var L2=`
  #include <common>
  #include <shadowmap_pars_vertex>
  ${rr}
  ${vo}

  uniform float uScale;
  uniform vec4 uAnemone;  // where its mouth is, and how wide open it stands
  uniform vec4 uGuestA;   // a clownfish: position and the radius it clears
  uniform vec4 uGuestB;
  attribute vec4 underKey;  // in w: how far a point gives way to the water, in half units
  attribute vec4 underRest; // in w: its own rhythm; from 0.5 on it belongs to the anemone
  attribute vec4 facing;    // the normal, and how fleshy the point is

  varying vec3 vWorld, vNormalInTank, vKey, vRest;
  varying vec2 vUv;
  varying float vPath, vFlesh, vSoft;

  vec3 pushedAside(vec3 point, vec4 guest) {
    vec3 away = point - guest.xyz;
    float distance = length(away);
    return away / max(distance, 0.05) * smoothstep(guest.w, 0.0, distance) * guest.w * 0.8;
  }

  void main() {
    vUv = uv;
    vKey = underKey.rgb;
    vRest = underRest.rgb;
    vNormalInTank = facing.xyz;
    vFlesh = max(facing.w, 0.0);
    vSoft = underKey.w * underKey.w * 0.5;

    vec3 place = position * uScale;
    if (underRest.w >= 0.5) {
      place = uAnemone.xyz + (place - uAnemone.xyz) * uAnemone.w;
      place += (pushedAside(place, uGuestA) + pushedAside(place, uGuestB)) * smoothstep(0.0, 0.16, vSoft);
    }
    if (vSoft > 0.0) {
      float rhythm = underRest.w * 60.0;
      vec3 lean = current(place, uTime);
      lean += vec3(sin(uTime * 0.9 + rhythm), 0.0, cos(uTime * 0.7 + rhythm * 1.7)) * 0.075;
      place = clamp(place + lean * vSoft, uTankMin + 0.03, uTankMax - 0.03);
    }

    vWorld = place;
    vec4 seen = seenInTank(place);
    vPath = seen.w;
    gl_Position = projectionMatrix * viewMatrix * vec4(seen.xyz, 1.0);

    vec4 worldPosition = vec4(place, 1.0);
    vec3 transformedNormal = (viewMatrix * vec4(facing.xyz, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,N2=`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
  ${rr}

  uniform sampler2D uUnderKey, uUnderRest;
  uniform float uBrightest;
  varying vec3 vWorld, vNormalInTank, vKey, vRest;
  varying vec2 vUv;
  varying float vPath, vFlesh, vSoft;

  void main() {
    // Amounts of light are kept as their square roots.
    vec3 key = vKey * texture2D(uUnderKey, vUv).rgb;
    vec3 rest = vRest * texture2D(uUnderRest, vUv).rgb;
    key *= key * uBrightest;
    rest *= rest * uBrightest;

    // Nearer than the pictures are sharp, grain takes over.
    float pixel = length(fwidth(vWorld));
    float near = smoothstep(0.0045, 0.0015, pixel);
    if (near > 0.0) {
      float grain = valueNoise(vWorld * 95.0) * 0.6 + valueNoise(vWorld * 230.0) * 0.4;
      float amount = mix(1.0, 0.45 + 1.1 * grain, near * (1.0 - vFlesh) * 0.75);
      key *= amount;
      rest *= amount;
    }

    // Flesh is glassy: at its outline one looks through less of it, and light wells up there.
    float edge = pow(1.0 - abs(dot(normalize(vNormalInTank), normalize(cameraPosition - vWorld))), 2.0);
    rest += (key * 0.5 + rest) * vec3(1.0, 0.78, 0.74) * edge * vFlesh * 0.5;

    vec3 light = key * rippledLight(vWorld) * getShadowMask() + rest;
    gl_FragColor = vec4(seenThroughWater(light, vPath + uLevel - vWorld.y), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;async function Ex(n){let[t,e,i]=await Promise.all([fetch(n("reef.bin")).then(su),Po(n("reef-key.webp")),Po(n("reef-rest.webp"))]);return{file:t,underKey:e,underRest:i}}function D2({arrays:n,shade:[t,e,i]}){let s=new pi(n.shade,t,e,i);return s.format=xi,s.minFilter=s.magFilter=Ue,s.unpackAlignment=1,s.needsUpdate=!0,s}function wx(n,{file:t,underKey:e,underRest:i}){let{arrays:s,scale:r,brightest:o,parts:a}=t;ii.uShade.value=D2(t);let c=new b(bi.x,bi.y+.1,bi.z),l={...Eh.clone(yt.lights),...ii,uScale:{value:r},uBrightest:{value:o},uUnderKey:{value:e},uUnderRest:{value:i},uAnemone:{value:new ne(...c,1)},uGuestA:{value:new ne(0,-9,0,.01)},uGuestB:{value:new ne(0,-9,0,.01)}},h=Mo(new we({...Gi,lights:!0,uniforms:l,vertexShader:L2,fragmentShader:N2})),f=(x,T)=>new ve(s[x],T,!0),u={position:f("position",3),facing:f("facing",4),underKey:f("underKey",4),underRest:f("underRest",4),uv:f("uv",2)},d=new ve(s.index,1),g=a.map(({start:x,count:T,min:M,max:E,isFine:S})=>{let R=new le;for(let[A,C]of Object.entries(u))R.setAttribute(A,C);R.setIndex(d),R.setDrawRange(x,T);let y=new te(R,h);return y.frustumCulled=!1,y.receiveShadow=!0,Object.assign(y.userData,{box:new en(new b(...M),new b(...E)),isFine:S}),y}),_=new Ce;_.add(...g),n.add(_);let m=[l.uGuestA.value,l.uGuestB.value],p=1;return{update(x,T){p+=(T.anemone.openness-p)*jt(.6,x),l.uAnemone.value.w=.9+.1*p;let M=0;for(let E of T.animals){if(E.species!=="clown"||M>=m.length)continue;let{x:S,y:R,z:y}=E.view.position;m[M++].set(S,R,y,.12+E.length*.28)}}}}var{halfWidth:No,halfDepth:Lo,height:gr,waterLevel:_p,glassThickness:Yi}=Mt,xp=-.1,O2=1.35;function ru(n,t,e,i){return new te(new $n(n,t,e),i)}async function Tx(n){let[t,e,i]=await Promise.all([fetch(n("room.bin")).then(su),Po(n("room.webp")),Po(n("around.webp"))]);return i.wrapS=fs,$a.value=i,{file:t,picture:e}}function U2({file:{arrays:n,scale:t,brightest:e},picture:i},s){let r=new le;r.setAttribute("position",new ve(n.position,3,!0)),r.setAttribute("color",new ve(n.color,3,!0)),r.setAttribute("uv",new ve(n.uv,2,!0)),r.setIndex(new ve(n.index,1));let o=new we({...Gi,uniforms:{uScale:{value:t},uBrightest:{value:e},uPicture:{value:i},uJar:s},vertexShader:`
      uniform float uScale;
      attribute vec3 color;
      varying vec3 vLight, vWorld;
      varying vec2 vUv;
      void main() {
        vLight = color;
        vUv = uv;
        vWorld = position * uScale;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uPicture;
      uniform float uBrightest;
      uniform vec4 uJar; // where the food jar is, and how wide
      const float TABLE = ${xp.toFixed(2)};
      varying vec3 vLight, vWorld;
      varying vec2 vUv;

      // The jar keeps the lamp's light from the table: its shadow lies between those of its foot and of its lid.
      vec3 besideJar(vec2 at) {
        const vec3 LAMP = vec3(${cc.map(c=>c.toFixed(2)).join(", ")});
        float lifted = max(uJar.y - TABLE, 0.0);
        vec2 heights = min(lifted + vec2(0.0, ${O2.toFixed(2)}), 6.0);
        vec2 wider = (LAMP.y - TABLE) / (LAMP.y - TABLE - heights);
        vec2 foot = LAMP.xz + (uJar.xz - LAMP.xz) * wider.x;
        vec2 lid = LAMP.xz + (uJar.xz - LAMP.xz) * wider.y;
        vec2 along = lid - foot;
        float share = clamp(dot(at - foot, along) / dot(along, along), 0.0, 1.0);
        float radius = uJar.w * mix(wider.x, wider.y, share);
        float soft = 0.012 + 0.035 * share + 0.1 * lifted;
        float open = smoothstep(-soft, soft, distance(at, foot + along * share) - radius);
        float touch = exp(-max(distance(at, uJar.xz) - uJar.w, 0.0) * 12.0 - lifted * 6.0);
        // The floor lamp still reaches it: what is left is warm.
        vec3 shaded = mix(vec3(0.24, 0.185, 0.15), vec3(1.0), 0.6 * smoothstep(0.0, 4.0, lifted));
        return mix(shaded, vec3(1.0), open) * (1.0 - 0.5 * touch);
      }

      void main() {
        vec3 light = vLight * texture2D(uPicture, vUv).rgb;
        light *= light * uBrightest;
        if (abs(vWorld.y - TABLE) < 0.004) light *= besideJar(vWorld.xz);
        gl_FragColor = vec4(light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),a=new te(r,o);return a.frustumCulled=!1,a}function F2(){let n=new we({side:nn,depthWrite:!1,uniforms:{uAround:$a},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDirection;
      ${Bh}
      void main() {
        gl_FragColor = vec4(roomLight(vDirection, 0.4), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),t=new te(new js(60,32,16),n);return t.renderOrder=-1,t}function B2(){let n=gr-xp-.02,t=new $n((No+Yi)*2,n,(Lo+Yi)*2);t.setIndex([0,1,4].flatMap(i=>[0,2,1,2,3,1].map(s=>i*4+s)));let e=new te(t,new we({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,...Uh,uniforms:{uAround:$a},vertexShader:`
        varying vec3 vNormalInRoom, vToEye;
        void main() {
          vec4 world = modelMatrix * vec4(position, 1.0);
          vNormalInRoom = normal; // the panes stand square to the room
          vToEye = cameraPosition - world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,fragmentShader:`
        varying vec3 vNormalInRoom, vToEye;
        ${Bh}
        void main() {
          vec3 toEye = normalize(vToEye);
          float facing = clamp(dot(vNormalInRoom, toEye), 0.0, 1.0);
          float mirrors = 0.045 + 0.955 * pow(1.0 - facing, 5.0);
          gl_FragColor = vec4(roomLight(reflect(-toEye, vNormalInRoom), 0.1), 1.0);
          #include <tonemapping_fragment>
          // On the screen, light that is added to light counts for less than it does in the room.
          gl_FragColor *= mirrors;
          #include <colorspace_fragment>
          gl_FragColor.a = mirrors;
        }
      `}));return e.position.y=gr-n/2,e.renderOrder=6,e}function z2(){let n=new Ce,t=(h,f,u,d=1)=>new Vi({color:new ut(h,f,u),...d<1?{opacity:d,transparent:!0,depthWrite:!1}:Gi}),e=t(.1,.17,.155),i=t(.008,.011,.011),s=t(.2,.3,.36,.45),r=(h,f,u,d,g,_,m)=>{let p=ru(h,f,u,m);p.position.set(d,g,_),p.renderOrder=m.transparent?7:0,n.add(p)},o=(No+Yi)*2,a=No+Yi/2,c=Lo+Yi/2,l=gr-_p;for(let h of[1,-1]){r(o,.012,Yi,0,gr,h*c,e),r(Yi,.012,Lo*2,h*a,gr,0,e),r(No*2,.02,.01,0,_p+.008,h*(Lo-.005),s),r(.01,.02,Lo*2,h*(No-.005),_p+.008,0,s);for(let f of[1,-1])r(Yi,l,.004,h*a,gr-l/2,f*Lo,i)}return n}function k2(){let n=new Ce;n.name="feeder";let t=ei({color:15328991,roughness:.4,reflection:.5}),e=ei({color:2369578,roughness:.5}),i=ei({color:13208122,roughness:.2,reflection:1,opacity:.88}),s=ru(.3,.4,.6,t);s.position.set(-.06,.25,0);let r=ru(.16,.3,.4,e);r.position.set(-.02,-.08,0);let o=new te(new ms(.19,.19,.34,28),i);o.rotation.z=Math.PI/2,o.position.set(.26,.25,0);let a=ru(.3,.05,.1,e);a.position.set(0,-.19,0),o.add(a),n.add(s,r,o),n.position.set(-(No+Yi/2),gr,sn.feeder.z);let c=-1;return{object:n,turn(){c=0},update(l){c<0||(c+=l/2.2,o.rotation.x=ir(Math.min(c,1))*Ht,c>=1&&(c=-1))}}}function Ax(n,t,e){let i={value:new ne(0,99,0,.44)},s=k2();return n.add(F2(),U2(e,i),z2(),s.object),t.add(B2()),{tableTop:xp,feeder:s,update(r,o){s.update(r),i.value.set(o.x,o.y,o.z,i.value.w)}}}var Lx=new MessageChannel,Nx=[];Lx.port1.onmessage=()=>Nx.shift()();var Dx=()=>new Promise(n=>{Nx.push(n),Lx.port2.postMessage(null)}),Rx=()=>new Promise(n=>{requestAnimationFrame(n),setTimeout(n,100)}),H2=n=>new Promise(t=>setTimeout(t,n));async function Cx(n){let t=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);n.flush();let e=performance.now();do await H2(1);while(n.getSyncParameter(t,n.SYNC_STATUS)!==n.SIGNALED&&performance.now()-e<1500);n.deleteSync(t)}function V2(n){let t=[],e=0,i=()=>{for(;e<n&&t.length>0;){e++;let{job:s,resolve:r}=t.shift();s().then(()=>{e--,r(),i()})}};return s=>new Promise(r=>{t.push({job:s,resolve:r}),i()})}var Ix=0,Px=1,G2=n=>n.isMesh||n.isPoints,W2=n=>[...Object.values(n),...Object.values(n.uniforms??{}).map(t=>t.value)].filter(t=>t?.isTexture);function Ox(n,t,e){let i=n.getContext(),s=V2(3),r=[],o=new Set,a=new Set,c=Promise.resolve();function l({material:g}){let _=a.size;for(let m of[g].flat())a.add(n.properties.get(m).currentProgram);return a.size>_}async function h(g){let _=performance.now();if(g(),await Cx(i),!(performance.now()-_<12))for(let m=0;m<2;m++)await Rx()}async function f({material:g}){for(let _ of[g].flat())for(let m of W2(_))o.has(m)||(o.add(m),await h(()=>n.initTexture(m)))}async function u(g,_){await f(g);let m=()=>{g.layers.set(Ix),n.setViewport(0,0,4,4),n.shadowMap.needsUpdate=!0,n.render(_,t.camera),g.layers.set(Px)};l(g)?await h(m):m()}async function d(){let g=new Uint8Array(4),_=()=>i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,g),m=1/0;for(let p=0;p<3;p++){await Rx(),_();let x=performance.now();e(),_(),p>0&&(m=Math.min(m,performance.now()-x))}return m}return t.camera.updateMatrixWorld(),{add(g,_){let m=s(()=>n.compileAsync(g,t.camera,_));g.traverse(p=>{G2(p)&&(p.layers.set(Px),r.push(p),c=c.then(()=>m).then(()=>u(p,_)))})},async finish(){await c;for(let g of r)g.layers.set(Ix);await Cx(i),t.fillCanvas(),t.fitTo(await d())}}}var Ux=[3.02,1.85];async function Fx(n,t,e,i){let s=Ex(i),r=Tx(i),o=hx(i),a=new Ch({canvas:n,antialias:!0,stencil:!0,powerPreference:"high-performance"});ox(a),a.shadowMap.enabled=!0,a.shadowMap.type=Zs,a.shadowMap.autoUpdate=!1;let c={tank:new Ws,room:new Ws,glass:new Ws},{tank:l,room:h,glass:f}=c,u=Gg(n,a);_x(l,h);function d(){a.shadowMap.needsUpdate=!0,m.draw(u.camera)}let g=Ox(a,u,d);async function _(F){let Z=Object.values(c).map(K=>K.children.length),V=F();return Object.values(c).forEach((K,H)=>{for(let $ of K.children.slice(Z[H]))g.add($,K)}),await Dx(),V}let m=await _(()=>vx(a,c)),p=t(),x=await _(()=>$g(l,f)),T=await s,M=await _(()=>wx(l,T));Q_(await o);let E=sx(l);for(let F of p.animals)await _(()=>E.add(F));await _(()=>E.syncSpareShells(p.spareShells));let S=await _(()=>gx(c)),R=await r,y=await _(()=>Ax(h,f,R)),A=await _(()=>Ug(h,{home:new b(Ux[0],y.tableTop,Ux[1])})),C=new b(-Mt.halfWidth+.3,Mt.height+.1,sn.feeder.z),P=F=>F.position.x>(sn.bottle.x+sn.feeder.x)/2?A.mouth:C;function N(){A.busy||(t().hasPlenty?A.refuse():A.pour(()=>e.feed({...sn.bottle,delay:Ja})))}Sx({canvas:n,camera:u.camera,getLife:t,bottleTarget:A.hitTarget,scenery:xx,on:{bottle:N,name:e.name,nothing:()=>e.name(null),home:u.goHome}}),await g.finish();let B=new b,L=0;return{debug:{renderer:a,scenes:c,panes:m,camera:u.camera,controls:u.controls},setTime:x.setTime,frame(F,Z=F){let V=t();x.update(F),A.update(F),y.update(F,A.object.position),E.update(V,F),M.update(F,V),S.update(V.foods,P),u.update(F),u.watchFrameTime(Z),L++%2===0&&(a.shadowMap.needsUpdate=!0),ax(a,u.camera.position),m.draw(u.camera)},feederTurns(){y.feeder.turn()},toScreen(F){let{x:Z,y:V,z:K}=F(B);return B.fromArray(Dh([Z,V,K],u.camera.position.toArray())).project(u.camera),B.z>1?null:[(B.x*.5+.5)*n.clientWidth,(.5-B.y*.5)*n.clientHeight]}}}function mc(n,t,e){return Object.freeze(new b(n,t,e))}function zx(n,{size:t,offset:e}){let[i,s,r]=e,[o,a,c]=t;return Object.freeze({center:mc(n.x+i,n.y+s,n.z+r),a:o,b:a,c,longest:Math.max(o,a,c),shortest:Math.min(o,a,c)})}function Uo({center:n,a:t,b:e,c:i,longest:s,shortest:r},o,a,c,l){let h=o-n.x,f=a-n.y,u=c-n.z;if(nr(h,f,u)-s>=l)return l;let d=nr(h/t,f/e,u/i),g=nr(h/(t*t),f/(e*e),u/(i*i));return g>1e-6?Math.min(d*(d-1)/g,l):-r}var Me=mc(bi.x,bi.crownY,bi.z),ou=.5,X2=1.15;function gc(n){return n.distanceTo(Me)<X2}var Bx=.2,si=Object.freeze({x:Mt.halfWidth-Bx,z:Mt.halfDepth-Bx}),_r=Object.freeze([ji(-.95,1.45),ji(.55,1.5),ji(1.75,1.05)]),q2=.24,Y2=Object.freeze([...Ud.map(n=>Object.freeze({x:n.x,z:n.z,radius:n.keepOut})),Object.freeze({x:bi.x,z:bi.z,radius:ou}),..._r.map(({x:n,z:t})=>Object.freeze({x:n,z:t,radius:q2}))]);function Mn(n,t){for(let e of Y2)if(Math.hypot(n-e.x,t-e.z)<e.radius)return!0;return!1}var Oo=Object.freeze(Ud.map(({x:n,z:t,fromY:e=4,keepOut:i,spread:s})=>zx(mc(n,Si(n,t,e)+i,t),s))),j2=zx(Me,Ng);function xr(n,t,e){let i=1/0;for(let s=0;s<Oo.length;s++)i=Uo(Oo[s],n,t,e,i);return i}function Zi(n,t,e){let{x:i,y:s,z:r}=Me,o=nr(n-i,t-s,e-r)-ou;return Uo(j2,n,t,e,o)}function kx(n,t,e){let i=n+Mt.halfWidth-Za.length,s=nr(0,t-Za.y,e-Za.z)-Za.radius;return i>0&&s>0?nr(i,s,0):Math.max(i,s)}function ji(n,t,e){return mc(n,Si(n,t,e),t)}function Hx(n){let t={};for(let[e,[i,s,r]]of Object.entries(n))Mn(i,s)||(t[e]=Object.freeze({position:ji(i,s,r)}));return Object.freeze(t)}function yp(n){let t=n.filter(([e,i])=>!Mn(e,i));return Object.freeze(t.map(([e,i])=>ji(e,i)))}function Do(n,t,e,i,s,r){return Object.freeze({position:mc(n,t,e),outward:Object.freeze(new b(i,s,r).normalize())})}var Dn=Object.freeze({arch:Do(-.5,1.72,-.3,.25,-.1,1),shelf:Do(-.45,1.83,.17,.1,0,1),nook:Do(-1.93,2.03,-.2,-.2,.1,1),back:Do(-1.16,1.74,-1.13,.3,.1,-1),gate:Do(-1.1,1.55,0,.5,0,1),gap:Do(.45,1,-.67,-.2,.2,.8)}),Sn=ji(.15,1.02),pc=ji(-.62,-.22),au=yp([[-.62,-.22],[-.5,-.06],[-.78,-.1],[-.7,-.38]]);function Vx(n,t){return t.set(pc.x-.08,pc.y+.34+n*.2,pc.z+.18)}var Gx=ji(-1.42,-.2,2.55),cu=Hx({"pillar-foot":[-1,-.42],"shelf-tip":[0,-.05],"shelf-back":[-.45,-.75],"shelf-left":[-1.1,-.1],"shelf-lip":[-.3,0],"shelf-middle":[-.75,-.55]}),_c=ji(.3,1.35),xc=Object.freeze({minX:-1.9,maxX:.85,minZ:1,maxZ:1.65}),yc=Hx({"left-foot":[-.5,.7],"left-shoulder":[-.4,.2,1.2],"front-stone":[-.25,1],"right-foot":[.3,.75],"right-step":[.8,.85],"anemone-rock":[.1,.2,1.2]}),Wx=yp([[.2,.95],[.95,.95],[1.4,.95]]),Xx=yp([[-2.2,1],[-2.2,.4],[-2.15,-.2]]),qx=Object.freeze({clown:Object.freeze([]),gramma:Object.freeze(Object.keys(Dn)),firefish:Object.freeze([]),shrimp:Object.freeze(Object.keys(cu)),hermit:Object.freeze(Object.keys(yc))});var Z2=Object.freeze({clown:Object.freeze({swims:!0,hosted:!0,cruise:.95,fleePace:3.6,tilt:0}),gramma:Object.freeze({swims:!0,hosted:!1,cruise:.95,fleePace:3.6,tilt:0}),firefish:Object.freeze({swims:!0,hosted:!1,cruise:.8,fleePace:5.5,tilt:.2}),shrimp:Object.freeze({swims:!1,hosted:!1,stride:.24,stepUp:.1,turnRate:2.4,carriage:.09,girth:.05,spine:Object.freeze([[-.72,.045],[-.55,.05],[-.3,.06],[.35,.1]]),lurches:!1}),hermit:Object.freeze({swims:!1,hosted:!1,stride:.17,stepUp:.05,turnRate:1.5,carriage:.12,girth:.085,spine:Object.freeze([[-.9,.11],[-.4,.07],[.3,.07]]),lurches:!0})}),Yx=Object.freeze(["bold","curious","social","active"]);function Fo(n,t,e,i,s,r,o){return Object.freeze({id:n,species:t,length:e,traits:Object.freeze(i),rest:s,start:Object.freeze(r),heading:o})}function vp(n,t,e,i){return new b(n.x+t,n.y+e,n.z+i)}var Ki=Object.freeze([Fo("clown-female","clown",.8,{bold:.82,curious:.45,social:.6,active:.55},90,vp(Me,.3,.2,.05),.4),Fo("clown-male","clown",.59,{bold:.5,curious:.75,social:.85,active:.8},58,vp(Me,-.35,.26,.3),-.5),Fo("gramma","gramma",.6,{bold:.4,curious:.7,social:.3,active:.6},74,Dn.arch.position.clone(),.25),Fo("firefish","firefish",.63,{bold:.18,curious:.5,social:.5,active:.4},46,vp(Sn,0,.55,.05),-.9),Fo("shrimp","shrimp",.5,{bold:.6,curious:.55,social:.9,active:.5},66,pc.clone(),.3),Fo("hermit","hermit",.34,{bold:.7,curious:.85,social:.2,active:.35},82,_c.clone(),-1.2)]),Mp=.41;function lu({position:n,forward:t,length:e},i){return i.copy(n).addScaledVector(t,e*Mp)}var K2=4,$2=6,J2=5,Q2=14,t3=1.1;function jx(){return{position:new b,forward:new b(0,0,1),up:new b(0,1,0),velocity:new b,effort:0,alarm:0,display:0,picking:0,withdrawn:0}}function e3(){return{...jx(),feeding:!1,resting:!1,posing:!1,shell:0,client:null}}function n3(){return{aim:new b,pace:1,gaze:new b,gazing:!1,hovering:!1,display:!1,posing:!1,picking:!1,feeding:!1,resting:!1,withdrawn:!1,outing:!1,client:null}}function Zx(n){let{intent:t}=n;t.aim.copy(n.position),t.pace=1,t.gazing=!1,t.hovering=!1,t.display=!1,t.posing=!1,t.picking=!1,t.feeding=!1,t.resting=!1,t.withdrawn=!1,t.outing=!1,t.client=null}function Kx(n,t,e,i){let s={id:n.id,species:n.species,length:n.length,view:e3(),index:t,role:n,kind:Z2[n.species],habits:i,mind:e,position:n.start.clone(),velocity:new b,forward:new b(Math.sin(n.heading),0,Math.cos(n.heading)),up:new b(0,1,0),effort:0,alarm:0,display:0,picking:0,withdrawn:0,before:jx(),intent:n3(),activity:"home",goal:null,lastChoice:null,recentPlaces:[],blocked:!1,startled:0,dash:0,chase:{target:null,timeLeft:0,struck:!1},carrying:null,quarry:null,quarryFor:0,chewing:0,lastMealAt:-1/0,wasOut:!1,bitesThisOuting:0,motion:null};return hu(s),uu(s,1),s}function hu(n){let{before:t}=n;t.position.copy(n.position),t.forward.copy(n.forward),t.up.copy(n.up),t.velocity.copy(n.velocity),t.effort=n.effort,t.alarm=n.alarm,t.display=n.display,t.picking=n.picking,t.withdrawn=n.withdrawn}function $x(n,t){let{intent:e}=n,i=e.withdrawn?Q2:t3;n.alarm=Math.max(0,n.alarm-t/K2),n.chewing=Math.max(0,n.chewing-t),n.display=lt(n.display,e.display?1:0,jt($2,t)),n.picking=lt(n.picking,e.picking?1:0,jt(J2,t)),n.withdrawn=lt(n.withdrawn,e.withdrawn?1:0,jt(i,t))}function uu(n,t){let{view:e,before:i,intent:s}=n;e.position.lerpVectors(i.position,n.position,t),e.velocity.lerpVectors(i.velocity,n.velocity,t),e.up.lerpVectors(i.up,n.up,t).normalize(),e.forward.lerpVectors(i.forward,n.forward,t).normalize(),e.effort=lt(i.effort,n.effort,t),e.alarm=lt(i.alarm,n.alarm,t),e.display=lt(i.display,n.display,t),e.picking=lt(i.picking,n.picking,t),e.withdrawn=lt(i.withdrawn,n.withdrawn,t),e.feeding=s.feeding||n.chewing>0,e.resting=s.resting,e.posing=s.posing,e.client=s.client?s.client.view.position:null}var i3=130,vc=960,Jx=Object.freeze({digesting:.8,idle:.975}),s3=Object.freeze([Object.freeze({size:.045,rate:.07}),Object.freeze({size:.03,rate:.023})]),r3=.1;function ty(n){return n.anemone.sinceMeal>=vc}function ey(n){n.anemone.sinceMeal=0}function Qx(n,t){if(n.anemone.sinceMeal<i3)return Jx.digesting;let e=Jx.idle;for(let i of s3)e+=Math.sin(t*i.rate)*i.size;return e}function ny(n){let t={openness:Qx(n,0)};return{view:t,digest(e){n.anemone.sinceMeal=Math.min(vc,n.anemone.sinceMeal+e)},follow(e,i){t.openness=lt(t.openness,Qx(n,i),jt(r3,e))}}}var yr=Object.freeze({fullness:38,rest:20,calm:45}),Ai=100,iy=Object.freeze({down:.15,up:.25}),sy=Object.freeze({min:.05,max:.98}),Sp=40,bp=5,o3=.9,a3=900,ry=Object.freeze({pair:.92,neighbours:.35}),oy=Object.freeze({pair:.8,neighbours:.12}),c3=.05,l3=.13,h3=.35,u3=.9,ay=(n,t)=>n.species==="clown"&&t.species==="clown";function Ep(n,t){let e=n.traits[t];return{min:Math.max(sy.min,e-iy.down),max:Math.min(sy.max,e+iy.up)}}function ri(n,t,e){let{traits:i}=n.mind,{min:s,max:r}=Ep(n.role,t);i[t]=Tt(i[t]+e,s,r)}function Is(n,t,e=0,i=1){let{mind:s}=n;s.confidence=Tt(s.confidence+t,e,i)}function vr(n,t,e){let{places:i}=n.mind.memory;i[t]=Tt((i[t]??0)+e,0,Sp)}function Mc(n,t){return n.mind.memory.places[t]??0}function cy(n,t,e,i){let{scares:s}=n.mind.memory;s.unshift({x:t,z:e,weight:i}),s.length=Math.min(s.length,bp)}function wp(n,t,e){let i=0;for(let s of n.mind.memory.scares){let r=Math.hypot(s.x-t,s.z-e);i+=s.weight*Tt(1-r/o3,0,1)}return i}function Tp(n,t){let{scares:e}=n.mind.memory;for(let i=e.length-1;i>=0;i--)e[i].weight-=t/a3,e[i].weight<=0&&e.splice(i,1)}function fu(n,t){return`${n}+${t}`}function ly(n,t){return n.index<t.index?fu(n.id,t.id):fu(t.id,n.id)}function hy(n,t){return ay(n,t)?ry.pair:ry.neighbours}function Ap(n,t){return{min:ay(n,t)?oy.pair:oy.neighbours,max:1}}function Bo(n,t,e){return n.bonds[ly(t,e)]}function Ri(n,t,e,i){let s=ly(t,e),r=n.bonds[s],o=i>0?i*(1.05-r)*.8:i,{min:a,max:c}=Ap(t,e);n.bonds[s]=Tt(r+o,a,c)}function zo(n,t){let{needs:e}=n.mind;e.fullness=Math.min(Ai,e.fullness+t)}function Sc(n,t){let{needs:e}=n.mind;e.calm=Tt(e.calm+t,yr.calm,Ai)}function f3(n){return l3*(1.3-.6*n.mind.traits.active)}function uy(n,t){let{needs:e}=n.mind,i=n.activity==="home"||n.activity==="nap";e.fullness=Math.max(yr.fullness,e.fullness-c3*t),n.intent.resting||(e.rest=Math.max(yr.rest,e.rest-f3(n)*t)),e.calm=Math.min(Ai,e.calm+(i?u3:h3)*t),Tp(n,t)}var Rp=!0,d3=2,p3=.25,m3=.02,g3=.06,_3=.7,x3=2,Ps=Object.freeze({tries:30,pickyTries:24,unease:.5,maxX:2.05,maxZ:1.7,rockClearance:.32,coralClearance:.25,anemoneClearance:.4}),y3=Object.freeze(new b(0,3.4,.9));function Se(n,t,e,i=null){return{kind:n,timeLeft:t,run:e,finish:i,client:null}}function fy(n,t,e){n.goal||(n.goal=n.habits.plan(n,t),n.blocked=!1);let{goal:i}=n;n.activity=i.kind,i.timeLeft-=e,n.blocked&&(i.timeLeft=Math.min(i.timeLeft,d3)),(i.run(e)===Rp||i.timeLeft<=0)&&n.goal===i&&(n.goal=null,i.finish&&i.finish())}function du(n){n.goal=null}function Ci(n,t,e){let i=([c,l])=>Math.max(m3,l)*(c===n.lastChoice?p3:1),s=0;for(let c of e)s+=i(c);let r=t.random.next()*s,o=e[e.length-1];for(let c of e)if(r-=i(c),r<=0){o=c;break}let[a]=o;return n.lastChoice=a,a(n,t)}function Mr(n,t,e){let i=null,s=-1/0;for(let r in e){let{position:o}=e[r],a=n.recentPlaces.includes(r),c=Mc(n,r)*g3+t.random.next()-wp(n,o.x,o.z)-(a?_3:0);c>s&&(s=c,i=r)}return n.recentPlaces.unshift(i),n.recentPlaces.length=Math.min(n.recentPlaces.length,x3),i}function Ie(n,t){return n.position.distanceTo(n.intent.aim)<t}function oi(n,t){let{position:e,intent:i}=n;return Math.hypot(i.aim.x-e.x,i.aim.z-e.z)<t}function $i(n,t,e,i){n.intent.gaze.set(t,e,i),n.intent.gazing=!0}function Ii(n,t){n.intent.gaze.copy(t).sub(n.position),n.intent.gazing=!0}function bc(n,t,e,i,s){return{minX:n-e,maxX:n+e,minY:i,maxY:s,minZ:t-e,maxZ:t+e}}function Cp(n,t){return{minX:-2,maxX:2,minY:n,maxY:t,minZ:-1.5,maxZ:1.6}}function v3(n,t){if(Math.abs(t.x)>Ps.maxX||Math.abs(t.z)>Ps.maxZ||oe(t.x,t.y,t.z)<Ps.rockClearance||xr(t.x,t.y,t.z)<Ps.coralClearance)return!1;let e=Zi(t.x,t.y,t.z);return n.kind.hosted||e>Ps.anemoneClearance}function Ls(n,t,e,i){let{random:s}=t;for(let r=0;r<Ps.tries;r++)if(i.set(s.range(e.minX,e.maxX),s.range(e.minY,e.maxY),s.range(e.minZ,e.maxZ)),!(!v3(n,i)||wp(n,i.x,i.z)>Ps.unease&&r<Ps.pickyTries))return i;return i.copy(y3)}var Sr=24,M3=.28;function dy(n){return n*xn.tankMinutesPerSecond/60}function Ip(n){return n*60/xn.tankMinutesPerSecond}function Ec(n){return n.day-1+n.hour/Sr}function Pp(n,t){let e=(n.day-1)*Sr+n.hour+t,i=Math.floor(e/Sr)+1,s=i-n.day;return n.hour=e-(i-1)*Sr,n.day=i,s}function wc(n,t){let e=0;for(let i of xn.mealTimes)i<=t&&e++;return(n-1)*xn.mealTimes.length+e}function Lp(n,t){for(let e of n){let i=e-t;if(i>0&&i<M3)return!0}return!1}var Np=1,py=8,S3=20261224,pu=4,b3=1.5,Dp=3,yy=1e9,E3=1e9,w3=4,vy=Sr-1e-4,my=Object.freeze({min:-(2**31),max:2**31-1}),gy=1e4,My=Ki.filter(n=>n.species==="clown").map(n=>n.id),Sy=Ki.flatMap((n,t)=>Ki.slice(t+1).map(e=>({key:fu(n.id,e.id),first:n,second:e})));function T3(n){return{id:n.id,traits:{...n.traits},confidence:n.traits.bold,needs:{fullness:72,rest:n.rest,calm:88},memory:{places:{},scares:[],meals:0,feederSpot:null,keeperSpot:null,keeperHours:[],trust:.25}}}function by(){let n={};for(let{key:t,first:e,second:i}of Sy)n[t]=hy(e,i);return{version:Np,seed:S3,day:1,hour:py,mealsServed:0,turn:My[1],anemone:{sinceMeal:vc},shells:{worn:0,spare:[1,2,3],wornSince:py/Sr-b3},bonds:n,animals:Ki.map(T3)}}function Je(n){if(!n)throw new Error("damaged save")}var ai=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),A3=Object.freeze({number(n,t,e){return Je(typeof n=="number"&&Number.isFinite(n)),Tt(n,t,e)},whole(n,t,e){return Je(Number.isInteger(n)),Tt(n,t,e)}}),R3=Object.freeze({number:(n,t,e)=>Tt(Math.round(n*gy)/gy,t,e),whole:(n,t,e)=>Tt(n,t,e)});function _y(n,t){return n===null?null:(Je(ai(n)),{x:t.number(n.x,-Mt.halfWidth,Mt.halfWidth),z:t.number(n.z,-Mt.halfDepth,Mt.halfDepth)})}function C3(n,t){return Je(ai(n)),{x:t.number(n.x,-Mt.halfWidth,Mt.halfWidth),z:t.number(n.z,-Mt.halfDepth,Mt.halfDepth),weight:t.number(n.weight,0,w3)}}function xy(n,t,e,i){Je(Array.isArray(n)&&n.length<=t);let s=[];for(let r=0;r<n.length;r++)s.push(e(n[r],i));return s}function I3(n,t,e){Je(ai(n));let i={};for(let s of qx[t.species])Object.hasOwn(n,s)&&(i[s]=e.number(n[s],0,Sp));return i}function P3(n,t,e){return Je(ai(n)),{places:I3(n.places,t,e),scares:xy(n.scares,bp,C3,e),meals:e.whole(n.meals,0,E3),feederSpot:_y(n.feederSpot,e),keeperSpot:_y(n.keeperSpot,e),keeperHours:xy(n.keeperHours,Dp,i=>e.number(i,0,vy),e),trust:e.number(n.trust,0,1)}}function L3(n,t,e){Je(ai(n));let i={};for(let s of Yx){let{min:r,max:o}=Ep(t,s);i[s]=e.number(n[s],r,o)}return i}function N3(n,t){return Je(ai(n)),{fullness:t.number(n.fullness,yr.fullness,Ai),rest:t.number(n.rest,yr.rest,Ai),calm:t.number(n.calm,yr.calm,Ai)}}function D3(n,t,e){return Je(ai(n)&&n.id===t.id),{id:t.id,traits:L3(n.traits,t,e),confidence:e.number(n.confidence,0,1),needs:N3(n.needs,e),memory:P3(n.memory,t,e)}}function O3(n,t){Je(ai(n));let e={};for(let{key:i,first:s,second:r}of Sy){let{min:o,max:a}=Ap(s,r);e[i]=t.number(n[i],o,a)}return e}function U3(n,t,e){Je(ai(n)),Je(Array.isArray(n.spare)&&n.spare.length===pu-1);let i=e.whole(n.worn,0,pu-1),s=n.spare.map(r=>e.whole(r,0,pu-1));return Je(new Set([i,...s]).size===pu),{worn:i,spare:s,wornSince:e.number(n.wornSince,-yy,t)}}function Ey(n,t){Je(ai(n)&&n.version===Np),Je(ai(n.anemone)),Je(My.includes(n.turn)),Je(Array.isArray(n.animals)&&n.animals.length===Ki.length);let e=t.whole(n.day,1,yy),i=t.number(n.hour,0,vy);return{version:Np,seed:t.whole(n.seed,my.min,my.max),day:e,hour:i,mealsServed:t.whole(n.mealsServed,0,wc(e,i)),turn:n.turn,anemone:{sinceMeal:t.number(n.anemone.sinceMeal,0,vc)},shells:U3(n.shells,Ec({day:e,hour:i}),t),bonds:O3(n.bonds,t),animals:Ki.map((s,r)=>D3(n.animals[r],s,t))}}function wy(n){try{return Ey(n,A3)}catch{return null}}function Ty(n){return Ey(n,R3)}var Ct=(n,t,e,i)=>Object.freeze({at:n,above:t,below:e,aside:i}),Ry=Object.freeze({clown:Object.freeze([Ct(.4,.03,.03,.03),Ct(.35,.15,.14,.08),Ct(.2,.22,.2,.09),Ct(0,.23,.2,.09),Ct(-.2,.2,.19,.075),Ct(-.36,.15,.15,.06),Ct(-.47,.12,.12,.05),Ct(-.56,.11,.11,.04)]),gramma:Object.freeze([Ct(.4,.03,.03,.03),Ct(.35,.09,.09,.055),Ct(.2,.13,.14,.065),Ct(0,.145,.145,.065),Ct(-.2,.135,.135,.055),Ct(-.36,.11,.11,.045),Ct(-.47,.12,.12,.04),Ct(-.57,.15,.15,.03)]),firefish:Object.freeze([Ct(.4,.03,.03,.03),Ct(.35,.08,.08,.052),Ct(.2,.09,.1,.052),Ct(0,.11,.11,.05),Ct(-.2,.105,.105,.045),Ct(-.36,.09,.09,.045),Ct(-.47,.09,.09,.04),Ct(-.57,.09,.09,.03)])}),F3=.09,B3=Object.freeze([Object.freeze([0,1]),Object.freeze([0,-1]),Object.freeze([1,0]),Object.freeze([-1,0])]),Cy=.02,z3=12,Op=Object.freeze({turning:5,sliding:3}),k3=.4,H3=.8,V3=2.2,br=.04,gu=new b,Iy=new b,Py=new b,Up=Object.freeze({nose:gu,above:Iy,left:Py}),mu=new b,mn=new b,Ay=new b;function Ns(n,t,e,i){let s=Math.min(oe(n,t,e),Mt.halfWidth-Math.abs(n),Mt.halfDepth-Math.abs(e),Mt.waterLevel-t);return t<H3&&(s=Math.min(s,t-ni(n,e))),s=Math.min(s,xr(n,t,e),kx(n,t,e)),i?s:Math.min(s,Zi(n,t,e))}function G3({x:n,y:t,z:e},i,s){s.set(Ns(n+br,t,e,i)-Ns(n-br,t,e,i),Ns(n,t+br,e,i)-Ns(n,t-br,e,i),Ns(n,t,e+br,i)-Ns(n,t,e-br,i)).divideScalar(2*br);let r=s.length();return s.normalize(),Math.max(r,1)}function _u({nose:n,above:t,left:e},i,s){let r=Math.cos(s);n.set(Math.sin(i)*r,Math.sin(s),Math.cos(i)*r),t.set(-Math.sin(i)*Math.sin(s),r,-Math.cos(i)*Math.sin(s)),e.set(Math.cos(i),0,-Math.sin(i))}function xu(n,{left:t,above:e},i,s,r,o){let{position:a,length:c,motion:l}=n,h=o?r*z3:0,f=s/(1+h*r);a.addScaledVector(i,f),l.yaw+=i.dot(t)*h*f/c,l.pitch+=i.dot(e)*h*f/c}function W3(n,t,e){let{hosted:i}=n.kind,s=Cy-Ns(mn.x,mn.y,mn.z,i);if(s<=0)return!1;let r=G3(mn,i,Ay);return xu(n,Up,Ay,s/r,t.at,e),!0}function yu(n){let{position:t,length:e,motion:i}=n,{hosted:s}=n.kind,r=i.yaw;for(let o=0;o<Op.turning+Op.sliding;o++){let a=!1;_u(Up,i.yaw,i.pitch);for(let c of Ry[n.species]){mu.copy(t).addScaledVector(gu,c.at*e);let l=Math.max(c.above,c.below,c.aside)*e+Cy;if(!(Ns(mu.x,mu.y,mu.z,s)>l*V3))for(let[h,f]of B3)mn.copy(t).addScaledVector(gu,c.at*e).addScaledVector(Py,h*c.aside*e).addScaledVector(Iy,f*(f>0?c.above:c.below)*e),W3(n,c,o<Op.turning)&&(a=!0)}if(!a)break}(i.yaw-r)*i.yawRate<0&&(i.yawRate*=k3)}function Ly(n,t,e){let{position:i,length:s,motion:r}=n,o=1/0;_u(Up,r.yaw,r.pitch);for(let c of Ry[n.species]){mn.copy(i).addScaledVector(gu,c.at*s);let l=oe(mn.x,mn.y,mn.z)-c.aside*s;l>=o||(o=l,e.copy(mn))}mn.copy(n.velocity).setLength(s*t),mn.add(i);let a=oe(mn.x,mn.y,mn.z)-F3*s;return Math.min(o,a)}var Ny=Object.freeze({clown:Object.freeze([Ct(.41,.07,.08,.05),Ct(.33,.16,.14,.09),Ct(.2,.225,.2,.15),Ct(.08,.26,.25,.18),Ct(-.04,.26,.25,.14),Ct(-.18,.24,.24,.1),Ct(-.32,.2,.21,.08),Ct(-.44,.15,.165,.07),Ct(-.55,.13,.14,.06),Ct(-.62,.08,.08,.04)]),gramma:Object.freeze([Ct(.41,.06,.06,.04),Ct(.33,.1,.1,.065),Ct(.2,.135,.14,.11),Ct(.08,.17,.17,.13),Ct(-.04,.17,.17,.12),Ct(-.18,.16,.18,.09),Ct(-.32,.15,.17,.065),Ct(-.44,.14,.17,.06),Ct(-.55,.16,.18,.06),Ct(-.64,.14,.15,.04)]),firefish:Object.freeze([Ct(.41,.06,.06,.04),Ct(.33,.095,.09,.055),Ct(.2,.16,.12,.1),Ct(.08,.3,.14,.1),Ct(-.04,.25,.135,.07),Ct(-.18,.14,.14,.06),Ct(-.32,.12,.14,.06),Ct(-.44,.1,.12,.055),Ct(-.55,.09,.11,.05),Ct(-.63,.07,.07,.04)]),shrimp:Object.freeze([Ct(.42,.26,0,.08),Ct(.2,.3,0,.16),Ct(-.1,.28,0,.16),Ct(-.45,.24,0,.1),Ct(-.75,.16,0,.1)]),hermit:Object.freeze([Ct(.5,.2,0,.2),Ct(.2,.3,0,.28),Ct(-.3,.42,0,.24),Ct(-.75,.45,0,.24),Ct(-.95,.4,0,.12)])}),X3=.4,q3=.25,Y3=.16,j3=.4,Dy=4,Z3=6,Oy=.025,Uy=.35,Fy=Object.freeze({turning:5,all:9}),Vy=Object.freeze({settled:.15,cornered:.3}),By=Object.freeze({first:.45,halvings:4}),Fp=.015,vu=new b,zy=new b,Ji=new b,Mu=new b,ky=new b;function K3(n){let t=Ny[n.species].map(e=>({...e,fromSnout:(X3-e.at)**2,offset:0,width:e.aside}));return{animal:n,sections:t,radius:n.length*Math.max(...Ny[n.species].map(({at:e})=>Math.abs(e))),nose:new b,above:new b,left:new b,give:1,reachAt:0}}function Bp(n){let{animal:t,nose:e,above:i,left:s}=n;t.kind.swims?_u(n,t.motion.yaw,t.motion.pitch):(e.copy(t.forward),i.copy(t.up),s.crossVectors(i,e))}function $3({animal:n,sections:t}){if(!n.kind.swims)return;let{bend:e}=n.motion;for(let i of t)i.offset=e*q3*i.fromSnout,i.width=i.aside+(.1+.9*n.effort)*Y3*i.fromSnout}function Hy(n,t,e,i){let{nose:s,above:r,left:o,sections:a}=n,c=s.x*t+s.y*e+s.z*i,l=r.x*t+r.y*e+r.z*i,h=o.x*t+o.y*e+o.z*i,f=-1/0;for(let u of a){let d=l*(l>0?u.above:u.below),g=h*u.width,_=u.at*c+u.offset*h+Math.sqrt(d*d+g*g);_>f&&(f=_,n.reachAt=u.at)}return f*n.animal.length}function zp({a:n,b:t},e){let{x:i,y:s,z:r}=e,o=n.animal.position,a=t.animal.position;return(o.x-a.x)*i+(o.y-a.y)*s+(o.z-a.z)*r-Hy(n,-i,-s,-r)-Hy(t,i,s,r)}function Tc(n,t,e=0){t.dot(Mu)<0&&t.negate();let i=zp(n,t);return i<=n.gap+e?!1:(n.gap=i,n.normal.copy(t),!0)}function J3(n){let t=By.first;for(let e=0;e<=By.halvings;e++,t/=2){let{normal:i}=n;vu.set(Math.abs(i.y)<.8?0:1,Math.abs(i.y)<.8?1:0,0),vu.cross(i).normalize(),zy.crossVectors(i,vu);for(let s of[vu,zy])Ji.copy(i).addScaledVector(s,t).normalize(),!Tc(n,Ji)&&(Ji.copy(i).addScaledVector(s,-t).normalize(),Tc(n,Ji))}}function Q3(n){let{a:t,b:e,normal:i}=n;Mu.copy(t.animal.position).sub(e.animal.position);let s=Mu.length();if(s>t.radius+e.radius+Uy){n.gap=1/0;return}if(n.gap=i.lengthSq()>0?zp(n,i):-1/0,s>1e-4&&Tc(n,Ji.copy(Mu).divideScalar(s),Fp),!(n.gap>Uy)){for(let{left:r,above:o}of[t,e])Tc(n,Ji.copy(r),Fp),Tc(n,Ji.copy(o),Fp);J3(n)}}function tC(n,t,e){let{a:i,b:s,normal:r}=n;zp(n,r);let o=i.give/(i.give+s.give);i.give>0&&xu(i.animal,i,r,t*o,i.reachAt,e),Ji.copy(r).negate(),s.give>0&&xu(s.animal,s,Ji,t*(1-o),s.reachAt,e)}function eC({kind:n,length:t,intent:e}){return n.swims?(e.resting||e.posing?Vy.settled:1)/t**2:0}function Gy(n){let t=n.map(K3),e=[],i=new Map(n.map(r=>[r,[]]));t.forEach((r,o)=>{for(let a of t.slice(o+1)){if(!r.animal.kind.swims&&!a.animal.kind.swims)continue;let c={a:r,b:a,normal:new b,gap:1/0};e.push(c),i.get(r.animal).push({other:a.animal,pair:c,side:1}),i.get(a.animal).push({other:r.animal,pair:c,side:-1})}});function s(r){ky.copy(r.animal.position),yu(r.animal),ky.distanceToSquared(r.animal.position)>1e-8&&(r.give*=Vy.cornered),Bp(r)}return{near:r=>i.get(r),keepApart(){for(let r of t)Bp(r),$3(r),r.give=eC(r.animal);for(let r=0;r<Fy.all;r++){let o=new Set;for(let a of e)if(!(r>0&&a.gap===1/0)&&(Q3(a),!(a.gap>=Oy))){tC(a,Oy-a.gap,r<Fy.turning);for(let c of[a.a,a.b])c.give!==0&&(Bp(c),o.add(c))}if(o.size===0)break;for(let a of o)s(a)}}}}function Wy(n,t,e){let i=Tt(t/e,-Dy,Dy);n.turning=lt(n.turning,i,jt(Z3,e)),n.bend=Tt(n.turning*j3,-1,1)}var ts=.25,bu=Object.freeze({rock:.1,coral:.05,sand:.06,anemone:.1}),Su=Object.freeze({rock:.05,coral:0,anemone:.05,spacing:.1}),Xy=.18,nC=12,Pi=Math.ceil(Mt.halfWidth*2/ts),Qi=Math.ceil(Mt.waterLevel/ts),wu=Math.ceil(Mt.halfDepth*2/ts),Tu=Pi*Qi*wu,Hn=Pi,ci=Pi*Qi,Eu=-1,Jy=n=>-Mt.halfWidth+(n+.5)*ts,Qy=n=>(n+.5)*ts,tv=n=>-Mt.halfDepth+(n+.5)*ts,qy=n=>Math.min(Math.max(Math.floor((n+Mt.halfWidth)/ts),0),Pi-1),Yy=n=>Math.min(Math.max(Math.floor(n/ts),0),Qi-1),jy=n=>Math.min(Math.max(Math.floor((n+Mt.halfDepth)/ts),0),wu-1);function iC(n,t,e){return t>Mt.waterLevel||t<ni(n,e)+bu.sand?!1:oe(n,t,e)>bu.rock&&xr(n,t,e)>bu.coral}function ev(n){let t=new Uint8Array(Tu);for(let e=0;e<wu;e++)for(let i=0;i<Qi;i++)for(let s=0;s<Pi;s++){let r=s+Hn*i+ci*e;t[r]=n(Jy(s),Qy(i),tv(e),r)?1:0}return t}var Gp=ev(iC),sC=ev((n,t,e,i)=>Gp[i]===1&&Zi(n,t,e)>bu.anemone),On=new Int16Array(Tu),Hp=new Int32Array(Tu),kp=new Int32Array(Tu),Zy=new b,Vp=0,nv=Gp;function Wp(n,t,e){let i=n.distanceTo(t),s=Math.ceil(i/Su.spacing);for(let r=1;r<s;r++){let o=r/s*i;if(o<Xy||i-o<Xy)continue;let a=r/s,c=n.x+(t.x-n.x)*a,l=n.y+(t.y-n.y)*a,h=n.z+(t.z-n.z)*a;if(oe(c,l,h)<Su.rock||xr(c,l,h)<Su.coral||!e&&Zi(c,l,h)<Su.anemone)return!1}return!0}function ko(n,t,e){On[n]!==Eu||nv[n]===0&&n!==e||(On[n]=t,Hp[Vp++]=n)}function rC(n,t){On.fill(Eu),On[n]=0,Hp[0]=n,Vp=1;for(let e=0;e<Vp&&On[t]===Eu;e++){let i=Hp[e],s=On[i]+1,r=i%Pi,o=Math.floor(i/Hn)%Qi,a=Math.floor(i/ci);r>0&&ko(i-1,s,t),r<Pi-1&&ko(i+1,s,t),o>0&&ko(i-Hn,s,t),o<Qi-1&&ko(i+Hn,s,t),a>0&&ko(i-ci,s,t),a<wu-1&&ko(i+ci,s,t)}return On[t]!==Eu}function Ky(n){let t=On[n]-1,e=n%Pi,i=Math.floor(n/Hn)%Qi,s=Math.floor(n/ci);return e>0&&On[n-1]===t?n-1:e<Pi-1&&On[n+1]===t?n+1:i>0&&On[n-Hn]===t?n-Hn:i<Qi-1&&On[n+Hn]===t?n+Hn:s>0&&On[n-ci]===t?n-ci:n+ci}function $y(n,t){return t.set(Jy(n%Pi),Qy(Math.floor(n/Hn)%Qi),tv(Math.floor(n/ci)))}function iv(n,t,e,i){nv=i?Gp:sC;let s=qy(n.x)+Hn*Yy(n.y)+ci*jy(n.z),r=qy(t.x)+Hn*Yy(t.y)+ci*jy(t.z);if(s===r)return e.copy(t),!0;if(!rC(r,s))return!1;let o=0;for(let c=Ky(s);c!==r;c=Ky(c))kp[o++]=c;if(o===0)return e.copy(t),!0;let a=Math.max(1,Math.ceil(o/nC));for(let c=o-1;c>0;c-=a)if(Wp(n,$y(kp[c],Zy),i))return e.copy(Zy),!0;return $y(kp[0],e),!0}var oC=1.15,aC=.02,cC=1.6,lC=5,sv=Object.freeze({relaxed:2.4,hurried:6}),hC=1.2,rv=Object.freeze({below:.3,above:.8}),ov=Object.freeze({from:.6,fully:1.6}),Xp=Object.freeze({checkEvery:.25,aimShift:.3,reached:.2}),uC=.35,fC=.85,dC=.25,av=Object.freeze({min:.25,max:.4}),cv=Object.freeze({min:.5,max:1.5}),pC=.15,lv=Object.freeze({relaxed:Object.freeze({push:1.6,glide:.5}),hurried:Object.freeze({push:1.15,glide:.95})}),mC=Object.freeze({push:7,glide:1.6}),gC=Object.freeze({push:18,glide:2.5}),_C=.2,qp=Object.freeze({relaxed:4,hurried:7,startled:12}),xC=16,Yp=Object.freeze({relaxed:2.8,hurried:5,startled:14}),Au=Object.freeze({below:.15,above:.6}),yC=.55,hv=.58,vC=.6,MC=3,uv=2,jp=Object.freeze({follow:.4,limit:.3}),SC=.3,fv=Object.freeze({reach:.12,rate:.45}),bC=.05,EC=.3,Zp=Object.freeze({open:.2,snug:.05,extra:.03}),wC=.5,dv=Object.freeze({lengths:.25,extra:.05}),pv=.25,Ru=Object.freeze({neighbours:.32,pair:.17,push:1.1,pass:.7}),mv=Object.freeze({fixed:.16,lengths:.35}),TC=.3,Kp=Object.freeze({fixed:.1,lengths:.2,snug:.05}),Cu=4,Oe=new b,Pu=new b,Iu=new b,Ds=new b,Lu=n=>n-Ht*Math.round(n/Ht);function gv(n,t){return{drive:new b,travelling:0,way:{direct:!0,point:new b,aim:new b,checkIn:0},yaw:n,pitch:0,yawRate:0,turning:0,bend:0,pushing:!1,strokeTime:0,surge:1,power:0,driftPhase:t*17.3}}function _v({motion:n,forward:t,velocity:e}){n.drive.copy(e),n.yaw=Math.atan2(t.x,t.z),n.pitch=0,n.yawRate=0,n.turning=0,n.bend=0}function xv(n,t,e){let{motion:i,intent:s,position:r,velocity:o,length:a}=n,c=Tt((s.pace-1)/hC,0,1),l=s.hovering||n.startled>0;RC(n,t,l,e),i.drive.lerp(Oe,jt(lt(sv.relaxed,sv.hurried,c),e)),n.dash=Math.max(0,n.dash-e);let{drive:h}=i,f=Math.hypot(h.x,h.z),u=s.gazing&&h.length()<yC*a,d=pt(rv.below*a,rv.above*a,f),g=u?0:Math.max(d,i.travelling);OC(i,t.random,c,e),UC(n,u,c,e);let _=Math.sin(i.yaw),m=Math.cos(i.yaw),p=Math.max(h.x*_+h.z*m,f*dC),x=Math.min(1,uC*a/Math.max(f,1e-9)),T=g*fC,M=lt(1,i.surge,g);o.set(lt(h.x*x,_*p,T)*M,h.y,lt(h.z*x,m*p,T)*M),r.addScaledVector(o,e),yu(n),n.effort=i.power*lt(_C,1,Math.max(g,c))}function yv({motion:n,forward:t,before:e},i){let{x:s,z:r}=e.forward;Wy(n,Lu(n.yaw-Math.atan2(s,r)),i),n.yaw=Lu(n.yaw);let o=Math.cos(n.pitch);t.set(Math.sin(n.yaw)*o,Math.sin(n.pitch),Math.cos(n.yaw)*o)}function AC(n,t){let{intent:e,position:i}=n,{way:s}=n.motion;s.checkIn-=t;let r=s.aim.distanceTo(e.aim)>Xp.aimShift,o=!s.direct&&i.distanceTo(s.point)<Xp.reached;if(s.checkIn>0&&!r&&!o)return;s.checkIn=Xp.checkEvery,s.aim.copy(e.aim);let{hosted:a}=n.kind;if(Wp(i,e.aim,a)){s.direct=!0,n.blocked=!1;return}let c=iv(i,e.aim,s.point,a);s.direct=!c,n.blocked=!c}function RC(n,t,e,i){let{motion:s,intent:r,position:o,length:a}=n,c=n.kind.cruise*a,l=c*oC*r.pace+aC,h=Math.max(l,EC);AC(n,i),s.way.direct?(Oe.copy(r.aim),r.hovering&&CC(Oe,n,t.time)):Oe.copy(s.way.point),Oe.sub(o);let f=s.way.direct?Oe.length():o.distanceTo(r.aim);s.travelling=pt(ov.from*a,ov.fully*a,f),Oe.setLength(Math.min(l,f*cC)),n.dash>0&&Oe.setLength(c*lC),Oe.x+=Math.sin(t.time*.37+o.z)*bC*Es.flow,IC(n,t.crowd.near(n),h),PC(n,h,e),LC(n,h),n.kind.hosted||NC(o),DC(n,e)}function CC(n,t,e){let i=t.length*fv.reach,s=e*fv.rate,r=t.motion.driftPhase;n.x+=(Mi(s,r,.5)-.5)*2*i,n.y+=(Mi(s,r,7.5)-.5)*i,n.z+=(Mi(s,r,13.5)-.5)*2*i}function IC(n,t,e){for(let{other:i,pair:s,side:r}of t){if(i===n.chase.target)continue;let a=n.kind.hosted&&i.kind.hosted?Ru.pair:Ru.neighbours;if(s.gap>=a)continue;let c=Tt(1-s.gap/a,0,1);Ds.copy(s.normal).multiplyScalar(r);let l=-Oe.dot(Ds);if(Oe.addScaledVector(Ds,c*c*e*Ru.push),l<=0)continue;Oe.addScaledVector(Ds,l*c);let h=n.position.y-i.position.y||n.index-i.index;Oe.y+=Math.sign(h)*l*c*Ru.pass}}function PC(n,t,e){let{intent:i,position:s,length:r}=n,o=r*(e?Zp.snug:Zp.open)+Zp.extra,a=Math.max(0,Ly(n,wC,Iu));if(a>=o)return;yo(Iu.x,Iu.y,Iu.z,Ds),Oe.addScaledVector(Ds,(o-a)/o*t*2.2);let c=Oe.dot(Ds);c<0&&Oe.addScaledVector(Ds,-c*.8),Oe.y+=.05*Math.sign(i.aim.y-s.y||1)}function LC(n,t){let{position:e,length:i}=n,s=i*dv.lengths+dv.extra;for(let r of Oo){let o=Uo(r,e.x,e.y,e.z,s);o>=s||(Pu.copy(e).sub(r.center).normalize(),Oe.addScaledVector(Pu,(1-o/s)*t*1.5))}}function NC(n){let t=Zi(n.x,n.y,n.z);t>=pv||(Pu.copy(n).sub(Me).normalize(),Oe.addScaledVector(Pu,(pv-t)*.9))}function DC(n,t){let{position:e,length:i}=n,s=mv.fixed+i*mv.lengths,r=Mt.halfWidth-s,o=Mt.halfDepth-s,a=Mt.waterLevel-TC,c=t?Kp.snug:Kp.fixed+i*Kp.lengths,l=ni(e.x,e.z)+c;Math.abs(e.x)>r&&(Oe.x-=Math.sign(e.x)*(Math.abs(e.x)-r)*Cu),Math.abs(e.z)>o&&(Oe.z-=Math.sign(e.z)*(Math.abs(e.z)-o)*Cu),e.y>a&&(Oe.y-=(e.y-a)*Cu),e.y<l&&(Oe.y+=(l-e.y)*Cu)}function OC(n,t,e,i){n.strokeTime-=i,n.strokeTime<=0&&(n.pushing=!n.pushing,n.strokeTime=n.pushing?t.range(av.min,av.max):lt(t.range(cv.min,cv.max),pC,e));let s=n.pushing?"push":"glide",r=lt(lv.relaxed[s],lv.hurried[s],e);n.surge=lt(n.surge,r,jt(mC[s],i)),n.power=lt(n.power,n.pushing?1:e,jt(gC[s],i))}function $p({x:n,y:t,z:e}){let i=Math.atan2(t,Math.hypot(n,e))*jp.follow;return Tt(i,-jp.limit,jp.limit)}function UC(n,t,e,i){let{motion:s,intent:r,length:o}=n,{drive:a}=s,c=Math.hypot(a.x,a.z),l=(r.resting?0:n.kind.tilt)+(r.posing?SC:0),h=s.yaw,f=0,u=1;if(t){let{gaze:x}=r;h=Math.atan2(x.x,x.z),f=l+$p(x)}else{let x=pt(Au.below*o,Au.above*o,c);u=Math.max(x,s.travelling),c>1e-6&&(h=Math.atan2(a.x,a.z));let T=pt(Au.below*o,Au.above*o,a.length());f=lt(l,Math.atan2(a.y*vC,c),T)}let d=n.dash>0,g=d?qp.startled:lt(qp.relaxed,qp.hurried,e),_=d?Yp.startled:lt(Yp.relaxed,Yp.hurried,e),m=Tt(Lu(h-s.yaw)*g*u,-_,_);s.yawRate=d?m:lt(s.yawRate,m,jt(xC,i)),s.yaw=Lu(s.yaw+s.yawRate*i);let p=Tt(f,-hv,hv)-s.pitch;s.pitch+=Tt(p*MC,-uv,uv)*i}var vv=Object.freeze({min:2.2,max:4.5}),FC=.5,Jp=Object.freeze({calm:9,confidence:.006,bold:.001}),BC=.12,Nu=Object.freeze({pace:2.7,strike:.55,weight:2,grudge:.012}),Qp=Object.freeze({past:.6,overWalker:.3}),zC=1.6,kC=.85,HC=96,tm=Object.freeze({fullness:3.5,calm:1,chewTime:.6}),Mv=Object.freeze({swimmer:1.9,walker:1.5}),Du=Object.freeze({mouth:.09,awkwardAfter:2.5,fixed:.1,lengths:.45}),Sv=Object.freeze({across:.14,up:.3}),bv=Object.freeze({walker:3,swimmer:8}),VC=30,Ev=Object.freeze({trust:.02,bold:.003}),GC=1,WC=78,wv=Object.freeze({height:.25,reach:.3}),XC=.08,Ho=new b,qC=new b;function em(n){return n.mind.needs.fullness<HC}function YC(n,t,e){let{mind:i,position:s}=n,r=i.traits.bold*.55+i.confidence*.35;return t.random.next()>e*(1.25-r)?!1:(n.startled=t.random.range(vv.min,vv.max)*(1.35-r),n.dash=FC,n.alarm=1,n.carrying&&(n.carrying.carrier=null,n.carrying=null),du(n),Sc(n,-Jp.calm*e),cy(n,s.x,s.z,e),ri(n,"bold",-Jp.bold),n.species==="firefish"&&Is(n,-Jp.confidence,BC),!0)}function jC(n,t,e){if(n.startled<=0)return!1;n.startled-=e,n.activity="hide";let{intent:i}=n;return n.kind.swims?(n.habits.refuge(n,t,i.aim),i.pace=n.kind.fleePace):(i.pace=0,i.withdrawn=!0),!0}function ZC(n,t,e){let{chase:i,intent:s,position:r}=n,{target:o}=i;if(!o)return!1;i.timeLeft-=e;let a=o.position.distanceTo(Me)>zC,c=r.distanceTo(Me)>kC;return i.timeLeft<0||a||c?(i.target=null,!1):(n.activity="chase",s.aim.copy(o.position),o.kind.swims?(Ho.copy(o.position).sub(r).setLength(Qp.past),s.aim.add(Ho)):s.aim.y+=Qp.overWalker,s.pace=Nu.pace,!i.struck&&r.distanceTo(s.aim)<Nu.strike+(o.kind.swims?Qp.past:0)&&(i.struck=!0,YC(o,t,Nu.weight),Ri(t.state,n,o,-Nu.grudge)),!0)}function KC(n,t){if(!n.carrying)return!1;let{intent:e}=n;return n.activity="feed-anemone",e.feeding=!0,e.aim.copy(Me),e.aim.y+=wv.height,e.pace=1,Ie(n,wv.reach)&&(n.carrying.eaten=!0,ey(t.state)),!0}function $C(n,t){let e=null,i=1/0;for(let s of t.food.pieces){if(s.delay>0||s.eaten||s.carrier||s.shunnedBy.includes(n)||!n.habits.wantsFlake(n,s,t))continue;let r=s.spot.distanceTo(n.position);r<i&&(e=s,i=r)}return e}function JC(n,t){let{position:e,length:i}=n;if(n.kind.swims){if(t.spot.distanceTo(lu(n,qC))<Du.mouth)return!0;let r=n.quarry===t&&n.quarryFor>Du.awkwardAfter,o=Du.fixed+i*Du.lengths;return r&&t.spot.distanceTo(e)<o}return Math.hypot(t.spot.x-e.x,t.spot.z-e.z)<Sv.across&&t.spot.y-e.y<Sv.up}function QC(n,t,e){return n.kind.swims?(n.quarryFor=n.quarry===t?n.quarryFor+e:0,n.quarry=t,n.blocked||n.quarryFor>bv.swimmer):n.motion.stuckFor>bv.walker}function tI(n,t){if(!n.kind.hosted||n.mind.needs.fullness<=WC||!ty(t.state))return!1;for(let e of t.animals)if(e.carrying)return!1;return!0}function eI(n,t){let{memory:e}=n.mind;e.trust=Tt(e.trust+Ev.trust,0,1),ri(n,"bold",Ev.bold);let i=Math.round(t.state.hour*2)/2,s=e.keeperHours.includes(i),r=xn.mealTimes.some(o=>Math.abs(o-i)<GC);s||r||(e.keeperHours.unshift(i),e.keeperHours.length=Math.min(e.keeperHours.length,Dp))}function nI(n,t,e){let{memory:i}=n.mind,s=t.source==="keeper",r={x:t.origin.x,z:t.origin.z};s?i.keeperSpot=r:i.feederSpot=r,e.time-n.lastMealAt>VC&&(i.meals+=1,s&&eI(n,e)),n.lastMealAt=e.time}function iI(n,t,e){if(n.intent.outing&&(n.bitesThisOuting+=1),tI(n,e)){n.carrying=t,t.carrier=n;return}t.eaten=!0,n.chewing=tm.chewTime,zo(n,tm.fullness),Sc(n,tm.calm),nI(n,t,e)}function sI(n,t){let{intent:e,position:i,forward:s}=n;Ii(n,t);let{gaze:r,aim:o}=e,a=Math.hypot(r.x,r.z);a>XC?Ho.set(r.x/a,0,r.z/a):Ho.set(s.x,0,s.z).normalize();let c=$p(r);Ho.multiplyScalar(Math.cos(c)).setY(Math.sin(c)),o.copy(t).addScaledVector(Ho,-n.length*Mp)}function rI(n,t,e){if(!em(n))return!1;let i=$C(n,t);if(!i)return!1;let{intent:s,kind:r}=n;return n.activity="food",s.feeding=!0,r.swims?sI(n,i.spot):s.aim.copy(i.spot),s.pace=r.swims?Mv.swimmer:Mv.walker,s.picking=!r.swims,s.outing=r.hosted&&!gc(i.spot),JC(n,i)?iI(n,i,t):QC(n,i,e)&&i.shunnedBy.push(n),!0}function Tv(n,t,e){return jC(n,t,e)||ZC(n,t,e)||KC(n,t)||rI(n,t,e)}var li=.1,oI=.025,Av=.07,Ou=Object.freeze({across:.17,up:.3}),aI=8,cI=Object.freeze([Object.freeze([1,0]),Object.freeze([0,1]),Object.freeze([1,1]),Object.freeze([1,-1])]),Uu=-1,Rv=new b;function Cv(n,t){let e=[],i=new Map;function s(_,m,p,x,T){let M=Math.hypot(x-_,T-p),E=Math.max(1,Math.ceil(M/oI)),S=(x-_)/Math.max(M,1e-9),R=(T-p)/Math.max(M,1e-9),y=m;for(let A=1;A<=E;A++){let C=A/E;if(y=t(_+(x-_)*C,y,p+(T-p)*C,S,R),y===null)return null}return y}function r(_,m,p){let x=`${_},${m}`,T=i.get(x);T||i.set(x,T=[]);for(let E of T)if(Math.abs(E.y-p)<Av)return E;let M={index:e.length,i:_,k:m,x:_*li,y:p,z:m*li,links:[]};return T.push(M),e.push(M),M}function o(_,m,p){let x=(_.i+m)*li,T=(_.k+p)*li;if(_.links.some(({i:R,k:y})=>R===_.i+m&&y===_.k+p))return;let M=s(_.x,_.y,_.z,x,T);if(M===null)return;let E=s(x,M,T,_.x,_.z);if(E===null||Math.abs(E-_.y)>Av)return;let S=r(_.i+m,_.k+p,M);_.links.push(S),S.links.push(_)}let a=Math.round(n.x/li),c=Math.round(n.z/li);r(a,c,s(n.x,n.y,n.z,a*li,c*li)??n.y);for(let _=0;_<e.length;_++)for(let[m,p]of cI)o(e[_],m,p),o(e[_],-m,-p);let l=new Int16Array(e.length),h=[],f=[];function u({x:_,y:m,z:p}){let x=Math.ceil(Ou.across/li),T=Math.round(_/li),M=Math.round(p/li),E=null,S=1/0;for(let R=-x;R<=x;R++)for(let y=-x;y<=x;y++)for(let A of i.get(`${T+R},${M+y}`)??[]){let C=Math.hypot(A.x-_,A.z-p),P=Math.abs(A.y-m);C>Ou.across||P>Ou.up||C+P>=S||(S=C+P,E=A)}return E}function d(_,m){l.fill(Uu),l[_.index]=0,h.length=0,h.push(_);for(let p=0;p<h.length&&l[m.index]===Uu;p++){let x=l[h[p].index]+1;for(let T of h[p].links)l[T.index]===Uu&&(l[T.index]=x,h.push(T))}return l[m.index]!==Uu}function g(_,m){let p=s(_.x,_.y,_.z,m.x,m.z);return p!==null&&Math.abs(p-m.y)<Ou.up}return{size:e.length,isWalkClear:g,serves:_=>u(_)!==null,findWay(_,m,p){let x=u(m),T=u(_);if(!x||!T)return!1;if(T===x)return p.copy(m),!0;if(!d(x,T))return!1;f.length=0;for(let E=T;E!==x;){let S=l[E.index]-1;E=E.links.find(R=>l[R.index]===S),f.push(E)}let M=Math.max(1,Math.ceil(f.length/aI));for(let E=f.length-1;E>0;E-=M)if(g(_,Rv.set(f[E].x,f[E].y,f[E].z)))return p.copy(Rv),!0;return p.set(f[0].x,f[0].y,f[0].z),!0}}}var lI=.03,hI=Object.freeze([.06,.14,.24]),uI=.014,fI=3,Iv=Object.freeze({reach:.38,room:.02}),dI=.012,Pv=Object.freeze([0,.6,-.6,1.2,-1.2,1.9,-1.9]),pI=.5,nm=Object.freeze({slowest:.55,swing:.45,rate:1.3}),mI=.15,gI=.04,_I=1,xI=4,im=Object.freeze({checkEvery:.5,aimShift:.1,reached:.04}),yI=.3,sm=Object.freeze({rate:12,slack:.045}),Ac=Object.freeze({room:.03,most:.1,rate:7}),Lv=Object.freeze({distance:.15,pace:.2}),Vo=Object.freeze({ringStep:.06,radius:.6,points:12,maxClimb:.4}),Go=Object.freeze({probes:8,radius:.05,tolerance:.06,enough:6}),vI=.2,MI=.015,Nv=Object.freeze({gain:3,ease:10}),zu=Object.freeze({rate:4,reach:.4,steepest:1.1}),es=new b,Fu=new b,Dv=new b,Ov=new b,Uv=new b,Fv=n=>n-Ht*Math.round(n/Ht);function Bv(n){return Hu.has(n.species)||SI(n),{yaw:n.role.heading,yawRate:0,ground:n.position.y,height:n.position.y,lift:0,detour:0,way:{isOpen:!0,point:new b,aim:new b,checkIn:0},stuckFor:0,passed:new b(1/0,0,0),backingOut:!1,wayOut:new b}}function Er(n,t,e){for(let i of hI)if(oe(n,e+i,t)>uI)return Si(n,t,e+i);return null}function zv(n,t,e){let{motion:i,intent:s,position:r,velocity:o}=n,a=n.withdrawn>mI,c=Math.hypot(s.aim.x-r.x,s.aim.z-r.z),l=c>lI&&s.pace>0&&!a&&!i.backingOut,h=!1;if(l){bI(n,e),es.set(i.way.point.x-r.x,0,i.way.point.z-r.z);let d=es.length();if(i.way.isOpen&&d>1e-4){es.divideScalar(d);let g=n.kind.stride*s.pace*EI(n,t.time);h=wI(n,t.random,Math.min(d,g*e),e)}}let f=c>Lv.distance&&s.pace>Lv.pace&&!a&&!i.backingOut,u=r.distanceTo(i.passed)>gI;u&&i.passed.copy(r),i.stuckFor=f&&!u?i.stuckFor+e:0,n.blocked=i.stuckFor>_I,i.stuckFor>xI&&(i.stuckFor=0,i.backingOut=TI(n,i.wayOut)),i.backingOut&&(h=RI(n,e)),h||o.multiplyScalar(.8),CI(n,e),PI(n,e),LI(n,h,e)}var Hu=new Map;function SI(n){let t=(e,i,s,r,o)=>{if(Math.abs(e)>si.x||Math.abs(s)>si.z||Mn(e,s))return null;let a=Er(e,s,i);return a===null||Math.abs(a-i)>n.kind.stepUp||ku(n,e,a,s,r,o)<0?null:a};Hu.set(n.species,Cv(n.position,t))}function Vu({species:n},t){return Hu.get(n).serves(t)}function bI(n,t){let{intent:e,position:i,species:s}=n,{way:r}=n.motion;r.checkIn-=t;let o=r.aim.distanceTo(e.aim);o>yI&&(n.motion.stuckFor=0);let a=Math.hypot(r.point.x-i.x,r.point.z-i.z)<im.reached;if(r.checkIn>0&&o<im.aimShift&&!a)return;r.checkIn=im.checkEvery,r.aim.copy(e.aim);let c=Hu.get(s);r.isOpen=!0,c.isWalkClear(i,e.aim)?r.point.copy(e.aim):r.isOpen=c.findWay(i,e.aim,r.point)}function EI(n,t){return n.kind.lurches?nm.slowest+nm.swing*Math.max(0,Math.sin(t*nm.rate)):1}function wI(n,t,e,i){let{motion:s,position:r,velocity:o,up:a}=n,{ground:c}=s,l=n.kind.stepUp+e*fI,h=Mn(r.x,r.z),f=ku(n,r.x,c,r.z,es.x,es.z);for(let u=-1;u<Pv.length;u++){let d=u<0?s.detour:Pv[u],g=Math.cos(d),_=Math.sin(d),m=es.x*g-es.z*_,p=es.x*_+es.z*g,x=Tt(r.x+m*e,-si.x,si.x),T=Tt(r.z+p*e,-si.z,si.z),M=Er(x,T,c);if(M===null||Math.abs(M-c)>l||Mn(x,T)&&!h)continue;let E=ku(n,x,M,T,m,p);if(E<-dI&&E<=f)continue;o.set(x-r.x,0,T-r.z).divideScalar(i),o.y=-(o.x*a.x+o.z*a.z)/a.y;let S=Math.hypot(o.x,o.z);return o.multiplyScalar(S/Math.max(o.length(),1e-9)),r.x+=o.x*i,r.z+=o.z*i,s.detour=t.chance(pI*i)?0:d,!0}return!1}function ku({kind:n,length:t},e,i,s,r,o){let a=oe(e,i+n.carriage,s)-n.girth,c=t*Iv.reach,l=e+r*c,h=s+o*c,f=Er(l,h,i);if(f===null)return-1/0;let u=zu.steepest*c,d=i+Tt(f-i,-u,u)+n.carriage;return Math.min(a,oe(l,d,h)-Iv.room)}function TI(n,t){let{intent:e,position:i,forward:s}=n;for(let r=Vo.ringStep;r<Vo.radius;r+=Vo.ringStep){let o=1/0;for(let a=0;a<Vo.points;a++){let c=a/Vo.points*Ht,l=Tt(i.x+Math.cos(c)*r,-si.x,si.x),h=Tt(i.z+Math.sin(c)*r,-si.z,si.z),f=Er(l,h,i.y+.1);if(f===null||Math.abs(f-i.y)>Vo.maxClimb||Mn(l,h)||!AI(l,f,h)||ku(n,l,f,h,s.x,s.z)<0)continue;let u=Math.hypot(l-e.aim.x,h-e.aim.z)+r;u<o&&(o=u,t.set(l,f,h))}if(o<1/0)return!0}return!1}function AI(n,t,e){let i=0;for(let s=0;s<Go.probes;s++){let r=s/Go.probes*Ht,o=Er(n+Math.cos(r)*Go.radius,e+Math.sin(r)*Go.radius,t);o!==null&&Math.abs(o-t)<Go.tolerance&&i++}return i>=Go.enough}function RI(n,t){let{motion:e,position:i,velocity:s}=n;Fu.copy(e.wayOut).sub(i);let r=Fu.length();if(r<MI)return e.backingOut=!1,!1;let o=Math.min(r,vI*t);return s.copy(Fu).setLength(o/t),i.addScaledVector(Fu,o/r),!0}function CI(n,t){let{motion:e,position:i}=n;if(e.backingOut){e.ground=i.y,e.height=i.y,e.lift=0;return}let s=Er(i.x,i.z,e.ground);s!==null&&(e.ground=s);let r=lt(e.height,e.ground,jt(sm.rate,t));e.height=Tt(r,e.ground-sm.slack,e.ground+sm.slack),e.lift=lt(e.lift,II(n),jt(Ac.rate,t)),i.y=e.height+e.lift}function II({motion:n,position:t,forward:e,up:i,length:s,kind:r}){let o=0;for(let[a,c]of r.spine){let l=t.x+e.x*a*s+i.x*c,h=n.height+e.y*a*s+i.y*c,f=t.z+e.z*a*s+i.z*c,u=Ac.room-oe(l,h,f);u>o&&oe(l,h+Ac.most,f)>Ac.room&&(o=u)}return Math.min(o,Ac.most)}function Bu({motion:{ground:n},position:t},e,i,s){let r=Er(t.x+e*s,t.z+i*s,n),o=zu.steepest*s;return r===null?0:Tt(r-n,-o,o)}function PI(n,t){let{motion:e,up:i,length:s}=n,r=s*zu.reach,o=Math.sin(e.yaw),a=Math.cos(e.yaw),c=Bu(n,o,a,r)-Bu(n,-o,-a,r),l=Bu(n,a,-o,r)-Bu(n,-a,o,r);Dv.set(o,c/(2*r),a),Ov.set(a,l/(2*r),-o),Uv.crossVectors(Dv,Ov).normalize(),i.lerp(Uv,jt(zu.rate,t)).normalize()}function LI(n,t,e){let{motion:i,intent:s,velocity:r,forward:o,up:a}=n,c=i.yaw;t&&Math.hypot(r.x,r.z)>1e-6?c=Math.atan2(r.x,r.z):s.gazing&&(c=Math.atan2(s.gaze.x,s.gaze.z));let l=n.kind.turnRate,h=Tt(Fv(c-i.yaw)*Nv.gain,-l,l);i.yawRate=lt(i.yawRate,h,jt(Nv.ease,e)),i.yaw=Fv(i.yaw+i.yawRate*e),o.set(Math.sin(i.yaw),0,Math.cos(i.yaw)),o.addScaledVector(a,-o.dot(a)).normalize()}var NI=30,DI=2,rm=Object.freeze({shortest:60,longest:150,travelTime:20}),kv=Object.freeze({far:.8,pace:.9}),OI=2,Rc=Object.freeze({z:Mt.halfDepth-.38,spread:1.2,low:1.9,high:3.2}),Gu=Object.freeze({height:3.9,sway:.45,bob:.12,seconds:14}),Wu=Object.freeze({maxX:1.6,minZ:-1,maxZ:1.2}),UI=2,FI=35,Wo=Object.freeze({patience:26,reach:.75,enough:8,worthIt:4,bond:.02,calm:10}),BI=.5,Hv=ou+.8,Cc=Object.freeze({bond:.012,closeEnough:1.2,rockClearance:.15,distance:.6}),om=new b;function wr(n){return n.goal!==null&&n.goal.kind==="nap"}function Li(n,t){if(n.mind.needs.rest>=NI)return!1;let e=0;for(let i of t.animals)wr(i)&&e++;return e<DI}function Ni(n,t,e,i){let{needs:s}=n.mind,r=t.random.range(rm.shortest,rm.longest),o=(Ai-s.rest)/r,a=n.kind.swims?Ie:oi,c=!1,l=0;return Se("nap",r+rm.travelTime,h=>{let{intent:f}=n;return e(f),c=a(n,c?i*OI:i),c?(f.resting=!0,s.rest=Math.min(Ai,s.rest+o*h),l+=h,l>=r):(f.pace>0&&!a(n,kv.far)&&(f.pace=kv.pace),!1)})}function Xo(n,t){let{random:e}=t,i=e.range(-Rc.spread,Rc.spread),s=e.range(Rc.low,Rc.high);return Se("keeper",e.range(7,12),()=>{let{intent:r,position:o}=n;r.aim.set(i+Math.sin(t.time*.7)*.12,s+Math.sin(t.time*1.1)*.06,Rc.z),r.pace=Ie(n,.5)?.3:.9,Ie(n,.4)&&$i(n,o.x*.4,0,1)})}function Tr(n,t){let{memory:e}=n.mind,{hour:i}=t.state;return e.meals<=UI?null:e.feederSpot&&Lp(xn.mealTimes,i)?e.feederSpot:e.keeperSpot&&Lp(e.keeperHours,i)?e.keeperSpot:null}function qo(n,t,e=Gu.height,i=null){let s=Tr(n,t)??n.position,r=Tt(s.x,-Wu.maxX,Wu.maxX),o=Tt(s.z,Wu.minZ,Wu.maxZ),a=n.index*2.4;return Se("wait",Gu.seconds,()=>{let{intent:c}=n;c.aim.set(r+Math.sin(t.time*.5+a)*Gu.sway,e+Math.sin(t.time*.8+a)*Gu.bob,o),i&&c.aim.sub(i.center).clampLength(0,i.radius).add(i.center),c.pace=Ie(n,.4)?.4:.9})}function Xu(n){for(let t of n.animals)if(t.goal!==null&&t.goal.kind==="cleaning")return t;return null}function Yo(n){let{shrimp:t}=n.cast,e=t.goal!==null&&t.goal.kind==="work"&&t.intent.display,i=n.time-n.station.lastVisit>FI;return e&&i&&Xu(n)===null}function jo(n,t){let{shrimp:e}=t.cast,i=Vx(n.length,new b),s=0;return t.station.lastVisit=t.time,Se("cleaning",Wo.patience,r=>{let{intent:o,position:a}=n;return o.aim.copy(i),o.pace=Ie(n,.4)?.35:.85,Ie(n,.3)?(o.posing=!0,e.goal!==null&&e.goal.client===n&&e.position.distanceTo(a)<Wo.reach&&(s+=r),s>Wo.enough):!1},()=>{s<=Wo.worthIt||(Ri(t.state,n,e,Wo.bond),Sc(n,Wo.calm),ri(e,"social",.001))})}function qu(n,t,e){let{position:i}=n;return Mn(t.spot.x,t.spot.z)||Math.abs(t.spot.y-i.y)>BI?!1:t.spot.distanceTo(i)<e&&Vu(n,t.spot)}function zI(n){om.copy(n).sub(Me),!(om.length()>=Hv)&&n.copy(Me).add(om.setLength(Hv))}function Yu(n,t,e){let{random:i}=t,s=new b(i.range(-.5,.5),i.range(.05,.35),i.range(.2,.6)).clampLength(Cc.distance,1/0);return Se("social",i.range(6,11),()=>{let{intent:r}=n;r.aim.copy(e.position).add(s),oe(r.aim.x,r.aim.y,r.aim.z)<Cc.rockClearance&&(r.aim.copy(n.position).sub(e.position).setLength(Cc.distance),r.aim.add(e.position)),n.kind.hosted||zI(r.aim),r.pace=Ie(n,.4)?.35:.75,Ie(n,.6)&&Ii(n,e.position)},()=>{n.position.distanceTo(e.position)<Cc.closeEnough&&Ri(t.state,n,e,Cc.bond)})}var Vv=Object.freeze({female:Object.freeze(new b(.2,.1,-.12)),male:Object.freeze(new b(-.28,.16,.24))}),Zo=Object.freeze({halfX:.42,minY:.05,maxY:.3,minZ:-.32,maxZ:.44}),kI=.62,HI=6,Ic=Object.freeze({radius:.68,height:.42,swell:.16,turnRate:.6}),VI=.8,Pc=Object.freeze({aside:.42,behind:.12,above:.08}),am=Object.freeze({aside:.46,above:.02}),GI=.7,jv=Object.freeze(new b(0,.35,0).add(Me)),Zv=3,Gv=Object.freeze({swimmer:1,walker:.85}),Wv=Object.freeze({swimmer:.4,walker:.05}),Xv=Object.freeze({female:1.2,male:.7}),WI=1.8,Ko=new b,ju=new b,$o=(n,t)=>n===t.cast.clownFemale,Jo=(n,t)=>$o(n,t)?t.cast.clownMale:t.cast.clownFemale,cm=(n,t)=>$o(n,t)?Vv.female:Vv.male,Lc=n=>gc(n.position),Zu=n=>n.intent.outing||!Lc(n);function XI(n,t){let e=Jo(n,t);return Lc(n)&&!Zu(e)&&!wr(e)}function qI(n,t){let e=Jo(n,t);return Zu(e)?!1:em(e)&&e.startled<=0?n.wasOut?n.bitesThisOuting<Zv:t.state.turn===n.id:!0}function Ku(n,t){let{run:e}=t;return t.run=i=>(n.intent.outing=!0,n.bitesThisOuting>=Zv?Rp:e(i)),t}function Kv(n){n.sub(Me).clampLength(0,VI).add(Me)}function YI(n,t,e,i){let{random:s}=t,r=Jo(n,t),o=-1/0;for(let a=0;a<HI&&o<kI;a++){ju.set(s.range(-Zo.halfX,Zo.halfX),s.range(Zo.minY,Zo.maxY)+e,s.range(Zo.minZ,Zo.maxZ)),Ko.copy(Me).add(ju).sub(r.position);let c=wr(r)?Math.min(Ko.length(),ju.distanceTo(cm(r,t))):Ko.length();c<=o||(o=c,i.copy(ju))}}function jI(n,t){let{random:e}=t,i=$o(n,t)?0:.06,s=new b,r=0;return Se("home",e.range(8,15),o=>{let{intent:a}=n;a.aim.copy(Me).add(s),a.pace=.55,a.hovering=!0,r-=o,!(r>0&&!Ie(n,.1))&&(r=e.range(1.2,3),YI(n,t,i,s))})}function ZI(n,t){let{random:e}=t,i=e.chance(.5)?1:-1,s=e.range(0,6);return Se("guard",e.range(9,14),r=>{let{intent:o}=n;s+=r*Ic.turnRate*i,o.aim.set(Me.x+Math.cos(s)*Ic.radius,Me.y+Ic.height+Math.sin(s*2)*Ic.swell,Me.z+Math.sin(s)*Ic.radius),o.pace=.8})}function KI(n,t){let e=Jo(n,t),i=t.random.chance(.5)?Pc.aside:-Pc.aside;return Se("social",t.random.range(8,13),()=>{let{intent:s}=n,{forward:r}=e;s.aim.copy(e.position),s.aim.x+=r.z*i-r.x*Pc.behind,s.aim.y+=Pc.above,s.aim.z+=-r.x*i-r.z*Pc.behind,Kv(s.aim),s.pace=.9},()=>Ri(t.state,n,e,.004))}function $I(n,t){let e=Jo(n,t);Ko.copy(n.position).sub(e.position);let s=Ko.x*e.forward.z-Ko.z*e.forward.x>0?am.aside:-am.aside;return Se("social",t.random.range(4,6),()=>{let{intent:r}=n;r.aim.copy(e.position),r.aim.x+=e.forward.z*s,r.aim.y+=am.above,r.aim.z-=e.forward.x*s,Kv(r.aim),r.pace=.7,Ie(n,.35)&&(r.display=!0,Ii(n,e.position))},()=>Ri(t.state,n,e,.005))}function JI(n,t){let e=[Ls(n,t,bc(.3,.5,1.5,2.2,4.1),new b),Ls(n,t,bc(-.2,.6,1.3,1.7,3.9),new b),jv],i=0,s=Se("explore",24,()=>{let{intent:r}=n;return r.aim.copy(e[i]),r.pace=.85,Ie(n,.22)&&i++,i===e.length},()=>ri(n,"curious",.001));return Ku(n,s)}function QI(n){return Se("return",12,()=>{let{intent:t}=n;return t.aim.copy(jv),t.pace=1.2,Ie(n,GI)})}function tP(n,t){let e=cm(n,t);return Ni(n,t,s=>{s.aim.copy(Me).add(e),s.pace=.3,s.hovering=!0},.25)}var eP=(n,t)=>Ku(n,jo(n,t)),nP=(n,t)=>Ku(n,Xo(n,t)),iP=(n,t)=>Ku(n,qo(n,t));function sP(n,t){let{traits:e,needs:i,memory:s}=n.mind,r=Jo(n,t);if(!Lc(n))return QI(n);if(Li(n,t)&&!wr(r)&&!Zu(r))return tP(n,t);let o=[[jI,3],[ZI,$o(n,t)?3.4:1.3],[KI,1.2+e.social]];if($o(n,t)||o.push([$I,.8]),XI(n,t)){let a=pt(50,85,i.calm);t.state.turn===n.id&&o.push([JI,(1.6+e.curious*2.4)*a]),Yo(t)&&o.push([eP,.35]),s.trust>.4&&o.push([nP,s.trust*.9*a]),Tr(n,t)&&o.push([iP,9])}return Ci(n,t,o)}function rP(n,t,e){return e.copy(Me).add(cm(n,t))}function oP(n,t,e){return gc(t.spot)||qI(n,e)}var $v=Object.freeze({plan:sP,refuge:rP,wantsFlake:oP});function qv(n,t,e){let i=Zu(n);n.wasOut&&!i&&(e.turn=t.id,n.bitesThisOuting=0),n.wasOut=i;let s=n.intent.outing||n.startled>0||n.chase.target!==null,r=!Lc(n)&&!s,o=n.goal!==null&&(n.goal.kind==="return"||wr(n));r&&n.goal!==null&&!o&&du(n)}function Jv(n){let{clownFemale:t,clownMale:e}=n.cast;qv(t,e,n.state),qv(e,t,n.state)}function aP(n){let t=n.kind.swims?Gv.swimmer:Gv.walker;return n.startled<=0&&n.position.distanceTo(Me)<t}function Yv(n,t){if(!(Lc(n)&&!n.intent.outing&&!n.intent.feeding&&!wr(n)&&n.startled<=0&&n.chase.target===null))return;let i=$o(n,t)?Xv.female:Xv.male;for(let s of t.animals){if(s.kind.hosted||!aP(s))continue;let r=s.kind.swims?Wv.swimmer:Wv.walker,o=1.3-Bo(t.state,n,s);if(t.random.chance(r*o*i)){n.chase.target=s,n.chase.timeLeft=WI,n.chase.struck=!1;return}}}function Qv(n){Yv(n.cast.clownFemale,n),Yv(n.cast.clownMale,n)}var Qo=Object.freeze({max:.95,perQuietDay:.006,perTrip:.003,perHourAway:.001}),$u=Object.freeze({height:.42,withConfidence:.75,sway:.16,bob:.06}),lm=Object.freeze({x:-.75,y:.12,z:.55}),Nc=Object.freeze({range:.6,rangeWithConfidence:1.5,low:1.1,high:1.5,highWithConfidence:2.2}),tM=Object.freeze(new b(0,.08,0).add(Sn)),hm=Object.freeze(new b(-.15,0,1)),um=Object.freeze({fixed:1,withConfidence:2.2,whenHungry:.9}),fm=Object.freeze({below:70,starved:40}),cP=2.1,eM=n=>$u.height+n.mind.confidence*$u.withConfidence,nM=n=>Nc.range+n.mind.confidence*Nc.rangeWithConfidence;function lP(n,t){let e=eM(n),i=t.random.range(0,6);return Se("home",t.random.range(11,18),()=>{let{intent:s}=n;s.aim.set(Sn.x+Math.sin(t.time*.35+i)*$u.sway,Sn.y+e+Math.sin(t.time*.9)*$u.bob,Sn.z+.05),s.pace=.5,s.hovering=!0,s.display=!0,Ie(n,.3)&&$i(n,lm.x,lm.y,lm.z)})}function hP(n,t){let{confidence:e}=n.mind,i=Nc.high+e*Nc.highWithConfidence,s=Ls(n,t,bc(Sn.x,Sn.z,nM(n),Nc.low,i),new b),r=new b(Sn.x,Sn.y+eM(n),Sn.z),o=!1;return Se("explore",18,()=>{let{intent:a}=n;return a.aim.copy(o?r:s),a.pace=o?1:.6,a.display=!0,Ie(n,.2)?o?!0:(o=!0,!1):!1},()=>{Is(n,Qo.perTrip,0,Qo.max),ri(n,"bold",.002)})}function uP(n,t){return Ni(n,t,i=>{i.aim.copy(tM),i.pace=.5,i.hovering=!0,Ie(n,.3)&&$i(n,hm.x,hm.y,hm.z)},.2)}var fP=(n,t)=>Yu(n,t,t.cast.gramma);function dP(n,t){let e={center:Sn,radius:nM(n)};return qo(n,t,cP,e)}function pP(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(Li(n,t))return uP(n,t);let o=pt(50,85,i.calm),a=Bo(t.state,n,t.cast.gramma),c=[[lP,3.6-r],[hP,(.7+r*2+e.curious*.6)*o],[fP,a*r*1.6*o]];return r>.4&&Yo(t)&&c.push([jo,.5]),s.trust>.6&&r>.5&&c.push([Xo,.5*o]),Tr(n,t)&&c.push([dP,5]),Ci(n,t,c)}function mP(n,t,e){return e.copy(tM)}function gP(n,t){let{confidence:e,needs:i}=n.mind,s=Tt((fm.below-i.fullness)/(fm.below-fm.starved),0,1),r=um.fixed+e*um.withConfidence+s*um.whenHungry;return t.spot.distanceTo(Sn)<r}function _P(n){Is(n,Qo.perQuietDay,0,Qo.max)}function xP(n,t){Is(n,Qo.perHourAway*t,0,Qo.max)}var iM=Object.freeze({plan:pP,refuge:mP,wantsFlake:gP,newDay:_P,whileAway:xP});var dm=Object.freeze({reach:.18,withConfidence:.4,rate:.9}),sM=3,yP=.02,rM=Object.freeze({fixed:2.6,withConfidence:1.5});function vP(n,t){let e=Mr(n,t,Dn),{position:i,outward:s}=Dn[e],r=dm.reach+n.mind.confidence*dm.withConfidence,o=0;return Se("home",t.random.range(12,20),a=>{let{intent:c}=n;o+=a;let l=Math.max(0,Math.sin(o*dm.rate-1))*r;c.aim.copy(i).addScaledVector(s,l),c.pace=Ie(n,.6)?.5:.85,c.hovering=!0,n.position.distanceTo(i)<.7&&$i(n,s.x,s.y,s.z)},()=>vr(n,e,1))}function MP(n,t){let e=[];for(let s=0;s<sM;s++)e.push(Mr(n,t,Dn));let i=0;return Se("explore",28,()=>{let{intent:s}=n;return s.aim.copy(Dn[e[i]].position),s.pace=.8,s.hovering=Ie(n,.6),Ie(n,.22)?(vr(n,e[i],.4),i++,i===sM):!1},()=>ri(n,"curious",.001))}function SP(n,t){let e=[Ls(n,t,Cp(2.7,4.2),new b),Ls(n,t,Cp(2.4,4.4),new b)],i=0;return Se("explore",18,()=>{let{intent:s}=n;return s.aim.copy(e[i]),s.pace=.75,Ie(n,.22)&&i++,i===e.length},()=>Is(n,.003))}function bP(n){let t="arch",e=0;for(let i in Dn){let s=Mc(n,i);s>e&&(e=s,t=i)}return Dn[t]}function EP(n,t){let e=bP(n);return Ni(n,t,s=>{s.aim.copy(e.position),s.pace=.3,s.hovering=!0},.25)}var wP=(n,t)=>Yu(n,t,t.cast.firefish);function TP(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(Li(n,t))return EP(n,t);let o=pt(50,85,i.calm),a=[[vP,3.4-e.active],[MP,1+e.curious*1.8],[SP,(.5+r*1.8)*o],[wP,.3+Bo(t.state,n,t.cast.firefish)]];return Yo(t)&&a.push([jo,.9]),s.trust>.45&&a.push([Xo,s.trust*.8*o]),Tr(n,t)&&a.push([qo,8]),Ci(n,t,a)}function AP(n,t,e){let i=Dn.arch,s=1/0;for(let r in Dn){let o=Dn[r],a=o.position.distanceTo(n.position)-Mc(n,r)*yP;a<s&&(s=a,i=o)}return e.copy(i.position)}function RP(n,t){let e=rM.fixed+n.mind.confidence*rM.withConfidence;return t.spot.distanceTo(n.position)<e}var oM=Object.freeze({plan:TP,refuge:AP,wantsFlake:RP});var pm=Object.freeze({reached:.12,minLinger:1,maxLinger:4}),CP=.85,aM=Object.freeze({spots:3,tries:12}),cM=2,IP=1.8,Os=Object.freeze({beside:Object.freeze({x:.22,z:.14}),arrived:.05,inspectTime:5,swapAfter:.6,outAfter:1.2}),PP=3;function Ju(n,t,e,i,s,r,o=null,a=null){let{random:c}=t,l=0,h=-1;return Se(e,i,f=>{let{intent:u}=n;return u.picking=r,l===s.length?(u.pace=0,h-=f,h<0):(u.aim.copy(s[l]),u.pace=CP,oi(n,pm.reached)&&(o&&o(l),l++,l===s.length&&(h=c.range(pm.minLinger,pm.maxLinger))),!1)},a)}function lM(n,t){let e=t[0],i=t[t.length-1],{position:s}=n;return s.distanceTo(e)<=s.distanceTo(i)?t:[...t].reverse()}function LP(n,t){let e=new b;for(let i=0;i<aM.tries;i++){let s=t.range(xc.minX,xc.maxX),r=t.range(xc.minZ,xc.maxZ);if(e.set(s,_c.y,r),!Mn(s,r)&&Vu(n,e))return e}return _c}function NP(n,t){let e=[];for(let i=0;i<aM.spots;i++)e.push(LP(n,t.random));return Ju(n,t,"food",40,e,!0,null,()=>zo(n,5))}function DP(n,t){let e=[];for(let r=0;r<cM;r++)e.push(Mr(n,t,yc));let i=e.map(r=>yc[r].position);return Ju(n,t,"explore",40,i,!1,r=>vr(n,e[r],.5))}function OP(n,t){let e=lM(n,Wx);return Ju(n,t,"explore",60,e,!1)}function UP(n,t){let e=lM(n,Xx);return Ju(n,t,"explore",70,e,!1)}function hM(){let n=[];for(let t=0;t<_r.length;t++){let e=_r[t];Mn(e.x+Os.beside.x,e.z+Os.beside.z)||n.push(t)}return n}function FP(n){return Ec(n)-n.shells.wornSince>IP}function BP(n,t){let{shells:e}=t.state,i=t.random.pick(hM()),s=_r[i],r=0,o=0,a=!1;return Se("home",70,c=>{let{intent:l}=n;if(l.aim.set(s.x+Os.beside.x,s.y,s.z+Os.beside.z),l.pace=.95,!oi(n,Os.arrived))return!1;if(l.pace=0,Ii(n,s),r<Os.inspectTime)return r+=c,l.picking=!0,!1;if(l.withdrawn=!0,o+=c,!a&&o>Os.swapAfter){a=!0;let h=e.worn;e.worn=e.spare[i],e.spare[i]=h,e.wornSince=Ec(t.state)}return o>Os.outAfter})}function zP(n,t){return Ni(n,t,i=>{i.pace=0,i.withdrawn=!0},.1)}function kP(n,t){let{traits:e,needs:i}=n.mind;if(Li(n,t))return zP(n,t);let s=(70-i.fullness)*.03,r=[[NP,3+s],[OP,.9],[UP,.7]];return Object.keys(yc).length>=cM&&r.push([DP,1+e.curious*1.4]),FP(t.state)&&hM().length>0&&r.push([BP,14]),Ci(n,t,r)}function HP(n,t){return qu(n,t,PP)}var uM=Object.freeze({plan:kP,wantsFlake:HP});var gm=Object.freeze({arrived:.05,inPlace:.12}),fM=Object.freeze({x:.25,z:1}),ns=Object.freeze({radius:.14,arrived:.05,minPick:1.5,maxPick:3.5}),mm=Object.freeze({seconds:11,near:.5,creep:.15}),VP=1.7,GP=.2;function dM(n,t){let{random:e,station:i}=t;i.perch=(i.perch+1+Math.floor(e.next()*(au.length-1)))%au.length;let s=au[i.perch];return Se("work",e.range(14,24),()=>{let{intent:r}=n;if(r.aim.copy(s),r.pace=oi(n,gm.arrived)?0:.9,!oi(n,gm.inPlace))return!1;r.display=!0,$i(n,fM.x,0,fM.z);let o=Xu(t);return o!==null&&o.intent.posing})}function WP(n,t,e){let i=Se("work",mm.seconds,()=>{let{intent:s}=n;return s.aim.copy(e.position),s.pace=oi(n,mm.near)?mm.creep:1,s.display=!0,s.client=e,Ii(n,e.position),e.goal===null||e.goal.kind!=="cleaning"});return i.client=e,i}function XP(n,t,e){e.set(n.x+t.range(-ns.radius,ns.radius),n.y,n.z+t.range(-ns.radius,ns.radius)),Mn(e.x,e.z)&&e.copy(n)}function qP(n,t){let{random:e}=t,i=Mr(n,t,cu),s=cu[i].position,r=s.clone(),o=e.range(ns.minPick,ns.maxPick),a=0;return Se("food",e.range(14,22),c=>{let{intent:l}=n;l.aim.copy(r),l.pace=.8,l.picking=!0,oi(n,ns.arrived)&&(a+=c,!(a<o)&&(a=0,o=e.range(ns.minPick,ns.maxPick),XP(s,e,r)))},()=>{zo(n,4),vr(n,i,.5)})}function YP(n,t){return Ni(n,t,i=>{i.aim.copy(Gx),i.pace=oi(n,gm.arrived)?0:.6},GP)}function jP(n,t){let{traits:e,needs:i}=n.mind,s=Xu(t);if(s!==null)return s.intent.posing?WP(n,t,s):dM(n,t);if(Li(n,t))return YP(n,t);let r=(70-i.fullness)*.03;return Ci(n,t,[[dM,3+e.social],[qP,1.4+e.active+r]])}function ZP(n,t){return qu(n,t,VP)}var pM=Object.freeze({plan:jP,wantsFlake:ZP});var KP=120,$P=Object.freeze({keeper:20,feeder:18}),JP=24,QP=.42,tL=.12,gM=.2,eL=.05,nL=.16,mM=.25,Qu=Object.freeze({rate:2.3,slide:.06,brake:.3}),iL=.22,sL=1.3,rL=.02,oL=.6,tf=Mt.halfWidth-gM,ef=Mt.halfDepth-gM,_m=new b;function aL(n,t,e,i,s){let r=n.range(0,Ht),o=QP*Math.sqrt(n.next()),a=new b(Tt(t+Math.cos(r)*o,-tf,tf),Mt.waterLevel-eL,Tt(e+Math.sin(r)*o,-ef,ef));return{position:a.clone(),age:0,delay:i,tumble:n.range(0,Ht),lying:0,look:n.next(),spot:a,lastSpot:a.clone(),sinkRate:nL*n.range(1-mM,1+mM),phase:n.range(0,Ht),source:s,origin:Object.freeze({x:t,z:e}),settled:!1,shunnedBy:[],carrier:null,eaten:!1}}function cL(n,t,e){let{spot:i,phase:s}=n,r=Math.sin(n.age*Qu.rate+s),o=iL*Es.flow;i.x+=(Math.sin(e*.5+s)*o+Math.cos(s*3)*r*Qu.slide)*t,i.z+=(Math.cos(e*.6+s)*o+Math.sin(s*3)*r*Qu.slide)*t,i.x=Tt(i.x,-tf,tf),i.z=Tt(i.z,-ef,ef),i.y-=n.sinkRate*(1-Qu.brake*Math.abs(r))*t,n.tumble+=sL*t;let a=Si(i.x,i.z,i.y+.1)+rL;i.y<=a&&(i.y=a,n.settled=!0),lL(n)}function lL(n){let{spot:t}=n;for(let e of Oo){if(Uo(e,t.x,t.y,t.z,0)>=0)continue;_m.copy(t).sub(e.center);let i=(_m.x/e.a)**2+(_m.z/e.c)**2;t.y=e.center.y+e.b*Math.sqrt(Math.max(0,1-i)),n.settled=!0;return}}function hL(n){lu(n.carrier,n.spot)}function _M(n){let t=[];return{pieces:t,isPlentiful:()=>t.length>JP,drop(e,i,s,r){for(let o=0;o<$P[r];o++){let a=(o+n.next())*tL;t.push(aL(n,e,i,s+a,r))}},clear(){t.length=0},remember(){for(let e of t)e.lastSpot.copy(e.spot)},step(e,i){for(let s=t.length-1;s>=0;s--){let r=t[s];if(r.delay>0){r.delay=Math.max(0,r.delay-e);continue}r.age+=e,r.carrier?hL(r):r.settled?r.lying=Math.min(1,r.lying+e/oL):cL(r,e,i),(r.eaten||r.age>KP)&&(r.carrier&&(r.carrier.carrying=null),t.splice(s,1))}},refreshView(e){for(let i of t)i.position.lerpVectors(i.lastSpot,i.spot,e)}}}var uL=1,xM=6,fL=.006,yM=n=>n.startled<=0&&n.chase.target===null;function vM(n){let t=n.length,e=new Float32Array(t*t);return function(s,r){for(let o=0;o<t;o++)for(let a=o+1;a<t;a++){let c=n[o],l=n[a];if(!(yM(c)&&yM(l)&&c.position.distanceTo(l.position)<uL))continue;let f=o*t+a;e[f]+=r,!(e[f]<xM)&&(e[f]-=xM,Ri(s,c,l,fL))}}}var dL=Object.freeze({clown:$v,gramma:oM,firefish:iM,shrimp:pM,hermit:uM}),pL=.5,xm=.5,mL=.5,MM=.3,gL=10,SM=Object.freeze({shortest:.5,longest:72}),nf=Object.freeze({fed:80,hungerPerHour:2,hungriest:45,calm:95}),ym=(n,t)=>Number.isFinite(n)?n:t;function bM(n){let t=wy(n)??by(),e=$d(t),i=_M(e),s=ny(t),r=[],o=Ki.map((R,y)=>{let A=Kx(R,y,t.animals[y],dL[R.species]);return A.motion=A.kind.swims?gv(R.heading,y):Bv(A),A}),[a,c,l,h,f,u]=o,d=_r.map((R,y)=>({shell:t.shells.spare[y],position:R.clone()})),g={state:t,random:e,time:0,animals:o,cast:{clownFemale:a,clownMale:c,gramma:l,firefish:h,shrimp:f,hermit:u},food:i,crowd:Gy(o),station:{lastVisit:-1/0,perch:0}},_=vM(o),m=0,p=xm;function x(R){if(Pp(t,dy(R))>0)for(let C of o)C.habits.newDay?.(C);let A=wc(t.day,t.hour);A<=t.mealsServed||(t.mealsServed=A,i.drop(sn.feeder.x,sn.feeder.z,mL,"feeder"),r.push({type:"meal"}))}function T(R,y){uy(R,y),Zx(R),Tv(R,g,y)||fy(R,g,y),R.kind.swims?xv(R,g,y):zv(R,g,y),$x(R,y)}function M(){let R=xn.step;for(let y of o)hu(y);i.remember(),g.time+=R,x(R),s.digest(R);for(let y of o)T(y,R);g.crowd.keepApart();for(let y of o)y.kind.swims&&yv(y,R);Jv(g),p-=R,p<=0&&(p+=xm,_(t,xm),Qv(g)),i.step(R,g.time)}function E(R){for(let y of o)uu(y,R);i.refreshView(R),u.view.shell=t.shells.worn;for(let y=0;y<d.length;y++)d[y].shell=t.shells.spare[y]}function S(R,y,A){let{needs:C,memory:P}=R.mind,N=C.fullness-y*nf.hungerPerHour;C.fullness=A>0?nf.fed:Math.max(nf.hungriest,N),C.calm=nf.calm,P.meals+=A,Tp(R,Ip(y)),R.carrying=null,R.quarry=null,R.habits.whileAway?.(R,y)}return E(1),{animals:o,foods:i.pieces,spareShells:d,anemone:s.view,get time(){return g.time+m},step(R){let y=Number.isFinite(R)&&R>0?R:0;for(m=Math.min(m+y,pL);m>=xn.step;)m-=xn.step,M();E(m/xn.step),s.follow(y,g.time+m)},place(R,{x:y,y:A,z:C,vx:P,vy:N,heading:B}){let L=o.find(F=>F.id===R);L.position.set(y,A,C),L.velocity.set(P,N,0),L.forward.set(B,0,0),_v(L),hu(L),uu(L,1)},get hasPlenty(){return i.isPlentiful()},feed(R){if(i.isPlentiful())return!1;let{x:y,z:A,delay:C}=R??{},P=Mt.halfWidth-MM,N=Mt.halfDepth-MM;return i.drop(Tt(ym(y,sn.bottle.x),-P,P),Tt(ym(A,sn.bottle.z),-N,N),Tt(ym(C,0),0,gL),"keeper"),!0},elapse(R){if(!Number.isFinite(R)||R<SM.shortest)return;let y=Math.min(R,SM.longest);Pp(t,y);let A=wc(t.day,t.hour),C=A-t.mealsServed;t.mealsServed=A,s.digest(Ip(y)),i.clear();for(let P of o)S(P,y,C)},drainEvents(){return r.splice(0)},save(){return Ty(t)}}}var sf=Object.freeze({start:.5,seconds:48}),_L=.6,xL=2.5,yL=["pointerup","touchend","click","keydown"];function EM(n){navigator.audioSession&&(navigator.audioSession.type="playback");let t=new AudioContext;function e(){t.state!=="running"&&t.resume().catch(()=>{})}async function i(){let s=await fetch(n);if(!s.ok)throw new Error(`${n.pathname}: ${s.status}`);let r=t.createBufferSource();r.buffer=await t.decodeAudioData(await s.arrayBuffer()),r.loop=!0,r.loopStart=sf.start,r.loopEnd=sf.start+sf.seconds;let o=t.createGain();o.gain.value=0,o.gain.setTargetAtTime(_L,t.currentTime,xL/3),r.connect(o).connect(t.destination),r.start(0,sf.start)}for(let s of yL)window.addEventListener(s,e);return document.addEventListener("visibilitychange",()=>{document.hidden||e()}),e(),i().catch(s=>console.warn("reef-tank: no sound",s)),t}var wM="reef-tank",vL="reef-tank";function TM(){let n=null,t=!1;function e(){try{return JSON.parse(localStorage.getItem(wM))}catch{return null}}function i(r){let o={at:Date.now(),data:r};try{localStorage.setItem(wM,JSON.stringify(o))}catch{}if(!n||t)return;t=!0;let a=setTimeout(()=>t=!1,15e3);n.set({at:o.at,json:JSON.stringify(r)}).catch(c=>console.warn("reef-tank: cloud save failed",c)).finally(()=>{clearTimeout(a),t=!1})}async function s(){if(!window.claude?.use)return null;try{let[r,o]=await Promise.all([window.claude.use("db"),window.claude.use("user")]),a=r&&o?await o.id():null;if(!a)return null;let c=r.doc(`data/users/${a}/${vL}`),l=await c.get();for(let u=0;u<3&&l.metadata?.fromCache;u++)await new Promise(d=>setTimeout(d,4e3)),l=await c.get();if(l.metadata?.fromCache||(n=c,!l.exists))return null;let{at:h,json:f}=l.data();return{at:h,data:JSON.parse(f)}}catch(r){return console.warn("reef-tank: cloud storage unavailable",r),null}}return{loadLocal:e,save:i,connectCloud:s}}var ML=15,SL=4.5,rf=40,bL=6e4,EL=.6,wL=.05,ta=TM(),AM=n=>(Date.now()-n)/36e5,{opening:Mm}=window;function RM(n){let t=bM(n?.data);return n?.at&&t.elapse(AM(n.at)),t}var CM=ta.loadLocal(),Vn=RM(CM),IM=!1;function PM(){let n=Mm.time();for(let t of Dm)Vn.place(t.id,Om(t,n))}PM();function TL(){try{let n=new URL(import.meta.url);return EM(new URL(`../assets/water.mp3${n.search}`,n))}catch(n){return console.warn("reef-tank: no sound",n),null}}var AL=TL();function RL(n){let t=new URL(import.meta.url);return new URL(`../assets/${n}${t.search}`,t).href}var af=document.getElementById("name"),Us=null;function LM(n){Us=n&&{...n,until:performance.now()+SL*1e3},Us&&(af.textContent=Us.sciName)}function CL([n,t]){let{innerWidth:e,innerHeight:i}=window;return n>-rf&&n<e+rf&&t>-rf&&t<i+rf}function IL(n){Us&&n>Us.until&&(Us=null);let t=Us&&Dc.toScreen(Us.anchor),e=!!t&&CL(t);if(af.classList.toggle("on",e),!e)return;let i=af.offsetWidth/2+12,s=Math.min(Math.max(t[0],i),window.innerWidth-i),r=Math.max(t[1],44);af.style.transform=`translate(${s}px, ${r}px) translate(-50%, -100%)`}var Dc=await Fx(document.getElementById("tank"),()=>Vn,{name:LM,feed(n){IM=!0;let t=Vn.feed(n);return t&&ta.save(Vn.save()),t}},RL);ta.connectCloud().then(n=>{n&&n.at>(CM?.at??0)+bL&&!IM&&(Vn=RM(n),LM(null))});var Sm=EL;function PL(n){Dc.setTime(Mm.time()),PM(),Sm-=n,Sm<=0&&Mm.close()}var bm=performance.now(),vm=0;function NM(n){requestAnimationFrame(NM);let t=(n-bm)/1e3,e=Math.min(t,wL);if(bm=n,!document.hidden){Sm>0?PL(e):Vn.step(e);for(let i of Vn.drainEvents())i.type==="meal"&&Dc.feederTurns();Dc.frame(e,t),IL(n),document.body.classList.add("live"),vm+=e,vm>ML&&(vm=0,ta.save(Vn.save()))}}var of=null;document.addEventListener("visibilitychange",()=>{bm=performance.now(),document.hidden?(of=Date.now(),ta.save(Vn.save())):of!==null&&(Vn.elapse(AM(of)),of=null)});window.addEventListener("pagehide",()=>ta.save(Vn.save()));requestAnimationFrame(NM);window.ready=!0;new URLSearchParams(window.location.search).has("debug")&&(window.reef={scene:Dc,sound:AL,get life(){return Vn}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
