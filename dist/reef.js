var q0=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),Gc=Object.freeze({height:.03,rate:.9});function Z0({from:n,way:t,ease:e},i){let s=Math.exp(-i/e),r=Gc.rate*i+n[0]*4;return{x:n[0]+t*(1-s),y:n[1]+Gc.height*Math.sin(r),z:n[2],vx:t/e*s,vy:Gc.height*Gc.rate*Math.cos(r),heading:Math.sign(t)}}var Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rm=0,Zf=1,Cm=2;var fr=1,Im=2,xo=3,Gi=0,Qe=1,Be=2,Wi=0,yo=1,Ha=2,jf=3,Kf=4,Xl=5;var dr=100,Pm=101,Lm=102,Nm=103,Dm=104,Om=200,Yl=201,Um=202,Fm=203,$f=204,Jf=205,Bm=206,zm=207,km=208,Hm=209,Vm=210,Gm=211,Wm=212,Xm=213,Ym=214,ml=0,gl=1,_l=2,so=3,xl=4,yl=5,vl=6,Sl=7,Qf=0,qm=1,Zm=2,Ci=0,td=1,ed=2,nd=3,id=4,sd=5,rd=6,Va=7,Bf="attached",jm="detached",od=300,Ws=301,pr=302,ql=303,Zl=304,Ga=306,Ei=1e3,ci=1001,Ml=1002,rn=1003,Km=1004;var Wa=1005;var Ue=1006,jl=1007;var Xi=1008;var Sn=1009,ad=1010,cd=1011,vo=1012,Kl=1013,Ii=1014,Jn=1015,Qn=1016,$l=1017,Jl=1018,So=1020,ld=35902,hd=35899,ud=1021,fd=1022,ti=1023,Hi=1026,Xs=1027,Mo=1028,Ql=1029,Yi=1030,th=1031;var eh=1033,Xa=33776,Ya=33777,qa=33778,Za=33779,nh=35840,ih=35841,sh=35842,rh=35843,oh=36196,ah=37492,ch=37496,lh=37488,hh=37489,ja=37490,uh=37491,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,_h=37813,xh=37814,yh=37815,vh=37816,Sh=37817,Mh=37818,bh=37819,Eh=37820,wh=37821,Th=36492,Ah=36494,Rh=36495,Ch=36283,Ih=36284,Ka=36285,Ph=36286;var va=2300,bl=2301,dl=2302,zf=2303,kf=2400,Hf=2401,Vf=2402;var $m=3200;var Lh=0,Jm=1,Pi="",ke="srgb",Sa="srgb-linear",Ma="linear",pe="srgb";var pl=7680;var Qm=519,tg=512,eg=513,ng=514,Nh=515,ig=516,sg=517,Dh=518,rg=519,og=35044;var dd="300 es",bi=2e3,ro=2001;function ES(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ag(){let n=ba("canvas");return n.style.display="block",n}var j0={},oo=null;function pd(...n){let t="THREE."+n.shift();oo?oo("log",t,...n):console.log(t,...n)}function cg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=cg(n);let t="THREE."+n.shift();if(oo)oo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=cg(n);let t="THREE."+n.shift();if(oo)oo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cr(...n){let t=n.join(" ");t in j0||(j0[t]=!0,Gt(...n))}function lg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var hg={[ml]:gl,[_l]:vl,[xl]:Sl,[so]:yl,[gl]:ml,[vl]:_l,[Sl]:xl,[yl]:so},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],K0=1234567,xa=Math.PI/180,ao=180/Math.PI;function mr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function md(n,t){return(n%t+t)%t}function TS(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function AS(n,t,e){return n!==t?(e-n)/(t-n):0}function ya(n,t,e){return(1-e)*n+e*t}function RS(n,t,e,i){return ya(n,t,1-Math.exp(-e*i))}function CS(n,t=1){return t-Math.abs(md(n,t*2)-t)}function IS(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function PS(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function LS(n,t){return n+Math.floor(Math.random()*(t-n+1))}function NS(n,t){return n+Math.random()*(t-n)}function DS(n){return n*(.5-Math.random())}function OS(n){n!==void 0&&(K0=n);let t=K0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function US(n){return n*xa}function FS(n){return n*ao}function BS(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function zS(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function HS(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function no(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function In(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var gd={DEG2RAD:xa,RAD2DEG:ao,generateUUID:mr,clamp:Kt,euclideanModulo:md,mapLinear:TS,inverseLerp:AS,lerp:ya,damp:RS,pingpong:CS,smoothstep:IS,smootherstep:PS,randInt:LS,randFloat:NS,randFloatSpread:DS,seededRandom:OS,degToRad:US,radToDeg:FS,isPowerOfTwo:BS,ceilPowerOfTwo:zS,floorPowerOfTwo:kS,setQuaternionFromProperEuler:HS,normalize:In,denormalize:no},gt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==m){let p=c*f+l*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),T=Math.sin(x);g=Math.sin(g*x)/T,a=Math.sin(a*x)/T,c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+_*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+_*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pf.copy(this).projectOnVector(t),this.sub(pf)}reflect(t){return this.sub(pf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pf=new v,$0=new kt,Zt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],x=s[1],T=s[4],M=s[7],E=s[2],w=s[5],R=s[8];return r[0]=o*_+a*x+c*E,r[3]=o*p+a*T+c*w,r[6]=o*g+a*M+c*R,r[1]=l*_+h*x+u*E,r[4]=l*p+h*T+u*w,r[7]=l*g+h*M+u*R,r[2]=f*_+d*x+m*E,r[5]=f*p+d*T+m*w,r[8]=f*g+d*M+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mf.makeScale(t,e)),this}rotate(t){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mf.makeRotation(-t)),this}translate(t,e){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mf=new Zt,J0=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q0=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function VS(){let n={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sa]:{primaries:t,whitePoint:i,transfer:Ma,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:J0,fromXYZ:Q0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}var se=VS();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vr===void 0&&(Vr=ba("canvas")),Vr.width=t.width,Vr.height=t.height;let s=Vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ba("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},GS=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gf(s[o].image)):r.push(gf(s[o]))}else r=gf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var WS=0,_f=new v,Pn=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ci,s=ci,r=Ue,o=Xi,a=ti,c=Sn,l=n.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WS++}),this.uuid=mr(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(_f).x}get height(){return this.source.getSize(_f).y}get depth(){return this.source.getSize(_f).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=od;Pn.DEFAULT_ANISOTROPY=1;var oe=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(d+1)/2,E=(g+1)/2,w=(h+f)/4,R=(u+_)/4,y=(m+p)/4;return T>M&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=R/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=y/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Pn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new co(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(XS,t,YS)}lookAt(t,e,i){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ls.crossVectors(i,Yn),Ls.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ls.crossVectors(i,Yn)),Ls.normalize(),Wc.crossVectors(Yn,Ls),s[0]=Ls.x,s[4]=Wc.x,s[8]=Yn.x,s[1]=Ls.y,s[5]=Wc.y,s[9]=Yn.y,s[2]=Ls.z,s[6]=Wc.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],x=i[3],T=i[7],M=i[11],E=i[15],w=s[0],R=s[4],y=s[8],A=s[12],C=s[1],P=s[5],N=s[9],F=s[13],L=s[2],z=s[6],j=s[10],X=s[14],Q=s[3],H=s[7],K=s[11],W=s[15];return r[0]=o*w+a*C+c*L+l*Q,r[4]=o*R+a*P+c*z+l*H,r[8]=o*y+a*N+c*j+l*K,r[12]=o*A+a*F+c*X+l*W,r[1]=h*w+u*C+f*L+d*Q,r[5]=h*R+u*P+f*z+d*H,r[9]=h*y+u*N+f*j+d*K,r[13]=h*A+u*F+f*X+d*W,r[2]=m*w+_*C+p*L+g*Q,r[6]=m*R+_*P+p*z+g*H,r[10]=m*y+_*N+p*j+g*K,r[14]=m*A+_*F+p*X+g*W,r[3]=x*w+T*C+M*L+E*Q,r[7]=x*R+T*P+M*z+E*H,r[11]=x*y+T*N+M*j+E*K,r[15]=x*A+T*F+M*X+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=c*d-l*f,T=a*d-l*u,M=a*f-c*u,E=o*d-l*h,w=o*f-c*h,R=o*u-a*h;return e*(_*x-p*T+g*M)-i*(m*x-p*E+g*w)+s*(m*T-_*E+g*R)-r*(m*M-_*w+p*R)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*a-i*o,T=e*c-s*o,M=e*l-r*o,E=i*c-s*a,w=i*l-r*a,R=s*l-r*c,y=h*_-u*m,A=h*p-f*m,C=h*g-d*m,P=u*p-f*_,N=u*g-d*_,F=f*g-d*p,L=x*F-T*N+M*P+E*C-w*A+R*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(a*F-c*N+l*P)*z,t[1]=(s*N-i*F-r*P)*z,t[2]=(_*R-p*w+g*E)*z,t[3]=(f*w-u*R-d*E)*z,t[4]=(c*C-o*F-l*A)*z,t[5]=(e*F-s*C+r*A)*z,t[6]=(p*M-m*R-g*T)*z,t[7]=(h*R-f*M+d*T)*z,t[8]=(o*N-a*C+l*y)*z,t[9]=(i*C-e*N-r*y)*z,t[10]=(m*w-_*M+g*x)*z,t[11]=(u*M-h*w-d*x)*z,t[12]=(a*A-o*P-c*y)*z,t[13]=(e*P-i*A+s*y)*z,t[14]=(_*T-m*E-p*x)*z,t[15]=(h*E-u*T+f*x)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,_=o*h,p=o*u,g=a*u,x=c*l,T=c*h,M=c*u,E=i.x,w=i.y,R=i.z;return s[0]=(1-(_+g))*E,s[1]=(d+M)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+g))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(m+T)*R,s[9]=(p-x)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Gr.set(s[0],s[1],s[2]).length(),a=Gr.set(s[4],s[5],s[6]).length(),c=Gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let l=1/o,h=1/a,u=1/c;return vi.elements[0]*=l,vi.elements[1]*=l,vi.elements[2]*=l,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=bi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===bi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ro)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===bi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ro)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gr=new v,vi=new wt,XS=new v(0,0,0),YS=new v(1,1,1),Ls=new v,Wc=new v,Yn=new v,tm=new wt,em=new kt,Je=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return em.setFromEuler(this),this.setFromQuaternion(em,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qS=0,nm=new v,Wr=new kt,os=new wt,Xc=new v,ua=new v,ZS=new v,jS=new kt,im=new v(1,0,0),sm=new v(0,1,0),rm=new v(0,0,1),om={type:"added"},KS={type:"removed"},Xr={type:"childadded",child:null},xf={type:"childremoved",child:null},on=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qS++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new v,e=new Je,i=new kt,s=new v(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Zt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(im,t)}rotateY(t){return this.rotateOnAxis(sm,t)}rotateZ(t){return this.rotateOnAxis(rm,t)}translateOnAxis(t,e){return nm.copy(t).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(im,t)}translateY(t){return this.translateOnAxis(sm,t)}translateZ(t){return this.translateOnAxis(rm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xc.copy(t):Xc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(ua,Xc,this.up):os.lookAt(Xc,ua,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(os),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(om),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(KS),xf.child=t,this.dispatchEvent(xf),xf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(om),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,ZS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,jS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new v(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ae=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},$S={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($S)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Yc={h:0,s:0,l:0};function yf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=md(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=yf(o,r,t+1/3),this.g=yf(o,r,t),this.b=yf(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=ug[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return se.workingToColorSpace(xn.copy(this),t),Math.round(Kt(xn.r*255,0,255))*65536+Math.round(Kt(xn.g*255,0,255))*256+Math.round(Kt(xn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=ke){se.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(Yc);let i=ya(Ns.h,Yc.h,e),s=ya(Ns.s,Yc.s,e),r=ya(Ns.l,Yc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new tt;tt.NAMES=ug;var wa=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new v,as=new v,vf=new v,cs=new v,Yr=new v,qr=new v,am=new v,Sf=new v,Mf=new v,bf=new v,Ef=new oe,wf=new oe,Tf=new oe,Fs=class n{constructor(t=new v,e=new v,i=new v){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Si.subVectors(s,e),as.subVectors(i,e),vf.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(as),c=Si.dot(vf),l=as.dot(as),h=as.dot(vf),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ef.setScalar(0),wf.setScalar(0),Tf.setScalar(0),Ef.fromBufferAttribute(t,e),wf.fromBufferAttribute(t,i),Tf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ef,r.x),o.addScaledVector(wf,r.y),o.addScaledVector(Tf,r.z),o}static isFrontFacing(t,e,i,s){return Si.subVectors(i,e),as.subVectors(t,e),Si.cross(as).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Si.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),qr.subVectors(r,i),Sf.subVectors(t,i);let c=Yr.dot(Sf),l=qr.dot(Sf);if(c<=0&&l<=0)return e.copy(i);Mf.subVectors(t,s);let h=Yr.dot(Mf),u=qr.dot(Mf);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Yr,o);bf.subVectors(t,r);let d=Yr.dot(bf),m=qr.dot(bf);if(m>=0&&d<=m)return e.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(qr,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return am.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(am,a);let g=1/(p+_+f);return o=_*g,a=f*g,e.copy(i).addScaledVector(Yr,o).addScaledVector(qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new v(1/0,1/0,1/0),e=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qc.copy(i.boundingBox)),qc.applyMatrix4(t.matrixWorld),this.union(qc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fa),Zc.subVectors(this.max,fa),Zr.subVectors(t.a,fa),jr.subVectors(t.b,fa),Kr.subVectors(t.c,fa),Ds.subVectors(jr,Zr),Os.subVectors(Kr,jr),sr.subVectors(Zr,Kr);let e=[0,-Ds.z,Ds.y,0,-Os.z,Os.y,0,-sr.z,sr.y,Ds.z,0,-Ds.x,Os.z,0,-Os.x,sr.z,0,-sr.x,-Ds.y,Ds.x,0,-Os.y,Os.x,0,-sr.y,sr.x,0];return!Af(e,Zr,jr,Kr,Zc)||(e=[1,0,0,0,1,0,0,0,1],!Af(e,Zr,jr,Kr,Zc))?!1:(jc.crossVectors(Ds,Os),e=[jc.x,jc.y,jc.z],Af(e,Zr,jr,Kr,Zc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new v,new v,new v,new v,new v,new v,new v,new v],Mi=new v,qc=new Ti,Zr=new v,jr=new v,Kr=new v,Ds=new v,Os=new v,sr=new v,fa=new v,Zc=new v,jc=new v,rr=new v;function Af(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){rr.fromArray(n,r);let a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=t.dot(rr),l=e.dot(rr),h=i.dot(rr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var us=JS();function JS(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function QS(n){Math.abs(n)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),n=Kt(n,-65504,65504),us.floatView[0]=n;let t=us.uint32View[0],e=t>>23&511;return us.baseTable[e]+((t&8388607)>>us.shiftTable[e])}function tM(n){let t=n>>10;return us.uint32View[0]=us.mantissaTable[us.offsetTable[t]+(n&1023)]+us.exponentTable[t],us.floatView[0]}var Ta=class{static toHalfFloat(t){return QS(t)}static fromHalfFloat(t){return tM(t)}},Xe=new v,Kc=new gt,eM=0,Pe=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=og,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Kc.fromBufferAttribute(this,e),Kc.applyMatrix3(t),this.setXY(e,Kc.x,Kc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=no(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=no(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=no(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=no(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=no(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var lr=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Aa=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},nM=new Ti,da=new v,Rf=new v,Ai=class{constructor(t=new v,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):nM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);let e=da.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(da,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Rf)),this.expandByPoint(da.copy(t.center).sub(Rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},iM=0,ai=new wt,Cf=new on,$r=new v,qn=new Ti,pa=new Ti,sn=new v,ce=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ES(t)?Aa:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return Cf.lookAt(t),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pa.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(qn.min,pa.min),qn.expandByPoint(sn),sn.addVectors(qn.max,pa.max),qn.expandByPoint(sn)):(qn.expandByPoint(pa.min),qn.expandByPoint(pa.max))}qn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&($r.fromBufferAttribute(t,l),sn.add($r)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Pe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new v,c[y]=new v;let l=new v,h=new v,u=new v,f=new gt,d=new gt,m=new gt,_=new v,p=new v;function g(y,A,C){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,C),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,C),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[y].add(_),a[A].add(_),a[C].add(_),c[y].add(p),c[A].add(p),c[C].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,A=x.length;y<A;++y){let C=x[y],P=C.start,N=C.count;for(let F=P,L=P+N;F<L;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new v,M=new v,E=new v,w=new v;function R(y){E.fromBufferAttribute(s,y),w.copy(E);let A=a[y];T.copy(A),T.sub(E.multiplyScalar(E.dot(A))).normalize(),M.crossVectors(w,A);let P=M.dot(c[y])<0?-1:1;o.setXYZW(y,T.x,T.y,T.z,P)}for(let y=0,A=x.length;y<A;++y){let C=x[y],P=C.start,N=C.count;for(let F=P,L=P+N;F<L;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new v,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v,u=new v;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new Pe(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var If=new v,sM=new v,rM=new Zt,Zn=class{constructor(t=new v(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=If.subVectors(i,e).cross(sM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(If),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rM.getNormalMatrix(t),s=this.coplanarPoint(If).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},oM=0,ds=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=yo,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$f,this.blendDst=Jf,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hs=new v,Pf=new v,$c=new v,Jc=new v,ps=class{constructor(t=new v,e=new v(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Pf.copy(t).add(e).multiplyScalar(.5),$c.copy(e).sub(t).normalize(),Jc.copy(this.origin).sub(Pf);let r=t.distanceTo(e)*.5,o=-this.direction.dot($c),a=Jc.dot(this.direction),c=-Jc.dot($c),l=Jc.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pf).addScaledVector($c,f),d}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=i.x-o.x,x=i.y-o.y,T=i.z-o.z,M=Math.abs(c),E=Math.abs(l),w=Math.abs(h),R,y,A,C,P,N,F,L,z,j,X,Q;if(M>=E&&M>=w?(A=c,N=u,z=m,Q=g,c>=0?(R=l,y=h,C=f,P=d,F=_,L=p,j=x,X=T):(R=h,y=l,C=d,P=f,F=p,L=_,j=T,X=x)):E>=w?(A=l,N=f,z=_,Q=x,l>=0?(R=h,y=c,C=d,P=u,F=p,L=m,j=T,X=g):(R=c,y=h,C=u,P=d,F=m,L=p,j=g,X=T)):(A=h,N=d,z=p,Q=T,h>=0?(R=c,y=l,C=u,P=f,F=m,L=_,j=g,X=x):(R=l,y=c,C=f,P=u,F=_,L=m,j=x,X=g)),A===0)return null;let H=R/A,K=y/A,W=1/A,st=C-H*N,at=P-K*N,Ot=F-H*z,it=L-K*z,rt=j-H*Q,B=X-K*Q,q=rt*it-B*Ot,ht=st*B-at*rt,mt=Ot*at-it*st;if(s){if(q<0||ht<0||mt<0)return null}else if((q<0||ht<0||mt<0)&&(q>0||ht>0||mt>0))return null;let ut=q+ht+mt;if(ut===0)return null;let Pt=W*(q*N+ht*z+mt*Q);return(ut>0?Pt<0:Pt>0)?null:this.at(Pt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cm=new wt,or=new ps,Qc=new Ai,lm=new v,tl=new v,el=new v,nl=new v,Lf=new v,il=new v,hm=new v,sl=new v,Ht=class extends on{constructor(t=new ce,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Lf.fromBufferAttribute(u,t),o?il.addScaledVector(Lf,h):il.addScaledVector(Lf.sub(e),h))}e.add(il)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(Qc.containsPoint(or.origin)===!1&&(or.intersectSphere(Qc,lm)===null||or.origin.distanceToSquared(lm)>(t.far-t.near)**2))&&(cm.copy(r).invert(),or.copy(t.ray).applyMatrix4(cm),!(i.boundingBox!==null&&or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),T=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,E=T;M<E;M+=3){let w=a.getX(M),R=a.getX(M+1),y=a.getX(M+2);s=rl(this,g,t,i,l,h,u,w,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);s=rl(this,o,t,i,l,h,u,x,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),T=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,E=T;M<E;M+=3){let w=M,R=M+1,y=M+2;s=rl(this,g,t,i,l,h,u,w,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=p,T=p+1,M=p+2;s=rl(this,o,t,i,l,h,u,x,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function aM(n,t,e,i,s,r,o,a){let c;if(t.side===Qe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Gi,a),c===null)return null;sl.copy(a),sl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(sl);return l<e.near||l>e.far?null:{distance:l,point:sl.clone(),object:n}}function rl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,tl),n.getVertexPosition(c,el),n.getVertexPosition(l,nl);let h=aM(n,t,e,i,tl,el,nl,hm);if(h){let u=new v;Fs.getBarycoord(hm,tl,el,nl,u),s&&(h.uv=Fs.getInterpolatedAttribute(s,a,c,l,u,new gt)),r&&(h.uv1=Fs.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=Fs.getInterpolatedAttribute(o,a,c,l,u,new v),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new v,materialIndex:0};Fs.getNormal(tl,el,nl,f.normal),h.face=f,h.barycoord=u}return h}var ma=new oe,um=new oe,fm=new oe,cM=new oe,dm=new wt,ol=new v,Nf=new Ai,pm=new wt,Df=new ps,Ra=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bf,this.bindMatrix=new wt,this.bindMatrixInverse=new wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ol),this.boundingSphere.expandByPoint(ol)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nf.copy(this.boundingSphere),Nf.applyMatrix4(s),t.ray.intersectsSphere(Nf)!==!1&&(pm.copy(s).invert(),Df.copy(t.ray).applyMatrix4(pm),!(this.boundingBox!==null&&Df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Df)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new oe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;um.fromBufferAttribute(s.attributes.skinIndex,t),fm.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ma.copy(e),e.set(0,0,0,0)):(ma.set(...e,1),e.set(0,0,0)),ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=fm.getComponent(r);if(o!==0){let a=um.getComponent(r);dm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(cM.copy(ma).applyMatrix4(dm),o)}}return e.isVector4&&(e.w=ma.w),e.applyMatrix4(this.bindMatrixInverse)}},fo=class extends on{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends Pn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=rn,h=rn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mm=new wt,lM=new wt,Ca=class n{constructor(t=[],e=[]){this.uuid=mr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:lM;mm.multiplyMatrices(a,e[r]),mm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Vi(e,t,t,ti,Jn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Gt("Skeleton: No bone found with UUID:",r),o=new fo),this.bones.push(o),this.boneInverses.push(new wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Ri=class extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Jr=new wt,gm=new wt,al=[],_m=new Ti,hM=new wt,ga=new Ht,_a=new Ai,un=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jr),_m.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(_m)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Jr),_a.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(_a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jr),gm.multiplyMatrices(i,Jr),ga.matrixWorld=gm,ga.raycast(t,al);for(let o=0,a=al.length;o<a;o++){let c=al[o];c.instanceId=r,c.object=this,e.push(c)}al.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,Mo,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ar=new Ai,uM=new gt(.5,.5),cl=new v,po=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,g-m,E-x).normalize(),s[1].setComponents(l+o,d+h,g+m,E+x).normalize(),s[2].setComponents(l+a,d+u,g+_,E+T).normalize(),s[3].setComponents(l-a,d-u,g-_,E-T).normalize(),i)s[4].setComponents(c,f,p,M).normalize(),s[5].setComponents(l-c,d-f,g-p,E-M).normalize();else if(s[4].setComponents(l-c,d-f,g-p,E-M).normalize(),e===bi)s[5].setComponents(l+c,d+f,g+p,E+M).normalize();else if(e===ro)s[5].setComponents(c,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=uM.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Tl=class extends ds{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xm=new wt,Gf=new ps,ll=new Ai,hl=new v,Ia=class extends on{constructor(t=new ce,e=new Tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;xm.copy(s).invert(),Gf.copy(t.ray).applyMatrix4(xm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let p=l.getX(m);hl.fromBufferAttribute(u,p),ym(hl,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)hl.fromBufferAttribute(u,m),ym(hl,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ym(n,t,e,i,s,r,o){let a=Gf.distanceSqToPoint(n);if(a<e){let c=new v;Gf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pa=class extends Pn{constructor(t=[],e=Ws,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends Pn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bs=class extends Pn{constructor(t,e,i=Ii,s,r,o,a=rn,c=rn,l,h=Hi,u=1){if(h!==Hi&&h!==Xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Al=class extends Bs{constructor(t,e=Ii,i=Ws,s,r,o=rn,a=rn,c,l=Hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class n extends ce{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function m(_,p,g,x,T,M,E,w,R,y,A){let C=M/R,P=E/y,N=M/2,F=E/2,L=w/2,z=R+1,j=y+1,X=0,Q=0,H=new v;for(let K=0;K<j;K++){let W=K*P-F;for(let st=0;st<z;st++){let at=st*C-N;H[_]=at*x,H[p]=W*T,H[g]=L,l.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[g]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(st/R),u.push(1-K/y),X+=1}}for(let K=0;K<y;K++)for(let W=0;W<R;W++){let st=f+W+z*K,at=f+W+z*(K+1),Ot=f+(W+1)+z*(K+1),it=f+(W+1)+z*K;c.push(st,at,it),c.push(at,Ot,it),Q+=6}a.addGroup(d,Q,A),d+=Q,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hr=class n extends ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new v,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class n extends ce{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],p=i/2,g=0;x(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function x(){let M=new v,E=new v,w=0,R=(e-t)/i;for(let y=0;y<=r;y++){let A=[],C=y/r,P=C*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,L=F*c+a,z=Math.sin(L),j=Math.cos(L);E.x=P*z,E.y=-C*i+p,E.z=P*j,u.push(E.x,E.y,E.z),M.set(z,R,j).normalize(),f.push(M.x,M.y,M.z),d.push(F,1-C),A.push(m++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let C=_[A][y],P=_[A+1][y],N=_[A+1][y+1],F=_[A][y+1];(t>0||A!==0)&&(h.push(C,P,F),w+=3),(e>0||A!==r-1)&&(h.push(P,N,F),w+=3)}l.addGroup(g,w,0),g+=w}function T(M){let E=m,w=new gt,R=new v,y=0,A=M===!0?t:e,C=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),m++;let P=m;for(let N=0;N<=s;N++){let L=N/s*c+a,z=Math.cos(L),j=Math.sin(L);R.x=A*j,R.y=p*C,R.z=A*z,u.push(R.x,R.y,R.z),f.push(0,C,0),w.x=z*.5+.5,w.y=j*.5*C+.5,d.push(w.x,w.y),m++}for(let N=0;N<s;N++){let F=E+N,L=P+N;M===!0?h.push(L,L+1,F):h.push(L+1,L,F),y+=3}l.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new v);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new v,s=[],r=[],o=[],a=new v,c=new wt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new v)}r[0]=new v,o[0]=new v;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function fM(n,t){let e=1-n;return e*e*t}function dM(n,t){return 2*(1-n)*n*t}function pM(n,t){return n*n*t}function Of(n,t,e,i){return fM(n,t)+dM(n,e)+pM(n,i)}var Na=class extends Rl{constructor(t=new v,e=new v,i=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new v){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Of(t,s.x,r.x,o.x),Of(t,s.y,r.y,o.y),Of(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var ur=class n extends ce{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new v,f=new gt,d=new v,m=new v,_=new v,p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){let T=i+x*h*s,M=Math.sin(T),E=Math.cos(T);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*M,u.y=t[w].y,u.z=t[w].x*E,o.push(u.x,u.y,u.z),f.x=x/e,f.y=w/(t.length-1),a.push(f.x,f.y);let R=c[3*w+0]*M,y=c[3*w+1],A=c[3*w+0]*E;l.push(R,y,A)}}for(let x=0;x<e;x++)for(let T=0;T<t.length-1;T++){let M=T+x*t.length,E=M,w=M+t.length,R=M+t.length+1,y=M+1;r.push(E,w,y),r.push(R,y,w)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ln=class n extends ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let x=g*f-o;for(let T=0;T<l;T++){let M=T*u-r;m.push(M,-x,0),_.push(0,0,1),p.push(T/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let T=x+l*g,M=x+l*(g+1),E=x+1+l*(g+1),w=x+1+l*g;d.push(T,M,w),d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class n extends ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new v,f=new v,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let x=[],T=g/i,M=o+T*a,E=t*Math.cos(M),w=Math.sqrt(t*t-E*E),R=0;g===0&&o===0?R=.5/e:g===i&&c===Math.PI&&(R=-.5/e);for(let y=0;y<=e;y++){let A=y/e,C=s+A*r;u.x=-w*Math.cos(C),u.y=E,u.z=w*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(A+R,1-T),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let T=h[g][x+1],M=h[g][x],E=h[g+1][x],w=h[g+1][x+1];(g!==0||o>0)&&d.push(T,M,w),(g!==i-1||c<Math.PI)&&d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Da=class n extends ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new v,d=new v,m=new v;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,M=(s+1)*_+p;c.push(g,x,M),c.push(x,T,M)}this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vm(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Mn(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function vm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _d(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var fg={clone:gr,merge:Mn},gM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_M=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gM,this.fragmentShader=_M,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=mM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new v().fromArray(s.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cl=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kn=class extends hi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Il=class extends ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Uf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kf,endingEnd:kf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hf:r=t,a=2*e-i;break;case Vf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Hf:o=t,c=2*i-e;break;case Vf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,x=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,T=(-1-d)*p+(1.5+d)*_+.5*m,M=d*p-d*_;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+x*o[l+E]+T*o[c+E]+M*o[u+E];return r}},Nl=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Dl=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends zs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let _=o[l+m],p=o[c+m],g=d*f+m*2,x=u[g],T=u[g+1],M=t*f+m*2,E=h[M],w=h[M+1],R=yM(i,e,x,E,s);r[m]=dg(R,_,T,w,p)}return r}};function dg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function xM(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function yM(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=dg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=xM(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var $n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Uf(t.settings)&&(i.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case zf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return zf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Uf(this.settings)&&(Sm(this.settings.inTangents,t),Sm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Xt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Xt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&wS(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=bl;var ks=class extends $n{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=va;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Ul.prototype.ValueTypeName="color";var Fl=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};Fl.prototype.ValueTypeName="number";var Bl=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)kt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oa=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends $n{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=va;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends $n{constructor(t,e,i,s){super(t,e,i,s)}};zl.prototype.ValueTypeName="vector";var kl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pg=new kl,Hl=class{constructor(t){this.manager=t!==void 0?t:pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fa=class extends Ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ff=new wt,Mm=new v,bm=new v,Vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mm),bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ff.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ff,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ro||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ff)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ul=new v,fl=new kt,ki=new v,Ba=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ul,fl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ul,fl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,fl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new v,Em=new gt,wm=new gt,yn=class extends Ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,Em,wm),e.subVectors(wm,Em)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mo=class extends Ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wf=class extends Vl{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var to=-90,eo=1,Gl=class extends on{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(to,eo,t,e);s.layers=this.layers,this.add(s);let r=new yn(to,eo,t,e);r.layers=this.layers,this.add(r);let o=new yn(to,eo,t,e);o.layers=this.layers,this.add(o);let a=new yn(to,eo,t,e);a.layers=this.layers,this.add(a);let c=new yn(to,eo,t,e);c.layers=this.layers,this.add(c);let l=new yn(to,eo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wl=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xd="\\[\\]\\.:\\/",vM=new RegExp("["+xd+"]","g"),yd="[^"+xd+"]",SM="[^"+xd.replace("\\.","")+"]",MM=/((?:WC+[\/:])*)/.source.replace("WC",yd),bM=/(WCOD+)?/.source.replace("WCOD",SM),EM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),wM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),TM=new RegExp("^"+MM+bM+EM+wM+"$"),AM=["material","materials","bones","map"],Xf=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vM,"")}static parseTrackName(t){let e=TM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);AM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Xf;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zD=new Float32Array(1);var Tm=new wt,za=class{constructor(t,e,i=0,s=1/0){this.ray=new ps(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tm),this}intersectObject(t,e=!0,i=[]){return Yf(t,this,i,e),i.sort(Am),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Yf(t[s],this,i,e);return i.sort(Am),i}};function Am(n,t){return n.distance-t.distance}function Yf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Yf(r[o],t,e,!0)}}var _o=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qf=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var ka=class extends wi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function vd(n,t,e,i){let s=RM(i);switch(e){case ud:return n*t;case Mo:return n*t/s.components*s.byteLength;case Ql:return n*t/s.components*s.byteLength;case Yi:return n*t*2/s.components*s.byteLength;case th:return n*t*2/s.components*s.byteLength;case fd:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case eh:return n*t*4/s.components*s.byteLength;case Xa:case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qa:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:case rh:return Math.max(n,16)*Math.max(t,8)/4;case nh:case sh:return Math.max(n,8)*Math.max(t,8)/2;case oh:case ah:case lh:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ch:case ja:case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Th:case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ch:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ka:case Ph:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function RM(n){switch(n){case Sn:case ad:return{byteLength:1,components:1};case vo:case cd:case Qn:return{byteLength:2,components:1};case $l:case Jl:return{byteLength:2,components:4};case Ii:case Kl:case Jn:return{byteLength:4,components:1};case ld:case hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ug(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function OM(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var UM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FM=`#ifdef USE_ALPHAHASH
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
#endif`,BM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VM=`#ifdef USE_AOMAP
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
#endif`,GM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WM=`#ifdef USE_BATCHING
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
#endif`,XM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ZM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jM=`#ifdef USE_IRIDESCENCE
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
#endif`,KM=`#ifdef USE_BUMPMAP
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
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,QM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rb=`#define PI 3.141592653589793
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
} // validated`,ob=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ab=`vec3 transformedNormal = objectNormal;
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
#endif`,cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ub=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fb="gl_FragColor = linearToOutputTexel( gl_FragColor );",db=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pb=`#ifdef USE_ENVMAP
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
#endif`,mb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gb=`#ifdef USE_ENVMAP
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
#endif`,_b=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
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
#endif`,yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bb=`#ifdef USE_GRADIENTMAP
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
}`,Eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ab=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ib=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nb=`PhysicalMaterial material;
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
#endif`,Db=`uniform sampler2D dfgLUT;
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
}`,Ob=`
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
#endif`,Ub=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bb=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,zb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yb=`#if defined( USE_POINTS_UV )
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
#endif`,qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`#ifdef USE_MORPHTARGETS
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
#endif`,Qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rE=`#ifdef USE_NORMALMAP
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
#endif`,oE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_E=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SE=`float getShadowMask() {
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
}`,ME=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bE=`#ifdef USE_SKINNING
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
#endif`,EE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wE=`#ifdef USE_SKINNING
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
#endif`,TE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,IE=`#ifdef USE_TRANSMISSION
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
#endif`,PE=`#ifdef USE_TRANSMISSION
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
#endif`,LE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,UE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FE=`uniform sampler2D t2D;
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
}`,BE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VE=`#include <common>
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
}`,GE=`#if DEPTH_PACKING == 3200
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
}`,WE=`#define DISTANCE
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
}`,XE=`#define DISTANCE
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
}`,YE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZE=`uniform float scale;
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
}`,jE=`uniform vec3 diffuse;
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
}`,KE=`#include <common>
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
}`,$E=`uniform vec3 diffuse;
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
}`,JE=`#define LAMBERT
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
}`,QE=`#define LAMBERT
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
}`,tw=`#define MATCAP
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
}`,ew=`#define MATCAP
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
}`,nw=`#define NORMAL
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
}`,iw=`#define NORMAL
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
}`,sw=`#define PHONG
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
}`,rw=`#define PHONG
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
}`,ow=`#define STANDARD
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
}`,aw=`#define STANDARD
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
}`,cw=`#define TOON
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
}`,lw=`#define TOON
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
}`,hw=`uniform float size;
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
}`,uw=`uniform vec3 diffuse;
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
}`,fw=`#include <common>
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
}`,dw=`uniform vec3 color;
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
}`,pw=`uniform float rotation;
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
}`,mw=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:UM,alphahash_pars_fragment:FM,alphamap_fragment:BM,alphamap_pars_fragment:zM,alphatest_fragment:kM,alphatest_pars_fragment:HM,aomap_fragment:VM,aomap_pars_fragment:GM,batching_pars_vertex:WM,batching_vertex:XM,begin_vertex:YM,beginnormal_vertex:qM,bsdfs:ZM,iridescence_fragment:jM,bumpmap_pars_fragment:KM,clipping_planes_fragment:$M,clipping_planes_pars_fragment:JM,clipping_planes_pars_vertex:QM,clipping_planes_vertex:tb,color_fragment:eb,color_pars_fragment:nb,color_pars_vertex:ib,color_vertex:sb,common:rb,cube_uv_reflection_fragment:ob,defaultnormal_vertex:ab,displacementmap_pars_vertex:cb,displacementmap_vertex:lb,emissivemap_fragment:hb,emissivemap_pars_fragment:ub,colorspace_fragment:fb,colorspace_pars_fragment:db,envmap_fragment:pb,envmap_common_pars_fragment:mb,envmap_pars_fragment:gb,envmap_pars_vertex:_b,envmap_physical_pars_fragment:Rb,envmap_vertex:xb,fog_vertex:yb,fog_pars_vertex:vb,fog_fragment:Sb,fog_pars_fragment:Mb,gradientmap_pars_fragment:bb,lightmap_pars_fragment:Eb,lights_lambert_fragment:wb,lights_lambert_pars_fragment:Tb,lights_pars_begin:Ab,lights_toon_fragment:Cb,lights_toon_pars_fragment:Ib,lights_phong_fragment:Pb,lights_phong_pars_fragment:Lb,lights_physical_fragment:Nb,lights_physical_pars_fragment:Db,lights_fragment_begin:Ob,lights_fragment_maps:Ub,lights_fragment_end:Fb,lightprobes_pars_fragment:Bb,logdepthbuf_fragment:zb,logdepthbuf_pars_fragment:kb,logdepthbuf_pars_vertex:Hb,logdepthbuf_vertex:Vb,map_fragment:Gb,map_pars_fragment:Wb,map_particle_fragment:Xb,map_particle_pars_fragment:Yb,metalnessmap_fragment:qb,metalnessmap_pars_fragment:Zb,morphinstance_vertex:jb,morphcolor_vertex:Kb,morphnormal_vertex:$b,morphtarget_pars_vertex:Jb,morphtarget_vertex:Qb,normal_fragment_begin:tE,normal_fragment_maps:eE,normal_pars_fragment:nE,normal_pars_vertex:iE,normal_vertex:sE,normalmap_pars_fragment:rE,clearcoat_normal_fragment_begin:oE,clearcoat_normal_fragment_maps:aE,clearcoat_pars_fragment:cE,iridescence_pars_fragment:lE,opaque_fragment:hE,packing:uE,premultiplied_alpha_fragment:fE,project_vertex:dE,dithering_fragment:pE,dithering_pars_fragment:mE,roughnessmap_fragment:gE,roughnessmap_pars_fragment:_E,shadowmap_pars_fragment:xE,shadowmap_pars_vertex:yE,shadowmap_vertex:vE,shadowmask_pars_fragment:SE,skinbase_vertex:ME,skinning_pars_vertex:bE,skinning_vertex:EE,skinnormal_vertex:wE,specularmap_fragment:TE,specularmap_pars_fragment:AE,tonemapping_fragment:RE,tonemapping_pars_fragment:CE,transmission_fragment:IE,transmission_pars_fragment:PE,uv_pars_fragment:LE,uv_pars_vertex:NE,uv_vertex:DE,worldpos_vertex:OE,background_vert:UE,background_frag:FE,backgroundCube_vert:BE,backgroundCube_frag:zE,cube_vert:kE,cube_frag:HE,depth_vert:VE,depth_frag:GE,distance_vert:WE,distance_frag:XE,equirect_vert:YE,equirect_frag:qE,linedashed_vert:ZE,linedashed_frag:jE,meshbasic_vert:KE,meshbasic_frag:$E,meshlambert_vert:JE,meshlambert_frag:QE,meshmatcap_vert:tw,meshmatcap_frag:ew,meshnormal_vert:nw,meshnormal_frag:iw,meshphong_vert:sw,meshphong_frag:rw,meshphysical_vert:ow,meshphysical_frag:aw,meshtoon_vert:cw,meshtoon_frag:lw,points_vert:hw,points_frag:uw,shadow_vert:fw,shadow_frag:dw,sprite_vert:pw,sprite_frag:mw},bt={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new v},probesMax:{value:new v},probesResolution:{value:new v}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Zi={basic:{uniforms:Mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Mn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Mn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Mn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new tt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Mn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Mn([bt.points,bt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Mn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Mn([bt.common,bt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Mn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Mn([bt.sprite,bt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:Mn([bt.common,bt.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:Mn([bt.lights,bt.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Zi.physical={uniforms:Mn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Oh={r:0,b:0,g:0},gw=new wt,Fg=new Zt;Fg.set(-1,0,0,0,1,0,0,0,1);function _w(n,t,e,i,s,r){let o=new tt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){let M=x.backgroundBlurriness>0;T=t.get(T,M)}return T}function m(x){let T=!1,M=d(x);M===null?p(o,a):M&&M.isColor&&(p(M,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,T){let M=d(T);M&&(M.isCubeTexture||M.mapping===Ga)?(l===void 0&&(l=new Ht(new zn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:gr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gw.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fg),l.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new Ln(2,2),new Fe({name:"BackgroundMaterial",uniforms:gr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,T){x.getRGB(Oh,_d(n)),e.buffers.color.setClear(Oh.r,Oh.g,Oh.b,T,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,T=1){o.set(x),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function xw(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(P,N,F,L,z){let j=!1,X=u(P,L,F,N);r!==X&&(r=X,l(r.object)),j=d(P,L,F,z),j&&m(P,L,F,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(P,N,F,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,N,F,L){let z=L.wireframe===!0,j=i[N.id];j===void 0&&(j={},i[N.id]=j);let X=P.isInstancedMesh===!0?P.id:0,Q=j[X];Q===void 0&&(Q={},j[X]=Q);let H=Q[F.id];H===void 0&&(H={},Q[F.id]=H);let K=H[z];return K===void 0&&(K=f(c()),H[z]=K),K}function f(P){let N=[],F=[],L=[];for(let z=0;z<e;z++)N[z]=0,F[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,N,F,L){let z=r.attributes,j=N.attributes,X=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let W=z[H],st=j[H];if(st===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function m(P,N,F,L){let z={},j=N.attributes,X=0,Q=F.getAttributes();for(let H in Q)if(Q[H].location>=0){let W=j[H];W===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),z[H]=st,X++}r.attributes=z,r.attributesNum=X,r.index=L}function _(){let P=r.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function p(P){g(P,0)}function g(P,N){let F=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;F[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),z[P]!==N&&(n.vertexAttribDivisor(P,N),z[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let F=0,L=N.length;F<L;F++)N[F]!==P[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function T(P,N,F,L,z,j,X){X===!0?n.vertexAttribIPointer(P,N,F,z,j):n.vertexAttribPointer(P,N,F,L,z,j)}function M(P,N,F,L){_();let z=L.attributes,j=F.getAttributes(),X=N.defaultAttributeValues;for(let Q in j){let H=j[Q];if(H.location>=0){let K=z[Q];if(K===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let W=K.normalized,st=K.itemSize,at=t.get(K);if(at===void 0)continue;let Ot=at.buffer,it=at.type,rt=at.bytesPerElement,B=it===n.INT||it===n.UNSIGNED_INT||K.gpuType===Kl;if(K.isInterleavedBufferAttribute){let q=K.data,ht=q.stride,mt=K.offset;if(q.isInstancedInterleavedBuffer){for(let ut=0;ut<H.locationSize;ut++)g(H.location+ut,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let ut=0;ut<H.locationSize;ut++)T(H.location+ut,st/H.locationSize,it,W,ht*rt,(mt+st/H.locationSize*ut)*rt,B)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)g(H.location+q,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<H.locationSize;q++)p(H.location+q);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let q=0;q<H.locationSize;q++)T(H.location+q,st/H.locationSize,it,W,st*rt,st/H.locationSize*q*rt,B)}}else if(X!==void 0){let W=X[Q];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(H.location,W);break;case 3:n.vertexAttrib3fv(H.location,W);break;case 4:n.vertexAttrib4fv(H.location,W);break;default:n.vertexAttrib1fv(H.location,W)}}}}x()}function E(){A();for(let P in i){let N=i[P];for(let F in N){let L=N[F];for(let z in L){let j=L[z];for(let X in j)h(j[X].object),delete j[X];delete L[z]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let F in N){let L=N[F];for(let z in L){let j=L[z];for(let X in j)h(j[X].object),delete j[X];delete L[z]}}delete i[P.id]}function R(P){for(let N in i){let F=i[N];for(let L in F){let z=F[L];if(z[P.id]===void 0)continue;let j=z[P.id];for(let X in j)h(j[X].object),delete j[X];delete z[P.id]}}}function y(P){for(let N in i){let F=i[N],L=P.isInstancedMesh===!0?P.id:0,z=F[L];if(z!==void 0){for(let j in z){let X=z[j];for(let Q in X)h(X[Q].object),delete X[Q];delete z[j]}delete F[L],Object.keys(F).length===0&&delete i[N]}}}function A(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function yw(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vw(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ti&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let y=R===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Sn&&R!==Jn&&!y&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:w}}function Sw(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Zn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,T=x*4,M=g.clippingState||null;c.value=M,M=h(m,f,T,d);for(let E=0;E!==T;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,M=d;T!==_;++T,M+=4)o.copy(u[T]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Eo=4,Mw=6,bw=20,Ew=256,$a=new mo,mg=new tt,Sd=null,Md=0,bd=0,Ed=!1,ww=new v,_r=new v,Fh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ww}=r;Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Sd,Md,bd),this._renderer.xr.enabled=Ed,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Qn,format:ti,colorSpace:Sa,depthBuffer:!1},s=gg(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gg(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Tw(r)),this._blurMaterial=Rw(r,t,e),this._ggxMaterial=Aw(r,t,e)}return s}_compileMaterial(t){let e=new Ht(new ce,t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,i,s,r){let c=new yn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(mg),u.toneMapping=Ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new zn,new vn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,g=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(mg),g=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let E=this._cubeSize;bo(s,M*E,T>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(_,c),u.render(t,c)}u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ws||t.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_g());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;bo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,$a)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=l*1.25,d=u*f,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-Eo?i-m+Eo:0),g=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=m-e,bo(r,p,g,3*_,2*_),s.setRenderTarget(r),s.render(a,$a),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-i,bo(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,$a)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-Eo?s-this._lodMax+Eo:0),f=4*(this._cubeSize-h);bo(e,u,f,3*h,2*h),o.setRenderTarget(e),o.render(c,$a)}};function Tw(n){let t=[],e=[],i=n,s=n-Eo+1+Mw;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,f=6,d=3,m=new Float32Array(d*f*u),_=new Float32Array(d*f*u);for(let g=0;g<u;g++){let x=g%3*2/3-1,T=g>2?0:-1,M=[x,T,0,x+2/3,T,0,x+2/3,T+1,0,x,T,0,x+2/3,T+1,0,x,T+1,0];m.set(M,d*f*g);for(let E=0;E<f;E++){let w=h[E*2]*2-1,R=h[E*2+1]*2-1;g===0?_r.set(1,R,w):g===1?_r.set(-w,1,-R):g===2?_r.set(-w,R,1):g===3?_r.set(-1,R,-w):g===4?_r.set(-w,-1,R):_r.set(w,R,-1),_r.toArray(_,(g*f+E)*d)}}let p=new ce;p.setAttribute("position",new Pe(m,d)),p.setAttribute("outputDirection",new Pe(_,d)),e.push(new Ht(p,null)),i>Eo&&i--}return{lodMeshes:e,sizeLods:t}}function gg(n,t,e){let i=new Bn(n,t,e);return i.texture.mapping=Ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Aw(n,t,e){return new Fe({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ew,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Rw(n,t,e){return new Fe({name:"SphericalGaussianBlur",defines:{SAMPLES:bw,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:kh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function _g(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function xg(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function kh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Bh=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Wi});r.uniforms.tEquirect.value=e;let o=new Ht(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Ue),new Gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function Cw(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ql||d===Zl)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Bh(m.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,m=d===ql||d===Zl,_=d===Ws||d===pr;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Fh(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return m&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new Fh(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===ql?f.mapping=Ws:d===Zl&&(f.mapping=pr),f}function c(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Iw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cr("WebGLRenderer: "+i+" extension not supported."),s}}}function Pw(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,_=0;if(m===void 0)return;if(d!==null){let x=d.array;_=d.version;for(let T=0,M=x.length;T<M;T+=3){let E=x[T+0],w=x[T+1],R=x[T+2];f.push(E,w,w,R,R,E)}}else{let x=m.array;_=m.version;for(let T=0,M=x.length/3-1;T<M;T+=3){let E=T+0,w=T+1,R=T+2;f.push(E,w,w,R,R,E)}}let p=new(m.count>=65535?Aa:lr)(f,1);p.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Lw(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Nw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Xt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dw(n,t,e){let i=new WeakMap,s=new oe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let M=a.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*E*4*u),R=new Ea(w,M,E,u);R.type=Jn,R.needsUpdate=!0;let y=T*4;for(let C=0;C<u;C++){let P=p[C],N=g[C],F=x[C],L=M*E*4*C;for(let z=0;z<P.count;z++){let j=z*y;d===!0&&(s.fromBufferAttribute(P,z),w[L+j+0]=s.x,w[L+j+1]=s.y,w[L+j+2]=s.z,w[L+j+3]=0),m===!0&&(s.fromBufferAttribute(N,z),w[L+j+4]=s.x,w[L+j+5]=s.y,w[L+j+6]=s.z,w[L+j+7]=0),_===!0&&(s.fromBufferAttribute(F,z),w[L+j+8]=s.x,w[L+j+9]=s.y,w[L+j+10]=s.z,w[L+j+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new gt(M,E)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ow(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Uw={[td]:"LINEAR_TONE_MAPPING",[ed]:"REINHARD_TONE_MAPPING",[nd]:"CINEON_TONE_MAPPING",[id]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[Va]:"NEUTRAL_TONE_MAPPING",[sd]:"CUSTOM_TONE_MAPPING"};function Fw(n,t,e,i,s,r){let o=new Bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new ce;l.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new zt([0,2,0,0,2,0],2));let h=new Cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(l,h),f=new mo(-1,1,1,-1,0,1),d=null,m=null,_=!1,p,g=null,x=[],T=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),c!==null&&c.setSize(M,E);for(let w=0;w<x.length;w++){let R=x[w];R.setSize&&R.setSize(M,E)}},this.setEffects=function(M){x=M,T=x.length>0&&x[0].isRenderPass===!0;let E=o.width,w=o.height;x.length>0&&a===null&&(a=new Bn(E,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(E,w,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<x.length;R++){let y=x[R];y.setSize&&y.setSize(E,w)}},this.begin=function(M,E){if(_||M.toneMapping===Ci&&x.length===0)return!1;if(g=E,E!==null){let w=E.width,R=E.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return T===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Ci,!0},this.hasRenderPass=function(){return T},this.end=function(M,E){M.toneMapping=p,_=!0;let w=o,R=a;for(let y=0;y<x.length;y++){let A=x[y];A.enabled!==!1&&(A.render(M,R,w,E),A.needsSwap!==!1&&(w=R,R=R===a?c:a))}if(d!==M.outputColorSpace||m!==M.toneMapping){d=M.outputColorSpace,m=M.toneMapping,h.defines={},se.getTransfer(d)===pe&&(h.defines.SRGB_TRANSFER="");let y=Uw[m];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,M.setRenderTarget(g),M.render(u,f),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Bg=new Pn,Ad=new Bs(1,1),zg=new Ea,kg=new lo,Hg=new Pa,yg=[],vg=[],Sg=new Float32Array(16),Mg=new Float32Array(9),bg=new Float32Array(4);function To(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yg[s];if(r===void 0&&(r=new Float32Array(s),yg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Hh(n,t){let e=vg[t];e===void 0&&(e=new Int32Array(t),vg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function kw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function Hw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function Vw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;bg.set(i),n.uniformMatrix2fv(this.addr,!1,bg),en(e,i)}}function Gw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Mg.set(i),n.uniformMatrix3fv(this.addr,!1,Mg),en(e,i)}}function Ww(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;Sg.set(i),n.uniformMatrix4fv(this.addr,!1,Sg),en(e,i)}}function Xw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Yw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function qw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function Zw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function jw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function $w(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function Jw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function Qw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ad.compareFunction=e.isReversedDepthBuffer()?Dh:Nh,r=Ad):r=Bg,e.setTexture2D(t||r,s)}function tT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kg,s)}function eT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hg,s)}function nT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zg,s)}function iT(n){switch(n){case 5126:return Bw;case 35664:return zw;case 35665:return kw;case 35666:return Hw;case 35674:return Vw;case 35675:return Gw;case 35676:return Ww;case 5124:case 35670:return Xw;case 35667:case 35671:return Yw;case 35668:case 35672:return qw;case 35669:case 35673:return Zw;case 5125:return jw;case 36294:return Kw;case 36295:return $w;case 36296:return Jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Qw;case 35679:case 36299:case 36307:return tT;case 35680:case 36300:case 36308:case 36293:return eT;case 36289:case 36303:case 36311:case 36292:return nT}}function sT(n,t){n.uniform1fv(this.addr,t)}function rT(n,t){let e=To(t,this.size,2);n.uniform2fv(this.addr,e)}function oT(n,t){let e=To(t,this.size,3);n.uniform3fv(this.addr,e)}function aT(n,t){let e=To(t,this.size,4);n.uniform4fv(this.addr,e)}function cT(n,t){let e=To(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lT(n,t){let e=To(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hT(n,t){let e=To(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function uT(n,t){n.uniform1iv(this.addr,t)}function fT(n,t){n.uniform2iv(this.addr,t)}function dT(n,t){n.uniform3iv(this.addr,t)}function pT(n,t){n.uniform4iv(this.addr,t)}function mT(n,t){n.uniform1uiv(this.addr,t)}function gT(n,t){n.uniform2uiv(this.addr,t)}function _T(n,t){n.uniform3uiv(this.addr,t)}function xT(n,t){n.uniform4uiv(this.addr,t)}function yT(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ad:o=Bg;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function vT(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kg,r[o])}function ST(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hg,r[o])}function MT(n,t,e){let i=this.cache,s=t.length,r=Hh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zg,r[o])}function bT(n){switch(n){case 5126:return sT;case 35664:return rT;case 35665:return oT;case 35666:return aT;case 35674:return cT;case 35675:return lT;case 35676:return hT;case 5124:case 35670:return uT;case 35667:case 35671:return fT;case 35668:case 35672:return dT;case 35669:case 35673:return pT;case 5125:return mT;case 36294:return gT;case 36295:return _T;case 36296:return xT;case 35678:case 36198:case 36298:case 36306:case 35682:return yT;case 35679:case 36299:case 36307:return vT;case 35680:case 36300:case 36308:case 36293:return ST;case 36289:case 36303:case 36311:case 36292:return MT}}var Rd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iT(e.type)}},Cd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bT(e.type)}},Id=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},wd=/(\w+)(\])?(\[|\.)?/g;function Eg(n,t){n.seq.push(t),n.map[t.id]=t}function ET(n,t,e){let i=n.name,s=i.length;for(wd.lastIndex=0;;){let r=wd.exec(i),o=wd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Eg(e,l===void 0?new Rd(a,n,t):new Cd(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Id(a),Eg(e,u)),e=u}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);ET(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function wg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wT=37297,TT=0;function AT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Tg=new Zt;function RT(n){se._getMatrix(Tg,se.workingColorSpace,n);let t=`mat3( ${Tg.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Ma:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ag(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+AT(n.getShaderSource(t),a)}else return r}function CT(n,t){let e=RT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var IT={[td]:"Linear",[ed]:"Reinhard",[nd]:"Cineon",[id]:"ACESFilmic",[rd]:"AgX",[Va]:"Neutral",[sd]:"Custom"};function PT(n,t){let e=IT[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uh=new v;function LT(){se.getLuminanceCoefficients(Uh);let n=Uh.x.toFixed(4),t=Uh.y.toFixed(4),e=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function DT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function OT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qa(n){return n!==""}function Rg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var UT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(n){return n.replace(UT,BT)}var FT=new Map;function BT(n,t){let e=jt[t];if(e===void 0){let i=FT.get(t);if(i!==void 0)e=jt[i],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Pd(e)}var zT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(n){return n.replace(zT,kT)}function kT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pg(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var HT={[fr]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};function VT(n){return HT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var GT={[Ws]:"ENVMAP_TYPE_CUBE",[pr]:"ENVMAP_TYPE_CUBE",[Ga]:"ENVMAP_TYPE_CUBE_UV"};function WT(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":GT[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var XT={[pr]:"ENVMAP_MODE_REFRACTION"};function YT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":XT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qT={[Qf]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};function ZT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qT[n.combine]||"ENVMAP_BLENDING_NONE"}function jT(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function KT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=VT(e),l=WT(e),h=YT(e),u=ZT(e),f=jT(e),d=NT(e),m=DT(r),_=s.createProgram(),p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qa).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qa).join(`
`),g.length>0&&(g+=`
`)):(p=[Pg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),g=[Pg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?PT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,CT("linearToOutputTexel",e.outputColorSpace),LT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),o=Pd(o),o=Rg(o,e),o=Cg(o,e),a=Pd(a),a=Rg(a,e),a=Cg(a,e),o=Ig(o),a=Ig(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+p+o,M=x+g+a,E=wg(s,s.VERTEX_SHADER,T),w=wg(s,s.FRAGMENT_SHADER,M);s.attachShader(_,E),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(w)||"",z=N.trim(),j=F.trim(),X=L.trim(),Q=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,w);else{let K=Ag(s,E,"vertex"),W=Ag(s,w,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+K+`
`+W)}else z!==""?Gt("WebGLProgram: Program Info Log:",z):(j===""||X==="")&&(H=!1);H&&(P.diagnostics={runnable:Q,programLog:z,vertexShader:{log:j,prefix:p},fragmentShader:{log:X,prefix:g}})}s.deleteShader(E),s.deleteShader(w),y=new wo(s,_),A=OT(s,_)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,wT)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=TT++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var $T=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nd(t),e.set(t,i)),i}},Nd=class{constructor(t){this.id=$T++,this.code=t,this.usedTimes=0}};function JT(n){return n===Yi||n===ja||n===Ka}function QT(n,t,e,i,s,r){let o=new ho,a=new Ld,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,A,C,P,N,F){let L=P.fog,z=N.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Q=t.get(y.envMap||j,X),H=Q&&Q.mapping===Ga?Q.image.height:null,K=d[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&Gt("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=W!==void 0?W.length:0,at=0;z.morphAttributes.position!==void 0&&(at=1),z.morphAttributes.normal!==void 0&&(at=2),z.morphAttributes.color!==void 0&&(at=3);let Ot,it,rt,B;if(K){let be=Zi[K];Ot=be.vertexShader,it=be.fragmentShader}else{Ot=y.vertexShader,it=y.fragmentShader;let be=a.getVertexShaderStage(y),fe=a.getFragmentShaderStage(y);a.update(y,be,fe),rt=be.id,B=fe.id}let q=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),mt=N.isInstancedMesh===!0,ut=N.isBatchedMesh===!0,Pt=!!y.map,he=!!y.matcap,Yt=!!Q,$t=!!y.aoMap,re=!!y.lightMap,qt=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Ge=!!y.displacementMap,hn=!!y.emissiveMap,Te=!!y.metalnessMap,Ie=!!y.roughnessMap,U=y.anisotropy>0,mn=y.clearcoat>0,ge=y.dispersion>0,I=y.retroreflectivity>0,S=y.iridescence>0,k=y.sheen>0,Y=y.transmission>0,$=U&&!!y.anisotropyMap,dt=mn&&!!y.clearcoatMap,_t=mn&&!!y.clearcoatNormalMap,J=mn&&!!y.clearcoatRoughnessMap,nt=S&&!!y.iridescenceMap,xt=S&&!!y.iridescenceThicknessMap,Ft=k&&!!y.sheenColorMap,Mt=k&&!!y.sheenRoughnessMap,yt=!!y.specularMap,Bt=!!y.specularColorMap,Wt=!!y.specularIntensityMap,Jt=Y&&!!y.transmissionMap,O=Y&&!!y.thicknessMap,vt=!!y.gradientMap,et=!!y.alphaMap,St=y.alphaTest>0,At=!!y.alphaHash,ot=!!y.extensions,Vt=Ci;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let Dt={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Ot,fragmentShader:it,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:B,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ut,batchingColor:ut&&N._colorsTexture!==null,instancing:mt,instancingColor:mt&&N.instanceColor!==null,instancingMorph:mt&&N.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Pt,matcap:he,envMap:Yt,envMapMode:Yt&&Q.mapping,envMapCubeUVHeight:H,aoMap:$t,lightMap:re,bumpMap:qt,normalMap:xe,displacementMap:Ge,emissiveMap:hn,normalMapObjectSpace:xe&&y.normalMapType===Jm,normalMapTangentSpace:xe&&y.normalMapType===Lh,packedNormalMap:xe&&y.normalMapType===Lh&&JT(y.normalMap.format),metalnessMap:Te,roughnessMap:Ie,anisotropy:U,anisotropyMap:$,clearcoat:mn,clearcoatMap:dt,clearcoatNormalMap:_t,clearcoatRoughnessMap:J,dispersion:ge,retroreflection:I,iridescence:S,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:k,sheenColorMap:Ft,sheenRoughnessMap:Mt,specularMap:yt,specularColorMap:Bt,specularIntensityMap:Wt,transmission:Y,transmissionMap:Jt,thicknessMap:O,gradientMap:vt,opaque:y.transparent===!1&&y.blending===yo&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:At,combine:y.combine,mapUv:Pt&&m(y.map.channel),aoMapUv:$t&&m(y.aoMap.channel),lightMapUv:re&&m(y.lightMap.channel),bumpMapUv:qt&&m(y.bumpMap.channel),normalMapUv:xe&&m(y.normalMap.channel),displacementMapUv:Ge&&m(y.displacementMap.channel),emissiveMapUv:hn&&m(y.emissiveMap.channel),metalnessMapUv:Te&&m(y.metalnessMap.channel),roughnessMapUv:Ie&&m(y.roughnessMap.channel),anisotropyMapUv:$&&m(y.anisotropyMap.channel),clearcoatMapUv:dt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:_t&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&m(y.sheenRoughnessMap.channel),specularMapUv:yt&&m(y.specularMap.channel),specularColorMapUv:Bt&&m(y.specularColorMap.channel),specularIntensityMapUv:Wt&&m(y.specularIntensityMap.channel),transmissionMapUv:Jt&&m(y.transmissionMap.channel),thicknessMapUv:O&&m(y.thicknessMap.channel),alphaMapUv:et&&m(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(xe||U),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Pt||et),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:at,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Pt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:hn&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Be,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function p(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)A.push(C),A.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(A,y),x(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function x(y,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function T(y){let A=d[y.type],C;if(A){let P=Zi[A];C=fg.clone(P.uniforms)}else C=y.uniforms;return C}function M(y,A){let C=h.get(A);return C!==void 0?++C.usedTimes:(C=new KT(n,A,y,s),l.push(C),h.set(A,C)),C}function E(y){if(--y.usedTimes===0){let A=l.indexOf(y);l[A]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:T,acquireProgram:M,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:R}}function tA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function eA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Lg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ng(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,p,g){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},n[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=p,x.group=g),t++,x}function c(f,d,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let T=a(f,d,m,_,p,g);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function l(f,d,m,_,p,g){let x=a(f,d,m,_,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||eA),i.length>1&&i.sort(d||Lg),s.length>1&&s.sort(d||Lg)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function nA(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ng,n.set(i,[o])):s>=r.length?(o=new Ng,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function iA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new v,color:new tt};break;case"SpotLight":e={position:new v,direction:new v,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new v,color:new tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new v,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":e={color:new tt,position:new v,halfWidth:new v,halfHeight:new v};break}return n[t.id]=e,e}}}function sA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rA=0;function oA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function aA(n){let t=new iA,e=sA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new v);let s=new v,r=new wt,o=new wt;function a(l){let h=0,u=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,x=0,T=0,M=0,E=0,w=0,R=0,y=0,A=0,C=0;l.sort(oA);for(let N=0,F=l.length;N<F;N++){let L=l[N],z=L.color,j=L.intensity,X=L.distance,Q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yi?Q=L.shadow.map.texture:Q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*j,u+=z.g*j,f+=z.b*j;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],j);C++}else if(L.isSunLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=Q;let st=K.getViewportCount();for(let at=0;at<st;at++)i.sunShadowMatrix[_+at]=K.getMatrix(at),i.sunShadowCascade[_+at]=K._cascadeData[at];_+=st,m++}i.sun[d]=H,d++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=H,p++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(z).multiplyScalar(j),H.distance=X,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[x]=H;let K=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,K.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=K.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=Q,R++}x++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy(z).multiplyScalar(j),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=H,T++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=L.shadow.matrix,w++}i.point[g]=H,g++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(j),H.groundColor.copy(L.groundColor).multiplyScalar(j),i.hemi[M]=H,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==T||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==R||P.numSpotMaps!==y||P.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=T,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.sunLength=d,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=T,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=R,P.numSpotMaps=y,P.numLightProbes=C,i.version=rA++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let x=0,T=l.length;x<T;x++){let M=l[x];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function Dg(n){let t=new aA(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function c(f){s.push(f)}function l(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function cA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dg(n),t.set(s,[a])):r>=o.length?(a=new Dg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var lA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hA=`uniform sampler2D shadow_pass;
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
}`,uA=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],fA=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],Og=new wt,Ja=new v,Td=new v;function dA(n,t,e){let i=new po,s=new gt,r=new gt,o=new oe,a=new Il,c=new Pl,l={},h=e.maxTextureSize,u={[Gi]:Qe,[Qe]:Gi,[Be]:Be},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:lA,fragmentShader:hA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let g=this.type;this.render=function(w,R,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Im&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=g!==this.type;F&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let j=w[L],X=j.shadow;if(X===void 0){Gt("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let Q=X.getFrameExtents();s.multiply(Q),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,X.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=H,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===xo){if(j.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Bn(s.x,s.y,{format:Yi,type:Qn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Bs(s.x,s.y,Jn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=Hi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn}else j.isPointLight?(X.map=new Bh(s.x),X.map.depthTexture=new Al(s.x,Ii)):(X.map=new Bn(s.x,s.y),X.map.depthTexture=new Bs(s.x,s.y,Ii)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=Hi,this.type===fr?(X.map.depthTexture.compareFunction=H?Dh:Nh,X.map.depthTexture.minFilter=Ue,X.map.depthTexture.magFilter=Ue):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,y);for(let W=0;W<K;W++){let st=X.getCamera(W);if(j.isPointLight){let at=X.camera,Ot=X.matrix,it=j.distance||at.far;it!==at.far&&(at.far=it,at.updateProjectionMatrix()),Ja.setFromMatrixPosition(j.matrixWorld),at.position.copy(Ja),Td.copy(at.position),Td.add(uA[W]),at.up.copy(fA[W]),at.lookAt(Td),at.updateMatrixWorld(),Ot.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Og.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Og,at.coordinateSystem,at.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,W),n.clear();else{W===0&&(n.setRenderTarget(X.map),n.clear());let at=X.getViewport(W);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),N.viewport(o)}i=X.getFrustum(W),M(R,y,st,j,this.type)}X.isPointLightShadow!==!0&&this.type===xo&&x(X,y),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(A,C,P)};function x(w,R){let y=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Bn(s.x,s.y,{format:Yi,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,y,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,y,d,_,null)}function T(w,R,y,A){let C=null,P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=C.uuid,F=R.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let z=L[F];z===void 0&&(z=C.clone(),L[F]=z,R.addEventListener("dispose",E)),C=z}if(C.visible=R.visible,C.wireframe=R.wireframe,A===xo?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:u[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=y}return C}function M(w,R,y,A,C){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===xo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let F=t.update(w),L=w.material;if(Array.isArray(L)){let z=F.groups;for(let j=0,X=z.length;j<X;j++){let Q=z[j],H=L[Q.materialIndex];if(H&&H.visible){let K=T(w,H,A,C);w.onBeforeShadow(n,w,R,y,F,K,Q),n.renderBufferDirect(y,null,F,K,w,Q),w.onAfterShadow(n,w,R,y,F,K,Q)}}}else if(L.visible){let z=T(w,L,A,C);w.onBeforeShadow(n,w,R,y,F,z,null),n.renderBufferDirect(y,null,F,z,w,null),w.onAfterShadow(n,w,R,y,F,z,null)}}let N=w.children;for(let F=0,L=N.length;F<L;F++)M(N[F],R,y,A,C)}function E(w){w.target.removeEventListener("dispose",E);for(let y in l){let A=l[y],C=w.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function pA(n,t){function e(){let O=!1,vt=new oe,et=null,St=new oe(0,0,0,0);return{setMask:function(At){et!==At&&!O&&(n.colorMask(At,At,At,At),et=At)},setLocked:function(At){O=At},setClear:function(At,ot,Vt,Dt,be){be===!0&&(At*=Dt,ot*=Dt,Vt*=Dt),vt.set(At,ot,Vt,Dt),St.equals(vt)===!1&&(n.clearColor(At,ot,Vt,Dt),St.copy(vt))},reset:function(){O=!1,et=null,St.set(-1,0,0,0)}}}function i(){let O=!1,vt=!1,et=null,St=null,At=null;return{setReversed:function(ot){if(vt!==ot){let Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),vt=ot;let Dt=At;At=null,this.setClear(Dt)}},getReversed:function(){return vt},setTest:function(ot){ot?q(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(ot){et!==ot&&!O&&(n.depthMask(ot),et=ot)},setFunc:function(ot){if(vt&&(ot=hg[ot]),St!==ot){switch(ot){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case xl:n.depthFunc(n.EQUAL);break;case yl:n.depthFunc(n.GEQUAL);break;case vl:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=ot}},setLocked:function(ot){O=ot},setClear:function(ot){At!==ot&&(At=ot,vt&&(ot=1-ot),n.clearDepth(ot))},reset:function(){O=!1,et=null,St=null,At=null,vt=!1}}}function s(){let O=!1,vt=null,et=null,St=null,At=null,ot=null,Vt=null,Dt=null,be=null;return{setTest:function(fe){O||(fe?q(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(fe){vt!==fe&&!O&&(n.stencilMask(fe),vt=fe)},setFunc:function(fe,yi,Bi){(et!==fe||St!==yi||At!==Bi)&&(n.stencilFunc(fe,yi,Bi),et=fe,St=yi,At=Bi)},setOp:function(fe,yi,Bi){(ot!==fe||Vt!==yi||Dt!==Bi)&&(n.stencilOp(fe,yi,Bi),ot=fe,Vt=yi,Dt=Bi)},setLocked:function(fe){O=fe},setClear:function(fe){be!==fe&&(n.clearStencil(fe),be=fe)},reset:function(){O=!1,vt=null,et=null,St=null,At=null,ot=null,Vt=null,Dt=null,be=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,T=null,M=null,E=null,w=null,R=null,y=new tt(0,0,0),A=0,C=!1,P=null,N=null,F=null,L=null,z=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=Q>=2);let K=null,W={},st=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),Ot=new oe().fromArray(st),it=new oe().fromArray(at);function rt(O,vt,et,St){let At=new Uint8Array(4),ot=n.createTexture();n.bindTexture(O,ot),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<et;Vt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(vt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return ot}let B={};B[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(so),qt(!1),xe(Zf),q(n.CULL_FACE),$t(Wi);function q(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function ht(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function mt(O,vt){return f[O]!==vt?(n.bindFramebuffer(O,vt),f[O]=vt,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function ut(O,vt){let et=m,St=!1;if(O){et=d.get(vt),et===void 0&&(et=[],d.set(vt,et));let At=O.textures;if(et.length!==At.length||et[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Vt=At.length;ot<Vt;ot++)et[ot]=n.COLOR_ATTACHMENT0+ot;et.length=At.length,St=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,St=!0);St&&n.drawBuffers(et)}function Pt(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let he={[dr]:n.FUNC_ADD,[Pm]:n.FUNC_SUBTRACT,[Lm]:n.FUNC_REVERSE_SUBTRACT};he[Nm]=n.MIN,he[Dm]=n.MAX;let Yt={[Om]:n.ZERO,[Yl]:n.ONE,[Um]:n.SRC_COLOR,[$f]:n.SRC_ALPHA,[Vm]:n.SRC_ALPHA_SATURATE,[km]:n.DST_COLOR,[Bm]:n.DST_ALPHA,[Fm]:n.ONE_MINUS_SRC_COLOR,[Jf]:n.ONE_MINUS_SRC_ALPHA,[Hm]:n.ONE_MINUS_DST_COLOR,[zm]:n.ONE_MINUS_DST_ALPHA,[Gm]:n.CONSTANT_COLOR,[Wm]:n.ONE_MINUS_CONSTANT_COLOR,[Xm]:n.CONSTANT_ALPHA,[Ym]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(O,vt,et,St,At,ot,Vt,Dt,be,fe){if(O===Wi){p===!0&&(ht(n.BLEND),p=!1);return}if(p===!1&&(q(n.BLEND),p=!0),O!==Xl){if(O!==g||fe!==C){if((x!==dr||E!==dr)&&(n.blendEquation(n.FUNC_ADD),x=dr,E=dr),fe)switch(O){case yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFunc(n.ONE,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",O);break}else switch(O){case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jf:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kf:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",O);break}T=null,M=null,w=null,R=null,y.set(0,0,0),A=0,g=O,C=fe}return}At=At||vt,ot=ot||et,Vt=Vt||St,(vt!==x||At!==E)&&(n.blendEquationSeparate(he[vt],he[At]),x=vt,E=At),(et!==T||St!==M||ot!==w||Vt!==R)&&(n.blendFuncSeparate(Yt[et],Yt[St],Yt[ot],Yt[Vt]),T=et,M=St,w=ot,R=Vt),(Dt.equals(y)===!1||be!==A)&&(n.blendColor(Dt.r,Dt.g,Dt.b,be),y.copy(Dt),A=be),g=O,C=!1}function re(O,vt){O.side===Be?ht(n.CULL_FACE):q(n.CULL_FACE);let et=O.side===Qe;vt&&(et=!et),qt(et),O.blending===yo&&O.transparent===!1?$t(Wi):$t(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let St=O.stencilWrite;a.setTest(St),St&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),hn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(O){P!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),P=O)}function xe(O){O!==Rm?(q(n.CULL_FACE),O!==N&&(O===Zf?n.cullFace(n.BACK):O===Cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),N=O}function Ge(O){O!==F&&(X&&n.lineWidth(O),F=O)}function hn(O,vt,et){O?(q(n.POLYGON_OFFSET_FILL),(L!==vt||z!==et)&&(L=vt,z=et,o.getReversed()&&(vt=-vt),n.polygonOffset(vt,et))):ht(n.POLYGON_OFFSET_FILL)}function Te(O){O?q(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Ie(O){O===void 0&&(O=n.TEXTURE0+j-1),K!==O&&(n.activeTexture(O),K=O)}function U(O,vt,et){et===void 0&&(K===null?et=n.TEXTURE0+j-1:et=K);let St=W[et];St===void 0&&(St={type:void 0,texture:void 0},W[et]=St),(St.type!==O||St.texture!==vt)&&(K!==et&&(n.activeTexture(et),K=et),n.bindTexture(O,vt||B[O]),St.type=O,St.texture=vt)}function mn(){let O=W[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function S(){try{n.texSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function k(){try{n.texSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function dt(){try{n.texStorage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function _t(){try{n.texStorage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function J(){try{n.texImage2D(...arguments)}catch(O){Xt("WebGLState:",O)}}function nt(){try{n.texImage3D(...arguments)}catch(O){Xt("WebGLState:",O)}}function xt(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function Ft(O,vt){u[O]!==vt&&(n.pixelStorei(O,vt),u[O]=vt)}function Mt(O){Ot.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ot.copy(O))}function yt(O){it.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),it.copy(O))}function Bt(O,vt){let et=l.get(vt);et===void 0&&(et=new WeakMap,l.set(vt,et));let St=et.get(O);St===void 0&&(St=n.getUniformBlockIndex(vt,O.name),et.set(O,St))}function Wt(O,vt){let St=l.get(vt).get(O);c.get(vt)!==St&&(n.uniformBlockBinding(vt,St,O.__bindingPointIndex),c.set(vt,St))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,W={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,T=null,M=null,E=null,w=null,R=null,y=new tt(0,0,0),A=0,C=!1,P=null,N=null,F=null,L=null,z=null,Ot.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ht,bindFramebuffer:mt,drawBuffers:ut,useProgram:Pt,setBlending:$t,setMaterial:re,setFlipSided:qt,setCullFace:xe,setLineWidth:Ge,setPolygonOffset:hn,setScissorTest:Te,activeTexture:Ie,bindTexture:U,unbindTexture:mn,compressedTexImage2D:ge,compressedTexImage3D:I,texImage2D:J,texImage3D:nt,pixelStorei:Ft,getParameter:xt,updateUBOMapping:Bt,uniformBlockBinding:Wt,texStorage2D:dt,texStorage3D:_t,texSubImage2D:S,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:$,scissor:Mt,viewport:yt,reset:Jt}}function mA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,S){return m?new OffscreenCanvas(I,S):ba("canvas")}function p(I,S,k){let Y=1,$=ge(I);if(($.width>k||$.height>k)&&(Y=k/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let dt=Math.floor(Y*$.width),_t=Math.floor(Y*$.height);f===void 0&&(f=_(dt,_t));let J=S?_(dt,_t):f;return J.width=dt,J.height=_t,J.getContext("2d").drawImage(I,0,0,dt,_t),Gt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+dt+"x"+_t+")."),J}else return"data"in I&&Gt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function g(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,S,k,Y,$,dt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;Y&&(_t=t.get("EXT_texture_norm16"),_t||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&_t&&(J=_t.R16_EXT),k===n.SHORT&&_t&&(J=_t.R16_SNORM_EXT)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),S===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&_t&&(J=_t.RG16_EXT),k===n.SHORT&&_t&&(J=_t.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_SHORT&&_t&&(J=_t.RGB16_EXT),k===n.SHORT&&_t&&(J=_t.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){let nt=dt?Ma:se.getTransfer($);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=nt===pe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&_t&&(J=_t.RGBA16_EXT),k===n.SHORT&&_t&&(J=_t.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function E(I,S){let k;return I?S===null||S===Ii||S===So?k=n.DEPTH24_STENCIL8:S===Jn?k=n.DEPTH32F_STENCIL8:S===vo&&(k=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ii||S===So?k=n.DEPTH_COMPONENT24:S===Jn?k=n.DEPTH_COMPONENT32F:S===vo&&(k=n.DEPTH_COMPONENT16),k}function w(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==Ue?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function R(I){let S=I.target;S.removeEventListener("dispose",R),A(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function y(I){let S=I.target;S.removeEventListener("dispose",y),P(S)}function A(I){let S=i.get(I);if(S.__webglInit===void 0)return;let k=I.source,Y=d.get(k);if(Y){let $=Y[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(I),Object.keys(Y).length===0&&d.delete(k)}i.remove(I)}function C(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let k=I.source,Y=d.get(k);delete Y[S.__cacheKey],o.memory.textures--}function P(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let $=0;$<S.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(S.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)n.deleteFramebuffer(S.__webglFramebuffer[Y]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=I.textures;for(let Y=0,$=k.length;Y<$;Y++){let dt=i.get(k[Y]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(I)}let N=0;function F(){N=0}function L(){return N}function z(I){N=I}function j(){let I=N;return I>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function X(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Q(I,S){let k=i.get(I);if(I.isVideoTexture&&U(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let Y=I.image;if(Y===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(k,I,S);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function H(I,S){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,S);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function K(I,S){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function W(I,S){let k=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){mt(k,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let st={[Ei]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[Ml]:n.MIRRORED_REPEAT},at={[rn]:n.NEAREST,[Km]:n.NEAREST_MIPMAP_NEAREST,[Wa]:n.NEAREST_MIPMAP_LINEAR,[Ue]:n.LINEAR,[jl]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Ot={[tg]:n.NEVER,[rg]:n.ALWAYS,[eg]:n.LESS,[Nh]:n.LEQUAL,[ng]:n.EQUAL,[Dh]:n.GEQUAL,[ig]:n.GREATER,[sg]:n.NOTEQUAL};function it(I,S){if(S.type===Jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ue||S.magFilter===jl||S.magFilter===Wa||S.magFilter===Xi||S.minFilter===Ue||S.minFilter===jl||S.minFilter===Wa||S.minFilter===Xi)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,st[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,at[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==Wa&&S.minFilter!==Xi||S.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function rt(I,S){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",R));let Y=S.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let dt=X(S);if(dt!==I.__cacheKey){$[dt]===void 0&&($[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[dt].usedTimes++;let _t=$[I.__cacheKey];_t!==void 0&&($[I.__cacheKey].usedTimes--,_t.usedTimes===0&&C(S)),I.__cacheKey=dt,I.__webglTexture=$[dt].texture}return k}function B(I,S,k){return Math.floor(Math.floor(I/k)/S)}function q(I,S,k,Y){let dt=I.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,Y,S.data);else{dt.sort((Ft,Mt)=>Ft.start-Mt.start);let _t=0;for(let Ft=1;Ft<dt.length;Ft++){let Mt=dt[_t],yt=dt[Ft],Bt=Mt.start+Mt.count,Wt=B(yt.start,S.width,4),Jt=B(Mt.start,S.width,4);yt.start<=Bt+1&&Wt===Jt&&B(yt.start+yt.count-1,S.width,4)===Wt?Mt.count=Math.max(Mt.count,yt.start+yt.count-Mt.start):(++_t,dt[_t]=yt)}dt.length=_t+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ft=0,Mt=dt.length;Ft<Mt;Ft++){let yt=dt[Ft],Bt=Math.floor(yt.start/4),Wt=Math.ceil(yt.count/4),Jt=Bt%S.width,O=Math.floor(Bt/S.width),vt=Wt,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),e.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Jt,O,vt,et,k,Y,S.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function ht(I,S,k){let Y=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=n.TEXTURE_3D);let $=rt(I,S),dt=S.source;e.bindTexture(Y,I.__webglTexture,n.TEXTURE0+k);let _t=i.get(dt);if(dt.version!==_t.__version||$===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let et=se.getPrimaries(se.workingColorSpace),St=S.colorSpace===Pi?null:se.getPrimaries(S.colorSpace),At=S.colorSpace===Pi||et===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=p(S.image,!1,s.maxTextureSize);nt=mn(S,nt);let xt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),Mt=M(S.internalFormat,xt,Ft,S.normalized,S.colorSpace,S.isVideoTexture);it(Y,S);let yt,Bt=S.mipmaps,Wt=S.isVideoTexture!==!0,Jt=_t.__version===void 0||$===!0,O=dt.dataReady,vt=w(S,nt);if(S.isDepthTexture)Mt=E(S.format===Xs,S.type),Jt&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Mt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Mt,nt.width,nt.height,0,xt,Ft,null));else if(S.isDataTexture)if(Bt.length>0){Wt&&Jt&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,Bt[0].width,Bt[0].height);for(let et=0,St=Bt.length;et<St;et++)yt=Bt[et],Wt?O&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,xt,Ft,yt.data):e.texImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,xt,Ft,yt.data);S.generateMipmaps=!1}else Wt?(Jt&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,nt.width,nt.height),O&&q(S,nt,xt,Ft)):e.texImage2D(n.TEXTURE_2D,0,Mt,nt.width,nt.height,0,xt,Ft,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Wt&&Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Mt,Bt[0].width,Bt[0].height,nt.depth);for(let et=0,St=Bt.length;et<St;et++)if(yt=Bt[et],S.format!==ti)if(xt!==null)if(Wt){if(O)if(S.layerUpdates.size>0){let At=vd(yt.width,yt.height,S.format,S.type);for(let ot of S.layerUpdates){let Vt=yt.data.subarray(ot*At/yt.data.BYTES_PER_ELEMENT,(ot+1)*At/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,ot,yt.width,yt.height,1,xt,Vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,yt.width,yt.height,nt.depth,xt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Mt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,yt.width,yt.height,nt.depth,xt,Ft,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Mt,yt.width,yt.height,nt.depth,0,xt,Ft,yt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Wt&&Jt&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,Bt[0].width,Bt[0].height);for(let et=0,St=Bt.length;et<St;et++)yt=Bt[et],S.format!==ti?xt!==null?Wt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,yt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?O&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,xt,Ft,yt.data):e.texImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,xt,Ft,yt.data)}else if(S.isDataArrayTexture)if(Wt){if(Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Mt,nt.width,nt.height,nt.depth),O)if(S.layerUpdates.size>0){let et=vd(nt.width,nt.height,S.format,S.type);for(let St of S.layerUpdates){let At=nt.data.subarray(St*et/nt.data.BYTES_PER_ELEMENT,(St+1)*et/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,nt.width,nt.height,1,xt,Ft,At)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ft,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,nt.width,nt.height,nt.depth,0,xt,Ft,nt.data);else if(S.isData3DTexture)Wt?(Jt&&e.texStorage3D(n.TEXTURE_3D,vt,Mt,nt.width,nt.height,nt.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ft,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,nt.width,nt.height,nt.depth,0,xt,Ft,nt.data);else if(S.isFramebufferTexture){if(Jt)if(Wt)e.texStorage2D(n.TEXTURE_2D,vt,Mt,nt.width,nt.height);else{let et=nt.width,St=nt.height;for(let At=0;At<vt;At++)e.texImage2D(n.TEXTURE_2D,At,Mt,et,St,0,xt,Ft,null),et>>=1,St>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let et=n.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),nt.parentNode!==et){et.appendChild(nt),u.add(S),et.onpaint=St=>{let At=St.changedElements;for(let ot of u)At.includes(ot.image)&&(ot.needsUpdate=!0)},et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let At=n.RGBA,ot=n.RGBA,Vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,At,ot,Vt,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Wt&&Jt){let et=ge(Bt[0]);e.texStorage2D(n.TEXTURE_2D,vt,Mt,et.width,et.height)}for(let et=0,St=Bt.length;et<St;et++)yt=Bt[et],Wt?O&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,xt,Ft,yt):e.texImage2D(n.TEXTURE_2D,et,Mt,xt,Ft,yt);S.generateMipmaps=!1}else if(Wt){if(Jt){let et=ge(nt);e.texStorage2D(n.TEXTURE_2D,vt,Mt,et.width,et.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ft,nt)}else e.texImage2D(n.TEXTURE_2D,0,Mt,xt,Ft,nt);g(S)&&x(Y),_t.__version=dt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function mt(I,S,k){if(S.image.length!==6)return;let Y=rt(I,S),$=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let dt=i.get($);if($.version!==dt.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);let _t=se.getPrimaries(se.workingColorSpace),J=S.colorSpace===Pi?null:se.getPrimaries(S.colorSpace),nt=S.colorSpace===Pi||_t===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,Ft=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!xt&&!Ft?Mt[ot]=p(S.image[ot],!0,s.maxCubemapSize):Mt[ot]=Ft?S.image[ot].image:S.image[ot],Mt[ot]=mn(S,Mt[ot]);let yt=Mt[0],Bt=r.convert(S.format,S.colorSpace),Wt=r.convert(S.type),Jt=M(S.internalFormat,Bt,Wt,S.normalized,S.colorSpace),O=S.isVideoTexture!==!0,vt=dt.__version===void 0||Y===!0,et=$.dataReady,St=w(S,yt);it(n.TEXTURE_CUBE_MAP,S);let At;if(xt){O&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Jt,yt.width,yt.height);for(let ot=0;ot<6;ot++){At=Mt[ot].mipmaps;for(let Vt=0;Vt<At.length;Vt++){let Dt=At[Vt];S.format!==ti?Bt!==null?O?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Dt.width,Dt.height,Bt,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,Jt,Dt.width,Dt.height,0,Dt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Dt.width,Dt.height,Bt,Wt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,Jt,Dt.width,Dt.height,0,Bt,Wt,Dt.data)}}}else{if(At=S.mipmaps,O&&vt){At.length>0&&St++;let ot=ge(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Jt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Ft){O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,Bt,Wt,Mt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,Mt[ot].width,Mt[ot].height,0,Bt,Wt,Mt[ot].data);for(let Vt=0;Vt<At.length;Vt++){let be=At[Vt].image[ot].image;O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,be.width,be.height,Bt,Wt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,Jt,be.width,be.height,0,Bt,Wt,be.data)}}else{O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Bt,Wt,Mt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,Bt,Wt,Mt[ot]);for(let Vt=0;Vt<At.length;Vt++){let Dt=At[Vt];O?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,Bt,Wt,Dt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,Jt,Bt,Wt,Dt.image[ot])}}}g(S)&&x(n.TEXTURE_CUBE_MAP),dt.__version=$.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ut(I,S,k,Y,$,dt){let _t=r.convert(k.format,k.colorSpace),J=r.convert(k.type),nt=M(k.internalFormat,_t,J,k.normalized,k.colorSpace),xt=i.get(S),Ft=i.get(k);if(Ft.__renderTarget=S,!xt.__hasExternalTextures){let Mt=Math.max(1,S.width>>dt),yt=Math.max(1,S.height>>dt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,dt,nt,Mt,yt,S.depth,0,_t,J,null):e.texImage2D($,dt,nt,Mt,yt,0,_t,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Ie(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,Ft.__webglTexture,0,Te(S)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,Ft.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(I,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let Y=S.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,dt=E(S.stencilBuffer,$),_t=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),dt,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),dt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,dt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,I)}else{let Y=S.textures;for(let $=0;$<Y.length;$++){let dt=Y[$],_t=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),nt=M(dt.internalFormat,_t,J,dt.normalized,dt.colorSpace);Ie(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(S),nt,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(I,S,k){let Y=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(S.depthTexture);if($.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y){if($.__webglInit===void 0&&($.__webglInit=!0,S.depthTexture.addEventListener("dispose",R)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),it(n.TEXTURE_CUBE_MAP,S.depthTexture);let xt=r.convert(S.depthTexture.format),Ft=r.convert(S.depthTexture.type),Mt;S.depthTexture.format===Hi?Mt=n.DEPTH_COMPONENT24:S.depthTexture.format===Xs&&(Mt=n.DEPTH24_STENCIL8);for(let yt=0;yt<6;yt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Mt,S.width,S.height,0,xt,Ft,null)}}else Q(S.depthTexture,0);let dt=$.__webglTexture,_t=Te(S),J=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,nt=S.depthTexture.format===Xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Hi)Ie(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,J,dt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,nt,J,dt,0);else if(S.depthTexture.format===Xs)Ie(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,J,dt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,nt,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(I){let S=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=Y}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)he(S.__webglFramebuffer[Y],I,Y);else{let Y=I.texture.mipmaps;Y&&Y.length>0?he(S.__webglFramebuffer[0],I,0):he(S.__webglFramebuffer,I,0)}else if(k){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=n.createRenderbuffer(),Pt(S.__webglDepthbuffer[Y],I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,dt)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Pt(S.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,S,k){let Y=i.get(I);S!==void 0&&ut(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Yt(I)}function re(I){let S=I.texture,k=i.get(I),Y=i.get(S);I.addEventListener("dispose",y);let $=I.textures,dt=I.isWebGLCubeRenderTarget===!0,_t=$.length>1;if(_t||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=S.version,o.memory.textures++),dt){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let nt=0;nt<S.mipmaps.length;nt++)k.__webglFramebuffer[J][nt]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(_t)for(let J=0,nt=$.length;J<nt;J++){let xt=i.get($[J]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Ie(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let nt=$[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let xt=r.convert(nt.format,nt.colorSpace),Ft=r.convert(nt.type),Mt=M(nt.internalFormat,xt,Ft,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),yt=Te(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Mt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),it(n.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ut(k.__webglFramebuffer[J][nt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,nt);else ut(k.__webglFramebuffer[J],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);g(S)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let J=0,nt=$.length;J<nt;J++){let xt=$[J],Ft=i.get(xt),Mt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Ft.__webglTexture),it(Mt,xt),ut(k.__webglFramebuffer,I,xt,n.COLOR_ATTACHMENT0+J,Mt,0),g(xt)&&x(Mt)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,Y.__webglTexture),it(J,S),S.mipmaps&&S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ut(k.__webglFramebuffer[nt],I,S,n.COLOR_ATTACHMENT0,J,nt);else ut(k.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,J,0);g(S)&&x(J),e.unbindTexture()}I.depthBuffer&&Yt(I)}function qt(I){let S=I.textures;for(let k=0,Y=S.length;k<Y;k++){let $=S[k];if(g($)){let dt=T(I),_t=i.get($).__webglTexture;e.bindTexture(dt,_t),x(dt),e.unbindTexture()}}}let xe=[],Ge=[];function hn(I){if(I.samples>0){if(Ie(I)===!1){let S=I.textures,k=I.width,Y=I.height,$=n.COLOR_BUFFER_BIT,dt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(I),J=S.length>1;if(J)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let nt=I.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Ft=i.get(S[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,$,n.NEAREST),c===!0&&(xe.length=0,Ge.length=0,xe.push(n.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(xe.push(dt),Ge.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Ft=i.get(S[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function Ie(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function U(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function mn(I,S){let k=I.colorSpace,Y=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Sa&&k!==Pi&&(se.getTransfer(k)===pe?(Y!==ti||$!==Sn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",k)),S}function ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=F,this.getTextureUnits=L,this.setTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=$t,this.setupRenderTarget=re,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Ie,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function gA(n,t){function e(i,s=Pi){let r,o=se.getTransfer(s);if(i===Sn)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ad)return n.BYTE;if(i===cd)return n.SHORT;if(i===vo)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===ud)return n.ALPHA;if(i===fd)return n.RGB;if(i===ti)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===Xs)return n.DEPTH_STENCIL;if(i===Mo)return n.RED;if(i===Ql)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===th)return n.RG_INTEGER;if(i===eh)return n.RGBA_INTEGER;if(i===Xa||i===Ya||i===qa||i===Za)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===ah||i===ch||i===lh||i===hh||i===ja||i===uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oh||i===ah)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ch)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return r.COMPRESSED_R11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ja)return r.COMPRESSED_RG11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===_h||i===xh||i===yh||i===vh||i===Sh||i===Mh||i===bh||i===Eh||i===wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_h)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Ih||i===Ka||i===Ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===So?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var _A=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xA=`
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

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fe({vertexShader:_A,fragmentShader:xA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new Dd,g={},x=e.getContextAttributes(),T=null,M=null,E=[],w=[],R=new gt,y=null,A=null,C=new yn;C.viewport=new oe;let P=new yn;P.viewport=new oe;let N=[C,P],F=new Wl,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let q=E[B];return q===void 0&&(q=new uo,E[B]=q),q.getTargetRaySpace()},this.getControllerGrip=function(B){let q=E[B];return q===void 0&&(q=new uo,E[B]=q),q.getGripSpace()},this.getHand=function(B){let q=E[B];return q===void 0&&(q=new uo,E[B]=q),q.getHandSpace()};function j(B){let q=w.indexOf(B.inputSource);if(q===-1)return;let ht=E[q];ht!==void 0&&(ht.update(B.inputSource,B.frame,l||o),ht.dispatchEvent({type:B.type,data:B.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Q);for(let B=0;B<E.length;B++){let q=w[B];q!==null&&(w[B]=null,E[B].disconnect(q))}L=null,z=null,p.reset();for(let B in g)delete g[B];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,M=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),A!==null){let B=A.camera;B.fov=A.fov,B.zoom=A.zoom,B.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,mt=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Xs:Hi,mt=x.stencil?So:Ii);let Pt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Bn(f.textureWidth,f.textureHeight,{format:ti,type:Sn,depthTexture:new Bs(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(B){for(let q=0;q<B.removed.length;q++){let ht=B.removed[q],mt=w.indexOf(ht);mt>=0&&(w[mt]=null,E[mt].disconnect(ht))}for(let q=0;q<B.added.length;q++){let ht=B.added[q],mt=w.indexOf(ht);if(mt===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=w.length){w.push(ht),mt=Pt;break}else if(w[Pt]===null){w[Pt]=ht,mt=Pt;break}if(mt===-1)break}let ut=E[mt];ut&&ut.connect(ht)}}let H=new v,K=new v;function W(B,q,ht){H.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(ht.matrixWorld);let mt=H.distanceTo(K),ut=q.projectionMatrix.elements,Pt=ht.projectionMatrix.elements,he=ut[14]/(ut[10]-1),Yt=ut[14]/(ut[10]+1),$t=(ut[9]+1)/ut[5],re=(ut[9]-1)/ut[5],qt=(ut[8]-1)/ut[0],xe=(Pt[8]+1)/Pt[0],Ge=he*qt,hn=he*xe,Te=mt/(-qt+xe),Ie=Te*-qt;if(q.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ie),B.translateZ(Te),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ut[10]===-1)B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let U=he+Te,mn=Yt+Te,ge=Ge-Ie,I=hn+(mt-Ie),S=$t*Yt/mn*U,k=re*Yt/mn*U;B.projectionMatrix.makePerspective(ge,I,S,k,U,mn),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function st(B,q){q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let q=B.near,ht=B.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),F.near=P.near=C.near=q,F.far=P.far=C.far=ht,(L!==F.near||z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,z=F.far),F.layers.mask=B.layers.mask|6,C.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let mt=B.parent,ut=F.cameras;st(F,mt);for(let Pt=0;Pt<ut.length;Pt++)st(ut[Pt],mt);ut.length===2?W(F,C,P):F.projectionMatrix.copy(C.projectionMatrix),A===null&&B.isPerspectiveCamera&&(A={camera:B,fov:B.fov,zoom:B.zoom}),at(B,F,mt)};function at(B,q,ht){ht===null?B.matrix.copy(q.matrixWorld):(B.matrix.copy(ht.matrixWorld),B.matrix.invert(),B.matrix.multiply(q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(q.projectionMatrix),B.projectionMatrixInverse.copy(q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=ao*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(B){return g[B]};let Ot=null;function it(B,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let mt=!1;ht.length!==F.cameras.length&&(F.cameras.length=0,mt=!0);for(let Yt=0;Yt<ht.length;Yt++){let $t=ht[Yt],re=null;if(d!==null)re=d.getViewport($t);else{let xe=u.getViewSubImage(f,$t);re=xe.viewport,Yt===0&&(t.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(M))}let qt=N[Yt];qt===void 0&&(qt=new yn,qt.layers.enable(Yt),qt.viewport=new oe,N[Yt]=qt),qt.matrix.fromArray($t.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray($t.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(re.x,re.y,re.width,re.height),Yt===0&&(F.matrix.copy(qt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),mt===!0&&F.cameras.push(qt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Yt=u.getDepthInformation(ht[0]);Yt&&Yt.isValid&&Yt.texture&&p.init(Yt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Yt=0;Yt<ht.length;Yt++){let $t=ht[Yt].camera;if($t){let re=g[$t];re||(re=new La,g[$t]=re);let qt=u.getCameraImage($t);re.sourceTexture=qt}}}}for(let ht=0;ht<E.length;ht++){let mt=w[ht],ut=E[ht];mt!==null&&ut!==void 0&&ut.update(mt,q,l||o)}Ot&&Ot(B,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),m=null}let rt=new Ug;rt.setAnimationLoop(it),this.setAnimationLoop=function(B){Ot=B},this.dispose=function(){}}},yA=new wt,Vg=new Zt;Vg.set(-1,0,0,0,1,0,0,0,1);function vA(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,_d(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,x,T):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),T=x.envMap,M=x.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(yA.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function SA(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let w=E.program;i.uniformBlockBinding(M,w)}function l(M,E){let w=s[M.id];w===void 0&&(p(M),w=h(M),s[M.id]=w,M.addEventListener("dispose",x));let R=E.program;i.updateUBOMapping(M,R);let y=t.render.frame;r[M.id]!==y&&(f(M),r[M.id]=y)}function h(M){let E=u();M.__bindingPointIndex=E;let w=n.createBuffer(),R=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,w),w}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Xt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let E=s[M.id],w=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,A=w.length;y<A;y++){let C=w[y];if(Array.isArray(C))for(let P=0,N=C.length;P<N;P++)d(C[P],y,P,R);else d(C,y,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,E,w,R){if(_(M,E,w,R)===!0){let y=M.__offset,A=M.value;if(Array.isArray(A)){let C=0;for(let P=0;P<A.length;P++){let N=A[P],F=g(N);m(N,M.__data,C),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(C+=F.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function m(M,E,w){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,w)}function _(M,E,w,R){let y=M.value,A=E+"_"+w;if(R[A]===void 0)return typeof y=="number"||typeof y=="boolean"?R[A]=y:ArrayBuffer.isView(y)?R[A]=y.slice():R[A]=y.clone(),!0;{let C=R[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(M){let E=M.uniforms,w=0,R=16;for(let A=0,C=E.length;A<C;A++){let P=Array.isArray(E[A])?E[A]:[E[A]];for(let N=0,F=P.length;N<F;N++){let L=P[N],z=Array.isArray(L.value)?L.value:[L.value];for(let j=0,X=z.length;j<X;j++){let Q=z[j],H=g(Q),K=w%R,W=K%H.boundary,st=K+W;w+=W,st!==0&&R-st<H.storage&&(w+=R-st),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=H.storage}}}let y=w%R;return y>0&&(w+=R-y),M.__size=w,M.__cache={},this}function g(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),E}function x(M){let E=M.target;E.removeEventListener("dispose",x);let w=o.indexOf(E.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function T(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:T}}var MA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function bA(){return qi===null&&(qi=new Vi(MA,16,16,Yi,Qn),qi.name="DFG_LUT",qi.minFilter=Ue,qi.magFilter=Ue,qi.wrapS=ci,qi.wrapT=ci,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var zh=class{constructor(t={}){let{canvas:e=ag(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Sn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,p=new Set([eh,th,Ql]),g=new Set([Sn,Ii,vo,So,$l,Jl]),x=new Uint32Array(4),T=new Int32Array(4),M=new v,E=null,w=null,R=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,N=null,F=null,L=null,z=null;this._outputColorSpace=ke;let j=0,X=0,Q=null,H=-1,K=null,W=new oe,st=new oe,at=null,Ot=new tt(0),it=0,rt=e.width,B=e.height,q=1,ht=null,mt=null,ut=new oe(0,0,rt,B),Pt=new oe(0,0,rt,B),he=!1,Yt=new po,$t=!1,re=!1,qt=new wt,xe=new v,Ge=new oe,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ie(){return Q===null?q:1}let U=i;function mn(b,D){return e.getContext(b,D)}let ge,I,S,k,Y,$,dt,_t,J,nt,xt,Ft,Mt,yt,Bt,Wt,Jt,O,vt,et,St,At,ot;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",yi,!1),U===null){let D="webgl2";if(U=mn(D,b),U===null)throw mn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",yi,!1),Xt("WebGLRenderer: "+b.message),b}function Vt(){ge=new Iw(U),ge.init(),St=new gA(U,ge),I=new vw(U,ge,t,St),S=new pA(U,ge),I.reversedDepthBuffer&&f&&S.buffers.depth.setReversed(!0),F=U.createFramebuffer(),L=U.createFramebuffer(),z=U.createFramebuffer(),k=new Nw(U),Y=new tA,$=new mA(U,ge,S,Y,I,St,k),dt=new Cw(C),_t=new OM(U),At=new xw(U,_t),J=new Pw(U,_t,k,At),nt=new Ow(U,J,_t,At,k),O=new Dw(U,I,$),Bt=new Sw(Y),xt=new QT(C,dt,ge,I,At,Bt),Ft=new vA(C,Y),Mt=new nA,yt=new cA(ge),Jt=new _w(C,dt,S,nt,m,c),Wt=new dA(C,nt,I),ot=new SA(U,k,I,S),vt=new yw(U,ge,k),et=new Lw(U,ge,k),k.programs=xt.programs,C.capabilities=I,C.extensions=ge,C.properties=Y,C.renderLists=Mt,C.shadowMap=Wt,C.state=S,C.info=k}_!==Sn&&(A=new Fw(_,e.width,e.height,a,s,r));let Dt=new Od(C,U);this.xr=Dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(rt,B,!1))},this.getSize=function(b){return b.set(rt,B)},this.setSize=function(b,D,Z=!0){if(Dt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=b,B=D,e.width=Math.floor(b*q),e.height=Math.floor(D*q),Z===!0&&(e.style.width=b+"px",e.style.height=D+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(rt*q,B*q).floor()},this.setDrawingBufferSize=function(b,D,Z){rt=b,B=D,q=Z,e.width=Math.floor(b*Z),e.height=Math.floor(D*Z),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(_===Sn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(W)},this.getViewport=function(b){return b.copy(ut)},this.setViewport=function(b,D,Z,V){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,D,Z,V),S.viewport(W.copy(ut).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(Pt)},this.setScissor=function(b,D,Z,V){b.isVector4?Pt.set(b.x,b.y,b.z,b.w):Pt.set(b,D,Z,V),S.scissor(st.copy(Pt).multiplyScalar(q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){S.setScissorTest(he=b)},this.setOpaqueSort=function(b){ht=b},this.setTransparentSort=function(b){mt=b},this.getClearColor=function(b){return b.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,Z=!0){let V=0;if(b){let G=!1;if(Q!==null){let Tt=Q.texture.format;G=p.has(Tt)}if(G){let Tt=Q.texture.type,It=g.has(Tt),Et=Jt.getClearColor(),Lt=Jt.getClearAlpha(),Ut=Et.r,Qt=Et.g,ie=Et.b;It?(x[0]=Ut,x[1]=Qt,x[2]=ie,x[3]=Lt,U.clearBufferuiv(U.COLOR,0,x)):(T[0]=Ut,T[1]=Qt,T[2]=ie,T[3]=Lt,U.clearBufferiv(U.COLOR,0,T))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",yi,!1),Jt.dispose(),Mt.dispose(),yt.dispose(),Y.dispose(),dt.dispose(),nt.dispose(),At.dispose(),ot.dispose(),xt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",B0),Dt.removeEventListener("sessionend",z0),ir.stop()};function be(b){b.preventDefault(),pd("WebGLRenderer: Context Lost."),P=!0}function fe(){pd("WebGLRenderer: Context Restored."),P=!1;let b=k.autoReset,D=Wt.enabled,Z=Wt.autoUpdate,V=Wt.needsUpdate,G=Wt.type;Vt(),k.autoReset=b,Wt.enabled=D,Wt.autoUpdate=Z,Wt.needsUpdate=V,Wt.type=G}function yi(b){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Bi(b){let D=b.target;D.removeEventListener("dispose",Bi),_S(D)}function _S(b){xS(b),Y.remove(b)}function xS(b){let D=Y.get(b).programs;D!==void 0&&(D.forEach(function(Z){xt.releaseProgram(Z)}),b.isShaderMaterial&&xt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,Z,V,G,Tt){D===null&&(D=hn);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,Et=SS(b,D,Z,V,G);S.setMaterial(V,It);let Lt=Z.index,Ut=1;if(V.wireframe===!0){if(Lt=J.getWireframeAttribute(Z),Lt===void 0)return;Ut=2}let Qt=Z.drawRange,ie=Z.attributes.position,Nt=Qt.start*Ut,de=(Qt.start+Qt.count)*Ut;Tt!==null&&(Nt=Math.max(Nt,Tt.start*Ut),de=Math.min(de,(Tt.start+Tt.count)*Ut)),Lt!==null?(Nt=Math.max(Nt,0),de=Math.min(de,Lt.count)):ie!=null&&(Nt=Math.max(Nt,0),de=Math.min(de,ie.count));let We=de-Nt;if(We<0||We===1/0)return;At.setup(G,V,Et,Z,Lt);let Ae,Se=vt;if(Lt!==null&&(Ae=_t.get(Lt),Se=et,Se.setIndex(Ae)),G.isMesh)V.wireframe===!0?(S.setLineWidth(V.wireframeLinewidth*Ie()),Se.setMode(U.LINES)):Se.setMode(U.TRIANGLES);else if(G.isLine){let gn=V.linewidth;gn===void 0&&(gn=1),S.setLineWidth(gn*Ie()),G.isLineSegments?Se.setMode(U.LINES):G.isLineLoop?Se.setMode(U.LINE_LOOP):Se.setMode(U.LINE_STRIP)}else G.isPoints?Se.setMode(U.POINTS):G.isSprite&&Se.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let gn=G._multiDrawStarts,Ct=G._multiDrawCounts,Cn=G._multiDrawCount,le=Lt?_t.get(Lt).bytesPerElement:1,oi=Y.get(V).currentProgram.getUniforms();for(let zi=0;zi<Cn;zi++)oi.setValue(U,"_gl_DrawID",zi),Se.render(gn[zi]/le,Ct[zi])}else if(G.isInstancedMesh)Se.renderInstances(Nt,We,G.count);else if(Z.isInstancedBufferGeometry){let gn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,gn);Se.renderInstances(Nt,We,Ct)}else Se.render(Nt,We)};function F0(b,D,Z,V){N!==null&&b.isNodeMaterial&&N.setObject(V,b),$t===!0&&Bt.setState(b,Z,!1),b.transparent===!0&&b.side===Be&&b.forceSinglePass===!1?(b.side=Qe,b.needsUpdate=!0,Vc(b,D,V),b.side=Gi,b.needsUpdate=!0,Vc(b,D,V),b.side=Be):Vc(b,D,V)}this.compile=function(b,D,Z=null){Z===null&&(Z=b),N!==null&&N.renderStart(b,D,Z),w=yt.get(Z),w.init(D),y.push(w),Z.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),b!==Z&&b.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),re=this.localClippingEnabled,$t=Bt.init(this.clippingPlanes,re),$t===!0&&Bt.setGlobalState(this.clippingPlanes,D),N!==null&&Wt.render(w.state.shadowsArray,Z,D);let V=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Tt=G.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){let Et=Tt[It];F0(Et,Z,D,G),V.add(Et)}else F0(Tt,Z,D,G),V.add(Tt)}),w=y.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(b,D,Z=null){let V=this.compile(b,D,Z);return new Promise(G=>{function Tt(){if(V.forEach(function(It){let Lt=Y.get(It).currentProgram;(Lt===void 0||Lt.isReady())&&V.delete(It)}),V.size===0){G(b);return}setTimeout(Tt,10)}ge.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ff=null;function yS(b){ff&&ff(b)}function B0(){ir.stop()}function z0(){ir.start()}let ir=new Ug;ir.setAnimationLoop(yS),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(b){ff=b,Dt.setAnimationLoop(b),b===null?ir.stop():ir.start()},Dt.addEventListener("sessionstart",B0),Dt.addEventListener("sessionend",z0),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(b,D);let Z=Dt.enabled===!0&&Dt.isPresenting===!0,V=A!==null&&(Q===null||Z)&&A.begin(C,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(D),D=Dt.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,D,Q),w=yt.get(b,y.length),w.init(D),w.state.textureUnits=$.getTextureUnits(),y.push(w),qt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Yt.setFromProjectionMatrix(qt,bi,D.reversedDepth),re=this.localClippingEnabled,$t=Bt.init(this.clippingPlanes,re),E=Mt.get(b,R.length),E.init(),R.push(E),Dt.enabled===!0&&Dt.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&df(It,D,-1/0,C.sortObjects)}df(b,D,0,C.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&E.sort(ht,mt),Te=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,Te&&Jt.addToRenderList(E,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$t===!0&&Bt.beginShadows();let G=w.state.shadowsArray;if(Wt.render(G,b,D),$t===!0&&Bt.endShadows(),(V&&A.hasRenderPass())===!1){let It=E.opaque,Et=E.transmissive;if(w.setupLights(),D.isArrayCamera){let Lt=D.cameras;if(Et.length>0)for(let Ut=0,Qt=Lt.length;Ut<Qt;Ut++){let ie=Lt[Ut];H0(It,Et,b,ie)}Te&&Jt.render(b);for(let Ut=0,Qt=Lt.length;Ut<Qt;Ut++){let ie=Lt[Ut];k0(E,b,ie,ie.viewport)}}else Et.length>0&&H0(It,Et,b,D),Te&&Jt.render(b),k0(E,b,D)}Q!==null&&X===0&&($.updateMultisampleRenderTarget(Q),$.updateRenderTargetMipmap(Q)),V&&A.end(C),b.isScene===!0&&b.onAfterRender(C,b,D),At.resetDefaultState(),H=-1,K=null,y.pop(),y.length>0?(w=y[y.length-1],$.setTextureUnits(w.state.textureUnits),$t===!0&&Bt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?E=R[R.length-1]:E=null,N!==null&&N.renderEnd()};function df(b,D,Z,V){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLightProbeGrid)w.pushLightProbeGrid(b);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(Yt)){V&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(qt);let It=nt.update(b),Et=b.material;Et.visible&&E.push(b,It,Et,Z,Ge.z,null,D)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(Yt))){let It=nt.update(b),Et=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ge.copy(It.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(qt)),Array.isArray(Et)){let Lt=It.groups;for(let Ut=0,Qt=Lt.length;Ut<Qt;Ut++){let ie=Lt[Ut],Nt=Et[ie.materialIndex];Nt&&Nt.visible&&E.push(b,It,Nt,Z,Ge.z,ie,D)}}else Et.visible&&E.push(b,It,Et,Z,Ge.z,null,D)}}let Tt=b.children;for(let It=0,Et=Tt.length;It<Et;It++)df(Tt[It],D,Z,V)}function k0(b,D,Z,V){let{opaque:G,transmissive:Tt,transparent:It}=b;w.setupLightsView(Z),$t===!0&&Bt.setGlobalState(C.clippingPlanes,Z),V&&S.viewport(W.copy(V)),G.length>0&&Hc(G,D,Z),Tt.length>0&&Hc(Tt,D,Z),It.length>0&&Hc(It,D,Z),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function H0(b,D,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Nt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Bn(1,1,{generateMipmaps:!0,type:Nt?Qn:Sn,minFilter:Xi,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[V.id],It=V.viewport||W;Tt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(Ot),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),Te&&Jt.render(Z);let Qt=C.toneMapping;C.toneMapping=Ci;let ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),$t===!0&&Bt.setGlobalState(C.clippingPlanes,V),Hc(b,Z,V),$.updateMultisampleRenderTarget(Tt),$.updateRenderTargetMipmap(Tt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let de=0,We=D.length;de<We;de++){let Ae=D[de],{object:Se,geometry:gn,material:Ct,group:Cn}=Ae;if(Ct.side===Be&&Se.layers.test(V.layers)){let le=Ct.side;Ct.side=Qe,Ct.needsUpdate=!0,V0(Se,Z,V,gn,Ct,Cn),Ct.side=le,Ct.needsUpdate=!0,Nt=!0}}Nt===!0&&($.updateMultisampleRenderTarget(Tt),$.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,Lt,Ut),C.setClearColor(Ot,it),ie!==void 0&&(V.viewport=ie),C.toneMapping=Qt}function Hc(b,D,Z){let V=D.isScene===!0?D.overrideMaterial:null;for(let G=0,Tt=b.length;G<Tt;G++){let It=b[G],{object:Et,geometry:Lt,group:Ut}=It,Qt=It.material;Qt.allowOverride===!0&&V!==null&&(Qt=V),Et.layers.test(Z.layers)&&V0(Et,D,Z,Lt,Qt,Ut)}}function V0(b,D,Z,V,G,Tt){N!==null&&G.isNodeMaterial&&N.setObject(b,G),b.onBeforeRender(C,D,Z,V,G,Tt),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(C,D,Z,V,b,Tt),G.transparent===!0&&G.side===Be&&G.forceSinglePass===!1?(G.side=Qe,G.needsUpdate=!0,C.renderBufferDirect(Z,D,V,G,b,Tt),G.side=Gi,G.needsUpdate=!0,C.renderBufferDirect(Z,D,V,G,b,Tt),G.side=Be):C.renderBufferDirect(Z,D,V,G,b,Tt),b.onAfterRender(C,D,Z,V,G,Tt)}function Vc(b,D,Z){D.isScene!==!0&&(D=hn);let V=Y.get(b),G=w.state.lights,Tt=w.state.shadowsArray,It=G.state.version,Et=xt.getParameters(b,G.state,Tt,D,Z,w.state.lightProbeGridArray),Lt=xt.getProgramCacheKey(Et),Ut=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Qt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=dt.get(b.envMap||V.environment,Qt),V.envMapRotation=V.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Bi),Ut=new Map,V.programs=Ut);let ie=Ut.get(Lt);if(ie!==void 0){if(V.currentProgram===ie&&V.lightsStateVersion===It)return W0(b,Et),ie}else Et.uniforms=xt.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,Z,Et),b.onBeforeCompile(Et,C),ie=xt.acquireProgram(Et,Lt),Ut.set(Lt,ie),V.uniforms=Et.uniforms;let Nt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=Bt.uniform),W0(b,Et),V.needsLights=bS(b),V.lightsStateVersion=It,V.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.sunLights.value=G.state.sun,Nt.sunLightShadows.value=G.state.sunShadow,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.sunShadowMatrix.value=G.state.sunShadowMatrix,Nt.sunShadowCascade.value=G.state.sunShadowCascade,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=w.state.lightProbeGridArray.length>0,V.currentProgram=ie,V.uniformsList=null,ie}function G0(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=wo.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function W0(b,D){let Z=Y.get(b);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function vS(b,D){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;M.setFromMatrixPosition(D.matrixWorld);for(let Z=0,V=b.length;Z<V;Z++){let G=b[Z];if(G.texture!==null&&G.boundingBox.containsPoint(M))return G}return null}function SS(b,D,Z,V,G){D.isScene!==!0&&(D=hn),$.resetTextureUnits();let Tt=D.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,Et=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:se.workingColorSpace,Lt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ut=dt.get(V.envMap||It,Lt),Qt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ie=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Nt=!!Z.morphAttributes.position,de=!!Z.morphAttributes.normal,We=!!Z.morphAttributes.color,Ae=Ci;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let Se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gn=Se!==void 0?Se.length:0,Ct=Y.get(V),Cn=w.state.lights;if($t===!0&&(re===!0||b!==K)){let Ee=b===K&&V.id===H;Bt.setState(V,b,Ee)}let le=!1;V.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Cn.state.version||Ct.outputColorSpace!==Et||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Ut||V.fog===!0&&Ct.fog!==Tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Bt.numPlanes||Ct.numIntersection!==Bt.numIntersection)||Ct.vertexAlphas!==Qt||Ct.vertexTangents!==ie||Ct.morphTargets!==Nt||Ct.morphNormals!==de||Ct.morphColors!==We||Ct.toneMapping!==Ae||Ct.morphTargetsCount!==gn||!!Ct.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(le=!0):(le=!0,Ct.__version=V.version);let oi=Ct.currentProgram;le===!0&&(oi=Vc(V,D,G),N&&V.isNodeMaterial&&N.onUpdateProgram(V,oi,Ct));let zi=!1,Cs=!1,kr=!1,ye=oi.getUniforms(),ze=Ct.uniforms;if(S.useProgram(oi.program)&&(zi=!0,Cs=!0,kr=!0),V.id!==H&&(H=V.id,Cs=!0),Ct.needsLights){let Ee=vS(w.state.lightProbeGridArray,G);Ct.lightProbeGrid!==Ee&&(Ct.lightProbeGrid=Ee,Cs=!0)}if(zi||K!==b){S.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ye.setValue(U,"projectionMatrix",b.projectionMatrix),ye.setValue(U,"viewMatrix",b.matrixWorldInverse);let Ps=ye.map.cameraPosition;Ps!==void 0&&Ps.setValue(U,xe.setFromMatrixPosition(b.matrixWorld)),I.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Cs=!0,kr=!0)}if(Ct.needsLights&&(Cn.state.sunShadowMap.length>0&&ye.setValue(U,"sunShadowMap",Cn.state.sunShadowMap,$),Cn.state.directionalShadowMap.length>0&&ye.setValue(U,"directionalShadowMap",Cn.state.directionalShadowMap,$),Cn.state.spotShadowMap.length>0&&ye.setValue(U,"spotShadowMap",Cn.state.spotShadowMap,$),Cn.state.pointShadowMap.length>0&&ye.setValue(U,"pointShadowMap",Cn.state.pointShadowMap,$)),G.isSkinnedMesh){ye.setOptional(U,G,"bindMatrix"),ye.setOptional(U,G,"bindMatrixInverse");let Ee=G.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ye.setValue(U,"boneTexture",Ee.boneTexture,$))}G.isBatchedMesh&&(ye.setOptional(U,G,"batchingTexture"),ye.setValue(U,"batchingTexture",G._matricesTexture,$),ye.setOptional(U,G,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",G._indirectTexture,$),ye.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",G._colorsTexture,$));let Is=Z.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&O.update(G,Z,oi),(Cs||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,ye.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(ze.envMapIntensity.value=D.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=bA()),Cs){if(ye.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&MS(ze,kr),Tt&&V.fog===!0&&Ft.refreshFogUniforms(ze,Tt),Ft.refreshMaterialUniforms(ze,V,q,B,w.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.lightProbeGrid){let Ee=Ct.lightProbeGrid;ze.probesSH.value=Ee.texture,ze.probesMin.value.copy(Ee.boundingBox.min),ze.probesMax.value.copy(Ee.boundingBox.max),ze.probesResolution.value.copy(Ee.resolution)}wo.upload(U,G0(Ct),ze,$)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wo.upload(U,G0(Ct),ze,$),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(U,"center",G.center),ye.setValue(U,"modelViewMatrix",G.modelViewMatrix),ye.setValue(U,"normalMatrix",G.normalMatrix),ye.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Ee=V.uniformsGroups;for(let Ps=0,Hr=Ee.length;Ps<Hr;Ps++){let Y0=Ee[Ps];ot.update(Y0,oi),ot.bind(Y0,oi)}}return oi}function MS(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function bS(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,D,Z){let V=Y.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Y.get(b.texture).__webglTexture=D,Y.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let Z=Y.get(b);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,Z=0){Q=b,j=D,X=Z;let V=null,G=!1,Tt=!1;if(b){let Et=Y.get(b);if(Et.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(U.FRAMEBUFFER,Et.__webglFramebuffer),W.copy(b.viewport),st.copy(b.scissor),at=b.scissorTest,S.viewport(W),S.scissor(st),S.setScissorTest(at),H=-1;return}else if(Et.__webglFramebuffer===void 0)$.setupRenderTarget(b);else if(Et.__hasExternalTextures)$.rebindTextures(b,Y.get(b.texture).__webglTexture,Y.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qt=b.depthTexture;if(Et.__boundDepthTexture!==Qt){if(Qt!==null&&Y.has(Qt)&&(b.width!==Qt.image.width||b.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(b)}}let Lt=b.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Ut=Y.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?V=Ut[D][Z]:V=Ut[D],G=!0):b.samples>0&&$.useMultisampledRTT(b)===!1?V=Y.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[Z]:V=Ut,W.copy(b.viewport),st.copy(b.scissor),at=b.scissorTest}else W.copy(ut).multiplyScalar(q).floor(),st.copy(Pt).multiplyScalar(q).floor(),at=he;if(Z!==0&&(V=F),S.bindFramebuffer(U.FRAMEBUFFER,V)&&S.drawBuffers(b,V),S.viewport(W),S.scissor(st),S.setScissorTest(at),G){let Et=Y.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Et.__webglTexture,Z)}else if(Tt){let Et=D;for(let Lt=0;Lt<b.textures.length;Lt++){let Ut=Y.get(b.textures[Lt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,Z,Et)}}else if(b!==null&&Z!==0){let Et=Y.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Et.__webglTexture,Z)}H=-1};function X0(b){let D=Y.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=I.textureFormatReadable(b.format),D.__typeReadable=I.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,Z,V,G,Tt,It,Et=0){if(!(b&&b.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt){S.bindFramebuffer(U.FRAMEBUFFER,Lt);try{let Ut=b.textures[Et],Qt=Ut.format,ie=Ut.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let Nt=X0(Ut);if(Nt.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-V&&Z>=0&&Z<=b.height-G&&U.readPixels(D,Z,V,G,St.convert(Qt),St.convert(ie),Tt)}finally{let Ut=Q!==null?Y.get(Q).__webglFramebuffer:null;S.bindFramebuffer(U.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,D,Z,V,G,Tt,It,Et=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Y.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Lt=Lt[It]),Lt)if(D>=0&&D<=b.width-V&&Z>=0&&Z<=b.height-G){S.bindFramebuffer(U.FRAMEBUFFER,Lt);let Ut=b.textures[Et],Qt=Ut.format,ie=Ut.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et);let Nt=X0(Ut);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.bufferData(U.PIXEL_PACK_BUFFER,Tt.byteLength,U.STREAM_READ),U.readPixels(D,Z,V,G,St.convert(Qt),St.convert(ie),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let We=Q!==null?Y.get(Q).__webglFramebuffer:null;S.bindFramebuffer(U.FRAMEBUFFER,We);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lg(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,de),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Tt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(de),U.deleteSync(Ae),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,Z=0){let V=Math.pow(2,-Z),G=Math.floor(b.image.width*V),Tt=Math.floor(b.image.height*V),It=D!==null?D.x:0,Et=D!==null?D.y:0;$.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,It,Et,G,Tt),S.unbindTexture()},this.copyTextureToTexture=function(b,D,Z=null,V=null,G=0,Tt=0){let It,Et,Lt,Ut,Qt,ie,Nt,de,We,Ae=b.isCompressedTexture?b.mipmaps[Tt]:b.image;if(Z!==null)It=Z.max.x-Z.min.x,Et=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Ut=Z.min.x,Qt=Z.min.y,ie=Z.isBox3?Z.min.z:0;else{let ze=Math.pow(2,-G);It=Math.floor(Ae.width*ze),Et=Math.floor(Ae.height*ze),b.isDataArrayTexture?Lt=Ae.depth:b.isData3DTexture?Lt=Math.floor(Ae.depth*ze):Lt=1,Ut=0,Qt=0,ie=0}V!==null?(Nt=V.x,de=V.y,We=V.z):(Nt=0,de=0,We=0);let Se=St.convert(D.format),gn=St.convert(D.type),Ct;D.isData3DTexture?($.setTexture3D(D,0),Ct=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?($.setTexture2DArray(D,0),Ct=U.TEXTURE_2D_ARRAY):($.setTexture2D(D,0),Ct=U.TEXTURE_2D),S.activeTexture(U.TEXTURE0),S.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),S.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),S.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Cn=S.getParameter(U.UNPACK_ROW_LENGTH),le=S.getParameter(U.UNPACK_IMAGE_HEIGHT),oi=S.getParameter(U.UNPACK_SKIP_PIXELS),zi=S.getParameter(U.UNPACK_SKIP_ROWS),Cs=S.getParameter(U.UNPACK_SKIP_IMAGES);S.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),S.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),S.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),S.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),S.pixelStorei(U.UNPACK_SKIP_IMAGES,ie);let kr=b.isDataArrayTexture||b.isData3DTexture,ye=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ze=Y.get(b),Is=Y.get(D),Ee=Y.get(ze.__renderTarget),Ps=Y.get(Is.__renderTarget);S.bindFramebuffer(U.READ_FRAMEBUFFER,Ee.__webglFramebuffer),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let Hr=0;Hr<Lt;Hr++)kr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(b).__webglTexture,G,ie+Hr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(D).__webglTexture,Tt,We+Hr)),U.blitFramebuffer(Ut,Qt,It,Et,Nt,de,It,Et,U.DEPTH_BUFFER_BIT,U.NEAREST);S.bindFramebuffer(U.READ_FRAMEBUFFER,null),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Y.has(b)){let ze=Y.get(b),Is=Y.get(D);S.bindFramebuffer(U.READ_FRAMEBUFFER,L),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let Ee=0;Ee<Lt;Ee++)kr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.__webglTexture,G,ie+Ee):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,G),ye?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Is.__webglTexture,Tt,We+Ee):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Is.__webglTexture,Tt),G!==0?U.blitFramebuffer(Ut,Qt,It,Et,Nt,de,It,Et,U.COLOR_BUFFER_BIT,U.NEAREST):ye?U.copyTexSubImage3D(Ct,Tt,Nt,de,We+Ee,Ut,Qt,It,Et):U.copyTexSubImage2D(Ct,Tt,Nt,de,Ut,Qt,It,Et);S.bindFramebuffer(U.READ_FRAMEBUFFER,null),S.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ye?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Ct,Tt,Nt,de,We,It,Et,Lt,Se,gn,Ae.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,Tt,Nt,de,We,It,Et,Lt,Se,Ae.data):U.texSubImage3D(Ct,Tt,Nt,de,We,It,Et,Lt,Se,gn,Ae):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Tt,Nt,de,It,Et,Se,gn,Ae.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Tt,Nt,de,Ae.width,Ae.height,Se,Ae.data):U.texSubImage2D(U.TEXTURE_2D,Tt,Nt,de,It,Et,Se,gn,Ae);S.pixelStorei(U.UNPACK_ROW_LENGTH,Cn),S.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),S.pixelStorei(U.UNPACK_SKIP_PIXELS,oi),S.pixelStorei(U.UNPACK_SKIP_ROWS,zi),S.pixelStorei(U.UNPACK_SKIP_IMAGES,Cs),Tt===0&&D.generateMipmaps&&U.generateMipmap(Ct),S.unbindTexture()},this.initRenderTarget=function(b){Y.get(b).__webglFramebuffer===void 0&&$.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$.setTextureCube(b,0):b.isData3DTexture?$.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$.setTexture2DArray(b,0):$.setTexture2D(b,0),S.unbindTexture()},this.resetState=function(){j=0,X=0,Q=null,S.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var pt=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),Ys=Object.freeze({flow:.22}),kn=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var tc=Object.freeze([{kind:"staghorn",sciName:"Acropora tortuosa",x:-1.6,z:-.55,scale:.95,tint:"blue",keepOut:.3},{kind:"staghorn",sciName:"Acropora yongei",x:0,z:-1.15,scale:.8,tint:"green",keepOut:.28},{kind:"torch",sciName:"Euphyllia glabrescens",x:-1.76,z:.74,scale:.9,keepOut:.36},{kind:"plate",sciName:"Montipora capricornis",x:1.82,z:.28,scale:.9,fromY:1.6,keepOut:.4},{kind:"brain",sciName:"Platygyra daedalea",x:1.32,z:1.5,scale:1,fromY:1,keepOut:.42},{kind:"toadstool",sciName:"Sarcophyton glaucum",x:-.22,z:-.38,scale:.72,keepOut:.3}]),Gg=Object.freeze([{x:-1.05,z:.36,fromY:1.1,color:16740270},{x:.62,z:.5,fromY:1.1,color:5234826},{x:1.35,z:.55,fromY:1,color:16754234},{x:-.5,z:.98,fromY:1,color:5814527},{x:-1.62,z:.1,fromY:1,color:13204479}]),fn=Object.freeze({bottle:Object.freeze({x:1.15,z:1.2}),feeder:Object.freeze({x:-2,z:.5})});function qs(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var xr=(n,t,e)=>n+(t-n)*e,Ud=n=>n*n*(3-2*n);function we(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=Ud(n-i),a=Ud(t-s),c=Ud(e-r);return xr(xr(xr(qs(i,s,r),qs(i+1,s,r),o),xr(qs(i,s+1,r),qs(i+1,s+1,r),o),a),xr(xr(qs(i,s,r+1),qs(i+1,s,r+1),o),xr(qs(i,s+1,r+1),qs(i+1,s+1,r+1),o),a),c)}var EA=[[-1.4,.55,-.35,.72,.75,.85],[-1.55,1.45,-.5,.52,.75,.6],[-.8,2.2,-.4,.95,.27,.68],[-1.6,2.5,-.55,.4,.52,.42],[1.05,.5,-.2,1,.62,.9],[1.15,1.15,-.25,.68,.42,.62],[0,.62,-1.15,.5,.6,.4],[-.35,.36,.95,.4,.24,.3],[-1.75,.4,.75,.36,.3,.36]];function wA(n,t,e){let i=9;for(let[s,r,o,a,c,l]of EA){let h=(n-s)/a,u=(t-r)/c,f=(e-o)/l,d=Math.hypot(h,u,f),m=Math.hypot(h/a,u/c,f/l),_=m>1e-6?d*(d-1)/m:-.3,p=Math.max(0,1-Math.abs(i-_)/.2);i=Math.min(i,_)-p*p*.05}return i}function TA(n,t,e){let i=wA(n,t,e);return i<.7&&(i+=(we(n*1.9,t*2.1,e*1.9)-.5)*.36+(we(n*4.6+9,t*4.6,e*4.6)-.5)*.18+(we(n*11,t*11+3,e*11)-.5)*.06),i}var Ao=(()=>{let s={x:-2.346,y:-.06,z:-1.9130000000000003},r=new Float32Array(3536*54),o=(a,c,l)=>a+68*(c+52*l);for(let a=0;a<54;a++)for(let c=0;c<52;c++)for(let l=0;l<68;l++)r[o(l,c,a)]=TA(s.x+l*.069,s.y+c*.069,s.z+a*.069);return{cell:.069,nx:68,ny:52,nz:54,origin:s,values:r,index:o}})();function ee(n,t,e){let{cell:i,nx:s,ny:r,nz:o,origin:a,values:c,index:l}=Ao,h=Math.min(Math.max((n-a.x)/i,0),s-1.01),u=Math.min(Math.max((t-a.y)/i,0),r-1.01),f=Math.min(Math.max((e-a.z)/i,0),o-1.01),d=h|0,m=u|0,_=f|0,p=h-d,g=u-m,x=f-_,T=l(d,m,_),M=s,E=s*r,w=(R,y,A)=>R+(y-R)*A;return w(w(w(c[T],c[T+1],p),w(c[T+M],c[T+M+1],p),g),w(w(c[T+E],c[T+E+1],p),w(c[T+E+M],c[T+E+M+1],p),g),x)}function gs(n,t,e,i){return i.set(ee(n+.07,t,e)-ee(n-.07,t,e),ee(n,t+.07,e)-ee(n,t-.07,e),ee(n,t,e+.07)-ee(n,t,e-.07)).normalize()}function bn(n,t){return .34+(we(n*.8+3,1,t*.8)-.5)*.18+(we(n*2.4,5,t*2.4)-.5)*.05}var AA=3;function Ye(n,t,e=4){let i=bn(n,t),s=e;for(let r=0;r<80&&s>i;r++){let o=ee(n,s,t);if(o<.012)return Math.max(RA(n,s,t),i);s-=Math.max(o*.7,.012)}return i}function RA(n,t,e){for(let i=0;i<AA;i++){let s=ee(n,t,e);if(s>=0)break;t-=s}return t}var ei=(()=>{let e=Ye(1.12,-.12);return Object.freeze({x:1.12,z:-.12,y:e,crownY:e+.5})})();var ft=Math.PI*2,Rt=(n,t,e)=>Math.min(Math.max(n,t),e),qe=n=>Rt(n,0,1),ct=(n,t,e)=>n+(t-n)*e;function lt(n,t,e){let i=qe((e-n)/(t-n));return i*i*(3-2*i)}var ne=(n,t)=>1-Math.exp(-n*t),yr=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function Fd(n,t="seed"){let e=()=>{n[t]=n[t]+1831565813|0;let i=n[t];return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,s)=>i+e()*(s-i),pick:i=>i[Math.floor(e()*i.length)],chance:i=>e()<i}}function an(n){return Fd({seed:n})}var CA=`
  vec2 reflectance(float r, float dotNV) {
    float lost = r * (0.425 + r * (-0.563 + 0.216 * r)
      + dotNV * (-1.038 + r * (3.108 - 0.648 * r) + dotNV * (0.106 - 0.935 * r)));
    float bias = exp2(0.273 + r * (-4.818 - 1.182 * r)
      + dotNV * (-9.98 + r * (47.038 + r * (-78.735 + 37.954 * r))
      + dotNV * r * (-56.831 + 60.624 * r)));
    return vec2(1.0 - lost - bias, bias);
  }
`,IA="uniform sampler2D dfgLUT;",PA=/texture2D\( dfgLUT, vec2\( ([\w.]+), (\w+) \) \)\.rg/g;for(let n of["lights_physical_pars_fragment","lights_fragment_begin"])jt[n]=jt[n].replace(IA,CA).replace(PA,"reflectance($1, $2)");var LA=Array.from({length:5},(n,t)=>{let e=Math.sqrt((t+.5)/5),i=t*2.399963229728653;return`vec2(${(Math.cos(i)*e).toFixed(6)}, ${(Math.sin(i)*e).toFixed(6)})`});jt.shadowmap_pars_fragment=jt.shadowmap_pars_fragment.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",`float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
    mat2 turn = mat2( cos( phi ), sin( phi ), - sin( phi ), cos( phi ) );`).replace(/vogelDiskSample\( (\d), 5, phi \)/g,(n,t)=>`turn * ${LA[t]}`);var vr={blending:Xl,blendSrcAlpha:Yl},Vh=()=>new vn({...vr,opacity:0,depthWrite:!1});function Gh(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t.call(n,i,s),i.vertexShader=`#undef USE_SHADOWMAP
${i.vertexShader}`,i.fragmentShader=`#undef USE_SHADOWMAP
${i.fragmentShader}`},n.customProgramCacheKey=()=>`${e}:shadowless`,n}function NA(){let{nx:n,ny:t,nz:e,values:i}=Ao,s=Uint16Array.from(i,Ta.toHalfFloat),r=new lo(s,n,t,e);return r.format=Mo,r.type=Qn,r.minFilter=Ue,r.magFilter=Ue,r.unpackAlignment=1,r.needsUpdate=!0,r}var{cell:Wg,nx:DA,ny:OA,nz:UA,origin:Bd}=Ao,Xg={uRockField:{value:NA()},uRockOrigin:{value:new v(Bd.x,Bd.y,Bd.z)},uRockSize:{value:new v(DA,OA,UA).multiplyScalar(Wg)}},Yg=`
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
`;var qg=`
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
`,Zg=`
  // The slow push and pull of the current. Neighbours feel almost the same
  // value, so soft things sway together instead of each on its own.
  vec3 current(vec3 p, float t) {
    float a = sin(t * 0.31 + p.x * 0.9 + p.z * 0.6);
    float b = sin(t * 0.23 - p.z * 1.1 + p.x * 0.4 + 1.7);
    float c = sin(t * 0.47 + p.y * 0.8 + p.x * 0.3 + 4.1);
    return vec3(a + 0.35 * c, 0.25 * b * c, b + 0.35 * a) * uFlow;
  }
`;var ji={uTime:{value:0},uLight:{value:1},uFlow:{value:Ys.flow},uLevel:{value:pt.waterLevel},uTankMin:{value:new v(-pt.halfWidth,0,-pt.halfDepth)},uTankMax:{value:new v(pt.halfWidth,pt.waterLevel,pt.halfDepth)},uScatter:{value:new tt(880294)}},ec=`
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

  ${qg}

  // Colour after its trip through water: red fades first, blue haze builds.
  vec3 seenThroughWater(vec3 color, vec3 point) {
    float path = waterPath(point);
    return color * exp(-path * vec3(0.060, 0.020, 0.012))
      + uScatter * uLight * (1.0 - exp(-path * 0.045));
  }

  ${Zg}
`,FA=`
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
`,jg=`
  varying vec3 vWorld;
  varying float vFacingUp;
`,BA=(n,t)=>`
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
`,zA=`
  {
    float depth = max(uLevel - vWorld.y, 0.0);
    float ripple = caustics(vWorld.xz + vWorld.y * 0.25, uTime * 0.55);
    float exposed = smoothstep(-0.3, 0.6, vFacingUp) * smoothstep(0.0, 0.5, depth);
    reflectedLight.directDiffuse *=
      mix(1.0, 0.62 + ripple * 1.1, exposed) * exp(-depth * vec3(0.07, 0.025, 0.012));
  }
`;function Ro(n,t=n.length){let e=n.map(i=>new gt(...[i,0].flat()));for(;e.length<t;)e.push(new gt);return{uNoises:{value:e},uNoiseCount:{value:n.length}}}var kA=n=>`
  for (int i = 0; i < uNoiseCount; i++) {
    noises[i] = valueNoise((${n}) * uNoises[i].x + uNoises[i].y);
  }
`;function En(n,t={}){let{key:e="",uniforms:i={},vertexHead:s="",vertexNormal:r="",vertex:o="",keepInsideTank:a=!1,keepOutOfRock:c=!1,fragmentHead:l="",noisesAt:h="",noiseRoom:u=1,albedo:f="",normal:d="",emissive:m=""}=t,_=h?`uniform vec2 uNoises[${u}]; uniform int uNoiseCount; float noises[${u}];`:"",p=h?kA(h):"";return n.onBeforeCompile=g=>{Object.assign(g.uniforms,ji,c?Xg:{},i);let x=c?Yg:"";g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
${ec}${x}${jg}${s}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${r}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${o}`).replace("#include <project_vertex>",BA(a,c)),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
${ec}${FA}${jg}${_}${l}`).replace("#include <color_fragment>",`#include <color_fragment>
${p}${f}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${d}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${m}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${zA}`).replace("#include <opaque_fragment>",`outgoingLight = seenThroughWater(outgoingLight, vWorld);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`submerged:${e}:${a}:${c}`,n}var Kg=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function HA(){let{halfWidth:n,halfDepth:t,waterLevel:e}=pt,i=new Fe({side:Qe,transparent:!0,depthWrite:!1,uniforms:ji,vertexShader:Kg,fragmentShader:`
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
    `}),s=new Ht(new zn(1,1,1),i);return s.scale.set(n*2,e,t*2),s.position.y=e/2,s.renderOrder=-2,s}function VA(){let{halfWidth:n,halfDepth:t,waterLevel:e}=pt,i=new Ln(n*2,t*2).rotateX(-Math.PI/2),s=new Fe({side:Be,transparent:!0,depthWrite:!1,uniforms:ji,vertexShader:Kg,fragmentShader:`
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
    `}),r=new Ht(i,s);return r.position.y=e,r.renderOrder=3,r}function GA(n=70){let{halfWidth:t,halfDepth:e,waterLevel:i}=pt,s=new Float32Array(n*3);for(let c=0;c<n;c++)s[c*3]=(Math.random()*2-1)*(t-.1),s[c*3+1]=Math.random()*(i-.3)+.2,s[c*3+2]=(Math.random()*2-1)*(e-.1);let r=new ce;r.setAttribute("position",new Pe(s,3));let o=new Fe({transparent:!0,depthWrite:!1,uniforms:ji,vertexShader:`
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
    `}),a=new Ia(r,o);return a.frustumCulled=!1,a.renderOrder=2,a}function $g(n){return n.add(HA(),VA(),GA()),{setTime(t){ji.uTime.value=t},update(t){ji.uTime.value+=t}}}var zd=`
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
`,nc=[],Qg=6;function Ze({glsl:n,noises:t={},declarations:e="",uniforms:i={},instanced:s=!1}){let r={id:nc.length,glsl:n,noises:t,declarations:e,uniforms:i,instanced:s};return nc.push(r),r}var Jg=n=>nc.map(t=>`#if${t.instanced?"":"n"}def INSTANCED_SURFACE
${n(t)}
#endif
`).join(""),WA=n=>Object.keys(n).map((t,e)=>`float ${t} = noises[${e}];`).join(" "),XA=()=>({key:`surfaces-${nc.length}`,vertexHead:`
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
    ${zd}
    ${Jg(({declarations:n})=>n)}
  `,noisesAt:"vWorld",noiseRoom:Qg,albedo:`
    float glow = vGlow;
    float relief = 0.0;
    ${Jg(({id:n,noises:t,glsl:e})=>`if (uSurface == ${n}) {
${WA(t)}
${e}
}`)}
  `,normal:`
    normal = bumpNormal(normal, -vViewPosition, relief);
  `,emissive:`
    totalEmissiveRadiance += fluorescence(diffuseColor.rgb, glow * uFluorescence);
  `});function je(n,{fluorescence:t=.3,roughness:e=.8}={}){let i=new hi({vertexColors:!0,roughness:e,side:n.instanced?Be:Gi});return n.instanced&&(i.defines.INSTANCED_SURFACE=""),En(i,{...XA(),uniforms:{...Object.assign({},...nc.map(({uniforms:s})=>s)),...Ro(Object.values(n.noises),Qg),uSurface:{value:n.id},uFluorescence:{value:t}}})}function kd(n){let{count:t}=n.attributes.position;for(let[e,i]of[["glow",1],["uv",2]])n.attributes[e]||n.setAttribute(e,new Pe(new Float32Array(t*i),i))}function Co(n,t){let{count:e}=n.attributes.position,i=new tt(t).toArray(),s=Float32Array.from({length:e*3},(r,o)=>i[o%3]);n.setAttribute("color",new Pe(s,3))}var Vd=.46,ic=270,Hd={radius:.9,height:.42},YA=2.39996,Wh={column:11035738,stalk:10704463,bulb:15622013,tip:16762575};function qA(){let n=new li(1,1,1,8,13,!0);n.translate(0,.5,0);let t=n.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,1-(1-t.getY(e))**1.8);return n}var ZA=`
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
`,jA=`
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
`,KA=`
  vec3 flesh = mix(uStalk, uBulbColor, smoothstep(0.4, 0.8, vAlong));
  flesh = mix(flesh, uTipColor, smoothstep(0.91, 0.98, vAlong));
  // The pale band that rings a bubble tip.
  flesh = mix(flesh, vec3(1.0, 0.93, 0.9), smoothstep(0.035, 0.0, abs(vAlong - 0.83)) * 0.45 * vBulb);
  flesh *= 0.82 + 0.36 * valueNoise(vWorld * 38.0);
  diffuseColor.rgb = flesh;
`,$A=`
  float edge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
  totalEmissiveRadiance += diffuseColor.rgb * (0.1 + 0.16 * vAlong + 0.22 * edge) * uLight;
`;function JA(n){let t=an(7),e=new un(qA(),En(new Kn({roughness:.4,clearcoat:.25}),{key:"anemone-tentacle",uniforms:n,keepInsideTank:!0,vertexHead:ZA,vertex:jA,fragmentHead:`
        uniform vec3 uStalk, uBulbColor, uTipColor;
        varying float vAlong;
        varying float vBulb;
      `,albedo:KA,emissive:$A}),ic),i=new Float32Array(ic),s=new Float32Array(ic),r=new wt,o=new kt,a=new v,c=new v,l=new v,h=new v(0,1,0);for(let u=0;u<ic;u++){let f=Math.sqrt((u+.5)/ic),d=Vd*(.16+.84*f),m=u*YA;a.set(Math.cos(m)*d,.03-.07*f*f,Math.sin(m)*d),c.set(Math.cos(m)*f*1.1,1.05-.6*f,Math.sin(m)*f*1.1).normalize(),o.setFromUnitVectors(h,c);let _=.36+.22*f+t.range(0,.14),p=t.range(.026,.034);l.set(p,_,p),e.setMatrixAt(u,r.compose(a,o,l)),i[u]=t.range(0,ft),s[u]=t.range(.55,1)}return e.geometry.setAttribute("aPhase",new Ri(i,1)),e.geometry.setAttribute("aBulb",new Ri(s,1)),e.frustumCulled=!1,e}function QA(){let n=new Ht(new ms(1,20,5,0,ft,0,Math.PI/2),Vh());return n.material.shadowSide=Be,n.scale.set(Hd.radius,Hd.height,Hd.radius),n.castShadow=!0,n}var tR=Ze({noises:{mottle:30},glsl:`
    // Fine pale lines radiate across the disc from the mouth.
    float rays = 0.5 + 0.5 * sin(atan(vPatch.y, vPatch.x) * 46.0);
    diffuseColor.rgb *= 0.85 + 0.3 * mottle;
    diffuseColor.rgb *= 1.0 + 0.15 * rays * vGlow;
    glow = 1.0;
  `});function eR(){let n=[[.2,-.34],[.2,-.12],[.27,-.03],[Vd+.02,0],[Vd,.035],[.25,.045],[.09,.03],[.06,.05],[.03,.045],[0,.025]].map(([o,a])=>new gt(o,a)),t=new ur(n,40);Co(t,Wh.column);let{position:e,uv:i}=t.attributes,s=new Float32Array(e.count);for(let o=0;o<e.count;o++)i.setXY(o,e.getX(o),e.getZ(o)),s[o]=lt(-.02,.02,e.getY(o));t.setAttribute("glow",new Pe(s,1));let r=new Ht(t,je(tR,{roughness:.5,fluorescence:.12}));return r.castShadow=!0,r.receiveShadow=!0,r}function t_(n){let t={uOpen:{value:1},uGuestA:{value:new oe(0,-9,0,.01)},uGuestB:{value:new oe(0,-9,0,.01)},uStalk:{value:new tt(Wh.stalk)},uBulbColor:{value:new tt(Wh.bulb)},uTipColor:{value:new tt(Wh.tip)}},e=new ae;e.add(eR(),JA(t),QA()),e.position.set(ei.x,ei.y+.1,ei.z),n.add(e);let i=[t.uGuestA.value,t.uGuestB.value];return{object:e,named:{sciName:"Entacmaea quadricolor",position:new v(ei.x,ei.y+.4,ei.z),radius:.85},update(s,r){let o=t.uOpen;o.value+=(r.anemone.openness-o.value)*ne(.6,s),e.scale.setScalar(.9+.1*o.value);let a=0;for(let c of r.animals){if(c.species!=="clown"||a>=i.length)continue;let{x:l,y:h,z:u}=c.view.position;i[a++].set(l,h,u,.12+c.length*.28)}}}}function n_(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ce,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=e_(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=e_(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function e_(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Pe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ki(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0}),e}var i_=`
  uniform float uReflection; // how much of the room a thing mirrors

  // How much of a bright panel is seen at a point of its wall: 'half' its size, 'blur' at its edges.
  float panel(vec2 fromMiddle, vec2 halfSize, float blur) {
    vec2 inside = halfSize - abs(fromMiddle);
    vec2 seen = smoothstep(-blur, blur, inside) * min(vec2(1.0), halfSize / blur);
    return seen.x * seen.y;
  }

  // The light that comes from a direction, for a mirror as rough as this one.
  vec3 roomLight(vec3 from, float rough) {
    vec3 dir = normalize(from);
    float spread = 0.03 + 1.5 * rough * rough;
    vec3 light = mix(vec3(0.05, 0.04, 0.03), vec3(0.102, 0.074, 0.058), smoothstep(-spread, spread, dir.y + 0.25));

    float toWindow = 14.9 / max(-dir.x, 0.05);
    light += vec3(6.9, 7.3, 7.9) * step(dir.x, 0.0)
      * panel(dir.yz * toWindow - vec2(5.5, 5.0), vec2(3.5, 4.5), spread * toWindow);
    float toCeiling = 11.9 / max(dir.y, 0.05);
    vec2 above = dir.xz * toCeiling;
    light += step(0.0, dir.y) * (
      vec3(5.9, 4.5, 2.9) * panel(above - vec2(9.0, 6.0), vec2(2.0), spread * toCeiling)
      + vec3(1.0, 0.98, 0.94) * panel(above - vec2(0.0, 3.0), vec2(7.0, 5.0), spread * toCeiling));
    return light;
  }
`,nR=`
  {
    vec3 mirrored = mix(reflect(-geometryViewDir, geometryNormal), geometryNormal, pow2(material.roughness));
    radiance += roomLight(inverseTransformDirection(mirrored, viewMatrix), material.roughness) * uReflection;
    iblIrradiance += roomLight(inverseTransformDirection(geometryNormal, viewMatrix), 1.0) * PI * 1.4 * uReflection;
  }
`,s_=new Vi(new Uint8Array([255,255,255,255]),1,1);s_.needsUpdate=!0;function wn({color:n=16777215,picture:t=s_,roughness:e,metalness:i=0,reflection:s=0,opacity:r=1}){let o=new hi({color:n,map:t,roughness:e,metalness:i,...r<1?{opacity:r,transparent:!0}:vr});return o.onBeforeCompile=a=>{a.uniforms.uReflection={value:s},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${i_}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${nR}`)},o.customProgramCacheKey=()=>"room",o}function r_(){return new Fe({transparent:!0,depthWrite:!1,uniforms:{uReflection:{value:1.15}},vertexShader:`
      varying vec3 vNormalInRoom;
      varying vec3 vToEye;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vNormalInRoom = normal; // the panes stand square to the room
        vToEye = cameraPosition - world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vNormalInRoom;
      varying vec3 vToEye;
      ${i_}

      void main() {
        vec3 toEye = normalize(vToEye);
        float facing = clamp(dot(vNormalInRoom, toEye), 0.0, 1.0);
        float mirrors = 0.04 + 0.96 * pow(1.0 - facing, 5.0);
        vec3 mirrored = roomLight(reflect(-toEye, vNormalInRoom), 0.05) * mirrors * uReflection;

        const vec3 TINT = vec3(0.32, 0.4, 0.37);
        const float BODY = 0.05;
        float seen = clamp(BODY + dot(mirrored, vec3(0.3, 0.5, 0.2)), 0.0, 1.0);
        gl_FragColor = vec4((TINT * BODY + mirrored) / seen, seen);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}var iR=Object.freeze({lift:.95,shake:2.6,back:1.05}),sc=.4,Gd=(n,t)=>{let e=n.map(([s,r])=>new gt(s,r)),i=new Ht(new ur(e,48),t);return i.castShadow=!0,i.receiveShadow=!0,i};function sR(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i);let s="#17130f",r=()=>{n.beginPath(),n.ellipse(0,0,78,45,0,0,ft)};for(let[o,a]of[[s,1],["#f47a1c",.86]])n.fillStyle=o,n.beginPath(),n.moveTo(66,0),n.quadraticCurveTo(98,-44*a,118+4*a,-30*a),n.quadraticCurveTo(124+7*a,0,118+4*a,30*a),n.quadraticCurveTo(98,44*a,66,0),n.fill();n.fillStyle="#e4660f",n.beginPath(),n.moveTo(-34,-38),n.quadraticCurveTo(-8,-72,18,-48),n.quadraticCurveTo(38,-62,54,-28),n.lineTo(40,-10),n.lineTo(-34,-20),n.fill(),n.beginPath(),n.moveTo(-6,38),n.quadraticCurveTo(16,68,40,30),n.fill(),r(),n.fillStyle="#f98324",n.fill(),n.save(),r(),n.clip();for(let[o,a]of[[-42,15],[6,22],[58,13]])n.fillStyle=s,n.fillRect(o-a/2-4,-60,a+8,120),n.fillStyle="#ffffff",n.fillRect(o-a/2,-60,a,120);n.restore(),n.fillStyle=s,n.beginPath(),n.arc(-60,-8,6.5,0,ft),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(-62,-10,2.2,0,ft),n.fill(),n.restore()}function rR(){let n=Ki(1024,400),t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,400);e.addColorStop(0,"#0a6a96"),e.addColorStop(1,"#084a70"),t.fillStyle=e,t.fillRect(0,0,1024,400),t.fillStyle="#0d7fa8";for(let r=0;r<=1024;r+=128)t.beginPath(),t.ellipse(r,404,96,70,0,0,ft),t.fill();t.strokeStyle="#ff8a5c",t.lineCap="round";for(let[r,o]of[[250,-1],[770,1]])for(let a=-2;a<=2;a++)t.lineWidth=12-Math.abs(a)*2,t.beginPath(),t.moveTo(r,385),t.quadraticCurveTo(r+a*14,320,r+a*34+o*8,262+Math.abs(a)*16),t.stroke();t.fillStyle="rgba(255, 255, 255, 0.35)";for(let[r,o,a]of[[398,150,9],[380,118,6],[650,190,8],[664,160,5],[140,170,8],[884,120,8]])t.beginPath(),t.arc(r,o,a,0,ft),t.fill();let i=["#e2553a","#e9a23b","#7aa83c","#b5652a"];for(let r=0;r<26;r++)t.fillStyle=i[r%i.length],t.beginPath(),t.ellipse(60+r*197%900,40+r*71%70,9,5,r,0,ft),t.fill();sR(t,512,215,1.3),t.fillStyle="#f3ead2",t.fillRect(0,0,1024,14),t.fillRect(0,386,1024,14);let s=new jn(n);return s.colorSpace=ke,s.anisotropy=8,s}function o_(n,{home:t}){let e=new ae,i=wn({color:15985362,roughness:.3,reflection:1}),s=wn({color:14239754,roughness:.3,reflection:1}),r=wn({color:7030054,roughness:1,reflection:0});e.add(Gd([[0,0],[.38,0],[.43,.03],[.44,.08],[.44,1.02],[.42,1.1],[.35,1.17],[.33,1.2],[.33,1.24]],i),Gd([[.37,1.19],[.375,1.21],[.375,1.33],[.36,1.35],[.2,1.35],[.2,1.33]],s));let o=new Ht(new li(.446,.446,.8,64,1,!0,Math.PI,ft),wn({picture:rR(),roughness:.36,reflection:1}));o.position.y=.55,e.add(o);let a=new zn(.014,.11,.014).translate(0,1.27,.377),c=new Ht(n_(Array.from({length:36},(T,M)=>a.clone().rotateY(M/36*ft))),s),l=new Ht(new hr(.2,24).rotateX(-Math.PI/2),r);l.position.y=1.335;let h=new ae,u=Gd([[0,0],[.235,0],[.235,.03],[.22,.045],[0,.045]],s);u.position.x=-.24,h.position.set(.24,1.352,0),h.add(u),e.add(c,l,h);let f=new Ht(new li(.62,.62,1.75,12),new vn({visible:!1}));f.position.y=.7,e.add(f);let d=-.2,m=new v(fn.bottle.x+1.12,pt.height+1.25,fn.bottle.z);e.position.copy(t),e.rotation.y=d,n.add(e);let _=-1,p=null,g=!1,x=0;return{object:e,hitTarget:f,mouth:new v(fn.bottle.x+.2,pt.height+.75,fn.bottle.z),get busy(){return _>=0},pour(T){_>=0||(_=0,g=!1,p=T)},refuse(){x=.5},update(T){if(x>0&&(x=Math.max(0,x-T),e.rotation.z=Math.sin(x*38)*.06*x*2),_<0)return;_+=T;let{lift:M,shake:E,back:w}=iR,R=yr(qe(_/M)),y=yr(qe((_-M-E)/w)),A=R*(1-y),C=yr(qe((_-M*.55)/(M*.6)))*(1-yr(qe((_-M-E+.1)/(w*.55)))),P=_>M&&_<M+E?Math.sin((_-M)*21):0;!g&&_>M-.05&&(g=!0,p?.()),e.position.lerpVectors(t,m,A),e.position.x+=Math.sin(A*Math.PI)*.55,e.position.y+=Math.max(0,Math.min(A*3,1)-A)*2.2+P*.07,e.rotation.set(0,d*(1-A),C*2.25+P*.07),h.rotation.z=-C*2.3,_>M+E+w&&(_=-1,e.position.copy(t),e.rotation.set(0,d,0),h.rotation.z=0)}}}var a_={type:"change"},Xd={type:"start"},l_={type:"end"},Xh=new ps,c_=new Zn,oR=Math.cos(70*gd.DEG2RAD),nn=new v,Hn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wd=1e-6,Yh=class extends ka{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Gs.ROTATE,TWO:Gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new kt,this._lastTargetPosition=new v,this._quat=new kt().setFromUnitVectors(t.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _o,this._sphericalDelta=new _o,this._scale=1,this._panOffset=new v,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new v,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cR.bind(this),this._onPointerDown=aR.bind(this),this._onPointerUp=lR.bind(this),this._onContextMenu=gR.bind(this),this._onMouseWheel=fR.bind(this),this._onKeyDown=dR.bind(this),this._onTouchStart=pR.bind(this),this._onTouchMove=mR.bind(this),this._onMouseDown=hR.bind(this),this._onMouseMove=uR.bind(this),this._interceptControlDown=_R.bind(this),this._interceptControlUp=xR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(a_),this.update(),this.state=_e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;nn.copy(e).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Hn:i>Math.PI&&(i-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=nn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new v(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new v(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xh.origin.copy(this.object.position),Xh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xh.direction))<oR?this.object.lookAt(this.target):(c_.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xh.intersectPlane(c_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wd||this._lastTargetPosition.distanceToSquared(this.target)>Wd?(this.dispatchEvent(a_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hn/60*this.autoRotateSpeed*t:Hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){nn.setFromMatrixColumn(e,0),nn.multiplyScalar(-t),this._panOffset.add(nn)}_panUp(t,e){this.screenSpacePanning===!0?nn.setFromMatrixColumn(e,1):(nn.setFromMatrixColumn(e,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(t),this._panOffset.add(nn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function aR(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cR(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function lR(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(l_),this.state=_e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hR(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=_e.DOLLY;break;case Vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}break;case Vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Xd)}function uR(n){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function fR(n){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(n.preventDefault(),this.dispatchEvent(Xd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(l_))}function dR(n){this.enabled!==!1&&this._handleKeyDown(n)}function pR(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=_e.TOUCH_ROTATE;break;case Gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=_e.TOUCH_DOLLY_PAN;break;case Gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(Xd)}function mR(n){switch(this._trackPointer(n),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=_e.NONE}}function gR(n){this.enabled!==!1&&n.preventDefault()}function _R(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xR(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var yR=n=>n*Math.PI/180,Yd={target:[.38,3.3,0],from:[.5,4.6]},vR={target:[.45,3.05,0],from:[1.6,4.3]},qd=Object.freeze({wide:Zh({narrowest:1,size:[2e3,908],...vR,distance:12,slope:qh(38)}),square:Zh({narrowest:4/5,size:[1598,1600],...Yd,distance:10.8,slope:qh(44)}),card:Zh({narrowest:5/8,size:[1120,1800],...Yd,distance:12.36,slope:qh(44)*.72/(1120/1800)}),tall:Zh({narrowest:0,size:[900,2140],...Yd,distance:17.8,slope:qh(44)*.5/(900/2140)})});function qh(n){return Math.tan(yR(n)/2)}function Zh({narrowest:n,size:t,from:e,distance:i,target:s,slope:r}){let o=[...e,i];return Object.freeze({narrowest:n,size:t,aspect:t[0]/t[1],position:o,target:s,slope:r})}function SR(n){return Object.keys(qd).find(t=>n>=qd[t].narrowest)}function Zd(n,t=SR(n)){let{position:e,target:i,slope:s,aspect:r}=qd[t];return{position:e,target:i,slope:n>r?s*r/n:s}}var MR=1.4,bR=2,h_=13,ER=.03,wR=.1,TR=120,AR=.1,u_=.15,f_=.55,RR=new v(-pt.halfWidth+.2,.3,-pt.halfDepth+.2),CR=new v(pt.halfWidth+.9,pt.waterLevel,pt.halfDepth-.2);function d_(n,t){let e=new yn(38,1,.04,90),i=new Yh(e,n);Object.assign(i,{enableDamping:!0,dampingFactor:.07,minDistance:.7,maxDistance:24,minPolarAngle:.5,maxPolarAngle:1.62,panSpeed:.6,rotateSpeed:.55,zoomSpeed:.8});let s=1,r=!1,o={frames:0,seconds:0},a=null,c=null;function l(){let{position:x,target:T}=Zd(e.aspect);return{position:new v(...x),target:new v(...T)}}function h(){let x=n.clientWidth,T=n.clientHeight;if(r=!1,!x||!T)return;let M=Math.min(window.devicePixelRatio||1,bR)*s;n.width===Math.floor(x*M)&&n.height===Math.floor(T*M)||(t.setPixelRatio(M),t.setSize(x,T,!1)),e.aspect=x/T,e.fov=Math.atan(Zd(e.aspect).slope)*360/Math.PI,e.updateProjectionMatrix()}function u(){let{position:x,target:T}=l();c={progress:0,fromPosition:e.position.clone(),fromTarget:i.target.clone(),position:x,target:T}}function f(x){if(r&&h(),c){c.progress=Math.min(1,c.progress+x/MR);let T=1-(1-c.progress)**3;e.position.lerpVectors(c.fromPosition,c.position,T),i.target.lerpVectors(c.fromTarget,c.target,T),c.progress>=1&&(c=null)}i.target.clamp(RR,CR),e.position.y<.25&&(e.position.y=.25),i.update()}function d(){t.setViewport(0,0,n.clientWidth,n.clientHeight)}function m(x){s=Math.min(Math.max(x,f_),1),h()}function _(x){x>h_&&m(Math.sqrt(h_/x))}function p(x){if(!o||x>wR||(o.frames++,o.seconds+=x,o.frames<TR))return;let T=o.seconds/o.frames;o={frames:0,seconds:0},a&&T>a*(1-AR)?(m(s+u_),o=null):T>ER&&s>f_?(a=T,m(s-u_)):a=null}new ResizeObserver(()=>r=!0).observe(n),i.addEventListener("start",()=>c=null),h();let g=l();return e.position.copy(g.position),i.target.copy(g.target),i.update(),{camera:e,controls:i,update:f,goHome:u,fillCanvas:d,fitTo:_,watchFrameTime:p}}var IR={key:"chitin",vertexHead:`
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
  `};function rc({glass:n=!1,grain:t=220,mottle:e=.25,flecks:i=0,fleckColor:s=16777215,glow:r=.3}={}){let o=new Kn({vertexColors:!0,roughness:.38,clearcoat:.8,clearcoatRoughness:.22,...n?{transparent:!0}:vr});return En(o,{...IR,keepInsideTank:!0,keepOutOfRock:!0,uniforms:{...Ro([t,t*2.7,[t*1.6,17]]),uMottle:{value:e},uFlecks:{value:i},uFleckColor:{value:new tt(s)},uGlow:{value:r}}})}var PR=new Je,p_=new kt,m_=new v,Sr=new v,Io=new v,g_=new wt;function me(n,t=0,e=0,i=0){p_.setFromEuler(PR.set(t,e,i)),n.quaternion.multiplyQuaternions(n.userData.rest,p_)}function De(n,t){return .6*Math.sin(n+t*12.9898)+.4*Math.sin(n*1.618+t*78.233)}function __(n,t,e,i){let s=n/t+i*3.7,r=Math.floor(s),o=.15+.6*Math.abs(Math.sin(r*91.7+i*47.3)),a=(s-r-o)*t/e;return a<=0||a>=1?0:Math.sin(a*Math.PI)**2}function jh(n,t,e,i){Sr.copy(i).normalize(),Io.copy(e).addScaledVector(Sr,-e.dot(Sr)),Io.lengthSq()<1e-8&&Io.set(Sr.y,0,-Sr.x),Io.normalize(),m_.crossVectors(Sr,Io),g_.makeBasis(m_,Sr,Io),n.quaternion.setFromRotationMatrix(g_),n.position.copy(t)}var x_=new v(1,0,0),Po=new v,Mr=new v,Kh=new v,jd=new v,y_=new wt;function Lo({upper:n,middle:t,lower:e},{lengths:i,wrist:s=[.15,1.2]}){let[r,o,a]=i,l=(r+(h=>Math.sqrt(o**2+a**2+2*o*a*Math.cos(h)))(s[0]))*.985;return{upper:n,middle:t,lower:e,upperLength:r,middleLength:o,lowerLength:a,wrist:s,longest:l,shortest:l*.12,stretch:0}}function No(n,t,e){let{upper:i,middle:s,lower:r,upperLength:o,middleLength:a,lowerLength:c,wrist:l}=n;Po.subVectors(t,i.position);let h=Rt(Po.length(),n.shortest,n.longest);Po.normalize(),n.stretch=(h-n.shortest)/(n.longest-n.shortest);let u=ct(l[1],l[0],lt(0,1,n.stretch)),f=Math.sqrt(a**2+c**2+2*a*c*Math.cos(u)),d=Math.atan2(c*Math.sin(u),a+c*Math.cos(u)),m=(o**2+h**2-f**2)/(2*o*h),_=(o**2+f**2-h**2)/(2*o*f),p=Math.acos(Rt(m,-1,1)),g=Math.PI-Math.acos(Rt(_,-1,1));Mr.crossVectors(e,Po),Mr.lengthSq()<1e-10&&Mr.set(1,0,0),Mr.normalize(),Kh.crossVectors(Po,Mr),jd.copy(Po).multiplyScalar(Math.cos(p)).addScaledVector(Kh,Math.sin(p)),Kh.crossVectors(jd,Mr),y_.makeBasis(Mr,Kh,jd),i.quaternion.setFromRotationMatrix(y_),s.quaternion.setFromAxisAngle(x_,g-d),r.quaternion.setFromAxisAngle(x_,u)}var LR=[1,.72,.46],Kd=.003,oc=new v,$h=new v,$d=new v,br=new v,Er=new v,NR=new v;function Jd(n){let t=(n.y-bn(n.x,n.z))*.9;return Math.min(ee(n.x,n.y,n.z),t)}function Jh(n,t){let e=n.map(({home:h,hip:u,reach:f,neighbours:d})=>({home:h,hip:u,reach:f,neighbours:d,position:new v,lift:0,rest:new v,from:new v,to:new v,swing:-1,duration:0,strain:0})),i=0,s=null,r=(h,u,f)=>{let d=t.reachUp+t.reachDown,m=!1;for(let _ of LR)if(Er.lerpVectors($d,h,_).addScaledVector(br,t.reachUp),!(Jd(Er)<=0)){m=!0;for(let p=0;p<d;){let g=Jd(Er);if(g<Kd)break;let x=Math.max(g*.8,Kd*.5);Er.addScaledVector(br,-x),p+=x}if(Jd(Er)<Kd&&Er.distanceTo(u)<f*.96){h.copy(Er);return}}h.lerpVectors($d,h,.3),m&&h.addScaledVector(br,-t.reachDown*.5)},o=(h,u,f)=>NR.copy(h.hip).applyMatrix4(s).addScaledVector(oc,f*u),a=h=>h.neighbours.every(u=>e[u].swing<0);function c(h,u){let f=t.stride/t.swing[1];h.duration=Rt(.42*t.stride/Math.max(u,1e-4),t.swing[0],t.swing[1]);let d=u*h.duration+t.stride*.45*qe(u/f);h.from.copy(h.position),h.to.copy(h.rest).addScaledVector(oc,d),r(h.to,o(h,h.duration,u),h.reach),h.swing=0}let l=h=>{s=h,$d.setFromMatrixPosition(h),br.setFromMatrixColumn(h,1).normalize()};return{feet:e,gait:t,airborne:0,plantAll(h){l(h),oc.set(0,0,0);for(let u of e)u.position.copy(u.home).applyMatrix4(h),r(u.position,o(u,0,0),u.reach),u.swing=-1,u.lift=0},update(h,u,f){l(h);let d=u.length();oc.copy(u),d>1e-5&&oc.divideScalar(d),i=d<t.stride*.2?i+f:0;let m=0;for(let p of e)p.rest.copy(p.home).applyMatrix4(h),p.swing>=0&&(p.swing+=f/p.duration,p.swing>=1?(p.position.copy(p.to),p.swing=-1,p.lift=0):(p.lift=Math.sin(p.swing*Math.PI),p.position.lerpVectors(p.from,p.to,lt(0,1,p.swing)).addScaledVector(br,t.lift*p.lift))),m+=p.lift,$h.subVectors(p.position,p.rest),$h.addScaledVector(br,-$h.dot(br)),p.strain=$h.length(),p.position.distanceTo(o(p,0,0))>p.reach&&(p.strain+=t.stride);this.airborne=m/e.length;let _=t.stride*(i>.6?.2:.5);for(;;){let p=null;for(let g of e)g.swing>=0||g.strain<_||p&&p.strain>=g.strain||a(g)&&(p=g);if(!p)break;c(p,d)}}}}var DR=18,OR=5,UR=.35,v_=1.3,FR=2.5;function S_(n){let t=[n[0]];for(;t.length<Math.min(DR,n.length);){let e=null,i=-1;for(let s of n){let r=Math.min(...t.map(o=>o.distanceToSquared(s)));r<=i||(i=r,e=s)}t.push(e)}return t}function M_(){let n=new kt,t=new kt,e=new kt,i=new kt,s=new kt,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v;function u(f,d,m){let _=0;i.multiplyQuaternions(n,f.quaternion);for(let p of d){r.copy(p).applyQuaternion(i),o.copy(r).add(f.position).applyMatrix4(m);let g=-ee(o.x,o.y,o.z);g<=_||(_=g,a.copy(r),c.copy(o))}return _}return function(d,m,_,p){n.slerp(t,ne(FR,p)),s.setFromRotationMatrix(_).invert();for(let g=0;g<OR;g++){let x=u(d,m,_);if(x===0)break;gs(c.x,c.y,c.z,l).applyQuaternion(s);let T=h.crossVectors(a,l).length();if(T<1e-4)break;e.setFromAxisAngle(h.divideScalar(T),Math.min(x/T,UR)),n.premultiply(e);let M=n.angleTo(t);M>v_&&n.slerp(t,1-v_/M)}d.quaternion.premultiply(n)}}var Do=0,ac=1;function dn(n,t=0,e=1){let i=[];for(let s=0;s<=n;s++)i.push(ct(t,e,s/n));return i}function Ke(n){return dn(n,0,ft).slice(0,n)}function Nn(n){return t=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++){let[i,s]=n[e];if(t>i)continue;let[r,o]=n[e-1],a=(t-r)/(i-r);return ct(o,s,a*a*(3-2*a))}return n[n.length-1][1]}}function Zs(n,t,e){let i=Math.abs(n-t)/e;return i>=1?0:(1-i*i)**2}function Qh(){let n=[],t=[],e=[],i=[],s=[],r=[],o=[],a=[[],[]],c=new wt,l=new wt().makeScale(-1,1,1),h=new v,u=new v,f=new gt,d=new tt,m=new v,_=new v,p=new v,g={bone:null,next:null,blend:0};function x(w,R=[0,0,0],y=[0,0,0]){let A=new fo;return A.position.fromArray(R),A.rotation.fromArray(y),A.userData.rest=A.quaternion.clone(),A.userData.index=n.length,n.push(A),w&&w.add(A),A}function T(w,R){let{stations:y,angles:A,section:C,paint:P}=R,{spine:N,frame:F,skin:L,glass:z=!1,thin:j=!1,mirror:X=!1}=R;w.updateWorldMatrix(!0,!1),c.copy(w.matrixWorld),X&&c.multiply(l),F&&c.multiply(F);let Q=t.length/3,H=A.length;for(let st of y){N?N(st,h.set(0,0,0)):h.set(0,0,st),g.bone=w,g.next=null,g.blend=0,L&&L(st,g);for(let at of A){C(st,at,f.set(0,0)),u.set(h.x+f.x,h.y+f.y,h.z).applyMatrix4(c),t.push(u.x,u.y,u.z),e.push(0,0,0);let Ot=P(st,at,d.setRGB(1,1,1))??1;i.push(d.r,d.g,d.b,Ot),j?(p.copy(h).applyMatrix4(c),s.push(u.x-p.x,u.y-p.y,u.z-p.z)):s.push(0,0,0);let it=g.next?g.next.userData.index:0;r.push(g.bone.userData.index,it,0,0),o.push(1-g.blend,g.blend,0,0)}}let K=a[z?ac:Do],W=K.length;for(let st=0;st<y.length-1;st++)for(let at=0;at<H;at++){let Ot=Q+st*H+at,it=Ot+H,rt=Q+st*H+(at+1)%H,B=rt+H;X?K.push(Ot,rt,it,it,rt,B):K.push(Ot,it,rt,it,B,rt)}M(K,W,Q,y.length*H)}function M(w,R,y,A){for(let C=R;C<w.length;C+=3){p.fromArray(t,w[C]*3),m.fromArray(t,w[C+1]*3).sub(p),_.fromArray(t,w[C+2]*3).sub(p),m.cross(_);for(let P=0;P<3;P++){let N=w[C+P]*3;e[N]+=m.x,e[N+1]+=m.y,e[N+2]+=m.z}}for(let C=y;C<y+A;C++)p.fromArray(e,C*3),p.lengthSq()<1e-20&&p.set(0,1,0),p.normalize().toArray(e,C*3)}function E(w,R){let y=new ce;y.setAttribute("position",new zt(t,3)),y.setAttribute("normal",new zt(e,3)),y.setAttribute("color",new zt(i,4)),y.setAttribute("thinOffset",new zt(s,3)),y.setAttribute("skinIndex",new lr(r,4)),y.setAttribute("skinWeight",new zt(o,4));let A=R&&a[ac].length>0;y.setIndex(A?a[Do].concat(a[ac]):a[Do]),A&&(y.addGroup(0,a[Do].length,Do),y.addGroup(a[Do].length,a[ac].length,ac));let C=new Ra(y,A?[w,R]:w);return n[0].updateMatrixWorld(!0),C.bind(new Ca(n)),C.frustumCulled=!1,C.castShadow=!0,C.receiveShadow=!0,C}return{bone:x,tube:T,build:E}}function tu(n,t,e,i,{wrap:s=!1,flipped:r=!1}={}){let o=new ImageData(t,e),a=new Uint32Array(o.data.buffer),c=r?i:-i,l=t-1;for(let h=0;h<e;h++){let u=h*t,f=Math.max(h-1,0)*t,d=Math.min(h+1,e-1)*t;for(let m=0;m<t;m++){let _=u+(m>0?m-1:s?l:0),p=u+(m<l?m+1:s?0:l),g=(n[_]-n[p])*i,x=(n[d+m]-n[f+m])*c,T=127.5/Math.sqrt(g*g+x*x+1);a[u+m]=4278190080|T+127.5<<16|x*T+127.5<<8|g*T+127.5}}return o}var Le=512,Oe=512,ni=.9,Vn=(n,t)=>{let e=n>>16&255,i=n>>8&255,s=n&255;return`rgba(${e}, ${i}, ${s}, ${t})`};function BR(n){let t=Ki(Le,Oe),e=t.getContext("2d"),i=an(n),s=r=>{for(let o of[-Le,0,Le])e.save(),e.translate(o,0),r(),e.restore()};return{canvas:t,random:i,wash(r,o){let a=e.createLinearGradient(0,0,0,Oe);a.addColorStop(0,Vn(r,1)),a.addColorStop(1,Vn(o,1)),e.fillStyle=a,e.fillRect(0,0,Le,Oe)},clouds(r,{color:o,alpha:a,size:c,from:l=0,to:h=ni}){for(let u=0;u<r;u++){let f=i.next()*Le,d=i.range(l,h)*Oe,m=i.range(c*.5,c);s(()=>{let _=e.createRadialGradient(f,d,0,f,d,m);_.addColorStop(0,Vn(o,a)),_.addColorStop(1,Vn(o,0)),e.fillStyle=_,e.fillRect(f-m,d-m,m*2,m*2)})}},spiralBand(r,o,{color:a,alpha:c,ragged:l=.004}){e.fillStyle=Vn(a,c);let h=4,u=()=>(i.next()-.5)*2*l*Oe,f=u(),d=u();for(let m=0;m<Le;m+=h){f=ct(f,u(),.5),d=ct(d,u(),.5);let _=r*Oe+f;e.fillRect(m,_,h,o*Oe+d-_)}},marks(r,o,{color:a,alpha:c,length:l,thickness:h,offset:u=0,jitter:f=.25,gaps:d=0}){e.fillStyle=Vn(a,c);for(let m=0;m<o;m++){if(i.next()<d)continue;let _=(m+u+(i.next()-.5)*f)/o*Le,p=r*Oe+(i.next()-.5)*h*.4,g=l*i.range(.7,1.2);s(()=>{e.beginPath(),e.ellipse(_,p,g/2,h/2,0,0,ft),e.fill()})}},flames(r,{color:o,alpha:a,from:c,to:l,width:h,slant:u,zigzag:f,gaps:d=0}){e.fillStyle=Vn(o,a);let m=9;for(let _=0;_<r;_++){if(i.next()<d)continue;let p=(_+i.range(-.2,.2))/r*Le,g=[],x=[];for(let M=0;M<=m;M++){let E=M/m,w=ct(c,l,E)*Oe,R=(M%2===0?-1:1)*f+i.range(-.3,.3)*f,y=p+u*E+R,A=h/2*i.range(.6,1.2)*Math.sin(ct(.25,.9,E)*Math.PI);g.push([y-A,w]),x.push([y+A,w])}let T=[...g,...x.reverse()];s(()=>{e.beginPath(),e.moveTo(...T[0]);for(let M of T)e.lineTo(...M);e.closePath(),e.fill()})}},zigzag(r,o,{color:a,alpha:c,height:l,weight:h}){let u=Array.from({length:o*2},()=>i.range(.6,1.1));e.strokeStyle=Vn(a,c),e.lineWidth=h,e.lineJoin="round",s(()=>{e.beginPath();for(let f=0;f<=o*2;f++){let d=f%2?.5:-.5,m=f/(o*2)*Le,_=(r+d*l*u[f%u.length])*Oe;f===0?e.moveTo(m,_):e.lineTo(m,_)}e.stroke()})},growthLines(r,{color:o,alpha:a}){for(let c=0;c<r;c++)e.fillStyle=Vn(o,a*i.range(.3,1)),e.fillRect(i.next()*Le,0,i.range(.6,1.6),ni*Oe)},wornCrests(r,{color:o,alpha:a,width:c,from:l,to:h}){for(let u=0;u<r;u++){let f=u/r*Le;s(()=>{let d=e.createLinearGradient(f-c,0,f+c,0);d.addColorStop(0,Vn(o,0)),d.addColorStop(.5,Vn(o,a*i.range(.6,1))),d.addColorStop(1,Vn(o,0)),e.fillStyle=d,e.fillRect(f-c,l*Oe,c*2,(h-l)*Oe)})}},flecks(r,{color:o,alpha:a,size:c=1.5,from:l=0,to:h=ni}){e.fillStyle=Vn(o,a);for(let u=0;u<r;u++){let f=i.range(.5,c);e.fillRect(i.next()*Le,i.range(l,h)*Oe,f,f)}},shade(r,{width:o,alpha:a}){let c=r*Oe,l=o*Oe,h=e.createLinearGradient(0,c-l,0,c+l);h.addColorStop(0,"rgba(30, 18, 12, 0)"),h.addColorStop(.5,`rgba(30, 18, 12, ${a})`),h.addColorStop(1,"rgba(30, 18, 12, 0)"),e.fillStyle=h,e.fillRect(0,c-l,Le,l*2)},plain(r){e.fillStyle=Vn(r,1),e.fillRect(0,ni*Oe,Le,Oe)}}}var zR=[function(t,{upper:e,lower:i,ribCount:s}){t.wash(15327696,14208438),t.clouds(46,{color:9206370,alpha:.3,size:60}),t.clouds(20,{color:5193780,alpha:.26,size:34,from:e,to:i}),t.growthLines(110,{color:6048312,alpha:.16});let r=5;for(let o=0;o<r;o++){let a=ct(e,i,(o+.5)/r),c={color:3350810,alpha:.85,length:11,thickness:5.5,gaps:.18};t.marks(a,s*2,{...c,offset:.5}),t.marks(a,s,{color:16512746,alpha:.7,length:9,thickness:7,jitter:.1})}for(let o=0;o<7;o++){let a=ct(i+.02,ni-.04,o/6);t.marks(a,22,{color:3810844,alpha:.7,length:9,thickness:3.5,gaps:.25})}t.flecks(900,{color:4008994,alpha:.4}),t.shade(e,{width:.022,alpha:.5}),t.plain(15853786)},function(t,{upper:e,lower:i}){t.wash(15391170,14863796),t.clouds(30,{color:12881798,alpha:.22,size:70}),t.clouds(18,{color:8227406,alpha:.16,size:80});let s={color:8135732,from:e-.01,to:i+.01};t.flames(8,{...s,alpha:.82,width:40,slant:46,zigzag:7,gaps:.08}),t.flames(8,{...s,alpha:.5,width:16,slant:46,zigzag:9,gaps:.3}),t.flames(16,{color:9057088,alpha:.7,from:i+.01,to:ni-.06,width:15,slant:-30,zigzag:4,gaps:.15}),t.growthLines(90,{color:4992038,alpha:.12});let r=6;for(let o=0;o<r;o++){let a=ct(e,i,(o+.5)/r);t.marks(a,40,{color:16314080,alpha:.42,length:7,thickness:6,jitter:.1})}t.flecks(600,{color:4860458,alpha:.3}),t.shade(e,{width:.02,alpha:.5}),t.shade(i,{width:.014,alpha:.25}),t.plain(15328991)},function(t,{upper:e,lower:i,ribCount:s}){t.wash(13809034,13017975),t.clouds(36,{color:10910798,alpha:.3,size:60});let r={color:6175522,alpha:.78,ragged:.006};t.spiralBand(e+.004,e+.034,r),t.spiralBand(ct(e,i,.62),ct(e,i,.86),r),t.spiralBand(i+.11,i+.17,{...r,alpha:.6});for(let o=0;o<22;o++){let a=ct(e,ni-.03,o/21);t.spiralBand(a,a+.003,{color:5059104,alpha:.28,ragged:.001})}t.wornCrests(s,{color:15983558,alpha:.6,width:10,from:e,to:i+.12}),t.growthLines(80,{color:4861982,alpha:.13}),t.flecks(700,{color:4139548,alpha:.3}),t.shade(e,{width:.022,alpha:.55}),t.plain(15918800)},function(t,{upper:e}){t.wash(15186326,14457714),t.clouds(30,{color:13204046,alpha:.28,size:90}),t.clouds(24,{color:16047300,alpha:.3,size:70}),t.spiralBand(e-.01,e+.035,{color:16248029,alpha:.9,ragged:.005});let i=ni-.2-e;for(let s=0;s<3;s++){let r=e+i*(.24+s*.3);t.spiralBand(r-.03,r+.03,{color:16114380,alpha:.75,ragged:.006}),t.zigzag(r,26,{color:7289378,alpha:.8,height:.042,weight:3})}t.spiralBand(ni-.17,ni,{color:16183010,alpha:.9,ragged:.01}),t.growthLines(130,{color:8012840,alpha:.1}),t.shade(e,{width:.016,alpha:.4}),t.plain(16248804)}],kR=[{cords:5,baseCords:7,cordHeight:1,beads:.75,beadsPerTurn:26,growth:.1,strength:5},{cords:6,baseCords:9,cordHeight:.8,beads:.9,beadsPerTurn:40,growth:.1,strength:4.5},{cords:9,baseCords:8,cordHeight:.5,beads:.35,beadsPerTurn:12,growth:.16,strength:3.5},{cords:0,baseCords:0,cordHeight:0,beads:0,beadsPerTurn:0,growth:.1,strength:1.6}];function HR(n,{upper:t,lower:e},i){let s=new Float32Array(Le*Oe),r=new Float32Array(Le);for(let c=0;c<Le;c++)r[c]=i.next()<.12?i.next():0;let o=c=>.5+.5*Math.cos(c*ft),a=new Float32Array(Le);for(let c=0;c<Le;c++)a[c]=ct(1,o(c/Le*n.beadsPerTurn),n.beads);for(let c=0;c<Oe;c++){let l=c/Oe,h=lt(t-.01,t+.01,l)*lt(e+.01,e-.01,l),u=lt(e,e+.02,l)*lt(ni,ni-.04,l),f=o((l-t)/(e-t)*n.cords+.5)**1.5,d=o((l-e)/(ni-e)*n.baseCords)**1.5,m=(f*h+d*u*.7)*n.cordHeight,_=Math.max(h,u);for(let p=0;p<Le;p++)s[c*Le+p]=m*a[p]-r[p]*n.growth*_}return s}function VR(n,t){let e=Ki(Le,Oe);return e.getContext("2d").putImageData(tu(n,Le,Oe,t,{wrap:!0}),0,0),e}function b_(n,t){let e=new jn(n);return e.colorSpace=t,e.wrapS=Ei,e.wrapT=ci,e.flipY=!1,e.anisotropy=4,e}function E_(n,t,e){let i={upper:(e.axis-e.upper)/ft,lower:(e.axis-e.lower)/ft,ribCount:t.ribs?t.ribs.count:0},s=BR(101+n*37);zR[n](s,i);let r=kR[n],o=HR(r,i,s.random),a=VR(o,r.strength);return{pigment:b_(s.canvas,ke),relief:b_(a,Pi)}}var R_=[{name:"cerith",turns:9.4,growth:1.235,centre:{out:.085,down:.79},reach:{out:.112,down:.172},squareness:2.5,lean:-.1,spout:{toward:-1.95,length:.32,width:.3},ribs:{count:13,height:.05,sharpness:1.4},detail:[4,2,2,1],lip:{flare:.05,wall:.09,slant:.42,varix:0},size:1,rest:{roll:2.1}},{name:"top shell",turns:6.6,growth:1.55,centre:{out:.262,down:.735},reach:{out:.3,down:.215},squareness:3.6,lean:-.42,spout:null,ribs:{count:16,height:.035,sharpness:1},detail:[3,2,1],lip:{flare:.02,wall:.07,slant:.2,varix:0},size:.6,rest:{roll:2.6}},{name:"nassa",turns:6.6,growth:1.42,centre:{out:.138,down:.7},reach:{out:.2,down:.265},squareness:2.2,lean:-.06,spout:{toward:-1.9,length:.22,width:.26},ribs:{count:12,height:.085,sharpness:1.7},detail:[4,2,2,1],lip:{flare:.04,wall:.13,slant:.3,varix:.09},size:.66,rest:{roll:2.2}},{name:"moon snail",turns:3.9,growth:2.35,centre:{out:.25,down:.52},reach:{out:.36,down:.4},squareness:2.15,lean:.12,spout:null,ribs:null,detail:[44,30,20,14],lip:{flare:.015,wall:.06,slant:.34,varix:0},size:.52,rest:{roll:2.5}}],w_=.34,T_=3,np=n=>Math.exp(-n*n);function C_(n,t){let e=(n-t)%ft;return e>Math.PI?e-ft:e<-Math.PI?e+ft:e}function Qd(n,t,e){let i=[];for(let s=0;s<=e;s++)i.push(ct(n,t,s/e));return i}function ep(n,t){let{reach:e,squareness:i,lean:s,spout:r}=n,o=Math.abs(Math.cos(t-s))/e.out,a=Math.abs(Math.sin(t-s))/e.down,c=(o**i+a**i)**(-1/i);return r?c*(1+r.length*np(C_(t,r.toward)/r.width)):c}function GR(n){let{centre:t,growth:e}=n,i=.004,s=l=>{let h=ep(n,l);return[t.out+h*Math.cos(l),-t.down+h*Math.sin(l)]},r=(l,h)=>{let u=l-t.out,f=h+t.down;return Math.hypot(u,f)<ep(n,Math.atan2(f,u))},o=Math.PI/2;for(;o<Math.PI&&s(o)[0]>0;)o+=i;let a=o;for(;a>-Math.PI/2;a-=i){let[l,h]=s(a);if(!r(l*e,h*e))break}let c=a-i;for(;c>-Math.PI;c-=i){let[l,h]=s(c);if(r(l/e,h/e))break}return{axis:o,upper:a,lower:c}}function WR(n,t){let{centre:e,growth:i,ribs:s,lip:r,reach:o}=n,a=(c,l)=>{if(!s)return 0;let h=(.5+.5*Math.cos(c*ft*s.count))**s.sharpness,u=lt(t.upper+.05,t.upper-.35,l)*lt(t.lower-.9,t.lower+.1,l);return s.height*h*u};return function(l,h,u,f){let d=ep(n,h),m=lt(-.26,0,l),_=l+r.slant*m*(d*Math.sin(h)/o.down)*.16,p=i**_*(1+r.flare*lt(-.14,0,l)),g=r.varix*np((l+.05)/.035),x=d*(1+(a(_,h)+g)*(1-u))*(1-r.wall*u),T=p*(e.out+x*Math.cos(h)),M=p*(-e.down+x*Math.sin(h)),E=_*ft;return f.set(T*Math.cos(E),M,T*Math.sin(E))}}function XR(){let n={position:[],normal:[],uv:[],color:[],age:[],index:[]},t=new v,e=new v,i=new v;function s(o,a,c,l=!1){let h=n.position.length/3,u={position:new v,normal:new v,uv:new gt,color:new tt,age:0};for(let d=0;d<o;d++)for(let m=0;m<a;m++)u.normal.set(0,0,0),c(d,m,u),n.position.push(u.position.x,u.position.y,u.position.z),n.normal.push(u.normal.x,u.normal.y,u.normal.z),n.uv.push(u.uv.x,u.uv.y),n.color.push(u.color.r,u.color.g,u.color.b),n.age.push(u.age);let f=(d,m)=>h+d*a+m;for(let d=0;d<o-1;d++)for(let m=0;m<a-1;m++)n.index.push(f(d,m),f(d+1,m),f(d,m+1)),n.index.push(f(d+1,m),f(d+1,m+1),f(d,m+1));l&&r(h,o*a,(o-1)*(a-1)*6)}function r(o,a,c){let{position:l,normal:h,index:u}=n;for(let f=u.length-c;f<u.length;f+=3){t.fromArray(l,u[f]*3),e.fromArray(l,u[f+1]*3).sub(t),i.fromArray(l,u[f+2]*3).sub(t),e.cross(i);for(let d=0;d<3;d++){let m=u[f+d]*3;h[m]+=e.x,h[m+1]+=e.y,h[m+2]+=e.z}}for(let f=o;f<o+a;f++)t.fromArray(h,f*3).normalize().toArray(h,f*3)}return{data:n,addGrid:s}}function YR(n){let{turns:t,ribs:e,detail:i}=n,s=[0];for(let r=0;r<t;r++){let o=i[Math.min(r,i.length-1)],a=e?o*e.count:o;for(let c=1;c<=a;c++){let l=-r-c/a;l>-t&&s.push(l)}}return s.push(-t),s.reverse()}function qR(n){let t=GR(n),e=WR(n,t),{data:i,addGrid:s}=XR(),{turns:r,lip:o}=n,a=[t.axis,ct(t.axis,t.upper,.55)],c=Qd(t.upper,t.lower,7),l=[...a,...c,t.lower-.45],h=Qd(t.lower-.45,t.axis-ft,15).slice(1),u=[...l,...h],f=YR(n),d=f.findIndex(X=>X>=-1),m=f.slice(0,d+1),_=f.slice(d),p=new v,g=new v,x=new v,T=new v,M=new tt(16777215),E=(X,Q,H)=>{e(X,Q,0,H.position);let K=.002;T.subVectors(e(X,Q+K,0,g),e(X,Q-K,0,p)),x.subVectors(e(X+K,Q,0,g),e(X-K,Q,0,p)),H.normal.crossVectors(T,x),H.normal.lengthSq()<1e-16&&H.normal.set(0,1,0),H.normal.normalize(),H.uv.set(X,(t.axis-Q)/ft),H.age=Rt(-X/r,0,1);let W=np(C_(Q,t.upper)/.1);H.color.copy(M).multiplyScalar(1-.3*W)};s(m.length,l.length,(X,Q,H)=>{let K=X===0?t.axis:l[Q];E(m[X],K,H)}),s(_.length,u.length,(X,Q,H)=>{E(_[X],u[Q],H)});let w=.955,R=new tt(15984338),y=new tt(7030320),A=new tt(657158);s(T_+1,u.length,(X,Q,H)=>{let K=X/T_,W=.012*Math.sin(K*Math.PI);e(W,u[Q],K,H.position),H.uv.set(0,w),H.color.copy(R).lerp(y,K*.35),H.age=0},!0);let C=Qd(0,-w_,9);s(C.length+1,u.length,(X,Q,H)=>{let K=X===C.length,W=C[Math.min(X,C.length-1)];e(W,u[Q],K?1/o.wall:1,H.position);let st=-W/w_;H.uv.set(W,w),H.color.copy(R).lerp(y,lt(0,.25,st)),H.color.lerp(A,lt(.12,.8,st)),H.age=0},!0);let P=new ce;P.setAttribute("position",new zt(i.position,3)),P.setAttribute("normal",new zt(i.normal,3)),P.setAttribute("uv",new zt(i.uv,2)),P.setAttribute("color",new zt(i.color,3)),P.setAttribute("age",new zt(i.age,1)),P.setIndex(i.index),P.computeBoundingBox();let N=P.boundingBox,F=Math.max(N.max.y-N.min.y,N.max.x-N.min.x,N.max.z-N.min.z),L=n.size/F;P.scale(L,L,L),P.computeBoundingSphere();let z=e(0,0,1/o.wall,new v).multiplyScalar(L),j=(n.reach.out+n.reach.down)/2*(1-o.wall)*L;return{geometry:P,seams:t,opening:z,openingRadius:j}}var I_=[1,2.7,9,[.6,5],6],ZR={vertexHead:`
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
  `,noisesAt:"vShell * 7.0 + uShellSeed",noiseRoom:I_.length,albedo:`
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
  `};function jR(n,t,e){let{pigment:i,relief:s}=E_(t,n,e),r=new Kn({map:i,normalMap:s,normalScale:new gt(1,1),vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});return En(r,{key:"shell",uniforms:{uShellSeed:{value:t*13.7},...Ro(I_)},...ZR})}function KR(n,t){let e=n.attributes.position,i=[],s=new v;for(let f=0;f<e.count;f+=3){let d=new v().fromBufferAttribute(e,f);i.push(d),s.add(d)}s.divideScalar(i.length);let r=new v,o=f=>{let d=1/0;for(let m of i)d=Math.min(d,r.copy(m).applyQuaternion(f).y);return r.copy(s).applyQuaternion(f).y-d},a=t.clone(),c=new kt,l=new kt,h=[new v(1,0,0),new v(0,0,1)],u=o(a);for(let f=.2;f>.002;f*=.7)for(let d=0;d<4;d++)for(let m of h)for(let _ of[-1,1]){l.setFromAxisAngle(m,f*_),c.multiplyQuaternions(l,a);let p=o(c);p<u-1e-6&&(u=p,a.copy(c))}return{rotation:a,centre:s,height:u}}var tp=[];function P_(n){if(!tp[n]){let t=R_[n],{geometry:e,seams:i,opening:s,openingRadius:r}=qR(t),o=jR(t,n,i),a=new kt().setFromAxisAngle(new v(0,0,1),t.rest.roll).multiply(new kt().setFromAxisAngle(new v(1,0,0),-Math.PI/2)),c=KR(e,a);tp[n]={geometry:e,material:o,opening:s,openingRadius:r,rest:c}}return tp[n]}function L_(n){let t=new Ht(n.geometry,n.material);return t.castShadow=!0,t.receiveShadow=!0,t}function N_(n,{length:t}){let e=P_(n),{rotation:i,centre:s,height:r}=e.rest,o=L_(e);o.quaternion.copy(i),o.scale.setScalar(t),o.position.copy(s).applyQuaternion(i).multiplyScalar(-t),o.position.y+=(r-.035*R_[n].size)*t;let a=new ae;return a.add(o),a}var A_=new kt().setFromRotationMatrix(new wt().makeBasis(new v(-1,0,0),new v(0,0,-1),new v(0,-1,0)));function D_(n,{length:t}){let e=P_(n),i=L_(e);i.quaternion.copy(A_),i.scale.setScalar(t),i.position.copy(e.opening).applyQuaternion(A_).multiplyScalar(-t);let s=new ae;return s.add(i),s.userData.openingRadius=e.openingRadius*t,s}function eu(n,{curl:t,sweep:e,ripple:i,pace:s=1,seed:r}){let o=n.length-1;return{bones:n,update(a,c,l,h){let u=e*(.45+1.1*c),f=a*s*(1+.9*c);me(n[0],u*De(f*.53,r),u*De(f*.41,r+5));let d=i*(.5+1.2*c);for(let m=1;m<=o;m++){let p=.35+.65*(m/o),g=m*.85;me(n[m],t[0]+d*p*Math.sin(f*2.1-g+r*9)-h*p,t[1]+d*p*Math.sin(f*1.7-g+r*4)+l*p)}}}}var nu=new tt(1721284),Oo=new tt(925542),js=new tt(15620634),rp=new tt(15975482),B_=new tt(1709072),z_=new tt(5657139),$R=new tt(11901043),sp=new tt(15129796),JR=new tt(460552),cc={height:.17,ahead:.14},O_={height:.12,ahead:.24},U_={pitch:.3,yaw:.42},QR=.68,ip={distance:.36,pause:.34},t2=new v(0,0,1),e2=[[1,2],[0,3],[3,0],[2,1]];function ui(n,t,e){let{length:i,girth:s,paint:r,mirror:o,flat:a=.72,rise:c=0,rings:l=7,sides:h=8}=e;n.tube(t,{stations:dn(l,0,i),angles:Ke(h),spine:(u,f)=>f.set(0,u*c,u),section:(u,f,d)=>{let m=s(u/i);d.set(Math.sin(f)*m*a,Math.cos(f)*m)},paint:(u,f,d)=>r(u/i,d,f),mirror:o})}function lc(n,t){t.copy(Oo).lerp(nu,lt(0,.3,n)),t.lerp(rp,lt(.7,.74,n)*lt(.82,.78,n)),t.lerp(js,lt(.79,.83,n)),t.lerp(B_,.5*lt(.97,1,n))}var hc=n=>Nn([[0,n*.62],[.2,n*.9],[.75,n],[.93,n*.95],[1,n*.6]]);function n2(n,t,e){let i=Nn([[-.2,.01],[-.17,.045],[-.09,.062],[-.02,.068],[.03,.064],[.058,.052],[.07,.03],[.074,.002]]);n.tube(t,{stations:[-.2,-.17,-.13,-.09,-.05,-.02,.005,.03,.045,.058,.07,.074],angles:Ke(14),spine:(r,o)=>o.set(0,0,r*e),section:(r,o,a)=>{let c=Math.cos(o),l=(c>0?.034:.028)*(i(r)/.068)**.6;a.set(Math.sin(o)*i(r),c*l).multiplyScalar(e)},paint:(r,o,a)=>{let c=.5+.5*Math.sin(r*260+Math.sin(o*3)*2.2);a.copy(z_).lerp(sp,.38*c*lt(-.3,.6,Math.cos(o))),a.lerp(Oo,.35*lt(.03,.07,r)),a.lerp($R,lt(-.015,-.05,r))}});let s=[];for(let r of[1,-1]){let o=n.bone(t,[r*.024*e,.02*e,.064*e],[-.85,r*.26,0]),a=.125,c=Nn([[0,.0135],[.3,.0105],[.78,.0105],[.88,.0135],[.96,.012],[1,.003]]);n.tube(o,{stations:[0,.15,.3,.55,.74,.8,.86,.9,.94,.975,1].map(l=>l*a*e),angles:Ke(8),section:(l,h,u)=>{let f=c(l/(a*e))*e;u.set(Math.sin(h)*f,Math.cos(h)*f)},paint:(l,h,u)=>{let f=l/(a*e);u.copy(Oo).lerp(js,.25*lt(.5,0,f)),u.lerp(sp,Zs(f,.77,.05)),f>.81&&u.copy(JR)},mirror:r<0}),s.push({bone:o,side:r})}return s}function i2(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=[.055,.05,.034].map(u=>u*e),a=n.bone(t,[s*.009*e,.006*e,.07*e],[-.55,s*.12,0]),c=n.bone(a,[0,0,o[0]],[1.05,0,0]),l=n.bone(c,[0,0,o[1]],[.25,0,0]),h=(u,f)=>f.copy(nu).lerp(Oo,.4*Zs(u,0,.3));ui(n,a,{length:o[0],girth:u=>ct(.0075,.006,u)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),ui(n,c,{length:o[1],girth:u=>ct(.006,.0052,u)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),ui(n,l,{length:o[2],girth:u=>ct(.0058,.0012,u**1.3)*e,paint:(u,f)=>f.copy(js).lerp(rp,.4*u),mirror:r,flat:1.5,rings:4,sides:6}),i.push({first:a,second:c,brush:l,side:s})}return i}function s2(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=.065*e,a=n.bone(t,[s*.047*e,.004*e,.056*e],[-.2,s*.55,0]);ui(n,a,{length:o,girth:f=>ct(.0095,.0065,f)*e,paint:(f,d)=>d.copy(Oo).lerp(js,lt(.5,1,f)),mirror:r,flat:1,rings:4,sides:6});let c=6,l=.3*e,h=l/c,u=[n.bone(a,[0,0,o],[-.25,s*.1,0])];for(let f=1;f<c;f++)u.push(n.bone(u[f-1],[0,0,h]));n.tube(u[0],{stations:dn(c*3,0,l),angles:Ke(4),section:(f,d,m)=>{let _=ct(.0052,.0012,(f/l)**.8)*e;m.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(f,d,m)=>{m.copy(js).lerp(rp,.35*(f/l))},skin:(f,d)=>{let m=Math.min(f/h,c-1e-6),_=Math.floor(m),p=m-_,g=p<.5?_-1:_+1;d.bone=u[_],g>=0&&g<c&&(d.next=u[g],d.blend=Math.abs(p-.5))},thin:!0,mirror:r}),i.push({stalk:a,bones:u,side:s})}return i}function r2(n,t,e){let i=[];for(let s of[1,-1]){let r=[.05,.045].map(l=>l*e),o=n.bone(t,[s*.017*e,-.02*e,.055*e],[.75,s*-.1,0]),a=n.bone(o,[0,0,r[0]],[-1.1,0,0]),c=(l,h)=>h.copy(z_).lerp(js,.5*l);ui(n,o,{length:r[0],girth:l=>ct(.0095,.0078,l)*e,paint:c,mirror:s<0,rings:3,sides:6}),ui(n,a,{length:r[1],girth:l=>ct(.0078,.002,l**1.4)*e,paint:c,mirror:s<0,rings:3,sides:6}),i.push({base:o,end:a,side:s})}return i}function F_(n,t,e,i){let s=i<0,r=.1*e,o=.07*e,a=.135*e,c=.075*e,l=n.bone(t,[i*.048*e,-.022*e,.04*e]),h=n.bone(l,[0,0,r]),u=n.bone(h,[0,0,o]),f=n.bone(u,[-.011*e,0,c]);ui(n,l,{length:r,girth:p=>hc(.024)(p)*e,paint:lc,mirror:s}),ui(n,h,{length:o,girth:p=>hc(.026)(p)*e,paint:lc,mirror:s,flat:.85,rings:5});let d=(p,g)=>{g.copy(Oo).lerp(nu,.35),g.lerp(js,lt(.78,.93,p)).lerp(sp,lt(.93,1,p))},m=Nn([[0,.6],[.2,1],[.55,1],[.62,.55],[.9,.3],[1,.05]]);n.tube(u,{stations:dn(10,0,a),angles:Ke(10),spine:(p,g)=>g.set(.012*e*lt(.5,.7,p/a),0,p),section:(p,g,x)=>{let T=p/a;x.set(Math.sin(g)*.024*m(T),Math.cos(g)*.021*m(T)**.7),x.multiplyScalar(e)},paint:(p,g,x)=>d(p/a,x),mirror:s});let _=a-c;return n.tube(f,{stations:dn(5,0,_),angles:Ke(8),section:(p,g,x)=>{let T=p/_,M=ct(.0125,.0015,T**1.3)*e;x.set(Math.sin(g)*M,Math.cos(g)*M*1.25)},paint:(p,g,x)=>d(ct(.56,1,p/_),x),mirror:s}),{limb:Lo({upper:l,middle:h,lower:u},{lengths:[r,o,a],wrist:[.3,1.5]}),finger:f,side:i,pole:new v(i*.7,.7,-.15).normalize()}}function o2(n,t,e){let i=[[.058,-.02,.022],[.062,-.02,-.022]],s=[[.25,0,cc.ahead+.3],[.34,0,cc.ahead+.02]],r=.14*e,o=.09*e,a=.11*e,c=.1*e,l=.5,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),u=a*Math.cos(h)+c*Math.cos(l-h),f=[];for(let d of[1,-1]){let m=d<0;i.forEach((_,p)=>{let g=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(g,[0,0,r]),T=n.bone(x,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);ui(n,g,{length:r,girth:E=>hc(.0235)(E)*e,paint:lc,mirror:m,flat:.6}),ui(n,x,{length:o,girth:E=>hc(.021)(E)*e,paint:lc,mirror:m,rings:5}),ui(n,T,{length:a*Math.cos(h),girth:E=>hc(.018)(E)*e,paint:lc,mirror:m,rise:Math.tan(h)}),ui(n,M,{length:c,girth:E=>ct(.0135,.0012,E**.85)*e,paint:(E,w)=>{w.copy(nu).lerp(js,Zs(E,.5,.2)).lerp(B_,lt(.78,.95,E))},mirror:m,rings:6}),f.push({limb:Lo({upper:g,middle:x,lower:T},{lengths:[r,o,u],wrist:[.25,1.5]}),tip:M,side:d,hip:new v(d*_[0],_[1]+O_.height,_[2]+O_.ahead).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.25,1,p===0?.25:-.2).normalize(),folded:new v(d*(.03+p*.022),-.035,.1-p*.035).multiplyScalar(e)})})}return f}function a2(n,t){let e=n.children[0];e.updateMatrix();let i=e.geometry.attributes.position,s=[];for(let f=0;f<i.count;f+=3)s.push(new v().fromBufferAttribute(i,f).applyMatrix4(e.matrix));let r=new kt,o=new Je(0,0,0,"YXZ"),a=new v,c=f=>{r.setFromEuler(o.set(U_.pitch,U_.yaw,f));let d=1/0;for(let m of s)d=Math.min(d,a.copy(m).applyQuaternion(r).y);return-d},l=0,h=1.25;for(let f=0;f<12;f++){let d=(l+h)/2;c(d)>t?l=d:h=d}let u=c(h);return{hold:r.clone(),height:u,feelers:S_(s)}}function k_({length:n}){let t=n,e=Qh(),i=e.bone(null),s=e.bone(i),r=n2(e,s,t),o=i2(e,s,t),a=s2(e,s,t),c=r2(e,s,t),l=[F_(e,s,t,1),F_(e,s,t,-1)],h=o2(e,s,t),u=e.build(rc({grain:700,mottle:.3,flecks:.4,fleckColor:10468607,glow:.12})),f=new ae;i.add(f);let d=new ae;d.add(i,u);let m=a.map(({bones:it,side:rt},B)=>eu(it,{curl:[-.05,rt*.07],sweep:.3,ripple:.1,pace:1.3,seed:B*2.3+.7})),_=Jh(h.map(({home:it,hip:rt,limb:B},q)=>({home:it,hip:rt,reach:B.longest,neighbours:e2[q]})),{stride:.2*t,lift:.055*t,swing:[.07,.2],reachUp:.14*t,reachDown:.1*t}),p=M_(),g=[],x={clock:0,started:!1,worn:-1,fit:null,tucked:0,wasTucked:!1,busy:0,walked:0,drag:0,rise:0,roll:0},T=new v,M=new v,E=new wt,w=new wt,R=new wt,y=new kt,A=new kt,C=new kt,P=new Je,N=new v,F=new v,L=new v,z=new v,j=new v,X=new v;function Q(it){if(x.worn>=0&&f.remove(g[x.worn].object),!g[it]){let rt=D_(it,{length:n});g[it]={object:rt,...a2(rt,cc.height*t)}}f.add(g[it].object),x.fit=g[it],x.worn=it}function H(){let it=ip.distance*t,rt=x.walked/it%1,B=ip.pause;return-(rt<B?rt:B*(1-rt)/(1-B))*it}function K(it,rt,B){let{fit:q,tucked:ht}=x,mt=1-ht,ut=0,Pt=0,he=0;_.feet.forEach((hn,Te)=>{F.subVectors(hn.position,d.position);let Ie=F.dot(it.up)-hn.lift*_.gait.lift;ut+=Ie/4,Te<2?Pt+=Ie/2:he+=Ie/2});let Yt=ne(8,rt);x.rise=ct(x.rise,ut*.5*mt,Yt),x.roll=ct(x.roll,Math.atan2(Pt-he,.6*t)*.5*mt,Yt);let $t=_.airborne,re=Math.sin(x.walked*(ft/(ip.distance*t))*2);i.position.set(0,x.rise,0),me(i,0,0,x.roll),x.drag=ct(x.drag,qe(B/(.5*t))*mt,ne(6,rt)),P.set(.1*x.drag+.02*re*x.drag,0,.07*re*x.drag+.02*$t),A.setFromEuler(P),f.quaternion.multiplyQuaternions(A,q.hold),f.position.set(0,q.height,(cc.ahead-.035*x.drag)*t),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),p(f,q.feelers,E,rt);let qt=q.object.userData.openingRadius,xe=lt(.08,.8,ht),Ge=-$t*.012*t+.004*t*De(x.clock*1.1,2);N.set(0,1,0).applyQuaternion(f.quaternion),F.copy(f.position).addScaledVector(N,.7*qt),s.position.set(0,q.height-.55*qt+Ge,cc.ahead*t+qt).lerp(F,xe),me(s,-.12+.03*re*x.drag,0,.04*re*x.drag),C.setFromUnitVectors(t2,N.negate()),s.quaternion.slerp(C,xe*.8),s.scale.setScalar(1-QR*xe),s.updateMatrix(),w.multiplyMatrices(E,s.matrix),R.copy(w).invert()}function W(){let it=lt(.12,.9,x.tucked);for(let rt=0;rt<h.length;rt++){let B=h[rt],q=_.feet[rt];F.copy(q.position).applyMatrix4(R).lerp(B.folded,it),No(B.limb,F,B.pole),me(B.tip,q.lift*.35+it*.5)}}function st(){let{clock:it,busy:rt,tucked:B}=x,q=-s.position.y-i.position.y,ht=lt(.2,.7,B);l.forEach((mt,ut)=>{let Pt=(it*.85+ut*.5)%1,he=lt(0,.28,Pt)*(1-lt(.42,.7,Pt)),Yt=De(it*.6,ut+4);F.set(mt.side*.075,q/t+.035+.012*De(it*1.2,ut),.2),F.multiplyScalar(t),L.set(mt.side*(.06+.03*Yt),q/t+.004,.2+.04*Yt),L.multiplyScalar(t),z.set(mt.side*.018,-.03,.085).multiplyScalar(t),F.lerp(z,rt*(1-he)*lt(.55,.85,Pt)).lerp(L,rt*he),j.set(mt.side*-.012,-.03+ut*.012,.085).multiplyScalar(t),F.lerp(j,ht),No(mt.limb,F,mt.pole);let $t=ct(.3,lt(.3,.12,Pt)+lt(.85,1,Pt),rt);me(mt.finger,0,-.55*$t*(1-ht))});for(let mt of c){let ut=Math.sin(it*15+mt.side),Pt=.06*De(it*1.7,mt.side+12);me(mt.base,Pt+rt*.2*ut),me(mt.end,rt*.35*ut)}}function at(it){let{clock:rt,tucked:B}=x,q=lt(.35,.8,B);for(let{bone:ht,side:mt}of r){let ut=.12*De(rt*.7,mt+30),Pt=mt*.14*De(rt*.5,mt+33);me(ht,ut+q*1.15,Pt-mt*q*.2)}for(let{first:ht,second:mt,brush:ut,side:Pt}of o){let he=__(rt,.42,.13,Pt+1.5);me(ht,.08*De(rt*1.3,Pt+40)+q*.6),me(mt,.55*he-q*.5),me(ut,.7*he+.12*Math.sin(rt*23+Pt))}y.copy(d.quaternion).invert(),F.copy(M).applyQuaternion(y).multiplyScalar(-.6/t),X.lerp(F,ne(5,it)),a.forEach(({stalk:ht,side:mt},ut)=>{me(ht,.1*De(rt*.9,ut+50)+q*.5,-mt*q*.5);let Pt=Rt(X.z,-.25,.25);m[ut].update(rt,.3*(1-q),mt*Pt*.5,Pt*.3-q*.12)})}function Ot(it,rt){x.clock+=rt,it.shell!==x.worn&&Q(it.shell),x.tucked=it.withdrawn;let B=1-x.tucked;jh(d,it.position,it.forward,it.up),d.position.addScaledVector(it.forward,H()*B),d.updateWorldMatrix(!0,!1);let q=T.distanceTo(d.position)>n*.8;M.subVectors(d.position,T).divideScalar(Math.max(rt,1e-4)),T.copy(d.position);let ht=q?0:M.length();x.walked+=it.velocity.length()*rt;let mt=x.wasTucked&&x.tucked<.55;!x.started||q||mt?(_.plantAll(d.matrixWorld),M.set(0,0,0),x.started=!0,x.wasTucked=!1):x.tucked<.55&&_.update(d.matrixWorld,M,rt),x.tucked>.8&&(x.wasTucked=!0),x.busy=ct(x.busy,it.picking*B,ne(6,rt)),K(it,rt,ht),W(),st(),at(rt)}return{object:d,update:Ot}}var c2=.9,X_=.165,lp=new tt(14262340),Ji=new tt(15520410),Tr=new tt(12849691),_s=new tt(16184038),l2=new tt(16184038).multiplyScalar(1.5),cp=new tt(7998742),h2=new tt(657673),u2=.15,f2=.88,Y_=(()=>{let n=[.11,.19,.38,.6,.82,.94,1.2,1.5,1.8,2.1,2.36,2.513,2.72];return[0,...n,Math.PI,...n.map(t=>ft-t).reverse()]})(),q_=n=>n>Math.PI?ft-n:n;function Z_(n,t){let e=q_(n);e<u2?t.copy(_s):e<f2?t.copy(Tr):t.copy(lp).lerp(Ji,lt(1.3,2.6,e))}function j_(n,t,e,i,s){let r=q_(n)/Math.PI,o=n>Math.PI?-1:1,a=.8;if(r<=a){let h=(1-Math.cos(Math.PI*r/a))/2,u=Math.sin(Math.PI*.62*r/a)**.75;return s.set(o*t*u,e-i*h)}let c=(r-a)/(1-a),l=.945*(1-c);return s.set(o*t*l,e-i*(1-.2*lt(0,.5,c)))}function d2(n,t,e){let i=Nn([[-.137,.046],[-.08,.053],[0,.052],[.07,.047],[.115,.041],[.142,.035]]),s=Nn([[-.137,.096],[-.08,.108],[0,.106],[.07,.094],[.115,.076],[.142,.058]]),r=Nn([[-.137,.039],[-.08,.043],[0,.042],[.07,.036],[.115,.028],[.142,.021]]),o=Nn([[-.1375,.5],[-.137,1.02],[-.12,1],[.142,1],[.156,.55],[.162,0]]),a=[-.1375,-.137,-.12,-.08,-.04,0,.04,.07,.095,.115,.13];return a.push(.142,.151,.158,.162),n.tube(t,{stations:a,angles:Y_,spine:(c,l)=>l.set(0,0,c*e),section:(c,l,h)=>{j_(l,r(c)*o(c),i(c),s(c),h),h.y=ct(i(c)-.012,h.y,o(c)),h.multiplyScalar(e)},paint:(c,l,h)=>{Z_(l,h),h.lerp(Ji,.35*lt(-.12,-.137,c))}}),p2(n,t,e),{eyes:[H_(n,t,e,1),H_(n,t,e,-1)]}}function p2(n,t,e){let r=u=>(u-.085)/.195,o=u=>.04+.003*u+.012*u*u,a=u=>.0085*(1-u)**.7+7e-4,c=(u,f,d,m,_)=>{let p=(u-f)/(d-f)*m;if(p<0||p>m)return 0;let g=p-Math.floor(p),x=g<.78?g/.78:(1-g)/.22;return _*x*(1-.45*u)},l=new Set([0,1]);for(let u=0;u<=7;u++)l.add(.03+u/7*.87),u<7&&l.add(.03+(u+.78)/7*.87);for(let u=0;u<=4;u++)l.add(.42+u/4*.5),u<4&&l.add(.42+(u+.78)/4*.5);let h=[...l].sort((u,f)=>u-f).map(u=>ct(.085,.28,u));n.tube(t,{stations:h,angles:Ke(4),spine:(u,f)=>f.set(0,o(r(u))*e,u*e),section:(u,f,d)=>{let m=r(u),_=a(m)+c(m,.03,.9,7,.0048),p=a(m)+c(m,.42,.92,4,.0036),g=.0034*(1-m)+6e-4,x=Math.cos(f);d.set(Math.sin(f)*g,x>0?x*_:x*p).multiplyScalar(e)},paint:(u,f,d)=>{d.copy(_s)}})}function H_(n,t,e,i){let s=n.bone(t,[i*.019*e,.021*e,.136*e],[-.25,i*.9,0]),r=.014,o=.0115,a=r+o*.55,c=[0,.005,.01,r];for(let h of dn(8,-1,Math.PI/2))c.push(a+Math.sin(h)*o);let l=h=>{if(h<=r)return ct(.0062,.0082,h/r);let u=(h-a)/o;return o*Math.sqrt(Math.max(0,1-u*u))};return n.tube(s,{stations:c.map(h=>h*e),angles:Ke(10),section:(h,u,f)=>{let d=l(h/e)*e;f.set(Math.sin(u)*d,Math.cos(u)*d)},paint:(h,u,f)=>{let d=h/e;d>r+5e-4?f.copy(h2):f.copy(Ji).lerp(Tr,Zs(d,.008,.005))},mirror:i<0}),s}function op(n,t,{at:e,aim:i,length:s,joints:r,radius:o,unit:a,mirror:c}){let l=s*a/r,h=4,u=[n.bone(t,e,i)];for(let f=1;f<r;f++)u.push(n.bone(u[f-1],[0,0,l]));return n.tube(u[0],{stations:dn(r*h,0,s*a),angles:Ke(4),section:(f,d,m)=>{let _=ct(o,o*.25,(f/(s*a))**.7)*a;m.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(f,d,m)=>{m.copy(cp).lerp(l2,lt(0,.035,f/(s*a)))},skin:(f,d)=>{let m=Math.min(f/l,r-1e-6),_=Math.floor(m),p=m-_,g=p<.5?_-1:_+1;d.bone=u[_],g>=0&&g<r&&(d.next=u[g],d.blend=Math.abs(p-.5))},thin:!0,mirror:c}),u}function m2(n,t,e){let i=[],s=[],r=(o,a)=>{let c=[[0,a[0]*.8]],l=0;return o.forEach((h,u)=>{c.push([l+h*.15,a[u]],[l+h*.85,a[u]]),l+=h,c.push([l,a[u]*.78])}),{girth:Nn(c),length:l}};for(let o of[1,-1]){let a=o<0,c=n.bone(t,[o*.011*e,.013*e,.14*e],[-.16,o*.16,0]),l=r([.046,.028,.026],[.008,.0068,.0058]);n.tube(c,{stations:dn(12,0,l.length*e),angles:Ke(8),section:(p,g,x)=>{let T=l.girth(p/e)*e;x.set(Math.sin(g)*T,Math.cos(g)*T)},paint:(p,g,x)=>{x.copy(cp)},mirror:a});let h=l.length*e;i.push(op(n,c,{at:[o*.002*e,.003*e,h],aim:[-.5,o*.5,0],length:.9,joints:10,radius:.0042,unit:e,mirror:a}),op(n,c,{at:[o*-.002*e,-.002*e,h],aim:[-.12,o*.08,0],length:.78,joints:10,radius:.0038,unit:e,mirror:a}));let u=n.bone(t,[o*.026*e,-.006*e,.13*e],[.02,o*.5,0]),f=r([.03,.034],[.009,.0076]);n.tube(u,{stations:dn(8,0,f.length*e),angles:Ke(8),section:(p,g,x)=>{let T=f.girth(p/e)*e;x.set(Math.sin(g)*T,Math.cos(g)*T)},paint:(p,g,x)=>{x.copy(cp)},mirror:a}),i.push(op(n,u,{at:[0,0,f.length*e],aim:[-.45,o*.45,0],length:1.5,joints:16,radius:.0046,unit:e,mirror:a})),s.push(c,u);let d=.115,m=Nn([[0,.007],[.03,.012],[.08,.0135],[.105,.0095],[d,.002]]),_=new wt().compose(new v(.03*e,-.012*e,.128*e),new kt().setFromEuler(new Je(.06,.2,-.35)),new v(1,1,1));n.tube(t,{frame:_,stations:dn(9,0,d*e),angles:Ke(8),section:(p,g,x)=>{let T=m(p/e)*e;x.set(Math.sin(g)*T,Math.cos(g)*.0022*e)},paint:(p,g,x)=>(x.copy(Ji).lerp(Tr,.35*lt(.5,1,Math.sin(g))),.4),glass:!0,mirror:a})}return{whips:i,bases:s}}var uc=[{length:.05,height:.094,halfWidth:.039,droop:0},{length:.062,height:.099,halfWidth:.0395,droop:.04},{length:.08,height:.092,halfWidth:.036,droop:.13},{length:.066,height:.076,halfWidth:.031,droop:.17},{length:.06,height:.062,halfWidth:.026,droop:.14},{length:.085,height:.048,halfWidth:.021,droop:.1}],g2={height:.035,halfWidth:.0165},ap=.3;function _2(n,t,e){let i=[],s=t,r=[0,(.046-ap*uc[0].height)*e,-.13*e];return uc.forEach((o,a)=>{let c=uc[a+1]??g2,l=n.bone(s,r,[-o.droop,0,0]),{length:h}=o,u=[-1,-1,-.82,-.6,-.4,-.2,0,.16,.3,.32].map(g=>g*h),f=[.5,1.045,1,1,1,1,.96,.9,.86,.3],d=g=>f[u.indexOf(g)],m=(g,x,T)=>ct(x,T,qe(-g/h)),_=[.16,.3,.2,.18,.14,0][a],p=g=>1+_*Math.sin(qe(-g/h)*Math.PI);n.tube(l,{stations:u,angles:Y_,spine:(g,x)=>x.set(0,0,g*e),section:(g,x,T)=>{let M=m(g,o.height,c.height),E=m(g,o.halfWidth,c.halfWidth)*d(g);j_(x,E,ap*M,M*p(g),T),T.y=ct(ap*M*.5,T.y,d(g)>.6?1:.6),T.multiplyScalar(e)},paint:(g,x,T)=>{Z_(x,T),T.lerp(Ji,.4*lt(-.8*h,-h,g)),T.multiplyScalar(ct(1,.55,lt(-.05*h,.12*h,g)))}}),i.push(l),s=l,r=[0,0,-h*e]}),i}function V_(n,t,{length:e,width:i,unit:s,mirror:r,spotAt:o}){let a=Nn([[0,.3],[.2,.72],[.6,1],[.85,.82],[.96,.45],[1,.05]]);n.tube(t,{stations:dn(12,0,e*s),angles:Ke(14),section:(c,l,h)=>{let u=c/(e*s),f=Math.sin(l),d=(.0034-.0016*u)*(1+.5*Math.max(0,-f));h.set(f*i*a(u),Math.cos(l)*d).multiplyScalar(s)},paint:(c,l,h)=>{let u=c/(e*s),f=Math.sin(l),d=Math.hypot((u-o)/.17,(f-.05)/.62);h.copy(Tr).lerp(_s,lt(1.12,.82,d)),h.lerp(_s,.8*lt(.93,1,u))},mirror:r})}function x2(n,t,e){let i=-uc[5].length*e,s=n.bone(t,[0,.004*e,i],[-.06,Math.PI,0]),r=.125,o=Nn([[0,.016],[.5,.0115],[.88,.0068],[.97,.0045],[1,5e-4]]);n.tube(s,{stations:[-.1,0,.12,.3,.5,.7,.88,.97,1].map(c=>c*r*e),angles:Ke(10),section:(c,l,h)=>{let u=Math.max(c/(r*e),0),f=Math.cos(l),d=(.0075-.005*u)*(f>0?1:.5);h.set(Math.sin(l)*o(u),f*d).multiplyScalar(e)},paint:(c,l,h)=>{let u=c/(r*e);h.copy(_s).lerp(Tr,.85*lt(.18,0,u)*lt(.3,.9,Math.abs(Math.sin(l))))}});let a=[];for(let c of[1,-1]){let l=c<0,h=[c*.012*e,-.001*e,i+.004*e],u=n.bone(t,h,[-.1,c*(Math.PI-.34),c*.22]),f=n.bone(t,h,[-.08,c*(Math.PI-.13),c*.08]);V_(n,u,{length:.142,width:.0235,unit:e,mirror:l,spotAt:.6}),V_(n,f,{length:.128,width:.02,unit:e,mirror:l,spotAt:.56}),a.push({outer:u,inner:f,side:c})}return{telson:s,blades:a}}function y2(n,t,e){let i=[];for(let s=0;s<5;s++){let r=uc[s],o=s===0?.8:1;for(let a of[1,-1]){let c=a<0,l=.034*o*e,h=n.bone(t[s],[a*r.halfWidth*.5*e,-.5*r.height*e,-.5*r.length*e],[2.15,0,a*-.12]),u=n.bone(h,[0,0,l],[.25,0,0]);n.tube(h,{stations:dn(4,0,l),angles:Ke(6),section:(d,m,_)=>{let p=ct(.0068,.0052,d/l)*e;_.set(Math.sin(m)*p,Math.cos(m)*p)},paint:(d,m,_)=>(_.copy(Ji).lerp(Tr,.25),.6),glass:!0,mirror:c});let f=.044*o*e;for(let d of[-1,1])n.tube(u,{frame:new wt().makeRotationY(d*.16).setPosition(d*.004*e,0,0),stations:dn(5,0,f),angles:Ke(6),section:(m,_,p)=>{let g=m/f,x=.0075*Math.sin(ct(.5,Math.PI,g))**.6*e;p.set(Math.sin(_)*x,Math.cos(_)*.0016*e)},paint:(m,_,p)=>(p.copy(Ji).lerp(Tr,.18*(1-m/f)),.36),glass:!0,mirror:c});i.push({stalk:h,fan:u,pair:s})}}return i}var wr=(n,t)=>Nn([[0,n*.8],[.08,n],[.5,(n+t)/2],[.9,t],[.97,t*1.12],[1,t*.7]]);function $i(n,t,{length:e,girth:i,paint:s,mirror:r,rise:o=0,rings:a=6}){n.tube(t,{stations:dn(a,0,e),angles:Ke(7),spine:(c,l)=>l.set(0,c*o,c),section:(c,l,h)=>{let u=i(c/e);h.set(Math.sin(l)*u,Math.cos(l)*u)},paint:(c,l,h)=>s(c/e,h),glass:!0,thin:!0,mirror:r})}var K_=.56,Uo=(n,t)=>(t.copy(Ji).lerp(_s,.5*(Zs(n,0,.12)+Zs(n,1,.12))),K_);function v2(n,t,e){let i=[[.02,-.049,.028],[.021,-.051,-.006],[.021,-.051,-.04]],s=[[.215,0,.165],[.255,0,.02],[.225,0,-.135]],r=.15*e,o=.06*e,a=.112*e,c=.038*e,l=.4,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),u=a*Math.cos(h)+c*Math.cos(l-h),f=[];for(let d of[1,-1]){let m=d<0;i.forEach((_,p)=>{let g=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(g,[0,0,r]),T=n.bone(x,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);$i(n,g,{length:r,girth:E=>wr(.0062,.005)(E)*e,paint:Uo,mirror:m,rings:7}),$i(n,x,{length:o,girth:E=>wr(.005,.0046)(E)*e,paint:Uo,mirror:m,rings:4}),$i(n,T,{length:a*Math.cos(h),girth:E=>wr(.0044,.0034)(E)*e,paint:Uo,mirror:m,rise:Math.tan(h)}),$i(n,M,{length:c,girth:E=>ct(.0031,4e-4,E**.8)*e,paint:(E,w)=>(w.copy(Ji).lerp(lp,E),.9),mirror:m,rings:3}),f.push({limb:Lo({upper:g,middle:x,lower:T},{lengths:[r,o,u],wrist:[.2,1.25]}),tip:M,side:d,hip:new v(d*_[0],_[1]+X_,_[2]).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.2,1,(1-p)*.18).normalize(),tucked:new v(d*.06,-.1,_[2]-.17).multiplyScalar(e)})})}return f}function G_(n,t,e,i,s){let{hip:r,lengths:o,thickness:a,banded:c}=s,[l,h,u]=o.map(x=>x*e),f=i<0,d=n.bone(t,[i*r[0]*e,r[1]*e,r[2]*e]),m=n.bone(d,[0,0,l]),_=n.bone(m,[0,0,h]),p=u*.55,g=n.bone(_,[0,a*.5*e,p]);return $i(n,d,{length:l,girth:x=>wr(a,a*.85)(x)*e,paint:Uo,mirror:f}),$i(n,m,{length:h,girth:x=>wr(a*.85,a*.8)(x)*e,paint:(x,T)=>(Uo(x,T),c&&T.lerp(lp,.45*(.5+.5*Math.cos(x*ft*9))),K_),mirror:f,rings:c?18:5}),n.tube(_,{stations:dn(8,0,u),angles:Ke(7),spine:(x,T)=>T.set(0,-a*.35*e*lt(p*.8,u,x),x),section:(x,T,M)=>{let E=x/u,w=(E<.55?ct(.85,1.25,Math.sin(E/.55*Math.PI)):ct(.62,.06,(E-.55)/.45))*a*e;M.set(Math.sin(T)*w*.9,Math.cos(T)*w)},paint:(x,T,M)=>(M.copy(Ji).lerp(_s,lt(.4,.9,x/u)),.88),glass:!0,thin:!0,mirror:f}),$i(n,g,{length:u-p,girth:x=>ct(.5,.06,x)*a*e,paint:(x,T)=>(T.copy(_s),.9),mirror:f,rings:3}),{limb:Lo({upper:d,middle:m,lower:_},{lengths:[l,h,u],wrist:[.25,1.3]}),finger:g,side:i,pole:new v(i*.75,.66,0).normalize()}}function W_(n,t,e,i){let s=i<0,r=[.105,.046,.05].map(h=>h*e),o=n.bone(t,[i*.011*e,-.042*e,.09*e],[.32,i*.1,0]),a=n.bone(o,[0,0,r[0]],[-.22,0,0]),c=n.bone(a,[0,0,r[1]],[-.1,0,0]);$i(n,o,{length:r[0],girth:h=>wr(.0068,.0058)(h)*e,paint:Uo,mirror:s});let l=(h,u)=>(u.copy(_s),.95);return $i(n,a,{length:r[1],girth:h=>wr(.0058,.0052)(h)*e,paint:l,mirror:s,rings:4}),$i(n,c,{length:r[2],girth:h=>ct(.0052,.0012,h**1.4)*e,paint:l,mirror:s,rings:4}),{base:o,middle:a,end:c,side:i}}var S2=[.1,.24,.5,.56,.5,.4],M2=[[1,3],[0,2,4],[1,5],[4,0],[3,5,1],[4,2]];function b2(n){let t=[0,.24],e=.28,i=.48,s=[1.3,3.2],r=[.36,.22,.1],o=.13*n,a=new v,c=1/0,l=null,h=f=>f<=0||f>=1?0:f<.16?lt(0,.16,f):1-lt(.3,1,f);function u(f){let{position:d,forward:m}=f;a.set(0,0,0);for(let _ of r){let p=d.x-m.x*_*n,g=d.z-m.z*_*n,x=Math.abs(p)<pt.halfWidth-.6*n&&Math.abs(g)<pt.halfDepth-.6*n,T=Ye(p,g,d.y+.25*n);if(x&&Math.abs(T-d.y)<.2*n){a.set(p-d.x,T-d.y,g-d.z);return}}}return{offset:new v,airborne:0,snap:0,landed:!1,update(f,d){l!==null&&f.alarm-l>.3&&(c=0,u(f)),l=f.alarm;let m=this.airborne>0;c+=d,this.snap=Math.max(h((c-t[0])/e),.8*h((c-t[1])/e)),this.airborne=c<i?1:0,this.landed=m&&this.airborne===0;let p=(.62*lt(t[0],t[0]+.12,c)+.38*lt(t[1],t[1]+.12,c))*(1-lt(s[0],s[1],c)),g=Math.sin(qe(c/i)**.6*Math.PI)*o;this.offset.copy(a).multiplyScalar(p).addScaledVector(f.up,g)}}}function $_({length:n}){let t=n/c2,e=Qh(),i=e.bone(null),s=d2(e,i,t),r=m2(e,i,t),o=_2(e,i,t),a=x2(e,o[5],t),c=y2(e,o,t),l=[W_(e,i,t,1),W_(e,i,t,-1)],h=[];for(let W of[1,-1])h.push(G_(e,i,t,W,{hip:[.016,-.048,.064],lengths:[.075,.042,.058],thickness:.0072,banded:!1}),G_(e,i,t,W,{hip:[.018,-.049,.047],lengths:[.135,.105,.038],thickness:.0052,banded:!0}));let u=v2(e,i,t),f=e.build(rc({mottle:.22,glow:.35}),rc({glass:!0,mottle:.15,glow:.5})),d=new ae;d.add(i,f),i.updateWorldMatrix(!1,!0);let m=r.whips.map((W,st)=>{let at=W.length>10,Ot=st<3?1:-1,it=at?[-.026,Ot*.095]:[st%3===0?-.055:.012,Ot*.04],rt=eu(W,{curl:it,sweep:at?.3:.26,ripple:at?.055:.065,pace:at?.8:1.1,seed:st*1.37+.4});return rt.fromBody=W[0].getWorldQuaternion(new kt).invert(),rt}),_=Jh(u.map(({home:W,hip:st,limb:at},Ot)=>({home:W,hip:st,reach:at.longest,neighbours:M2[Ot]})),{stride:.17*t,lift:.045*t,swing:[.1,.3],reachUp:.13*t,reachDown:.11*t}),p=b2(n),g=X_*t,x={clock:0,started:!1,tuck:0,busy:0,calm:0,rise:0,pitch:0,roll:0,paddle:0,walked:0},T=new v,M=new v,E=new wt,w=new wt,R=new kt,y=new v,A=new v,C=new v,P=new v,N=new v,F=new v;function L(W,st){let at=0,Ot=0,it=0,rt=0,B=0;_.feet.forEach(($t,re)=>{C.subVectors($t.position,d.position);let qt=C.dot(W.up)-$t.lift*_.gait.lift;at+=qt/6,re%3===0&&(Ot+=qt/2),re%3===2&&(it+=qt/2),re<3?rt+=qt/3:B+=qt/3});let q=0;if(W.client){C.subVectors(W.client,d.position);let $t=C.dot(W.forward);q=Rt(Math.atan2(C.dot(W.up)-g,Math.abs($t)),0,.6)*.6}let ht=ne(7,st),mt=1-x.tuck,ut=Math.atan2(it-Ot,.3*t)*.6*mt;x.rise=ct(x.rise,at*.7*mt,ht),x.pitch=ct(x.pitch,ut-q-.2*x.tuck,ht),x.roll=ct(x.roll,Math.atan2(rt-B,.45*t)*.6*mt,ht);let Pt=1-.14*W.alarm-.22*x.calm,he=-_.airborne*.012*t+De(x.clock*.9,3)*.002*t,Yt=Math.sin(Math.max(0,-x.pitch))*.14*t;i.position.set(0,g*Pt+x.rise+he+Yt,0),me(i,x.pitch,0,x.roll),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),w.copy(E).invert()}function z(){let W=lt(0,1,x.tuck);for(let st=0;st<u.length;st++){let at=u[st],Ot=_.feet[st];C.copy(Ot.position).applyMatrix4(w).lerp(at.tucked,W),No(at.limb,C,at.pole),me(at.tip,Ot.lift*.5+W*.4)}}function j(W){let{clock:st,busy:at}=x,Ot=-i.position.y;W.client&&F.copy(W.client).applyMatrix4(w),h.forEach((it,rt)=>{let B=rt%2===1,ht=(st*(B?1.15:1.7)+rt*.37+(it.side>0?0:.5))%1,mt=lt(0,.3,ht)*(1-lt(.5,.85,ht)),ut=De(st*.7,rt+9);N.set(it.side*.01,-.062,.1).multiplyScalar(t),W.client?(P.copy(F),P.x+=(it.side*.05+ut*.04)*t,P.y+=(B?.02:-.03)*t):B?P.set(it.side*(.085+ut*.03)*t,Ot,(.2+ut*.04)*t):P.set(it.side*(.035+ut*.015)*t,Ot,(.15+ut*.02)*t);let Pt=B?[.07,-.13,.19]:[.028,-.1,.15];C.set(it.side*Pt[0],Pt[1]+.012*De(st*1.3,rt),Pt[2]),C.multiplyScalar(t);let he=at*(.25+.75*mt);C.lerp(N,at*(1-mt)*.85).lerp(P,he),No(it.limb,C,it.pole);let Yt=ct(.25,lt(.3,.1,ht)+lt(.8,.95,ht),at);me(it.finger,-.6*Yt)});for(let it of l){let rt=Math.sin(st*9.5+it.side*1.3),B=De(st*.8,it.side+20);me(it.base,.05*B+at*.12*rt,it.side*.05*B),me(it.middle,at*.22*rt),me(it.end,.08*B-at*.2*rt)}}function X(W){let{clock:st,walked:at}=x,Ot=qe(W/(.25*t));o.forEach((B,q)=>{let ht=.025*Ot*Math.sin(at*46-q*.8),mt=.012*De(st*.6,q*.3);me(B,-(ht+mt+p.snap*S2[q]))});let it=.22+.12*De(st*.5,7),rt=qe(it+Math.max(p.snap,x.tuck)*.8);me(a.telson,.08*p.snap);for(let{outer:B,inner:q,side:ht}of a.blades)me(B,0,-ht*.52*rt),me(q,0,-ht*.24*rt)}function Q(W,st){let at=qe(.18+W/(.3*t))*(1-.7*x.tuck)*(1-.6*x.calm);x.paddle+=st*ft*ct(1.4,3.6,at);for(let{stalk:Ot,fan:it,pair:rt}of c){let B=x.paddle-(4-rt)*1.15,q=Math.sin(B),ht=Math.max(0,-Math.cos(B));me(Ot,.42*at*q-.5*x.tuck),me(it,.75*at*ht)}}function H(W,st){R.copy(d.quaternion).invert(),A.copy(M).applyQuaternion(R).multiplyScalar(-.55/t),y.lerp(A,ne(4,st));let at=.2+.8*W.display+(W.client?.25:0),Ot=qe(at)*(1-.7*x.calm);for(let it of m)C.copy(y).applyQuaternion(it.fromBody),it.update(x.clock,Ot,Rt(C.x,-.22,.22),Rt(C.y,-.22,.22));r.bases.forEach((it,rt)=>{let B=De(x.clock*.6,rt+30);me(it,.06*B*(1+Ot),.05*De(x.clock*.45,rt+40))}),s.eyes.forEach((it,rt)=>{me(it,.08*De(x.clock*1.1,rt+50),.1*De(x.clock*.7,rt+60))})}function K(W,st){x.clock+=st,p.update(W,st),jh(d,W.position,W.forward,W.up),d.position.add(p.offset),d.updateWorldMatrix(!0,!1);let at=T.distanceTo(d.position)>n*.6;M.subVectors(d.position,T).divideScalar(Math.max(st,1e-4)),T.copy(d.position);let Ot=at?0:M.length();x.walked+=Ot*st,!x.started||at||p.landed?(_.plantAll(d.matrixWorld),M.set(0,0,0),x.started=!0):p.airborne===0&&_.update(d.matrixWorld,M,st),x.tuck=ct(x.tuck,p.airborne,ne(p.airborne?30:9,st)),x.busy=ct(x.busy,Math.max(W.picking,W.client?1:0),ne(5,st)),x.calm=ct(x.calm,W.resting?1:0,ne(1.5,st)),L(W,st),z(),j(W),X(Ot),Q(Ot,st),H(W,st)}return{object:d,update:K}}function Q_(n,t,e,i,s){return .5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s)}function fc(n,t,e){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[Math.max(i-1,0)],r=n[i],o=n[i+1],a=n[Math.min(i+2,n.length-1)],c=Rt((t-r[0])/(o[0]-r[0]),0,1);return Q_(s[e],r[e],o[e],a[e],c)}function hp(n,t,e){let i=Math.min(Math.floor(t),n.length-2),s=r=>n[Rt(r,0,n.length-1)][e];return Q_(s(i-1),s(i),s(i+1),s(i+2),t-i)}function Fo(n,t){let e=r=>r>=t?1:Math.sqrt(Math.max(0,1-(1-r/t)**2)),i=r=>(fc(n,r,1)+fc(n,r,2))/2,s=r=>Math.max((fc(n,r,1)-fc(n,r,2))/2*e(r),.002);return{middle:i,halfDepth:s,top:r=>i(r)+s(r),bottom:r=>i(r)-s(r),halfWidth:r=>Math.max(fc(n,r,3)*e(r),.002)}}var J_=.012;function E2(n,t,e){switch(n.root){case"back":return[e,t.top(e)-J_];case"belly":return[e,t.bottom(e)+J_];case"tail":return[.985,t.middle(1)+e*t.halfDepth(1)*.92];default:return[n.root[0],n.root[1]+e]}}function iu(n,t){let e=[],i=n.keys.length-1;for(let o=0;o<n.rays;o++){let a=o/(n.rays-1),c=a*i,l=hp(n.keys,c,2)*Math.PI/180;e.push({along:a,isRay:!0,base:E2(n,t,hp(n.keys,c,0)),direction:[Math.cos(l),Math.sin(l)],length:hp(n.keys,c,1)})}let s=[e[0]],r=n.scallop??.96;for(let o=1;o<e.length;o++){let a=e[o-1],c=e[o],l=a.direction[0]+c.direction[0],h=a.direction[1]+c.direction[1],u=Math.hypot(l,h);s.push({along:(a.along+c.along)/2,isRay:!1,base:[(a.base[0]+c.base[0])/2,(a.base[1]+c.base[1])/2],direction:[l/u,h/u],length:(a.length+c.length)/2*r},c)}return s}function su(n,t){return[n.base[0]+n.direction[0]*n.length*t,n.base[1]+n.direction[1]*n.length*t]}var w2=new ms(1,24,12,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),T2=`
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
`;function tx(n){let t=Fo(n.profile,n.snout),{station:e,height:i,radius:s,iris:r,ring:o,rim:a}=n.eye,c=(i-t.middle(e))/t.halfDepth(e),l=t.halfWidth(e)*Math.sqrt(Math.max(0,1-c*c)),h=[1,-1].map(u=>{let f={uGaze:{value:new gt(0,0)},uSize:{value:new gt(.5,1.02)},uIris:{value:new tt(r)},uRing:{value:new tt(o)},uRim:{value:new tt(a)}},d=Gh(En(new Kn({roughness:.2,clearcoat:1,clearcoatRoughness:.04}),{key:"eye",uniforms:f,vertexHead:"varying vec3 vEye;",vertex:"vEye = position;",fragmentHead:`
          varying vec3 vEye;
          uniform vec2 uGaze, uSize;
          uniform vec3 uIris, uRing, uRim;
        `,albedo:T2,emissive:"totalEmissiveRadiance += diffuseColor.rgb * 0.05 * uLight;"})),m=new Ht(w2,d),_=new v(u,.1,.22).normalize();return m.quaternion.setFromUnitVectors(new v(0,0,1),_),m.position.set(u*l*.9,i,.5-e),m.scale.set(s,s,s*.55),{mesh:m,uniforms:f,side:u}});return{meshes:h.map(u=>u.mesh),glance(u,f){for(let d of h)d.uniforms.uGaze.value.set(-d.side*u*.45,f*.35)}}}var He=Object.freeze({sMin:-.06,sMax:1.46,yMin:-.62,yMax:.62,width:1024,height:836}),zo=Object.freeze([.03,-.43]),{sMin:pc,sMax:dp,yMin:up,yMax:fp,width:Bo,height:dc}=He,Tn=n=>(n-pc)/(dp-pc)*Bo,An=n=>(fp-n)/(fp-up)*dc,ko=n=>n/(dp-pc)*Bo,Ar=n=>(n-pc)/(dp-pc),Rr=n=>(n-up)/(fp-up),ru=()=>Ki(Bo,dc);function fi(n,t){n.beginPath(),t.forEach(([e,i],s)=>{s===0?n.moveTo(Tn(e),An(i)):n.lineTo(Tn(e),An(i))})}function di(n,t,e=!1){n.beginPath();let i=t.length,s=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2];if(e){let r=s(t[i-1],t[0]);n.moveTo(Tn(r[0]),An(r[1]));for(let o=0;o<i;o++){let a=t[o],c=s(a,t[(o+1)%i]);n.quadraticCurveTo(Tn(a[0]),An(a[1]),Tn(c[0]),An(c[1]))}n.closePath();return}n.moveTo(Tn(t[0][0]),An(t[0][1]));for(let r=1;r<i-1;r++){let o=t[r],a=s(o,t[r+1]);n.quadraticCurveTo(Tn(o[0]),An(o[1]),Tn(a[0]),An(a[1]))}n.lineTo(Tn(t[i-1][0]),An(t[i-1][1]))}function pi(n,t,e){di(n,t,!0),n.fillStyle=e,n.fill()}function ue(n,t,e,i){di(n,t),n.strokeStyle=e,n.lineWidth=ko(i),n.lineCap="round",n.lineJoin="round",n.stroke()}function pp(n,t,e,i,s){n.beginPath(),n.arc(Tn(t),An(e),ko(i),0,Math.PI*2),n.fillStyle=s,n.fill()}function Li(n,t,e,i){let s=n.createLinearGradient(Tn(t[0]),An(t[1]),Tn(e[0]),An(e[1]));for(let[r,o]of i)s.addColorStop(r,o);return s}function pn(n,t,e){n.save(),t(),n.clip(),e(),n.restore()}function ex(n,t){let{data:e}=n.getContext("2d").getImageData(0,0,Bo,dc),i=new Uint8Array(Bo*dc);for(let r=0;r<i.length;r++)i[r]=e[r*4];let s=ru();return s.getContext("2d").putImageData(tu(i,Bo,dc,t/255,{flipped:!0}),0,0),s}var Cr=Object.freeze({body:0,dorsalSpiny:1,dorsalSoft:2,anal:3,tail:4,pelvic:5,pectoral:6}),ou=56,mi=22,au=5,nx=.5,ix=.32,Vo=n=>.5-n;function A2(){let n={position:[],uv:[],base:[],fin:[],index:[]};return n.add=(t,e,i,s,r,o,a)=>(n.position.push(t,e,i),n.uv.push(s,r),n.base.push(...o),n.fin.push(...a),n.position.length/3-1),n}function R2(n,t){let e=[0,0,Cr.body,0],i=[0,0,0],s=n.position.length/3;for(let h=0;h<=ou;h++){let u=(h/ou)**1.6*.9995+5e-4,f=t.middle(u),d=t.halfDepth(u),m=t.halfWidth(u);for(let _=0;_<mi;_++){let p=_/mi*ft,g=Math.cos(p),x=Math.sin(p),T=Math.sign(x)*Math.abs(x)**.85*m*(1+.1*g),M=f+d*g;n.add(T,M,Vo(u),Ar(u),Rr(M),i,e)}}for(let h=0;h<ou;h++)for(let u=0;u<mi;u++){let f=s+h*mi+u,d=s+h*mi+(u+1)%mi;n.index.push(f,f+mi,d,d,f+mi,d+mi)}let r=t.middle(0),o=n.add(0,r,Vo(0),Ar(0),Rr(r),i,e),a=t.middle(1),c=n.add(0,a,Vo(1.002),Ar(1.002),Rr(a),i,e),l=s+ou*mi;for(let h=0;h<mi;h++){let u=(h+1)%mi;n.index.push(o,s+u,s+h),n.index.push(c,l+h,l+u)}}function Ho(n,t,e,i,s){let r=n.position.length/3;for(let a of t){let c=su(a,0),l=s.base(c);for(let h=0;h<=au;h++){let u=h/au,f=a.length*u,d=[a.direction[0]*f,a.direction[1]*f],[m,_,p]=s.vertex(l,d),[g,x]=s.texture(c,d);n.add(m,_,p,g,x,l,[f,a.along,e,i])}}let o=au+1;for(let a=0;a<t.length-1;a++)for(let c=0;c<au;c++){let l=r+a*o+c,h=l+o;n.index.push(l,h,l+1,l+1,h,h+1)}}var cu={base:([n,t])=>[0,t,Vo(n)],vertex:(n,[t,e])=>[0,n[1]+e,n[2]-t],texture:([n,t],[e,i])=>[Ar(n+e),Rr(t+i)]},C2=(n,t)=>({base:([e,i])=>[t*n.halfWidth(e)*.42,i,Vo(e)],vertex:(e,[i,s])=>[e[0]-t*s*Math.sin(nx),e[1]+s*Math.cos(nx),e[2]-i],texture:([e,i],[s,r])=>[Ar(e+s),Rr(i+r)]}),I2=(n,t,e)=>({base:([i,s])=>{let r=(s-n.middle(i))/n.halfDepth(i),o=n.halfWidth(i)*Math.sqrt(Math.max(0,1-r*r));return[t*o*.96,s,Vo(i)]},vertex:(i,[s,r])=>[i[0]+t*s*Math.sin(ix),i[1]+r,i[2]-s*Math.cos(ix)],texture:([,i],[s,r])=>[Ar(zo[0]+s),Rr(zo[1]+(i-e[1])+r)]});function sx(n){let t=Fo(n.profile,n.snout),e=A2();R2(e,t);let{fins:i}=n,s=o=>iu(o,t);i.dorsalSpiny&&Ho(e,s(i.dorsalSpiny),Cr.dorsalSpiny,1,cu),i.dorsalSoft&&Ho(e,s(i.dorsalSoft),Cr.dorsalSoft,1,cu),Ho(e,s(i.anal),Cr.anal,-1,cu),Ho(e,s(i.tail),Cr.tail,1,cu);for(let o of[1,-1])Ho(e,s(i.pelvic),Cr.pelvic,o,C2(t,o)),Ho(e,s(i.pectoral),Cr.pectoral,o,I2(t,o,i.pectoral.root));let r=new ce;return r.setAttribute("position",new zt(e.position,3)),r.setAttribute("uv",new zt(e.uv,2)),r.setAttribute("aBase",new zt(e.base,3)),r.setAttribute("aFin",new zt(e.fin,4)),r.setIndex(e.index),r.computeVertexNormals(),r}var P2=`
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
`,L2=`
  {
    float s = 0.5 - position.z;
    float slope = (swing(s + 0.01) - swing(s - 0.01)) / 0.02;
    objectNormal.z += slope * objectNormal.x;
  }
`,N2=`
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
`,D2=`
  totalEmissiveRadiance += diffuseColor.rgb * (0.08 + 0.1 * vFin) * uLight;
`;function rx(n,t){let{swim:e,head:i}=t,s={uBeat:{value:0},uStroke:{value:.2},uCurl:{value:0},uBreath:{value:0},uTailSpread:{value:1},uFinWave:{value:0},uErect:{value:new oe(1,1,1,1)},uRow:{value:new oe(.3,.3,.3,.3)},uSwim:{value:new v(e.waveNumber,e.tailSwing,e.headShare)},uHead:{value:new gt(i.gillStation,i.mouth[0][1])}},r=new Kn({map:n.map,normalMap:n.normalMap,normalScale:new gt(.8,.8),roughness:.5,clearcoat:.3,clearcoatRoughness:.35,side:Be});return Gh(En(r,{key:"fish",uniforms:s,vertexHead:P2,vertexNormal:L2,vertex:N2,keepInsideTank:!0,keepOutOfRock:!0,fragmentHead:"varying float vFin;",emissive:D2})),{material:r,uniforms:s}}var lu=64;function O2(n){let t=Fo(n.profile,n.snout),e=[];for(let s=0;s<=lu;s++){let r=s/lu;e.push([r,t.top(r)])}for(let s=lu;s>=0;s--){let r=s/lu;e.push([r,t.bottom(r)])}let i={};for(let[s,r]of Object.entries(n.fins)){let o=iu(r,t),a=s==="pectoral"?[zo[0]-r.root[0],zo[1]-r.root[1]]:[0,0],c=(u,f)=>{let[d,m]=su(u,f);return[d+a[0],m+a[1]]},l=o.map(u=>c(u,-.08)),h=o.map(u=>c(u,1));i[s]={edge:h,outline:[...l,...h.slice().reverse()],rays:o.filter(u=>u.isRay).map(u=>[c(u,0),c(u,1)]),band:u=>o.map(f=>c(f,u))}}return{body:t,outline:e,fins:i}}function U2(n,t,{shade:e,shine:i}){for(let s of Object.values(t.fins))pn(n,()=>fi(n,s.outline),()=>{for(let[r,o]of s.rays)ue(n,[r,o],e,.0045),ue(n,[[r[0]+.004,r[1]],[o[0]+.004,o[1]]],i,.002)})}function ox(n,t,e){let{size:i,from:s}=t.scales,{body:r}=n,o=0;for(let a=-.4;a<.4;a+=i*.86,o++)for(let c=s+o%2*i*.5;c<1;c+=i)a<r.top(c)-i*.3&&a>r.bottom(c)+i*.3&&e(c,a)}function F2(n,t,e){let i=ko(e.scales.size*.62);n.lineWidth=Math.max(1,i*.16),n.strokeStyle=e.scales.edge,ox(t,e,(s,r)=>{n.beginPath(),n.arc(Tn(s)-i*.5,An(r),i,-1.15,1.15),n.stroke()})}function B2(n,t){let{body:e}=t;pn(n,()=>di(n,t.outline,!0),()=>{let i=e.top(.4),s=e.bottom(.4);n.fillStyle=Li(n,[0,i],[0,s],[[0,"rgba(20, 10, 0, 0.30)"],[.3,"rgba(20, 10, 0, 0.0)"],[.72,"rgba(255, 255, 255, 0.0)"],[1,"rgba(255, 255, 255, 0.20)"]]),n.fillRect(0,0,He.width,He.height)})}function z2(n,t,{line:e,soft:i}){let{gillCover:s,cheek:r,mouth:o,nostril:a}=t.head;ue(n,s,i,.012),ue(n,s,e,.004),r&&ue(n,r,i,.006),ue(n,o.map(([c,l])=>[c,l+.008]),"rgba(255, 255, 255, 0.22)",.008),ue(n,o,e,.009),n.beginPath(),n.arc(Tn(a[0]),An(a[1]),ko(.004),0,Math.PI*2),n.fillStyle=e,n.fill()}function k2(n,t){let e=ru(),i=e.getContext("2d");return n.paint(i,t),U2(i,t,n.rayInk),pn(i,()=>di(i,t.outline,!0),()=>F2(i,t,n)),B2(i,t),z2(i,n,n.headInk),e}function H2(n,t){let e=ru(),i=e.getContext("2d");i.fillStyle="rgb(128, 128, 128)",i.fillRect(0,0,He.width,He.height);let s=ko(n.scales.size*.6);pn(i,()=>di(i,t.outline,!0),()=>{ox(t,n,(a,c)=>{let l=Tn(a),h=i.createLinearGradient(l-s,0,l+s*.6,0);h.addColorStop(0,"rgba(96, 96, 96, 0.9)"),h.addColorStop(1,"rgba(176, 176, 176, 0.9)"),i.fillStyle=h,i.beginPath(),i.arc(l-s*.4,An(c),s,-1.3,1.3),i.fill()})});for(let a of Object.values(t.fins))pi(i,a.outline,"rgb(116, 116, 116)"),pn(i,()=>fi(i,a.outline),()=>{for(let c of a.rays)ue(i,c,"rgb(200, 200, 200)",.006)});let{gillCover:r,mouth:o}=n.head;return ue(i,r.map(([a,c])=>[a+.008,c]),"rgb(70, 70, 70)",.012),ue(i,r.map(([a,c])=>[a-.006,c]),"rgb(180, 180, 180)",.012),ue(i,o,"rgb(40, 40, 40)",.008),i.filter="blur(1.2px)",i.drawImage(e,0,0),i.filter="none",e}function ax(n){let t=O2(n),e=new jn(k2(n,t));e.colorSpace=ke,e.anisotropy=4;let i=new jn(ex(H2(n,t),2.2));return i.anisotropy=4,{map:e,normalMap:i}}var V2="#15100d",G2="#fbfaf3",W2=[{front:[[.178,.26],[.168,.12],[.174,-.04],[.192,-.2]],back:[[.262,.27],[.288,.1],[.28,-.06],[.252,-.23]]},{front:[[.5,.36],[.49,.2],[.412,.03],[.468,-.12],[.5,-.25]],back:[[.592,.36],[.606,.1],[.602,-.1],[.588,-.25]]},{front:[[.888,.14],[.874,0],[.888,-.13]],back:[[.946,.14],[.96,0],[.946,-.13]]}];function X2(n){for(let{front:t,back:e}of W2){let i=[...t,...e.slice().reverse()];di(n,i,!0),n.strokeStyle=V2,n.lineWidth=9,n.stroke(),pi(n,i,G2)}}function Y2(n,t){for(let[e,i]of Object.entries(t.fins))pi(n,i.outline,e==="pectoral"?"#f68b30":"#ef7519")}function q2(n,t){for(let[e,i]of Object.entries(t.fins))pn(n,()=>fi(n,i.outline),()=>{ue(n,i.edge,"rgba(21, 16, 13, 0.92)",e==="pectoral"?.018:.03),e==="tail"&&ue(n,i.edge,"rgba(255, 244, 225, 0.6)",.006)})}function Z2(n,t){let{body:e}=t;n.fillStyle=Li(n,[0,e.top(.4)],[0,e.bottom(.4)],[[0,"#cf4f0a"],[.4,"#f37318"],[1,"#fb9b3f"]]),n.fillRect(0,0,He.width,He.height),Y2(n,t),X2(n),q2(n,t)}var cx={sciName:"Amphiprion ocellaris",totalLength:1.25,snout:.06,profile:[[0,.055,-.075,.05],[.05,.112,-.108,.07],[.11,.165,-.148,.088],[.19,.212,-.185,.1],[.29,.245,-.212,.108],[.4,.256,-.226,.108],[.52,.244,-.224,.098],[.64,.208,-.198,.08],[.76,.158,-.152,.058],[.86,.114,-.108,.04],[.94,.092,-.086,.026],[1,.088,-.082,.018]],fins:{dorsalSpiny:{root:"back",rays:11,scallop:.88,keys:[[.27,.05,82],[.31,.1,78],[.38,.112,70],[.47,.098,63],[.555,.07,56]]},dorsalSoft:{root:"back",rays:15,keys:[[.57,.085,60],[.63,.15,54],[.71,.172,43],[.79,.15,31],[.855,.09,18]]},anal:{root:"belly",rays:13,keys:[[.6,.06,-74],[.65,.135,-63],[.72,.162,-49],[.8,.14,-33],[.86,.085,-18]]},tail:{root:"tail",rays:17,keys:[[1,.19,26],[.5,.24,13],[0,.26,0],[-.5,.24,-13],[-1,.19,-26]]},pelvic:{root:"belly",rays:6,keys:[[.33,.11,-70],[.345,.2,-54],[.365,.2,-42],[.39,.12,-28]]},pectoral:{root:[.292,-.03],rays:17,keys:[[.03,.11,36],[.017,.17,19],[0,.195,2],[-.017,.18,-15],[-.03,.12,-33]]}},eye:{station:.125,height:.06,radius:.041,iris:12083484,ring:2759184,rim:3809296},head:{gillStation:.25,gillCover:[[.2,.15],[.245,.09],[.262,0],[.245,-.09],[.2,-.15]],cheek:[[.15,.03],[.17,-.04],[.155,-.11]],mouth:[[0,-.022],[.026,-.026],[.046,-.034]],nostril:[.05,.04]},scales:{size:.021,from:.27,edge:"rgba(110, 40, 0, 0.16)"},rayInk:{shade:"rgba(120, 45, 0, 0.3)",shine:"rgba(255, 215, 160, 0.25)"},headInk:{line:"rgba(90, 30, 0, 0.55)",soft:"rgba(120, 45, 0, 0.18)"},swim:{waveNumber:4.8,tailSwing:.15,headShare:.1,restBeat:2.2,beatPerSpeed:1.7,rowRate:2.4,waddle:.09},paint:Z2};function j2(n,t){pi(n,t.outline,"#f8f1c8"),pn(n,()=>fi(n,t.outline),()=>{n.fillStyle=Li(n,[0,.12],[0,.6],[[0,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.9)"]]),n.fillRect(0,0,He.width,He.height),ue(n,t.rays[0],"#e2553a",.008)})}function lx(n,t){pn(n,()=>fi(n,t.outline),()=>{ue(n,t.band(.12),"rgba(250, 214, 120, 0.55)",.03),ue(n,t.band(.58),"rgba(140, 18, 30, 0.85)",.028),ue(n,t.edge,"#3a0c18",.03),ue(n,t.band(.86),"rgba(170, 90, 220, 0.7)",.006)})}function K2(n,t){pn(n,()=>fi(n,t.outline),()=>{let e=t.rays[0],i=t.rays[t.rays.length-1];ue(n,e,"#16060a",.05),ue(n,i,"#16060a",.05),ue(n,t.rays[4],"rgba(20, 6, 10, 0.7)",.014),ue(n,t.rays[t.rays.length-5],"rgba(20, 6, 10, 0.7)",.014),ue(n,t.edge,"rgba(240, 120, 60, 0.5)",.01)})}function $2(n,t){let{fins:e,body:i}=t;n.fillStyle=Li(n,[0,0],[1.3,0],[[0,"#f4d75e"],[.07,"#f9eaa2"],[.16,"#f8f4ea"],[.3,"#f5efe6"],[.38,"#f8cf96"],[.46,"#f59448"],[.56,"#e44d2b"],[.66,"#b82022"],[.76,"#6e121a"],[.86,"#3d0a10"],[1,"#2a070c"]]),n.fillRect(0,0,He.width,He.height),pn(n,()=>di(n,t.outline,!0),()=>{n.fillStyle=Li(n,[0,i.top(.3)],[0,i.bottom(.3)],[[0,"rgba(190, 150, 220, 0.3)"],[.5,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.2)"]]),n.fillRect(0,0,He.width*.4,He.height);let s=[0,.05,.1,.16,.22].map(r=>[r,i.top(r)-.006]);ue(n,s,"rgba(176, 80, 200, 0.75)",.022)}),j2(n,e.dorsalSpiny),lx(n,e.dorsalSoft),lx(n,e.anal),K2(n,e.tail),pi(n,e.pelvic.outline,"#efe6c8"),pi(n,e.pectoral.outline,"#e9e2cc")}var hx={sciName:"Nemateleotris magnifica",totalLength:1.22,snout:.04,profile:[[0,.04,-.045,.036],[.04,.066,-.066,.05],[.09,.084,-.084,.058],[.16,.097,-.098,.062],[.27,.104,-.106,.061],[.42,.105,-.107,.057],[.6,.096,-.098,.049],[.78,.079,-.079,.037],[.91,.061,-.06,.024],[1,.055,-.053,.015]],fins:{dorsalSpiny:{root:"back",rays:6,scallop:1,keys:[[.235,.52,76],[.25,.47,74],[.272,.3,69],[.3,.15,61],[.335,.1,53],[.37,.07,45]]},dorsalSoft:{root:"back",rays:24,scallop:.97,keys:[[.41,.07,63],[.5,.1,56],[.68,.115,50],[.85,.125,42],[.935,.1,25]]},anal:{root:"belly",rays:22,scallop:.97,keys:[[.47,.06,-63],[.56,.095,-56],[.72,.11,-50],[.86,.12,-42],[.935,.095,-25]]},tail:{root:"tail",rays:17,keys:[[1,.2,17],[.5,.232,8],[0,.215,0],[-.5,.232,-8],[-1,.2,-17]]},pelvic:{root:"belly",rays:6,keys:[[.2,.08,-68],[.215,.17,-57],[.235,.15,-47],[.255,.08,-36]]},pectoral:{root:[.215,-.012],rays:15,keys:[[.022,.07,34],[.012,.105,18],[0,.12,2],[-.012,.108,-14],[-.022,.07,-31]]}},eye:{station:.085,height:.03,radius:.035,iris:15327150,ring:3158074,rim:13613146},head:{gillStation:.2,gillCover:[[.165,.07],[.195,.04],[.206,0],[.195,-.045],[.165,-.075]],cheek:null,mouth:[[0,-.01],[.02,-.016],[.034,-.026]],nostril:[.03,.03]},scales:{size:.012,from:.22,edge:"rgba(80, 30, 20, 0.08)"},rayInk:{shade:"rgba(90, 20, 20, 0.22)",shine:"rgba(255, 235, 200, 0.2)"},headInk:{line:"rgba(120, 90, 40, 0.5)",soft:"rgba(140, 110, 60, 0.16)"},swim:{waveNumber:6.2,tailSwing:.095,headShare:.05,restBeat:2,beatPerSpeed:2,rowRate:2.8,waddle:0},paint:$2};var J2="#8f2bb6",ux="#ffd21c",mc=[.4,.62],Q2=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function t3(n){let e=0;for(let i=-.4;i<.45;i+=.014*.86,e++){let s=0;for(let r=mc[0]+e%2*.014*.5;r<mc[1];r+=.014,s++){let o=(r-mc[0])/(mc[1]-mc[0]),a=Q2(s,e)<o;r>.5===a||pp(n,r,i,.014*.46,a?ux:"#9632b8")}}}function e3(n){ue(n,[[0,0],[.06,.028],[.12,.048],[.215,.082]],"#1b0f24",.016),ue(n,[[.02,-.02],[.08,-.004],[.16,.012],[.22,.03]],"#f0b62a",.007)}function n3(n,t){let{fins:e}=t;pn(n,()=>fi(n,e.dorsalSpiny.outline),()=>pp(n,.325,.215,.03,"#120a18")),pi(n,e.pelvic.outline,"#7a249e"),ue(n,e.pelvic.rays[1],"#c44ccc",.01),pi(n,e.pectoral.outline,"#9a48bc");for(let i of["dorsalSpiny","dorsalSoft","anal"])pn(n,()=>fi(n,e[i].outline),()=>ue(n,e[i].edge,"rgba(120, 170, 255, 0.55)",.012))}function i3(n,t){n.fillStyle=Li(n,[0,0],[1.25,0],[[0,"#7a22a8"],[.3,J2],[.4,"#a236b4"],[.42,ux],[.8,"#ffc41a"],[1,"#ffb420"]]),n.fillRect(0,0,He.width,He.height),t3(n),pn(n,()=>di(n,t.outline,!0),()=>{n.fillStyle=Li(n,[0,.02],[0,-.16],[[0,"rgba(214, 70, 170, 0)"],[1,"rgba(214, 70, 170, 0.28)"]]),n.fillRect(0,0,He.width*.42,He.height)}),n3(n,t),e3(n)}var fx={sciName:"Gramma loreto",totalLength:1.26,snout:.05,profile:[[0,.04,-.05,.036],[.05,.072,-.078,.05],[.11,.1,-.106,.062],[.19,.127,-.132,.072],[.3,.147,-.151,.077],[.43,.152,-.156,.076],[.57,.139,-.145,.067],[.71,.114,-.118,.053],[.84,.088,-.09,.037],[.93,.074,-.074,.026],[1,.07,-.07,.017]],fins:{dorsalSpiny:{root:"back",rays:12,scallop:.9,keys:[[.26,.05,80],[.3,.085,74],[.4,.095,67],[.5,.095,61],[.6,.09,56]]},dorsalSoft:{root:"back",rays:11,keys:[[.61,.1,56],[.68,.14,49],[.76,.168,39],[.83,.15,27],[.885,.09,14]]},anal:{root:"belly",rays:12,keys:[[.58,.05,-74],[.63,.11,-61],[.72,.15,-47],[.81,.152,-31],[.885,.09,-14]]},tail:{root:"tail",rays:17,keys:[[1,.27,27],[.6,.235,14],[0,.185,0],[-.6,.235,-14],[-1,.27,-27]]},pelvic:{root:"belly",rays:6,scallop:.9,keys:[[.3,.1,-60],[.31,.29,-31],[.33,.2,-25],[.352,.1,-18]]},pectoral:{root:[.27,-.03],rays:15,keys:[[.026,.09,34],[.014,.14,18],[0,.16,2],[-.014,.145,-14],[-.026,.09,-31]]}},eye:{station:.105,height:.042,radius:.034,iris:14263868,ring:1773348,rim:4856432},head:{gillStation:.235,gillCover:[[.19,.1],[.228,.06],[.243,0],[.228,-.065],[.19,-.105]],cheek:[[.14,.01],[.158,-.04],[.146,-.085]],mouth:[[0,-.014],[.028,-.02],[.048,-.03]],nostril:[.04,.04]},scales:{size:.02,from:.25,edge:"rgba(40, 0, 60, 0.14)"},rayInk:{shade:"rgba(60, 20, 70, 0.26)",shine:"rgba(255, 240, 200, 0.22)"},headInk:{line:"rgba(40, 8, 60, 0.6)",soft:"rgba(50, 10, 70, 0.2)"},swim:{waveNumber:5.6,tailSwing:.11,headShare:.06,restBeat:1.8,beatPerSpeed:1.9,rowRate:2,waddle:0},paint:i3};var px=Object.freeze({clown:cx,gramma:fx,firefish:hx}),mp=new Map;function s3(n){if(!mp.has(n)){let t=px[n];mp.set(n,{geometry:sx(t),skin:ax(t)})}return mp.get(n)}var dx=new v(0,1,0),r3=new v,o3=new v(0,0,1),xs={matrix:new wt,target:new kt,twist:new kt},a3=n=>Math.atan2(Math.sin(n),Math.cos(n));function mx(n,{length:t}){let e=px[n],{swim:i}=e,{geometry:s,skin:r}=s3(n),{material:o,uniforms:a}=rx(r,e),c=tx(e),l=new Ht(s,o);l.castShadow=!0,l.frustumCulled=!1;let h=new ae;h.add(l,...c.meshes),h.scale.setScalar(t/e.totalLength);let u={beat:Math.random()*ft,row:Math.random()*ft,breath:Math.random()*ft,finWave:Math.random()*ft,stroke:.2,turn:0,heading:null,speed:0,braking:0,inverted:0,glanceTimer:0,glance:new gt,glanceTarget:new gt,placed:!1};function f(d,m){let _=d.velocity.length()/t,p=1-lt(.25,1.1,_),g=Math.max(d.effort,d.alarm,d.display*.8),x=Math.atan2(d.forward.x,d.forward.z),T=u.heading===null||m<=0?0:a3(x-u.heading)/m;u.heading=x,u.turn+=(Rt(T,-4,4)-u.turn)*ne(6,m);let M=Math.min(Math.abs(u.turn)/2,1),E=m>0?Rt((u.speed-_)/m/3,0,1):0;u.braking+=(E-u.braking)*ne(E>u.braking?12:3,m),u.speed=_;let w=.1+.9*g;u.stroke+=(w-u.stroke)*ne(w>u.stroke?14:3.5,m);let R=i.restBeat+i.beatPerSpeed*Math.min(_,3)+d.display*5;u.beat+=ft*R*m,a.uBeat.value=u.beat,a.uStroke.value=u.stroke,a.uCurl.value=Rt(u.turn*.4,-1,1),a.uTailSpread.value=.72+.36*u.stroke,u.row+=ft*i.rowRate*(.6+.8*p)*m;let y=.1+.32*p+.5*u.braking,A=.16+.44*p,C=y+A*(.5+.5*Math.sin(u.row))+Math.max(0,-u.turn)*.15,P=y+A*(.5+.5*Math.sin(u.row+Math.PI*.9))+Math.max(0,u.turn)*.15,N=a.uRow.value,F=ne(9,m);N.z+=(N.x-N.z)*F,N.w+=(N.y-N.w)*F,N.x=C,N.y=P;let L=Math.max(p*.8,M,d.alarm,d.display,u.braking),z=a.uErect.value,j=ne(5,m),X=.4+.6*L;if(n==="firefish"){let H=Math.sin(u.finWave*.42)>.1?1:.15,K=Math.max(0,Math.sin(u.finWave*1.15))*H;X=d.alarm>.3?.1:.5+.5*(d.display>0?K:.3)}z.x+=(X-z.x)*ne(n==="firefish"?16:5,m),z.y+=(.7+.3*L-z.y)*j,z.z+=(.65+.35*L-z.z)*j,z.w+=(.3+.7*Math.max(u.braking,p*.7,d.alarm)-z.w)*j,u.finWave+=(3+4*p)*m,a.uFinWave.value=u.finWave,u.breath+=ft*(1.4+1.3*g+(d.posing?.6:0))*m,a.uBreath.value=u.breath,u.glanceTimer-=m,u.glanceTimer<=0&&(u.glanceTimer=.5+Math.random()*1.6,u.glanceTarget.set(Math.random()*1.4-.4,Math.random()*1.2-.6)),u.glance.lerp(u.glanceTarget,ne(18,m)),c.glance(Rt(u.glance.x+M*.5,-1,1),u.glance.y),xs.matrix.lookAt(d.forward,r3,dx),xs.target.setFromRotationMatrix(xs.matrix);let Q=Rt(-u.turn*.12,-.4,.4);if(n==="gramma"){let{x:H,y:K,z:W}=d.position,st=ee(H,K+.4,W)<.1&&_<.9;u.inverted+=((st?1:0)-u.inverted)*ne(1.6,m),Q+=u.inverted*2.7}if(xs.target.multiply(xs.twist.setFromAxisAngle(o3,Q)),i.waddle){let H=Math.sin(u.beat)*i.waddle*(.4+.6*u.stroke);xs.target.multiply(xs.twist.setFromAxisAngle(dx,H))}u.placed?h.quaternion.slerp(xs.target,ne(14,m)):h.quaternion.copy(xs.target),u.placed=!0,h.position.copy(d.position)}return{object:h,update:f,sciName:e.sciName}}var gx=Object.freeze({clown:"Amphiprion ocellaris",gramma:"Gramma loreto",firefish:"Nemateleotris magnifica",shrimp:"Lysmata amboinensis",hermit:"Clibanarius tricolor"}),c3=.26;function l3(n){let t={length:n.length};return n.species==="shrimp"?$_(t):n.species==="hermit"?k_(t):mx(n.species,t)}function _x(n){let t=new Map,e=[];function i(s){let r=!1;return s.forEach((o,a)=>{let c=e[a];if(c?.shell===o.shell)return;c&&n.remove(c.object);let l=N_(o.shell,{length:c3});l.position.copy(o.position),l.rotation.y=a*2.1,n.add(l),e[a]={shell:o.shell,object:l},r=!0}),r}return{add(s){let r=l3(s);t.set(s.id,r),n.add(r.object),r.update(s.view,0)},syncSpareShells:i,get objects(){return[...t.values()].map(s=>s.object)},update(s,r){for(let o of s.animals)t.get(o.id).update(o.view,r);return i(s.spareShells)}}}var xx=80,hu=[13124908,14259514,7313978,10115628,14725722].map(n=>new tt(n)),h3=9,u3=new kt().setFromEuler(new Je(-Math.PI/2,0,0)),f3=Ze({instanced:!0,glsl:"glow = 1.0;"}),yx=new wt,vx=new Je,Sx=new kt,uu=new v,Mx=new v;function bx(n){let t=new hr(.03,6),e=t.attributes.position;for(let s=1;s<e.count;s++)e.setZ(s,(s%2?1:-1)*.006);t.computeVertexNormals(),Co(t,16777215);let i=new un(t,je(f3,{fluorescence:.12}),xx);return i.frustumCulled=!1,i.count=0,i.setColorAt(0,hu[0]),n.add(i),{update(s,r){let o=0;for(let a of s){if(o>=xx||a.delay>sc)continue;if(uu.copy(a.position),a.delay>0){let l=qe(a.delay/sc),h=r(a);uu.set(a.position.x,pt.waterLevel,a.position.z).lerp(h,l),uu.y+=Math.sin(l*Math.PI)*.12}let c=a.tumble-a.delay*h3;vx.set(c,c*.7,Math.sin(c*.6)),Sx.setFromEuler(vx).slerp(u3,a.lying),Mx.setScalar(.75+.5*(a.look*7.3%1)),yx.compose(uu,Sx,Mx),i.setMatrixAt(o,yx),i.setColorAt(o,hu[Math.floor(a.look*hu.length)%hu.length]),o++}i.count=o,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}}var Rn=Object.freeze(new v(0,1,0)),Go=Math.PI*(3-Math.sqrt(5)),Dn=class{positions=[];colors=[];glows=[];uvs=[];indices=[];get vertexCount(){return this.positions.length/3}add(t,e,i=0,s=0,r=0){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.glows.push(i),this.uvs.push(s,r),this.vertexCount-1}toGeometry(){let t=new ce;return t.setAttribute("position",new zt(this.positions,3)),t.setAttribute("color",new zt(this.colors,3)),t.setAttribute("glow",new zt(this.glows,1)),t.setAttribute("uv",new zt(this.uvs,2)),t.setIndex(this.indices),t.computeVertexNormals(),t}};function Ve(n,t,e,i,{wrap:s=!1,flip:r=!1}={}){let o=s?i:i-1;for(let a=0;a<e-1;a++)for(let c=0;c<o;c++){let l=t+a*i+c,h=t+a*i+(c+1)%i,u=l+i,f=h+i;r?n.push(l,h,u,h,f,u):n.push(l,u,h,h,u,f)}}function Gn(n,t,e,i){for(let s=0;s<e;s++){let r=t+s,o=t+(s+1)%e;n.push(r,i,o)}}function fu(n,t,e,i){t?e.copy(t):e.set(n.y,-n.x,.013),e.addScaledVector(n,-e.dot(n)).normalize(),i.crossVectors(e,n)}function Wo(n,t,e,i){return i.copy(n.centre).addScaledVector(n.side,Math.cos(t)*e).addScaledVector(n.other,Math.sin(t)*e)}var Tx=.12,d3=.08,gp=.004,p3=[["x",pt.halfWidth],["z",pt.halfDepth]],Ex=new v,wx=new v;function Ax({x:n,z:t,fromY:e=4,scale:i=1},{sink:s=.04,upright:r=.5}={}){let o=Ye(n,t,e),a=gs(n,o,t,new v);ee(n,o,t)>d3&&a.copy(Rn),a.lerp(Rn,r).normalize();let c=new v(n,o-s,t),l=new kt().setFromUnitVectors(Rn,a),h=new wt().compose(c,l,new v(i,i,i));return{position:c,quaternion:l,scale:i,up:a,matrix:h,inverse:h.clone().invert()}}function Rx(n,t){return n.position.copy(t.position),n.quaternion.copy(t.quaternion),n.scale.setScalar(t.scale),n}function du(n,t){let e=n.y-bn(n.x,n.z);if(ee(n.x,n.y,n.z)<e){for(let i=0;i<8;i++)gs(n.x,n.y,n.z,t),n.addScaledVector(t,-.9*ee(n.x,n.y,n.z));if(gs(n.x,n.y,n.z,t),n.y>=bn(n.x,n.z))return!0}return n.y=bn(n.x,n.z),t.copy(Rn),!1}function Cx(n,t,e,i){let s=0,r=ee(n.x,n.y,n.z);for(;r>gp&&s<e;){let o=Math.max(r*.7,gp);n.addScaledVector(t,o),s+=o,r=ee(n.x,n.y,n.z)}return gs(n.x,n.y,n.z,i),r<=gp&&n.y>=bn(n.x,n.z)}function _p(n,t,e=0){let i=1/0;for(let[s,r]of p3){let o=r-Tx-e,a=t[s];a>1e-6&&(i=Math.min(i,(o-n[s])/a)),a<-1e-6&&(i=Math.min(i,(-o-n[s])/a))}return Math.max(i,0)}function Ix(n,t,e,i=0){return Ex.copy(t).applyMatrix4(n.matrix),wx.copy(e).transformDirection(n.matrix),_p(Ex,wx,i)/n.scale}function xp(n,t,e=0){let i=Tx+e;return Math.abs(n)<=pt.halfWidth-i&&Math.abs(t)<=pt.halfDepth-i}var m3=1.35*Ys.flow,pu=`
  // What the water does to a soft thing at 'anchor' (tank space): the shared
  // current, plus a small motion of its own that 'phase' sets apart from its
  // neighbours'. Scaled so that it swings between about -1 and 1 at the
  // tank's normal flow: multiply by how far the tip should travel.
  vec3 drift(vec3 anchor, float phase) {
    vec3 own = vec3(sin(uTime * 0.83 + phase), 0.0, cos(uTime * 0.61 + phase * 1.7));
    return (current(anchor, uTime) + own * uFlow * 0.16) / ${m3.toFixed(4)};
  }

  // Turns a nudge given in tank space into the space 'transformed' lives in.
  vec3 tankToLocal(vec3 nudge) {
    return inverse(mat3(modelMatrix) * mat3(instanceMatrix)) * nudge;
  }
`;var gu={sciName:"Caulerpa prolifera",baseColor:1532970,tipColor:8376134,sway:.1,curl:.07,twist:1.1,wave:.5,midrib:!0,castShadow:!0},Px={sciName:"Chlorodesmis fastigiata",baseColor:1799206,tipColor:9429072,sway:.04,curl:.05,twist:2,wave:0},Mp={sciName:"Gracilaria hayi",baseColor:6033190,tipColor:13779808,sway:.03,curl:0,twist:.6,wave:.3},g3=[{x:-1.8,z:-1.45,radius:.4,blades:50,length:.95,halfWidth:.06},{x:1.85,z:-1.4,radius:.4,blades:50,length:1.2,halfWidth:.06},{x:-.6,z:-1.6,radius:.3,blades:26,length:.95,halfWidth:.055},{x:.8,z:-1.65,radius:.28,blades:20,length:.7,halfWidth:.055},{x:-2,z:-1,radius:.22,blades:18,length:.75,halfWidth:.055},{x:1.95,z:-.8,radius:.26,blades:26,length:.75,halfWidth:.055},{x:-.72,z:.92,radius:.13,blades:12,length:.42,halfWidth:.045}],_3=.95,mu=.125,x3=10,Nx={x:-.18,z:.88,fromY:1.2,radius:.11,hairs:800},y3=3,v3=[{x:-1.95,z:.28,fromY:1.2,stems:5,jointLength:.16},{x:.5,z:-.95,fromY:1.2,stems:4,jointLength:.15},{x:1.9,z:-.62,fromY:1.4,stems:4,jointLength:.15}],Lx=4,yp=.78,S3=3,M3=.3,b3=`
  attribute vec4 root;    // xyz: where the plant holds on (tank space); w: how far it reaches

  uniform float uSway;    // how far the current carries the tips, in tank units
  uniform float uCurl;    // lasting bend of every plant, as the offset of its tips
  uniform float uTwist;   // most that a ribbon turns about its own length, in radians
  uniform float uWave;    // depth of the ripples along a ribbon, in half-widths

  varying vec2 vRibbon;   // across the ribbon (0..1) and along it (0 at its foot .. 1 at its end)
  varying float vSeed;    // a number of its own for every ribbon, 0..1

  ${pu}

  vec2 turned(vec2 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }
`,E3=`
  float ribbonSeed = fract(float(gl_InstanceID) * 0.6180339 + 0.17);
  float ribbonTwist = uTwist * (ribbonSeed * 2.0 - 1.0) * position.y;
  objectNormal.xz = turned(objectNormal.xz, ribbonTwist);
`,w3=`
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
`,T3=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uMidrib;  // 1 for blades with a midrib, 0 for plain ribbons

  varying vec2 vRibbon;
  varying float vSeed;
`,A3=`
  float fromMidrib = abs(vRibbon.x - 0.5) * 2.0;
  vec3 frond = mix(uBaseColor, uTipColor, vRibbon.y * vRibbon.y) * mix(0.7, 1.25, vSeed);
  frond *= 1.0 - 0.3 * uMidrib * smoothstep(0.14, 0.0, fromMidrib);
  frond *= 0.84 + 0.32 * valueNoise(vec3(vRibbon * vec2(5.0, 24.0), vSeed * 50.0));
  diffuseColor.rgb = frond;
`,R3=`
  totalEmissiveRadiance += frond * 0.16 * uLight;
`;function C3(n){let t=.16+.84*Math.min(1,n/.3)**2,e=Math.sqrt(Math.max(0,1-Math.max(0,(n-.8)/.2)**2));return t*e}var I3=n=>1-.7*n;function P3(n){let t=.55+.45*Math.min(n/.7,1),e=1-Math.max(0,n-.7);return t*e}function vp(n,t,e){let i=e?[-1,0,1]:[-1,1],s=[],r=[];for(let c=0;c<=n;c++){let l=1-(1-c/n)**1.5,h=t(l);for(let u of i)s.push(u*h,l,u===0?-h*M3:0),r.push((u+1)/2,l)}let o=[];Ve(o,0,n+1,i.length);let a=new ce;return a.setAttribute("position",new zt(s,3)),a.setAttribute("uv",new zt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Sp(n,t,e,i){let s=En(new hi({roughness:.5,side:Be}),{key:"garden-ribbons",uniforms:{uSway:{value:e.sway},uCurl:{value:e.curl},uTwist:{value:e.twist},uWave:{value:e.wave},uBaseColor:{value:new tt(e.baseColor)},uTipColor:{value:new tt(e.tipColor)},uMidrib:{value:e.midrib?1:0}},vertexHead:b3,vertexNormal:E3,vertex:w3,keepInsideTank:!0,fragmentHead:T3,albedo:A3,emissive:R3}),r=new un(t,s,n.length),o=new Float32Array(n.length*4),a=new wt,c=new kt,l=new kt,h=new v;return n.forEach(({position:u,direction:f,length:d,halfWidth:m,root:_,reach:p},g)=>{c.setFromUnitVectors(Rn,f).multiply(l.setFromAxisAngle(Rn,i.range(0,ft))),h.set(m,d,m),r.setMatrixAt(g,a.compose(u,c,h)),o.set([_.x,_.y,_.z,p],g*4)}),t.setAttribute("root",new Ri(o,4)),r.castShadow=!!e.castShadow,r.receiveShadow=!0,r}function L3(n,t,e){for(let i=0,s=0;s<n.blades&&i<n.blades*8;i++){let r=t.range(0,ft),o=Math.sqrt(t.next())*n.radius,a=n.x+Math.cos(r)*o,c=n.z+Math.sin(r)*o,l=new v(t.range(-mu,mu),1,t.range(-mu,mu)).normalize(),h=n.length*t.range(.45,1.1),u=n.halfWidth*t.range(.8,1.2),f=new v(a,Ye(a,c)-.02,c),d=gu.sway+gu.curl+u,m=xp(a,c,d)&&_p(f,l,d)>=h;f.y>_3||!m||(e.push({position:f,direction:l,length:h,halfWidth:u,root:f,reach:h}),s++)}}function N3(n){let{x:t,z:e,fromY:i,radius:s,hairs:r}=Nx,o=[];for(let a=0;a<r;a++){let c=n.range(0,ft),l=Math.sqrt(n.next())*s,h=Math.cos(c)*l,u=Math.sin(c)*l,f=t+h,d=e+u,m=new v(f,Ye(f,d,i)-.01,d),_=new v(h*5+n.range(-.3,.3),1,u*5+n.range(-.3,.3)).normalize(),p=n.range(.16,.34);o.push({position:m,direction:_,length:p,halfWidth:n.range(.0045,.0065),root:m,reach:p})}return o}function D3(n,t,e){let i=new v(n.x,Ye(n.x,n.z,n.fromY),n.z),s=n.jointLength*(1-yp**(Lx+1))/(1-yp),r=(o,a,c,l)=>{let h=o.clone().addScaledVector(a,c*.8),u=c*.2;if(!xp(h.x,h.z,Mp.sway+u)||(e.push({position:o,direction:a,length:c,halfWidth:u,root:i,reach:s}),l===0))return;let f=t.chance(.35)?3:2;for(let d=0;d<f;d++){let m=a.clone();m.x+=t.range(-.7,.7),m.y+=.15,m.z+=t.range(-.7,.7),r(h,m.normalize(),c*yp*t.range(.8,1.15),l-1)}};for(let o=0;o<n.stems;o++){let a=t.range(0,ft),c=i.clone();c.x+=Math.cos(a)*.05,c.z+=Math.sin(a)*.05;let l=new v(Math.cos(a)*.6,.9,Math.sin(a)*.6).normalize();r(c,l,n.jointLength,Lx)}return i}function Dx(){let n=an(41),t=[],e=[];for(let a of g3){L3(a,n,e);let c=new v(a.x,Ye(a.x,a.z)+a.length*.45,a.z);t.push({sciName:gu.sciName,position:c,radius:Math.max(a.radius,a.length*.45)})}let i=N3(n),s=Nx;t.push({sciName:Px.sciName,position:new v(s.x,Ye(s.x,s.z,s.fromY)+.14,s.z),radius:.26});let r=[];for(let a of v3){let c=D3(a,n,r);t.push({sciName:Mp.sciName,position:c.clone().setY(c.y+.2),radius:.3})}return{objects:[Sp(e,vp(x3,C3,!0),gu,n),Sp(i,vp(y3,I3,!1),Px,n),Sp(r,vp(S3,P3,!1),Mp,n)],named:t}}var O3=.27,U3=new v(1.1,.86,1),F3=.06,Ox=1.9,bp=22,_u=72,Ep=128,wp=2,B3=2.3,z3=2,k3=3,H3=16,Ux=.2,Tp=3,V3=5623690,G3=8014388,Fx=Ze({noises:{mottle:30},declarations:`
  // r: height, 0 in a valley .. 1 on the crest of a wall; g: fine ribs down the walls
  uniform sampler2D uMaze;
  uniform vec3 uValleyColor;
  uniform vec3 uWallColor;
`,uniforms:{uMaze:{value:null},uValleyColor:{value:new tt(V3)},uWallColor:{value:new tt(G3)}},glsl:`
  vec2 maze = texture2D(uMaze, vPatch).rg;
  float wall = smoothstep(0.2, 0.62, maze.r);
  float ribs = (maze.g - 0.5) * wall * resolved(0.004);

  // Valley floors are bright, darker along the middle where the mouths lie;
  // the walls are dull, and worn paler along their crests.
  vec3 valley = uValleyColor * (0.6 + 0.4 * smoothstep(0.0, 0.2, maze.r));
  vec3 skeleton = mix(valley, uWallColor, wall);
  skeleton = mix(skeleton, uWallColor * 1.6, 0.5 * smoothstep(0.8, 1.0, maze.r));
  diffuseColor.rgb *= skeleton * (1.0 + 0.9 * ribs) * (0.85 + 0.3 * mottle);

  relief = (maze.r + 0.5 * ribs) * 0.024;
  glow = 1.0 - wall;
`}),Ir=new v;function xu(n,t,e,i,s,r){let o=2*i+1;for(let a=0;a<e;a++){let c=h=>a*r+(h+e)%e*s,l=0;for(let h=-i;h<=i;h++)l+=n[c(h)];for(let h=0;h<e;h++)t[c(h)]=l/o,l+=n[c(h+i+1)]-n[c(h-i)]}}function Ap(n,t,e,i,s){xu(n,e,i,s,1,i),xu(e,t,i,s,i,1),xu(t,e,i,s,1,i),xu(e,t,i,s,i,1)}function W3(n,t){let e=Float32Array.from({length:n*n},()=>t.range(-1,1)),i=new Float32Array(e.length),s=new Float32Array(e.length),r=new Float32Array(e.length);for(let o=0;o<H3;o++){Ap(e,i,r,n,z3),Ap(e,s,r,n,k3);let a=1/0,c=-1/0;for(let l=0;l<e.length;l++)e[l]+=i[l]>s[l]?Ux:-Ux,a=Math.min(a,e[l]),c=Math.max(c,e[l]);for(let l=0;l<e.length;l++)e[l]=ct(-1,1,(e[l]-a)/(c-a))}return e}function X3(n,t,e){let i=t*e,s=new Float32Array(i*i),r=(o,a)=>n[a%t*t+o%t];for(let o=0;o<i;o++){let a=Math.floor(o/e),c=o/e-a;for(let l=0;l<i;l++){let h=Math.floor(l/e),u=l/e-h,f=ct(r(h,a),r(h+1,a),u),d=ct(r(h,a+1),r(h+1,a+1),u);s[o*i+l]=ct(f,d,c)}}return s}function Y3(n,t,e){let i=Float32Array.from(n,()=>e.next()),s=new Float32Array(n.length),r=a=>(a+t)%t,o=(a,c)=>n[r(c)*t+r(a)];for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=o(c+1,a)-o(c-1,a),h=o(c,a+1)-o(c,a-1),u=Math.hypot(l,h)||1,f=0;for(let d=-Tp;d<=Tp;d++){let m=r(Math.round(c+l/u*d)),_=r(Math.round(a+h/u*d));f+=i[_*t+m]}s[a*t+c]=f/(2*Tp+1)}return s}function q3(){let n=an(5),t=Ep*wp,e=X3(W3(Ep,n),Ep,wp),i=new Float32Array(e.length);Ap(e,i,new Float32Array(e.length),t,wp);let s=Y3(i,t,n),r=new Uint8Array(t*t*2);for(let a=0;a<i.length;a++)r[a*2]=Rt(i[a]*.62+.5,0,1)*255,r[a*2+1]=Rt(.5+(s[a]-.5)*2.4,0,1)*255;let o=new Vi(r,t,t,Yi,Sn);return o.wrapS=Ei,o.wrapT=Ei,o.magFilter=Ue,o.minFilter=Xi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Z3(){let n=new Dn,t=new tt,e=(r,o)=>{Ir.set(Math.sin(r)*Math.cos(o),Math.cos(r),Math.sin(r)*Math.sin(o));let a=1+.14*(we(Ir.x*2.1+4,Ir.y*2.1,Ir.z*2.1)-.5);Ir.multiplyScalar(O3*a).multiply(U3),Ir.y+=F3,t.setScalar(ct(.4,1,lt(1.8,1.1,r)));let c=.5*B3*r/Ox;return n.add(Ir,t,0,.5+c*Math.cos(o),.5+c*Math.sin(o))},i=e(0,0),s=n.vertexCount;for(let r=1;r<=bp;r++)for(let o=0;o<_u;o++)e(r/bp*Ox,o/_u*ft);return Gn(n.indices,s,_u,i),Ve(n.indices,s,bp,_u,{wrap:!0,flip:!0}),n.toGeometry()}function Bx(){Fx.uniforms.uMaze.value=q3();let n=new Ht(Z3(),je(Fx,{fluorescence:.26}));return n.castShadow=!0,n.receiveShadow=!0,n}var yu=4,vu=18,j3=.1,zx=.012,K3=.03,Rp=new v,kx=new v;function Xo(n,t,{radius:e,thickness:i,colorAt:s,edgeGlow:r=.6,seed:o=0}){let a=(h,u,f)=>(Rp.set(Math.cos(h)*u,j3,Math.sin(h)*u).applyMatrix4(t.matrix),du(Rp,kx),Rp.addScaledVector(kx,f*t.scale).applyMatrix4(t.inverse)),c=n.add(a(0,0,zx+i),s(0)),l=n.vertexCount;for(let h=1;h<=yu+1;h++){let u=h>yu,f=Math.min(h/yu,1),d=u?-K3:zx+i*(1-f*f);for(let m=0;m<vu;m++){let _=m/vu*ft,p=.7+.6*we(Math.cos(_)*1.4+o,Math.sin(_)*1.4,o),g=e*p*(u?1.05:f);n.add(a(_,g,d),s(f),r*f**3)}}Gn(n.indices,l,vu,c),Ve(n.indices,l,yu+1,vu,{wrap:!0,flip:!0})}var $3=[{height:.03,radius:.5,facing:.9,span:4.9,lift:.06,climb:.05},{height:.1,radius:.41,facing:.2,span:4.5,lift:.07,climb:-.06},{height:.17,radius:.31,facing:1.7,span:4.7,lift:.07,climb:.06},{height:.24,radius:.19,facing:.6,span:5.3,lift:.07,climb:-.05}],Cp=52,Ip=9,J3=13787692,Q3=16767416,tC=Ze({noises:{wobble:5,dots:120,mottle:24},instanced:!0,glsl:`
  // vPatch: the angle around the whorl, and 0 at its middle .. 1 at the rim.
  float ridgePhase = vPatch.x * 110.0 + wobble;
  float ridges = sin(ridgePhase) * (1.0 - smoothstep(0.6, 2.0, fwidth(ridgePhase)));
  float polyps = smoothstep(0.55, 0.75, dots) * resolved(0.008);
  diffuseColor.rgb *= 0.86 + 0.05 * ridges + 0.24 * mottle - 0.2 * polyps;
  relief = ridges * 0.002 * smoothstep(0.1, 0.6, vPatch.y) + polyps * 0.003;

  // The underside never sees the lamp: paler, duller, and it does not glow.
  if (!gl_FrontFacing) {
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.47, 0.38), 0.5) * 0.85;
    glow *= 0.2;
  }
`}),Su=new v,gc=new tt;function eC(n,t,e,i){let s=n.vertexCount;for(let r=0;r<=Cp;r++){let o=r/Cp,a=t.facing+(o-.5)*t.span,c=Math.sin(Math.PI*o)**.4,l=.86+.2*we(a*2.2+e*9,e*5,2)+.05*Math.sin(a*7+e*4),h=Math.sin(a*6+e*8)*.07*t.radius;for(let u=0;u<=Ip;u++){let f=u/Ip,d=t.radius*(.08+.92*f)*l*c,m=(we(a*9,f*9,e)-.5)*.02,_=t.height+t.lift*f**2+t.climb*(o-.5)*f+(h*f+m)*f;Su.set(Math.cos(a)*d,_,Math.sin(a)*d);let p=.78+.44*we(a*14,f*16,e*3);gc.copy(i.body).multiplyScalar(p*(.6+.4*lt(0,.5,f))).lerp(i.rim,lt(.88,1,f)*.9),n.add(Su,gc,lt(.75,1,f),a,f)}}Ve(n.indices,s,Cp+1,Ip+1)}function nC(n,t){let i=[{height:-.06,radius:.11},{height:.12,radius:.075},{height:.26,radius:.03}],s=n.vertexCount;gc.copy(t.body).multiplyScalar(.55);for(let{height:r,radius:o}of i)for(let a=0;a<8;a++){let c=a/8*ft;Su.set(Math.cos(c)*o,r,Math.sin(c)*o),n.add(Su,gc)}Ve(n.indices,s,i.length,8,{wrap:!0})}function Hx(n){let t={body:new tt(J3),rim:new tt(Q3)},e=new Dn;$3.forEach((r,o)=>eC(e,r,o,t)),nC(e,t),Xo(e,n,{radius:.24,thickness:.03,seed:5,colorAt:r=>gc.copy(t.body).multiplyScalar(.6).lerp(t.rim,lt(.7,1,r)*.8)});let i=je(tC,{fluorescence:.35,roughness:.7}),s=new un(e.toGeometry(),i,1);return s.setMatrixAt(0,new wt),s.setColorAt(0,new tt(1,1,1)),s.castShadow=!0,s.receiveShadow=!0,s}var Vx=.27,Wx=.078,Pp=Wx/2.5,Gx=.14,Lp=.04,_c=7,Np=12,Yo={column:0,disc:1,fringe:2},iC=Ze({noises:{mottle:60},instanced:!0,glsl:`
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
    diffuseColor.rgb = face * (0.85 + 0.3 * mottle);
    glow = mix(1.0, 0.55, smoothstep(0.3, 0.55, toEdge));
  } else {
    // The fringe of tentacles: muted, paler toward the tips.
    vec3 skirt = mix(body, vec3(0.5, 0.45, 0.28), 0.45);
    diffuseColor.rgb = skirt * (0.65 + 0.5 * smoothstep(0.9, 1.45, toEdge));
    glow = 0.3;
  }
`}),xc=new v,Pr=new v;function sC(){let n=new Dn,t=new tt(1,1,1),e=(a,c,l)=>{for(let h=0;h<_c;h++){let u=h/_c*ft;xc.set(Math.cos(u)*a,c,Math.sin(u)*a),n.add(xc,t,0,a/Lp,l)}};e(.022,-.012,Yo.column),e(.037,.044,Yo.column),Ve(n.indices,0,2,_c,{wrap:!0});let i=n.vertexCount;e(.016,.044,Yo.disc),e(Lp,.05,Yo.disc),Ve(n.indices,i,2,_c,{wrap:!0,flip:!0});let s=n.add(xc.set(0,.041,0),t,0,0,Yo.disc);Gn(n.indices,i,_c,s);let r=[{turn:0,rootRadius:.038,rootHeight:.05,tipRadius:.059,tipHeight:.054},{turn:.5,rootRadius:.035,rootHeight:.051,tipRadius:.051,tipHeight:.065}],o=.55*Math.PI/Np;for(let{turn:a,rootRadius:c,rootHeight:l,tipRadius:h,tipHeight:u}of r)for(let f=0;f<Np;f++){let d=(f+a)/Np*ft,m=[[d-o,c,l],[d+o,c,l],[d,h,u]];for(let[_,p,g]of m)xc.set(Math.cos(_)*p,g,Math.sin(_)*p),n.indices.push(n.add(xc,t,0,p/Lp,Yo.fringe))}return n.toGeometry()}function rC(n,t){let e=[],i=Math.ceil(Vx/Pp);for(let s=-i;s<=i;s++)for(let r=-i;r<=i;r++){let o=(r+n.range(-.4,.4))*Pp,a=(s+n.range(-.4,.4))*Pp,c=Math.hypot(o,a)/Vx,l=.7+.5*we(o*9+t,a*9,t);c<=l&&e.push({across:o,along:a,fromMiddle:c})}return e.sort((s,r)=>s.fromMiddle-r.fromMiddle)}function oC({x:n,z:t,fromY:e},i){let s=new v(n,Ye(n,t,e),t);du(s,Pr);let r=new kt().setFromUnitVectors(Rn,Pr),o=Pr.clone().multiplyScalar(Gx),a=Pr.clone().negate(),c=[];for(let{across:l,along:h,fromMiddle:u}of rC(i,n*7+t*13)){let f=new v(l,0,h).applyQuaternion(r).add(s).add(o),d=Cx(f,a,Gx*3,Pr),m=i.range(.75,1)*(1-.3*u*u),_=c.some(p=>p.position.distanceTo(f)<Wx*(m+p.size)/2);!d||Pr.y<-.1||_||c.push({position:f,size:m,facing:Pr.clone()})}return{middle:s,polyps:c}}function Xx(n){let t=an(97),e=[],i=[];for(let u of n){let f=oC(u,t);e.push(f.middle);for(let d of f.polyps)i.push({...d,color:u.color})}let s=je(iC,{fluorescence:.32,roughness:.6}),r=new un(sC(),s,i.length),o=new wt,a=new kt,c=new kt,l=new v,h=new tt;return i.forEach(({position:u,size:f,facing:d,color:m},_)=>{d.x+=t.range(-.12,.12),d.z+=t.range(-.12,.12),a.setFromUnitVectors(Rn,d.normalize()),a.multiply(c.setFromAxisAngle(Rn,t.range(0,ft))),l.set(f,f*t.range(.8,1.3),f),r.setMatrixAt(_,o.compose(u,a,l)),r.setColorAt(_,h.set(m).multiplyScalar(t.range(.62,.9)))}),r.receiveShadow=!0,{object:r,middles:e}}var aC={blue:{seed:41,bodyColor:3812508,tipColor:12178687,limbs:9,limbLength:.48,limbRadius:.066,spread:1,wander:.2},green:{seed:77,bodyColor:2920277,tipColor:16052169,limbs:8,limbLength:.56,limbRadius:.058,spread:.8,wander:.11}},qx=[{steps:7,sides:8,forkChance:.5},{steps:5,sides:7,forkChance:.3},{steps:4,sides:6,forkChance:0}],cC=.36,lC=1.3,hC=.85,uC=540,Dp=5,fC=1.7,dC=1.5,pC=Ze({noises:{grain:30},glsl:`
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

  diffuseColor.rgb *= (0.8 + 0.3 * grain) * (1.0 + 0.18 * lip - 0.55 * pit);
  relief = lip * 0.004 - pit * 0.004 + grain * 0.003;
`}),mC=Ze({instanced:!0,glsl:`
  // The hollow of a cup lies in shadow; its lip catches the light.
  diffuseColor.rgb *= gl_FrontFacing ? 0.7 + 0.3 * vPatch.y : 0.3;
`}),On=new v,Yx=new v,Zx=new tt,jx=n=>lt(.8,1,n)**1.5;function Kx(n,t,e){let i=.55+.45*lt(-.05,.3,e);return Zx.copy(n.bodyColor).lerp(n.tipColor,jx(t)).multiplyScalar(i)}function gC(n,t,e,i,s,r){let{random:o,variety:a}=n,c=[],l=t.clone(),h=e.clone();for(let u=0;u<=r;u++){let f=1-(1-u/r)**lC;u>0&&(h.x+=o.range(-1,1)*a.wander,h.z+=o.range(-1,1)*a.wander,h.y+=.09,h.normalize(),l.addScaledVector(h,(f-c.at(-1).along)*i));let d={along:f,centre:l.clone(),axis:h.clone(),side:new v,other:new v,radius:s*ct(1,cC,f**1.6)*o.range(.93,1.07)};fu(d.axis,c.at(-1)?.side,d.side,d.other),c.push(d)}return c}function _C(n,t,e){let i=t*(n.length-1),s=Math.min(Math.floor(i),n.length-2),r=i-s,o=n[s],a=n[s+1];return e.along=ct(o.along,a.along,r),e.centre.lerpVectors(o.centre,a.centre,r),e.axis.lerpVectors(o.axis,a.axis,r).normalize(),e.side.lerpVectors(o.side,a.side,r).normalize(),e.other.crossVectors(e.side,e.axis),e.radius=ct(o.radius,a.radius,r),e}function xC(n,t,e){let{mesh:i}=n,s=i.vertexCount;for(let a of t)for(let c=0;c<e;c++){Wo(a,c/e*ft,a.radius,On);let l=.88+.24*we(On.x*17,On.y*17,On.z*17);On.sub(a.centre).multiplyScalar(l).add(a.centre),i.add(On,Kx(n,a.along,On.y),jx(a.along))}Ve(i.indices,s,t.length,e,{wrap:!0});let r=t.at(-1);On.copy(r.centre).addScaledVector(r.axis,r.radius);let o=i.add(On,n.tipColor,1);Gn(i.indices,o-e,e,o)}function yC(n,t,e){let{cups:i,random:s}=n,r=(t[0].radius+t.at(-1).radius)/2,o=Math.round(ft*r*e*uC),a=s.range(0,ft),c={centre:new v,axis:new v,side:new v,other:new v};for(let h=0;h<o;h++)_C(t,(h+s.next())/o*.95,c),Wo(c,a+h*Go,c.radius*.9,On),Yx.subVectors(On,c.centre).normalize(),i.push({position:On.clone(),direction:Yx.clone().addScaledVector(c.axis,.8).normalize(),size:c.radius*.19+.003,stretch:1,tint:Kx(n,c.along,On.y).lerp(n.tipColor,.12).clone()});let l=t.at(-1);i.push({position:l.centre.clone().addScaledVector(l.axis,l.radius*.5),direction:l.axis.clone(),size:l.radius*.5,stretch:dC,tint:n.tipColor})}function vC(n,t,e,i){let{random:s}=n;for(let r of t.slice(1,-2)){if(!s.chance(qx[i].forkChance))continue;let o=s.range(0,ft),a=r.axis.clone().multiplyScalar(.8).addScaledVector(r.side,Math.cos(o)*.8).addScaledVector(r.other,Math.sin(o)*.8);a.x+=r.centre.x*1.2,a.y+=.25,a.z+=r.centre.z*1.2,a.normalize(),$x(n,r.centre,a,e*s.range(.5,.75),r.radius*hC,i+1)}}function $x(n,t,e,i,s,r){let{steps:o,sides:a}=qx[r],c=gC(n,t,e,i,s,o);xC(n,c,a),yC(n,c,i),vC(n,c,i,r)}function SC(n){let{random:t,variety:e}=n;for(let i=0;i<e.limbs;i++){let s=i/e.limbs*ft+t.range(0,.5),r=(i%3===0?.25:.85)*e.spread,o=new v(Math.cos(s)*.09,-.08,Math.sin(s)*.09),a=new v(Math.cos(s)*r,.85,Math.sin(s)*r).normalize();$x(n,o,a,e.limbLength*t.range(.85,1.1),e.limbRadius,0)}}function MC(){let n=new Dn,t=new tt(1,1,1),e=[{height:0,radius:1},{height:fC,radius:.8}];return e.forEach(({height:i,radius:s},r)=>{for(let o=0;o<Dp;o++){let a=o/Dp*ft;On.set(Math.cos(a)*s,i,Math.sin(a)*s),n.add(On,t,r*.5,0,r)}}),Ve(n.indices,0,e.length,Dp,{wrap:!0}),n.toGeometry()}function bC(n){let t=je(mC,{fluorescence:.4}),e=new un(MC(),t,n.length),i=new wt,s=new kt,r=new v;return n.forEach(({position:o,direction:a,size:c,stretch:l,tint:h},u)=>{s.setFromUnitVectors(Rn,a),r.set(c,c*l,c),e.setMatrixAt(u,i.compose(o,s,r)),e.setColorAt(u,h)}),e.receiveShadow=!0,e}function Jx(n,{tint:t}){let e=aC[t],i={variety:e,random:an(e.seed),bodyColor:new tt(e.bodyColor),tipColor:new tt(e.tipColor),mesh:new Dn,cups:[]};SC(i),Xo(i.mesh,n,{radius:.24,thickness:.03,seed:e.seed,edgeGlow:.4,colorAt:r=>Zx.copy(i.bodyColor).multiplyScalar(.75).lerp(i.tipColor,lt(.75,1,r)*.6)});let s=new Ht(i.mesh.toGeometry(),je(pC,{fluorescence:.4}));return s.castShadow=!0,s.receiveShadow=!0,new ae().add(s,bC(i.cups))}var EC=Array.from({length:9},(n,t)=>1-(1-t/9)**1.6),wC=`
  uniform float uSway;    // how far the current carries a tip, in tank units
  uniform float uCurl;    // lasting bend of every tentacle, as the offset of its tip
  uniform float uExtend;  // 1 at full length, less when drawn in

  varying float vAlong;   // 0 at the root .. 1 at the tip
  varying float vSeed;    // a number of its own for every tentacle, 0..1

  ${pu}
`,TC=`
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
`,AC=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform vec2 uTipSpan;  // where along the tentacle the tip colour begins, and where it is full
  uniform float uGlow;

  varying float vAlong;
  varying float vSeed;

  ${zd}
`,RC=`
  float tipness = smoothstep(uTipSpan.x, uTipSpan.y, vAlong);
  vec3 flesh = mix(uBaseColor, uTipColor, tipness);
  flesh *= mix(0.8, 1.15, vSeed); // no two tentacles are quite the same shade
  flesh *= 0.55 + 0.45 * smoothstep(0.0, 0.5, vAlong); // little light reaches down among the roots
  diffuseColor.rgb = flesh;
`,CC=`
  float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += fluorescence(flesh, uGlow * (0.25 + 0.75 * tipness));
  totalEmissiveRadiance += flesh * edge * edge * 0.2 * uLight;
`;function IC(n,t,e){let i=[];for(let a of t){let c=n(a);for(let l=0;l<e;l++){let h=l/e*ft;i.push(Math.cos(h)*c,a,Math.sin(h)*c)}}let s=i.length/3;i.push(0,1,0);let r=[];Ve(r,0,t.length,e,{wrap:!0}),Gn(r,s-e,e,s);let o=new ce;return o.setAttribute("position",new zt(i,3)),o.setIndex(r),o.computeVertexNormals(),o}function Mu(n,t,e={}){let{baseColor:i=5925690,tipColor:s=15925168,tipStart:r=.8,tipEnd:o=Math.min(r+.12,1),sway:a=.05,curl:c=0,glow:l=.3,stations:h=EC,sides:u=6,castShadow:f=!1}=e,d={uBaseColor:{value:new tt(i)},uTipColor:{value:new tt(s)},uTipSpan:{value:new gt(r,o)},uSway:{value:a},uCurl:{value:c},uGlow:{value:l},uExtend:{value:1}},m=En(new hi({roughness:.42}),{key:"garden-tentacles",uniforms:d,vertexHead:wC,vertex:TC,keepInsideTank:!0,fragmentHead:AC,albedo:RC,emissive:CC}),_=new un(IC(t,h,u),m,n.length),p=new wt,g=new kt,x=new v;return n.forEach(({position:T,normal:M,length:E,radius:w},R)=>{g.setFromUnitVectors(Rn,M),x.set(w,E,w),_.setMatrixAt(R,p.compose(T,g,x))}),_.castShadow=f,_.receiveShadow=!0,_.userData.uniforms=d,_}var vc=.43,yc=64,Qx=[[.2,-.2],[.15,-.08],[.125,.08],[.13,.22],[.18,.31],[.28,.36],[.38,.39],[.43,.41],[.44,.43]],PC=[.425,.36,.28,.2,.11],ny=5,ty=700,LC=[0,.6,.86],NC=.01,DC=13349004,OC=12163694,UC=12098154,FC=16183752,BC=Ze({noises:{blotches:9,fine:70},glsl:`
  // vPatch: under the cap and down the stalk, a unit vector that points round
  // the axis; nothing on top. Leather: faint wrinkles down the stalk and out
  // under the cap, and a fine, even grain all over.
  float around = atan(vPatch.y, vPatch.x + 1e-5);
  float wrinkles = sin(around * 30.0 + 12.0 * blotches) + 0.6 * sin(around * 13.0 - 9.0 * blotches);
  wrinkles *= length(vPatch) * resolved(0.014);
  float grain = fine * resolved(0.012);
  diffuseColor.rgb *= 0.8 + 0.02 * wrinkles + 0.14 * grain + 0.2 * blotches;
  relief = wrinkles * 0.0005 + grain * 0.003;
`}),Op=new v,ey=new tt,Eu=n=>.42+.03*lt(0,.38,n);function iy(n,t){let e=Math.atan2(t,n),i=lt(.16,vc,Math.hypot(n,t));return(Math.sin(e*ny+.6)*.075+Math.sin(e*3+2)*.03)*i}function sy(n,t,e,i){let s=1+.05*Math.sin(e*ny+.6)*lt(.16,vc,n);return i.set(Math.cos(e)*n*s,0,Math.sin(e)*n*s),i.y=t+iy(i.x,i.z),i}function zC(){let n=new Dn,t=new tt(DC),e=new tt(OC),i=[...Qx,...PC.map(r=>[r,Eu(r)])];i.forEach(([r,o],a)=>{let c=a>=Qx.length,l=c?0:1;ey.copy(t).lerp(e,lt(.2,.4,o));for(let h=0;h<yc;h++){let u=h/yc*ft;sy(r,o,u,Op),n.add(Op,ey,c?.5:.15,l*Math.cos(u),l*Math.sin(u))}}),Ve(n.indices,0,i.length,yc,{wrap:!0});let s=n.add(Op.set(0,Eu(0),0),e,.5);return Gn(n.indices,s-yc,yc,s),n.toGeometry()}var bu=(n,t)=>Eu(Math.hypot(n,t))+iy(n,t),kC=n=>n<.6?1:1+1.1*Math.sin(Math.PI*(n-.6)/.4);function HC(){let n=an(61),t=[],e=.01;for(let i=0;i<ty;i++){let s=(.05+.92*Math.sqrt((i+.5)/ty))*vc,r=sy(s,Eu(s),i*Go,new v),{x:o,z:a}=r,c=(bu(o+e,a)-bu(o-e,a))/(2*e),l=(bu(o,a+e)-bu(o,a-e))/(2*e),h=new v(-c+.5*o/vc,1,-l+.5*a/vc);t.push({position:r,normal:h.normalize(),length:n.range(.05,.085),radius:n.range(.0042,.0054)})}return Mu(t,kC,{baseColor:UC,tipColor:FC,tipStart:.5,tipEnd:.8,sway:NC,curl:.008,glow:.3,stations:LC,sides:3})}function ry(){let n=new Ht(zC(),je(BC,{fluorescence:.25,roughness:.65}));return n.castShadow=!0,n.receiveShadow=!0,new ae().add(n,HC())}var VC=[{x:.03,z:0,height:.28},{x:.23,z:.07,height:.21},{x:-.19,z:.1,height:.2},{x:.06,z:-.23,height:.22},{x:0,z:.24,height:.15}],oy=5,Sc=10,GC=.048,WC=.09,ay=.012,cy=46,uy=.06,fy=.12,dy=1.35,Tu=.94,Up=.042,XC=[-1.1,-.5,0,.5,.84].map(n=>Tu+n*Up),YC=[0,.4,.75,...XC],qC=13616550,ZC=7038795,ly=5202736,jC=15004316,KC=Ze({noises:{pitting:42},glsl:`
  // vPatch: on the bone, a unit vector that points round the stalk; nothing
  // on the flesh. Fine ribs run down the outside of every cup, and the old
  // skeleton is pitted.
  float ribs = sin(atan(vPatch.y, vPatch.x + 1e-5) * 16.0) * length(vPatch) * resolved(0.01);
  diffuseColor.rgb *= 0.78 + 0.12 * ribs + 0.3 * pitting;
  relief = ribs * 0.004 + pitting * 0.007;
`}),wu=new v,hy=new tt;function $C(n){let t=1-.35*n,e=dy*Math.sqrt(Math.max(0,1-((n-Tu)/Up)**2));return Math.max(t,e)}function JC({x:n,z:t,height:e}){let i=new v(n*.3,-.1,t*.3),s=new v(n*.75,e*.4,t*.75),r=new v(n,e,t),o=new Na(i,s,r),a=[];for(let c=0;c<=oy;c++){let l=c/oy,h={along:l,centre:o.getPoint(l),axis:o.getTangent(l),side:new v,other:new v,radius:ct(GC,WC-ay,l)+ay*lt(.7,1,l)};fu(h.axis,a.at(-1)?.side,h.side,h.other),a.push(h)}return a}function QC(n,t,e){let i=n.vertexCount,s=t.at(-1),r=(a,c,l,h,u,f)=>{for(let d=0;d<Sc;d++){let m=d/Sc*ft;Wo(a,m,c,wu).addScaledVector(a.axis,l),n.add(wu,h,u,f?Math.cos(m):0,f?Math.sin(m):0)}};for(let a of t)hy.copy(e.agedBone).lerp(e.bone,a.along**.7),r(a,a.radius,0,hy,0,!0);r(s,s.radius*.86,.006,e.bone,0,!1),r(s,s.radius*.8,.002,e.flesh,.2,!1),r(s,s.radius*.45,.022,e.flesh,.4,!1),Ve(n.indices,i,t.length+3,Sc,{wrap:!0}),wu.copy(s.centre).addScaledVector(s.axis,.028);let o=n.add(wu,e.flesh,.6);Gn(n.indices,o-Sc,Sc,o)}function tI(n,t,e,i,s){let r=new v;for(let o=0;o<cy;o++){let a=Math.sqrt((o+.5)/cy),c=o*Go+s,l=Wo(t,c,a*t.radius*.8,new v);r.subVectors(l,t.centre).normalize(),l.addScaledVector(t.axis,.02*(1-a*a));let h=t.axis.clone().multiplyScalar(1.15-.8*a).addScaledVector(r,1.1*a);h.x+=i.range(-.15,.15),h.y-=.12*a,h.z+=i.range(-.15,.15),h.normalize();let u=i.range(.014,.018),f=i.range(.3,.46)*ct(1.1,.85,a),d=Ix(e,l,h,uy+fy+u*dy);n.push({position:l,normal:h,radius:u,length:Math.min(f,d)})}}function py(n){let t=an(23),e={bone:new tt(qC),agedBone:new tt(ZC),flesh:new tt(ly)},i=new Dn,s=[];VC.forEach((a,c)=>{let l=JC(a);QC(i,l,e),tI(s,l.at(-1),n,t,c)}),Xo(i,n,{radius:.2,thickness:.05,seed:23,edgeGlow:0,colorAt:()=>e.agedBone});let r=new Ht(i.toGeometry(),je(KC,{roughness:.9}));r.castShadow=!0,r.receiveShadow=!0;let o=Mu(s,$C,{baseColor:ly,tipColor:jC,tipStart:Tu-Up,tipEnd:Tu-.02,sway:uy,curl:fy,glow:.22,stations:YC,sides:8,castShadow:!0});return new ae().add(r,o)}var eI={staghorn:{build:Jx,seating:{},tap:{height:.32,radius:.42}},torch:{build:py,seating:{},tap:{height:.36,radius:.5}},plate:{build:Hx,seating:{sink:.02,upright:.75},tap:{height:.2,radius:.48}},brain:{build:Bx,seating:{sink:.05},tap:{height:.1,radius:.32}},toadstool:{build:ry,seating:{sink:.03},tap:{height:.3,radius:.46}}},nI="Zoanthus sp.",iI=.3;function my(n){let t=[];for(let s of tc){let{build:r,seating:o,tap:a}=eI[s.kind],c=Ax(s,o);n.add(Rx(r(c,s),c)),t.push({sciName:s.sciName,position:c.position.clone().addScaledVector(c.up,a.height*c.scale),radius:a.radius*c.scale})}let e=Xx(Gg);n.add(e.object);for(let s of e.middles)t.push({sciName:nI,position:s,radius:iI});let i=Dx();return n.add(...i.objects),t.push(...i.named),{named:t}}function gy(n){let t=new go(15134719,3.7);t.position.set(.9,11,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-.002,t.shadow.normalBias=.02,Object.assign(t.shadow.camera,{left:-pt.halfWidth-1.1,right:pt.halfWidth+2.1,top:pt.halfDepth+.9,bottom:-pt.halfDepth-.9,near:4,far:13});let e=new Fa(14085887,9073488,1.1),i=new go(14281983,.75);return i.position.set(0,2.5,8),n.add(t,e,i),{lamp:t,bounce:e,room:i}}var sI=9,rI=500,oI=350,aI=24,Au=new za,_y=new gt,Ru=new v,ys=new v;function xy({canvas:n,camera:t,getLife:e,bottleTarget:i,scenery:s,on:r}){function o(f){for(let d=1;d<24;d++)if(ys.lerpVectors(t.position,f,d/24),Math.abs(ys.x)<pt.halfWidth&&Math.abs(ys.z)<pt.halfDepth&&ys.distanceTo(f)>.14&&ee(ys.x,ys.y,ys.z)<0)return!0;return!1}function a(f,d,m,_){let p=null,g=aI,x=_/2/Math.tan(t.fov*Math.PI/360);for(let T of e().animals){let{position:M}=T.view;if(Ru.copy(M).project(t),Ru.z>1)continue;let E=(Ru.x*.5+.5)*m-f,w=(.5-Ru.y*.5)*_-d,R=T.length*.4/t.position.distanceTo(M)*x,y=Math.hypot(E,w)-R;y<g&&!o(M)&&(g=y,p=T)}return p&&{animal:p,miss:g}}function c(){let f=null,d=1/0;for(let m of s){let _=Au.ray.distanceSqToPoint(m.position);if(_>m.radius*m.radius)continue;let p=t.position.distanceTo(m.position)-Math.sqrt(m.radius*m.radius-_);Au.ray.at(p,ys),p<d&&!o(ys.clone())&&(d=p,f=m)}return f}let l=-1/0;function h(f,d,m,_){_y.set(f/m*2-1,1-d/_*2),Au.setFromCamera(_y,t);let p=Au.intersectObject(i)[0],g=a(f,d,m,_),x=g&&p&&t.position.distanceTo(g.animal.view.position)<p.distance;if(p&&!x){r.bottle();return}let T=c();if(g&&!(T&&g.miss>7)){let{animal:E}=g;r.name({sciName:gx[E.species],anchor:w=>w.copy(E.view.position).setY(E.view.position.y+E.length*.4+.1)});return}if(T){r.name({sciName:T.sciName,anchor:E=>E.copy(T.position).setY(T.position.y+T.radius*.75)});return}r.nothing();let M=performance.now();M-l<oI&&r.home(),l=M}let u=null;return n.addEventListener("pointerdown",f=>{u=f.isPrimary?{x:f.clientX,y:f.clientY,at:performance.now()}:null}),n.addEventListener("pointerup",f=>{if(!u)return;let d=Math.hypot(f.clientX-u.x,f.clientY-u.y),m=performance.now()-u.at;if(u=null,d>sI||m>rI)return;let _=n.getBoundingClientRect();h(f.clientX-_.left,f.clientY-_.top,_.width,_.height)}),{tap:h}}var cI=[[0,0,0,1,0,0],[0,1,0,1,1,0],[0,0,1,1,0,1],[0,1,1,1,1,1],[0,0,0,0,1,0],[1,0,0,1,1,0],[0,0,1,0,1,1],[1,0,1,1,1,1],[0,0,0,0,0,1],[1,0,0,1,0,1],[0,1,0,0,1,1],[1,1,0,1,1,1]];function lI(){let{cell:n,nx:t,ny:e,nz:i,origin:s,values:r,index:o}=Ao,a=[],c=[],l=new Int32Array(r.length).fill(-1),h=(m,_,p)=>r[o(m,_,p)]<0;for(let m=0;m<i-1;m++)for(let _=0;_<e-1;_++)for(let p=0;p<t-1;p++){let g=0,x=0,T=0,M=0;for(let[E,w,R,y,A,C]of cI){let P=r[o(p+E,_+w,m+R)],N=r[o(p+y,_+A,m+C)];if(P<0==N<0)continue;let F=P/(P-N);g+=E+(y-E)*F,x+=w+(A-w)*F,T+=R+(C-R)*F,M++}M!==0&&(l[o(p,_,m)]=a.length/3,a.push(s.x+(p+g/M)*n,s.y+(_+x/M)*n,s.z+(m+T/M)*n))}let u=(m,_,p,g,x)=>{m<0||_<0||p<0||g<0||(x?c.push(m,p,_,m,g,p):c.push(m,_,p,m,p,g))},f=(m,_,p)=>l[o(m,_,p)];for(let m=1;m<i-1;m++)for(let _=1;_<e-1;_++)for(let p=1;p<t-1;p++){let g=h(p,_,m);g!==h(p+1,_,m)&&u(f(p,_-1,m-1),f(p,_,m-1),f(p,_,m),f(p,_-1,m),!g),g!==h(p,_+1,m)&&u(f(p-1,_,m-1),f(p-1,_,m),f(p,_,m),f(p,_,m-1),!g),g!==h(p,_,m+1)&&u(f(p-1,_-1,m),f(p,_-1,m),f(p,_,m),f(p-1,_,m),!g)}let d=new ce;return d.setAttribute("position",new zt(a,3)),d.setIndex(c),d.computeVertexNormals(),d}function hI(n){let t=n.attributes.position,e=n.attributes.normal,i=new Float32Array(t.count*3),s=new tt(11048058),r=new tt(7170876),o=new tt(9060210),a=new tt(12745366),c=new tt(3878952),l=new tt;for(let h=0;h<t.count;h++){let u=t.getX(h),f=t.getY(h),d=t.getZ(h),m=we(u*2.3,f*2.3,d*2.3+20),_=we(u*6+4,f*6,d*6),p=we(u*1.2+30,f*1.2,d*1.2);l.copy(s).lerp(r,Math.max(0,p-.55)*1.1);let g=Math.min(1,Math.max(0,(m-.5)*4));l.lerp(_>.58?a:o,g*.82);let x=ee(u+e.getX(h)*.35,f+e.getY(h)*.35,d+e.getZ(h)*.35),T=Math.min(1,Math.max(.12,(x+.02)/.3));l.lerp(c,(1-T)*.8).multiplyScalar(.75+_*.5),l.toArray(i,h*3)}n.setAttribute("color",new Pe(i,3))}var uI=Ze({noises:{coarse:14,medium:31,fine:83,pitted:22,bumps:8,smallBumps:19},glsl:`
    float rockGrain = coarse * 0.4 + medium * 0.35 + fine * 0.25;
    float rockPores = smoothstep(0.2, 0.45, pitted);
    diffuseColor.rgb *= (0.5 + rockGrain * 1.1) * (0.62 + 0.38 * rockPores);

    // Relief is kept coarser than the colour: fine bumps turn to speckle at a distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float rockRelief = bumps * 0.7 + smallBumps * 0.3 * closeUp;
    relief = rockRelief * 0.07 + rockPores * 0.015 * closeUp;
  `}),fI=Ze({noises:{grains:46,fine:130,patches:5,ripples:7,dark:[170,3],pale:[135,11]},glsl:`
    // Detail finer than a pixel would only flicker, so it fades out with distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float sandGrain = grains * 0.4 + mix(0.5, fine, closeUp) * 0.6;
    diffuseColor.rgb *= 0.68 + sandGrain * 0.42 + patches * 0.12;

    // Coral sand is not all one colour: darker grains and pale shell grit lie scattered in it.
    float grit = smoothstep(4.0, 1.2, length(vViewPosition));
    float darkGrains = smoothstep(0.73, 0.77, dark) * grit;
    float shellGrit = smoothstep(0.76, 0.8, pale) * grit;
    diffuseColor.rgb *= 1.0 - 0.26 * darkGrains;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.97, 0.94, 0.88), shellGrit * 0.35);

    relief = ripples * 0.02;
  `}),yy={fluorescence:0};function dI(){let n=lI();hI(n),kd(n);let t=new Ht(n,je(uI,{roughness:.95,...yy}));return t.castShadow=!0,t.receiveShadow=!0,t}function pI(){let n=pt.halfWidth*2-.04,t=pt.halfDepth*2-.04,e=new Ln(n,t,70,60).rotateX(-Math.PI/2),i=e.attributes.position;for(let o=0;o<i.count;o++)i.setY(o,bn(i.getX(o),i.getZ(o)));e.computeVertexNormals(),Co(e,15129803),kd(e);let s=new Ht(e,je(fI,{roughness:1,...yy}));s.receiveShadow=!0;let r=new Ht(new zn(n,.3,t),wn({color:12431514,roughness:1}));return r.position.y=.1,[s,r]}function vy(n){n.add(dI(),...pI())}var{halfWidth:gi,halfDepth:Un,height:_i,waterLevel:Sy,glassThickness:cn}=pt,Lr=-.1;function Wn(n,t,e,i){return new Ht(new zn(n,t,e),i)}function My(n,t){let e=Ki(128,128),i=e.getContext("2d"),s=i.createRadialGradient(64,64,0,64,64,64);return s.addColorStop(0,n),s.addColorStop(1,t),i.fillStyle=s,i.fillRect(0,0,128,128),new jn(e)}function mI(){let n=new Fe({side:Qe,depthWrite:!1,uniforms:ji,vertexShader:`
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
    `});return new Ht(new ms(45,32,16),n)}function gI(){let n=Ki(1024,512),t=n.getContext("2d"),e=an(5),i=4,s=n.height/i;for(let o=0;o<i;o++){let a=o*s;t.fillStyle=`hsl(${e.range(25,29)} 42% ${e.range(42,50)}%)`,t.fillRect(0,a,n.width,s),t.save(),t.beginPath(),t.rect(0,a,n.width,s),t.clip();let c=e.range(200,800),l=a+e.range(30,100);for(let h=0;h<52;h++){let u=a+h*2.6+e.range(0,2);t.strokeStyle=`hsla(${e.range(18,26)} 55% ${e.range(20,36)}% / ${e.range(.1,.38)})`,t.lineWidth=e.range(.5,2.2),t.beginPath();for(let f=0;f<=n.width;f+=16){let d=Math.exp(-(((f-c)/120)**2)),m=u>l?1:-1,_=d*m*20*Math.exp(-Math.abs(u-l)/40);t.lineTo(f,u+Math.sin(f*.006+o*2)*5+_)}t.stroke()}t.fillStyle="rgba(40, 18, 6, 0.75)",t.fillRect(0,a,n.width,2),t.restore()}let r=new jn(n);return r.colorSpace=ke,r.anisotropy=4,r.wrapS=r.wrapT=Ei,r}function _I(){let n=new ae,t=gI(),e=t.clone();e.repeat.set(1,.12);let i={roughness:.42,reflection:.55},s=wn({picture:t,...i}),r=wn({picture:e,...i}),o=Wn(12.5,.42,7.6,[r,r,s,s,r,r]);o.position.y=Lr-.21,o.receiveShadow=!0,n.add(o);for(let l of[3.2,-3.2]){let h=Wn(11.3,.75,.22,r);h.position.set(0,Lr-.8,l),n.add(h)}for(let l of[-5.6,5.6])for(let h of[-3.2,3.2]){let u=Wn(.5,9,.5,r);u.position.set(l,Lr-4.9,h),n.add(u)}let a=new Ht(new Ln(gi*2+2.2,Un*2+2.2),new vn({map:My("rgba(0, 0, 0, 0.55)","rgba(0, 0, 0, 0)"),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=Lr+.004;let c=new Ht(new Ln(gi*2+5,Un*2+4.5),new vn({map:My("rgba(70, 150, 230, 0.33)","rgba(70, 150, 230, 0)"),transparent:!0,depthWrite:!1,blending:Ha}));return c.rotation.x=-Math.PI/2,c.position.y=Lr+.006,n.add(a,c),n}function xI(){let n=new Fe({side:Be,uniforms:ji,vertexShader:`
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
    `}),t=new Ht(new Ln(gi*2,_i),n);return t.position.set(0,_i/2,-(Un+cn+.006)),t}function yI(){let n=new ae,t=r_(),e=(gi+cn)*2,i=[[e,cn,0,Un+cn/2],[e,cn,0,-(Un+cn/2)],[cn,Un*2,gi+cn/2,0],[cn,Un*2,-(gi+cn/2),0]];for(let[l,h,u,f]of i){let d=Wn(l,_i,h,t);d.position.set(u,_i/2,f),d.renderOrder=6,n.add(d)}let s=new vn({color:12578530,transparent:!0,opacity:.4,depthWrite:!1}),r=new vn({color:725267,transparent:!0,opacity:.45,depthWrite:!1}),o=new vn({color:13627391,transparent:!0,opacity:.35,depthWrite:!1}),a=(l,h,u,f,d,m,_=.02)=>{let p=Wn(l,_,h,m);p.position.set(u,f,d),p.renderOrder=7,n.add(p)};for(let l of[1,-1]){a(e,cn,0,_i,l*(Un+cn/2),s),a(cn,Un*2,l*(gi+cn/2),_i,0,s),a(gi*2,.012,0,Sy,l*(Un-.006),o,.014),a(.012,Un*2,l*(gi-.006),Sy,0,o,.014);for(let h of[1,-1])a(.03,.03,l*(gi-.015),_i/2,h*(Un-.015),r,_i)}let c=Wn(e+.1,.07,(Un+cn)*2+.1,wn({color:1185046,roughness:.95}));return c.position.y=Lr+.035,n.add(c,xI()),n}function vI(){let n=new ae,t=wn({color:1842977,roughness:.35,metalness:.7,reflection:1}),e=new vn({...vr,color:new tt(1.6,1.8,2.2)}),i=_i+1,s=Wn(3.5,.11,1.05,t);s.position.set(0,i,0);let r=Wn(3.2,.02,.8,e);r.position.set(0,i-.06,0),n.add(s,r);let o=-(Un+cn);for(let a of[-1.5,1.5]){let c=Wn(.06,1.15,.06,t);c.position.set(a,_i+.45,o);let l=Wn(.06,.06,Un+.2,t);l.position.set(a,i,o/2-.05);let h=Wn(.2,.22,.22,t);h.position.set(a,_i-.05,o),n.add(c,l,h)}return{lamp:n,diffuser:e}}function SI(){let n=new ae,t=wn({color:1382683,roughness:.5}),e=new Ht(new li(.17,.19,.3,24),t);e.rotation.z=Math.PI/2,e.position.x=.17;let i=new Ht(new li(.16,.16,.14,24),t);i.rotation.z=Math.PI/2,i.position.x=-cn-.07,n.add(e,i);for(let s of[.05,.1,.15]){let r=new Ht(new Da(s,.008,6,24),t);r.rotation.y=Math.PI/2,r.position.x=.33,n.add(r)}return n.position.set(-gi,4.2,-1.2),n}function MI(){let n=new ae,t=wn({color:15328991,roughness:.4,reflection:.5}),e=wn({color:2369578,roughness:.5}),i=wn({color:13208122,roughness:.2,reflection:1,opacity:.78}),s=Wn(.3,.4,.6,t);s.position.set(-.06,.25,0);let r=Wn(.16,.3,.4,e);r.position.set(-.02,-.08,0);let o=new Ht(new li(.19,.19,.34,28),i);o.rotation.z=Math.PI/2,o.position.set(.26,.25,0);let a=Wn(.3,.05,.1,e);a.position.set(0,-.19,0),o.add(a),n.add(s,r,o),n.position.set(-(gi+cn/2),_i,fn.feeder.z);let c=-1;return{object:n,turn(){c=0},update(l){c<0||(c+=l/2.2,o.rotation.x=yr(Math.min(c,1))*ft,c>=1&&(c=-1))}}}function by(n){let{lamp:t,diffuser:e}=vI(),i=MI();return n.add(mI(),_I(),yI(),t,SI(),i.object),{tableTop:Lr,feeder:i,update(s){i.update(s);let r=ji.uLight.value;e.color.setRGB(1.6*r,1.8*r,2.2*r)}}}var Ry=new MessageChannel,Cy=[];Ry.port1.onmessage=()=>Cy.shift()();var Iy=()=>new Promise(n=>{Cy.push(n),Ry.port2.postMessage(null)}),Ey=()=>new Promise(n=>{requestAnimationFrame(n),setTimeout(n,100)}),bI=n=>new Promise(t=>setTimeout(t,n));async function wy(n){let t=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);n.flush();let e=performance.now();do await bI(1);while(n.getSyncParameter(t,n.SYNC_STATUS)!==n.SIGNALED&&performance.now()-e<1500);n.deleteSync(t)}function EI(n){let t=[],e=0,i=()=>{for(;e<n&&t.length>0;){e++;let{job:s,resolve:r}=t.shift();s().then(()=>{e--,r(),i()})}};return s=>new Promise(r=>{t.push({job:s,resolve:r}),i()})}var Ty=0,Ay=1,wI=n=>n.isMesh||n.isPoints;function Py(n,t,e){let i=n.getContext(),s=EI(3),r=[],o=new Set,a=new Set,c=Promise.resolve();function l({material:m}){let _=a.size;for(let p of[m].flat())a.add(n.properties.get(p).currentProgram);return a.size>_}async function h(m){let _=performance.now();if(m(),await wy(i),!(performance.now()-_<12))for(let p=0;p<2;p++)await Ey()}async function u({material:m}){for(let _ of[m].flat())for(let p of Object.values(_))!p?.isTexture||o.has(p)||(o.add(p),await h(()=>n.initTexture(p)))}async function f(m){await u(m);let _=()=>{m.layers.set(Ty),n.setViewport(0,0,4,4),n.shadowMap.needsUpdate=!0,n.render(t,e.camera),m.layers.set(Ay)};l(m)?await h(_):_()}async function d(){let m=new Uint8Array(4),_=()=>i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,m),p=1/0;for(let g=0;g<3;g++){await Ey(),_();let x=performance.now();n.shadowMap.needsUpdate=!0,n.render(t,e.camera),_(),g>0&&(p=Math.min(p,performance.now()-x))}return p}return e.camera.updateMatrixWorld(),{add(m){let _=s(()=>n.compileAsync(m,e.camera,t));m.traverse(p=>{wI(p)&&(p.layers.set(Ay),r.push(p),c=c.then(()=>_).then(()=>f(p)))})},async finish(m){await c;for(let _ of r)_.layers.set(Ty);m(),await wy(i),e.fillCanvas(),e.fitTo(await d())}}}function Ly(n,t,e){let i=n.getContext(),{x:s,y:r}=e.shadow.mapSize,o=h=>n.properties.get(h).__webglFramebuffer,a=null,c=[],l=new Ht(new Ln(0,0),Vh());return l.castShadow=!0,l.frustumCulled=!1,l.onBeforeShadow=()=>{a&&(i.bindFramebuffer(i.READ_FRAMEBUFFER,o(a)),i.blitFramebuffer(0,0,s,r,0,0,s,r,i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,o(e.shadow.map)))},t.add(l),{keep(h,u){for(let _ of c)_.castShadow=!0;let f=new Set([l]);for(let _ of h)_.traverse(p=>f.add(p));let d=[];t.traverse(_=>{_.isMesh&&_.castShadow&&d.push(_)});let m=d.filter(_=>f.has(_));c=d.filter(_=>!f.has(_)),a?.dispose(),a=null;for(let _ of m)_.castShadow=!1;n.shadowMap.needsUpdate=!0,n.render(t,u),a=e.shadow.map,e.shadow.map=null;for(let _ of m)_.castShadow=!0;for(let _ of c)_.castShadow=!1;n.shadowMap.needsUpdate=!0}}}var Ny=[3.02,1.85];async function Dy(n,t,e){let i=new zh({canvas:n,antialias:!0,powerPreference:"high-performance"});i.toneMapping=Va,i.shadowMap.enabled=!0,i.shadowMap.type=fr;let s=new wa,r=d_(n,i),{lamp:o}=gy(s),a=Ly(i,s,o),c=Py(i,s,r);async function l(y){let A=s.children.length,C=y();for(let P of s.children.slice(A))c.add(P);return await Iy(),C}let h=t(),u=await l(()=>$g(s));await l(()=>vy(s));let f=await l(()=>my(s)),d=await l(()=>t_(s)),m=_x(s);for(let y of h.animals)await l(()=>m.add(y));await l(()=>m.syncSpareShells(h.spareShells));let _=await l(()=>bx(s)),p=await l(()=>by(s)),g=await l(()=>o_(s,{home:new v(Ny[0],p.tableTop,Ny[1])})),x=new v(-pt.halfWidth+.3,pt.height+.1,fn.feeder.z),T=y=>y.position.x>(fn.bottle.x+fn.feeder.x)/2?g.mouth:x;function M(){g.busy||g.pour(()=>{e.feed({...fn.bottle,delay:sc})||g.refuse()})}xy({canvas:n,camera:r.camera,getLife:t,bottleTarget:g.hitTarget,scenery:[...f.named,d.named],on:{bottle:M,name:e.name,nothing:()=>e.name(null),home:r.goHome}});let E=new v,w=0;i.shadowMap.autoUpdate=!1;let R=()=>a.keep([...m.objects,g.object],r.camera);return await c.finish(R),{debug:{renderer:i,scene:s,camera:r.camera,controls:r.controls},setTime:u.setTime,frame(y,A=y){let C=t();u.update(y),p.update(y),g.update(y),m.update(C,y)&&R(),d.update(y,C),_.update(C.foods,T),r.update(y),r.watchFrameTime(A),i.shadowMap.needsUpdate=w++%2===0,i.render(s,r.camera)},feederTurns(){p.feeder.turn()},toScreen(y){return y(E).project(r.camera),E.z>1?null:[(E.x*.5+.5)*n.clientWidth,(.5-E.y*.5)*n.clientHeight]}}}function Cu(n,t,e){return Object.freeze(new v(n,t,e))}var ve=Cu(ei.x,ei.crownY,ei.z),Ss=.5,TI=1.15;function bc(n){return n.distanceTo(ve)<TI}var Oy=.2,Ms=Object.freeze({x:pt.halfWidth-Oy,z:pt.halfDepth-Oy}),AI=Object.freeze([...tc.map(n=>Object.freeze({x:n.x,z:n.z,radius:n.keepOut})),Object.freeze({x:ei.x,z:ei.z,radius:Ss})]);function ii(n,t){for(let e of AI)if(Math.hypot(n-e.x,t-e.z)<e.radius)return!0;return!1}var Qi=Object.freeze(tc.map(n=>{let t=Ye(n.x,n.z,n.fromY??4);return Object.freeze({center:Cu(n.x,t+n.keepOut,n.z),radius:n.keepOut})}));function vs(n,t,e){return Cu(n,Ye(n,t,e),t)}function Uy(n){let t={};for(let[e,[i,s]]of Object.entries(n))ii(i,s)||(t[e]=Object.freeze({position:vs(i,s)}));return Object.freeze(t)}function Fp(n){let t=n.filter(([e,i])=>!ii(e,i));return Object.freeze(t.map(([e,i])=>vs(e,i)))}function qo(n,t,e,i,s,r){return Object.freeze({position:Cu(n,t,e),outward:Object.freeze(new v(i,s,r).normalize())})}var si=Object.freeze({arch:qo(-.5,1.72,-.3,.25,-.1,1),shelf:qo(-.45,1.83,.17,.1,0,1),nook:qo(-1.93,2.03,-.2,-.2,.1,1),back:qo(-1.16,1.74,-1.13,.3,.1,-1),gate:qo(-1.1,1.55,0,.5,0,1),gap:qo(.45,1,-.67,-.2,.2,.8)}),Xn=vs(.15,1.02),Mc=vs(-.62,-.22),Iu=Fp([[-.62,-.22],[-.5,-.06],[-.78,-.1],[-.7,-.38]]);function Fy(n,t){return t.set(Mc.x-.08,Mc.y+.34+n*.2,Mc.z+.18)}var By=vs(-1.46,-.23,2.55),Pu=Uy({"pillar-foot":[-1,-.42],"shelf-tip":[0,-.05],"shelf-back":[-.45,-.75],"shelf-left":[-1.1,-.1],"shelf-lip":[-.3,0],"shelf-middle":[-.75,-.55]}),Ec=vs(.3,1.35),wc=Object.freeze({minX:-1.9,maxX:.85,minZ:1,maxZ:1.65}),Tc=Uy({"left-foot":[-1.1,.55],"left-shoulder":[-1.3,.3],"front-stone":[-.35,.95],"right-foot":[.35,.3],"right-step":[.6,.25],"anemone-rock":[.56,.06]}),zy=Fp([[.2,.95],[.95,.95],[1.7,.95]]),ky=Fp([[-2.2,1],[-2.22,-.4],[-1.9,-1.6]]),Zo=Object.freeze([vs(-.95,1.45),vs(.55,1.5),vs(1.75,1.05)]),Hy=Object.freeze({clown:Object.freeze([]),gramma:Object.freeze(Object.keys(si)),firefish:Object.freeze([]),shrimp:Object.freeze(Object.keys(Pu)),hermit:Object.freeze(Object.keys(Tc))});var RI=Object.freeze({clown:Object.freeze({swims:!0,hosted:!0,cruise:.95,fleePace:3.6,tilt:0}),gramma:Object.freeze({swims:!0,hosted:!1,cruise:.95,fleePace:3.6,tilt:0}),firefish:Object.freeze({swims:!0,hosted:!1,cruise:.8,fleePace:5.5,tilt:.2}),shrimp:Object.freeze({swims:!1,hosted:!1,stride:.24,stepUp:.1,turnRate:2.4,carriage:.09,girth:.05,lurches:!1}),hermit:Object.freeze({swims:!1,hosted:!1,stride:.17,stepUp:.05,turnRate:1.5,carriage:.12,girth:.085,lurches:!0})}),Vy=Object.freeze(["bold","curious","social","active"]);function jo(n,t,e,i,s,r,o){return Object.freeze({id:n,species:t,length:e,traits:Object.freeze(i),rest:s,start:Object.freeze(r),heading:o})}function Bp(n,t,e,i){return new v(n.x+t,n.y+e,n.z+i)}var bs=Object.freeze([jo("clown-female","clown",.8,{bold:.82,curious:.45,social:.6,active:.55},90,Bp(ve,.12,.2,.15),.4),jo("clown-male","clown",.59,{bold:.5,curious:.75,social:.85,active:.8},58,Bp(ve,-.15,.26,.2),-.5),jo("gramma","gramma",.6,{bold:.4,curious:.7,social:.3,active:.6},74,si.arch.position.clone(),.25),jo("firefish","firefish",.63,{bold:.18,curious:.5,social:.5,active:.4},46,Bp(Xn,0,.55,.05),-.9),jo("shrimp","shrimp",.5,{bold:.6,curious:.55,social:.9,active:.5},66,Mc.clone(),.3),jo("hermit","hermit",.34,{bold:.7,curious:.85,social:.2,active:.35},82,Ec.clone(),-1.2)]),CI=4,II=6,PI=5,LI=14,NI=1.1;function Gy(){return{position:new v,forward:new v(0,0,1),up:new v(0,1,0),velocity:new v,effort:0,alarm:0,display:0,picking:0,withdrawn:0}}function DI(){return{...Gy(),feeding:!1,resting:!1,posing:!1,shell:0,client:null}}function OI(){return{aim:new v,pace:1,gaze:new v,gazing:!1,hovering:!1,display:!1,posing:!1,picking:!1,feeding:!1,resting:!1,withdrawn:!1,outing:!1,client:null}}function Wy(n){let{intent:t}=n;t.aim.copy(n.position),t.pace=1,t.gazing=!1,t.hovering=!1,t.display=!1,t.posing=!1,t.picking=!1,t.feeding=!1,t.resting=!1,t.withdrawn=!1,t.outing=!1,t.client=null}function Xy(n,t,e,i){let s={id:n.id,species:n.species,length:n.length,view:DI(),index:t,role:n,kind:RI[n.species],habits:i,mind:e,position:n.start.clone(),velocity:new v,forward:new v(Math.sin(n.heading),0,Math.cos(n.heading)),up:new v(0,1,0),effort:0,alarm:0,display:0,picking:0,withdrawn:0,before:Gy(),intent:OI(),activity:"home",goal:null,lastChoice:null,recentPlaces:[],blocked:!1,startled:0,dash:0,chase:{target:null,timeLeft:0,struck:!1},carrying:null,quarry:null,quarryFor:0,chewing:0,lastMealAt:-1/0,wasOut:!1,bitesThisOuting:0,motion:null};return Lu(s),Nu(s,1),s}function Lu(n){let{before:t}=n;t.position.copy(n.position),t.forward.copy(n.forward),t.up.copy(n.up),t.velocity.copy(n.velocity),t.effort=n.effort,t.alarm=n.alarm,t.display=n.display,t.picking=n.picking,t.withdrawn=n.withdrawn}function Yy(n,t){let{intent:e}=n,i=e.withdrawn?LI:NI;n.alarm=Math.max(0,n.alarm-t/CI),n.chewing=Math.max(0,n.chewing-t),n.display=ct(n.display,e.display?1:0,ne(II,t)),n.picking=ct(n.picking,e.picking?1:0,ne(PI,t)),n.withdrawn=ct(n.withdrawn,e.withdrawn?1:0,ne(i,t))}function Nu(n,t){let{view:e,before:i,intent:s}=n;e.position.lerpVectors(i.position,n.position,t),e.velocity.lerpVectors(i.velocity,n.velocity,t),e.up.lerpVectors(i.up,n.up,t).normalize(),e.forward.lerpVectors(i.forward,n.forward,t).normalize(),e.effort=ct(i.effort,n.effort,t),e.alarm=ct(i.alarm,n.alarm,t),e.display=ct(i.display,n.display,t),e.picking=ct(i.picking,n.picking,t),e.withdrawn=ct(i.withdrawn,n.withdrawn,t),e.feeding=s.feeding||n.chewing>0,e.resting=s.resting,e.posing=s.posing,e.client=s.client?s.client.view.position:null}var UI=130,Ac=960,qy=Object.freeze({digesting:.8,idle:.975}),FI=Object.freeze([Object.freeze({size:.045,rate:.07}),Object.freeze({size:.03,rate:.023})]),BI=.1;function jy(n){return n.anemone.sinceMeal>=Ac}function Ky(n){n.anemone.sinceMeal=0}function Zy(n,t){if(n.anemone.sinceMeal<UI)return qy.digesting;let e=qy.idle;for(let i of FI)e+=Math.sin(t*i.rate)*i.size;return e}function $y(n){let t={openness:Zy(n,0)};return{view:t,digest(e){n.anemone.sinceMeal=Math.min(Ac,n.anemone.sinceMeal+e)},follow(e,i){t.openness=ct(t.openness,Zy(n,i),ne(BI,e))}}}var Nr=Object.freeze({fullness:38,rest:20,calm:45}),ts=100,Jy=Object.freeze({down:.15,up:.25}),Qy=Object.freeze({min:.05,max:.98}),zp=40,kp=5,zI=.9,kI=900,tv=Object.freeze({pair:.92,neighbours:.35}),ev=Object.freeze({pair:.8,neighbours:.12}),HI=.05,VI=.13,GI=.35,WI=.9,nv=(n,t)=>n.species==="clown"&&t.species==="clown";function Hp(n,t){let e=n.traits[t];return{min:Math.max(Qy.min,e-Jy.down),max:Math.min(Qy.max,e+Jy.up)}}function Ni(n,t,e){let{traits:i}=n.mind,{min:s,max:r}=Hp(n.role,t);i[t]=Rt(i[t]+e,s,r)}function Ks(n,t,e=0,i=1){let{mind:s}=n;s.confidence=Rt(s.confidence+t,e,i)}function Dr(n,t,e){let{places:i}=n.mind.memory;i[t]=Rt((i[t]??0)+e,0,zp)}function Rc(n,t){return n.mind.memory.places[t]??0}function iv(n,t,e,i){let{scares:s}=n.mind.memory;s.unshift({x:t,z:e,weight:i}),s.length=Math.min(s.length,kp)}function Vp(n,t,e){let i=0;for(let s of n.mind.memory.scares){let r=Math.hypot(s.x-t,s.z-e);i+=s.weight*Rt(1-r/zI,0,1)}return i}function Gp(n,t){let{scares:e}=n.mind.memory;for(let i=e.length-1;i>=0;i--)e[i].weight-=t/kI,e[i].weight<=0&&e.splice(i,1)}function Du(n,t){return`${n}+${t}`}function sv(n,t){return n.index<t.index?Du(n.id,t.id):Du(t.id,n.id)}function rv(n,t){return nv(n,t)?tv.pair:tv.neighbours}function Wp(n,t){return{min:nv(n,t)?ev.pair:ev.neighbours,max:1}}function Ko(n,t,e){return n.bonds[sv(t,e)]}function es(n,t,e,i){let s=sv(t,e),r=n.bonds[s],o=i>0?i*(1.05-r)*.8:i,{min:a,max:c}=Wp(t,e);n.bonds[s]=Rt(r+o,a,c)}function $o(n,t){let{needs:e}=n.mind;e.fullness=Math.min(ts,e.fullness+t)}function Cc(n,t){let{needs:e}=n.mind;e.calm=Rt(e.calm+t,Nr.calm,ts)}function XI(n){return VI*(1.3-.6*n.mind.traits.active)}function ov(n,t){let{needs:e}=n.mind,i=n.activity==="home"||n.activity==="nap";e.fullness=Math.max(Nr.fullness,e.fullness-HI*t),n.intent.resting||(e.rest=Math.max(Nr.rest,e.rest-XI(n)*t)),e.calm=Math.min(ts,e.calm+(i?WI:GI)*t),Gp(n,t)}var Xp=!0,YI=2,qI=.25,ZI=.02,jI=.06,KI=.7,$I=2,$s=Object.freeze({tries:30,pickyTries:24,unease:.5,maxX:2.05,maxZ:1.7,rockClearance:.32,coralClearance:.25,anemoneClearance:.4}),JI=Object.freeze(new v(0,3.4,.9));function Me(n,t,e,i=null){return{kind:n,timeLeft:t,run:e,finish:i,client:null}}function av(n,t,e){n.goal||(n.goal=n.habits.plan(n,t));let{goal:i}=n;n.activity=i.kind,i.timeLeft-=e,n.blocked&&(i.timeLeft=Math.min(i.timeLeft,YI)),(i.run(e)===Xp||i.timeLeft<=0)&&n.goal===i&&(n.goal=null,i.finish&&i.finish())}function Ou(n){n.goal=null}function ns(n,t,e){let i=([c,l])=>Math.max(ZI,l)*(c===n.lastChoice?qI:1),s=0;for(let c of e)s+=i(c);let r=t.random.next()*s,o=e[e.length-1];for(let c of e)if(r-=i(c),r<=0){o=c;break}let[a]=o;return n.lastChoice=a,a(n,t)}function Or(n,t,e){let i=null,s=-1/0;for(let r in e){let{position:o}=e[r],a=n.recentPlaces.includes(r),c=Rc(n,r)*jI+t.random.next()-Vp(n,o.x,o.z)-(a?KI:0);c>s&&(s=c,i=r)}return n.recentPlaces.unshift(i),n.recentPlaces.length=Math.min(n.recentPlaces.length,$I),i}function Ce(n,t){return n.position.distanceTo(n.intent.aim)<t}function Di(n,t){let{position:e,intent:i}=n;return Math.hypot(i.aim.x-e.x,i.aim.z-e.z)<t}function Es(n,t,e,i){n.intent.gaze.set(t,e,i),n.intent.gazing=!0}function Js(n,t){n.intent.gaze.copy(t).sub(n.position),n.intent.gazing=!0}function Ic(n,t,e,i,s){return{minX:n-e,maxX:n+e,minY:i,maxY:s,minZ:t-e,maxZ:t+e}}function Yp(n,t){return{minX:-2,maxX:2,minY:n,maxY:t,minZ:-1.5,maxZ:1.6}}function QI(n,t){if(Math.abs(t.x)>$s.maxX||Math.abs(t.z)>$s.maxZ||ee(t.x,t.y,t.z)<$s.rockClearance)return!1;let e=Ss+$s.anemoneClearance;if(!n.kind.hosted&&t.distanceTo(ve)<e)return!1;for(let i of Qi)if(t.distanceTo(i.center)<i.radius+$s.coralClearance)return!1;return!0}function Qs(n,t,e,i){let{random:s}=t;for(let r=0;r<$s.tries;r++)if(i.set(s.range(e.minX,e.maxX),s.range(e.minY,e.maxY),s.range(e.minZ,e.maxZ)),!(!QI(n,i)||Vp(n,i.x,i.z)>$s.unease&&r<$s.pickyTries))return i;return i.copy(JI)}var Ur=24,tP=.28;function cv(n){return n*kn.tankMinutesPerSecond/60}function qp(n){return n*60/kn.tankMinutesPerSecond}function Pc(n){return n.day-1+n.hour/Ur}function Zp(n,t){let e=(n.day-1)*Ur+n.hour+t,i=Math.floor(e/Ur)+1,s=i-n.day;return n.hour=e-(i-1)*Ur,n.day=i,s}function Lc(n,t){let e=0;for(let i of kn.mealTimes)i<=t&&e++;return(n-1)*kn.mealTimes.length+e}function jp(n,t){for(let e of n){let i=e-t;if(i>0&&i<tP)return!0}return!1}var Kp=1,lv=8,eP=20261224,Uu=4,nP=1.5,$p=3,pv=1e9,iP=1e9,sP=4,mv=Ur-1e-4,hv=Object.freeze({min:-(2**31),max:2**31-1}),uv=1e4,gv=bs.filter(n=>n.species==="clown").map(n=>n.id),_v=bs.flatMap((n,t)=>bs.slice(t+1).map(e=>({key:Du(n.id,e.id),first:n,second:e})));function rP(n){return{id:n.id,traits:{...n.traits},confidence:n.traits.bold,needs:{fullness:72,rest:n.rest,calm:88},memory:{places:{},scares:[],meals:0,feederSpot:null,keeperSpot:null,keeperHours:[],trust:.25}}}function xv(){let n={};for(let{key:t,first:e,second:i}of _v)n[t]=rv(e,i);return{version:Kp,seed:eP,day:1,hour:lv,mealsServed:0,turn:gv[1],anemone:{sinceMeal:Ac},shells:{worn:0,spare:[1,2,3],wornSince:lv/Ur-nP},bonds:n,animals:bs.map(rP)}}function ln(n){if(!n)throw new Error("damaged save")}var Oi=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),oP=Object.freeze({number(n,t,e){return ln(typeof n=="number"&&Number.isFinite(n)),Rt(n,t,e)},whole(n,t,e){return ln(Number.isInteger(n)),Rt(n,t,e)}}),aP=Object.freeze({number:(n,t,e)=>Rt(Math.round(n*uv)/uv,t,e),whole:(n,t,e)=>Rt(n,t,e)});function fv(n,t){return n===null?null:(ln(Oi(n)),{x:t.number(n.x,-pt.halfWidth,pt.halfWidth),z:t.number(n.z,-pt.halfDepth,pt.halfDepth)})}function cP(n,t){return ln(Oi(n)),{x:t.number(n.x,-pt.halfWidth,pt.halfWidth),z:t.number(n.z,-pt.halfDepth,pt.halfDepth),weight:t.number(n.weight,0,sP)}}function dv(n,t,e,i){ln(Array.isArray(n)&&n.length<=t);let s=[];for(let r=0;r<n.length;r++)s.push(e(n[r],i));return s}function lP(n,t,e){ln(Oi(n));let i={};for(let s of Hy[t.species])Object.hasOwn(n,s)&&(i[s]=e.number(n[s],0,zp));return i}function hP(n,t,e){return ln(Oi(n)),{places:lP(n.places,t,e),scares:dv(n.scares,kp,cP,e),meals:e.whole(n.meals,0,iP),feederSpot:fv(n.feederSpot,e),keeperSpot:fv(n.keeperSpot,e),keeperHours:dv(n.keeperHours,$p,i=>e.number(i,0,mv),e),trust:e.number(n.trust,0,1)}}function uP(n,t,e){ln(Oi(n));let i={};for(let s of Vy){let{min:r,max:o}=Hp(t,s);i[s]=e.number(n[s],r,o)}return i}function fP(n,t){return ln(Oi(n)),{fullness:t.number(n.fullness,Nr.fullness,ts),rest:t.number(n.rest,Nr.rest,ts),calm:t.number(n.calm,Nr.calm,ts)}}function dP(n,t,e){return ln(Oi(n)&&n.id===t.id),{id:t.id,traits:uP(n.traits,t,e),confidence:e.number(n.confidence,0,1),needs:fP(n.needs,e),memory:hP(n.memory,t,e)}}function pP(n,t){ln(Oi(n));let e={};for(let{key:i,first:s,second:r}of _v){let{min:o,max:a}=Wp(s,r);e[i]=t.number(n[i],o,a)}return e}function mP(n,t,e){ln(Oi(n)),ln(Array.isArray(n.spare)&&n.spare.length===Uu-1);let i=e.whole(n.worn,0,Uu-1),s=n.spare.map(r=>e.whole(r,0,Uu-1));return ln(new Set([i,...s]).size===Uu),{worn:i,spare:s,wornSince:e.number(n.wornSince,-pv,t)}}function yv(n,t){ln(Oi(n)&&n.version===Kp),ln(Oi(n.anemone)),ln(gv.includes(n.turn)),ln(Array.isArray(n.animals)&&n.animals.length===bs.length);let e=t.whole(n.day,1,pv),i=t.number(n.hour,0,mv);return{version:Kp,seed:t.whole(n.seed,hv.min,hv.max),day:e,hour:i,mealsServed:t.whole(n.mealsServed,0,Lc(e,i)),turn:n.turn,anemone:{sinceMeal:t.number(n.anemone.sinceMeal,0,Ac)},shells:mP(n.shells,Pc({day:e,hour:i}),t),bonds:pP(n.bonds,t),animals:bs.map((s,r)=>dP(n.animals[r],s,t))}}function vv(n){try{return yv(n,oP)}catch{return null}}function Sv(n){return yv(n,aP)}var Mv=Object.freeze({min:2.2,max:4.5}),gP=.5,Jp=Object.freeze({calm:9,confidence:.006,bold:.001}),_P=.12,Fu=Object.freeze({pace:2.7,strike:.55,weight:2,grudge:.012}),Qp=Object.freeze({past:.6,overWalker:.3}),xP=1.6,yP=.85,vP=96,t0=Object.freeze({fullness:3.5,calm:1,chewTime:.6}),bv=Object.freeze({swimmer:1.9,walker:1.5}),Ev=Object.freeze({fixed:.1,lengths:.45}),wv=Object.freeze({across:.14,up:.3}),Tv=Object.freeze({walker:3,swimmer:8}),SP=30,Av=Object.freeze({trust:.02,bold:.003}),MP=1,bP=78,Rv=Object.freeze({height:.25,reach:.3}),Cv=new v;function e0(n){return n.mind.needs.fullness<vP}function EP(n,t,e){let{mind:i,position:s}=n,r=i.traits.bold*.55+i.confidence*.35;return t.random.next()>e*(1.25-r)?!1:(n.startled=t.random.range(Mv.min,Mv.max)*(1.35-r),n.dash=gP,n.alarm=1,n.carrying&&(n.carrying.carrier=null,n.carrying=null),Ou(n),Cc(n,-Jp.calm*e),iv(n,s.x,s.z,e),Ni(n,"bold",-Jp.bold),n.species==="firefish"&&Ks(n,-Jp.confidence,_P),!0)}function wP(n,t,e){if(n.startled<=0)return!1;n.startled-=e,n.activity="hide";let{intent:i}=n;return n.kind.swims?(n.habits.refuge(n,t,i.aim),i.pace=n.kind.fleePace):(i.pace=0,i.withdrawn=!0),!0}function TP(n,t,e){let{chase:i,intent:s,position:r}=n,{target:o}=i;if(!o)return!1;i.timeLeft-=e;let a=o.position.distanceTo(ve)>xP,c=r.distanceTo(ve)>yP;return i.timeLeft<0||a||c?(i.target=null,!1):(n.activity="chase",s.aim.copy(o.position),o.kind.swims?(Cv.copy(o.position).sub(r).setLength(Qp.past),s.aim.add(Cv)):s.aim.y+=Qp.overWalker,s.pace=Fu.pace,!i.struck&&r.distanceTo(s.aim)<Fu.strike+(o.kind.swims?Qp.past:0)&&(i.struck=!0,EP(o,t,Fu.weight),es(t.state,n,o,-Fu.grudge)),!0)}function AP(n,t){if(!n.carrying)return!1;let{intent:e}=n;return n.activity="feed-anemone",e.feeding=!0,e.aim.copy(ve),e.aim.y+=Rv.height,e.pace=1,Ce(n,Rv.reach)&&(n.carrying.eaten=!0,Ky(t.state)),!0}function RP(n,t){let e=null,i=1/0;for(let s of t.food.pieces){if(s.delay>0||s.eaten||s.carrier||s.shunnedBy.includes(n)||!n.habits.wantsFlake(n,s,t))continue;let r=s.spot.distanceTo(n.position);r<i&&(e=s,i=r)}return e}function CP(n,t){let{position:e,length:i}=n;return n.kind.swims?t.spot.distanceTo(e)<Ev.fixed+i*Ev.lengths:Math.hypot(t.spot.x-e.x,t.spot.z-e.z)<wv.across&&t.spot.y-e.y<wv.up}function IP(n,t,e){return n.kind.swims?(n.quarryFor=n.quarry===t?n.quarryFor+e:0,n.quarry=t,n.blocked||n.quarryFor>Tv.swimmer):n.motion.stuckFor>Tv.walker}function PP(n,t){if(!n.kind.hosted||n.mind.needs.fullness<=bP||!jy(t.state))return!1;for(let e of t.animals)if(e.carrying)return!1;return!0}function LP(n,t){let{memory:e}=n.mind;e.trust=Rt(e.trust+Av.trust,0,1),Ni(n,"bold",Av.bold);let i=Math.round(t.state.hour*2)/2,s=e.keeperHours.includes(i),r=kn.mealTimes.some(o=>Math.abs(o-i)<MP);s||r||(e.keeperHours.unshift(i),e.keeperHours.length=Math.min(e.keeperHours.length,$p))}function NP(n,t,e){let{memory:i}=n.mind,s=t.source==="keeper",r={x:t.origin.x,z:t.origin.z};s?i.keeperSpot=r:i.feederSpot=r,e.time-n.lastMealAt>SP&&(i.meals+=1,s&&LP(n,e)),n.lastMealAt=e.time}function DP(n,t,e){if(n.intent.outing&&(n.bitesThisOuting+=1),PP(n,e)){n.carrying=t,t.carrier=n;return}t.eaten=!0,n.chewing=t0.chewTime,$o(n,t0.fullness),Cc(n,t0.calm),NP(n,t,e)}function OP(n,t,e){if(!e0(n))return!1;let i=RP(n,t);if(!i)return!1;let{intent:s,kind:r}=n;return n.activity="food",s.feeding=!0,s.aim.copy(i.spot),s.pace=r.swims?bv.swimmer:bv.walker,s.picking=!r.swims,s.outing=r.hosted&&!bc(i.spot),CP(n,i)?DP(n,i,t):IP(n,i,e)&&i.shunnedBy.push(n),!0}function Iv(n,t,e){return wP(n,t,e)||TP(n,t,e)||AP(n,t)||OP(n,t,e)}var UP=30,FP=2,n0=Object.freeze({shortest:60,longest:150,travelTime:20}),Pv=Object.freeze({far:.8,pace:.9}),BP=2,Nc=Object.freeze({z:pt.halfDepth-.38,spread:1.2,low:1.9,high:3.2}),Bu=Object.freeze({height:3.9,sway:.45,bob:.12,seconds:14}),zu=Object.freeze({maxX:1.6,minZ:-1,maxZ:1.2}),zP=2,kP=35,Jo=Object.freeze({patience:26,reach:.75,enough:8,worthIt:4,bond:.02,calm:10}),HP=.5,Lv=Ss+.4,i0=Object.freeze({bond:.012,closeEnough:1.2,rockClearance:.15}),s0=new v;function Qo(n){return n.goal!==null&&n.goal.kind==="nap"}function is(n,t){if(n.mind.needs.rest>=UP)return!1;let e=0;for(let i of t.animals)Qo(i)&&e++;return e<FP}function ss(n,t,e,i){let{needs:s}=n.mind,r=t.random.range(n0.shortest,n0.longest),o=(ts-s.rest)/r,a=n.kind.swims?Ce:Di,c=!1,l=0;return Me("nap",r+n0.travelTime,h=>{let{intent:u}=n;return e(u),c=a(n,c?i*BP:i),c?(u.resting=!0,s.rest=Math.min(ts,s.rest+o*h),l+=h,l>=r):(u.pace>0&&!a(n,Pv.far)&&(u.pace=Pv.pace),!1)})}function ta(n,t){let{random:e}=t,i=e.range(-Nc.spread,Nc.spread),s=e.range(Nc.low,Nc.high);return Me("keeper",e.range(7,12),()=>{let{intent:r,position:o}=n;r.aim.set(i+Math.sin(t.time*.7)*.12,s+Math.sin(t.time*1.1)*.06,Nc.z),r.pace=Ce(n,.5)?.3:.9,Ce(n,.4)&&Es(n,o.x*.4,0,1)})}function Fr(n,t){let{memory:e}=n.mind,{hour:i}=t.state;return e.meals<=zP?null:e.feederSpot&&jp(kn.mealTimes,i)?e.feederSpot:e.keeperSpot&&jp(e.keeperHours,i)?e.keeperSpot:null}function ea(n,t,e=Bu.height,i=null){let s=Fr(n,t)??n.position,r=Rt(s.x,-zu.maxX,zu.maxX),o=Rt(s.z,zu.minZ,zu.maxZ),a=n.index*2.4;return Me("wait",Bu.seconds,()=>{let{intent:c}=n;c.aim.set(r+Math.sin(t.time*.5+a)*Bu.sway,e+Math.sin(t.time*.8+a)*Bu.bob,o),i&&c.aim.sub(i.center).clampLength(0,i.radius).add(i.center),c.pace=Ce(n,.4)?.4:.9})}function ku(n){for(let t of n.animals)if(t.goal!==null&&t.goal.kind==="cleaning")return t;return null}function na(n){let{shrimp:t}=n.cast,e=t.goal!==null&&t.goal.kind==="work"&&t.intent.display,i=n.time-n.station.lastVisit>kP;return e&&i&&ku(n)===null}function ia(n,t){let{shrimp:e}=t.cast,i=Fy(n.length,new v),s=0;return t.station.lastVisit=t.time,Me("cleaning",Jo.patience,r=>{let{intent:o,position:a}=n;return o.aim.copy(i),o.pace=Ce(n,.4)?.35:.85,Ce(n,.3)?(o.posing=!0,e.goal!==null&&e.goal.client===n&&e.position.distanceTo(a)<Jo.reach&&(s+=r),s>Jo.enough):!1},()=>{s<=Jo.worthIt||(es(t.state,n,e,Jo.bond),Cc(n,Jo.calm),Ni(e,"social",.001))})}function Hu(n,t,e){let{position:i}=n;return ii(t.spot.x,t.spot.z)||Math.abs(t.spot.y-i.y)>HP?!1:t.spot.distanceTo(i)<e}function VP(n){s0.copy(n).sub(ve),!(s0.length()>=Lv)&&n.copy(ve).add(s0.setLength(Lv))}function Vu(n,t,e){let{random:i}=t,s=new v(i.range(-.5,.5),i.range(.05,.35),i.range(.2,.6));return Me("social",i.range(6,11),()=>{let{intent:r}=n;r.aim.copy(e.position).add(s),ee(r.aim.x,r.aim.y,r.aim.z)<i0.rockClearance&&r.aim.copy(e.position),n.kind.hosted||VP(r.aim),r.pace=Ce(n,.4)?.35:.75,Ce(n,.6)&&Js(n,e.position)},()=>{n.position.distanceTo(e.position)<i0.closeEnough&&es(t.state,n,e,i0.bond)})}var Nv=Object.freeze({female:Object.freeze(new v(.08,.06,-.04)),male:Object.freeze(new v(-.14,.1,.1))}),sa=Object.freeze({halfX:.3,minY:.05,maxY:.3,minZ:-.22,maxZ:.34}),Dc=Object.freeze({radius:.68,height:.42,swell:.16,turnRate:.6}),GP=.8,Oc=Object.freeze({aside:.3,behind:.12,above:.08}),WP=.7,zv=Object.freeze(new v(0,.35,0).add(ve)),kv=3,Dv=Object.freeze({swimmer:1,walker:.85}),Ov=Object.freeze({swimmer:.4,walker:.05}),Uv=Object.freeze({female:1.2,male:.7}),XP=1.8,ra=(n,t)=>n===t.cast.clownFemale,Uc=(n,t)=>ra(n,t)?t.cast.clownMale:t.cast.clownFemale,Hv=(n,t)=>ra(n,t)?Nv.female:Nv.male,Fc=n=>bc(n.position),Gu=n=>n.intent.outing||!Fc(n);function YP(n,t){let e=Uc(n,t);return Fc(n)&&!Gu(e)&&!Qo(e)}function qP(n,t){let e=Uc(n,t);return Gu(e)?!1:e0(e)&&e.startled<=0?n.wasOut?n.bitesThisOuting<kv:t.state.turn===n.id:!0}function Wu(n,t){let{run:e}=t;return t.run=i=>(n.intent.outing=!0,n.bitesThisOuting>=kv?Xp:e(i)),t}function Vv(n){n.sub(ve).clampLength(0,GP).add(ve)}function ZP(n,t){let{random:e}=t,i=ra(n,t)?0:.06,s=new v,r=0;return Me("home",e.range(8,15),o=>{let{intent:a}=n;a.aim.copy(ve).add(s),a.pace=.55,a.hovering=!0,r-=o,!(r>0&&!Ce(n,.1))&&(r=e.range(1.2,3),s.set(e.range(-sa.halfX,sa.halfX),e.range(sa.minY,sa.maxY)+i,e.range(sa.minZ,sa.maxZ)))})}function jP(n,t){let{random:e}=t,i=e.chance(.5)?1:-1,s=e.range(0,6);return Me("guard",e.range(9,14),r=>{let{intent:o}=n;s+=r*Dc.turnRate*i,o.aim.set(ve.x+Math.cos(s)*Dc.radius,ve.y+Dc.height+Math.sin(s*2)*Dc.swell,ve.z+Math.sin(s)*Dc.radius),o.pace=.8})}function KP(n,t){let e=Uc(n,t),i=t.random.chance(.5)?Oc.aside:-Oc.aside;return Me("social",t.random.range(8,13),()=>{let{intent:s}=n,{forward:r}=e;s.aim.copy(e.position),s.aim.x+=r.z*i-r.x*Oc.behind,s.aim.y+=Oc.above,s.aim.z+=-r.x*i-r.z*Oc.behind,Vv(s.aim),s.pace=.9},()=>es(t.state,n,e,.004))}function $P(n,t){let e=Uc(n,t);return Me("social",t.random.range(4,6),()=>{let{intent:i}=n;i.aim.copy(e.position),i.aim.x+=.38,i.aim.y+=.02,i.aim.z+=.18,Vv(i.aim),i.pace=.7,Ce(n,.35)&&(i.display=!0,Js(n,e.position))},()=>es(t.state,n,e,.005))}function JP(n,t){let e=[Qs(n,t,Ic(.3,.5,1.5,2.2,4.1),new v),Qs(n,t,Ic(-.2,.6,1.3,1.7,3.9),new v),zv],i=0,s=Me("explore",24,()=>{let{intent:r}=n;return r.aim.copy(e[i]),r.pace=.85,Ce(n,.22)&&i++,i===e.length},()=>Ni(n,"curious",.001));return Wu(n,s)}function QP(n){return Me("return",12,()=>{let{intent:t}=n;return t.aim.copy(zv),t.pace=1.2,Ce(n,WP)})}function tL(n,t){let e=Hv(n,t);return ss(n,t,s=>{s.aim.copy(ve).add(e),s.pace=.3,s.hovering=!0},.25)}var eL=(n,t)=>Wu(n,ia(n,t)),nL=(n,t)=>Wu(n,ta(n,t)),iL=(n,t)=>Wu(n,ea(n,t));function sL(n,t){let{traits:e,needs:i,memory:s}=n.mind,r=Uc(n,t);if(!Fc(n))return QP(n);if(is(n,t)&&!Qo(r)&&!Gu(r))return tL(n,t);let o=[[ZP,3],[jP,ra(n,t)?3.4:1.3],[KP,1.2+e.social]];if(ra(n,t)||o.push([$P,.8]),YP(n,t)){let a=lt(50,85,i.calm);t.state.turn===n.id&&o.push([JP,(1.6+e.curious*2.4)*a]),na(t)&&o.push([eL,.35]),s.trust>.4&&o.push([nL,s.trust*.9*a]),Fr(n,t)&&o.push([iL,9])}return ns(n,t,o)}function rL(n,t,e){return e.copy(ve).add(Hv(n,t))}function oL(n,t,e){return bc(t.spot)||qP(n,e)}var Gv=Object.freeze({plan:sL,refuge:rL,wantsFlake:oL});function Fv(n,t,e){let i=Gu(n);n.wasOut&&!i&&(e.turn=t.id,n.bitesThisOuting=0),n.wasOut=i;let s=n.intent.outing||n.startled>0||n.chase.target!==null,r=!Fc(n)&&!s,o=n.goal!==null&&(n.goal.kind==="return"||Qo(n));r&&n.goal!==null&&!o&&Ou(n)}function Wv(n){let{clownFemale:t,clownMale:e}=n.cast;Fv(t,e,n.state),Fv(e,t,n.state)}function aL(n){let t=n.kind.swims?Dv.swimmer:Dv.walker;return n.startled<=0&&n.position.distanceTo(ve)<t}function Bv(n,t){if(!(Fc(n)&&!n.intent.outing&&!n.intent.feeding&&!Qo(n)&&n.startled<=0&&n.chase.target===null))return;let i=ra(n,t)?Uv.female:Uv.male;for(let s of t.animals){if(s.kind.hosted||!aL(s))continue;let r=s.kind.swims?Ov.swimmer:Ov.walker,o=1.3-Ko(t.state,n,s);if(t.random.chance(r*o*i)){n.chase.target=s,n.chase.timeLeft=XP,n.chase.struck=!1;return}}}function Xv(n){Bv(n.cast.clownFemale,n),Bv(n.cast.clownMale,n)}var oa=Object.freeze({max:.95,perQuietDay:.006,perTrip:.003,perHourAway:.001}),Xu=Object.freeze({height:.42,withConfidence:.75,sway:.16,bob:.06}),r0=Object.freeze({x:-.75,y:.12,z:.55}),Bc=Object.freeze({range:.6,rangeWithConfidence:1.5,low:1.1,high:1.5,highWithConfidence:2.2}),Yv=Object.freeze(new v(0,.08,0).add(Xn)),o0=Object.freeze(new v(-.15,0,1)),a0=Object.freeze({fixed:1,withConfidence:2.2,whenHungry:.9}),c0=Object.freeze({below:70,starved:40}),cL=2.1,qv=n=>Xu.height+n.mind.confidence*Xu.withConfidence,Zv=n=>Bc.range+n.mind.confidence*Bc.rangeWithConfidence;function lL(n,t){let e=qv(n),i=t.random.range(0,6);return Me("home",t.random.range(11,18),()=>{let{intent:s}=n;s.aim.set(Xn.x+Math.sin(t.time*.35+i)*Xu.sway,Xn.y+e+Math.sin(t.time*.9)*Xu.bob,Xn.z+.05),s.pace=.5,s.hovering=!0,s.display=!0,Ce(n,.3)&&Es(n,r0.x,r0.y,r0.z)})}function hL(n,t){let{confidence:e}=n.mind,i=Bc.high+e*Bc.highWithConfidence,s=Qs(n,t,Ic(Xn.x,Xn.z,Zv(n),Bc.low,i),new v),r=new v(Xn.x,Xn.y+qv(n),Xn.z),o=!1;return Me("explore",18,()=>{let{intent:a}=n;return a.aim.copy(o?r:s),a.pace=o?1:.6,a.display=!0,Ce(n,.2)?o?!0:(o=!0,!1):!1},()=>{Ks(n,oa.perTrip,0,oa.max),Ni(n,"bold",.002)})}function uL(n,t){return ss(n,t,i=>{i.aim.copy(Yv),i.pace=.5,i.hovering=!0,Ce(n,.3)&&Es(n,o0.x,o0.y,o0.z)},.2)}var fL=(n,t)=>Vu(n,t,t.cast.gramma);function dL(n,t){let e={center:Xn,radius:Zv(n)};return ea(n,t,cL,e)}function pL(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(is(n,t))return uL(n,t);let o=lt(50,85,i.calm),a=Ko(t.state,n,t.cast.gramma),c=[[lL,3.6-r],[hL,(.7+r*2+e.curious*.6)*o],[fL,a*r*1.6*o]];return r>.4&&na(t)&&c.push([ia,.5]),s.trust>.6&&r>.5&&c.push([ta,.5*o]),Fr(n,t)&&c.push([dL,5]),ns(n,t,c)}function mL(n,t,e){return e.copy(Yv)}function gL(n,t){let{confidence:e,needs:i}=n.mind,s=Rt((c0.below-i.fullness)/(c0.below-c0.starved),0,1),r=a0.fixed+e*a0.withConfidence+s*a0.whenHungry;return t.spot.distanceTo(Xn)<r}function _L(n){Ks(n,oa.perQuietDay,0,oa.max)}function xL(n,t){Ks(n,oa.perHourAway*t,0,oa.max)}var jv=Object.freeze({plan:pL,refuge:mL,wantsFlake:gL,newDay:_L,whileAway:xL});var l0=Object.freeze({reach:.18,withConfidence:.4,rate:.9}),Kv=3,yL=.02,$v=Object.freeze({fixed:2.6,withConfidence:1.5});function vL(n,t){let e=Or(n,t,si),{position:i,outward:s}=si[e],r=l0.reach+n.mind.confidence*l0.withConfidence,o=0;return Me("home",t.random.range(12,20),a=>{let{intent:c}=n;o+=a;let l=Math.max(0,Math.sin(o*l0.rate-1))*r;c.aim.copy(i).addScaledVector(s,l),c.pace=Ce(n,.6)?.5:.85,c.hovering=!0,n.position.distanceTo(i)<.7&&Es(n,s.x,s.y,s.z)},()=>Dr(n,e,1))}function SL(n,t){let e=[];for(let s=0;s<Kv;s++)e.push(Or(n,t,si));let i=0;return Me("explore",28,()=>{let{intent:s}=n;return s.aim.copy(si[e[i]].position),s.pace=.8,s.hovering=Ce(n,.6),Ce(n,.22)?(Dr(n,e[i],.4),i++,i===Kv):!1},()=>Ni(n,"curious",.001))}function ML(n,t){let e=[Qs(n,t,Yp(2.7,4.2),new v),Qs(n,t,Yp(2.4,4.4),new v)],i=0;return Me("explore",18,()=>{let{intent:s}=n;return s.aim.copy(e[i]),s.pace=.75,Ce(n,.22)&&i++,i===e.length},()=>Ks(n,.003))}function bL(n){let t="arch",e=0;for(let i in si){let s=Rc(n,i);s>e&&(e=s,t=i)}return si[t]}function EL(n,t){let e=bL(n);return ss(n,t,s=>{s.aim.copy(e.position),s.pace=.3,s.hovering=!0},.25)}var wL=(n,t)=>Vu(n,t,t.cast.firefish);function TL(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(is(n,t))return EL(n,t);let o=lt(50,85,i.calm),a=[[vL,3.4-e.active],[SL,1+e.curious*1.8],[ML,(.5+r*1.8)*o],[wL,.3+Ko(t.state,n,t.cast.firefish)]];return na(t)&&a.push([ia,.9]),s.trust>.45&&a.push([ta,s.trust*.8*o]),Fr(n,t)&&a.push([ea,8]),ns(n,t,a)}function AL(n,t,e){let i=si.arch,s=1/0;for(let r in si){let o=si[r],a=o.position.distanceTo(n.position)-Rc(n,r)*yL;a<s&&(s=a,i=o)}return e.copy(i.position)}function RL(n,t){let e=$v.fixed+n.mind.confidence*$v.withConfidence;return t.spot.distanceTo(n.position)<e}var Jv=Object.freeze({plan:TL,refuge:AL,wantsFlake:RL});var h0=Object.freeze({reached:.12,minLinger:1,maxLinger:4}),CL=.85,Qv=Object.freeze({spots:3,tries:12}),t1=2,IL=1.8,tr=Object.freeze({beside:Object.freeze({x:.17,z:.1}),arrived:.16,inspectTime:5,swapAfter:.6,outAfter:1.2}),PL=3;function Yu(n,t,e,i,s,r,o=null,a=null){let{random:c}=t,l=0,h=-1;return Me(e,i,u=>{let{intent:f}=n;return f.picking=r,l===s.length?(f.pace=0,h-=u,h<0):(f.aim.copy(s[l]),f.pace=CL,Di(n,h0.reached)&&(o&&o(l),l++,l===s.length&&(h=c.range(h0.minLinger,h0.maxLinger))),!1)},a)}function e1(n,t){let e=t[0],i=t[t.length-1],{position:s}=n;return s.distanceTo(e)<=s.distanceTo(i)?t:[...t].reverse()}function LL(n){for(let t=0;t<Qv.tries;t++){let e=n.range(wc.minX,wc.maxX),i=n.range(wc.minZ,wc.maxZ);if(!ii(e,i))return new v(e,Ec.y,i)}return Ec}function NL(n,t){let e=[];for(let i=0;i<Qv.spots;i++)e.push(LL(t.random));return Yu(n,t,"food",40,e,!0,null,()=>$o(n,5))}function DL(n,t){let e=[];for(let r=0;r<t1;r++)e.push(Or(n,t,Tc));let i=e.map(r=>Tc[r].position);return Yu(n,t,"explore",40,i,!1,r=>Dr(n,e[r],.5))}function OL(n,t){let e=e1(n,zy);return Yu(n,t,"explore",60,e,!1)}function UL(n,t){let e=e1(n,ky);return Yu(n,t,"explore",70,e,!1)}function n1(){let n=[];for(let t=0;t<Zo.length;t++){let e=Zo[t];ii(e.x+tr.beside.x,e.z+tr.beside.z)||n.push(t)}return n}function FL(n){return Pc(n)-n.shells.wornSince>IL}function BL(n,t){let{shells:e}=t.state,i=t.random.pick(n1()),s=Zo[i],r=0,o=0,a=!1;return Me("home",70,c=>{let{intent:l}=n;if(l.aim.set(s.x+tr.beside.x,s.y,s.z+tr.beside.z),l.pace=.95,!Di(n,tr.arrived))return!1;if(l.pace=0,Js(n,s),r<tr.inspectTime)return r+=c,l.picking=!0,!1;if(l.withdrawn=!0,o+=c,!a&&o>tr.swapAfter){a=!0;let h=e.worn;e.worn=e.spare[i],e.spare[i]=h,e.wornSince=Pc(t.state)}return o>tr.outAfter})}function zL(n,t){return ss(n,t,i=>{i.pace=0,i.withdrawn=!0},.1)}function kL(n,t){let{traits:e,needs:i}=n.mind;if(is(n,t))return zL(n,t);let s=(70-i.fullness)*.03,r=[[NL,3+s],[OL,.9],[UL,.7]];return Object.keys(Tc).length>=t1&&r.push([DL,1+e.curious*1.4]),FL(t.state)&&n1().length>0&&r.push([BL,14]),ns(n,t,r)}function HL(n,t){return Hu(n,t,PL)}var i1=Object.freeze({plan:kL,wantsFlake:HL});var s1=Object.freeze({arrived:.05,inPlace:.12}),r1=Object.freeze({x:.25,z:1}),ws=Object.freeze({radius:.14,arrived:.05,minPick:1.5,maxPick:3.5}),u0=Object.freeze({seconds:11,near:.5,creep:.15}),VL=1.7,o1=.2;function a1(n,t){let{random:e,station:i}=t;i.perch=(i.perch+1+Math.floor(e.next()*(Iu.length-1)))%Iu.length;let s=Iu[i.perch];return Me("work",e.range(14,24),()=>{let{intent:r}=n;if(r.aim.copy(s),r.pace=Di(n,s1.arrived)?0:.9,!Di(n,s1.inPlace))return!1;r.display=!0,Es(n,r1.x,0,r1.z);let o=ku(t);return o!==null&&o.intent.posing})}function GL(n,t,e){let i=Me("work",u0.seconds,()=>{let{intent:s}=n;return s.aim.copy(e.position),s.pace=Di(n,u0.near)?u0.creep:1,s.display=!0,s.client=e,Js(n,e.position),e.goal===null||e.goal.kind!=="cleaning"});return i.client=e,i}function WL(n,t,e){e.set(n.x+t.range(-ws.radius,ws.radius),n.y,n.z+t.range(-ws.radius,ws.radius)),ii(e.x,e.z)&&e.copy(n)}function XL(n,t){let{random:e}=t,i=Or(n,t,Pu),s=Pu[i].position,r=s.clone(),o=e.range(ws.minPick,ws.maxPick),a=0;return Me("food",e.range(14,22),c=>{let{intent:l}=n;l.aim.copy(r),l.pace=.8,l.picking=!0,Di(n,ws.arrived)&&(a+=c,!(a<o)&&(a=0,o=e.range(ws.minPick,ws.maxPick),WL(s,e,r)))},()=>{$o(n,4),Dr(n,i,.5)})}function YL(n,t){return ss(n,t,i=>{i.aim.copy(By),i.pace=Di(n,o1)?0:.6},o1)}function qL(n,t){let{traits:e,needs:i}=n.mind,s=ku(t);if(s!==null)return s.intent.posing?GL(n,t,s):a1(n,t);if(is(n,t))return YL(n,t);let r=(70-i.fullness)*.03;return ns(n,t,[[a1,3+e.social],[XL,1.4+e.active+r]])}function ZL(n,t){return Hu(n,t,VL)}var c1=Object.freeze({plan:qL,wantsFlake:ZL});var jL=120,KL=Object.freeze({keeper:20,feeder:18}),$L=24,JL=.42,QL=.12,h1=.2,tN=.05,eN=.16,l1=.25,qu=Object.freeze({rate:2.3,slide:.06,brake:.3}),nN=.22,iN=1.3,sN=.02,rN=.6,oN=.55,Zu=pt.halfWidth-h1,ju=pt.halfDepth-h1,f0=new v;function aN(n,t,e,i,s){let r=n.range(0,ft),o=JL*Math.sqrt(n.next()),a=new v(Rt(t+Math.cos(r)*o,-Zu,Zu),pt.waterLevel-tN,Rt(e+Math.sin(r)*o,-ju,ju));return{position:a.clone(),age:0,delay:i,tumble:n.range(0,ft),lying:0,look:n.next(),spot:a,lastSpot:a.clone(),sinkRate:eN*n.range(1-l1,1+l1),phase:n.range(0,ft),source:s,origin:Object.freeze({x:t,z:e}),settled:!1,shunnedBy:[],carrier:null,eaten:!1}}function cN(n,t,e){let{spot:i,phase:s}=n,r=Math.sin(n.age*qu.rate+s),o=nN*Ys.flow;i.x+=(Math.sin(e*.5+s)*o+Math.cos(s*3)*r*qu.slide)*t,i.z+=(Math.cos(e*.6+s)*o+Math.sin(s*3)*r*qu.slide)*t,i.x=Rt(i.x,-Zu,Zu),i.z=Rt(i.z,-ju,ju),i.y-=n.sinkRate*(1-qu.brake*Math.abs(r))*t,n.tumble+=iN*t;let a=Ye(i.x,i.z,i.y+.1)+sN;i.y<=a&&(i.y=a,n.settled=!0),lN(n)}function lN(n){let{spot:t}=n;for(let e of Qi){f0.copy(t).sub(e.center);let i=f0.length();if(!(i>=e.radius)){t.copy(e.center).addScaledVector(f0,e.radius/Math.max(i,1e-6)),n.settled=!0;return}}}function hN(n){let{carrier:t}=n;n.spot.copy(t.position).addScaledVector(t.forward,t.length*oN)}function u1(n){let t=[];return{pieces:t,isPlentiful:()=>t.length>$L,drop(e,i,s,r){for(let o=0;o<KL[r];o++){let a=(o+n.next())*QL;t.push(aN(n,e,i,s+a,r))}},remember(){for(let e of t)e.lastSpot.copy(e.spot)},step(e,i){for(let s=t.length-1;s>=0;s--){let r=t[s];if(r.delay>0){r.delay=Math.max(0,r.delay-e);continue}r.age+=e,r.carrier?hN(r):r.settled?r.lying=Math.min(1,r.lying+e/rN):cN(r,e,i),(r.eaten||r.age>jL)&&(r.carrier&&(r.carrier.carrying=null),t.splice(s,1))}},refreshView(e){for(let i of t)i.position.lerpVectors(i.lastSpot,i.spot,e)}}}var uN=1,f1=6,fN=.006,d1=n=>n.startled<=0&&n.chase.target===null;function p1(n){let t=n.length,e=new Float32Array(t*t);return function(s,r){for(let o=0;o<t;o++)for(let a=o+1;a<t;a++){let c=n[o],l=n[a];if(!(d1(c)&&d1(l)&&c.position.distanceTo(l.position)<uN))continue;let u=o*t+a;e[u]+=r,!(e[u]<f1)&&(e[u]-=f1,es(s,c,l,fN))}}}var Ne=(n,t,e,i)=>Object.freeze({at:n,above:t,below:e,aside:i}),m1=Object.freeze({clown:Object.freeze([Ne(.4,.03,.03,.03),Ne(.35,.15,.14,.08),Ne(.2,.22,.2,.09),Ne(0,.23,.2,.09),Ne(-.2,.2,.19,.075),Ne(-.36,.15,.15,.06),Ne(-.47,.12,.12,.05),Ne(-.56,.11,.11,.04)]),gramma:Object.freeze([Ne(.4,.03,.03,.03),Ne(.35,.09,.09,.055),Ne(.2,.13,.14,.065),Ne(0,.145,.145,.065),Ne(-.2,.135,.135,.055),Ne(-.36,.11,.11,.045),Ne(-.47,.12,.12,.04),Ne(-.57,.15,.15,.03)]),firefish:Object.freeze([Ne(.4,.03,.03,.03),Ne(.35,.08,.08,.052),Ne(.2,.09,.1,.052),Ne(0,.11,.11,.05),Ne(-.2,.105,.105,.045),Ne(-.36,.09,.09,.045),Ne(-.47,.09,.09,.04),Ne(-.57,.09,.09,.03)])}),dN=.09,pN=Object.freeze([Object.freeze([0,1]),Object.freeze([0,-1]),Object.freeze([1,0]),Object.freeze([-1,0])]),g1=.02,mN=12,d0=Object.freeze({turning:5,sliding:3}),gN=.4,_N=.8,xN=2.2,Br=.04,Ju=new v,p0=new v,m0=new v,Ku=new v,Fn=new v,$u=new v;function er(n,t,e,i){let s=Math.min(ee(n,t,e),pt.halfWidth-Math.abs(n),pt.halfDepth-Math.abs(e),pt.waterLevel-t);t<_N&&(s=Math.min(s,t-bn(n,e)));for(let{center:r,radius:o}of Qi)s=Math.min(s,Math.hypot(n-r.x,t-r.y,e-r.z)-o);if(!i){let{x:r,y:o,z:a}=ve;s=Math.min(s,Math.hypot(n-r,t-o,e-a)-Ss)}return s}function yN({x:n,y:t,z:e},i,s){s.set(er(n+Br,t,e,i)-er(n-Br,t,e,i),er(n,t+Br,e,i)-er(n,t-Br,e,i),er(n,t,e+Br,i)-er(n,t,e-Br,i)).divideScalar(2*Br);let r=s.length();return s.normalize(),Math.max(r,1)}function _1(n,t){let e=Math.cos(t);Ju.set(Math.sin(n)*e,Math.sin(t),Math.cos(n)*e),p0.set(-Math.sin(n)*Math.sin(t),e,-Math.cos(n)*Math.sin(t)),m0.set(Math.cos(n),0,-Math.sin(n))}function vN(n,t,e){let{position:i,length:s,motion:r}=n,{hosted:o}=n.kind,a=g1-er(Fn.x,Fn.y,Fn.z,o);if(a<=0)return!1;let c=yN(Fn,o,$u),l=e?t.at*mN:0,h=a/c/(1+l*t.at);return i.addScaledVector($u,h),r.yaw+=$u.dot(m0)*l*h/s,r.pitch+=$u.dot(p0)*l*h/s,!0}function x1(n){let{position:t,length:e,motion:i}=n,{hosted:s}=n.kind,r=i.yaw;for(let o=0;o<d0.turning+d0.sliding;o++){let a=!1;_1(i.yaw,i.pitch);for(let c of m1[n.species]){Ku.copy(t).addScaledVector(Ju,c.at*e);let l=Math.max(c.above,c.below,c.aside)*e+g1;if(!(er(Ku.x,Ku.y,Ku.z,s)>l*xN))for(let[h,u]of pN)Fn.copy(t).addScaledVector(Ju,c.at*e).addScaledVector(m0,h*c.aside*e).addScaledVector(p0,u*(u>0?c.above:c.below)*e),vN(n,c,o<d0.turning)&&(a=!0)}if(!a)break}(i.yaw-r)*i.yawRate<0&&(i.yawRate*=gN)}function y1(n,t,e){let{position:i,length:s,motion:r}=n,o=1/0;_1(r.yaw,r.pitch);for(let c of m1[n.species]){Fn.copy(i).addScaledVector(Ju,c.at*s);let l=ee(Fn.x,Fn.y,Fn.z)-c.aside*s;l>=o||(o=l,e.copy(Fn))}Fn.copy(n.velocity).setLength(s*t),Fn.add(i);let a=ee(Fn.x,Fn.y,Fn.z)-dN*s;return Math.min(o,a)}var As=.25,g0=Object.freeze({rock:.1,coral:.08,sand:.06}),_0=Object.freeze({rock:.05,coral:0,spacing:.1}),v1=.18,SN=12,rs=Math.ceil(pt.halfWidth*2/As),Ts=Math.ceil(pt.waterLevel/As),tf=Math.ceil(pt.halfDepth*2/As),ef=rs*Ts*tf,xi=rs,Ui=rs*Ts,Qu=-1,A1=n=>-pt.halfWidth+(n+.5)*As,R1=n=>(n+.5)*As,C1=n=>-pt.halfDepth+(n+.5)*As,S1=n=>Math.min(Math.max(Math.floor((n+pt.halfWidth)/As),0),rs-1),M1=n=>Math.min(Math.max(Math.floor(n/As),0),Ts-1),b1=n=>Math.min(Math.max(Math.floor((n+pt.halfDepth)/As),0),tf-1);function I1(n,t,e,i){for(let s of Qi){let r=s.radius+i,o=n-s.center.x,a=t-s.center.y,c=e-s.center.z;if(o*o+a*a+c*c<r*r)return!0}return!1}function MN(n,t,e){return t>pt.waterLevel||t<bn(n,e)+g0.sand?!1:ee(n,t,e)>g0.rock&&!I1(n,t,e,g0.coral)}var bN=(()=>{let n=new Uint8Array(ef);for(let t=0;t<tf;t++)for(let e=0;e<Ts;e++)for(let i=0;i<rs;i++){let s=MN(A1(i),R1(e),C1(t));n[i+xi*e+Ui*t]=s?1:0}return n})(),ri=new Int16Array(ef),y0=new Int32Array(ef),x0=new Int32Array(ef),E1=new v,v0=0;function S0(n,t){let e=n.distanceTo(t),i=Math.ceil(e/_0.spacing);for(let s=1;s<i;s++){let r=s/i*e;if(r<v1||e-r<v1)continue;let o=s/i,a=n.x+(t.x-n.x)*o,c=n.y+(t.y-n.y)*o,l=n.z+(t.z-n.z)*o;if(ee(a,c,l)<_0.rock||I1(a,c,l,_0.coral))return!1}return!0}function aa(n,t,e){ri[n]!==Qu||bN[n]===0&&n!==e||(ri[n]=t,y0[v0++]=n)}function EN(n,t){ri.fill(Qu),ri[n]=0,y0[0]=n,v0=1;for(let e=0;e<v0&&ri[t]===Qu;e++){let i=y0[e],s=ri[i]+1,r=i%rs,o=Math.floor(i/xi)%Ts,a=Math.floor(i/Ui);r>0&&aa(i-1,s,t),r<rs-1&&aa(i+1,s,t),o>0&&aa(i-xi,s,t),o<Ts-1&&aa(i+xi,s,t),a>0&&aa(i-Ui,s,t),a<tf-1&&aa(i+Ui,s,t)}return ri[t]!==Qu}function w1(n){let t=ri[n]-1,e=n%rs,i=Math.floor(n/xi)%Ts,s=Math.floor(n/Ui);return e>0&&ri[n-1]===t?n-1:e<rs-1&&ri[n+1]===t?n+1:i>0&&ri[n-xi]===t?n-xi:i<Ts-1&&ri[n+xi]===t?n+xi:s>0&&ri[n-Ui]===t?n-Ui:n+Ui}function T1(n,t){return t.set(A1(n%rs),R1(Math.floor(n/xi)%Ts),C1(Math.floor(n/Ui)))}function P1(n,t,e){let i=S1(n.x)+xi*M1(n.y)+Ui*b1(n.z),s=S1(t.x)+xi*M1(t.y)+Ui*b1(t.z);if(i===s)return e.copy(t),!0;if(!EN(s,i))return!1;let r=0;for(let a=w1(i);a!==s;a=w1(a))x0[r++]=a;if(r===0)return e.copy(t),!0;let o=Math.max(1,Math.ceil(r/SN));for(let a=r-1;a>0;a-=o)if(S0(n,T1(x0[a],E1)))return e.copy(E1),!0;return T1(x0[0],e),!0}var wN=1.15,TN=.02,AN=1.6,RN=5,L1=Object.freeze({relaxed:2.4,hurried:6}),CN=1.2,N1=Object.freeze({below:.3,above:.8}),D1=Object.freeze({from:.6,fully:1.6}),M0=Object.freeze({checkEvery:.25,aimShift:.3,reached:.2}),IN=.35,PN=.85,LN=.25,O1=Object.freeze({min:.25,max:.4}),U1=Object.freeze({min:.5,max:1.5}),NN=.15,F1=Object.freeze({relaxed:Object.freeze({push:1.6,glide:.5}),hurried:Object.freeze({push:1.15,glide:.95})}),DN=Object.freeze({push:7,glide:1.6}),ON=Object.freeze({push:18,glide:2.5}),UN=.2,b0=Object.freeze({relaxed:4,hurried:7,startled:12}),FN=16,E0=Object.freeze({relaxed:2.8,hurried:5,startled:14}),nf=Object.freeze({below:.15,above:.6}),BN=.55,B1=.58,zN=.6,kN=3,z1=2,w0=Object.freeze({follow:.4,limit:.3}),HN=.3,k1=Object.freeze({reach:.12,rate:.45}),VN=.05,GN=.3,T0=Object.freeze({open:.2,snug:.05,extra:.03}),WN=.5,H1=Object.freeze({lengths:.25,extra:.05}),V1=Ss+.25,G1=Object.freeze({neighbours:.6,pair:.36}),W1=Object.freeze({fixed:.16,lengths:.35}),XN=.3,A0=Object.freeze({fixed:.1,lengths:.2,snug:.05}),sf=4,$e=new v,Rs=new v,rf=new v,of=new v,X1=n=>n-ft*Math.round(n/ft);function Y1(n,t){return{drive:new v,travelling:0,way:{direct:!0,point:new v,aim:new v,checkIn:0},yaw:n,pitch:0,yawRate:0,pushing:!1,strokeTime:0,surge:1,power:0,driftPhase:t*17.3}}function q1({motion:n,forward:t,velocity:e}){n.drive.copy(e),n.yaw=Math.atan2(t.x,t.z),n.pitch=0,n.yawRate=0}function Z1(n,t,e){let{motion:i,intent:s,position:r,velocity:o,length:a}=n,c=Rt((s.pace-1)/CN,0,1),l=s.hovering||n.startled>0;qN(n,t,l,e),i.drive.lerp($e,ne(ct(L1.relaxed,L1.hurried,c),e)),n.dash=Math.max(0,n.dash-e);let{drive:h}=i,u=Math.hypot(h.x,h.z),f=s.gazing&&h.length()<BN*a,d=lt(N1.below*a,N1.above*a,u),m=f?0:Math.max(d,i.travelling);tD(i,t.random,c,e),eD(n,f,c,e);let _=Math.sin(i.yaw),p=Math.cos(i.yaw),g=Math.max(h.x*_+h.z*p,u*LN),x=Math.min(1,IN*a/Math.max(u,1e-9)),T=m*PN,M=ct(1,i.surge,m);o.set(ct(h.x*x,_*g,T)*M,h.y,ct(h.z*x,p*g,T)*M),r.addScaledVector(o,e),x1(n);let E=Math.cos(i.pitch);n.forward.set(Math.sin(i.yaw)*E,Math.sin(i.pitch),Math.cos(i.yaw)*E),n.effort=i.power*ct(UN,1,Math.max(m,c))}function YN(n,t){let{intent:e,position:i}=n,{way:s}=n.motion;s.checkIn-=t;let r=s.aim.distanceTo(e.aim)>M0.aimShift,o=!s.direct&&i.distanceTo(s.point)<M0.reached;if(s.checkIn>0&&!r&&!o)return;if(s.checkIn=M0.checkEvery,s.aim.copy(e.aim),S0(i,e.aim)){s.direct=!0,n.blocked=!1;return}let a=P1(i,e.aim,s.point);s.direct=!a,n.blocked=!a}function qN(n,t,e,i){let{motion:s,intent:r,position:o,length:a}=n,c=n.kind.cruise*a,l=c*wN*r.pace+TN,h=Math.max(l,GN);YN(n,i),s.way.direct?($e.copy(r.aim),r.hovering&&ZN($e,n,t.time)):$e.copy(s.way.point),$e.sub(o);let u=s.way.direct?$e.length():o.distanceTo(r.aim);s.travelling=lt(D1.from*a,D1.fully*a,u),$e.setLength(Math.min(l,u*AN)),n.dash>0&&$e.setLength(c*RN),$e.x+=Math.sin(t.time*.37+o.z)*VN*Ys.flow,jN(n,t.animals,h),KN(n,h,e),$N(n,h),n.kind.hosted||JN(o),QN(n,e)}function ZN(n,t,e){let i=t.length*k1.reach,s=e*k1.rate,r=t.motion.driftPhase;n.x+=(we(s,r,.5)-.5)*2*i,n.y+=(we(s,r,7.5)-.5)*i,n.z+=(we(s,r,13.5)-.5)*2*i}function jN(n,t,e){let{position:i,length:s}=n;for(let r of t){if(r===n||!r.kind.swims)continue;let o=n.kind.hosted&&r.kind.hosted,a=(s+r.length)*(o?G1.pair:G1.neighbours);Rs.copy(i).sub(r.position);let c=Rs.length();c>=a||c<.001||$e.addScaledVector(Rs,(a-c)/a/c*e*1.2)}}function KN(n,t,e){let{intent:i,position:s,length:r}=n,o=r*(e?T0.snug:T0.open)+T0.extra,a=Math.max(0,y1(n,WN,rf));if(a>=o)return;gs(rf.x,rf.y,rf.z,of),$e.addScaledVector(of,(o-a)/o*t*2.2);let c=$e.dot(of);c<0&&$e.addScaledVector(of,-c*.8),$e.y+=.05*Math.sign(i.aim.y-s.y||1)}function $N(n,t){let{position:e,length:i}=n,s=i*H1.lengths+H1.extra;for(let r of Qi){Rs.copy(e).sub(r.center);let o=Rs.length(),a=r.radius+s;o>=a||o<.001||$e.addScaledVector(Rs,(a-o)/s/o*t*1.5)}}function JN(n){Rs.copy(n).sub(ve);let t=Rs.length();t>=V1||t<.001||$e.addScaledVector(Rs,(V1-t)/t*.9)}function QN(n,t){let{position:e,length:i}=n,s=W1.fixed+i*W1.lengths,r=pt.halfWidth-s,o=pt.halfDepth-s,a=pt.waterLevel-XN,c=t?A0.snug:A0.fixed+i*A0.lengths,l=bn(e.x,e.z)+c;Math.abs(e.x)>r&&($e.x-=Math.sign(e.x)*(Math.abs(e.x)-r)*sf),Math.abs(e.z)>o&&($e.z-=Math.sign(e.z)*(Math.abs(e.z)-o)*sf),e.y>a&&($e.y-=(e.y-a)*sf),e.y<l&&($e.y+=(l-e.y)*sf)}function tD(n,t,e,i){n.strokeTime-=i,n.strokeTime<=0&&(n.pushing=!n.pushing,n.strokeTime=n.pushing?t.range(O1.min,O1.max):ct(t.range(U1.min,U1.max),NN,e));let s=n.pushing?"push":"glide",r=ct(F1.relaxed[s],F1.hurried[s],e);n.surge=ct(n.surge,r,ne(DN[s],i)),n.power=ct(n.power,n.pushing?1:e,ne(ON[s],i))}function eD(n,t,e,i){let{motion:s,intent:r,length:o}=n,{drive:a}=s,c=Math.hypot(a.x,a.z),l=(r.resting?0:n.kind.tilt)+(r.posing?HN:0),h=s.yaw,u=0,f=1;if(t){let{gaze:x}=r,T=Math.atan2(x.y,Math.hypot(x.x,x.z))*w0.follow;h=Math.atan2(x.x,x.z),u=l+Rt(T,-w0.limit,w0.limit)}else{let x=lt(nf.below*o,nf.above*o,c);f=Math.max(x,s.travelling),c>1e-6&&(h=Math.atan2(a.x,a.z));let T=lt(nf.below*o,nf.above*o,a.length());u=ct(l,Math.atan2(a.y*zN,c),T)}let d=n.dash>0,m=d?b0.startled:ct(b0.relaxed,b0.hurried,e),_=d?E0.startled:ct(E0.relaxed,E0.hurried,e),p=Rt(X1(h-s.yaw)*m*f,-_,_);s.yawRate=d?p:ct(s.yawRate,p,ne(FN,i)),s.yaw=X1(s.yaw+s.yawRate*i);let g=Rt(u,-B1,B1)-s.pitch;s.pitch+=Rt(g*kN,-z1,z1)*i}var nD=.03,iD=Object.freeze([.06,.14,.24]),sD=.014,rD=3,j1=Object.freeze({reach:.38,room:.02}),K1=Object.freeze([0,.6,-.6,1.2,-1.2,1.9,-1.9]),oD=.5,R0=Object.freeze({slowest:.55,swing:.45,rate:1.3}),aD=.15,cD=.5,lD=4,$1=Object.freeze({distance:.15,pace:.2}),ca=Object.freeze({ringStep:.06,radius:.6,points:12,maxClimb:.4}),la=Object.freeze({probes:8,radius:.05,tolerance:.06,enough:6}),hD=.2,uD=.015,J1=Object.freeze({gain:3,ease:10}),C0=Object.freeze({rate:4,reach:.4,steepest:1.1}),zr=new v,af=new v,Q1=new v,tS=new v,eS=new v,nS=n=>n-ft*Math.round(n/ft);function iS(n){return{yaw:n,yawRate:0,detour:0,stuckFor:0,backingOut:!1,wayOut:new v}}function zc(n,t,e){for(let i of iD)if(ee(n,e+i,t)>sD)return Ye(n,t,e+i);return null}function sS(n,t,e){let{motion:i,intent:s,position:r,velocity:o}=n,a=n.withdrawn>aD;zr.set(s.aim.x-r.x,0,s.aim.z-r.z);let c=zr.length(),l=c>nD&&s.pace>0&&!a&&!i.backingOut,h=!1;if(l){zr.divideScalar(c);let f=n.kind.stride*s.pace*fD(n,t.time);h=dD(n,t.random,Math.min(c,f*e),e)}let u=c>$1.distance&&s.pace>$1.pace&&!a&&!i.backingOut;i.stuckFor=u&&!h?i.stuckFor+e:0,n.blocked=i.stuckFor>cD,i.stuckFor>lD&&(i.stuckFor=0,i.backingOut=pD(n,i.wayOut)),i.backingOut&&(h=gD(n,e)),h||o.multiplyScalar(.8),_D(n,e),xD(n,e),yD(n,h,e)}function fD(n,t){return n.kind.lurches?R0.slowest+R0.swing*Math.max(0,Math.sin(t*R0.rate)):1}function dD(n,t,e,i){let{motion:s,position:r,velocity:o}=n,a=n.kind.stepUp+e*rD,c=ii(r.x,r.z),l=I0(n,r.x,r.y,r.z);for(let h=-1;h<K1.length;h++){let u=h<0?s.detour:K1[h],f=Math.cos(u),d=Math.sin(u),m=Rt(r.x+(zr.x*f-zr.z*d)*e,-Ms.x,Ms.x),_=Rt(r.z+(zr.x*d+zr.z*f)*e,-Ms.z,Ms.z),p=zc(m,_,r.y);if(p===null||Math.abs(p-r.y)>a||ii(m,_)&&!c)continue;let g=I0(n,m,p,_);if(g<0&&g<=l)continue;let x=Math.hypot(m-r.x,_-r.z),T=x/Math.max(Math.hypot(x,p-r.y),1e-9);return o.set(m-r.x,p-r.y,_-r.z).multiplyScalar(T/i),r.addScaledVector(o,i),s.detour=t.chance(oD*i)?0:u,!0}return!1}function I0(n,t,e,i){let{kind:s,forward:r,length:o}=n,a=e+s.carriage,c=o*j1.reach,l=ee(t+r.x*c,a+r.y*c,i+r.z*c);return Math.min(ee(t,a,i)-s.girth,l-j1.room)}function pD(n,t){let{intent:e,position:i}=n;for(let s=ca.ringStep;s<ca.radius;s+=ca.ringStep){let r=1/0;for(let o=0;o<ca.points;o++){let a=o/ca.points*ft,c=Rt(i.x+Math.cos(a)*s,-Ms.x,Ms.x),l=Rt(i.z+Math.sin(a)*s,-Ms.z,Ms.z),h=zc(c,l,i.y+.1);if(h===null||Math.abs(h-i.y)>ca.maxClimb||ii(c,l)||!mD(c,h,l)||I0(n,c,h,l)<0)continue;let u=Math.hypot(c-e.aim.x,l-e.aim.z)+s;u<r&&(r=u,t.set(c,h,l))}if(r<1/0)return!0}return!1}function mD(n,t,e){let i=0;for(let s=0;s<la.probes;s++){let r=s/la.probes*ft,o=zc(n+Math.cos(r)*la.radius,e+Math.sin(r)*la.radius,t);o!==null&&Math.abs(o-t)<la.tolerance&&i++}return i>=la.enough}function gD(n,t){let{motion:e,position:i,velocity:s}=n;af.copy(e.wayOut).sub(i);let r=af.length();if(r<uD)return e.backingOut=!1,!1;let o=Math.min(r,hD*t);return s.copy(af).setLength(o/t),i.addScaledVector(af,o/r),!0}function _D(n,t){let{position:e}=n;if(n.motion.backingOut)return;let i=zc(e.x,e.z,e.y);i!==null&&(e.y+=Rt(i-e.y,-t,t))}function cf(n,t,e,i){let s=zc(n.x+t*i,n.z+e*i,n.y),r=C0.steepest*i;return s===null?0:Rt(s-n.y,-r,r)}function xD(n,t){let{motion:e,position:i,up:s,length:r}=n,o=r*C0.reach,a=Math.sin(e.yaw),c=Math.cos(e.yaw),l=cf(i,a,c,o)-cf(i,-a,-c,o),h=cf(i,c,-a,o)-cf(i,-c,a,o);Q1.set(a,l/(2*o),c),tS.set(c,h/(2*o),-a),eS.crossVectors(Q1,tS).normalize(),s.lerp(eS,ne(C0.rate,t)).normalize()}function yD(n,t,e){let{motion:i,intent:s,velocity:r,forward:o,up:a}=n,c=i.yaw;t&&Math.hypot(r.x,r.z)>1e-6?c=Math.atan2(r.x,r.z):s.gazing&&(c=Math.atan2(s.gaze.x,s.gaze.z));let l=n.kind.turnRate,h=Rt(nS(c-i.yaw)*J1.gain,-l,l);i.yawRate=ct(i.yawRate,h,ne(J1.ease,e)),i.yaw=nS(i.yaw+i.yawRate*e),o.set(Math.sin(i.yaw),0,Math.cos(i.yaw)),o.addScaledVector(a,-o.dot(a)).normalize()}var vD=Object.freeze({clown:Gv,gramma:Jv,firefish:jv,shrimp:c1,hermit:i1}),SD=.5,P0=.5,MD=.5,rS=.3,bD=10,oS=Object.freeze({shortest:.5,longest:72}),lf=Object.freeze({fed:80,hungerPerHour:2,hungriest:45,calm:95}),L0=(n,t)=>Number.isFinite(n)?n:t;function aS(n){let t=vv(n)??xv(),e=Fd(t),i=u1(e),s=$y(t),r=[],o=bs.map((R,y)=>{let A=Xy(R,y,t.animals[y],vD[R.species]);return A.motion=A.kind.swims?Y1(R.heading,y):iS(R.heading),A}),[a,c,l,h,u,f]=o,d=Zo.map((R,y)=>({shell:t.shells.spare[y],position:R.clone()})),m={state:t,random:e,time:0,animals:o,cast:{clownFemale:a,clownMale:c,gramma:l,firefish:h,shrimp:u,hermit:f},food:i,station:{lastVisit:-1/0,perch:0}},_=p1(o),p=0,g=P0;function x(R){if(Zp(t,cv(R))>0)for(let C of o)C.habits.newDay?.(C);let A=Lc(t.day,t.hour);A<=t.mealsServed||(t.mealsServed=A,i.drop(fn.feeder.x,fn.feeder.z,MD,"feeder"),r.push({type:"meal"}))}function T(R,y){ov(R,y),Wy(R),Iv(R,m,y)||av(R,m,y),R.kind.swims?Z1(R,m,y):sS(R,m,y),Yy(R,y)}function M(){let R=kn.step;for(let y of o)Lu(y);i.remember(),m.time+=R,x(R),s.digest(R);for(let y of o)T(y,R);Wv(m),g-=R,g<=0&&(g+=P0,_(t,P0),Xv(m)),i.step(R,m.time)}function E(R){for(let y of o)Nu(y,R);i.refreshView(R),f.view.shell=t.shells.worn;for(let y=0;y<d.length;y++)d[y].shell=t.shells.spare[y]}function w(R,y,A){let{needs:C,memory:P}=R.mind,N=C.fullness-y*lf.hungerPerHour;C.fullness=A>0?lf.fed:Math.max(lf.hungriest,N),C.calm=lf.calm,P.meals+=A,Gp(R,qp(y)),R.habits.whileAway?.(R,y)}return E(1),{animals:o,foods:i.pieces,spareShells:d,anemone:s.view,get time(){return m.time+p},step(R){let y=Number.isFinite(R)&&R>0?R:0;for(p=Math.min(p+y,SD);p>=kn.step;)p-=kn.step,M();E(p/kn.step),s.follow(y,m.time+p)},place(R,{x:y,y:A,z:C,vx:P,vy:N,heading:F}){let L=o.find(z=>z.id===R);L.position.set(y,A,C),L.velocity.set(P,N,0),L.forward.set(F,0,0),q1(L),Lu(L),Nu(L,1)},feed(R){if(i.isPlentiful())return!1;let{x:y,z:A,delay:C}=R??{},P=pt.halfWidth-rS,N=pt.halfDepth-rS;return i.drop(Rt(L0(y,fn.bottle.x),-P,P),Rt(L0(A,fn.bottle.z),-N,N),Rt(L0(C,0),0,bD),"keeper"),!0},elapse(R){if(!Number.isFinite(R)||R<oS.shortest)return;let y=Math.min(R,oS.longest);Zp(t,y);let A=Lc(t.day,t.hour),C=A-t.mealsServed;t.mealsServed=A,s.digest(qp(y));for(let P of o)w(P,y,C)},drainEvents(){return r.splice(0)},save(){return Sv(t)}}}var hf=Object.freeze({start:.5,seconds:48}),ED=.6,wD=2.5,TD=["pointerup","touchend","click","keydown"];function cS(n){navigator.audioSession&&(navigator.audioSession.type="playback");let t=new AudioContext;function e(){t.state!=="running"&&t.resume().catch(()=>{})}async function i(){let s=await fetch(n);if(!s.ok)throw new Error(`${n.pathname}: ${s.status}`);let r=t.createBufferSource();r.buffer=await t.decodeAudioData(await s.arrayBuffer()),r.loop=!0,r.loopStart=hf.start,r.loopEnd=hf.start+hf.seconds;let o=t.createGain();o.gain.value=0,o.gain.setTargetAtTime(ED,t.currentTime,wD/3),r.connect(o).connect(t.destination),r.start(0,hf.start)}for(let s of TD)window.addEventListener(s,e);return document.addEventListener("visibilitychange",()=>{document.hidden||e()}),e(),i().catch(s=>console.warn("reef-tank: no sound",s)),t}var lS="reef-tank",AD="reef-tank";function hS(){let n=null,t=!1;function e(){try{return JSON.parse(localStorage.getItem(lS))}catch{return null}}function i(r){let o={at:Date.now(),data:r};try{localStorage.setItem(lS,JSON.stringify(o))}catch{}if(!n||t)return;t=!0;let a=setTimeout(()=>t=!1,15e3);n.set({at:o.at,json:JSON.stringify(r)}).catch(c=>console.warn("reef-tank: cloud save failed",c)).finally(()=>{clearTimeout(a),t=!1})}async function s(){if(!window.claude?.use)return null;try{let[r,o]=await Promise.all([window.claude.use("db"),window.claude.use("user")]),a=r&&o?await o.id():null;if(!a)return null;let c=r.doc(`data/users/${a}/${AD}`),l=await c.get();for(let f=0;f<3&&l.metadata?.fromCache;f++)await new Promise(d=>setTimeout(d,4e3)),l=await c.get();if(l.metadata?.fromCache||(n=c,!l.exists))return null;let{at:h,json:u}=l.data();return{at:h,data:JSON.parse(u)}}catch(r){return console.warn("reef-tank: cloud storage unavailable",r),null}}return{loadLocal:e,save:i,connectCloud:s}}var RD=15,CD=4.5,ID=6e4,PD=.6,LD=.05,ha=hS(),ND=n=>(Date.now()-n)/36e5,{opening:D0}=window;function uS(n){let t=aS(n?.data);return n?.at&&t.elapse(ND(n.at)),t}var fS=ha.loadLocal(),Fi=uS(fS),dS=!1;function pS(){let n=D0.time();for(let t of q0)Fi.place(t.id,Z0(t,n))}pS();function DD(){try{let n=new URL(import.meta.url);return cS(new URL(`../assets/water.mp3${n.search}`,n))}catch(n){return console.warn("reef-tank: no sound",n),null}}var OD=DD(),uf=document.getElementById("name"),nr=null;function mS(n){nr=n&&{...n,until:performance.now()+CD*1e3},nr&&(uf.textContent=nr.sciName)}function UD(n){nr&&n>nr.until&&(nr=null);let t=nr&&kc.toScreen(nr.anchor);if(uf.classList.toggle("on",!!t),!t)return;let e=uf.offsetWidth/2+12,i=Math.min(Math.max(t[0],e),window.innerWidth-e),s=Math.max(t[1],44);uf.style.transform=`translate(${i}px, ${s}px) translate(-50%, -100%)`}var kc=await Dy(document.getElementById("tank"),()=>Fi,{name:mS,feed(n){dS=!0;let t=Fi.feed(n);return t&&ha.save(Fi.save()),t}});ha.connectCloud().then(n=>{n&&n.at>(fS?.at??0)+ID&&!dS&&(Fi=uS(n),mS(null))});var O0=PD;function FD(n){kc.setTime(D0.time()),pS(),O0-=n,O0<=0&&D0.close()}var U0=performance.now(),N0=0;function gS(n){requestAnimationFrame(gS);let t=(n-U0)/1e3,e=Math.min(t,LD);if(U0=n,!document.hidden){O0>0?FD(e):Fi.step(e);for(let i of Fi.drainEvents())i.type==="meal"&&kc.feederTurns();kc.frame(e,t),UD(n),document.body.classList.add("live"),N0+=e,N0>RD&&(N0=0,ha.save(Fi.save()))}}document.addEventListener("visibilitychange",()=>{U0=performance.now(),document.hidden&&ha.save(Fi.save())});window.addEventListener("pagehide",()=>ha.save(Fi.save()));requestAnimationFrame(gS);window.ready=!0;new URLSearchParams(window.location.search).has("debug")&&(window.reef={scene:kc,sound:OD,get life(){return Fi}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
