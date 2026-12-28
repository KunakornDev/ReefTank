var Pm=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),el=Object.freeze({height:.03,rate:.9});function Lm({from:n,way:t,ease:e},i){let s=Math.exp(-i/e),r=el.rate*i+n[0]*4;return{x:n[0]+t*(1-s),y:n[1]+el.height*Math.sin(r),z:n[2],vx:t/e*s,vy:el.height*el.rate*Math.cos(r),heading:Math.sign(t)}}var Xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fg=0,Ad=1,dg=2;var mr=1,pg=2,To=3,Gi=0,Je=1,ke=2,Wi=0,Ao=1,$a=2,Rd=3,Cd=4,ih=5;var gr=100,mg=101,gg=102,xg=103,_g=104,yg=200,sh=201,vg=202,Sg=203,Id=204,Pd=205,Mg=206,bg=207,Eg=208,wg=209,Tg=210,Ag=211,Rg=212,Cg=213,Ig=214,Al=0,Rl=1,Cl=2,fo=3,Il=4,Pl=5,Ll=6,Nl=7,Ld=0,Pg=1,Lg=2,Ri=0,Nd=1,Dd=2,Od=3,Ud=4,Fd=5,Bd=6,Ja=7,xd="attached",Ng="detached",zd=300,qs=301,xr=302,rh=303,oh=304,Qa=306,bi=1e3,li=1001,Dl=1002,sn=1003,Dg=1004;var tc=1005;var Be=1006,ah=1007;var Xi=1008;var Mn=1009,kd=1010,Hd=1011,Ro=1012,ch=1013,Ci=1014,Qn=1015,ti=1016,lh=1017,hh=1018,Co=1020,Vd=35902,Gd=35899,Wd=1021,Xd=1022,ei=1023,Hi=1026,js=1027,Io=1028,uh=1029,Yi=1030,fh=1031;var dh=1033,ec=33776,nc=33777,ic=33778,sc=33779,ph=35840,mh=35841,gh=35842,xh=35843,_h=36196,yh=37492,vh=37496,Sh=37488,Mh=37489,rc=37490,bh=37491,Eh=37808,wh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ih=37814,Ph=37815,Lh=37816,Nh=37817,Dh=37818,Oh=37819,Uh=37820,Fh=37821,Bh=36492,zh=36494,kh=36495,Hh=36283,Vh=36284,oc=36285,Gh=36286;var Ia=2300,Ol=2301,wl=2302,_d=2303,yd=2400,vd=2401,Sd=2402;var Og=3200;var Wh=0,Ug=1,ni="",De="srgb",Pa="srgb-linear",La="linear",pe="srgb";var Tl=7680;var Fg=519,Bg=512,zg=513,kg=514,Xh=515,Hg=516,Vg=517,Yh=518,Gg=519,Wg=35044;var Yd="300 es",Mi=2e3,po=2001;function RM(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function CM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xg(){let n=Na("canvas");return n.style.display="block",n}var Nm={},mo=null;function qd(...n){let t="THREE."+n.shift();mo?mo("log",t,...n):console.log(t,...n)}function Yg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=Yg(n);let t="THREE."+n.shift();if(mo)mo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Yt(...n){n=Yg(n);let t="THREE."+n.shift();if(mo)mo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ur(...n){let t=n.join(" ");t in Nm||(Nm[t]=!0,Gt(...n))}function qg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jg={[Al]:Rl,[Cl]:Ll,[Il]:Nl,[fo]:Pl,[Rl]:Al,[Ll]:Cl,[Nl]:Il,[Pl]:fo},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dm=1234567,Ra=Math.PI/180,go=180/Math.PI;function _r(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function jd(n,t){return(n%t+t)%t}function IM(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function PM(n,t,e){return n!==t?(e-n)/(t-n):0}function Ca(n,t,e){return(1-e)*n+e*t}function LM(n,t,e,i){return Ca(n,t,1-Math.exp(-e*i))}function NM(n,t=1){return t-Math.abs(jd(n,t*2)-t)}function DM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function OM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function UM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function FM(n,t){return n+Math.random()*(t-n)}function BM(n){return n*(.5-Math.random())}function zM(n){n!==void 0&&(Dm=n);let t=Dm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kM(n){return n*Ra}function HM(n){return n*go}function VM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function GM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function WM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function XM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ho(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function In(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Zd={DEG2RAD:Ra,RAD2DEG:go,generateUUID:_r,clamp:$t,euclideanModulo:jd,mapLinear:IM,inverseLerp:PM,lerp:Ca,damp:LM,pingpong:NM,smoothstep:DM,smootherstep:OM,randInt:UM,randFloat:FM,randFloatSpread:BM,seededRandom:zM,degToRad:kM,radToDeg:HM,isPowerOfTwo:VM,ceilPowerOfTwo:GM,floorPowerOfTwo:WM,setQuaternionFromProperEuler:XM,normalize:In,denormalize:ho},gt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(f!==x||c!==u||l!==d||h!==g){let p=c*u+l*d+h*g+f*x;p<0&&(u=-u,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),T=Math.sin(_);m=Math.sin(m*_)/T,a=Math.sin(a*_)/T,c=c*m+u*a,l=l*m+d*a,h=h*m+g*a,f=f*m+x*a}else{c=c*m+u*a,l=l*m+d*a,h=h*m+g*a,f=f*m+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Om.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Om.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qf.copy(this).projectOnVector(t),this.sub(qf)}reflect(t){return this.sub(qf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qf=new v,Om=new kt,Zt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],_=s[1],T=s[4],M=s[7],E=s[2],b=s[5],R=s[8];return r[0]=o*x+a*_+c*E,r[3]=o*p+a*T+c*b,r[6]=o*m+a*M+c*R,r[1]=l*x+h*_+f*E,r[4]=l*p+h*T+f*b,r[7]=l*m+h*M+f*R,r[2]=u*x+d*_+g*E,r[5]=u*p+d*T+g*b,r[8]=u*m+d*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jf.makeScale(t,e)),this}rotate(t){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jf.makeRotation(-t)),this}translate(t,e){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jf=new Zt,Um=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fm=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function YM(){let n={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ur("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ur("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pa]:{primaries:t,whitePoint:i,transfer:La,toXYZ:Um,fromXYZ:Fm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Um,fromXYZ:Fm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),n}var re=YM();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kr,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kr===void 0&&(Kr=Na("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Kr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ps(e[i]/255)*255):e[i]=ps(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qM=0,xo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zf(s[o].image)):r.push(Zf(s[o]))}else r=Zf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var jM=0,Kf=new v,fn=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=li,s=li,r=Be,o=Xi,a=ei,c=Mn,l=n.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=_r(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Kf).x}get height(){return this.source.getSize(Kf).y}get depth(){return this.source.getSize(Kf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=zd;fn.DEFAULT_ANISOTROPY=1;var ce=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(d+1)/2,E=(m+1)/2,b=(h+u)/4,R=(f+x)/4,y=(g+p)/4;return T>M&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=R/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=y/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Ei{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new fn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Da=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,f,u,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,d,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,f,u,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ZM,t,KM)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Os.crossVectors(i,qn),Os.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Os.crossVectors(i,qn)),Os.normalize(),nl.crossVectors(qn,Os),s[0]=Os.x,s[4]=nl.x,s[8]=qn.x,s[1]=Os.y,s[5]=nl.y,s[9]=qn.y,s[2]=Os.z,s[6]=nl.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],T=i[7],M=i[11],E=i[15],b=s[0],R=s[4],y=s[8],A=s[12],C=s[1],P=s[5],N=s[9],O=s[13],L=s[2],B=s[6],Z=s[10],X=s[14],$=s[3],H=s[7],K=s[11],V=s[15];return r[0]=o*b+a*C+c*L+l*$,r[4]=o*R+a*P+c*B+l*H,r[8]=o*y+a*N+c*Z+l*K,r[12]=o*A+a*O+c*X+l*V,r[1]=h*b+f*C+u*L+d*$,r[5]=h*R+f*P+u*B+d*H,r[9]=h*y+f*N+u*Z+d*K,r[13]=h*A+f*O+u*X+d*V,r[2]=g*b+x*C+p*L+m*$,r[6]=g*R+x*P+p*B+m*H,r[10]=g*y+x*N+p*Z+m*K,r[14]=g*A+x*O+p*X+m*V,r[3]=_*b+T*C+M*L+E*$,r[7]=_*R+T*P+M*B+E*H,r[11]=_*y+T*N+M*Z+E*K,r[15]=_*A+T*O+M*X+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],_=c*d-l*u,T=a*d-l*f,M=a*u-c*f,E=o*d-l*h,b=o*u-c*h,R=o*f-a*h;return e*(x*_-p*T+m*M)-i*(g*_-p*E+m*b)+s*(g*T-x*E+m*R)-r*(g*M-x*b+p*R)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=e*a-i*o,T=e*c-s*o,M=e*l-r*o,E=i*c-s*a,b=i*l-r*a,R=s*l-r*c,y=h*x-f*g,A=h*p-u*g,C=h*m-d*g,P=f*p-u*x,N=f*m-d*x,O=u*m-d*p,L=_*O-T*N+M*P+E*C-b*A+R*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*O-c*N+l*P)*B,t[1]=(s*N-i*O-r*P)*B,t[2]=(x*R-p*b+m*E)*B,t[3]=(u*b-f*R-d*E)*B,t[4]=(c*C-o*O-l*A)*B,t[5]=(e*O-s*C+r*A)*B,t[6]=(p*M-g*R-m*T)*B,t[7]=(h*R-u*M+d*T)*B,t[8]=(o*N-a*C+l*y)*B,t[9]=(i*C-e*N-r*y)*B,t[10]=(g*b-x*M+m*_)*B,t[11]=(f*M-h*b-d*_)*B,t[12]=(a*A-o*P-c*y)*B,t[13]=(e*P-i*A+s*y)*B,t[14]=(x*T-g*E-p*_)*B,t[15]=(h*E-f*T+u*_)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,x=o*h,p=o*f,m=a*f,_=c*l,T=c*h,M=c*f,E=i.x,b=i.y,R=i.z;return s[0]=(1-(x+m))*E,s[1]=(d+M)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+m))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(g+T)*R,s[9]=(p-_)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),c=$r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let l=1/o,h=1/a,f=1/c;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,e.setFromRotationMatrix(yi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Mi,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Mi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===po)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Mi,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Mi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===po)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$r=new v,yi=new wt,ZM=new v(0,0,0),KM=new v(1,1,1),Os=new v,nl=new v,qn=new v,Bm=new wt,zm=new kt,$e=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zm.setFromEuler(this),this.setFromQuaternion(zm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$M=0,km=new v,Jr=new kt,cs=new wt,il=new v,Sa=new v,JM=new v,QM=new kt,Hm=new v(1,0,0),Vm=new v(0,1,0),Gm=new v(0,0,1),Wm={type:"added"},tb={type:"removed"},Qr={type:"childadded",child:null},$f={type:"childremoved",child:null},rn=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$M++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new v,e=new $e,i=new kt,s=new v(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Zt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Hm,t)}rotateY(t){return this.rotateOnAxis(Vm,t)}rotateZ(t){return this.rotateOnAxis(Gm,t)}translateOnAxis(t,e){return km.copy(t).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hm,t)}translateY(t){return this.translateOnAxis(Vm,t)}translateZ(t){return this.translateOnAxis(Gm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?il.copy(t):il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Sa,il,this.up):cs.lookAt(il,Sa,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(cs),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wm),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tb),$f.child=t,this.dispatchEvent($f),$f.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wm),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,JM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,QM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new v(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var le=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},eb={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Jf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=jd(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jf(o,r,t+1/3),this.g=Jf(o,r,t),this.b=Jf(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=Zg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return re.workingToColorSpace(yn.copy(this),t),Math.round($t(yn.r*255,0,255))*65536+Math.round($t(yn.g*255,0,255))*256+Math.round($t(yn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=De){re.workingToColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(sl);let i=Ca(Us.h,sl.h,e),s=Ca(Us.s,sl.s,e),r=Ca(Us.l,sl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new tt;tt.NAMES=Zg;var Oa=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new v,ls=new v,Qf=new v,hs=new v,to=new v,eo=new v,Xm=new v,td=new v,ed=new v,nd=new v,id=new ce,sd=new ce,rd=new ce,ks=class n{constructor(t=new v,e=new v,i=new v){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vi.subVectors(s,e),ls.subVectors(i,e),Qf.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(ls),c=vi.dot(Qf),l=ls.dot(ls),h=ls.dot(Qf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hs.x),c.addScaledVector(o,hs.y),c.addScaledVector(a,hs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return id.setScalar(0),sd.setScalar(0),rd.setScalar(0),id.fromBufferAttribute(t,e),sd.fromBufferAttribute(t,i),rd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(id,r.x),o.addScaledVector(sd,r.y),o.addScaledVector(rd,r.z),o}static isFrontFacing(t,e,i,s){return vi.subVectors(i,e),ls.subVectors(t,e),vi.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),vi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,i),eo.subVectors(r,i),td.subVectors(t,i);let c=to.dot(td),l=eo.dot(td);if(c<=0&&l<=0)return e.copy(i);ed.subVectors(t,s);let h=to.dot(ed),f=eo.dot(ed);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(to,o);nd.subVectors(t,r);let d=to.dot(nd),g=eo.dot(nd);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(eo,a);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Xm.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Xm,a);let m=1/(p+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(to,o).addScaledVector(eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new v(1/0,1/0,1/0),e=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),ol.subVectors(this.max,Ma),no.subVectors(t.a,Ma),io.subVectors(t.b,Ma),so.subVectors(t.c,Ma),Fs.subVectors(io,no),Bs.subVectors(so,io),ar.subVectors(no,so);let e=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-ar.z,ar.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,ar.z,0,-ar.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-ar.y,ar.x,0];return!od(e,no,io,so,ol)||(e=[1,0,0,0,1,0,0,0,1],!od(e,no,io,so,ol))?!1:(al.crossVectors(Fs,Bs),e=[al.x,al.y,al.z],od(e,no,io,so,ol))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new v,new v,new v,new v,new v,new v,new v,new v],Si=new v,rl=new wi,no=new v,io=new v,so=new v,Fs=new v,Bs=new v,ar=new v,Ma=new v,ol=new v,al=new v,cr=new v;function od(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cr.fromArray(n,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=t.dot(cr),l=e.dot(cr),h=i.dot(cr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ds=nb();function nb(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ib(n){Math.abs(n)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),n=$t(n,-65504,65504),ds.floatView[0]=n;let t=ds.uint32View[0],e=t>>23&511;return ds.baseTable[e]+((t&8388607)>>ds.shiftTable[e])}function sb(n){let t=n>>10;return ds.uint32View[0]=ds.mantissaTable[ds.offsetTable[t]+(n&1023)]+ds.exponentTable[t],ds.floatView[0]}var Ua=class{static toHalfFloat(t){return ib(t)}static fromHalfFloat(t){return sb(t)}},Xe=new v,cl=new gt,rb=0,xe=class extends Ei{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rb++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wg,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ho(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=In(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ho(e,this.array)),e}setX(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ho(e,this.array)),e}setY(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ho(e,this.array)),e}setZ(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ho(e,this.array)),e}setW(t,e){return this.normalized&&(e=In(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=In(e,this.array),i=In(i,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var fr=class extends xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends xe{constructor(t,e,i){super(new Float32Array(t),e,i)}},ob=new wi,ba=new v,ad=new v,Ti=class{constructor(t=new v,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ob.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ad.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(ad)),this.expandByPoint(ba.copy(t.center).sub(ad))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ab=0,ci=new wt,cd=new rn,ro=new v,jn=new wi,Ea=new wi,nn=new v,oe=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(RM(t)?Fa:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return cd.lookAt(t),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(t){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ea.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(jn.min,Ea.min),jn.expandByPoint(nn),nn.addVectors(jn.max,Ea.max),jn.expandByPoint(nn)):(jn.expandByPoint(Ea.min),jn.expandByPoint(Ea.max))}jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&(ro.fromBufferAttribute(t,l),nn.add(ro)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new v,c[y]=new v;let l=new v,h=new v,f=new v,u=new gt,d=new gt,g=new gt,x=new v,p=new v;function m(y,A,C){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,C),u.fromBufferAttribute(r,y),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(P),p.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[y].add(x),a[A].add(x),a[C].add(x),c[y].add(p),c[A].add(p),c[C].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let y=0,A=_.length;y<A;++y){let C=_[y],P=C.start,N=C.count;for(let O=P,L=P+N;O<L;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new v,M=new v,E=new v,b=new v;function R(y){E.fromBufferAttribute(s,y),b.copy(E);let A=a[y];T.copy(A),T.sub(E.multiplyScalar(E.dot(A))).normalize(),M.crossVectors(b,A);let P=M.dot(c[y])<0?-1:1;o.setXYZW(y,T.x,T.y,T.z,P)}for(let y=0,A=_.length;y<A;++y){let C=_[y],P=C.start,N=C.count;for(let O=P,L=P+N;O<L;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new v,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v,f=new v;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)u[g++]=l[d++]}return new xe(u,h,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ld=new v,cb=new v,lb=new Zt,Zn=class{constructor(t=new v(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ld.subVectors(i,e).cross(cb.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ld),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lb.getNormalMatrix(t),s=this.coplanarPoint(ld).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hb=0,ms=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Ao,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Pd,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fs=new v,hd=new v,ll=new v,hl=new v,gs=class{constructor(t=new v,e=new v(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fs.copy(this.origin).addScaledVector(this.direction,e),fs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hd.copy(t).add(e).multiplyScalar(.5),ll.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(hd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ll),a=hl.dot(this.direction),c=-hl.dot(ll),l=hl.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hd).addScaledVector(ll,u),d}intersectSphere(t,e){if(t.radius<0)return null;fs.subVectors(t.center,this.origin);let i=fs.dot(this.direction),s=fs.dot(fs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,fs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,m=i.x-o.x,_=i.y-o.y,T=i.z-o.z,M=Math.abs(c),E=Math.abs(l),b=Math.abs(h),R,y,A,C,P,N,O,L,B,Z,X,$;if(M>=E&&M>=b?(A=c,N=f,B=g,$=m,c>=0?(R=l,y=h,C=u,P=d,O=x,L=p,Z=_,X=T):(R=h,y=l,C=d,P=u,O=p,L=x,Z=T,X=_)):E>=b?(A=l,N=u,B=x,$=_,l>=0?(R=h,y=c,C=d,P=f,O=p,L=g,Z=T,X=m):(R=c,y=h,C=f,P=d,O=g,L=p,Z=m,X=T)):(A=h,N=d,B=p,$=T,h>=0?(R=c,y=l,C=f,P=u,O=g,L=x,Z=m,X=_):(R=l,y=c,C=u,P=f,O=x,L=g,Z=_,X=m)),A===0)return null;let H=R/A,K=y/A,V=1/A,st=C-H*N,at=P-K*N,Ot=O-H*B,it=L-K*B,rt=Z-H*$,z=X-K*$,q=rt*it-z*Ot,ht=st*z-at*rt,mt=Ot*at-it*st;if(s){if(q<0||ht<0||mt<0)return null}else if((q<0||ht<0||mt<0)&&(q>0||ht>0||mt>0))return null;let ut=q+ht+mt;if(ut===0)return null;let Lt=V*(q*N+ht*B+mt*$);return(ut>0?Lt<0:Lt>0)?null:this.at(Lt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ym=new wt,lr=new gs,ul=new Ti,qm=new v,fl=new v,dl=new v,pl=new v,ud=new v,ml=new v,jm=new v,gl=new v,Ht=class extends rn{constructor(t=new oe,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ml.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(ud.fromBufferAttribute(f,t),o?ml.addScaledVector(ud,h):ml.addScaledVector(ud.sub(e),h))}e.add(ml)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(ul.containsPoint(lr.origin)===!1&&(lr.intersectSphere(ul,qm)===null||lr.origin.distanceToSquared(qm)>(t.far-t.near)**2))&&(Ym.copy(r).invert(),lr.copy(t.ray).applyMatrix4(Ym),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),T=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,E=T;M<E;M+=3){let b=a.getX(M),R=a.getX(M+1),y=a.getX(M+2);s=xl(this,m,t,i,l,h,f,b,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);s=xl(this,o,t,i,l,h,f,_,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),T=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,E=T;M<E;M+=3){let b=M,R=M+1,y=M+2;s=xl(this,m,t,i,l,h,f,b,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,T=p+1,M=p+2;s=xl(this,o,t,i,l,h,f,_,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function ub(n,t,e,i,s,r,o,a){let c;if(t.side===Je?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Gi,a),c===null)return null;gl.copy(a),gl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gl);return l<e.near||l>e.far?null:{distance:l,point:gl.clone(),object:n}}function xl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,fl),n.getVertexPosition(c,dl),n.getVertexPosition(l,pl);let h=ub(n,t,e,i,fl,dl,pl,jm);if(h){let f=new v;ks.getBarycoord(jm,fl,dl,pl,f),s&&(h.uv=ks.getInterpolatedAttribute(s,a,c,l,f,new gt)),r&&(h.uv1=ks.getInterpolatedAttribute(r,a,c,l,f,new gt)),o&&(h.normal=ks.getInterpolatedAttribute(o,a,c,l,f,new v),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new v,materialIndex:0};ks.getNormal(fl,dl,pl,u.normal),h.face=u,h.barycoord=f}return h}var wa=new ce,Zm=new ce,Km=new ce,fb=new ce,$m=new wt,_l=new v,fd=new Ti,Jm=new wt,dd=new gs,Ba=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xd,this.bindMatrix=new wt,this.bindMatrixInverse=new wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,_l),this.boundingSphere.expandByPoint(_l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fd.copy(this.boundingSphere),fd.applyMatrix4(s),t.ray.intersectsSphere(fd)!==!1&&(Jm.copy(s).invert(),dd.copy(t.ray).applyMatrix4(Jm),!(this.boundingBox!==null&&dd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,dd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ce,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ng?this.bindMatrixInverse.copy(this.bindMatrix).invert():Gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Zm.fromBufferAttribute(s.attributes.skinIndex,t),Km.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(wa.copy(e),e.set(0,0,0,0)):(wa.set(...e,1),e.set(0,0,0)),wa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Km.getComponent(r);if(o!==0){let a=Zm.getComponent(r);$m.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(fb.copy(wa).applyMatrix4($m),o)}}return e.isVector4&&(e.w=wa.w),e.applyMatrix4(this.bindMatrixInverse)}},So=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends fn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=sn,h=sn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qm=new wt,db=new wt,za=class n{constructor(t=[],e=[]){this.uuid=_r(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:db;Qm.multiplyMatrices(a,e[r]),Qm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Vi(e,t,t,ei,Qn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Gt("Skeleton: No bone found with UUID:",r),o=new So),this.bones.push(o),this.boneInverses.push(new wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Ai=class extends xe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new wt,tg=new wt,yl=[],eg=new wi,pb=new wt,Ta=new Ht,Aa=new Ti,dn=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oo),eg.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(eg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oo),Aa.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),tg.multiplyMatrices(i,oo),Ta.matrixWorld=tg,Ta.raycast(t,yl);for(let o=0,a=yl.length;o<a;o++){let c=yl[o];c.instanceId=r,c.object=this,e.push(c)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,Io,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hr=new Ti,mb=new gt(.5,.5),vl=new v,Mo=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,m-g,E-_).normalize(),s[1].setComponents(l+o,d+h,m+g,E+_).normalize(),s[2].setComponents(l+a,d+f,m+x,E+T).normalize(),s[3].setComponents(l-a,d-f,m-x,E-T).normalize(),i)s[4].setComponents(c,u,p,M).normalize(),s[5].setComponents(l-c,d-u,m-p,E-M).normalize();else if(s[4].setComponents(l-c,d-u,m-p,E-M).normalize(),e===Mi)s[5].setComponents(l+c,d+u,m+p,E+M).normalize();else if(e===po)s[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=mb.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vl.x=s.normal.x>0?t.max.x:t.min.x,vl.y=s.normal.y>0?t.max.y:t.min.y,vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bl=class extends ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ng=new wt,Md=new gs,Sl=new Ti,Ml=new v,ka=class extends rn{constructor(t=new oe,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;ng.copy(s).invert(),Md.copy(t.ray).applyMatrix4(ng);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let p=l.getX(g);Ml.fromBufferAttribute(f,p),ig(Ml,p,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)Ml.fromBufferAttribute(f,g),ig(Ml,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ig(n,t,e,i,s,r,o){let a=Md.distanceSqToPoint(n);if(a<e){let c=new v;Md.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ha=class extends fn{constructor(t=[],e=qs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends fn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends fn{constructor(t,e,i=Ci,s,r,o,a=sn,c=sn,l,h=Hi,f=1){if(h!==Hi&&h!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zl=class extends Hs{constructor(t,e=Ci,i=qs,s,r,o=sn,a=sn,c,l=Hi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class n extends oe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function g(x,p,m,_,T,M,E,b,R,y,A){let C=M/R,P=E/y,N=M/2,O=E/2,L=b/2,B=R+1,Z=y+1,X=0,$=0,H=new v;for(let K=0;K<Z;K++){let V=K*P-O;for(let st=0;st<B;st++){let at=st*C-N;H[x]=at*_,H[p]=V*T,H[m]=L,l.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[m]=b>0?1:-1,h.push(H.x,H.y,H.z),f.push(st/R),f.push(1-K/y),X+=1}}for(let K=0;K<y;K++)for(let V=0;V<R;V++){let st=u+V+B*K,at=u+V+B*(K+1),Ot=u+(V+1)+B*(K+1),it=u+(V+1)+B*K;c.push(st,at,it),c.push(at,Ot,it),$+=6}a.addGroup(d,$,A),d+=$,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dr=class n extends oe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new v,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hi=class n extends oe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],p=i/2,m=0;_(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function _(){let M=new v,E=new v,b=0,R=(e-t)/i;for(let y=0;y<=r;y++){let A=[],C=y/r,P=C*(e-t)+t;for(let N=0;N<=s;N++){let O=N/s,L=O*c+a,B=Math.sin(L),Z=Math.cos(L);E.x=P*B,E.y=-C*i+p,E.z=P*Z,f.push(E.x,E.y,E.z),M.set(B,R,Z).normalize(),u.push(M.x,M.y,M.z),d.push(O,1-C),A.push(g++)}x.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let C=x[A][y],P=x[A+1][y],N=x[A+1][y+1],O=x[A][y+1];(t>0||A!==0)&&(h.push(C,P,O),b+=3),(e>0||A!==r-1)&&(h.push(P,N,O),b+=3)}l.addGroup(m,b,0),m+=b}function T(M){let E=g,b=new gt,R=new v,y=0,A=M===!0?t:e,C=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,p*C,0),u.push(0,C,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let L=N/s*c+a,B=Math.cos(L),Z=Math.sin(L);R.x=A*Z,R.y=p*C,R.z=A*B,f.push(R.x,R.y,R.z),u.push(0,C,0),b.x=B*.5+.5,b.y=Z*.5*C+.5,d.push(b.x,b.y),g++}for(let N=0;N<s;N++){let O=E+N,L=P+N;M===!0?h.push(L,L+1,O):h.push(L+1,L,O),y+=3}l.addGroup(m,y,M===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new v);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new v,s=[],r=[],o=[],a=new v,c=new wt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new v)}r[0]=new v,o[0]=new v;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function gb(n,t){let e=1-n;return e*e*t}function xb(n,t){return 2*(1-n)*n*t}function _b(n,t){return n*n*t}function pd(n,t,e,i){return gb(n,t)+xb(n,e)+_b(n,i)}var Ga=class extends kl{constructor(t=new v,e=new v,i=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new v){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(pd(t,s.x,r.x,o.x),pd(t,s.y,r.y,o.y),pd(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var pr=class n extends oe{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new v,u=new gt,d=new v,g=new v,x=new v,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let _=0;_<=e;_++){let T=i+_*h*s,M=Math.sin(T),E=Math.cos(T);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*E,o.push(f.x,f.y,f.z),u.x=_/e,u.y=b/(t.length-1),a.push(u.x,u.y);let R=c[3*b+0]*M,y=c[3*b+1],A=c[3*b+0]*E;l.push(R,y,A)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let M=T+_*t.length,E=M,b=M+t.length,R=M+t.length+1,y=M+1;r.push(E,b,y),r.push(R,y,b)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Pn=class n extends oe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*u-o;for(let T=0;T<l;T++){let M=T*f-r;g.push(M,-_,0),x.push(0,0,1),p.push(T/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let T=_+l*m,M=_+l*(m+1),E=_+1+l*(m+1),b=_+1+l*m;d.push(T,M,b),d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xs=class n extends oe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new v,u=new v,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],T=m/i,M=o+T*a,E=t*Math.cos(M),b=Math.sqrt(t*t-E*E),R=0;m===0&&o===0?R=.5/e:m===i&&c===Math.PI&&(R=-.5/e);for(let y=0;y<=e;y++){let A=y/e,C=s+A*r;f.x=-b*Math.cos(C),f.y=E,f.z=b*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(A+R,1-T),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let T=h[m][_+1],M=h[m][_],E=h[m+1][_],b=h[m+1][_+1];(m!==0||o>0)&&d.push(T,M,b),(m!==i-1||c<Math.PI)&&d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wa=class n extends oe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new v,d=new v,g=new v;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,M=(s+1)*x+p;c.push(m,_,M),c.push(_,T,M)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(sg(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(sg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=yr(n[e]);for(let s in i)t[s]=i[s]}return t}function sg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function yb(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Kd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Kg={clone:yr,merge:bn},vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vb,this.fragmentShader=Sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=yb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new v().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hl=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ui=class extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$n=class extends ui{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Vl=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function md(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yd,endingEnd:yd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vd:r=t,a=2*e-i;break;case Sd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vd:o=t,c=2*i-e;break;case Sd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[l+E]+T*o[c+E]+M*o[f+E];return r}},Xl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Yl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ql=class extends Vs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[l+g],p=o[c+g],m=d*u+g*2,_=f[m],T=f[m+1],M=t*u+g*2,E=h[M],b=h[M+1],R=bb(i,e,_,E,s);r[g]=$g(R,x,T,b,p)}return r}};function $g(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Mb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function bb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=$g(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Mb(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),md(t.settings)&&(i.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case _d:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return _d}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;md(this.settings)&&(rg(this.settings.inTangents,t),rg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Yt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Yt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&CM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Yt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,md(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ol;var Gs=class extends Jn{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ia;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="color";var Zl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Zl.prototype.ValueTypeName="number";var Kl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)kt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xa=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ia;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jg=new Jl,Ql=class{constructor(t){this.manager=t!==void 0?t:Jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends Ya{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gd=new wt,og=new v,ag=new v,th=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;og.setFromMatrixPosition(t.matrixWorld),e.position.copy(og),ag.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ag),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(gd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(gd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bl=new v,El=new kt,ki=new v,ja=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bl,El,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(bl,El,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new v,cg=new gt,lg=new gt,vn=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,cg,lg),e.subVectors(lg,cg)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bo=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bd=class extends th{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var co=-90,lo=1,eh=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(co,lo,t,e);s.layers=this.layers,this.add(s);let r=new vn(co,lo,t,e);r.layers=this.layers,this.add(r);let o=new vn(co,lo,t,e);o.layers=this.layers,this.add(o);let a=new vn(co,lo,t,e);a.layers=this.layers,this.add(a);let c=new vn(co,lo,t,e);c.layers=this.layers,this.add(c);let l=new vn(co,lo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},nh=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $d="\\[\\]\\.:\\/",Eb=new RegExp("["+$d+"]","g"),Jd="[^"+$d+"]",wb="[^"+$d.replace("\\.","")+"]",Tb=/((?:WC+[\/:])*)/.source.replace("WC",Jd),Ab=/(WCOD+)?/.source.replace("WCOD",wb),Rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jd),Cb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jd),Ib=new RegExp("^"+Tb+Ab+Rb+Cb+"$"),Pb=["material","materials","bones","map"],Ed=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Eb,"")}static parseTrackName(t){let e=Ib.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Ed;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M5=new Float32Array(1);var hg=new wt,Za=class{constructor(t,e,i=0,s=1/0){this.ray=new gs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hg),this}intersectObject(t,e=!0,i=[]){return wd(t,this,i,e),i.sort(ug),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wd(t[s],this,i,e);return i.sort(ug),i}};function ug(n,t){return n.distance-t.distance}function wd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)wd(r[o],t,e,!0)}}var wo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Td=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Ka=class extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Qd(n,t,e,i){let s=Lb(i);switch(e){case Wd:return n*t;case Io:return n*t/s.components*s.byteLength;case uh:return n*t/s.components*s.byteLength;case Yi:return n*t*2/s.components*s.byteLength;case fh:return n*t*2/s.components*s.byteLength;case Xd:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case dh:return n*t*4/s.components*s.byteLength;case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mh:case xh:return Math.max(n,16)*Math.max(t,8)/4;case ph:case gh:return Math.max(n,8)*Math.max(t,8)/2;case _h:case yh:case Sh:case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vh:case rc:case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bh:case zh:case kh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Hh:case Vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oc:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lb(n){switch(n){case Mn:case kd:return{byteLength:1,components:1};case Ro:case Hd:case ti:return{byteLength:2,components:1};case lh:case hh:return{byteLength:2,components:4};case Ci:case ch:case Qn:return{byteLength:4,components:1};case Vd:case Gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function vx(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function zb(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hb=`#ifdef USE_ALPHAHASH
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
#endif`,Vb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yb=`#ifdef USE_AOMAP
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
#endif`,qb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jb=`#ifdef USE_BATCHING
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
#endif`,Zb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$b=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qb=`#ifdef USE_IRIDESCENCE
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
#endif`,tE=`#ifdef USE_BUMPMAP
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
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,aE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lE=`#define PI 3.141592653589793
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
} // validated`,hE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uE=`vec3 transformedNormal = objectNormal;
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
#endif`,fE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gE="gl_FragColor = linearToOutputTexel( gl_FragColor );",xE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_E=`#ifdef USE_ENVMAP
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
#endif`,yE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,vE=`#ifdef USE_ENVMAP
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
#endif`,SE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ME=`#ifdef USE_ENVMAP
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
#endif`,bE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,EE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AE=`#ifdef USE_GRADIENTMAP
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
}`,RE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,IE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,PE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,LE=`#ifdef USE_ENVMAP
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
#endif`,NE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,FE=`PhysicalMaterial material;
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
#endif`,BE=`uniform sampler2D dfgLUT;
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
}`,zE=`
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
#endif`,kE=`#if defined( RE_IndirectDiffuse )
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
#endif`,HE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VE=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,GE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KE=`#if defined( USE_POINTS_UV )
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
#endif`,$E=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ew=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nw=`#ifdef USE_MORPHTARGETS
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
#endif`,iw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ow=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lw=`#ifdef USE_NORMALMAP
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
#endif`,hw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_w=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ew=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ww=`float getShadowMask() {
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
}`,Tw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Aw=`#ifdef USE_SKINNING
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
#endif`,Rw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cw=`#ifdef USE_SKINNING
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
#endif`,Iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dw=`#ifdef USE_TRANSMISSION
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
#endif`,Ow=`#ifdef USE_TRANSMISSION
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
#endif`,Uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hw=`uniform sampler2D t2D;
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
}`,Vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ww=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yw=`#include <common>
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
}`,qw=`#if DEPTH_PACKING == 3200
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
}`,jw=`#define DISTANCE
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
}`,Zw=`#define DISTANCE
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
}`,Kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$w=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jw=`uniform float scale;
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
}`,Qw=`uniform vec3 diffuse;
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
}`,tT=`#include <common>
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
}`,eT=`uniform vec3 diffuse;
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
}`,nT=`#define LAMBERT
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
}`,iT=`#define LAMBERT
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
}`,sT=`#define MATCAP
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
}`,rT=`#define MATCAP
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
}`,oT=`#define NORMAL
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
}`,aT=`#define NORMAL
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
}`,cT=`#define PHONG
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
}`,lT=`#define PHONG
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
}`,hT=`#define STANDARD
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
}`,uT=`#define STANDARD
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
}`,fT=`#define TOON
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
}`,dT=`#define TOON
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
}`,pT=`uniform float size;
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
}`,mT=`uniform vec3 diffuse;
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
}`,gT=`#include <common>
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
}`,xT=`uniform vec3 color;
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
}`,_T=`uniform float rotation;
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
}`,yT=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:kb,alphahash_pars_fragment:Hb,alphamap_fragment:Vb,alphamap_pars_fragment:Gb,alphatest_fragment:Wb,alphatest_pars_fragment:Xb,aomap_fragment:Yb,aomap_pars_fragment:qb,batching_pars_vertex:jb,batching_vertex:Zb,begin_vertex:Kb,beginnormal_vertex:$b,bsdfs:Jb,iridescence_fragment:Qb,bumpmap_pars_fragment:tE,clipping_planes_fragment:eE,clipping_planes_pars_fragment:nE,clipping_planes_pars_vertex:iE,clipping_planes_vertex:sE,color_fragment:rE,color_pars_fragment:oE,color_pars_vertex:aE,color_vertex:cE,common:lE,cube_uv_reflection_fragment:hE,defaultnormal_vertex:uE,displacementmap_pars_vertex:fE,displacementmap_vertex:dE,emissivemap_fragment:pE,emissivemap_pars_fragment:mE,colorspace_fragment:gE,colorspace_pars_fragment:xE,envmap_fragment:_E,envmap_common_pars_fragment:yE,envmap_pars_fragment:vE,envmap_pars_vertex:SE,envmap_physical_pars_fragment:LE,envmap_vertex:ME,fog_vertex:bE,fog_pars_vertex:EE,fog_fragment:wE,fog_pars_fragment:TE,gradientmap_pars_fragment:AE,lightmap_pars_fragment:RE,lights_lambert_fragment:CE,lights_lambert_pars_fragment:IE,lights_pars_begin:PE,lights_toon_fragment:NE,lights_toon_pars_fragment:DE,lights_phong_fragment:OE,lights_phong_pars_fragment:UE,lights_physical_fragment:FE,lights_physical_pars_fragment:BE,lights_fragment_begin:zE,lights_fragment_maps:kE,lights_fragment_end:HE,lightprobes_pars_fragment:VE,logdepthbuf_fragment:GE,logdepthbuf_pars_fragment:WE,logdepthbuf_pars_vertex:XE,logdepthbuf_vertex:YE,map_fragment:qE,map_pars_fragment:jE,map_particle_fragment:ZE,map_particle_pars_fragment:KE,metalnessmap_fragment:$E,metalnessmap_pars_fragment:JE,morphinstance_vertex:QE,morphcolor_vertex:tw,morphnormal_vertex:ew,morphtarget_pars_vertex:nw,morphtarget_vertex:iw,normal_fragment_begin:sw,normal_fragment_maps:rw,normal_pars_fragment:ow,normal_pars_vertex:aw,normal_vertex:cw,normalmap_pars_fragment:lw,clearcoat_normal_fragment_begin:hw,clearcoat_normal_fragment_maps:uw,clearcoat_pars_fragment:fw,iridescence_pars_fragment:dw,opaque_fragment:pw,packing:mw,premultiplied_alpha_fragment:gw,project_vertex:xw,dithering_fragment:_w,dithering_pars_fragment:yw,roughnessmap_fragment:vw,roughnessmap_pars_fragment:Sw,shadowmap_pars_fragment:Mw,shadowmap_pars_vertex:bw,shadowmap_vertex:Ew,shadowmask_pars_fragment:ww,skinbase_vertex:Tw,skinning_pars_vertex:Aw,skinning_vertex:Rw,skinnormal_vertex:Cw,specularmap_fragment:Iw,specularmap_pars_fragment:Pw,tonemapping_fragment:Lw,tonemapping_pars_fragment:Nw,transmission_fragment:Dw,transmission_pars_fragment:Ow,uv_pars_fragment:Uw,uv_pars_vertex:Fw,uv_vertex:Bw,worldpos_vertex:zw,background_vert:kw,background_frag:Hw,backgroundCube_vert:Vw,backgroundCube_frag:Gw,cube_vert:Ww,cube_frag:Xw,depth_vert:Yw,depth_frag:qw,distance_vert:jw,distance_frag:Zw,equirect_vert:Kw,equirect_frag:$w,linedashed_vert:Jw,linedashed_frag:Qw,meshbasic_vert:tT,meshbasic_frag:eT,meshlambert_vert:nT,meshlambert_frag:iT,meshmatcap_vert:sT,meshmatcap_frag:rT,meshnormal_vert:oT,meshnormal_frag:aT,meshphong_vert:cT,meshphong_frag:lT,meshphysical_vert:hT,meshphysical_frag:uT,meshtoon_vert:fT,meshtoon_frag:dT,points_vert:pT,points_frag:mT,shadow_vert:gT,shadow_frag:xT,sprite_vert:_T,sprite_frag:yT},bt={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new v},probesMax:{value:new v},probesResolution:{value:new v}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ji={basic:{uniforms:bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:bn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:bn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new tt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:bn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:bn([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:bn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:bn([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:bn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:bn([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:bn([bt.common,bt.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:bn([bt.lights,bt.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ji.physical={uniforms:bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var qh={r:0,b:0,g:0},vT=new wt,Sx=new Zt;Sx.set(-1,0,0,0,1,0,0,0,1);function ST(n,t,e,i,s,r){let o=new tt(0),a=s===!0?0:1,c,l,h=null,f=0,u=null;function d(_){let T=_.isScene===!0?_.background:null;if(T&&T.isTexture){let M=_.backgroundBlurriness>0;T=t.get(T,M)}return T}function g(_){let T=!1,M=d(_);M===null?p(o,a):M&&M.isColor&&(p(M,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,T){let M=d(T);M&&(M.isCubeTexture||M.mapping===Qa)?(l===void 0&&(l=new Ht(new zn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:yr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vT.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sx),l.material.toneMapped=re.getTransfer(M.colorSpace)!==pe,(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new Pn(2,2),new ze({name:"BackgroundMaterial",uniforms:yr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=re.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,T){_.getRGB(qh,Kd(n)),e.buffers.color.setClear(qh.r,qh.g,qh.b,T,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,T=1){o.set(_),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:x,dispose:m}}function MT(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(P,N,O,L,B){let Z=!1,X=f(P,L,O,N);r!==X&&(r=X,l(r.object)),Z=d(P,L,O,B),Z&&g(P,L,O,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(P,N,O,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function f(P,N,O,L){let B=L.wireframe===!0,Z=i[N.id];Z===void 0&&(Z={},i[N.id]=Z);let X=P.isInstancedMesh===!0?P.id:0,$=Z[X];$===void 0&&($={},Z[X]=$);let H=$[O.id];H===void 0&&(H={},$[O.id]=H);let K=H[B];return K===void 0&&(K=u(c()),H[B]=K),K}function u(P){let N=[],O=[],L=[];for(let B=0;B<e;B++)N[B]=0,O[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,N,O,L){let B=r.attributes,Z=N.attributes,X=0,$=O.getAttributes();for(let H in $)if($[H].location>=0){let V=B[H],st=Z[H];if(st===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),V===void 0||V.attribute!==st||st&&V.data!==st.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function g(P,N,O,L){let B={},Z=N.attributes,X=0,$=O.getAttributes();for(let H in $)if($[H].location>=0){let V=Z[H];V===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));let st={};st.attribute=V,V&&V.data&&(st.data=V.data),B[H]=st,X++}r.attributes=B,r.attributesNum=X,r.index=L}function x(){let P=r.newAttributes;for(let N=0,O=P.length;N<O;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){let O=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;O[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),B[P]!==N&&(n.vertexAttribDivisor(P,N),B[P]=N)}function _(){let P=r.newAttributes,N=r.enabledAttributes;for(let O=0,L=N.length;O<L;O++)N[O]!==P[O]&&(n.disableVertexAttribArray(O),N[O]=0)}function T(P,N,O,L,B,Z,X){X===!0?n.vertexAttribIPointer(P,N,O,B,Z):n.vertexAttribPointer(P,N,O,L,B,Z)}function M(P,N,O,L){x();let B=L.attributes,Z=O.getAttributes(),X=N.defaultAttributeValues;for(let $ in Z){let H=Z[$];if(H.location>=0){let K=B[$];if(K===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let V=K.normalized,st=K.itemSize,at=t.get(K);if(at===void 0)continue;let Ot=at.buffer,it=at.type,rt=at.bytesPerElement,z=it===n.INT||it===n.UNSIGNED_INT||K.gpuType===ch;if(K.isInterleavedBufferAttribute){let q=K.data,ht=q.stride,mt=K.offset;if(q.isInstancedInterleavedBuffer){for(let ut=0;ut<H.locationSize;ut++)m(H.location+ut,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let ut=0;ut<H.locationSize;ut++)T(H.location+ut,st/H.locationSize,it,V,ht*rt,(mt+st/H.locationSize*ut)*rt,z)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)m(H.location+q,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<H.locationSize;q++)p(H.location+q);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let q=0;q<H.locationSize;q++)T(H.location+q,st/H.locationSize,it,V,st*rt,st/H.locationSize*q*rt,z)}}else if(X!==void 0){let V=X[$];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(H.location,V);break;case 3:n.vertexAttrib3fv(H.location,V);break;case 4:n.vertexAttrib4fv(H.location,V);break;default:n.vertexAttrib1fv(H.location,V)}}}}_()}function E(){A();for(let P in i){let N=i[P];for(let O in N){let L=N[O];for(let B in L){let Z=L[B];for(let X in Z)h(Z[X].object),delete Z[X];delete L[B]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let O in N){let L=N[O];for(let B in L){let Z=L[B];for(let X in Z)h(Z[X].object),delete Z[X];delete L[B]}}delete i[P.id]}function R(P){for(let N in i){let O=i[N];for(let L in O){let B=O[L];if(B[P.id]===void 0)continue;let Z=B[P.id];for(let X in Z)h(Z[X].object),delete Z[X];delete B[P.id]}}}function y(P){for(let N in i){let O=i[N],L=P.isInstancedMesh===!0?P.id:0,B=O[L];if(B!==void 0){for(let Z in B){let X=B[Z];for(let $ in X)h(X[$].object),delete X[$];delete B[Z]}delete O[L],Object.keys(O).length===0&&delete i[N]}}}function A(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function bT(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let d=0;d<h;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ET(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let y=R===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Mn&&R!==Qn&&!y&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:b}}function wT(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Zn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:i,T=_*4,M=m.clippingState||null;c.value=M,M=h(g,u,T,d);for(let E=0;E!==T;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=d;T!==x;++T,M+=4)o.copy(f[T]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Lo=4,TT=6,AT=20,RT=256,ac=new bo,Qg=new tt,tp=null,ep=0,np=0,ip=!1,CT=new v,vr=new v,Zh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=CT}=r;tp=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),np=this._renderer.getActiveMipmapLevel(),ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ex(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(tp,ep,np),this._renderer.xr.enabled=ip,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tp=this._renderer.getRenderTarget(),ep=this._renderer.getActiveCubeFace(),np=this._renderer.getActiveMipmapLevel(),ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:ti,format:ei,colorSpace:Pa,depthBuffer:!1},s=tx(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tx(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=IT(r)),this._blurMaterial=LT(r,t,e),this._ggxMaterial=PT(r,t,e)}return s}_compileMaterial(t){let e=new Ht(new oe,t);this._renderer.compile(e,ac)}_sceneToCubeUV(t,e,i,s,r){let c=new vn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Qg),f.toneMapping=Ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new zn,new Sn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,_=t.background;_?_.isColor&&(p.color.copy(_),t.background=null,m=!0):(p.color.copy(Qg),m=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let E=this._cubeSize;Po(s,M*E,T>2?E:0,E,E),f.setRenderTarget(s),m&&f.render(x,c),f.render(t,c)}f.toneMapping=d,f.autoClear=u,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qs||t.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ex());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Po(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ac)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),u=l*1.25,d=f*u,{_lodMax:g}=this,x=this._sizeLods[i],p=3*x*(i>g-Lo?i-g+Lo:0),m=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=g-e,Po(r,p,m,3*x,2*x),s.setRenderTarget(r),s.render(a,ac),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-i,Po(t,p,m,3*x,2*x),s.setRenderTarget(t),s.render(a,ac)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],f=3*h*(s>this._lodMax-Lo?s-this._lodMax+Lo:0),u=4*(this._cubeSize-h);Po(e,f,u,3*h,2*h),o.setRenderTarget(e),o.render(c,ac)}};function IT(n){let t=[],e=[],i=n,s=n-Lo+1+TT;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],f=6,u=6,d=3,g=new Float32Array(d*u*f),x=new Float32Array(d*u*f);for(let m=0;m<f;m++){let _=m%3*2/3-1,T=m>2?0:-1,M=[_,T,0,_+2/3,T,0,_+2/3,T+1,0,_,T,0,_+2/3,T+1,0,_,T+1,0];g.set(M,d*u*m);for(let E=0;E<u;E++){let b=h[E*2]*2-1,R=h[E*2+1]*2-1;m===0?vr.set(1,R,b):m===1?vr.set(-b,1,-R):m===2?vr.set(-b,R,1):m===3?vr.set(-1,R,-b):m===4?vr.set(-b,-1,R):vr.set(b,R,-1),vr.toArray(x,(m*u+E)*d)}}let p=new oe;p.setAttribute("position",new xe(g,d)),p.setAttribute("outputDirection",new xe(x,d)),e.push(new Ht(p,null)),i>Lo&&i--}return{lodMeshes:e,sizeLods:t}}function tx(n,t,e){let i=new Bn(n,t,e);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Po(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function PT(n,t,e){return new ze({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:RT,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function LT(n,t,e){return new ze({name:"SphericalGaussianBlur",defines:{SAMPLES:AT,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function ex(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function nx(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Jh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Kh=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Wi});r.uniforms.tEquirect.value=e;let o=new Ht(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Be),new eh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function NT(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===rh||d===oh)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Kh(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let d=u.mapping,g=d===rh||d===oh,x=d===qs||d===xr;if(g||x){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Zh(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return g&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Zh(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===rh?u.mapping=qs:d===oh&&(u.mapping=xr),u}function c(u){let d=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function l(u){let d=u.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function DT(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ur("WebGLRenderer: "+i+" extension not supported."),s}}}function OT(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(g===void 0)return;if(d!==null){let _=d.array;x=d.version;for(let T=0,M=_.length;T<M;T+=3){let E=_[T+0],b=_[T+1],R=_[T+2];u.push(E,b,b,R,R,E)}}else{let _=g.array;x=g.version;for(let T=0,M=_.length/3-1;T<M;T+=3){let E=T+0,b=T+1,R=T+2;u.push(E,b,b,R,R,E)}}let p=new(g.count>=65535?Fa:fr)(u,1);p.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function UT(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function l(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function FT(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function BT(n,t,e){let i=new WeakMap,s=new ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let A=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*f),R=new Da(b,M,E,f);R.type=Qn,R.needsUpdate=!0;let y=T*4;for(let C=0;C<f;C++){let P=p[C],N=m[C],O=_[C],L=M*E*4*C;for(let B=0;B<P.count;B++){let Z=B*y;d===!0&&(s.fromBufferAttribute(P,B),b[L+Z+0]=s.x,b[L+Z+1]=s.y,b[L+Z+2]=s.z,b[L+Z+3]=0),g===!0&&(s.fromBufferAttribute(N,B),b[L+Z+4]=s.x,b[L+Z+5]=s.y,b[L+Z+6]=s.z,b[L+Z+7]=0),x===!0&&(s.fromBufferAttribute(O,B),b[L+Z+8]=s.x,b[L+Z+9]=s.y,b[L+Z+10]=s.z,b[L+Z+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new gt(M,E)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function zT(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var kT={[Nd]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[Ud]:"ACES_FILMIC_TONE_MAPPING",[Bd]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Fd]:"CUSTOM_TONE_MAPPING"};function HT(n,t,e,i,s,r){let o=new Bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new oe;l.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let h=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ht(l,h),u=new bo(-1,1,1,-1,0,1),d=null,g=null,x=!1,p,m=null,_=[],T=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),c!==null&&c.setSize(M,E);for(let b=0;b<_.length;b++){let R=_[b];R.setSize&&R.setSize(M,E)}},this.setEffects=function(M){_=M,T=_.length>0&&_[0].isRenderPass===!0;let E=o.width,b=o.height;_.length>0&&a===null&&(a=new Bn(E,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(E,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<_.length;R++){let y=_[R];y.setSize&&y.setSize(E,b)}},this.begin=function(M,E){if(x||M.toneMapping===Ri&&_.length===0)return!1;if(m=E,E!==null){let b=E.width,R=E.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return T===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Ri,!0},this.hasRenderPass=function(){return T},this.end=function(M,E){M.toneMapping=p,x=!0;let b=o,R=a;for(let y=0;y<_.length;y++){let A=_[y];A.enabled!==!1&&(A.render(M,R,b,E),A.needsSwap!==!1&&(b=R,R=R===a?c:a))}if(d!==M.outputColorSpace||g!==M.toneMapping){d=M.outputColorSpace,g=M.toneMapping,h.defines={},re.getTransfer(d)===pe&&(h.defines.SRGB_TRANSFER="");let y=kT[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(m),M.render(f,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var Mx=new fn,op=new Hs(1,1),bx=new Da,Ex=new _o,wx=new Ha,ix=[],sx=[],rx=new Float32Array(16),ox=new Float32Array(9),ax=new Float32Array(4);function Do(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ix[s];if(r===void 0&&(r=new Float32Array(s),ix[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qh(n,t){let e=sx[t];e===void 0&&(e=new Int32Array(t),sx[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function VT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function GT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function WT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function XT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function YT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;ax.set(i),n.uniformMatrix2fv(this.addr,!1,ax),tn(e,i)}}function qT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;ox.set(i),n.uniformMatrix3fv(this.addr,!1,ox),tn(e,i)}}function jT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;rx.set(i),n.uniformMatrix4fv(this.addr,!1,rx),tn(e,i)}}function ZT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function KT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function $T(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function JT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function QT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function eA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function nA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function iA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(op.compareFunction=e.isReversedDepthBuffer()?Yh:Xh,r=op):r=Mx,e.setTexture2D(t||r,s)}function sA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ex,s)}function rA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||wx,s)}function oA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||bx,s)}function aA(n){switch(n){case 5126:return VT;case 35664:return GT;case 35665:return WT;case 35666:return XT;case 35674:return YT;case 35675:return qT;case 35676:return jT;case 5124:case 35670:return ZT;case 35667:case 35671:return KT;case 35668:case 35672:return $T;case 35669:case 35673:return JT;case 5125:return QT;case 36294:return tA;case 36295:return eA;case 36296:return nA;case 35678:case 36198:case 36298:case 36306:case 35682:return iA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return rA;case 36289:case 36303:case 36311:case 36292:return oA}}function cA(n,t){n.uniform1fv(this.addr,t)}function lA(n,t){let e=Do(t,this.size,2);n.uniform2fv(this.addr,e)}function hA(n,t){let e=Do(t,this.size,3);n.uniform3fv(this.addr,e)}function uA(n,t){let e=Do(t,this.size,4);n.uniform4fv(this.addr,e)}function fA(n,t){let e=Do(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dA(n,t){let e=Do(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pA(n,t){let e=Do(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mA(n,t){n.uniform1iv(this.addr,t)}function gA(n,t){n.uniform2iv(this.addr,t)}function xA(n,t){n.uniform3iv(this.addr,t)}function _A(n,t){n.uniform4iv(this.addr,t)}function yA(n,t){n.uniform1uiv(this.addr,t)}function vA(n,t){n.uniform2uiv(this.addr,t)}function SA(n,t){n.uniform3uiv(this.addr,t)}function MA(n,t){n.uniform4uiv(this.addr,t)}function bA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=op:o=Mx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function EA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ex,r[o])}function wA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wx,r[o])}function TA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bx,r[o])}function AA(n){switch(n){case 5126:return cA;case 35664:return lA;case 35665:return hA;case 35666:return uA;case 35674:return fA;case 35675:return dA;case 35676:return pA;case 5124:case 35670:return mA;case 35667:case 35671:return gA;case 35668:case 35672:return xA;case 35669:case 35673:return _A;case 5125:return yA;case 36294:return vA;case 36295:return SA;case 36296:return MA;case 35678:case 36198:case 36298:case 36306:case 35682:return bA;case 35679:case 36299:case 36307:return EA;case 35680:case 36300:case 36308:case 36293:return wA;case 36289:case 36303:case 36311:case 36292:return TA}}var ap=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=aA(e.type)}},cp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=AA(e.type)}},lp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},sp=/(\w+)(\])?(\[|\.)?/g;function cx(n,t){n.seq.push(t),n.map[t.id]=t}function RA(n,t,e){let i=n.name,s=i.length;for(sp.lastIndex=0;;){let r=sp.exec(i),o=sp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cx(e,l===void 0?new ap(a,n,t):new cp(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new lp(a),cx(e,f)),e=f}}}var No=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);RA(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function lx(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var CA=37297,IA=0;function PA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var hx=new Zt;function LA(n){re._getMatrix(hx,re.workingColorSpace,n);let t=`mat3( ${hx.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case La:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ux(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+PA(n.getShaderSource(t),a)}else return r}function NA(n,t){let e=LA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var DA={[Nd]:"Linear",[Dd]:"Reinhard",[Od]:"Cineon",[Ud]:"ACESFilmic",[Bd]:"AgX",[Ja]:"Neutral",[Fd]:"Custom"};function OA(n,t){let e=DA[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jh=new v;function UA(){re.getLuminanceCoefficients(jh);let n=jh.x.toFixed(4),t=jh.y.toFixed(4),e=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lc).join(`
`)}function BA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function lc(n){return n!==""}function fx(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kA=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(n){return n.replace(kA,VA)}var HA=new Map;function VA(n,t){let e=Kt[t];if(e===void 0){let i=HA.get(t);if(i!==void 0)e=Kt[i],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return hp(e)}var GA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function px(n){return n.replace(GA,WA)}function WA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mx(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var XA={[mr]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function YA(n){return XA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qA={[qs]:"ENVMAP_TYPE_CUBE",[xr]:"ENVMAP_TYPE_CUBE",[Qa]:"ENVMAP_TYPE_CUBE_UV"};function jA(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":qA[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var ZA={[xr]:"ENVMAP_MODE_REFRACTION"};function KA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ZA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $A={[Ld]:"ENVMAP_BLENDING_MULTIPLY",[Pg]:"ENVMAP_BLENDING_MIX",[Lg]:"ENVMAP_BLENDING_ADD"};function JA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$A[n.combine]||"ENVMAP_BLENDING_NONE"}function QA(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function tR(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=YA(e),l=jA(e),h=KA(e),f=JA(e),u=QA(e),d=FA(e),g=BA(r),x=s.createProgram(),p,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lc).join(`
`),m.length>0&&(m+=`
`)):(p=[mx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lc).join(`
`),m=[mx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?OA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,NA("linearToOutputTexel",e.outputColorSpace),UA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lc).join(`
`)),o=hp(o),o=fx(o,e),o=dx(o,e),a=hp(a),a=fx(a,e),a=dx(a,e),o=px(o),a=px(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=_+p+o,M=_+m+a,E=lx(s,s.VERTEX_SHADER,T),b=lx(s,s.FRAGMENT_SHADER,M);s.attachShader(x,E),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(b)||"",B=N.trim(),Z=O.trim(),X=L.trim(),$=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,b);else{let K=ux(s,E,"vertex"),V=ux(s,b,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+K+`
`+V)}else B!==""?Gt("WebGLProgram: Program Info Log:",B):(Z===""||X==="")&&(H=!1);H&&(P.diagnostics={runnable:$,programLog:B,vertexShader:{log:Z,prefix:p},fragmentShader:{log:X,prefix:m}})}s.deleteShader(E),s.deleteShader(b),y=new No(s,x),A=zA(s,x)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,CA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=IA++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=b,this}var eR=0,up=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fp(t),e.set(t,i)),i}},fp=class{constructor(t){this.id=eR++,this.code=t,this.usedTimes=0}};function nR(n){return n===Yi||n===rc||n===oc}function iR(n,t,e,i,s,r){let o=new yo,a=new up,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,A,C,P,N,O){let L=P.fog,B=N.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=t.get(y.envMap||Z,X),H=$&&$.mapping===Qa?$.image.height:null,K=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Gt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,st=V!==void 0?V.length:0,at=0;B.morphAttributes.position!==void 0&&(at=1),B.morphAttributes.normal!==void 0&&(at=2),B.morphAttributes.color!==void 0&&(at=3);let Ot,it,rt,z;if(K){let Te=ji[K];Ot=Te.vertexShader,it=Te.fragmentShader}else{Ot=y.vertexShader,it=y.fragmentShader;let Te=a.getVertexShaderStage(y),fe=a.getFragmentShaderStage(y);a.update(y,Te,fe),rt=Te.id,z=fe.id}let q=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),mt=N.isInstancedMesh===!0,ut=N.isBatchedMesh===!0,Lt=!!y.map,ue=!!y.matcap,qt=!!$,te=!!y.aoMap,ae=!!y.lightMap,jt=!!y.bumpMap&&y.wireframe===!1,Se=!!y.normalMap,Ge=!!y.displacementMap,un=!!y.emissiveMap,Re=!!y.metalnessMap,Le=!!y.roughnessMap,F=y.anisotropy>0,gn=y.clearcoat>0,ge=y.dispersion>0,I=y.retroreflectivity>0,S=y.iridescence>0,k=y.sheen>0,Y=y.transmission>0,J=F&&!!y.anisotropyMap,pt=gn&&!!y.clearcoatMap,xt=gn&&!!y.clearcoatNormalMap,Q=gn&&!!y.clearcoatRoughnessMap,nt=S&&!!y.iridescenceMap,_t=S&&!!y.iridescenceThicknessMap,Bt=k&&!!y.sheenColorMap,Mt=k&&!!y.sheenRoughnessMap,yt=!!y.specularMap,zt=!!y.specularColorMap,Xt=!!y.specularIntensityMap,ee=Y&&!!y.transmissionMap,U=Y&&!!y.thicknessMap,vt=!!y.gradientMap,et=!!y.alphaMap,St=y.alphaTest>0,Rt=!!y.alphaHash,ot=!!y.extensions,Vt=Ri;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let Ut={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Ot,fragmentShader:it,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:ut,batchingColor:ut&&N._colorsTexture!==null,instancing:mt,instancingColor:mt&&N.instanceColor!==null,instancingMorph:mt&&N.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:ue,envMap:qt,envMapMode:qt&&$.mapping,envMapCubeUVHeight:H,aoMap:te,lightMap:ae,bumpMap:jt,normalMap:Se,displacementMap:Ge,emissiveMap:un,normalMapObjectSpace:Se&&y.normalMapType===Ug,normalMapTangentSpace:Se&&y.normalMapType===Wh,packedNormalMap:Se&&y.normalMapType===Wh&&nR(y.normalMap.format),metalnessMap:Re,roughnessMap:Le,anisotropy:F,anisotropyMap:J,clearcoat:gn,clearcoatMap:pt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Q,dispersion:ge,retroreflection:I,iridescence:S,iridescenceMap:nt,iridescenceThicknessMap:_t,sheen:k,sheenColorMap:Bt,sheenRoughnessMap:Mt,specularMap:yt,specularColorMap:zt,specularIntensityMap:Xt,transmission:Y,transmissionMap:ee,thicknessMap:U,gradientMap:vt,opaque:y.transparent===!1&&y.blending===Ao&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:Rt,combine:y.combine,mapUv:Lt&&g(y.map.channel),aoMapUv:te&&g(y.aoMap.channel),lightMapUv:ae&&g(y.lightMap.channel),bumpMapUv:jt&&g(y.bumpMap.channel),normalMapUv:Se&&g(y.normalMap.channel),displacementMapUv:Ge&&g(y.displacementMap.channel),emissiveMapUv:un&&g(y.emissiveMap.channel),metalnessMapUv:Re&&g(y.metalnessMap.channel),roughnessMapUv:Le&&g(y.roughnessMap.channel),anisotropyMapUv:J&&g(y.anisotropyMap.channel),clearcoatMapUv:pt&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:xt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(y.sheenRoughnessMap.channel),specularMapUv:yt&&g(y.specularMap.channel),specularColorMapUv:zt&&g(y.specularColorMap.channel),specularIntensityMapUv:Xt&&g(y.specularIntensityMap.channel),transmissionMapUv:ee&&g(y.transmissionMap.channel),thicknessMapUv:U&&g(y.thicknessMap.channel),alphaMapUv:et&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Se||F),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Lt||et),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&Se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:at,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:un&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)A.push(C),A.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(m(A,y),_(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function m(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function _(y,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function T(y){let A=d[y.type],C;if(A){let P=ji[A];C=Kg.clone(P.uniforms)}else C=y.uniforms;return C}function M(y,A){let C=h.get(A);return C!==void 0?++C.usedTimes:(C=new tR(n,A,y,s),l.push(C),h.set(A,C)),C}function E(y){if(--y.usedTimes===0){let A=l.indexOf(y);l[A]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function R(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:T,acquireProgram:M,releaseProgram:E,releaseShaderCache:b,programs:l,dispose:R}}function sR(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rR(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function gx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function xx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,x,p,m){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=g,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=m),t++,_}function c(u,d,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let T=a(u,d,g,x,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):e.push(T)}function l(u,d,g,x,p,m){let _=a(u,d,g,x,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||rR),i.length>1&&i.sort(d||gx),s.length>1&&s.sort(d||gx)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function oR(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new xx,n.set(i,[o])):s>=r.length?(o=new xx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function aR(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new v,color:new tt};break;case"SpotLight":e={position:new v,direction:new v,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new v,color:new tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new v,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":e={color:new tt,position:new v,halfWidth:new v,halfHeight:new v};break}return n[t.id]=e,e}}}function cR(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lR=0;function hR(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function uR(n){let t=new aR,e=cR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new v);let s=new v,r=new wt,o=new wt;function a(l){let h=0,f=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,_=0,T=0,M=0,E=0,b=0,R=0,y=0,A=0,C=0;l.sort(hR);for(let N=0,O=l.length;N<O;N++){let L=l[N],B=L.color,Z=L.intensity,X=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yi?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*Z,f+=B.g*Z,u+=B.b*Z;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],Z);C++}else if(L.isSunLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,V=e.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=V,i.sunShadowMap[g]=$;let st=K.getViewportCount();for(let at=0;at<st;at++)i.sunShadowMatrix[x+at]=K.getMatrix(at),i.sunShadowCascade[x+at]=K._cascadeData[at];x+=st,g++}i.sun[d]=H,d++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,V=e.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=H,p++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(B).multiplyScalar(Z),H.distance=X,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[_]=H;let K=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,K.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[_]=K.matrix,L.castShadow){let V=e.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=$,R++}_++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy(B).multiplyScalar(Z),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=H,T++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let K=L.shadow,V=e.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=H,m++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(Z),H.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[M]=H,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==T||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==b||P.numSpotShadows!==R||P.numSpotMaps!==y||P.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=_,P.rectAreaLength=T,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=b,P.numSpotShadows=R,P.numSpotMaps=y,P.numLightProbes=C,i.version=lR++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,T=l.length;_<T;_++){let M=l[_];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function _x(n){let t=new uR(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function o(u){e.push(u)}function a(u){i.push(u)}function c(u){s.push(u)}function l(){t.setup(e)}function h(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function fR(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _x(n),t.set(s,[a])):r>=o.length?(a=new _x(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var dR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pR=`uniform sampler2D shadow_pass;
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
}`,mR=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],gR=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],yx=new wt,cc=new v,rp=new v;function xR(n,t,e){let i=new Mo,s=new gt,r=new gt,o=new ce,a=new Vl,c=new Gl,l={},h=e.maxTextureSize,f={[Gi]:Je,[Je]:Gi,[ke]:ke},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:dR,fragmentShader:pR}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let m=this.type;this.render=function(b,R,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===pg&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;O&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=b.length;L<B;L++){let Z=b[L],X=Z.shadow;if(X===void 0){Gt("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let $=X.getFrameExtents();s.multiply($),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,X.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=H,X.map===null||O===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===To){if(Z.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Bn(s.x,s.y,{format:Yi,type:ti,minFilter:Be,magFilter:Be,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Hs(s.x,s.y,Qn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Hi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn}else Z.isPointLight?(X.map=new Kh(s.x),X.map.depthTexture=new zl(s.x,Ci)):(X.map=new Bn(s.x,s.y),X.map.depthTexture=new Hs(s.x,s.y,Ci)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Hi,this.type===mr?(X.map.depthTexture.compareFunction=H?Yh:Xh,X.map.depthTexture.minFilter=Be,X.map.depthTexture.magFilter=Be):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,y);for(let V=0;V<K;V++){let st=X.getCamera(V);if(Z.isPointLight){let at=X.camera,Ot=X.matrix,it=Z.distance||at.far;it!==at.far&&(at.far=it,at.updateProjectionMatrix()),cc.setFromMatrixPosition(Z.matrixWorld),at.position.copy(cc),rp.copy(at.position),rp.add(mR[V]),at.up.copy(gR[V]),at.lookAt(rp),at.updateMatrixWorld(),Ot.makeTranslation(-cc.x,-cc.y,-cc.z),yx.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),X._frustum.setFromProjectionMatrix(yx,at.coordinateSystem,at.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,V),n.clear();else{V===0&&(n.setRenderTarget(X.map),n.clear());let at=X.getViewport(V);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),N.viewport(o)}i=X.getFrustum(V),M(R,y,st,Z,this.type)}X.isPointLightShadow!==!0&&this.type===To&&_(X,y),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,C,P)};function _(b,R){let y=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:Yi,type:ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,y,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,y,d,x,null)}function T(b,R,y,A){let C=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=C.uuid,O=R.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let B=L[O];B===void 0&&(B=C.clone(),L[O]=B,R.addEventListener("dispose",E)),C=B}if(C.visible=R.visible,C.wireframe=R.wireframe,A===To?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:f[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=y}return C}function M(b,R,y,A,C){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===To)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let O=t.update(b),L=b.material;if(Array.isArray(L)){let B=O.groups;for(let Z=0,X=B.length;Z<X;Z++){let $=B[Z],H=L[$.materialIndex];if(H&&H.visible){let K=T(b,H,A,C);b.onBeforeShadow(n,b,R,y,O,K,$),n.renderBufferDirect(y,null,O,K,b,$),b.onAfterShadow(n,b,R,y,O,K,$)}}}else if(L.visible){let B=T(b,L,A,C);b.onBeforeShadow(n,b,R,y,O,B,null),n.renderBufferDirect(y,null,O,B,b,null),b.onAfterShadow(n,b,R,y,O,B,null)}}let N=b.children;for(let O=0,L=N.length;O<L;O++)M(N[O],R,y,A,C)}function E(b){b.target.removeEventListener("dispose",E);for(let y in l){let A=l[y],C=b.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function _R(n,t){function e(){let U=!1,vt=new ce,et=null,St=new ce(0,0,0,0);return{setMask:function(Rt){et!==Rt&&!U&&(n.colorMask(Rt,Rt,Rt,Rt),et=Rt)},setLocked:function(Rt){U=Rt},setClear:function(Rt,ot,Vt,Ut,Te){Te===!0&&(Rt*=Ut,ot*=Ut,Vt*=Ut),vt.set(Rt,ot,Vt,Ut),St.equals(vt)===!1&&(n.clearColor(Rt,ot,Vt,Ut),St.copy(vt))},reset:function(){U=!1,et=null,St.set(-1,0,0,0)}}}function i(){let U=!1,vt=!1,et=null,St=null,Rt=null;return{setReversed:function(ot){if(vt!==ot){let Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),vt=ot;let Ut=Rt;Rt=null,this.setClear(Ut)}},getReversed:function(){return vt},setTest:function(ot){ot?q(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(ot){et!==ot&&!U&&(n.depthMask(ot),et=ot)},setFunc:function(ot){if(vt&&(ot=jg[ot]),St!==ot){switch(ot){case Al:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=ot}},setLocked:function(ot){U=ot},setClear:function(ot){Rt!==ot&&(Rt=ot,vt&&(ot=1-ot),n.clearDepth(ot))},reset:function(){U=!1,et=null,St=null,Rt=null,vt=!1}}}function s(){let U=!1,vt=null,et=null,St=null,Rt=null,ot=null,Vt=null,Ut=null,Te=null;return{setTest:function(fe){U||(fe?q(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(fe){vt!==fe&&!U&&(n.stencilMask(fe),vt=fe)},setFunc:function(fe,_i,Bi){(et!==fe||St!==_i||Rt!==Bi)&&(n.stencilFunc(fe,_i,Bi),et=fe,St=_i,Rt=Bi)},setOp:function(fe,_i,Bi){(ot!==fe||Vt!==_i||Ut!==Bi)&&(n.stencilOp(fe,_i,Bi),ot=fe,Vt=_i,Ut=Bi)},setLocked:function(fe){U=fe},setClear:function(fe){Te!==fe&&(n.clearStencil(fe),Te=fe)},reset:function(){U=!1,vt=null,et=null,St=null,Rt=null,ot=null,Vt=null,Ut=null,Te=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,T=null,M=null,E=null,b=null,R=null,y=new tt(0,0,0),A=0,C=!1,P=null,N=null,O=null,L=null,B=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,$=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=$>=2);let K=null,V={},st=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),Ot=new ce().fromArray(st),it=new ce().fromArray(at);function rt(U,vt,et,St){let Rt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(U,ot),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<et;Vt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(vt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return ot}let z={};z[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(fo),jt(!1),Se(Ad),q(n.CULL_FACE),te(Wi);function q(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ht(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function mt(U,vt){return u[U]!==vt?(n.bindFramebuffer(U,vt),u[U]=vt,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=vt),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function ut(U,vt){let et=g,St=!1;if(U){et=d.get(vt),et===void 0&&(et=[],d.set(vt,et));let Rt=U.textures;if(et.length!==Rt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Vt=Rt.length;ot<Vt;ot++)et[ot]=n.COLOR_ATTACHMENT0+ot;et.length=Rt.length,St=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,St=!0);St&&n.drawBuffers(et)}function Lt(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let ue={[gr]:n.FUNC_ADD,[mg]:n.FUNC_SUBTRACT,[gg]:n.FUNC_REVERSE_SUBTRACT};ue[xg]=n.MIN,ue[_g]=n.MAX;let qt={[yg]:n.ZERO,[sh]:n.ONE,[vg]:n.SRC_COLOR,[Id]:n.SRC_ALPHA,[Tg]:n.SRC_ALPHA_SATURATE,[Eg]:n.DST_COLOR,[Mg]:n.DST_ALPHA,[Sg]:n.ONE_MINUS_SRC_COLOR,[Pd]:n.ONE_MINUS_SRC_ALPHA,[wg]:n.ONE_MINUS_DST_COLOR,[bg]:n.ONE_MINUS_DST_ALPHA,[Ag]:n.CONSTANT_COLOR,[Rg]:n.ONE_MINUS_CONSTANT_COLOR,[Cg]:n.CONSTANT_ALPHA,[Ig]:n.ONE_MINUS_CONSTANT_ALPHA};function te(U,vt,et,St,Rt,ot,Vt,Ut,Te,fe){if(U===Wi){p===!0&&(ht(n.BLEND),p=!1);return}if(p===!1&&(q(n.BLEND),p=!0),U!==ih){if(U!==m||fe!==C){if((_!==gr||E!==gr)&&(n.blendEquation(n.FUNC_ADD),_=gr,E=gr),fe)switch(U){case Ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rd:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cd:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",U);break}T=null,M=null,b=null,R=null,y.set(0,0,0),A=0,m=U,C=fe}return}Rt=Rt||vt,ot=ot||et,Vt=Vt||St,(vt!==_||Rt!==E)&&(n.blendEquationSeparate(ue[vt],ue[Rt]),_=vt,E=Rt),(et!==T||St!==M||ot!==b||Vt!==R)&&(n.blendFuncSeparate(qt[et],qt[St],qt[ot],qt[Vt]),T=et,M=St,b=ot,R=Vt),(Ut.equals(y)===!1||Te!==A)&&(n.blendColor(Ut.r,Ut.g,Ut.b,Te),y.copy(Ut),A=Te),m=U,C=!1}function ae(U,vt){U.side===ke?ht(n.CULL_FACE):q(n.CULL_FACE);let et=U.side===Je;vt&&(et=!et),jt(et),U.blending===Ao&&U.transparent===!1?te(Wi):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let St=U.stencilWrite;a.setTest(St),St&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),un(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){P!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),P=U)}function Se(U){U!==fg?(q(n.CULL_FACE),U!==N&&(U===Ad?n.cullFace(n.BACK):U===dg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),N=U}function Ge(U){U!==O&&(X&&n.lineWidth(U),O=U)}function un(U,vt,et){U?(q(n.POLYGON_OFFSET_FILL),(L!==vt||B!==et)&&(L=vt,B=et,o.getReversed()&&(vt=-vt),n.polygonOffset(vt,et))):ht(n.POLYGON_OFFSET_FILL)}function Re(U){U?q(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Le(U){U===void 0&&(U=n.TEXTURE0+Z-1),K!==U&&(n.activeTexture(U),K=U)}function F(U,vt,et){et===void 0&&(K===null?et=n.TEXTURE0+Z-1:et=K);let St=V[et];St===void 0&&(St={type:void 0,texture:void 0},V[et]=St),(St.type!==U||St.texture!==vt)&&(K!==et&&(n.activeTexture(et),K=et),n.bindTexture(U,vt||z[U]),St.type=U,St.texture=vt)}function gn(){let U=V[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function S(){try{n.texSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function k(){try{n.texSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function J(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function pt(){try{n.texStorage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function xt(){try{n.texStorage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Q(){try{n.texImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function nt(){try{n.texImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function _t(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function Bt(U,vt){f[U]!==vt&&(n.pixelStorei(U,vt),f[U]=vt)}function Mt(U){Ot.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ot.copy(U))}function yt(U){it.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function zt(U,vt){let et=l.get(vt);et===void 0&&(et=new WeakMap,l.set(vt,et));let St=et.get(U);St===void 0&&(St=n.getUniformBlockIndex(vt,U.name),et.set(U,St))}function Xt(U,vt){let St=l.get(vt).get(U);c.get(vt)!==St&&(n.uniformBlockBinding(vt,St,U.__bindingPointIndex),c.set(vt,St))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,V={},u={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,T=null,M=null,E=null,b=null,R=null,y=new tt(0,0,0),A=0,C=!1,P=null,N=null,O=null,L=null,B=null,Ot.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ht,bindFramebuffer:mt,drawBuffers:ut,useProgram:Lt,setBlending:te,setMaterial:ae,setFlipSided:jt,setCullFace:Se,setLineWidth:Ge,setPolygonOffset:un,setScissorTest:Re,activeTexture:Le,bindTexture:F,unbindTexture:gn,compressedTexImage2D:ge,compressedTexImage3D:I,texImage2D:Q,texImage3D:nt,pixelStorei:Bt,getParameter:_t,updateUBOMapping:zt,uniformBlockBinding:Xt,texStorage2D:pt,texStorage3D:xt,texSubImage2D:S,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:J,scissor:Mt,viewport:yt,reset:ee}}function yR(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,f=new Set,u,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,S){return g?new OffscreenCanvas(I,S):Na("canvas")}function p(I,S,k){let Y=1,J=ge(I);if((J.width>k||J.height>k)&&(Y=k/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pt=Math.floor(Y*J.width),xt=Math.floor(Y*J.height);u===void 0&&(u=x(pt,xt));let Q=S?x(pt,xt):u;return Q.width=pt,Q.height=xt,Q.getContext("2d").drawImage(I,0,0,pt,xt),Gt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+pt+"x"+xt+")."),Q}else return"data"in I&&Gt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function m(I){return I.generateMipmaps}function _(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,S,k,Y,J,pt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xt;Y&&(xt=t.get("EXT_texture_norm16"),xt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===n.RED&&(k===n.FLOAT&&(Q=n.R32F),k===n.HALF_FLOAT&&(Q=n.R16F),k===n.UNSIGNED_BYTE&&(Q=n.R8),k===n.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),k===n.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.R8UI),k===n.UNSIGNED_SHORT&&(Q=n.R16UI),k===n.UNSIGNED_INT&&(Q=n.R32UI),k===n.BYTE&&(Q=n.R8I),k===n.SHORT&&(Q=n.R16I),k===n.INT&&(Q=n.R32I)),S===n.RG&&(k===n.FLOAT&&(Q=n.RG32F),k===n.HALF_FLOAT&&(Q=n.RG16F),k===n.UNSIGNED_BYTE&&(Q=n.RG8),k===n.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),k===n.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RG8UI),k===n.UNSIGNED_SHORT&&(Q=n.RG16UI),k===n.UNSIGNED_INT&&(Q=n.RG32UI),k===n.BYTE&&(Q=n.RG8I),k===n.SHORT&&(Q=n.RG16I),k===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),k===n.UNSIGNED_INT&&(Q=n.RGB32UI),k===n.BYTE&&(Q=n.RGB8I),k===n.SHORT&&(Q=n.RGB16I),k===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),k===n.UNSIGNED_INT&&(Q=n.RGBA32UI),k===n.BYTE&&(Q=n.RGBA8I),k===n.SHORT&&(Q=n.RGBA16I),k===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),k===n.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){let nt=pt?La:re.getTransfer(J);k===n.FLOAT&&(Q=n.RGBA32F),k===n.HALF_FLOAT&&(Q=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Q=nt===pe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),k===n.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function E(I,S){let k;return I?S===null||S===Ci||S===Co?k=n.DEPTH24_STENCIL8:S===Qn?k=n.DEPTH32F_STENCIL8:S===Ro&&(k=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ci||S===Co?k=n.DEPTH_COMPONENT24:S===Qn?k=n.DEPTH_COMPONENT32F:S===Ro&&(k=n.DEPTH_COMPONENT16),k}function b(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==Be?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function R(I){let S=I.target;S.removeEventListener("dispose",R),A(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&f.delete(S)}function y(I){let S=I.target;S.removeEventListener("dispose",y),P(S)}function A(I){let S=i.get(I);if(S.__webglInit===void 0)return;let k=I.source,Y=d.get(k);if(Y){let J=Y[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(I),Object.keys(Y).length===0&&d.delete(k)}i.remove(I)}function C(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let k=I.source,Y=d.get(k);delete Y[S.__cacheKey],o.memory.textures--}function P(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let J=0;J<S.__webglFramebuffer[Y].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[Y][J]);else n.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)n.deleteFramebuffer(S.__webglFramebuffer[Y]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=I.textures;for(let Y=0,J=k.length;Y<J;Y++){let pt=i.get(k[Y]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(I)}let N=0;function O(){N=0}function L(){return N}function B(I){N=I}function Z(){let I=N;return I>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function X(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function $(I,S){let k=i.get(I);if(I.isVideoTexture&&F(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let Y=I.image;if(Y===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(k,I,S);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function H(I,S){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,S);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function K(I,S){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function V(I,S){let k=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){mt(k,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let st={[bi]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},at={[sn]:n.NEAREST,[Dg]:n.NEAREST_MIPMAP_NEAREST,[tc]:n.NEAREST_MIPMAP_LINEAR,[Be]:n.LINEAR,[ah]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Ot={[Bg]:n.NEVER,[Gg]:n.ALWAYS,[zg]:n.LESS,[Xh]:n.LEQUAL,[kg]:n.EQUAL,[Yh]:n.GEQUAL,[Hg]:n.GREATER,[Vg]:n.NOTEQUAL};function it(I,S){if(S.type===Qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Be||S.magFilter===ah||S.magFilter===tc||S.magFilter===Xi||S.minFilter===Be||S.minFilter===ah||S.minFilter===tc||S.minFilter===Xi)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,st[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,at[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==tc&&S.minFilter!==Xi||S.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function rt(I,S){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",R));let Y=S.source,J=d.get(Y);J===void 0&&(J={},d.set(Y,J));let pt=X(S);if(pt!==I.__cacheKey){J[pt]===void 0&&(J[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[pt].usedTimes++;let xt=J[I.__cacheKey];xt!==void 0&&(J[I.__cacheKey].usedTimes--,xt.usedTimes===0&&C(S)),I.__cacheKey=pt,I.__webglTexture=J[pt].texture}return k}function z(I,S,k){return Math.floor(Math.floor(I/k)/S)}function q(I,S,k,Y){let pt=I.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,Y,S.data);else{pt.sort((Bt,Mt)=>Bt.start-Mt.start);let xt=0;for(let Bt=1;Bt<pt.length;Bt++){let Mt=pt[xt],yt=pt[Bt],zt=Mt.start+Mt.count,Xt=z(yt.start,S.width,4),ee=z(Mt.start,S.width,4);yt.start<=zt+1&&Xt===ee&&z(yt.start+yt.count-1,S.width,4)===Xt?Mt.count=Math.max(Mt.count,yt.start+yt.count-Mt.start):(++xt,pt[xt]=yt)}pt.length=xt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Bt=0,Mt=pt.length;Bt<Mt;Bt++){let yt=pt[Bt],zt=Math.floor(yt.start/4),Xt=Math.ceil(yt.count/4),ee=zt%S.width,U=Math.floor(zt/S.width),vt=Xt,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,ee,U,vt,et,k,Y,S.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function ht(I,S,k){let Y=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=n.TEXTURE_3D);let J=rt(I,S),pt=S.source;e.bindTexture(Y,I.__webglTexture,n.TEXTURE0+k);let xt=i.get(pt);if(pt.version!==xt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let et=re.getPrimaries(re.workingColorSpace),St=S.colorSpace===ni?null:re.getPrimaries(S.colorSpace),Rt=S.colorSpace===ni||et===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=p(S.image,!1,s.maxTextureSize);nt=gn(S,nt);let _t=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),Mt=M(S.internalFormat,_t,Bt,S.normalized,S.colorSpace,S.isVideoTexture);it(Y,S);let yt,zt=S.mipmaps,Xt=S.isVideoTexture!==!0,ee=xt.__version===void 0||J===!0,U=pt.dataReady,vt=b(S,nt);if(S.isDepthTexture)Mt=E(S.format===js,S.type),ee&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Mt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Mt,nt.width,nt.height,0,_t,Bt,null));else if(S.isDataTexture)if(zt.length>0){Xt&&ee&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,zt[0].width,zt[0].height);for(let et=0,St=zt.length;et<St;et++)yt=zt[et],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,_t,Bt,yt.data):e.texImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,_t,Bt,yt.data);S.generateMipmaps=!1}else Xt?(ee&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,nt.width,nt.height),U&&q(S,nt,_t,Bt)):e.texImage2D(n.TEXTURE_2D,0,Mt,nt.width,nt.height,0,_t,Bt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Mt,zt[0].width,zt[0].height,nt.depth);for(let et=0,St=zt.length;et<St;et++)if(yt=zt[et],S.format!==ei)if(_t!==null)if(Xt){if(U)if(S.layerUpdates.size>0){let Rt=Qd(yt.width,yt.height,S.format,S.type);for(let ot of S.layerUpdates){let Vt=yt.data.subarray(ot*Rt/yt.data.BYTES_PER_ELEMENT,(ot+1)*Rt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,ot,yt.width,yt.height,1,_t,Vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,yt.width,yt.height,nt.depth,_t,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Mt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,yt.width,yt.height,nt.depth,_t,Bt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Mt,yt.width,yt.height,nt.depth,0,_t,Bt,yt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Xt&&ee&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,zt[0].width,zt[0].height);for(let et=0,St=zt.length;et<St;et++)yt=zt[et],S.format!==ei?_t!==null?Xt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,yt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,_t,Bt,yt.data):e.texImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,_t,Bt,yt.data)}else if(S.isDataArrayTexture)if(Xt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Mt,nt.width,nt.height,nt.depth),U)if(S.layerUpdates.size>0){let et=Qd(nt.width,nt.height,S.format,S.type);for(let St of S.layerUpdates){let Rt=nt.data.subarray(St*et/nt.data.BYTES_PER_ELEMENT,(St+1)*et/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,nt.width,nt.height,1,_t,Bt,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Bt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,nt.width,nt.height,nt.depth,0,_t,Bt,nt.data);else if(S.isData3DTexture)Xt?(ee&&e.texStorage3D(n.TEXTURE_3D,vt,Mt,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Bt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,nt.width,nt.height,nt.depth,0,_t,Bt,nt.data);else if(S.isFramebufferTexture){if(ee)if(Xt)e.texStorage2D(n.TEXTURE_2D,vt,Mt,nt.width,nt.height);else{let et=nt.width,St=nt.height;for(let Rt=0;Rt<vt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Mt,et,St,0,_t,Bt,null),et>>=1,St>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let et=n.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),nt.parentNode!==et){et.appendChild(nt),f.add(S),et.onpaint=St=>{let Rt=St.changedElements;for(let ot of f)Rt.includes(ot.image)&&(ot.needsUpdate=!0)},et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let Rt=n.RGBA,ot=n.RGBA,Vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Rt,ot,Vt,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Xt&&ee){let et=ge(zt[0]);e.texStorage2D(n.TEXTURE_2D,vt,Mt,et.width,et.height)}for(let et=0,St=zt.length;et<St;et++)yt=zt[et],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,_t,Bt,yt):e.texImage2D(n.TEXTURE_2D,et,Mt,_t,Bt,yt);S.generateMipmaps=!1}else if(Xt){if(ee){let et=ge(nt);e.texStorage2D(n.TEXTURE_2D,vt,Mt,et.width,et.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Bt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Mt,_t,Bt,nt);m(S)&&_(Y),xt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function mt(I,S,k){if(S.image.length!==6)return;let Y=rt(I,S),J=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let pt=i.get(J);if(J.version!==pt.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);let xt=re.getPrimaries(re.workingColorSpace),Q=S.colorSpace===ni?null:re.getPrimaries(S.colorSpace),nt=S.colorSpace===ni||xt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!_t&&!Bt?Mt[ot]=p(S.image[ot],!0,s.maxCubemapSize):Mt[ot]=Bt?S.image[ot].image:S.image[ot],Mt[ot]=gn(S,Mt[ot]);let yt=Mt[0],zt=r.convert(S.format,S.colorSpace),Xt=r.convert(S.type),ee=M(S.internalFormat,zt,Xt,S.normalized,S.colorSpace),U=S.isVideoTexture!==!0,vt=pt.__version===void 0||Y===!0,et=J.dataReady,St=b(S,yt);it(n.TEXTURE_CUBE_MAP,S);let Rt;if(_t){U&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,ee,yt.width,yt.height);for(let ot=0;ot<6;ot++){Rt=Mt[ot].mipmaps;for(let Vt=0;Vt<Rt.length;Vt++){let Ut=Rt[Vt];S.format!==ei?zt!==null?U?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Ut.width,Ut.height,zt,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,ee,Ut.width,Ut.height,0,Ut.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Ut.width,Ut.height,zt,Xt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,ee,Ut.width,Ut.height,0,zt,Xt,Ut.data)}}}else{if(Rt=S.mipmaps,U&&vt){Rt.length>0&&St++;let ot=ge(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,ee,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Bt){U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,zt,Xt,Mt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,Mt[ot].width,Mt[ot].height,0,zt,Xt,Mt[ot].data);for(let Vt=0;Vt<Rt.length;Vt++){let Te=Rt[Vt].image[ot].image;U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,Te.width,Te.height,zt,Xt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,ee,Te.width,Te.height,0,zt,Xt,Te.data)}}else{U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Xt,Mt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,zt,Xt,Mt[ot]);for(let Vt=0;Vt<Rt.length;Vt++){let Ut=Rt[Vt];U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,zt,Xt,Ut.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,ee,zt,Xt,Ut.image[ot])}}}m(S)&&_(n.TEXTURE_CUBE_MAP),pt.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ut(I,S,k,Y,J,pt){let xt=r.convert(k.format,k.colorSpace),Q=r.convert(k.type),nt=M(k.internalFormat,xt,Q,k.normalized,k.colorSpace),_t=i.get(S),Bt=i.get(k);if(Bt.__renderTarget=S,!_t.__hasExternalTextures){let Mt=Math.max(1,S.width>>pt),yt=Math.max(1,S.height>>pt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,pt,nt,Mt,yt,S.depth,0,xt,Q,null):e.texImage2D(J,pt,nt,Mt,yt,0,xt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,J,Bt.__webglTexture,0,Re(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,J,Bt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(I,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let Y=S.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,pt=E(S.stencilBuffer,J),xt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Le(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(S),pt,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(S),pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,I)}else{let Y=S.textures;for(let J=0;J<Y.length;J++){let pt=Y[J],xt=r.convert(pt.format,pt.colorSpace),Q=r.convert(pt.type),nt=M(pt.internalFormat,xt,Q,pt.normalized,pt.colorSpace);Le(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(S),nt,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(I,S,k){let Y=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(S.depthTexture);if(J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y){if(J.__webglInit===void 0&&(J.__webglInit=!0,S.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),it(n.TEXTURE_CUBE_MAP,S.depthTexture);let _t=r.convert(S.depthTexture.format),Bt=r.convert(S.depthTexture.type),Mt;S.depthTexture.format===Hi?Mt=n.DEPTH_COMPONENT24:S.depthTexture.format===js&&(Mt=n.DEPTH24_STENCIL8);for(let yt=0;yt<6;yt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Mt,S.width,S.height,0,_t,Bt,null)}}else $(S.depthTexture,0);let pt=J.__webglTexture,xt=Re(S),Q=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,nt=S.depthTexture.format===js?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Hi)Le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,Q,pt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,nt,Q,pt,0);else if(S.depthTexture.format===js)Le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,Q,pt,0,xt):n.framebufferTexture2D(n.FRAMEBUFFER,nt,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(I){let S=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Y}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)ue(S.__webglFramebuffer[Y],I,Y);else{let Y=I.texture.mipmaps;Y&&Y.length>0?ue(S.__webglFramebuffer[0],I,0):ue(S.__webglFramebuffer,I,0)}else if(k){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=n.createRenderbuffer(),Lt(S.__webglDepthbuffer[Y],I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,pt)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Lt(S.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(I,S,k){let Y=i.get(I);S!==void 0&&ut(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&qt(I)}function ae(I){let S=I.texture,k=i.get(I),Y=i.get(S);I.addEventListener("dispose",y);let J=I.textures,pt=I.isWebGLCubeRenderTarget===!0,xt=J.length>1;if(xt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=S.version,o.memory.textures++),pt){k.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[Q]=[];for(let nt=0;nt<S.mipmaps.length;nt++)k.__webglFramebuffer[Q][nt]=n.createFramebuffer()}else k.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)k.__webglFramebuffer[Q]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(xt)for(let Q=0,nt=J.length;Q<nt;Q++){let _t=i.get(J[Q]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Le(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Q=0;Q<J.length;Q++){let nt=J[Q];k.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Q]);let _t=r.convert(nt.format,nt.colorSpace),Bt=r.convert(nt.type),Mt=M(nt.internalFormat,_t,Bt,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),yt=Re(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Mt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,k.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),it(n.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps&&S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ut(k.__webglFramebuffer[Q][nt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else ut(k.__webglFramebuffer[Q],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);m(S)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let Q=0,nt=J.length;Q<nt;Q++){let _t=J[Q],Bt=i.get(_t),Mt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Bt.__webglTexture),it(Mt,_t),ut(k.__webglFramebuffer,I,_t,n.COLOR_ATTACHMENT0+Q,Mt,0),m(_t)&&_(Mt)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,Y.__webglTexture),it(Q,S),S.mipmaps&&S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ut(k.__webglFramebuffer[nt],I,S,n.COLOR_ATTACHMENT0,Q,nt);else ut(k.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,Q,0);m(S)&&_(Q),e.unbindTexture()}I.depthBuffer&&qt(I)}function jt(I){let S=I.textures;for(let k=0,Y=S.length;k<Y;k++){let J=S[k];if(m(J)){let pt=T(I),xt=i.get(J).__webglTexture;e.bindTexture(pt,xt),_(pt),e.unbindTexture()}}}let Se=[],Ge=[];function un(I){if(I.samples>0){if(Le(I)===!1){let S=I.textures,k=I.width,Y=I.height,J=n.COLOR_BUFFER_BIT,pt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(I),Q=S.length>1;if(Q)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let nt=I.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let Bt=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,J,n.NEAREST),c===!0&&(Se.length=0,Ge.length=0,Se.push(n.COLOR_ATTACHMENT0+_t),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(Se.push(pt),Ge.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let Bt=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Re(I){return Math.min(s.maxSamples,I.samples)}function Le(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function F(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function gn(I,S){let k=I.colorSpace,Y=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Pa&&k!==ni&&(re.getTransfer(k)===pe?(Y!==ei||J!==Mn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",k)),S}function ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=O,this.getTextureUnits=L,this.setTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=te,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Le,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function vR(n,t){function e(i,s=ni){let r,o=re.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kd)return n.BYTE;if(i===Hd)return n.SHORT;if(i===Ro)return n.UNSIGNED_SHORT;if(i===ch)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Wd)return n.ALPHA;if(i===Xd)return n.RGB;if(i===ei)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Io)return n.RED;if(i===uh)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===ec||i===nc||i===ic||i===sc)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ph||i===mh||i===gh||i===xh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_h||i===yh||i===vh||i===Sh||i===Mh||i===rc||i===bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_h||i===yh)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sh)return r.COMPRESSED_R11_EAC;if(i===Mh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rc)return r.COMPRESSED_RG11_EAC;if(i===bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===wh||i===Th||i===Ah||i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===Nh||i===Dh||i===Oh||i===Uh||i===Fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ch)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bh||i===zh||i===kh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bh)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Vh||i===oc||i===Gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var SR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MR=`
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

}`,dp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ze({vertexShader:SR,fragmentShader:MR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pp=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new dp,m={},_=e.getContextAttributes(),T=null,M=null,E=[],b=[],R=new gt,y=null,A=null,C=new vn;C.viewport=new ce;let P=new vn;P.viewport=new ce;let N=[C,P],O=new nh,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let q=E[z];return q===void 0&&(q=new vo,E[z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(z){let q=E[z];return q===void 0&&(q=new vo,E[z]=q),q.getGripSpace()},this.getHand=function(z){let q=E[z];return q===void 0&&(q=new vo,E[z]=q),q.getHandSpace()};function Z(z){let q=b.indexOf(z.inputSource);if(q===-1)return;let ht=E[q];ht!==void 0&&(ht.update(z.inputSource,z.frame,l||o),ht.dispatchEvent({type:z.type,data:z.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let z=0;z<E.length;z++){let q=b[z];q!==null&&(b[z]=null,E[z].disconnect(q))}L=null,B=null,p.reset();for(let z in m)delete m[z];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,M=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),A!==null){let z=A.camera;z.fov=A.fov,z.zoom=A.zoom,z.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,mt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=_.stencil?js:Hi,mt=_.stencil?Co:Ci);let Lt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Bn(u.textureWidth,u.textureHeight,{format:ei,type:Mn,depthTexture:new Hs(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(z){for(let q=0;q<z.removed.length;q++){let ht=z.removed[q],mt=b.indexOf(ht);mt>=0&&(b[mt]=null,E[mt].disconnect(ht))}for(let q=0;q<z.added.length;q++){let ht=z.added[q],mt=b.indexOf(ht);if(mt===-1){for(let Lt=0;Lt<E.length;Lt++)if(Lt>=b.length){b.push(ht),mt=Lt;break}else if(b[Lt]===null){b[Lt]=ht,mt=Lt;break}if(mt===-1)break}let ut=E[mt];ut&&ut.connect(ht)}}let H=new v,K=new v;function V(z,q,ht){H.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(ht.matrixWorld);let mt=H.distanceTo(K),ut=q.projectionMatrix.elements,Lt=ht.projectionMatrix.elements,ue=ut[14]/(ut[10]-1),qt=ut[14]/(ut[10]+1),te=(ut[9]+1)/ut[5],ae=(ut[9]-1)/ut[5],jt=(ut[8]-1)/ut[0],Se=(Lt[8]+1)/Lt[0],Ge=ue*jt,un=ue*Se,Re=mt/(-jt+Se),Le=Re*-jt;if(q.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Le),z.translateZ(Re),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ut[10]===-1)z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let F=ue+Re,gn=qt+Re,ge=Ge-Le,I=un+(mt-Le),S=te*qt/gn*F,k=ae*qt/gn*F;z.projectionMatrix.makePerspective(ge,I,S,k,F,gn),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function st(z,q){q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let q=z.near,ht=z.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),O.near=P.near=C.near=q,O.far=P.far=C.far=ht,(L!==O.near||B!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,B=O.far),O.layers.mask=z.layers.mask|6,C.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;let mt=z.parent,ut=O.cameras;st(O,mt);for(let Lt=0;Lt<ut.length;Lt++)st(ut[Lt],mt);ut.length===2?V(O,C,P):O.projectionMatrix.copy(C.projectionMatrix),A===null&&z.isPerspectiveCamera&&(A={camera:z,fov:z.fov,zoom:z.zoom}),at(z,O,mt)};function at(z,q,ht){ht===null?z.matrix.copy(q.matrixWorld):(z.matrix.copy(ht.matrixWorld),z.matrix.invert(),z.matrix.multiply(q.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=go*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(z){return m[z]};let Ot=null;function it(z,q){if(h=q.getViewerPose(l||o),g=q,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let mt=!1;ht.length!==O.cameras.length&&(O.cameras.length=0,mt=!0);for(let qt=0;qt<ht.length;qt++){let te=ht[qt],ae=null;if(d!==null)ae=d.getViewport(te);else{let Se=f.getViewSubImage(u,te);ae=Se.viewport,qt===0&&(t.setRenderTargetTextures(M,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(M))}let jt=N[qt];jt===void 0&&(jt=new vn,jt.layers.enable(qt),jt.viewport=new ce,N[qt]=jt),jt.matrix.fromArray(te.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(te.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ae.x,ae.y,ae.width,ae.height),qt===0&&(O.matrix.copy(jt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),mt===!0&&O.cameras.push(jt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let qt=f.getDepthInformation(ht[0]);qt&&qt.isValid&&qt.texture&&p.init(qt,s.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let qt=0;qt<ht.length;qt++){let te=ht[qt].camera;if(te){let ae=m[te];ae||(ae=new Va,m[te]=ae);let jt=f.getCameraImage(te);ae.sourceTexture=jt}}}}for(let ht=0;ht<E.length;ht++){let mt=b[ht],ut=E[ht];mt!==null&&ut!==void 0&&ut.update(mt,q,l||o)}Ot&&Ot(z,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let rt=new vx;rt.setAnimationLoop(it),this.setAnimationLoop=function(z){Ot=z},this.dispose=function(){}}},bR=new wt,Tx=new Zt;Tx.set(-1,0,0,0,1,0,0,0,1);function ER(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Kd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,M=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(bR.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tx),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wR(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let b=E.program;i.uniformBlockBinding(M,b)}function l(M,E){let b=s[M.id];b===void 0&&(p(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",_));let R=E.program;i.updateUBOMapping(M,R);let y=t.render.frame;r[M.id]!==y&&(u(M),r[M.id]=y)}function h(M){let E=f();M.__bindingPointIndex=E;let b=n.createBuffer(),R=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let E=s[M.id],b=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,A=b.length;y<A;y++){let C=b[y];if(Array.isArray(C))for(let P=0,N=C.length;P<N;P++)d(C[P],y,P,R);else d(C,y,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,E,b,R){if(x(M,E,b,R)===!0){let y=M.__offset,A=M.value;if(Array.isArray(A)){let C=0;for(let P=0;P<A.length;P++){let N=A[P],O=m(N);g(N,M.__data,C),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function g(M,E,b){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,b)}function x(M,E,b,R){let y=M.value,A=E+"_"+b;if(R[A]===void 0)return typeof y=="number"||typeof y=="boolean"?R[A]=y:ArrayBuffer.isView(y)?R[A]=y.slice():R[A]=y.clone(),!0;{let C=R[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(M){let E=M.uniforms,b=0,R=16;for(let A=0,C=E.length;A<C;A++){let P=Array.isArray(E[A])?E[A]:[E[A]];for(let N=0,O=P.length;N<O;N++){let L=P[N],B=Array.isArray(L.value)?L.value:[L.value];for(let Z=0,X=B.length;Z<X;Z++){let $=B[Z],H=m($),K=b%R,V=K%H.boundary,st=K+V;b+=V,st!==0&&R-st<H.storage&&(b+=R-st),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=H.storage}}}let y=b%R;return y>0&&(b+=R-y),M.__size=b,M.__cache={},this}function m(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),E}function _(M){let E=M.target;E.removeEventListener("dispose",_);let b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function T(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:T}}var TR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function AR(){return qi===null&&(qi=new Vi(TR,16,16,Yi,ti),qi.name="DFG_LUT",qi.minFilter=Be,qi.magFilter=Be,qi.wrapS=li,qi.wrapT=li,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var $h=class{constructor(t={}){let{canvas:e=Xg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=d,p=new Set([dh,fh,uh]),m=new Set([Mn,Ci,Ro,Co,lh,hh]),_=new Uint32Array(4),T=new Int32Array(4),M=new v,E=null,b=null,R=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,N=null,O=null,L=null,B=null;this._outputColorSpace=De;let Z=0,X=0,$=null,H=-1,K=null,V=new ce,st=new ce,at=null,Ot=new tt(0),it=0,rt=e.width,z=e.height,q=1,ht=null,mt=null,ut=new ce(0,0,rt,z),Lt=new ce(0,0,rt,z),ue=!1,qt=new Mo,te=!1,ae=!1,jt=new wt,Se=new v,Ge=new ce,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Le(){return $===null?q:1}let F=i;function gn(w,D){return e.getContext(w,D)}let ge,I,S,k,Y,J,pt,xt,Q,nt,_t,Bt,Mt,yt,zt,Xt,ee,U,vt,et,St,Rt,ot;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",_i,!1),F===null){let D="webgl2";if(F=gn(D,w),F===null)throw gn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",_i,!1),Yt("WebGLRenderer: "+w.message),w}function Vt(){ge=new DT(F),ge.init(),St=new vR(F,ge),I=new ET(F,ge,t,St),S=new _R(F,ge),I.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),O=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),k=new FT(F),Y=new sR,J=new yR(F,ge,S,Y,I,St,k),pt=new NT(C),xt=new zb(F),Rt=new MT(F,xt),Q=new OT(F,xt,k,Rt),nt=new zT(F,Q,xt,Rt,k),U=new BT(F,I,J),zt=new wT(Y),_t=new iR(C,pt,ge,I,Rt,zt),Bt=new ER(C,Y),Mt=new oR,yt=new fR(ge),ee=new ST(C,pt,S,nt,g,c),Xt=new xR(C,nt,I),ot=new wR(F,k,I,S),vt=new bT(F,ge,k),et=new UT(F,ge,k),k.programs=_t.programs,C.capabilities=I,C.extensions=ge,C.properties=Y,C.renderLists=Mt,C.shadowMap=Xt,C.state=S,C.info=k}x!==Mn&&(A=new HT(x,e.width,e.height,a,s,r));let Ut=new pp(C,F);this.xr=Ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(rt,z,!1))},this.getSize=function(w){return w.set(rt,z)},this.setSize=function(w,D,j=!0){if(Ut.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=w,z=D,e.width=Math.floor(w*q),e.height=Math.floor(D*q),j===!0&&(e.style.width=w+"px",e.style.height=D+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(rt*q,z*q).floor()},this.setDrawingBufferSize=function(w,D,j){rt=w,z=D,q=j,e.width=Math.floor(w*j),e.height=Math.floor(D*j),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===Mn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,D,j,G){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,D,j,G),S.viewport(V.copy(ut).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Lt)},this.setScissor=function(w,D,j,G){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,D,j,G),S.scissor(st.copy(Lt).multiplyScalar(q).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){S.setScissorTest(ue=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,j=!0){let G=0;if(w){let W=!1;if($!==null){let Tt=$.texture.format;W=p.has(Tt)}if(W){let Tt=$.texture.type,It=m.has(Tt),Et=ee.getClearColor(),Nt=ee.getClearAlpha(),Ft=Et.r,ie=Et.g,se=Et.b;It?(_[0]=Ft,_[1]=ie,_[2]=se,_[3]=Nt,F.clearBufferuiv(F.COLOR,0,_)):(T[0]=Ft,T[1]=ie,T[2]=se,T[3]=Nt,F.clearBufferiv(F.COLOR,0,T))}else G|=F.COLOR_BUFFER_BIT}D&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",_i,!1),ee.dispose(),Mt.dispose(),yt.dispose(),Y.dispose(),pt.dispose(),nt.dispose(),Rt.dispose(),ot.dispose(),_t.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",Mm),Ut.removeEventListener("sessionend",bm),or.stop()};function Te(w){w.preventDefault(),qd("WebGLRenderer: Context Lost."),P=!0}function fe(){qd("WebGLRenderer: Context Restored."),P=!1;let w=k.autoReset,D=Xt.enabled,j=Xt.autoUpdate,G=Xt.needsUpdate,W=Xt.type;Vt(),k.autoReset=w,Xt.enabled=D,Xt.autoUpdate=j,Xt.needsUpdate=G,Xt.type=W}function _i(w){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bi(w){let D=w.target;D.removeEventListener("dispose",Bi),SM(D)}function SM(w){MM(w),Y.remove(w)}function MM(w){let D=Y.get(w).programs;D!==void 0&&(D.forEach(function(j){_t.releaseProgram(j)}),w.isShaderMaterial&&_t.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,j,G,W,Tt){D===null&&(D=un);let It=W.isMesh&&W.matrixWorld.determinantAffine()<0,Et=wM(w,D,j,G,W);S.setMaterial(G,It);let Nt=j.index,Ft=1;if(G.wireframe===!0){if(Nt=Q.getWireframeAttribute(j),Nt===void 0)return;Ft=2}let ie=j.drawRange,se=j.attributes.position,Dt=ie.start*Ft,de=(ie.start+ie.count)*Ft;Tt!==null&&(Dt=Math.max(Dt,Tt.start*Ft),de=Math.min(de,(Tt.start+Tt.count)*Ft)),Nt!==null?(Dt=Math.max(Dt,0),de=Math.min(de,Nt.count)):se!=null&&(Dt=Math.max(Dt,0),de=Math.min(de,se.count));let We=de-Dt;if(We<0||We===1/0)return;Rt.setup(W,G,Et,j,Nt);let Ce,be=vt;if(Nt!==null&&(Ce=xt.get(Nt),be=et,be.setIndex(Ce)),W.isMesh)G.wireframe===!0?(S.setLineWidth(G.wireframeLinewidth*Le()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(W.isLine){let xn=G.linewidth;xn===void 0&&(xn=1),S.setLineWidth(xn*Le()),W.isLineSegments?be.setMode(F.LINES):W.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else W.isPoints?be.setMode(F.POINTS):W.isSprite&&be.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))be.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let xn=W._multiDrawStarts,Ct=W._multiDrawCounts,Cn=W._multiDrawCount,he=Nt?xt.get(Nt).bytesPerElement:1,ai=Y.get(G).currentProgram.getUniforms();for(let zi=0;zi<Cn;zi++)ai.setValue(F,"_gl_DrawID",zi),be.render(xn[zi]/he,Ct[zi])}else if(W.isInstancedMesh)be.renderInstances(Dt,We,W.count);else if(j.isInstancedBufferGeometry){let xn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ct=Math.min(j.instanceCount,xn);be.renderInstances(Dt,We,Ct)}else be.render(Dt,We)};function Sm(w,D,j,G){N!==null&&w.isNodeMaterial&&N.setObject(G,w),te===!0&&zt.setState(w,j,!1),w.transparent===!0&&w.side===ke&&w.forceSinglePass===!1?(w.side=Je,w.needsUpdate=!0,tl(w,D,G),w.side=Gi,w.needsUpdate=!0,tl(w,D,G),w.side=ke):tl(w,D,G)}this.compile=function(w,D,j=null){j===null&&(j=w),N!==null&&N.renderStart(w,D,j),b=yt.get(j),b.init(D),y.push(b),j.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),w!==j&&w.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),ae=this.localClippingEnabled,te=zt.init(this.clippingPlanes,ae),te===!0&&zt.setGlobalState(this.clippingPlanes,D),N!==null&&Xt.render(b.state.shadowsArray,j,D);let G=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Tt=W.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){let Et=Tt[It];Sm(Et,j,D,W),G.add(Et)}else Sm(Tt,j,D,W),G.add(Tt)}),b=y.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(w,D,j=null){let G=this.compile(w,D,j);return new Promise(W=>{function Tt(){if(G.forEach(function(It){let Nt=Y.get(It).currentProgram;(Nt===void 0||Nt.isReady())&&G.delete(It)}),G.size===0){W(w);return}setTimeout(Tt,10)}ge.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Xf=null;function bM(w){Xf&&Xf(w)}function Mm(){or.stop()}function bm(){or.start()}let or=new vx;or.setAnimationLoop(bM),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(w){Xf=w,Ut.setAnimationLoop(w),w===null?or.stop():or.start()},Ut.addEventListener("sessionstart",Mm),Ut.addEventListener("sessionend",bm),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(w,D);let j=Ut.enabled===!0&&Ut.isPresenting===!0,G=A!==null&&($===null||j)&&A.begin(C,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(D),D=Ut.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,D,$),b=yt.get(w,y.length),b.init(D),b.state.textureUnits=J.getTextureUnits(),y.push(b),jt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),qt.setFromProjectionMatrix(jt,Mi,D.reversedDepth),ae=this.localClippingEnabled,te=zt.init(this.clippingPlanes,ae),E=Mt.get(w,R.length),E.init(),R.push(E),Ut.enabled===!0&&Ut.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&Yf(It,D,-1/0,C.sortObjects)}Yf(w,D,0,C.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(ht,mt),Re=Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1,Re&&ee.addToRenderList(E,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),te===!0&&zt.beginShadows();let W=b.state.shadowsArray;if(Xt.render(W,w,D),te===!0&&zt.endShadows(),(G&&A.hasRenderPass())===!1){let It=E.opaque,Et=E.transmissive;if(b.setupLights(),D.isArrayCamera){let Nt=D.cameras;if(Et.length>0)for(let Ft=0,ie=Nt.length;Ft<ie;Ft++){let se=Nt[Ft];wm(It,Et,w,se)}Re&&ee.render(w);for(let Ft=0,ie=Nt.length;Ft<ie;Ft++){let se=Nt[Ft];Em(E,w,se,se.viewport)}}else Et.length>0&&wm(It,Et,w,D),Re&&ee.render(w),Em(E,w,D)}$!==null&&X===0&&(J.updateMultisampleRenderTarget($),J.updateRenderTargetMipmap($)),G&&A.end(C),w.isScene===!0&&w.onAfterRender(C,w,D),Rt.resetDefaultState(),H=-1,K=null,y.pop(),y.length>0?(b=y[y.length-1],J.setTextureUnits(b.state.textureUnits),te===!0&&zt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,R.pop(),R.length>0?E=R[R.length-1]:E=null,N!==null&&N.renderEnd()};function Yf(w,D,j,G){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLightProbeGrid)b.pushLightProbeGrid(w);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(qt)){G&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(jt);let It=nt.update(w),Et=w.material;Et.visible&&E.push(w,It,Et,j,Ge.z,null,D)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(qt))){let It=nt.update(w),Et=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ge.copy(It.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(jt)),Array.isArray(Et)){let Nt=It.groups;for(let Ft=0,ie=Nt.length;Ft<ie;Ft++){let se=Nt[Ft],Dt=Et[se.materialIndex];Dt&&Dt.visible&&E.push(w,It,Dt,j,Ge.z,se,D)}}else Et.visible&&E.push(w,It,Et,j,Ge.z,null,D)}}let Tt=w.children;for(let It=0,Et=Tt.length;It<Et;It++)Yf(Tt[It],D,j,G)}function Em(w,D,j,G){let{opaque:W,transmissive:Tt,transparent:It}=w;b.setupLightsView(j),te===!0&&zt.setGlobalState(C.clippingPlanes,j),G&&S.viewport(V.copy(G)),W.length>0&&Qc(W,D,j),Tt.length>0&&Qc(Tt,D,j),It.length>0&&Qc(It,D,j),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function wm(w,D,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Dt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Bn(1,1,{generateMipmaps:!0,type:Dt?ti:Mn,minFilter:Xi,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let Tt=b.state.transmissionRenderTarget[G.id],It=G.viewport||V;Tt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Ft=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(Ot),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),Re&&ee.render(j);let ie=C.toneMapping;C.toneMapping=Ri;let se=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),te===!0&&zt.setGlobalState(C.clippingPlanes,G),Qc(w,j,G),J.updateMultisampleRenderTarget(Tt),J.updateRenderTargetMipmap(Tt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let de=0,We=D.length;de<We;de++){let Ce=D[de],{object:be,geometry:xn,material:Ct,group:Cn}=Ce;if(Ct.side===ke&&be.layers.test(G.layers)){let he=Ct.side;Ct.side=Je,Ct.needsUpdate=!0,Tm(be,j,G,xn,Ct,Cn),Ct.side=he,Ct.needsUpdate=!0,Dt=!0}}Dt===!0&&(J.updateMultisampleRenderTarget(Tt),J.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,Nt,Ft),C.setClearColor(Ot,it),se!==void 0&&(G.viewport=se),C.toneMapping=ie}function Qc(w,D,j){let G=D.isScene===!0?D.overrideMaterial:null;for(let W=0,Tt=w.length;W<Tt;W++){let It=w[W],{object:Et,geometry:Nt,group:Ft}=It,ie=It.material;ie.allowOverride===!0&&G!==null&&(ie=G),Et.layers.test(j.layers)&&Tm(Et,D,j,Nt,ie,Ft)}}function Tm(w,D,j,G,W,Tt){N!==null&&W.isNodeMaterial&&N.setObject(w,W),w.onBeforeRender(C,D,j,G,W,Tt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(C,D,j,G,w,Tt),W.transparent===!0&&W.side===ke&&W.forceSinglePass===!1?(W.side=Je,W.needsUpdate=!0,C.renderBufferDirect(j,D,G,W,w,Tt),W.side=Gi,W.needsUpdate=!0,C.renderBufferDirect(j,D,G,W,w,Tt),W.side=ke):C.renderBufferDirect(j,D,G,W,w,Tt),w.onAfterRender(C,D,j,G,W,Tt)}function tl(w,D,j){D.isScene!==!0&&(D=un);let G=Y.get(w),W=b.state.lights,Tt=b.state.shadowsArray,It=W.state.version,Et=_t.getParameters(w,W.state,Tt,D,j,b.state.lightProbeGridArray),Nt=_t.getProgramCacheKey(Et),Ft=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=pt.get(w.envMap||G.environment,ie),G.envMapRotation=G.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Bi),Ft=new Map,G.programs=Ft);let se=Ft.get(Nt);if(se!==void 0){if(G.currentProgram===se&&G.lightsStateVersion===It)return Rm(w,Et),se}else Et.uniforms=_t.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,j,Et),w.onBeforeCompile(Et,C),se=_t.acquireProgram(Et,Nt),Ft.set(Nt,se),G.uniforms=Et.uniforms;let Dt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=zt.uniform),Rm(w,Et),G.needsLights=AM(w),G.lightsStateVersion=It,G.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=se,G.uniformsList=null,se}function Am(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=No.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Rm(w,D){let j=Y.get(w);j.outputColorSpace=D.outputColorSpace,j.batching=D.batching,j.batchingColor=D.batchingColor,j.instancing=D.instancing,j.instancingColor=D.instancingColor,j.instancingMorph=D.instancingMorph,j.skinning=D.skinning,j.morphTargets=D.morphTargets,j.morphNormals=D.morphNormals,j.morphColors=D.morphColors,j.morphTargetsCount=D.morphTargetsCount,j.numClippingPlanes=D.numClippingPlanes,j.numIntersection=D.numClipIntersection,j.vertexAlphas=D.vertexAlphas,j.vertexTangents=D.vertexTangents,j.toneMapping=D.toneMapping}function EM(w,D){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;M.setFromMatrixPosition(D.matrixWorld);for(let j=0,G=w.length;j<G;j++){let W=w[j];if(W.texture!==null&&W.boundingBox.containsPoint(M))return W}return null}function wM(w,D,j,G,W){D.isScene!==!0&&(D=un),J.resetTextureUnits();let Tt=D.fog,It=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,Et=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:re.workingColorSpace,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ft=pt.get(G.envMap||It,Nt),ie=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,se=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,We=!!j.morphAttributes.color,Ce=Ri;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ce=C.toneMapping);let be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xn=be!==void 0?be.length:0,Ct=Y.get(G),Cn=b.state.lights;if(te===!0&&(ae===!0||w!==K)){let Ae=w===K&&G.id===H;zt.setState(G,w,Ae)}let he=!1;G.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Cn.state.version||Ct.outputColorSpace!==Et||W.isBatchedMesh&&Ct.batching===!1||!W.isBatchedMesh&&Ct.batching===!0||W.isBatchedMesh&&Ct.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ct.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ct.instancing===!1||!W.isInstancedMesh&&Ct.instancing===!0||W.isSkinnedMesh&&Ct.skinning===!1||!W.isSkinnedMesh&&Ct.skinning===!0||W.isInstancedMesh&&Ct.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ct.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ct.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ct.instancingMorph===!1&&W.morphTexture!==null||Ct.envMap!==Ft||G.fog===!0&&Ct.fog!==Tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==zt.numPlanes||Ct.numIntersection!==zt.numIntersection)||Ct.vertexAlphas!==ie||Ct.vertexTangents!==se||Ct.morphTargets!==Dt||Ct.morphNormals!==de||Ct.morphColors!==We||Ct.toneMapping!==Ce||Ct.morphTargetsCount!==xn||!!Ct.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(he=!0):(he=!0,Ct.__version=G.version);let ai=Ct.currentProgram;he===!0&&(ai=tl(G,D,W),N&&G.isNodeMaterial&&N.onUpdateProgram(G,ai,Ct));let zi=!1,Ls=!1,jr=!1,Me=ai.getUniforms(),He=Ct.uniforms;if(S.useProgram(ai.program)&&(zi=!0,Ls=!0,jr=!0),G.id!==H&&(H=G.id,Ls=!0),Ct.needsLights){let Ae=EM(b.state.lightProbeGridArray,W);Ct.lightProbeGrid!==Ae&&(Ct.lightProbeGrid=Ae,Ls=!0)}if(zi||K!==w){S.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",w.projectionMatrix),Me.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ds=Me.map.cameraPosition;Ds!==void 0&&Ds.setValue(F,Se.setFromMatrixPosition(w.matrixWorld)),I.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Me.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Ls=!0,jr=!0)}if(Ct.needsLights&&(Cn.state.sunShadowMap.length>0&&Me.setValue(F,"sunShadowMap",Cn.state.sunShadowMap,J),Cn.state.directionalShadowMap.length>0&&Me.setValue(F,"directionalShadowMap",Cn.state.directionalShadowMap,J),Cn.state.spotShadowMap.length>0&&Me.setValue(F,"spotShadowMap",Cn.state.spotShadowMap,J),Cn.state.pointShadowMap.length>0&&Me.setValue(F,"pointShadowMap",Cn.state.pointShadowMap,J)),W.isSkinnedMesh){Me.setOptional(F,W,"bindMatrix"),Me.setOptional(F,W,"bindMatrixInverse");let Ae=W.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),Me.setValue(F,"boneTexture",Ae.boneTexture,J))}W.isBatchedMesh&&(Me.setOptional(F,W,"batchingTexture"),Me.setValue(F,"batchingTexture",W._matricesTexture,J),Me.setOptional(F,W,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",W._indirectTexture,J),Me.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",W._colorsTexture,J));let Ns=j.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&U.update(W,j,ai),(Ls||Ct.receiveShadow!==W.receiveShadow)&&(Ct.receiveShadow=W.receiveShadow,Me.setValue(F,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(He.envMapIntensity.value=D.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=AR()),Ls){if(Me.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&TM(He,jr),Tt&&G.fog===!0&&Bt.refreshFogUniforms(He,Tt),Bt.refreshMaterialUniforms(He,G,q,z,b.state.transmissionRenderTarget[w.id]),Ct.needsLights&&Ct.lightProbeGrid){let Ae=Ct.lightProbeGrid;He.probesSH.value=Ae.texture,He.probesMin.value.copy(Ae.boundingBox.min),He.probesMax.value.copy(Ae.boundingBox.max),He.probesResolution.value.copy(Ae.resolution)}No.upload(F,Am(Ct),He,J)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(No.upload(F,Am(Ct),He,J),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Me.setValue(F,"center",W.center),Me.setValue(F,"modelViewMatrix",W.modelViewMatrix),Me.setValue(F,"normalMatrix",W.normalMatrix),Me.setValue(F,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Ae=G.uniformsGroups;for(let Ds=0,Zr=Ae.length;Ds<Zr;Ds++){let Im=Ae[Ds];ot.update(Im,ai),ot.bind(Im,ai)}}return ai}function TM(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function AM(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,D,j){let G=Y.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Y.get(w.texture).__webglTexture=D,Y.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let j=Y.get(w);j.__webglFramebuffer=D,j.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,j=0){$=w,Z=D,X=j;let G=null,W=!1,Tt=!1;if(w){let Et=Y.get(w);if(Et.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(F.FRAMEBUFFER,Et.__webglFramebuffer),V.copy(w.viewport),st.copy(w.scissor),at=w.scissorTest,S.viewport(V),S.scissor(st),S.setScissorTest(at),H=-1;return}else if(Et.__webglFramebuffer===void 0)J.setupRenderTarget(w);else if(Et.__hasExternalTextures)J.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(Et.__boundDepthTexture!==ie){if(ie!==null&&Y.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(w)}}let Nt=w.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Ft=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?G=Ft[D][j]:G=Ft[D],W=!0):w.samples>0&&J.useMultisampledRTT(w)===!1?G=Y.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[j]:G=Ft,V.copy(w.viewport),st.copy(w.scissor),at=w.scissorTest}else V.copy(ut).multiplyScalar(q).floor(),st.copy(Lt).multiplyScalar(q).floor(),at=ue;if(j!==0&&(G=O),S.bindFramebuffer(F.FRAMEBUFFER,G)&&S.drawBuffers(w,G),S.viewport(V),S.scissor(st),S.setScissorTest(at),W){let Et=Y.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Et.__webglTexture,j)}else if(Tt){let Et=D;for(let Nt=0;Nt<w.textures.length;Nt++){let Ft=Y.get(w.textures[Nt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Nt,Ft.__webglTexture,j,Et)}}else if(w!==null&&j!==0){let Et=Y.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,j)}H=-1};function Cm(w){let D=Y.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=I.textureFormatReadable(w.format),D.__typeReadable=I.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,j,G,W,Tt,It,Et=0){if(!(w&&w.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){S.bindFramebuffer(F.FRAMEBUFFER,Nt);try{let Ft=w.textures[Et],ie=Ft.format,se=Ft.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let Dt=Cm(Ft);if(Dt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-G&&j>=0&&j<=w.height-W&&F.readPixels(D,j,G,W,St.convert(ie),St.convert(se),Tt)}finally{let Ft=$!==null?Y.get($).__webglFramebuffer:null;S.bindFramebuffer(F.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,D,j,G,W,Tt,It,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt)if(D>=0&&D<=w.width-G&&j>=0&&j<=w.height-W){S.bindFramebuffer(F.FRAMEBUFFER,Nt);let Ft=w.textures[Et],ie=Ft.format,se=Ft.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let Dt=Cm(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(D,j,G,W,St.convert(ie),St.convert(se),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let We=$!==null?Y.get($).__webglFramebuffer:null;S.bindFramebuffer(F.FRAMEBUFFER,We);let Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qg(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(de),F.deleteSync(Ce),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,j=0){let G=Math.pow(2,-j),W=Math.floor(w.image.width*G),Tt=Math.floor(w.image.height*G),It=D!==null?D.x:0,Et=D!==null?D.y:0;J.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,It,Et,W,Tt),S.unbindTexture()},this.copyTextureToTexture=function(w,D,j=null,G=null,W=0,Tt=0){let It,Et,Nt,Ft,ie,se,Dt,de,We,Ce=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(j!==null)It=j.max.x-j.min.x,Et=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,ie=j.min.y,se=j.isBox3?j.min.z:0;else{let He=Math.pow(2,-W);It=Math.floor(Ce.width*He),Et=Math.floor(Ce.height*He),w.isDataArrayTexture?Nt=Ce.depth:w.isData3DTexture?Nt=Math.floor(Ce.depth*He):Nt=1,Ft=0,ie=0,se=0}G!==null?(Dt=G.x,de=G.y,We=G.z):(Dt=0,de=0,We=0);let be=St.convert(D.format),xn=St.convert(D.type),Ct;D.isData3DTexture?(J.setTexture3D(D,0),Ct=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(J.setTexture2DArray(D,0),Ct=F.TEXTURE_2D_ARRAY):(J.setTexture2D(D,0),Ct=F.TEXTURE_2D),S.activeTexture(F.TEXTURE0),S.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),S.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),S.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Cn=S.getParameter(F.UNPACK_ROW_LENGTH),he=S.getParameter(F.UNPACK_IMAGE_HEIGHT),ai=S.getParameter(F.UNPACK_SKIP_PIXELS),zi=S.getParameter(F.UNPACK_SKIP_ROWS),Ls=S.getParameter(F.UNPACK_SKIP_IMAGES);S.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),S.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),S.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),S.pixelStorei(F.UNPACK_SKIP_ROWS,ie),S.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let jr=w.isDataArrayTexture||w.isData3DTexture,Me=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let He=Y.get(w),Ns=Y.get(D),Ae=Y.get(He.__renderTarget),Ds=Y.get(Ns.__renderTarget);S.bindFramebuffer(F.READ_FRAMEBUFFER,Ae.__webglFramebuffer),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ds.__webglFramebuffer);for(let Zr=0;Zr<Nt;Zr++)jr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(w).__webglTexture,W,se+Zr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(D).__webglTexture,Tt,We+Zr)),F.blitFramebuffer(Ft,ie,It,Et,Dt,de,It,Et,F.DEPTH_BUFFER_BIT,F.NEAREST);S.bindFramebuffer(F.READ_FRAMEBUFFER,null),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Y.has(w)){let He=Y.get(w),Ns=Y.get(D);S.bindFramebuffer(F.READ_FRAMEBUFFER,L),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ae=0;Ae<Nt;Ae++)jr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,W,se+Ae):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,W),Me?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ns.__webglTexture,Tt,We+Ae):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ns.__webglTexture,Tt),W!==0?F.blitFramebuffer(Ft,ie,It,Et,Dt,de,It,Et,F.COLOR_BUFFER_BIT,F.NEAREST):Me?F.copyTexSubImage3D(Ct,Tt,Dt,de,We+Ae,Ft,ie,It,Et):F.copyTexSubImage2D(Ct,Tt,Dt,de,Ft,ie,It,Et);S.bindFramebuffer(F.READ_FRAMEBUFFER,null),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ct,Tt,Dt,de,We,It,Et,Nt,be,xn,Ce.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,Tt,Dt,de,We,It,Et,Nt,be,Ce.data):F.texSubImage3D(Ct,Tt,Dt,de,We,It,Et,Nt,be,xn,Ce):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,Dt,de,It,Et,be,xn,Ce.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,Dt,de,Ce.width,Ce.height,be,Ce.data):F.texSubImage2D(F.TEXTURE_2D,Tt,Dt,de,It,Et,be,xn,Ce);S.pixelStorei(F.UNPACK_ROW_LENGTH,Cn),S.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),S.pixelStorei(F.UNPACK_SKIP_PIXELS,ai),S.pixelStorei(F.UNPACK_SKIP_ROWS,zi),S.pixelStorei(F.UNPACK_SKIP_IMAGES,Ls),Tt===0&&D.generateMipmaps&&F.generateMipmap(Ct),S.unbindTexture()},this.initRenderTarget=function(w){Y.get(w).__webglFramebuffer===void 0&&J.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?J.setTextureCube(w,0):w.isData3DTexture?J.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?J.setTexture2DArray(w,0):J.setTexture2D(w,0),S.unbindTexture()},this.resetState=function(){Z=0,X=0,$=null,S.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ft=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),Zs=Object.freeze({flow:.22}),kn=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var Sr=(n,t)=>Object.freeze({size:n,offset:t}),hc=Object.freeze([{kind:"staghorn",sciName:"Acropora tortuosa",x:-1.6,z:-.55,scale:.95,tint:"blue",keepOut:.3,spread:Sr([.55,.3,.44],[.03,-.05,.04])},{kind:"staghorn",sciName:"Acropora yongei",x:0,z:-1.15,scale:.8,tint:"green",keepOut:.28,spread:Sr([.42,.26,.38],[-.02,-.06,.01])},{kind:"torch",sciName:"Euphyllia glabrescens",x:-1.76,z:.74,scale:.9,keepOut:.36,spread:Sr([.54,.31,.58],[.06,-.07,-.06])},{kind:"plate",sciName:"Montipora capricornis",x:1.82,z:.28,scale:.9,fromY:1.6,keepOut:.4,spread:Sr([.38,.17,.4],[.06,-.25,.07])},{kind:"brain",sciName:"Platygyra daedalea",x:1.32,z:1.5,scale:1,fromY:1,keepOut:.42,spread:Sr([.41,.15,.38],[0,-.28,0])},{kind:"toadstool",sciName:"Sarcophyton glaucum",x:-.22,z:-.38,scale:.72,keepOut:.3,spread:Sr([.38,.19,.37],[-.03,-.02,-.08])}]),Ax=Object.freeze([{x:-1.05,z:.36,fromY:1.1,color:16740270},{x:.62,z:.5,fromY:1.1,color:5234826},{x:1.35,z:.55,fromY:1,color:16754234},{x:-.5,z:.98,fromY:1,color:5814527},{x:-1.62,z:.1,fromY:1,color:13204479}]),Rx=Sr([.95,.27,.95],[0,-.17,0]),Ii=Object.freeze({y:4.2,z:-1.2,radius:.19,length:.34}),pn=Object.freeze({bottle:Object.freeze({x:1.15,z:1.2}),feeder:Object.freeze({x:-2,z:.5})});function Ks(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var Mr=(n,t,e)=>n+(t-n)*e,mp=n=>n*n*(3-2*n);function _e(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=mp(n-i),a=mp(t-s),c=mp(e-r);return Mr(Mr(Mr(Ks(i,s,r),Ks(i+1,s,r),o),Mr(Ks(i,s+1,r),Ks(i+1,s+1,r),o),a),Mr(Mr(Ks(i,s,r+1),Ks(i+1,s,r+1),o),Mr(Ks(i,s+1,r+1),Ks(i+1,s+1,r+1),o),a),c)}var RR=[[-1.4,.55,-.35,.72,.75,.85],[-1.55,1.45,-.5,.52,.75,.6],[-.8,2.2,-.4,.95,.27,.68],[-1.6,2.5,-.55,.4,.52,.42],[1.05,.5,-.2,1,.62,.9],[1.15,1.15,-.25,.68,.42,.62],[0,.62,-1.15,.5,.6,.4],[-.35,.36,.95,.4,.24,.3],[-1.75,.4,.75,.36,.3,.36]];function CR(n,t,e){let i=9;for(let[s,r,o,a,c,l]of RR){let h=(n-s)/a,f=(t-r)/c,u=(e-o)/l,d=Math.hypot(h,f,u),g=Math.hypot(h/a,f/c,u/l),x=g>1e-6?d*(d-1)/g:-.3,p=Math.max(0,1-Math.abs(i-x)/.2);i=Math.min(i,x)-p*p*.05}return i}function IR(n,t,e){let i=CR(n,t,e);return i<.7&&(i+=(_e(n*1.9,t*2.1,e*1.9)-.5)*.36+(_e(n*4.6+9,t*4.6,e*4.6)-.5)*.18+(_e(n*11,t*11+3,e*11)-.5)*.06),i}var tu=(()=>{let s={x:-2.346,y:-.06,z:-1.9130000000000003},r=new Float32Array(3536*54),o=(a,c,l)=>a+68*(c+52*l);for(let a=0;a<54;a++)for(let c=0;c<52;c++)for(let l=0;l<68;l++)r[o(l,c,a)]=IR(s.x+l*.069,s.y+c*.069,s.z+a*.069);return{cell:.069,nx:68,ny:52,nz:54,origin:s,values:r,index:o}})();function Jt(n,t,e){let{cell:i,nx:s,ny:r,nz:o,origin:a,values:c,index:l}=tu,h=Math.min(Math.max((n-a.x)/i,0),s-1.01),f=Math.min(Math.max((t-a.y)/i,0),r-1.01),u=Math.min(Math.max((e-a.z)/i,0),o-1.01),d=h|0,g=f|0,x=u|0,p=h-d,m=f-g,_=u-x,T=l(d,g,x),M=s,E=s*r,b=(R,y,A)=>R+(y-R)*A;return b(b(b(c[T],c[T+1],p),b(c[T+M],c[T+M+1],p),m),b(b(c[T+E],c[T+E+1],p),b(c[T+E+M],c[T+E+M+1],p),m),_)}function Pi(n,t,e,i){return i.set(Jt(n+.07,t,e)-Jt(n-.07,t,e),Jt(n,t+.07,e)-Jt(n,t-.07,e),Jt(n,t,e+.07)-Jt(n,t,e-.07)).normalize()}function on(n,t){return .34+(_e(n*.8+3,1,t*.8)-.5)*.18+(_e(n*2.4,5,t*2.4)-.5)*.05}var PR=3;function Ye(n,t,e=4){let i=on(n,t),s=e;for(let r=0;r<80&&s>i;r++){let o=Jt(n,s,t);if(o<.012)return Math.max(LR(n,s,t),i);s-=Math.max(o*.7,.012)}return i}function LR(n,t,e){for(let i=0;i<PR;i++){let s=Jt(n,t,e);if(s>=0)break;t-=s}return t}var ii=(()=>{let e=Ye(1.12,-.12);return Object.freeze({x:1.12,z:-.12,y:e,crownY:e+.5})})();var dt=Math.PI*2,At=(n,t,e)=>Math.min(Math.max(n,t),e),qe=n=>At(n,0,1),ct=(n,t,e)=>n+(t-n)*e,br=(n,t,e)=>Math.sqrt(n*n+t*t+e*e);function lt(n,t,e){let i=qe((e-n)/(t-n));return i*i*(3-2*i)}var Qt=(n,t)=>1-Math.exp(-n*t),Er=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function gp(n,t="seed"){let e=()=>{n[t]=n[t]+1831565813|0;let i=n[t];return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,s)=>i+e()*(s-i),pick:i=>i[Math.floor(e()*i.length)],chance:i=>e()<i}}function an(n){return gp({seed:n})}var NR=`
  vec2 reflectance(float r, float dotNV) {
    float lost = r * (0.425 + r * (-0.563 + 0.216 * r)
      + dotNV * (-1.038 + r * (3.108 - 0.648 * r) + dotNV * (0.106 - 0.935 * r)));
    float bias = exp2(0.273 + r * (-4.818 - 1.182 * r)
      + dotNV * (-9.98 + r * (47.038 + r * (-78.735 + 37.954 * r))
      + dotNV * r * (-56.831 + 60.624 * r)));
    return vec2(1.0 - lost - bias, bias);
  }
`,DR="uniform sampler2D dfgLUT;",OR=/texture2D\( dfgLUT, vec2\( ([\w.]+), (\w+) \) \)\.rg/g;for(let n of["lights_physical_pars_fragment","lights_fragment_begin"])Kt[n]=Kt[n].replace(DR,NR).replace(OR,"reflectance($1, $2)");var UR=Array.from({length:5},(n,t)=>{let e=Math.sqrt((t+.5)/5),i=t*2.399963229728653;return`vec2(${(Math.cos(i)*e).toFixed(6)}, ${(Math.sin(i)*e).toFixed(6)})`});Kt.shadowmap_pars_fragment=Kt.shadowmap_pars_fragment.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",`float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
    mat2 turn = mat2( cos( phi ), sin( phi ), - sin( phi ), cos( phi ) );`).replace(/vogelDiskSample\( (\d), 5, phi \)/g,(n,t)=>`turn * ${UR[t]}`);var wr={blending:ih,blendSrcAlpha:sh},eu=()=>new Sn({...wr,opacity:0,depthWrite:!1});function nu(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t.call(n,i,s),i.vertexShader=`#undef USE_SHADOWMAP
${i.vertexShader}`,i.fragmentShader=`#undef USE_SHADOWMAP
${i.fragmentShader}`},n.customProgramCacheKey=()=>`${e}:shadowless`,n}function FR(){let{nx:n,ny:t,nz:e,values:i}=tu,s=Uint16Array.from(i,Ua.toHalfFloat),r=new _o(s,n,t,e);return r.format=Io,r.type=ti,r.minFilter=Be,r.magFilter=Be,r.unpackAlignment=1,r.needsUpdate=!0,r}var{cell:Cx,nx:BR,ny:zR,nz:kR,origin:xp}=tu,Ix={uRockField:{value:FR()},uRockOrigin:{value:new v(xp.x,xp.y,xp.z)},uRockSize:{value:new v(BR,zR,kR).multiplyScalar(Cx)}},Px=`
  uniform highp sampler3D uRockField;
  uniform vec3 uRockOrigin, uRockSize;

  const float ROCK_SKIN = 0.006;
  const float FARTHEST = 0.08; // what is deeper in than this stays in: better hidden than torn

  float rockAt(vec3 p) {
    return texture(uRockField, (p - uRockOrigin + ${(Cx/2).toFixed(5)}) / uRockSize).r;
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
`;var Lx=`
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
`,Nx=`
  // The slow push and pull of the current. Neighbours feel almost the same
  // value, so soft things sway together instead of each on its own.
  vec3 current(vec3 p, float t) {
    float a = sin(t * 0.31 + p.x * 0.9 + p.z * 0.6);
    float b = sin(t * 0.23 - p.z * 1.1 + p.x * 0.4 + 1.7);
    float c = sin(t * 0.47 + p.y * 0.8 + p.x * 0.3 + 4.1);
    return vec3(a + 0.35 * c, 0.25 * b * c, b + 0.35 * a) * uFlow;
  }
`;var Zi={uTime:{value:0},uLight:{value:1},uFlow:{value:Zs.flow},uLevel:{value:ft.waterLevel},uTankMin:{value:new v(-ft.halfWidth,0,-ft.halfDepth)},uTankMax:{value:new v(ft.halfWidth,ft.waterLevel,ft.halfDepth)},uScatter:{value:new tt(880294)}},uc=`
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

  ${Lx}

  // Colour after its trip through water: red fades first, blue haze builds.
  vec3 seenThroughWater(vec3 color, vec3 point) {
    float path = waterPath(point);
    return color * exp(-path * vec3(0.060, 0.020, 0.012))
      + uScatter * uLight * (1.0 - exp(-path * 0.045));
  }

  ${Nx}
`,HR=`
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
`,Dx=`
  varying vec3 vWorld;
  varying float vFacingUp;
`,VR=(n,t)=>`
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
`,GR=`
  {
    float depth = max(uLevel - vWorld.y, 0.0);
    float ripple = caustics(vWorld.xz + vWorld.y * 0.25, uTime * 0.55);
    float exposed = smoothstep(-0.3, 0.6, vFacingUp) * smoothstep(0.0, 0.5, depth);
    reflectedLight.directDiffuse *=
      mix(1.0, 0.62 + ripple * 1.1, exposed) * exp(-depth * vec3(0.07, 0.025, 0.012));
  }
`;function Oo(n,t=n.length){let e=n.map(i=>new gt(...[i,0].flat()));for(;e.length<t;)e.push(new gt);return{uNoises:{value:e},uNoiseCount:{value:n.length}}}var WR=n=>`
  for (int i = 0; i < uNoiseCount; i++) {
    noises[i] = valueNoise((${n}) * uNoises[i].x + uNoises[i].y);
  }
`;function En(n,t={}){let{key:e="",uniforms:i={},vertexHead:s="",vertexNormal:r="",vertex:o="",keepInsideTank:a=!1,keepOutOfRock:c=!1,fragmentHead:l="",noisesAt:h="",noiseRoom:f=1,albedo:u="",normal:d="",emissive:g=""}=t,x=h?`uniform vec2 uNoises[${f}]; uniform int uNoiseCount; float noises[${f}];`:"",p=h?WR(h):"";return n.onBeforeCompile=m=>{Object.assign(m.uniforms,Zi,c?Ix:{},i);let _=c?Px:"";m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
${uc}${_}${Dx}${s}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${r}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${o}`).replace("#include <project_vertex>",VR(a,c)),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
${uc}${HR}${Dx}${x}${l}`).replace("#include <color_fragment>",`#include <color_fragment>
${p}${u}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${d}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${g}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${GR}`).replace("#include <opaque_fragment>",`outgoingLight = seenThroughWater(outgoingLight, vWorld);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`submerged:${e}:${a}:${c}`,n}var Ox=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function XR(){let{halfWidth:n,halfDepth:t,waterLevel:e}=ft,i=new ze({side:Je,transparent:!0,depthWrite:!1,uniforms:Zi,vertexShader:Ox,fragmentShader:`
      ${uc}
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
    `}),s=new Ht(new zn(1,1,1),i);return s.scale.set(n*2,e,t*2),s.position.y=e/2,s.renderOrder=-2,s}function YR(){let{halfWidth:n,halfDepth:t,waterLevel:e}=ft,i=new Pn(n*2,t*2).rotateX(-Math.PI/2),s=new ze({side:ke,transparent:!0,depthWrite:!1,uniforms:Zi,vertexShader:Ox,fragmentShader:`
      ${uc}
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
    `}),r=new Ht(i,s);return r.position.y=e,r.renderOrder=3,r}function qR(n=70){let{halfWidth:t,halfDepth:e,waterLevel:i}=ft,s=new Float32Array(n*3);for(let c=0;c<n;c++)s[c*3]=(Math.random()*2-1)*(t-.1),s[c*3+1]=Math.random()*(i-.3)+.2,s[c*3+2]=(Math.random()*2-1)*(e-.1);let r=new oe;r.setAttribute("position",new xe(s,3));let o=new ze({transparent:!0,depthWrite:!1,uniforms:Zi,vertexShader:`
      ${uc}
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
    `}),a=new ka(r,o);return a.frustumCulled=!1,a.renderOrder=2,a}function Ux(n){return n.add(XR(),YR(),qR()),{setTime(t){Zi.uTime.value=t},update(t){Zi.uTime.value+=t}}}var _p=`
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
`,fc=[],Bx=6;function je({glsl:n,noises:t={},declarations:e="",uniforms:i={},instanced:s=!1}){let r={id:fc.length,glsl:n,noises:t,declarations:e,uniforms:i,instanced:s};return fc.push(r),r}var Fx=n=>fc.map(t=>`#if${t.instanced?"":"n"}def INSTANCED_SURFACE
${n(t)}
#endif
`).join(""),jR=n=>Object.keys(n).map((t,e)=>`float ${t} = noises[${e}];`).join(" "),ZR=()=>({key:`surfaces-${fc.length}`,vertexHead:`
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
    ${_p}
    ${Fx(({declarations:n})=>n)}
  `,noisesAt:"vWorld",noiseRoom:Bx,albedo:`
    float glow = vGlow;
    float relief = 0.0;
    ${Fx(({id:n,noises:t,glsl:e})=>`if (uSurface == ${n}) {
${jR(t)}
${e}
}`)}
  `,normal:`
    normal = bumpNormal(normal, -vViewPosition, relief);
  `,emissive:`
    totalEmissiveRadiance += fluorescence(diffuseColor.rgb, glow * uFluorescence);
  `});function Ze(n,{fluorescence:t=.3,roughness:e=.8}={}){let i=new ui({vertexColors:!0,roughness:e,side:n.instanced?ke:Gi});return n.instanced&&(i.defines.INSTANCED_SURFACE=""),En(i,{...ZR(),uniforms:{...Object.assign({},...fc.map(({uniforms:s})=>s)),...Oo(Object.values(n.noises),Bx),uSurface:{value:n.id},uFluorescence:{value:t}}})}function yp(n){let{count:t}=n.attributes.position;for(let[e,i]of[["glow",1],["uv",2]])n.attributes[e]||n.setAttribute(e,new xe(new Float32Array(t*i),i))}function Uo(n,t){let{count:e}=n.attributes.position,i=new tt(t).toArray(),s=Float32Array.from({length:e*3},(r,o)=>i[o%3]);n.setAttribute("color",new xe(s,3))}var Sp=.46,dc=270,vp={radius:.9,height:.42},KR=2.39996,iu={column:11035738,stalk:10704463,bulb:15622013,tip:16762575};function $R(){let n=new hi(1,1,1,8,13,!0);n.translate(0,.5,0);let t=n.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,1-(1-t.getY(e))**1.8);return n}var JR=`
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
`,QR=`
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
`,t2=`
  vec3 flesh = mix(uStalk, uBulbColor, smoothstep(0.4, 0.8, vAlong));
  flesh = mix(flesh, uTipColor, smoothstep(0.91, 0.98, vAlong));
  // The pale band that rings a bubble tip.
  flesh = mix(flesh, vec3(1.0, 0.93, 0.9), smoothstep(0.035, 0.0, abs(vAlong - 0.83)) * 0.45 * vBulb);
  flesh *= 0.82 + 0.36 * valueNoise(vWorld * 38.0);
  diffuseColor.rgb = flesh;
`,e2=`
  float edge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
  totalEmissiveRadiance += diffuseColor.rgb * (0.1 + 0.16 * vAlong + 0.22 * edge) * uLight;
`;function n2(n){let t=an(7),e=new dn($R(),En(new $n({roughness:.4,clearcoat:.25}),{key:"anemone-tentacle",uniforms:n,keepInsideTank:!0,vertexHead:JR,vertex:QR,fragmentHead:`
        uniform vec3 uStalk, uBulbColor, uTipColor;
        varying float vAlong;
        varying float vBulb;
      `,albedo:t2,emissive:e2}),dc),i=new Float32Array(dc),s=new Float32Array(dc),r=new wt,o=new kt,a=new v,c=new v,l=new v,h=new v(0,1,0);for(let f=0;f<dc;f++){let u=Math.sqrt((f+.5)/dc),d=Sp*(.16+.84*u),g=f*KR;a.set(Math.cos(g)*d,.03-.07*u*u,Math.sin(g)*d),c.set(Math.cos(g)*u*1.1,1.05-.6*u,Math.sin(g)*u*1.1).normalize(),o.setFromUnitVectors(h,c);let x=.36+.22*u+t.range(0,.14),p=t.range(.026,.034);l.set(p,x,p),e.setMatrixAt(f,r.compose(a,o,l)),i[f]=t.range(0,dt),s[f]=t.range(.55,1)}return e.geometry.setAttribute("aPhase",new Ai(i,1)),e.geometry.setAttribute("aBulb",new Ai(s,1)),e.frustumCulled=!1,e}function i2(){let n=new Ht(new xs(1,20,5,0,dt,0,Math.PI/2),eu());return n.material.shadowSide=ke,n.scale.set(vp.radius,vp.height,vp.radius),n.castShadow=!0,n}var s2=je({noises:{mottle:30},glsl:`
    // Fine pale lines radiate across the disc from the mouth.
    float rays = 0.5 + 0.5 * sin(atan(vPatch.y, vPatch.x) * 46.0);
    diffuseColor.rgb *= 0.85 + 0.3 * mottle;
    diffuseColor.rgb *= 1.0 + 0.15 * rays * vGlow;
    glow = 1.0;
  `});function r2(){let n=[[.2,-.34],[.2,-.12],[.27,-.03],[Sp+.02,0],[Sp,.035],[.25,.045],[.09,.03],[.06,.05],[.03,.045],[0,.025]].map(([o,a])=>new gt(o,a)),t=new pr(n,40);Uo(t,iu.column);let{position:e,uv:i}=t.attributes,s=new Float32Array(e.count);for(let o=0;o<e.count;o++)i.setXY(o,e.getX(o),e.getZ(o)),s[o]=lt(-.02,.02,e.getY(o));t.setAttribute("glow",new xe(s,1));let r=new Ht(t,Ze(s2,{roughness:.5,fluorescence:.12}));return r.castShadow=!0,r.receiveShadow=!0,r}function zx(n){let t={uOpen:{value:1},uGuestA:{value:new ce(0,-9,0,.01)},uGuestB:{value:new ce(0,-9,0,.01)},uStalk:{value:new tt(iu.stalk)},uBulbColor:{value:new tt(iu.bulb)},uTipColor:{value:new tt(iu.tip)}},e=new le;e.add(r2(),n2(t),i2()),e.position.set(ii.x,ii.y+.1,ii.z),n.add(e);let i=[t.uGuestA.value,t.uGuestB.value];return{object:e,named:{sciName:"Entacmaea quadricolor",position:new v(ii.x,ii.y+.4,ii.z),radius:.85},update(s,r){let o=t.uOpen;o.value+=(r.anemone.openness-o.value)*Qt(.6,s),e.scale.setScalar(.9+.1*o.value);let a=0;for(let c of r.animals){if(c.species!=="clown"||a>=i.length)continue;let{x:l,y:h,z:f}=c.view.position;i[a++].set(l,h,f,.12+c.length*.28)}}}}function Hx(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new oe,l=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=kx(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let g=kx(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function kx(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new xe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let x=h.getComponent(u,g);a.setComponent(u+f,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Ki(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0}),e}var Vx=`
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
`,o2=`
  {
    vec3 mirrored = mix(reflect(-geometryViewDir, geometryNormal), geometryNormal, pow2(material.roughness));
    radiance += roomLight(inverseTransformDirection(mirrored, viewMatrix), material.roughness) * uReflection;
    iblIrradiance += roomLight(inverseTransformDirection(geometryNormal, viewMatrix), 1.0) * PI * 1.4 * uReflection;
  }
`,Gx=new Vi(new Uint8Array([255,255,255,255]),1,1);Gx.needsUpdate=!0;function wn({color:n=16777215,picture:t=Gx,roughness:e,metalness:i=0,reflection:s=0,opacity:r=1}){let o=new ui({color:n,map:t,roughness:e,metalness:i,...r<1?{opacity:r,transparent:!0}:wr});return o.onBeforeCompile=a=>{a.uniforms.uReflection={value:s},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${Vx}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${o2}`)},o.customProgramCacheKey=()=>"room",o}function Wx(){return new ze({transparent:!0,depthWrite:!1,uniforms:{uReflection:{value:1.15}},vertexShader:`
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
      ${Vx}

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
    `})}var a2=Object.freeze({lift:.95,shake:2.6,back:1.05}),pc=.4,Mp=(n,t)=>{let e=n.map(([s,r])=>new gt(s,r)),i=new Ht(new pr(e,48),t);return i.castShadow=!0,i.receiveShadow=!0,i};function c2(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i);let s="#17130f",r=()=>{n.beginPath(),n.ellipse(0,0,78,45,0,0,dt)};for(let[o,a]of[[s,1],["#f47a1c",.86]])n.fillStyle=o,n.beginPath(),n.moveTo(66,0),n.quadraticCurveTo(98,-44*a,118+4*a,-30*a),n.quadraticCurveTo(124+7*a,0,118+4*a,30*a),n.quadraticCurveTo(98,44*a,66,0),n.fill();n.fillStyle="#e4660f",n.beginPath(),n.moveTo(-34,-38),n.quadraticCurveTo(-8,-72,18,-48),n.quadraticCurveTo(38,-62,54,-28),n.lineTo(40,-10),n.lineTo(-34,-20),n.fill(),n.beginPath(),n.moveTo(-6,38),n.quadraticCurveTo(16,68,40,30),n.fill(),r(),n.fillStyle="#f98324",n.fill(),n.save(),r(),n.clip();for(let[o,a]of[[-42,15],[6,22],[58,13]])n.fillStyle=s,n.fillRect(o-a/2-4,-60,a+8,120),n.fillStyle="#ffffff",n.fillRect(o-a/2,-60,a,120);n.restore(),n.fillStyle=s,n.beginPath(),n.arc(-60,-8,6.5,0,dt),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(-62,-10,2.2,0,dt),n.fill(),n.restore()}function l2(){let n=Ki(1024,400),t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,400);e.addColorStop(0,"#0a6a96"),e.addColorStop(1,"#084a70"),t.fillStyle=e,t.fillRect(0,0,1024,400),t.fillStyle="#0d7fa8";for(let r=0;r<=1024;r+=128)t.beginPath(),t.ellipse(r,404,96,70,0,0,dt),t.fill();t.strokeStyle="#ff8a5c",t.lineCap="round";for(let[r,o]of[[250,-1],[770,1]])for(let a=-2;a<=2;a++)t.lineWidth=12-Math.abs(a)*2,t.beginPath(),t.moveTo(r,385),t.quadraticCurveTo(r+a*14,320,r+a*34+o*8,262+Math.abs(a)*16),t.stroke();t.fillStyle="rgba(255, 255, 255, 0.35)";for(let[r,o,a]of[[398,150,9],[380,118,6],[650,190,8],[664,160,5],[140,170,8],[884,120,8]])t.beginPath(),t.arc(r,o,a,0,dt),t.fill();let i=["#e2553a","#e9a23b","#7aa83c","#b5652a"];for(let r=0;r<26;r++)t.fillStyle=i[r%i.length],t.beginPath(),t.ellipse(60+r*197%900,40+r*71%70,9,5,r,0,dt),t.fill();c2(t,512,215,1.3),t.fillStyle="#f3ead2",t.fillRect(0,0,1024,14),t.fillRect(0,386,1024,14);let s=new Kn(n);return s.colorSpace=De,s.anisotropy=8,s}function Xx(n,{home:t}){let e=new le,i=wn({color:15985362,roughness:.3,reflection:1}),s=wn({color:14239754,roughness:.3,reflection:1}),r=wn({color:7030054,roughness:1,reflection:0});e.add(Mp([[0,0],[.38,0],[.43,.03],[.44,.08],[.44,1.02],[.42,1.1],[.35,1.17],[.33,1.2],[.33,1.24]],i),Mp([[.37,1.19],[.375,1.21],[.375,1.33],[.36,1.35],[.2,1.35],[.2,1.33]],s));let o=new Ht(new hi(.446,.446,.8,64,1,!0,Math.PI,dt),wn({picture:l2(),roughness:.36,reflection:1}));o.position.y=.55,e.add(o);let a=new zn(.014,.11,.014).translate(0,1.27,.377),c=new Ht(Hx(Array.from({length:36},(T,M)=>a.clone().rotateY(M/36*dt))),s),l=new Ht(new dr(.2,24).rotateX(-Math.PI/2),r);l.position.y=1.335;let h=new le,f=Mp([[0,0],[.235,0],[.235,.03],[.22,.045],[0,.045]],s);f.position.x=-.24,h.position.set(.24,1.352,0),h.add(f),e.add(c,l,h);let u=new Ht(new hi(.62,.62,1.75,12),new Sn({visible:!1}));u.position.y=.7,e.add(u);let d=-.2,g=new v(pn.bottle.x+1.12,ft.height+1.25,pn.bottle.z);e.position.copy(t),e.rotation.y=d,n.add(e);let x=-1,p=null,m=!1,_=0;return{object:e,hitTarget:u,mouth:new v(pn.bottle.x+.2,ft.height+.75,pn.bottle.z),get busy(){return x>=0},pour(T){x>=0||(x=0,m=!1,p=T)},refuse(){_=.5},update(T){if(_>0&&(_=Math.max(0,_-T),e.rotation.z=Math.sin(_*38)*.06*_*2),x<0)return;x+=T;let{lift:M,shake:E,back:b}=a2,R=Er(qe(x/M)),y=Er(qe((x-M-E)/b)),A=R*(1-y),C=Er(qe((x-M*.55)/(M*.6)))*(1-Er(qe((x-M-E+.1)/(b*.55)))),P=x>M&&x<M+E?Math.sin((x-M)*21):0;!m&&x>M-.05&&(m=!0,p?.()),e.position.lerpVectors(t,g,A),e.position.x+=Math.sin(A*Math.PI)*.55,e.position.y+=Math.max(0,Math.min(A*3,1)-A)*2.2+P*.07,e.rotation.set(0,d*(1-A),C*2.25+P*.07),h.rotation.z=-C*2.3,x>M+E+b&&(x=-1,e.position.copy(t),e.rotation.set(0,d,0),h.rotation.z=0)}}}var Yx={type:"change"},Ep={type:"start"},jx={type:"end"},su=new gs,qx=new Zn,h2=Math.cos(70*Zd.DEG2RAD),en=new v,Hn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bp=1e-6,ru=class extends Ka{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xs.ROTATE,MIDDLE:Xs.DOLLY,RIGHT:Xs.PAN},this.touches={ONE:Ys.ROTATE,TWO:Ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new kt,this._lastTargetPosition=new v,this._quat=new kt().setFromUnitVectors(t.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wo,this._sphericalDelta=new wo,this._scale=1,this._panOffset=new v,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new v,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f2.bind(this),this._onPointerDown=u2.bind(this),this._onPointerUp=d2.bind(this),this._onContextMenu=v2.bind(this),this._onMouseWheel=g2.bind(this),this._onKeyDown=x2.bind(this),this._onTouchStart=_2.bind(this),this._onTouchMove=y2.bind(this),this._onMouseDown=p2.bind(this),this._onMouseMove=m2.bind(this),this._interceptControlDown=S2.bind(this),this._interceptControlUp=M2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yx),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Hn:i>Math.PI&&(i-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=en.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new v(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new v(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(su.origin.copy(this.object.position),su.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(su.direction))<h2?this.object.lookAt(this.target):(qx.setFromNormalAndCoplanarPoint(this.object.up,this.target),su.intersectPlane(qx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>bp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bp||this._lastTargetPosition.distanceToSquared(this.target)>bp?(this.dispatchEvent(Yx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hn/60*this.autoRotateSpeed*t:Hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function u2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function f2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function d2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jx),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function p2(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case Xs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case Xs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Ep)}function m2(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function g2(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(Ep),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(jx))}function x2(n){this.enabled!==!1&&this._handleKeyDown(n)}function _2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ys.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case Ys.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case Ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Ep)}function y2(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function v2(n){this.enabled!==!1&&n.preventDefault()}function S2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function M2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var b2=n=>n*Math.PI/180,wp={target:[.38,3.3,0],from:[.5,4.6]},E2={target:[.45,3.05,0],from:[1.6,4.3]},Tp=Object.freeze({wide:au({narrowest:1,size:[2e3,908],...E2,distance:12,slope:ou(38)}),square:au({narrowest:4/5,size:[1598,1600],...wp,distance:10.8,slope:ou(44)}),card:au({narrowest:5/8,size:[1120,1800],...wp,distance:12.36,slope:ou(44)*.72/(1120/1800)}),tall:au({narrowest:0,size:[900,2140],...wp,distance:17.8,slope:ou(44)*.5/(900/2140)})});function ou(n){return Math.tan(b2(n)/2)}function au({narrowest:n,size:t,from:e,distance:i,target:s,slope:r}){let o=[...e,i];return Object.freeze({narrowest:n,size:t,aspect:t[0]/t[1],position:o,target:s,slope:r})}function w2(n){return Object.keys(Tp).find(t=>n>=Tp[t].narrowest)}function Ap(n,t=w2(n)){let{position:e,target:i,slope:s,aspect:r}=Tp[t];return{position:e,target:i,slope:n>r?s*r/n:s}}var T2=1.4,A2=.05,R2=2,Zx=13,C2=.03,I2=.1,P2=120,L2=.1,Kx=.15,$x=.55,Rp=.12,N2=.25,D2=new v(-ft.halfWidth+.2,.3,-ft.halfDepth+.2),O2=new v(ft.halfWidth+.9,ft.waterLevel,ft.halfDepth-.2),U2=new v;function Jx(n,t){let e=new vn(38,1,.04,90),i=new ru(e,n);Object.assign(i,{enableDamping:!0,dampingFactor:.07,minDistance:.7,maxDistance:24,minPolarAngle:.5,maxPolarAngle:1.62,panSpeed:.6,rotateSpeed:.55,zoomSpeed:.8});let s=1,r=!1,o={frames:0,seconds:0},a=null,c=null;function l(){let{position:b,target:R}=Ap(e.aspect);return{position:new v(...b),target:new v(...R)}}function h(){let b=n.clientWidth,R=n.clientHeight;if(r=!1,!b||!R)return;let y=Math.min(window.devicePixelRatio||1,R2)*s;n.width===Math.floor(b*y)&&n.height===Math.floor(R*y)||(t.setPixelRatio(y),t.setSize(b,R,!1));let C=u(),P=f();e.aspect=b/R,e.fov=Math.atan(Ap(e.aspect).slope)*360/Math.PI,e.updateProjectionMatrix(),P?d(l()):g(C/u())}function f(){let{position:b,target:R}=l();return e.position.distanceTo(b)+i.target.distanceTo(R)<A2}function u(){return Math.tan(e.fov*Math.PI/360)*Math.min(e.aspect,1)}function d({position:b,target:R}){c=null,e.position.copy(b),i.target.copy(R)}function g(b){e.position.sub(i.target).multiplyScalar(b).add(i.target),c&&Object.assign(c,l())}function x(){let{position:b,target:R}=l();c={progress:0,fromPosition:e.position.clone(),fromTarget:i.target.clone(),position:b,target:R}}function p(b){if(r&&h(),c){c.progress=Math.min(1,c.progress+b/T2);let R=1-(1-c.progress)**3;e.position.lerpVectors(c.fromPosition,c.position,R),i.target.lerpVectors(c.fromTarget,c.target,R),c.progress>=1&&(c=null)}i.target.clamp(D2,O2),m(e.position),i.update()}function m(b){if(b.y=Math.max(b.y,N2),!(Math.abs(b.x)<ft.halfWidth&&Math.abs(b.z)<ft.halfDepth)||b.y>ft.waterLevel)return;b.y=Math.max(b.y,on(b.x,b.z)+Rp);let y=Jt(b.x,b.y,b.z);y<Rp&&b.addScaledVector(Pi(b.x,b.y,b.z,U2),Rp-y)}function _(){t.setViewport(0,0,n.clientWidth,n.clientHeight)}function T(b){s=Math.min(Math.max(b,$x),1),h()}function M(b){b>Zx&&T(Math.sqrt(Zx/b))}function E(b){if(!o||b>I2||(o.frames++,o.seconds+=b,o.frames<P2))return;let R=o.seconds/o.frames;o={frames:0,seconds:0},a&&R>a*(1-L2)?(T(s+Kx),o=null):R>C2&&s>$x?(a=R,T(s-Kx)):a=null}return new ResizeObserver(()=>r=!0).observe(n),i.addEventListener("start",()=>c=null),h(),d(l()),i.update(),{camera:e,controls:i,update:p,goHome:x,fillCanvas:_,fitTo:M,watchFrameTime:E}}var F2={key:"chitin",vertexHead:`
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
  `};function mc({glass:n=!1,grain:t=220,mottle:e=.25,flecks:i=0,fleckColor:s=16777215,glow:r=.3}={}){let o=new $n({vertexColors:!0,roughness:.38,clearcoat:.8,clearcoatRoughness:.22,...n?{transparent:!0}:wr});return En(o,{...F2,keepInsideTank:!0,keepOutOfRock:!0,uniforms:{...Oo([t,t*2.7,[t*1.6,17]]),uMottle:{value:e},uFlecks:{value:i},uFleckColor:{value:new tt(s)},uGlow:{value:r}}})}var B2=new $e,Qx=new kt,t_=new v,Tr=new v,Fo=new v,e_=new wt;function me(n,t=0,e=0,i=0){Qx.setFromEuler(B2.set(t,e,i)),n.quaternion.multiplyQuaternions(n.userData.rest,Qx)}function Oe(n,t){return .6*Math.sin(n+t*12.9898)+.4*Math.sin(n*1.618+t*78.233)}function n_(n,t,e,i){let s=n/t+i*3.7,r=Math.floor(s),o=.15+.6*Math.abs(Math.sin(r*91.7+i*47.3)),a=(s-r-o)*t/e;return a<=0||a>=1?0:Math.sin(a*Math.PI)**2}function cu(n,t,e,i){Tr.copy(i).normalize(),Fo.copy(e).addScaledVector(Tr,-e.dot(Tr)),Fo.lengthSq()<1e-8&&Fo.set(Tr.y,0,-Tr.x),Fo.normalize(),t_.crossVectors(Tr,Fo),e_.makeBasis(t_,Tr,Fo),n.quaternion.setFromRotationMatrix(e_),n.position.copy(t)}var i_=new v(1,0,0),Bo=new v,Ar=new v,lu=new v,Cp=new v,s_=new wt;function zo({upper:n,middle:t,lower:e},{lengths:i,wrist:s=[.15,1.2]}){let[r,o,a]=i,l=(r+(h=>Math.sqrt(o**2+a**2+2*o*a*Math.cos(h)))(s[0]))*.985;return{upper:n,middle:t,lower:e,upperLength:r,middleLength:o,lowerLength:a,wrist:s,longest:l,shortest:l*.12,stretch:0}}function ko(n,t,e){let{upper:i,middle:s,lower:r,upperLength:o,middleLength:a,lowerLength:c,wrist:l}=n;Bo.subVectors(t,i.position);let h=At(Bo.length(),n.shortest,n.longest);Bo.normalize(),n.stretch=(h-n.shortest)/(n.longest-n.shortest);let f=ct(l[1],l[0],lt(0,1,n.stretch)),u=Math.sqrt(a**2+c**2+2*a*c*Math.cos(f)),d=Math.atan2(c*Math.sin(f),a+c*Math.cos(f)),g=(o**2+h**2-u**2)/(2*o*h),x=(o**2+u**2-h**2)/(2*o*u),p=Math.acos(At(g,-1,1)),m=Math.PI-Math.acos(At(x,-1,1));Ar.crossVectors(e,Bo),Ar.lengthSq()<1e-10&&Ar.set(1,0,0),Ar.normalize(),lu.crossVectors(Bo,Ar),Cp.copy(Bo).multiplyScalar(Math.cos(p)).addScaledVector(lu,Math.sin(p)),lu.crossVectors(Cp,Ar),s_.makeBasis(Ar,lu,Cp),i.quaternion.setFromRotationMatrix(s_),s.quaternion.setFromAxisAngle(i_,m-d),r.quaternion.setFromAxisAngle(i_,f)}var z2=[1,.72,.46],Ip=.003,gc=new v,hu=new v,Pp=new v,Rr=new v,Cr=new v,k2=new v;function Lp(n){let t=(n.y-on(n.x,n.z))*.9;return Math.min(Jt(n.x,n.y,n.z),t)}function uu(n,t){let e=n.map(({home:h,hip:f,reach:u,neighbours:d})=>({home:h,hip:f,reach:u,neighbours:d,position:new v,lift:0,rest:new v,from:new v,to:new v,swing:-1,duration:0,strain:0})),i=0,s=null,r=(h,f,u)=>{let d=t.reachUp+t.reachDown,g=!1;for(let x of z2)if(Cr.lerpVectors(Pp,h,x).addScaledVector(Rr,t.reachUp),!(Lp(Cr)<=0)){g=!0;for(let p=0;p<d;){let m=Lp(Cr);if(m<Ip)break;let _=Math.max(m*.8,Ip*.5);Cr.addScaledVector(Rr,-_),p+=_}if(Lp(Cr)<Ip&&Cr.distanceTo(f)<u*.96){h.copy(Cr);return}}h.lerpVectors(Pp,h,.3),g&&h.addScaledVector(Rr,-t.reachDown*.5)},o=(h,f,u)=>k2.copy(h.hip).applyMatrix4(s).addScaledVector(gc,u*f),a=h=>h.neighbours.every(f=>e[f].swing<0);function c(h,f){let u=t.stride/t.swing[1];h.duration=At(.42*t.stride/Math.max(f,1e-4),t.swing[0],t.swing[1]);let d=f*h.duration+t.stride*.45*qe(f/u);h.from.copy(h.position),h.to.copy(h.rest).addScaledVector(gc,d),r(h.to,o(h,h.duration,f),h.reach),h.swing=0}let l=h=>{s=h,Pp.setFromMatrixPosition(h),Rr.setFromMatrixColumn(h,1).normalize()};return{feet:e,gait:t,airborne:0,plantAll(h){l(h),gc.set(0,0,0);for(let f of e)f.position.copy(f.home).applyMatrix4(h),r(f.position,o(f,0,0),f.reach),f.swing=-1,f.lift=0},update(h,f,u){l(h);let d=f.length();gc.copy(f),d>1e-5&&gc.divideScalar(d),i=d<t.stride*.2?i+u:0;let g=0;for(let p of e)p.rest.copy(p.home).applyMatrix4(h),p.swing>=0&&(p.swing+=u/p.duration,p.swing>=1?(p.position.copy(p.to),p.swing=-1,p.lift=0):(p.lift=Math.sin(p.swing*Math.PI),p.position.lerpVectors(p.from,p.to,lt(0,1,p.swing)).addScaledVector(Rr,t.lift*p.lift))),g+=p.lift,hu.subVectors(p.position,p.rest),hu.addScaledVector(Rr,-hu.dot(Rr)),p.strain=hu.length(),p.position.distanceTo(o(p,0,0))>p.reach&&(p.strain+=t.stride);this.airborne=g/e.length;let x=t.stride*(i>.6?.2:.5);for(;;){let p=null;for(let m of e)m.swing>=0||m.strain<x||p&&p.strain>=m.strain||a(m)&&(p=m);if(!p)break;c(p,d)}}}}var H2=18,V2=5,G2=.35,r_=1.3,W2=2.5;function o_(n){let t=[n[0]];for(;t.length<Math.min(H2,n.length);){let e=null,i=-1;for(let s of n){let r=Math.min(...t.map(o=>o.distanceToSquared(s)));r<=i||(i=r,e=s)}t.push(e)}return t}function a_(){let n=new kt,t=new kt,e=new kt,i=new kt,s=new kt,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v;function f(u,d,g){let x=0;i.multiplyQuaternions(n,u.quaternion);for(let p of d){r.copy(p).applyQuaternion(i),o.copy(r).add(u.position).applyMatrix4(g);let m=-Jt(o.x,o.y,o.z);m<=x||(x=m,a.copy(r),c.copy(o))}return x}return function(d,g,x,p){n.slerp(t,Qt(W2,p)),s.setFromRotationMatrix(x).invert();for(let m=0;m<V2;m++){let _=f(d,g,x);if(_===0)break;Pi(c.x,c.y,c.z,l).applyQuaternion(s);let T=h.crossVectors(a,l).length();if(T<1e-4)break;e.setFromAxisAngle(h.divideScalar(T),Math.min(_/T,G2)),n.premultiply(e);let M=n.angleTo(t);M>r_&&n.slerp(t,1-r_/M)}d.quaternion.premultiply(n)}}var Ho=0,xc=1;function mn(n,t=0,e=1){let i=[];for(let s=0;s<=n;s++)i.push(ct(t,e,s/n));return i}function Ke(n){return mn(n,0,dt).slice(0,n)}function Ln(n){return t=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++){let[i,s]=n[e];if(t>i)continue;let[r,o]=n[e-1],a=(t-r)/(i-r);return ct(o,s,a*a*(3-2*a))}return n[n.length-1][1]}}function $s(n,t,e){let i=Math.abs(n-t)/e;return i>=1?0:(1-i*i)**2}function fu(){let n=[],t=[],e=[],i=[],s=[],r=[],o=[],a=[[],[]],c=new wt,l=new wt().makeScale(-1,1,1),h=new v,f=new v,u=new gt,d=new tt,g=new v,x=new v,p=new v,m={bone:null,next:null,blend:0};function _(b,R=[0,0,0],y=[0,0,0]){let A=new So;return A.position.fromArray(R),A.rotation.fromArray(y),A.userData.rest=A.quaternion.clone(),A.userData.index=n.length,n.push(A),b&&b.add(A),A}function T(b,R){let{stations:y,angles:A,section:C,paint:P}=R,{spine:N,frame:O,skin:L,glass:B=!1,thin:Z=!1,mirror:X=!1}=R;b.updateWorldMatrix(!0,!1),c.copy(b.matrixWorld),X&&c.multiply(l),O&&c.multiply(O);let $=t.length/3,H=A.length;for(let st of y){N?N(st,h.set(0,0,0)):h.set(0,0,st),m.bone=b,m.next=null,m.blend=0,L&&L(st,m);for(let at of A){C(st,at,u.set(0,0)),f.set(h.x+u.x,h.y+u.y,h.z).applyMatrix4(c),t.push(f.x,f.y,f.z),e.push(0,0,0);let Ot=P(st,at,d.setRGB(1,1,1))??1;i.push(d.r,d.g,d.b,Ot),Z?(p.copy(h).applyMatrix4(c),s.push(f.x-p.x,f.y-p.y,f.z-p.z)):s.push(0,0,0);let it=m.next?m.next.userData.index:0;r.push(m.bone.userData.index,it,0,0),o.push(1-m.blend,m.blend,0,0)}}let K=a[B?xc:Ho],V=K.length;for(let st=0;st<y.length-1;st++)for(let at=0;at<H;at++){let Ot=$+st*H+at,it=Ot+H,rt=$+st*H+(at+1)%H,z=rt+H;X?K.push(Ot,rt,it,it,rt,z):K.push(Ot,it,rt,it,z,rt)}M(K,V,$,y.length*H)}function M(b,R,y,A){for(let C=R;C<b.length;C+=3){p.fromArray(t,b[C]*3),g.fromArray(t,b[C+1]*3).sub(p),x.fromArray(t,b[C+2]*3).sub(p),g.cross(x);for(let P=0;P<3;P++){let N=b[C+P]*3;e[N]+=g.x,e[N+1]+=g.y,e[N+2]+=g.z}}for(let C=y;C<y+A;C++)p.fromArray(e,C*3),p.lengthSq()<1e-20&&p.set(0,1,0),p.normalize().toArray(e,C*3)}function E(b,R){let y=new oe;y.setAttribute("position",new Wt(t,3)),y.setAttribute("normal",new Wt(e,3)),y.setAttribute("color",new Wt(i,4)),y.setAttribute("thinOffset",new Wt(s,3)),y.setAttribute("skinIndex",new fr(r,4)),y.setAttribute("skinWeight",new Wt(o,4));let A=R&&a[xc].length>0;y.setIndex(A?a[Ho].concat(a[xc]):a[Ho]),A&&(y.addGroup(0,a[Ho].length,Ho),y.addGroup(a[Ho].length,a[xc].length,xc));let C=new Ba(y,A?[b,R]:b);return n[0].updateMatrixWorld(!0),C.bind(new za(n)),C.frustumCulled=!1,C.castShadow=!0,C.receiveShadow=!0,C}return{bone:_,tube:T,build:E}}function du(n,t,e,i,{wrap:s=!1,flipped:r=!1}={}){let o=new ImageData(t,e),a=new Uint32Array(o.data.buffer),c=r?i:-i,l=t-1;for(let h=0;h<e;h++){let f=h*t,u=Math.max(h-1,0)*t,d=Math.min(h+1,e-1)*t;for(let g=0;g<t;g++){let x=f+(g>0?g-1:s?l:0),p=f+(g<l?g+1:s?0:l),m=(n[x]-n[p])*i,_=(n[d+g]-n[u+g])*c,T=127.5/Math.sqrt(m*m+_*_+1);a[f+g]=4278190080|T+127.5<<16|_*T+127.5<<8|m*T+127.5}}return o}var Ne=512,Ue=512,si=.9,Vn=(n,t)=>{let e=n>>16&255,i=n>>8&255,s=n&255;return`rgba(${e}, ${i}, ${s}, ${t})`};function X2(n){let t=Ki(Ne,Ue),e=t.getContext("2d"),i=an(n),s=r=>{for(let o of[-Ne,0,Ne])e.save(),e.translate(o,0),r(),e.restore()};return{canvas:t,random:i,wash(r,o){let a=e.createLinearGradient(0,0,0,Ue);a.addColorStop(0,Vn(r,1)),a.addColorStop(1,Vn(o,1)),e.fillStyle=a,e.fillRect(0,0,Ne,Ue)},clouds(r,{color:o,alpha:a,size:c,from:l=0,to:h=si}){for(let f=0;f<r;f++){let u=i.next()*Ne,d=i.range(l,h)*Ue,g=i.range(c*.5,c);s(()=>{let x=e.createRadialGradient(u,d,0,u,d,g);x.addColorStop(0,Vn(o,a)),x.addColorStop(1,Vn(o,0)),e.fillStyle=x,e.fillRect(u-g,d-g,g*2,g*2)})}},spiralBand(r,o,{color:a,alpha:c,ragged:l=.004}){e.fillStyle=Vn(a,c);let h=4,f=()=>(i.next()-.5)*2*l*Ue,u=f(),d=f();for(let g=0;g<Ne;g+=h){u=ct(u,f(),.5),d=ct(d,f(),.5);let x=r*Ue+u;e.fillRect(g,x,h,o*Ue+d-x)}},marks(r,o,{color:a,alpha:c,length:l,thickness:h,offset:f=0,jitter:u=.25,gaps:d=0}){e.fillStyle=Vn(a,c);for(let g=0;g<o;g++){if(i.next()<d)continue;let x=(g+f+(i.next()-.5)*u)/o*Ne,p=r*Ue+(i.next()-.5)*h*.4,m=l*i.range(.7,1.2);s(()=>{e.beginPath(),e.ellipse(x,p,m/2,h/2,0,0,dt),e.fill()})}},flames(r,{color:o,alpha:a,from:c,to:l,width:h,slant:f,zigzag:u,gaps:d=0}){e.fillStyle=Vn(o,a);let g=9;for(let x=0;x<r;x++){if(i.next()<d)continue;let p=(x+i.range(-.2,.2))/r*Ne,m=[],_=[];for(let M=0;M<=g;M++){let E=M/g,b=ct(c,l,E)*Ue,R=(M%2===0?-1:1)*u+i.range(-.3,.3)*u,y=p+f*E+R,A=h/2*i.range(.6,1.2)*Math.sin(ct(.25,.9,E)*Math.PI);m.push([y-A,b]),_.push([y+A,b])}let T=[...m,..._.reverse()];s(()=>{e.beginPath(),e.moveTo(...T[0]);for(let M of T)e.lineTo(...M);e.closePath(),e.fill()})}},zigzag(r,o,{color:a,alpha:c,height:l,weight:h}){let f=Array.from({length:o*2},()=>i.range(.6,1.1));e.strokeStyle=Vn(a,c),e.lineWidth=h,e.lineJoin="round",s(()=>{e.beginPath();for(let u=0;u<=o*2;u++){let d=u%2?.5:-.5,g=u/(o*2)*Ne,x=(r+d*l*f[u%f.length])*Ue;u===0?e.moveTo(g,x):e.lineTo(g,x)}e.stroke()})},growthLines(r,{color:o,alpha:a}){for(let c=0;c<r;c++)e.fillStyle=Vn(o,a*i.range(.3,1)),e.fillRect(i.next()*Ne,0,i.range(.6,1.6),si*Ue)},wornCrests(r,{color:o,alpha:a,width:c,from:l,to:h}){for(let f=0;f<r;f++){let u=f/r*Ne;s(()=>{let d=e.createLinearGradient(u-c,0,u+c,0);d.addColorStop(0,Vn(o,0)),d.addColorStop(.5,Vn(o,a*i.range(.6,1))),d.addColorStop(1,Vn(o,0)),e.fillStyle=d,e.fillRect(u-c,l*Ue,c*2,(h-l)*Ue)})}},flecks(r,{color:o,alpha:a,size:c=1.5,from:l=0,to:h=si}){e.fillStyle=Vn(o,a);for(let f=0;f<r;f++){let u=i.range(.5,c);e.fillRect(i.next()*Ne,i.range(l,h)*Ue,u,u)}},shade(r,{width:o,alpha:a}){let c=r*Ue,l=o*Ue,h=e.createLinearGradient(0,c-l,0,c+l);h.addColorStop(0,"rgba(30, 18, 12, 0)"),h.addColorStop(.5,`rgba(30, 18, 12, ${a})`),h.addColorStop(1,"rgba(30, 18, 12, 0)"),e.fillStyle=h,e.fillRect(0,c-l,Ne,l*2)},plain(r){e.fillStyle=Vn(r,1),e.fillRect(0,si*Ue,Ne,Ue)}}}var Y2=[function(t,{upper:e,lower:i,ribCount:s}){t.wash(15327696,14208438),t.clouds(46,{color:9206370,alpha:.3,size:60}),t.clouds(20,{color:5193780,alpha:.26,size:34,from:e,to:i}),t.growthLines(110,{color:6048312,alpha:.16});let r=5;for(let o=0;o<r;o++){let a=ct(e,i,(o+.5)/r),c={color:3350810,alpha:.85,length:11,thickness:5.5,gaps:.18};t.marks(a,s*2,{...c,offset:.5}),t.marks(a,s,{color:16512746,alpha:.7,length:9,thickness:7,jitter:.1})}for(let o=0;o<7;o++){let a=ct(i+.02,si-.04,o/6);t.marks(a,22,{color:3810844,alpha:.7,length:9,thickness:3.5,gaps:.25})}t.flecks(900,{color:4008994,alpha:.4}),t.shade(e,{width:.022,alpha:.5}),t.plain(15853786)},function(t,{upper:e,lower:i}){t.wash(15391170,14863796),t.clouds(30,{color:12881798,alpha:.22,size:70}),t.clouds(18,{color:8227406,alpha:.16,size:80});let s={color:8135732,from:e-.01,to:i+.01};t.flames(8,{...s,alpha:.82,width:40,slant:46,zigzag:7,gaps:.08}),t.flames(8,{...s,alpha:.5,width:16,slant:46,zigzag:9,gaps:.3}),t.flames(16,{color:9057088,alpha:.7,from:i+.01,to:si-.06,width:15,slant:-30,zigzag:4,gaps:.15}),t.growthLines(90,{color:4992038,alpha:.12});let r=6;for(let o=0;o<r;o++){let a=ct(e,i,(o+.5)/r);t.marks(a,40,{color:16314080,alpha:.42,length:7,thickness:6,jitter:.1})}t.flecks(600,{color:4860458,alpha:.3}),t.shade(e,{width:.02,alpha:.5}),t.shade(i,{width:.014,alpha:.25}),t.plain(15328991)},function(t,{upper:e,lower:i,ribCount:s}){t.wash(13809034,13017975),t.clouds(36,{color:10910798,alpha:.3,size:60});let r={color:6175522,alpha:.78,ragged:.006};t.spiralBand(e+.004,e+.034,r),t.spiralBand(ct(e,i,.62),ct(e,i,.86),r),t.spiralBand(i+.11,i+.17,{...r,alpha:.6});for(let o=0;o<22;o++){let a=ct(e,si-.03,o/21);t.spiralBand(a,a+.003,{color:5059104,alpha:.28,ragged:.001})}t.wornCrests(s,{color:15983558,alpha:.6,width:10,from:e,to:i+.12}),t.growthLines(80,{color:4861982,alpha:.13}),t.flecks(700,{color:4139548,alpha:.3}),t.shade(e,{width:.022,alpha:.55}),t.plain(15918800)},function(t,{upper:e}){t.wash(15186326,14457714),t.clouds(30,{color:13204046,alpha:.28,size:90}),t.clouds(24,{color:16047300,alpha:.3,size:70}),t.spiralBand(e-.01,e+.035,{color:16248029,alpha:.9,ragged:.005});let i=si-.2-e;for(let s=0;s<3;s++){let r=e+i*(.24+s*.3);t.spiralBand(r-.03,r+.03,{color:16114380,alpha:.75,ragged:.006}),t.zigzag(r,26,{color:7289378,alpha:.8,height:.042,weight:3})}t.spiralBand(si-.17,si,{color:16183010,alpha:.9,ragged:.01}),t.growthLines(130,{color:8012840,alpha:.1}),t.shade(e,{width:.016,alpha:.4}),t.plain(16248804)}],q2=[{cords:5,baseCords:7,cordHeight:1,beads:.75,beadsPerTurn:26,growth:.1,strength:5},{cords:6,baseCords:9,cordHeight:.8,beads:.9,beadsPerTurn:40,growth:.1,strength:4.5},{cords:9,baseCords:8,cordHeight:.5,beads:.35,beadsPerTurn:12,growth:.16,strength:3.5},{cords:0,baseCords:0,cordHeight:0,beads:0,beadsPerTurn:0,growth:.1,strength:1.6}];function j2(n,{upper:t,lower:e},i){let s=new Float32Array(Ne*Ue),r=new Float32Array(Ne);for(let c=0;c<Ne;c++)r[c]=i.next()<.12?i.next():0;let o=c=>.5+.5*Math.cos(c*dt),a=new Float32Array(Ne);for(let c=0;c<Ne;c++)a[c]=ct(1,o(c/Ne*n.beadsPerTurn),n.beads);for(let c=0;c<Ue;c++){let l=c/Ue,h=lt(t-.01,t+.01,l)*lt(e+.01,e-.01,l),f=lt(e,e+.02,l)*lt(si,si-.04,l),u=o((l-t)/(e-t)*n.cords+.5)**1.5,d=o((l-e)/(si-e)*n.baseCords)**1.5,g=(u*h+d*f*.7)*n.cordHeight,x=Math.max(h,f);for(let p=0;p<Ne;p++)s[c*Ne+p]=g*a[p]-r[p]*n.growth*x}return s}function Z2(n,t){let e=Ki(Ne,Ue);return e.getContext("2d").putImageData(du(n,Ne,Ue,t,{wrap:!0}),0,0),e}function c_(n,t){let e=new Kn(n);return e.colorSpace=t,e.wrapS=bi,e.wrapT=li,e.flipY=!1,e.anisotropy=4,e}function l_(n,t,e){let i={upper:(e.axis-e.upper)/dt,lower:(e.axis-e.lower)/dt,ribCount:t.ribs?t.ribs.count:0},s=X2(101+n*37);Y2[n](s,i);let r=q2[n],o=j2(r,i,s.random),a=Z2(o,r.strength);return{pigment:c_(s.canvas,De),relief:c_(a,ni)}}var d_=[{name:"cerith",turns:9.4,growth:1.235,centre:{out:.085,down:.79},reach:{out:.112,down:.172},squareness:2.5,lean:-.1,spout:{toward:-1.95,length:.32,width:.3},ribs:{count:13,height:.05,sharpness:1.4},detail:[4,2,2,1],lip:{flare:.05,wall:.09,slant:.42,varix:0},size:1,rest:{roll:2.1}},{name:"top shell",turns:6.6,growth:1.55,centre:{out:.262,down:.735},reach:{out:.3,down:.215},squareness:3.6,lean:-.42,spout:null,ribs:{count:16,height:.035,sharpness:1},detail:[3,2,1],lip:{flare:.02,wall:.07,slant:.2,varix:0},size:.6,rest:{roll:2.6}},{name:"nassa",turns:6.6,growth:1.42,centre:{out:.138,down:.7},reach:{out:.2,down:.265},squareness:2.2,lean:-.06,spout:{toward:-1.9,length:.22,width:.26},ribs:{count:12,height:.085,sharpness:1.7},detail:[4,2,2,1],lip:{flare:.04,wall:.13,slant:.3,varix:.09},size:.66,rest:{roll:2.2}},{name:"moon snail",turns:3.9,growth:2.35,centre:{out:.25,down:.52},reach:{out:.36,down:.4},squareness:2.15,lean:.12,spout:null,ribs:null,detail:[44,30,20,14],lip:{flare:.015,wall:.06,slant:.34,varix:0},size:.52,rest:{roll:2.5}}],h_=.34,u_=3,Up=n=>Math.exp(-n*n);function p_(n,t){let e=(n-t)%dt;return e>Math.PI?e-dt:e<-Math.PI?e+dt:e}function Np(n,t,e){let i=[];for(let s=0;s<=e;s++)i.push(ct(n,t,s/e));return i}function Op(n,t){let{reach:e,squareness:i,lean:s,spout:r}=n,o=Math.abs(Math.cos(t-s))/e.out,a=Math.abs(Math.sin(t-s))/e.down,c=(o**i+a**i)**(-1/i);return r?c*(1+r.length*Up(p_(t,r.toward)/r.width)):c}function K2(n){let{centre:t,growth:e}=n,i=.004,s=l=>{let h=Op(n,l);return[t.out+h*Math.cos(l),-t.down+h*Math.sin(l)]},r=(l,h)=>{let f=l-t.out,u=h+t.down;return Math.hypot(f,u)<Op(n,Math.atan2(u,f))},o=Math.PI/2;for(;o<Math.PI&&s(o)[0]>0;)o+=i;let a=o;for(;a>-Math.PI/2;a-=i){let[l,h]=s(a);if(!r(l*e,h*e))break}let c=a-i;for(;c>-Math.PI;c-=i){let[l,h]=s(c);if(r(l/e,h/e))break}return{axis:o,upper:a,lower:c}}function $2(n,t){let{centre:e,growth:i,ribs:s,lip:r,reach:o}=n,a=(c,l)=>{if(!s)return 0;let h=(.5+.5*Math.cos(c*dt*s.count))**s.sharpness,f=lt(t.upper+.05,t.upper-.35,l)*lt(t.lower-.9,t.lower+.1,l);return s.height*h*f};return function(l,h,f,u){let d=Op(n,h),g=lt(-.26,0,l),x=l+r.slant*g*(d*Math.sin(h)/o.down)*.16,p=i**x*(1+r.flare*lt(-.14,0,l)),m=r.varix*Up((l+.05)/.035),_=d*(1+(a(x,h)+m)*(1-f))*(1-r.wall*f),T=p*(e.out+_*Math.cos(h)),M=p*(-e.down+_*Math.sin(h)),E=x*dt;return u.set(T*Math.cos(E),M,T*Math.sin(E))}}function J2(){let n={position:[],normal:[],uv:[],color:[],age:[],index:[]},t=new v,e=new v,i=new v;function s(o,a,c,l=!1){let h=n.position.length/3,f={position:new v,normal:new v,uv:new gt,color:new tt,age:0};for(let d=0;d<o;d++)for(let g=0;g<a;g++)f.normal.set(0,0,0),c(d,g,f),n.position.push(f.position.x,f.position.y,f.position.z),n.normal.push(f.normal.x,f.normal.y,f.normal.z),n.uv.push(f.uv.x,f.uv.y),n.color.push(f.color.r,f.color.g,f.color.b),n.age.push(f.age);let u=(d,g)=>h+d*a+g;for(let d=0;d<o-1;d++)for(let g=0;g<a-1;g++)n.index.push(u(d,g),u(d+1,g),u(d,g+1)),n.index.push(u(d+1,g),u(d+1,g+1),u(d,g+1));l&&r(h,o*a,(o-1)*(a-1)*6)}function r(o,a,c){let{position:l,normal:h,index:f}=n;for(let u=f.length-c;u<f.length;u+=3){t.fromArray(l,f[u]*3),e.fromArray(l,f[u+1]*3).sub(t),i.fromArray(l,f[u+2]*3).sub(t),e.cross(i);for(let d=0;d<3;d++){let g=f[u+d]*3;h[g]+=e.x,h[g+1]+=e.y,h[g+2]+=e.z}}for(let u=o;u<o+a;u++)t.fromArray(h,u*3).normalize().toArray(h,u*3)}return{data:n,addGrid:s}}function Q2(n){let{turns:t,ribs:e,detail:i}=n,s=[0];for(let r=0;r<t;r++){let o=i[Math.min(r,i.length-1)],a=e?o*e.count:o;for(let c=1;c<=a;c++){let l=-r-c/a;l>-t&&s.push(l)}}return s.push(-t),s.reverse()}function t3(n){let t=K2(n),e=$2(n,t),{data:i,addGrid:s}=J2(),{turns:r,lip:o}=n,a=[t.axis,ct(t.axis,t.upper,.55)],c=Np(t.upper,t.lower,7),l=[...a,...c,t.lower-.45],h=Np(t.lower-.45,t.axis-dt,15).slice(1),f=[...l,...h],u=Q2(n),d=u.findIndex(X=>X>=-1),g=u.slice(0,d+1),x=u.slice(d),p=new v,m=new v,_=new v,T=new v,M=new tt(16777215),E=(X,$,H)=>{e(X,$,0,H.position);let K=.002;T.subVectors(e(X,$+K,0,m),e(X,$-K,0,p)),_.subVectors(e(X+K,$,0,m),e(X-K,$,0,p)),H.normal.crossVectors(T,_),H.normal.lengthSq()<1e-16&&H.normal.set(0,1,0),H.normal.normalize(),H.uv.set(X,(t.axis-$)/dt),H.age=At(-X/r,0,1);let V=Up(p_($,t.upper)/.1);H.color.copy(M).multiplyScalar(1-.3*V)};s(g.length,l.length,(X,$,H)=>{let K=X===0?t.axis:l[$];E(g[X],K,H)}),s(x.length,f.length,(X,$,H)=>{E(x[X],f[$],H)});let b=.955,R=new tt(15984338),y=new tt(7030320),A=new tt(657158);s(u_+1,f.length,(X,$,H)=>{let K=X/u_,V=.012*Math.sin(K*Math.PI);e(V,f[$],K,H.position),H.uv.set(0,b),H.color.copy(R).lerp(y,K*.35),H.age=0},!0);let C=Np(0,-h_,9);s(C.length+1,f.length,(X,$,H)=>{let K=X===C.length,V=C[Math.min(X,C.length-1)];e(V,f[$],K?1/o.wall:1,H.position);let st=-V/h_;H.uv.set(V,b),H.color.copy(R).lerp(y,lt(0,.25,st)),H.color.lerp(A,lt(.12,.8,st)),H.age=0},!0);let P=new oe;P.setAttribute("position",new Wt(i.position,3)),P.setAttribute("normal",new Wt(i.normal,3)),P.setAttribute("uv",new Wt(i.uv,2)),P.setAttribute("color",new Wt(i.color,3)),P.setAttribute("age",new Wt(i.age,1)),P.setIndex(i.index),P.computeBoundingBox();let N=P.boundingBox,O=Math.max(N.max.y-N.min.y,N.max.x-N.min.x,N.max.z-N.min.z),L=n.size/O;P.scale(L,L,L),P.computeBoundingSphere();let B=e(0,0,1/o.wall,new v).multiplyScalar(L),Z=(n.reach.out+n.reach.down)/2*(1-o.wall)*L;return{geometry:P,seams:t,opening:B,openingRadius:Z}}var m_=[1,2.7,9,[.6,5],6],e3={vertexHead:`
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
  `,noisesAt:"vShell * 7.0 + uShellSeed",noiseRoom:m_.length,albedo:`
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
  `};function n3(n,t,e){let{pigment:i,relief:s}=l_(t,n,e),r=new $n({map:i,normalMap:s,normalScale:new gt(1,1),vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});return En(r,{key:"shell",uniforms:{uShellSeed:{value:t*13.7},...Oo(m_)},...e3})}function i3(n,t){let e=n.attributes.position,i=[],s=new v;for(let u=0;u<e.count;u+=3){let d=new v().fromBufferAttribute(e,u);i.push(d),s.add(d)}s.divideScalar(i.length);let r=new v,o=u=>{let d=1/0;for(let g of i)d=Math.min(d,r.copy(g).applyQuaternion(u).y);return r.copy(s).applyQuaternion(u).y-d},a=t.clone(),c=new kt,l=new kt,h=[new v(1,0,0),new v(0,0,1)],f=o(a);for(let u=.2;u>.002;u*=.7)for(let d=0;d<4;d++)for(let g of h)for(let x of[-1,1]){l.setFromAxisAngle(g,u*x),c.multiplyQuaternions(l,a);let p=o(c);p<f-1e-6&&(f=p,a.copy(c))}return{rotation:a,centre:s,height:f}}var Dp=[];function g_(n){if(!Dp[n]){let t=d_[n],{geometry:e,seams:i,opening:s,openingRadius:r}=t3(t),o=n3(t,n,i),a=new kt().setFromAxisAngle(new v(0,0,1),t.rest.roll).multiply(new kt().setFromAxisAngle(new v(1,0,0),-Math.PI/2)),c=i3(e,a);Dp[n]={geometry:e,material:o,opening:s,openingRadius:r,rest:c}}return Dp[n]}function x_(n){let t=new Ht(n.geometry,n.material);return t.castShadow=!0,t.receiveShadow=!0,t}function __(n,{length:t}){let e=g_(n),{rotation:i,centre:s,height:r}=e.rest,o=x_(e);o.quaternion.copy(i),o.scale.setScalar(t),o.position.copy(s).applyQuaternion(i).multiplyScalar(-t),o.position.y+=(r-.035*d_[n].size)*t;let a=new le;return a.add(o),a}var f_=new kt().setFromRotationMatrix(new wt().makeBasis(new v(-1,0,0),new v(0,0,-1),new v(0,-1,0)));function y_(n,{length:t}){let e=g_(n),i=x_(e);i.quaternion.copy(f_),i.scale.setScalar(t),i.position.copy(e.opening).applyQuaternion(f_).multiplyScalar(-t);let s=new le;return s.add(i),s.userData.openingRadius=e.openingRadius*t,s}function pu(n,{curl:t,sweep:e,ripple:i,pace:s=1,seed:r}){let o=n.length-1;return{bones:n,update(a,c,l,h){let f=e*(.45+1.1*c),u=a*s*(1+.9*c);me(n[0],f*Oe(u*.53,r),f*Oe(u*.41,r+5));let d=i*(.5+1.2*c);for(let g=1;g<=o;g++){let p=.35+.65*(g/o),m=g*.85;me(n[g],t[0]+d*p*Math.sin(u*2.1-m+r*9)-h*p,t[1]+d*p*Math.sin(u*1.7-m+r*4)+l*p)}}}}var mu=new tt(1721284),Vo=new tt(925542),Js=new tt(15620634),zp=new tt(15975482),b_=new tt(1709072),E_=new tt(5657139),s3=new tt(11901043),Bp=new tt(15129796),r3=new tt(460552),_c={height:.17,ahead:.14},v_={height:.12,ahead:.24},S_={pitch:.3,yaw:.42},o3=.68,Fp={distance:.36,pause:.34},a3=new v(0,0,1),c3=[[1,2],[0,3],[3,0],[2,1]];function fi(n,t,e){let{length:i,girth:s,paint:r,mirror:o,flat:a=.72,rise:c=0,rings:l=7,sides:h=8}=e;n.tube(t,{stations:mn(l,0,i),angles:Ke(h),spine:(f,u)=>u.set(0,f*c,f),section:(f,u,d)=>{let g=s(f/i);d.set(Math.sin(u)*g*a,Math.cos(u)*g)},paint:(f,u,d)=>r(f/i,d,u),mirror:o})}function yc(n,t){t.copy(Vo).lerp(mu,lt(0,.3,n)),t.lerp(zp,lt(.7,.74,n)*lt(.82,.78,n)),t.lerp(Js,lt(.79,.83,n)),t.lerp(b_,.5*lt(.97,1,n))}var vc=n=>Ln([[0,n*.62],[.2,n*.9],[.75,n],[.93,n*.95],[1,n*.6]]);function l3(n,t,e){let i=Ln([[-.2,.01],[-.17,.045],[-.09,.062],[-.02,.068],[.03,.064],[.058,.052],[.07,.03],[.074,.002]]);n.tube(t,{stations:[-.2,-.17,-.13,-.09,-.05,-.02,.005,.03,.045,.058,.07,.074],angles:Ke(14),spine:(r,o)=>o.set(0,0,r*e),section:(r,o,a)=>{let c=Math.cos(o),l=(c>0?.034:.028)*(i(r)/.068)**.6;a.set(Math.sin(o)*i(r),c*l).multiplyScalar(e)},paint:(r,o,a)=>{let c=.5+.5*Math.sin(r*260+Math.sin(o*3)*2.2);a.copy(E_).lerp(Bp,.38*c*lt(-.3,.6,Math.cos(o))),a.lerp(Vo,.35*lt(.03,.07,r)),a.lerp(s3,lt(-.015,-.05,r))}});let s=[];for(let r of[1,-1]){let o=n.bone(t,[r*.024*e,.02*e,.064*e],[-.85,r*.26,0]),a=.125,c=Ln([[0,.0135],[.3,.0105],[.78,.0105],[.88,.0135],[.96,.012],[1,.003]]);n.tube(o,{stations:[0,.15,.3,.55,.74,.8,.86,.9,.94,.975,1].map(l=>l*a*e),angles:Ke(8),section:(l,h,f)=>{let u=c(l/(a*e))*e;f.set(Math.sin(h)*u,Math.cos(h)*u)},paint:(l,h,f)=>{let u=l/(a*e);f.copy(Vo).lerp(Js,.25*lt(.5,0,u)),f.lerp(Bp,$s(u,.77,.05)),u>.81&&f.copy(r3)},mirror:r<0}),s.push({bone:o,side:r})}return s}function h3(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=[.055,.05,.034].map(f=>f*e),a=n.bone(t,[s*.009*e,.006*e,.07*e],[-.55,s*.12,0]),c=n.bone(a,[0,0,o[0]],[1.05,0,0]),l=n.bone(c,[0,0,o[1]],[.25,0,0]),h=(f,u)=>u.copy(mu).lerp(Vo,.4*$s(f,0,.3));fi(n,a,{length:o[0],girth:f=>ct(.0075,.006,f)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),fi(n,c,{length:o[1],girth:f=>ct(.006,.0052,f)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),fi(n,l,{length:o[2],girth:f=>ct(.0058,.0012,f**1.3)*e,paint:(f,u)=>u.copy(Js).lerp(zp,.4*f),mirror:r,flat:1.5,rings:4,sides:6}),i.push({first:a,second:c,brush:l,side:s})}return i}function u3(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=.065*e,a=n.bone(t,[s*.047*e,.004*e,.056*e],[-.2,s*.55,0]);fi(n,a,{length:o,girth:u=>ct(.0095,.0065,u)*e,paint:(u,d)=>d.copy(Vo).lerp(Js,lt(.5,1,u)),mirror:r,flat:1,rings:4,sides:6});let c=6,l=.3*e,h=l/c,f=[n.bone(a,[0,0,o],[-.25,s*.1,0])];for(let u=1;u<c;u++)f.push(n.bone(f[u-1],[0,0,h]));n.tube(f[0],{stations:mn(c*3,0,l),angles:Ke(4),section:(u,d,g)=>{let x=ct(.0052,.0012,(u/l)**.8)*e;g.set(Math.sin(d)*x,Math.cos(d)*x)},paint:(u,d,g)=>{g.copy(Js).lerp(zp,.35*(u/l))},skin:(u,d)=>{let g=Math.min(u/h,c-1e-6),x=Math.floor(g),p=g-x,m=p<.5?x-1:x+1;d.bone=f[x],m>=0&&m<c&&(d.next=f[m],d.blend=Math.abs(p-.5))},thin:!0,mirror:r}),i.push({stalk:a,bones:f,side:s})}return i}function f3(n,t,e){let i=[];for(let s of[1,-1]){let r=[.05,.045].map(l=>l*e),o=n.bone(t,[s*.017*e,-.02*e,.055*e],[.75,s*-.1,0]),a=n.bone(o,[0,0,r[0]],[-1.1,0,0]),c=(l,h)=>h.copy(E_).lerp(Js,.5*l);fi(n,o,{length:r[0],girth:l=>ct(.0095,.0078,l)*e,paint:c,mirror:s<0,rings:3,sides:6}),fi(n,a,{length:r[1],girth:l=>ct(.0078,.002,l**1.4)*e,paint:c,mirror:s<0,rings:3,sides:6}),i.push({base:o,end:a,side:s})}return i}function M_(n,t,e,i){let s=i<0,r=.1*e,o=.07*e,a=.135*e,c=.075*e,l=n.bone(t,[i*.048*e,-.022*e,.04*e]),h=n.bone(l,[0,0,r]),f=n.bone(h,[0,0,o]),u=n.bone(f,[-.011*e,0,c]);fi(n,l,{length:r,girth:p=>vc(.024)(p)*e,paint:yc,mirror:s}),fi(n,h,{length:o,girth:p=>vc(.026)(p)*e,paint:yc,mirror:s,flat:.85,rings:5});let d=(p,m)=>{m.copy(Vo).lerp(mu,.35),m.lerp(Js,lt(.78,.93,p)).lerp(Bp,lt(.93,1,p))},g=Ln([[0,.6],[.2,1],[.55,1],[.62,.55],[.9,.3],[1,.05]]);n.tube(f,{stations:mn(10,0,a),angles:Ke(10),spine:(p,m)=>m.set(.012*e*lt(.5,.7,p/a),0,p),section:(p,m,_)=>{let T=p/a;_.set(Math.sin(m)*.024*g(T),Math.cos(m)*.021*g(T)**.7),_.multiplyScalar(e)},paint:(p,m,_)=>d(p/a,_),mirror:s});let x=a-c;return n.tube(u,{stations:mn(5,0,x),angles:Ke(8),section:(p,m,_)=>{let T=p/x,M=ct(.0125,.0015,T**1.3)*e;_.set(Math.sin(m)*M,Math.cos(m)*M*1.25)},paint:(p,m,_)=>d(ct(.56,1,p/x),_),mirror:s}),{limb:zo({upper:l,middle:h,lower:f},{lengths:[r,o,a],wrist:[.3,1.5]}),finger:u,side:i,pole:new v(i*.7,.7,-.15).normalize()}}function d3(n,t,e){let i=[[.058,-.02,.022],[.062,-.02,-.022]],s=[[.25,0,_c.ahead+.3],[.34,0,_c.ahead+.02]],r=.14*e,o=.09*e,a=.11*e,c=.1*e,l=.5,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),f=a*Math.cos(h)+c*Math.cos(l-h),u=[];for(let d of[1,-1]){let g=d<0;i.forEach((x,p)=>{let m=n.bone(t,[d*x[0]*e,x[1]*e,x[2]*e]),_=n.bone(m,[0,0,r]),T=n.bone(_,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);fi(n,m,{length:r,girth:E=>vc(.0235)(E)*e,paint:yc,mirror:g,flat:.6}),fi(n,_,{length:o,girth:E=>vc(.021)(E)*e,paint:yc,mirror:g,rings:5}),fi(n,T,{length:a*Math.cos(h),girth:E=>vc(.018)(E)*e,paint:yc,mirror:g,rise:Math.tan(h)}),fi(n,M,{length:c,girth:E=>ct(.0135,.0012,E**.85)*e,paint:(E,b)=>{b.copy(mu).lerp(Js,$s(E,.5,.2)).lerp(b_,lt(.78,.95,E))},mirror:g,rings:6}),u.push({limb:zo({upper:m,middle:_,lower:T},{lengths:[r,o,f],wrist:[.25,1.5]}),tip:M,side:d,hip:new v(d*x[0],x[1]+v_.height,x[2]+v_.ahead).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.25,1,p===0?.25:-.2).normalize(),folded:new v(d*(.03+p*.022),-.035,.1-p*.035).multiplyScalar(e)})})}return u}function p3(n,t){let e=n.children[0];e.updateMatrix();let i=e.geometry.attributes.position,s=[];for(let u=0;u<i.count;u+=3)s.push(new v().fromBufferAttribute(i,u).applyMatrix4(e.matrix));let r=new kt,o=new $e(0,0,0,"YXZ"),a=new v,c=u=>{r.setFromEuler(o.set(S_.pitch,S_.yaw,u));let d=1/0;for(let g of s)d=Math.min(d,a.copy(g).applyQuaternion(r).y);return-d},l=0,h=1.25;for(let u=0;u<12;u++){let d=(l+h)/2;c(d)>t?l=d:h=d}let f=c(h);return{hold:r.clone(),height:f,feelers:o_(s)}}function w_({length:n}){let t=n,e=fu(),i=e.bone(null),s=e.bone(i),r=l3(e,s,t),o=h3(e,s,t),a=u3(e,s,t),c=f3(e,s,t),l=[M_(e,s,t,1),M_(e,s,t,-1)],h=d3(e,s,t),f=e.build(mc({grain:700,mottle:.3,flecks:.4,fleckColor:10468607,glow:.12})),u=new le;i.add(u);let d=new le;d.add(i,f);let g=a.map(({bones:it,side:rt},z)=>pu(it,{curl:[-.05,rt*.07],sweep:.3,ripple:.1,pace:1.3,seed:z*2.3+.7})),x=uu(h.map(({home:it,hip:rt,limb:z},q)=>({home:it,hip:rt,reach:z.longest,neighbours:c3[q]})),{stride:.2*t,lift:.055*t,swing:[.07,.2],reachUp:.14*t,reachDown:.1*t}),p=a_(),m=[],_={clock:0,started:!1,worn:-1,fit:null,tucked:0,wasTucked:!1,busy:0,walked:0,drag:0,rise:0,roll:0},T=new v,M=new v,E=new wt,b=new wt,R=new wt,y=new kt,A=new kt,C=new kt,P=new $e,N=new v,O=new v,L=new v,B=new v,Z=new v,X=new v;function $(it){if(_.worn>=0&&u.remove(m[_.worn].object),!m[it]){let rt=y_(it,{length:n});m[it]={object:rt,...p3(rt,_c.height*t)}}u.add(m[it].object),_.fit=m[it],_.worn=it}function H(){let it=Fp.distance*t,rt=_.walked/it%1,z=Fp.pause;return-(rt<z?rt:z*(1-rt)/(1-z))*it}function K(it,rt,z){let{fit:q,tucked:ht}=_,mt=1-ht,ut=0,Lt=0,ue=0;x.feet.forEach((un,Re)=>{O.subVectors(un.position,d.position);let Le=O.dot(it.up)-un.lift*x.gait.lift;ut+=Le/4,Re<2?Lt+=Le/2:ue+=Le/2});let qt=Qt(8,rt);_.rise=ct(_.rise,ut*.5*mt,qt),_.roll=ct(_.roll,Math.atan2(Lt-ue,.6*t)*.5*mt,qt);let te=x.airborne,ae=Math.sin(_.walked*(dt/(Fp.distance*t))*2);i.position.set(0,_.rise,0),me(i,0,0,_.roll),_.drag=ct(_.drag,qe(z/(.5*t))*mt,Qt(6,rt)),P.set(.1*_.drag+.02*ae*_.drag,0,.07*ae*_.drag+.02*te),A.setFromEuler(P),u.quaternion.multiplyQuaternions(A,q.hold),u.position.set(0,q.height,(_c.ahead-.035*_.drag)*t),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),p(u,q.feelers,E,rt);let jt=q.object.userData.openingRadius,Se=lt(.08,.8,ht),Ge=-te*.012*t+.004*t*Oe(_.clock*1.1,2);N.set(0,1,0).applyQuaternion(u.quaternion),O.copy(u.position).addScaledVector(N,.7*jt),s.position.set(0,q.height-.55*jt+Ge,_c.ahead*t+jt).lerp(O,Se),me(s,-.12+.03*ae*_.drag,0,.04*ae*_.drag),C.setFromUnitVectors(a3,N.negate()),s.quaternion.slerp(C,Se*.8),s.scale.setScalar(1-o3*Se),s.updateMatrix(),b.multiplyMatrices(E,s.matrix),R.copy(b).invert()}function V(){let it=lt(.12,.9,_.tucked);for(let rt=0;rt<h.length;rt++){let z=h[rt],q=x.feet[rt];O.copy(q.position).applyMatrix4(R).lerp(z.folded,it),ko(z.limb,O,z.pole),me(z.tip,q.lift*.35+it*.5)}}function st(){let{clock:it,busy:rt,tucked:z}=_,q=-s.position.y-i.position.y,ht=lt(.2,.7,z);l.forEach((mt,ut)=>{let Lt=(it*.85+ut*.5)%1,ue=lt(0,.28,Lt)*(1-lt(.42,.7,Lt)),qt=Oe(it*.6,ut+4);O.set(mt.side*.075,q/t+.035+.012*Oe(it*1.2,ut),.2),O.multiplyScalar(t),L.set(mt.side*(.06+.03*qt),q/t+.004,.2+.04*qt),L.multiplyScalar(t),B.set(mt.side*.018,-.03,.085).multiplyScalar(t),O.lerp(B,rt*(1-ue)*lt(.55,.85,Lt)).lerp(L,rt*ue),Z.set(mt.side*-.012,-.03+ut*.012,.085).multiplyScalar(t),O.lerp(Z,ht),ko(mt.limb,O,mt.pole);let te=ct(.3,lt(.3,.12,Lt)+lt(.85,1,Lt),rt);me(mt.finger,0,-.55*te*(1-ht))});for(let mt of c){let ut=Math.sin(it*15+mt.side),Lt=.06*Oe(it*1.7,mt.side+12);me(mt.base,Lt+rt*.2*ut),me(mt.end,rt*.35*ut)}}function at(it){let{clock:rt,tucked:z}=_,q=lt(.35,.8,z);for(let{bone:ht,side:mt}of r){let ut=.12*Oe(rt*.7,mt+30),Lt=mt*.14*Oe(rt*.5,mt+33);me(ht,ut+q*1.15,Lt-mt*q*.2)}for(let{first:ht,second:mt,brush:ut,side:Lt}of o){let ue=n_(rt,.42,.13,Lt+1.5);me(ht,.08*Oe(rt*1.3,Lt+40)+q*.6),me(mt,.55*ue-q*.5),me(ut,.7*ue+.12*Math.sin(rt*23+Lt))}y.copy(d.quaternion).invert(),O.copy(M).applyQuaternion(y).multiplyScalar(-.6/t),X.lerp(O,Qt(5,it)),a.forEach(({stalk:ht,side:mt},ut)=>{me(ht,.1*Oe(rt*.9,ut+50)+q*.5,-mt*q*.5);let Lt=At(X.z,-.25,.25);g[ut].update(rt,.3*(1-q),mt*Lt*.5,Lt*.3-q*.12)})}function Ot(it,rt){_.clock+=rt,it.shell!==_.worn&&$(it.shell),_.tucked=it.withdrawn;let z=1-_.tucked;cu(d,it.position,it.forward,it.up),d.position.addScaledVector(it.forward,H()*z),d.updateWorldMatrix(!0,!1);let q=T.distanceTo(d.position)>n*.8;M.subVectors(d.position,T).divideScalar(Math.max(rt,1e-4)),T.copy(d.position);let ht=q?0:M.length();_.walked+=it.velocity.length()*rt;let mt=_.wasTucked&&_.tucked<.55;!_.started||q||mt?(x.plantAll(d.matrixWorld),M.set(0,0,0),_.started=!0,_.wasTucked=!1):_.tucked<.55&&x.update(d.matrixWorld,M,rt),_.tucked>.8&&(_.wasTucked=!0),_.busy=ct(_.busy,it.picking*z,Qt(6,rt)),K(it,rt,ht),V(),st(),at(rt)}return{object:d,update:Ot}}var m3=.9,I_=.165,Gp=new tt(14262340),Ji=new tt(15520410),Pr=new tt(12849691),_s=new tt(16184038),g3=new tt(16184038).multiplyScalar(1.5),Vp=new tt(7998742),x3=new tt(657673),_3=.15,y3=.88,P_=(()=>{let n=[.11,.19,.38,.6,.82,.94,1.2,1.5,1.8,2.1,2.36,2.513,2.72];return[0,...n,Math.PI,...n.map(t=>dt-t).reverse()]})(),L_=n=>n>Math.PI?dt-n:n;function N_(n,t){let e=L_(n);e<_3?t.copy(_s):e<y3?t.copy(Pr):t.copy(Gp).lerp(Ji,lt(1.3,2.6,e))}function D_(n,t,e,i,s){let r=L_(n)/Math.PI,o=n>Math.PI?-1:1,a=.8;if(r<=a){let h=(1-Math.cos(Math.PI*r/a))/2,f=Math.sin(Math.PI*.62*r/a)**.75;return s.set(o*t*f,e-i*h)}let c=(r-a)/(1-a),l=.945*(1-c);return s.set(o*t*l,e-i*(1-.2*lt(0,.5,c)))}function v3(n,t,e){let i=Ln([[-.137,.046],[-.08,.053],[0,.052],[.07,.047],[.115,.041],[.142,.035]]),s=Ln([[-.137,.096],[-.08,.108],[0,.106],[.07,.094],[.115,.076],[.142,.058]]),r=Ln([[-.137,.039],[-.08,.043],[0,.042],[.07,.036],[.115,.028],[.142,.021]]),o=Ln([[-.1375,.5],[-.137,1.02],[-.12,1],[.142,1],[.156,.55],[.162,0]]),a=[-.1375,-.137,-.12,-.08,-.04,0,.04,.07,.095,.115,.13];return a.push(.142,.151,.158,.162),n.tube(t,{stations:a,angles:P_,spine:(c,l)=>l.set(0,0,c*e),section:(c,l,h)=>{D_(l,r(c)*o(c),i(c),s(c),h),h.y=ct(i(c)-.012,h.y,o(c)),h.multiplyScalar(e)},paint:(c,l,h)=>{N_(l,h),h.lerp(Ji,.35*lt(-.12,-.137,c))}}),S3(n,t,e),{eyes:[T_(n,t,e,1),T_(n,t,e,-1)]}}function S3(n,t,e){let r=f=>(f-.085)/.195,o=f=>.04+.003*f+.012*f*f,a=f=>.0085*(1-f)**.7+7e-4,c=(f,u,d,g,x)=>{let p=(f-u)/(d-u)*g;if(p<0||p>g)return 0;let m=p-Math.floor(p),_=m<.78?m/.78:(1-m)/.22;return x*_*(1-.45*f)},l=new Set([0,1]);for(let f=0;f<=7;f++)l.add(.03+f/7*.87),f<7&&l.add(.03+(f+.78)/7*.87);for(let f=0;f<=4;f++)l.add(.42+f/4*.5),f<4&&l.add(.42+(f+.78)/4*.5);let h=[...l].sort((f,u)=>f-u).map(f=>ct(.085,.28,f));n.tube(t,{stations:h,angles:Ke(4),spine:(f,u)=>u.set(0,o(r(f))*e,f*e),section:(f,u,d)=>{let g=r(f),x=a(g)+c(g,.03,.9,7,.0048),p=a(g)+c(g,.42,.92,4,.0036),m=.0034*(1-g)+6e-4,_=Math.cos(u);d.set(Math.sin(u)*m,_>0?_*x:_*p).multiplyScalar(e)},paint:(f,u,d)=>{d.copy(_s)}})}function T_(n,t,e,i){let s=n.bone(t,[i*.019*e,.021*e,.136*e],[-.25,i*.9,0]),r=.014,o=.0115,a=r+o*.55,c=[0,.005,.01,r];for(let h of mn(8,-1,Math.PI/2))c.push(a+Math.sin(h)*o);let l=h=>{if(h<=r)return ct(.0062,.0082,h/r);let f=(h-a)/o;return o*Math.sqrt(Math.max(0,1-f*f))};return n.tube(s,{stations:c.map(h=>h*e),angles:Ke(10),section:(h,f,u)=>{let d=l(h/e)*e;u.set(Math.sin(f)*d,Math.cos(f)*d)},paint:(h,f,u)=>{let d=h/e;d>r+5e-4?u.copy(x3):u.copy(Ji).lerp(Pr,$s(d,.008,.005))},mirror:i<0}),s}function kp(n,t,{at:e,aim:i,length:s,joints:r,radius:o,unit:a,mirror:c}){let l=s*a/r,h=4,f=[n.bone(t,e,i)];for(let u=1;u<r;u++)f.push(n.bone(f[u-1],[0,0,l]));return n.tube(f[0],{stations:mn(r*h,0,s*a),angles:Ke(4),section:(u,d,g)=>{let x=ct(o,o*.25,(u/(s*a))**.7)*a;g.set(Math.sin(d)*x,Math.cos(d)*x)},paint:(u,d,g)=>{g.copy(Vp).lerp(g3,lt(0,.035,u/(s*a)))},skin:(u,d)=>{let g=Math.min(u/l,r-1e-6),x=Math.floor(g),p=g-x,m=p<.5?x-1:x+1;d.bone=f[x],m>=0&&m<r&&(d.next=f[m],d.blend=Math.abs(p-.5))},thin:!0,mirror:c}),f}function M3(n,t,e){let i=[],s=[],r=(o,a)=>{let c=[[0,a[0]*.8]],l=0;return o.forEach((h,f)=>{c.push([l+h*.15,a[f]],[l+h*.85,a[f]]),l+=h,c.push([l,a[f]*.78])}),{girth:Ln(c),length:l}};for(let o of[1,-1]){let a=o<0,c=n.bone(t,[o*.011*e,.013*e,.14*e],[-.16,o*.16,0]),l=r([.046,.028,.026],[.008,.0068,.0058]);n.tube(c,{stations:mn(12,0,l.length*e),angles:Ke(8),section:(p,m,_)=>{let T=l.girth(p/e)*e;_.set(Math.sin(m)*T,Math.cos(m)*T)},paint:(p,m,_)=>{_.copy(Vp)},mirror:a});let h=l.length*e;i.push(kp(n,c,{at:[o*.002*e,.003*e,h],aim:[-.5,o*.5,0],length:.9,joints:10,radius:.0042,unit:e,mirror:a}),kp(n,c,{at:[o*-.002*e,-.002*e,h],aim:[-.12,o*.08,0],length:.78,joints:10,radius:.0038,unit:e,mirror:a}));let f=n.bone(t,[o*.026*e,-.006*e,.13*e],[.02,o*.5,0]),u=r([.03,.034],[.009,.0076]);n.tube(f,{stations:mn(8,0,u.length*e),angles:Ke(8),section:(p,m,_)=>{let T=u.girth(p/e)*e;_.set(Math.sin(m)*T,Math.cos(m)*T)},paint:(p,m,_)=>{_.copy(Vp)},mirror:a}),i.push(kp(n,f,{at:[0,0,u.length*e],aim:[-.45,o*.45,0],length:1.5,joints:16,radius:.0046,unit:e,mirror:a})),s.push(c,f);let d=.115,g=Ln([[0,.007],[.03,.012],[.08,.0135],[.105,.0095],[d,.002]]),x=new wt().compose(new v(.03*e,-.012*e,.128*e),new kt().setFromEuler(new $e(.06,.2,-.35)),new v(1,1,1));n.tube(t,{frame:x,stations:mn(9,0,d*e),angles:Ke(8),section:(p,m,_)=>{let T=g(p/e)*e;_.set(Math.sin(m)*T,Math.cos(m)*.0022*e)},paint:(p,m,_)=>(_.copy(Ji).lerp(Pr,.35*lt(.5,1,Math.sin(m))),.4),glass:!0,mirror:a})}return{whips:i,bases:s}}var Sc=[{length:.05,height:.094,halfWidth:.039,droop:0},{length:.062,height:.099,halfWidth:.0395,droop:.04},{length:.08,height:.092,halfWidth:.036,droop:.13},{length:.066,height:.076,halfWidth:.031,droop:.17},{length:.06,height:.062,halfWidth:.026,droop:.14},{length:.085,height:.048,halfWidth:.021,droop:.1}],b3={height:.035,halfWidth:.0165},Hp=.3;function E3(n,t,e){let i=[],s=t,r=[0,(.046-Hp*Sc[0].height)*e,-.13*e];return Sc.forEach((o,a)=>{let c=Sc[a+1]??b3,l=n.bone(s,r,[-o.droop,0,0]),{length:h}=o,f=[-1,-1,-.82,-.6,-.4,-.2,0,.16,.3,.32].map(m=>m*h),u=[.5,1.045,1,1,1,1,.96,.9,.86,.3],d=m=>u[f.indexOf(m)],g=(m,_,T)=>ct(_,T,qe(-m/h)),x=[.16,.3,.2,.18,.14,0][a],p=m=>1+x*Math.sin(qe(-m/h)*Math.PI);n.tube(l,{stations:f,angles:P_,spine:(m,_)=>_.set(0,0,m*e),section:(m,_,T)=>{let M=g(m,o.height,c.height),E=g(m,o.halfWidth,c.halfWidth)*d(m);D_(_,E,Hp*M,M*p(m),T),T.y=ct(Hp*M*.5,T.y,d(m)>.6?1:.6),T.multiplyScalar(e)},paint:(m,_,T)=>{N_(_,T),T.lerp(Ji,.4*lt(-.8*h,-h,m)),T.multiplyScalar(ct(1,.55,lt(-.05*h,.12*h,m)))}}),i.push(l),s=l,r=[0,0,-h*e]}),i}function A_(n,t,{length:e,width:i,unit:s,mirror:r,spotAt:o}){let a=Ln([[0,.3],[.2,.72],[.6,1],[.85,.82],[.96,.45],[1,.05]]);n.tube(t,{stations:mn(12,0,e*s),angles:Ke(14),section:(c,l,h)=>{let f=c/(e*s),u=Math.sin(l),d=(.0034-.0016*f)*(1+.5*Math.max(0,-u));h.set(u*i*a(f),Math.cos(l)*d).multiplyScalar(s)},paint:(c,l,h)=>{let f=c/(e*s),u=Math.sin(l),d=Math.hypot((f-o)/.17,(u-.05)/.62);h.copy(Pr).lerp(_s,lt(1.12,.82,d)),h.lerp(_s,.8*lt(.93,1,f))},mirror:r})}function w3(n,t,e){let i=-Sc[5].length*e,s=n.bone(t,[0,.004*e,i],[-.06,Math.PI,0]),r=.125,o=Ln([[0,.016],[.5,.0115],[.88,.0068],[.97,.0045],[1,5e-4]]);n.tube(s,{stations:[-.1,0,.12,.3,.5,.7,.88,.97,1].map(c=>c*r*e),angles:Ke(10),section:(c,l,h)=>{let f=Math.max(c/(r*e),0),u=Math.cos(l),d=(.0075-.005*f)*(u>0?1:.5);h.set(Math.sin(l)*o(f),u*d).multiplyScalar(e)},paint:(c,l,h)=>{let f=c/(r*e);h.copy(_s).lerp(Pr,.85*lt(.18,0,f)*lt(.3,.9,Math.abs(Math.sin(l))))}});let a=[];for(let c of[1,-1]){let l=c<0,h=[c*.012*e,-.001*e,i+.004*e],f=n.bone(t,h,[-.1,c*(Math.PI-.34),c*.22]),u=n.bone(t,h,[-.08,c*(Math.PI-.13),c*.08]);A_(n,f,{length:.142,width:.0235,unit:e,mirror:l,spotAt:.6}),A_(n,u,{length:.128,width:.02,unit:e,mirror:l,spotAt:.56}),a.push({outer:f,inner:u,side:c})}return{telson:s,blades:a}}function T3(n,t,e){let i=[];for(let s=0;s<5;s++){let r=Sc[s],o=s===0?.8:1;for(let a of[1,-1]){let c=a<0,l=.034*o*e,h=n.bone(t[s],[a*r.halfWidth*.5*e,-.5*r.height*e,-.5*r.length*e],[2.15,0,a*-.12]),f=n.bone(h,[0,0,l],[.25,0,0]);n.tube(h,{stations:mn(4,0,l),angles:Ke(6),section:(d,g,x)=>{let p=ct(.0068,.0052,d/l)*e;x.set(Math.sin(g)*p,Math.cos(g)*p)},paint:(d,g,x)=>(x.copy(Ji).lerp(Pr,.25),.6),glass:!0,mirror:c});let u=.044*o*e;for(let d of[-1,1])n.tube(f,{frame:new wt().makeRotationY(d*.16).setPosition(d*.004*e,0,0),stations:mn(5,0,u),angles:Ke(6),section:(g,x,p)=>{let m=g/u,_=.0075*Math.sin(ct(.5,Math.PI,m))**.6*e;p.set(Math.sin(x)*_,Math.cos(x)*.0016*e)},paint:(g,x,p)=>(p.copy(Ji).lerp(Pr,.18*(1-g/u)),.36),glass:!0,mirror:c});i.push({stalk:h,fan:f,pair:s})}}return i}var Ir=(n,t)=>Ln([[0,n*.8],[.08,n],[.5,(n+t)/2],[.9,t],[.97,t*1.12],[1,t*.7]]);function $i(n,t,{length:e,girth:i,paint:s,mirror:r,rise:o=0,rings:a=6}){n.tube(t,{stations:mn(a,0,e),angles:Ke(7),spine:(c,l)=>l.set(0,c*o,c),section:(c,l,h)=>{let f=i(c/e);h.set(Math.sin(l)*f,Math.cos(l)*f)},paint:(c,l,h)=>s(c/e,h),glass:!0,thin:!0,mirror:r})}var O_=.56,Go=(n,t)=>(t.copy(Ji).lerp(_s,.5*($s(n,0,.12)+$s(n,1,.12))),O_);function A3(n,t,e){let i=[[.02,-.049,.028],[.021,-.051,-.006],[.021,-.051,-.04]],s=[[.215,0,.165],[.255,0,.02],[.225,0,-.135]],r=.15*e,o=.06*e,a=.112*e,c=.038*e,l=.4,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),f=a*Math.cos(h)+c*Math.cos(l-h),u=[];for(let d of[1,-1]){let g=d<0;i.forEach((x,p)=>{let m=n.bone(t,[d*x[0]*e,x[1]*e,x[2]*e]),_=n.bone(m,[0,0,r]),T=n.bone(_,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);$i(n,m,{length:r,girth:E=>Ir(.0062,.005)(E)*e,paint:Go,mirror:g,rings:7}),$i(n,_,{length:o,girth:E=>Ir(.005,.0046)(E)*e,paint:Go,mirror:g,rings:4}),$i(n,T,{length:a*Math.cos(h),girth:E=>Ir(.0044,.0034)(E)*e,paint:Go,mirror:g,rise:Math.tan(h)}),$i(n,M,{length:c,girth:E=>ct(.0031,4e-4,E**.8)*e,paint:(E,b)=>(b.copy(Ji).lerp(Gp,E),.9),mirror:g,rings:3}),u.push({limb:zo({upper:m,middle:_,lower:T},{lengths:[r,o,f],wrist:[.2,1.25]}),tip:M,side:d,hip:new v(d*x[0],x[1]+I_,x[2]).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.2,1,(1-p)*.18).normalize(),tucked:new v(d*.06,-.1,x[2]-.17).multiplyScalar(e)})})}return u}function R_(n,t,e,i,s){let{hip:r,lengths:o,thickness:a,banded:c}=s,[l,h,f]=o.map(_=>_*e),u=i<0,d=n.bone(t,[i*r[0]*e,r[1]*e,r[2]*e]),g=n.bone(d,[0,0,l]),x=n.bone(g,[0,0,h]),p=f*.55,m=n.bone(x,[0,a*.5*e,p]);return $i(n,d,{length:l,girth:_=>Ir(a,a*.85)(_)*e,paint:Go,mirror:u}),$i(n,g,{length:h,girth:_=>Ir(a*.85,a*.8)(_)*e,paint:(_,T)=>(Go(_,T),c&&T.lerp(Gp,.45*(.5+.5*Math.cos(_*dt*9))),O_),mirror:u,rings:c?18:5}),n.tube(x,{stations:mn(8,0,f),angles:Ke(7),spine:(_,T)=>T.set(0,-a*.35*e*lt(p*.8,f,_),_),section:(_,T,M)=>{let E=_/f,b=(E<.55?ct(.85,1.25,Math.sin(E/.55*Math.PI)):ct(.62,.06,(E-.55)/.45))*a*e;M.set(Math.sin(T)*b*.9,Math.cos(T)*b)},paint:(_,T,M)=>(M.copy(Ji).lerp(_s,lt(.4,.9,_/f)),.88),glass:!0,thin:!0,mirror:u}),$i(n,m,{length:f-p,girth:_=>ct(.5,.06,_)*a*e,paint:(_,T)=>(T.copy(_s),.9),mirror:u,rings:3}),{limb:zo({upper:d,middle:g,lower:x},{lengths:[l,h,f],wrist:[.25,1.3]}),finger:m,side:i,pole:new v(i*.75,.66,0).normalize()}}function C_(n,t,e,i){let s=i<0,r=[.105,.046,.05].map(h=>h*e),o=n.bone(t,[i*.011*e,-.042*e,.09*e],[.32,i*.1,0]),a=n.bone(o,[0,0,r[0]],[-.22,0,0]),c=n.bone(a,[0,0,r[1]],[-.1,0,0]);$i(n,o,{length:r[0],girth:h=>Ir(.0068,.0058)(h)*e,paint:Go,mirror:s});let l=(h,f)=>(f.copy(_s),.95);return $i(n,a,{length:r[1],girth:h=>Ir(.0058,.0052)(h)*e,paint:l,mirror:s,rings:4}),$i(n,c,{length:r[2],girth:h=>ct(.0052,.0012,h**1.4)*e,paint:l,mirror:s,rings:4}),{base:o,middle:a,end:c,side:i}}var R3=[.1,.24,.5,.56,.5,.4],C3=[[1,3],[0,2,4],[1,5],[4,0],[3,5,1],[4,2]];function I3(n){let t=[0,.24],e=.28,i=.48,s=[1.3,3.2],r=[.36,.22,.1],o=.13*n,a=new v,c=1/0,l=null,h=u=>u<=0||u>=1?0:u<.16?lt(0,.16,u):1-lt(.3,1,u);function f(u){let{position:d,forward:g}=u;a.set(0,0,0);for(let x of r){let p=d.x-g.x*x*n,m=d.z-g.z*x*n,_=Math.abs(p)<ft.halfWidth-.6*n&&Math.abs(m)<ft.halfDepth-.6*n,T=Ye(p,m,d.y+.25*n);if(_&&Math.abs(T-d.y)<.2*n){a.set(p-d.x,T-d.y,m-d.z);return}}}return{offset:new v,airborne:0,snap:0,landed:!1,update(u,d){l!==null&&u.alarm-l>.3&&(c=0,f(u)),l=u.alarm;let g=this.airborne>0;c+=d,this.snap=Math.max(h((c-t[0])/e),.8*h((c-t[1])/e)),this.airborne=c<i?1:0,this.landed=g&&this.airborne===0;let p=(.62*lt(t[0],t[0]+.12,c)+.38*lt(t[1],t[1]+.12,c))*(1-lt(s[0],s[1],c)),m=Math.sin(qe(c/i)**.6*Math.PI)*o;this.offset.copy(a).multiplyScalar(p).addScaledVector(u.up,m)}}}function U_({length:n}){let t=n/m3,e=fu(),i=e.bone(null),s=v3(e,i,t),r=M3(e,i,t),o=E3(e,i,t),a=w3(e,o[5],t),c=T3(e,o,t),l=[C_(e,i,t,1),C_(e,i,t,-1)],h=[];for(let V of[1,-1])h.push(R_(e,i,t,V,{hip:[.016,-.048,.064],lengths:[.075,.042,.058],thickness:.0072,banded:!1}),R_(e,i,t,V,{hip:[.018,-.049,.047],lengths:[.135,.105,.038],thickness:.0052,banded:!0}));let f=A3(e,i,t),u=e.build(mc({mottle:.22,glow:.35}),mc({glass:!0,mottle:.15,glow:.5})),d=new le;d.add(i,u),i.updateWorldMatrix(!1,!0);let g=r.whips.map((V,st)=>{let at=V.length>10,Ot=st<3?1:-1,it=at?[-.026,Ot*.095]:[st%3===0?-.055:.012,Ot*.04],rt=pu(V,{curl:it,sweep:at?.3:.26,ripple:at?.055:.065,pace:at?.8:1.1,seed:st*1.37+.4});return rt.fromBody=V[0].getWorldQuaternion(new kt).invert(),rt}),x=uu(f.map(({home:V,hip:st,limb:at},Ot)=>({home:V,hip:st,reach:at.longest,neighbours:C3[Ot]})),{stride:.17*t,lift:.045*t,swing:[.1,.3],reachUp:.13*t,reachDown:.11*t}),p=I3(n),m=I_*t,_={clock:0,started:!1,tuck:0,busy:0,calm:0,rise:0,pitch:0,roll:0,paddle:0,walked:0},T=new v,M=new v,E=new wt,b=new wt,R=new kt,y=new v,A=new v,C=new v,P=new v,N=new v,O=new v;function L(V,st){let at=0,Ot=0,it=0,rt=0,z=0;x.feet.forEach((te,ae)=>{C.subVectors(te.position,d.position);let jt=C.dot(V.up)-te.lift*x.gait.lift;at+=jt/6,ae%3===0&&(Ot+=jt/2),ae%3===2&&(it+=jt/2),ae<3?rt+=jt/3:z+=jt/3});let q=0;if(V.client){C.subVectors(V.client,d.position);let te=C.dot(V.forward);q=At(Math.atan2(C.dot(V.up)-m,Math.abs(te)),0,.6)*.6}let ht=Qt(7,st),mt=1-_.tuck,ut=Math.atan2(it-Ot,.3*t)*.6*mt;_.rise=ct(_.rise,at*.7*mt,ht),_.pitch=ct(_.pitch,ut-q-.2*_.tuck,ht),_.roll=ct(_.roll,Math.atan2(rt-z,.45*t)*.6*mt,ht);let Lt=1-.14*V.alarm-.22*_.calm,ue=-x.airborne*.012*t+Oe(_.clock*.9,3)*.002*t,qt=Math.sin(Math.max(0,-_.pitch))*.14*t;i.position.set(0,m*Lt+_.rise+ue+qt,0),me(i,_.pitch,0,_.roll),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),b.copy(E).invert()}function B(){let V=lt(0,1,_.tuck);for(let st=0;st<f.length;st++){let at=f[st],Ot=x.feet[st];C.copy(Ot.position).applyMatrix4(b).lerp(at.tucked,V),ko(at.limb,C,at.pole),me(at.tip,Ot.lift*.5+V*.4)}}function Z(V){let{clock:st,busy:at}=_,Ot=-i.position.y;V.client&&O.copy(V.client).applyMatrix4(b),h.forEach((it,rt)=>{let z=rt%2===1,ht=(st*(z?1.15:1.7)+rt*.37+(it.side>0?0:.5))%1,mt=lt(0,.3,ht)*(1-lt(.5,.85,ht)),ut=Oe(st*.7,rt+9);N.set(it.side*.01,-.062,.1).multiplyScalar(t),V.client?(P.copy(O),P.x+=(it.side*.05+ut*.04)*t,P.y+=(z?.02:-.03)*t):z?P.set(it.side*(.085+ut*.03)*t,Ot,(.2+ut*.04)*t):P.set(it.side*(.035+ut*.015)*t,Ot,(.15+ut*.02)*t);let Lt=z?[.07,-.13,.19]:[.028,-.1,.15];C.set(it.side*Lt[0],Lt[1]+.012*Oe(st*1.3,rt),Lt[2]),C.multiplyScalar(t);let ue=at*(.25+.75*mt);C.lerp(N,at*(1-mt)*.85).lerp(P,ue),ko(it.limb,C,it.pole);let qt=ct(.25,lt(.3,.1,ht)+lt(.8,.95,ht),at);me(it.finger,-.6*qt)});for(let it of l){let rt=Math.sin(st*9.5+it.side*1.3),z=Oe(st*.8,it.side+20);me(it.base,.05*z+at*.12*rt,it.side*.05*z),me(it.middle,at*.22*rt),me(it.end,.08*z-at*.2*rt)}}function X(V){let{clock:st,walked:at}=_,Ot=qe(V/(.25*t));o.forEach((z,q)=>{let ht=.025*Ot*Math.sin(at*46-q*.8),mt=.012*Oe(st*.6,q*.3);me(z,-(ht+mt+p.snap*R3[q]))});let it=.22+.12*Oe(st*.5,7),rt=qe(it+Math.max(p.snap,_.tuck)*.8);me(a.telson,.08*p.snap);for(let{outer:z,inner:q,side:ht}of a.blades)me(z,0,-ht*.52*rt),me(q,0,-ht*.24*rt)}function $(V,st){let at=qe(.18+V/(.3*t))*(1-.7*_.tuck)*(1-.6*_.calm);_.paddle+=st*dt*ct(1.4,3.6,at);for(let{stalk:Ot,fan:it,pair:rt}of c){let z=_.paddle-(4-rt)*1.15,q=Math.sin(z),ht=Math.max(0,-Math.cos(z));me(Ot,.42*at*q-.5*_.tuck),me(it,.75*at*ht)}}function H(V,st){R.copy(d.quaternion).invert(),A.copy(M).applyQuaternion(R).multiplyScalar(-.55/t),y.lerp(A,Qt(4,st));let at=.2+.8*V.display+(V.client?.25:0),Ot=qe(at)*(1-.7*_.calm);for(let it of g)C.copy(y).applyQuaternion(it.fromBody),it.update(_.clock,Ot,At(C.x,-.22,.22),At(C.y,-.22,.22));r.bases.forEach((it,rt)=>{let z=Oe(_.clock*.6,rt+30);me(it,.06*z*(1+Ot),.05*Oe(_.clock*.45,rt+40))}),s.eyes.forEach((it,rt)=>{me(it,.08*Oe(_.clock*1.1,rt+50),.1*Oe(_.clock*.7,rt+60))})}function K(V,st){_.clock+=st,p.update(V,st),cu(d,V.position,V.forward,V.up),d.position.add(p.offset),d.updateWorldMatrix(!0,!1);let at=T.distanceTo(d.position)>n*.6;M.subVectors(d.position,T).divideScalar(Math.max(st,1e-4)),T.copy(d.position);let Ot=at?0:M.length();_.walked+=Ot*st,!_.started||at||p.landed?(x.plantAll(d.matrixWorld),M.set(0,0,0),_.started=!0):p.airborne===0&&x.update(d.matrixWorld,M,st),_.tuck=ct(_.tuck,p.airborne,Qt(p.airborne?30:9,st)),_.busy=ct(_.busy,Math.max(V.picking,V.client?1:0),Qt(5,st)),_.calm=ct(_.calm,V.resting?1:0,Qt(1.5,st)),L(V,st),B(),Z(V),X(Ot),$(Ot,st),H(V,st)}return{object:d,update:K}}function B_(n,t,e,i,s){return .5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s)}function Mc(n,t,e){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[Math.max(i-1,0)],r=n[i],o=n[i+1],a=n[Math.min(i+2,n.length-1)],c=At((t-r[0])/(o[0]-r[0]),0,1);return B_(s[e],r[e],o[e],a[e],c)}function Wp(n,t,e){let i=Math.min(Math.floor(t),n.length-2),s=r=>n[At(r,0,n.length-1)][e];return B_(s(i-1),s(i),s(i+1),s(i+2),t-i)}function Wo(n,t){let e=r=>r>=t?1:Math.sqrt(Math.max(0,1-(1-r/t)**2)),i=r=>(Mc(n,r,1)+Mc(n,r,2))/2,s=r=>Math.max((Mc(n,r,1)-Mc(n,r,2))/2*e(r),.002);return{middle:i,halfDepth:s,top:r=>i(r)+s(r),bottom:r=>i(r)-s(r),halfWidth:r=>Math.max(Mc(n,r,3)*e(r),.002)}}var F_=.012;function P3(n,t,e){switch(n.root){case"back":return[e,t.top(e)-F_];case"belly":return[e,t.bottom(e)+F_];case"tail":return[.985,t.middle(1)+e*t.halfDepth(1)*.92];default:return[n.root[0],n.root[1]+e]}}function gu(n,t){let e=[],i=n.keys.length-1;for(let o=0;o<n.rays;o++){let a=o/(n.rays-1),c=a*i,l=Wp(n.keys,c,2)*Math.PI/180;e.push({along:a,isRay:!0,base:P3(n,t,Wp(n.keys,c,0)),direction:[Math.cos(l),Math.sin(l)],length:Wp(n.keys,c,1)})}let s=[e[0]],r=n.scallop??.96;for(let o=1;o<e.length;o++){let a=e[o-1],c=e[o],l=a.direction[0]+c.direction[0],h=a.direction[1]+c.direction[1],f=Math.hypot(l,h);s.push({along:(a.along+c.along)/2,isRay:!1,base:[(a.base[0]+c.base[0])/2,(a.base[1]+c.base[1])/2],direction:[l/f,h/f],length:(a.length+c.length)/2*r},c)}return s}function xu(n,t){return[n.base[0]+n.direction[0]*n.length*t,n.base[1]+n.direction[1]*n.length*t]}var L3=new xs(1,24,12,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),N3=.62,D3=`
  vEye = position;
  vSight = position - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
`,O3=`
  float inEye;
  {
    vec3 sight = normalize(vSight);
    float depth = max(vEye.z - ${N3.toFixed(2)}, 0.0) / max(-sight.z, 0.25);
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
`,U3=`
  {
    vec3 mirrored = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
    vec2 bar = mirrored.xz / max(mirrored.y, 0.05) - vec2(0.05, 0.25);
    float lamp = step(0.1, mirrored.y) * smoothstep(0.75, 0.6, abs(bar.x)) * smoothstep(0.24, 0.12, abs(bar.y));
    float room = smoothstep(0.35, 0.9, mirrored.z) * smoothstep(-0.2, 0.5, mirrored.y);
    totalEmissiveRadiance += (vec3(0.95, 1.0, 1.05) * lamp * 1.1 + vec3(0.35, 0.5, 0.6) * room * 0.07) * uLight * inEye;
    totalEmissiveRadiance += diffuseColor.rgb * 0.08 * uLight;
  }
`;function F3({profile:n,snout:t,eye:e}){let i=Wo(n,t),s=(e.height-i.middle(e.station))/i.halfDepth(e.station);return i.halfWidth(e.station)*Math.sqrt(Math.max(0,1-s*s))}function z_(n){let{station:t,height:e,radius:i,iris:s,ring:r,rim:o}=n.eye,a=n.eye.aside??F3(n)*.9,c=[1,-1].map(l=>{let h={uGaze:{value:new gt(0,0)},uSize:{value:new gt(.54,1)},uIris:{value:new tt(s)},uRing:{value:new tt(r)},uRim:{value:new tt(o)}},f=nu(En(new $n({roughness:.6,specularIntensity:.15}),{key:"eye",uniforms:h,vertexHead:"varying vec3 vEye, vSight;",vertex:D3,fragmentHead:`
          varying vec3 vEye, vSight;
          uniform vec2 uGaze, uSize;
          uniform vec3 uIris, uRing, uRim;
        `,albedo:O3,emissive:U3})),u=new Ht(L3,f),d=new v(l,.1,.22).normalize();return u.quaternion.setFromUnitVectors(new v(0,0,1),d),u.position.set(l*a,e,.5-t),u.scale.set(i,i,i*.55),{mesh:u,uniforms:h,side:l}});return{meshes:c.map(l=>l.mesh),glance(l,h){for(let f of c)f.uniforms.uGaze.value.set(-f.side*l*.45,h*.35)}}}var cn=Object.freeze({sMin:-.06,sMax:1.46,yMin:-.62,yMax:.62,width:1024,height:836}),Yo=Object.freeze([.03,-.43]),{sMin:Ec,sMax:qp,yMin:Xp,yMax:Yp,width:Xo,height:bc}=cn,Tn=n=>(n-Ec)/(qp-Ec)*Xo,An=n=>(Yp-n)/(Yp-Xp)*bc,qo=n=>n/(qp-Ec)*Xo,Lr=n=>(n-Ec)/(qp-Ec),Nr=n=>(n-Xp)/(Yp-Xp),_u=()=>Ki(Xo,bc);function Qi(n,t){n.beginPath(),t.forEach(([e,i],s)=>{s===0?n.moveTo(Tn(e),An(i)):n.lineTo(Tn(e),An(i))})}function ts(n,t,e=!1){n.beginPath();let i=t.length,s=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2];if(e){let r=s(t[i-1],t[0]);n.moveTo(Tn(r[0]),An(r[1]));for(let o=0;o<i;o++){let a=t[o],c=s(a,t[(o+1)%i]);n.quadraticCurveTo(Tn(a[0]),An(a[1]),Tn(c[0]),An(c[1]))}n.closePath();return}n.moveTo(Tn(t[0][0]),An(t[0][1]));for(let r=1;r<i-1;r++){let o=t[r],a=s(o,t[r+1]);n.quadraticCurveTo(Tn(o[0]),An(o[1]),Tn(a[0]),An(a[1]))}n.lineTo(Tn(t[i-1][0]),An(t[i-1][1]))}function ys(n,t,e){ts(n,t,!0),n.fillStyle=e,n.fill()}function ve(n,t,e,i){ts(n,t),n.strokeStyle=e,n.lineWidth=qo(i),n.lineCap="round",n.lineJoin="round",n.stroke()}function jp(n,t,e,i,s){n.beginPath(),n.arc(Tn(t),An(e),qo(i),0,Math.PI*2),n.fillStyle=s,n.fill()}function vs(n,t,e,i){let s=n.createLinearGradient(Tn(t[0]),An(t[1]),Tn(e[0]),An(e[1]));for(let[r,o]of i)s.addColorStop(r,o);return s}function Nn(n,t,e){n.save(),t(),n.clip(),e(),n.restore()}function k_(n,t){let{data:e}=n.getContext("2d").getImageData(0,0,Xo,bc),i=new Uint8Array(Xo*bc);for(let r=0;r<i.length;r++)i[r]=e[r*4];let s=_u();return s.getContext("2d").putImageData(du(i,Xo,bc,t/255,{flipped:!0}),0,0),s}var Dr=Object.freeze({body:0,dorsalSpiny:1,dorsalSoft:2,anal:3,tail:4,pelvic:5,pectoral:6}),yu=56,di=22,vu=5,H_=.5,V_=.32,Zo=n=>.5-n;function B3(){let n={position:[],uv:[],base:[],fin:[],index:[]};return n.add=(t,e,i,s,r,o,a)=>(n.position.push(t,e,i),n.uv.push(s,r),n.base.push(...o),n.fin.push(...a),n.position.length/3-1),n}function z3(n,t){let e=[0,0,Dr.body,0],i=[0,0,0],s=n.position.length/3;for(let h=0;h<=yu;h++){let f=(h/yu)**1.6*.9995+5e-4,u=t.middle(f),d=t.halfDepth(f),g=t.halfWidth(f);for(let x=0;x<di;x++){let p=x/di*dt,m=Math.cos(p),_=Math.sin(p),T=Math.sign(_)*Math.abs(_)**.85*g*(1+.1*m),M=u+d*m;n.add(T,M,Zo(f),Lr(f),Nr(M),i,e)}}for(let h=0;h<yu;h++)for(let f=0;f<di;f++){let u=s+h*di+f,d=s+h*di+(f+1)%di;n.index.push(u,u+di,d,d,u+di,d+di)}let r=t.middle(0),o=n.add(0,r,Zo(0),Lr(0),Nr(r),i,e),a=t.middle(1),c=n.add(0,a,Zo(1.002),Lr(1.002),Nr(a),i,e),l=s+yu*di;for(let h=0;h<di;h++){let f=(h+1)%di;n.index.push(o,s+f,s+h),n.index.push(c,l+h,l+f)}}function jo(n,t,e,i,s){let r=n.position.length/3;for(let a of t){let c=xu(a,0),l=s.base(c);for(let h=0;h<=vu;h++){let f=h/vu,u=a.length*f,d=[a.direction[0]*u,a.direction[1]*u],[g,x,p]=s.vertex(l,d),[m,_]=s.texture(c,d);n.add(g,x,p,m,_,l,[u,a.along,e,i])}}let o=vu+1;for(let a=0;a<t.length-1;a++)for(let c=0;c<vu;c++){let l=r+a*o+c,h=l+o;n.index.push(l,h,l+1,l+1,h,h+1)}}var Su={base:([n,t])=>[0,t,Zo(n)],vertex:(n,[t,e])=>[0,n[1]+e,n[2]-t],texture:([n,t],[e,i])=>[Lr(n+e),Nr(t+i)]},k3=(n,t)=>({base:([e,i])=>[t*n.halfWidth(e)*.42,i,Zo(e)],vertex:(e,[i,s])=>[e[0]-t*s*Math.sin(H_),e[1]+s*Math.cos(H_),e[2]-i],texture:([e,i],[s,r])=>[Lr(e+s),Nr(i+r)]}),H3=(n,t,e)=>({base:([i,s])=>{let r=(s-n.middle(i))/n.halfDepth(i),o=n.halfWidth(i)*Math.sqrt(Math.max(0,1-r*r));return[t*o*.96,s,Zo(i)]},vertex:(i,[s,r])=>[i[0]+t*s*Math.sin(V_),i[1]+r,i[2]-s*Math.cos(V_)],texture:([,i],[s,r])=>[Lr(Yo[0]+s),Nr(Yo[1]+(i-e[1])+r)]});function G_(n){let t=Wo(n.profile,n.snout),e=B3();z3(e,t);let{fins:i}=n,s=o=>gu(o,t);i.dorsalSpiny&&jo(e,s(i.dorsalSpiny),Dr.dorsalSpiny,1,Su),i.dorsalSoft&&jo(e,s(i.dorsalSoft),Dr.dorsalSoft,1,Su),jo(e,s(i.anal),Dr.anal,-1,Su),jo(e,s(i.tail),Dr.tail,1,Su);for(let o of[1,-1])jo(e,s(i.pelvic),Dr.pelvic,o,k3(t,o)),jo(e,s(i.pectoral),Dr.pectoral,o,H3(t,o,i.pectoral.root));let r=new oe;return r.setAttribute("position",new Wt(e.position,3)),r.setAttribute("uv",new Wt(e.uv,2)),r.setAttribute("aBase",new Wt(e.base,3)),r.setAttribute("aFin",new Wt(e.fin,4)),r.setIndex(e.index),r.computeVertexNormals(),r}var V3={normalScale:new gt(.8,.8),roughness:.5,clearcoat:.3,clearcoatRoughness:.35,side:ke},G3={color:14869218,roughness:.46,specularIntensity:.55,transparent:!0,alphaTest:.04},W3=`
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
`,X3=`
  {
    float s = 0.5 - position.z;
    float slope = (swing(s + 0.01) - swing(s - 0.01)) / 0.02;
    objectNormal.z += slope * objectNormal.x;
  }
`,Y3=`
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
`,q3=`
  totalEmissiveRadiance += diffuseColor.rgb * (0.08 + 0.1 * vFin) * uLight;
`,j3=`
  {
    vec3 pigment = diffuseColor.rgb;
    float facing = saturate(dot(normal, normalize(vViewPosition)));
    float rim = pow(1.0 - facing, 2.5);
    float fromAbove = 0.5 + 0.5 * vFacingUp;
    float inBody = 0.05 + 0.07 * fromAbove + 0.12 * rim;
    float inFin = 0.26;
    totalEmissiveRadiance += pigment * mix(inBody, inFin, vFin) * uLight;
  }
`;function W_(n,t){let{swim:e,head:i}=t,s={uBeat:{value:0},uStroke:{value:.2},uCurl:{value:0},uBreath:{value:0},uTailSpread:{value:1},uFinWave:{value:0},uErect:{value:new ce(1,1,1,1)},uRow:{value:new ce(.3,.3,.3,.3)},uSwim:{value:new v(e.waveNumber,e.tailSwing,e.headShare)},uHead:{value:new gt(i.gillStation,i.mouth[0][1])}},{isSculpted:r}=t,o=new $n({map:n.map,normalMap:n.normalMap,...r?G3:V3});return r&&(o.defines.SCULPTED=""),nu(En(o,{key:r?"fish-sculpted":"fish",uniforms:s,vertexHead:W3,vertexNormal:X3,vertex:Y3,keepInsideTank:!0,keepOutOfRock:!0,fragmentHead:"varying float vFin;",emissive:r?j3:q3})),{material:o,uniforms:s}}var Mu=64;function Z3(n){let t=Wo(n.profile,n.snout),e=[];for(let s=0;s<=Mu;s++){let r=s/Mu;e.push([r,t.top(r)])}for(let s=Mu;s>=0;s--){let r=s/Mu;e.push([r,t.bottom(r)])}let i={};for(let[s,r]of Object.entries(n.fins)){let o=gu(r,t),a=s==="pectoral"?[Yo[0]-r.root[0],Yo[1]-r.root[1]]:[0,0],c=(f,u)=>{let[d,g]=xu(f,u);return[d+a[0],g+a[1]]},l=o.map(f=>c(f,-.08)),h=o.map(f=>c(f,1));i[s]={edge:h,outline:[...l,...h.slice().reverse()],rays:o.filter(f=>f.isRay).map(f=>[c(f,0),c(f,1)]),band:f=>o.map(u=>c(u,f))}}return{body:t,outline:e,fins:i}}function K3(n,t,{shade:e,shine:i}){for(let s of Object.values(t.fins))Nn(n,()=>Qi(n,s.outline),()=>{for(let[r,o]of s.rays)ve(n,[r,o],e,.0045),ve(n,[[r[0]+.004,r[1]],[o[0]+.004,o[1]]],i,.002)})}function X_(n,t,e){let{size:i,from:s}=t.scales,{body:r}=n,o=0;for(let a=-.4;a<.4;a+=i*.86,o++)for(let c=s+o%2*i*.5;c<1;c+=i)a<r.top(c)-i*.3&&a>r.bottom(c)+i*.3&&e(c,a)}function $3(n,t,e){let i=qo(e.scales.size*.62);n.lineWidth=Math.max(1,i*.16),n.strokeStyle=e.scales.edge,X_(t,e,(s,r)=>{n.beginPath(),n.arc(Tn(s)-i*.5,An(r),i,-1.15,1.15),n.stroke()})}function J3(n,t){let{body:e}=t;Nn(n,()=>ts(n,t.outline,!0),()=>{let i=e.top(.4),s=e.bottom(.4);n.fillStyle=vs(n,[0,i],[0,s],[[0,"rgba(20, 10, 0, 0.30)"],[.3,"rgba(20, 10, 0, 0.0)"],[.72,"rgba(255, 255, 255, 0.0)"],[1,"rgba(255, 255, 255, 0.20)"]]),n.fillRect(0,0,cn.width,cn.height)})}function Q3(n,t,{line:e,soft:i}){let{gillCover:s,cheek:r,mouth:o,nostril:a}=t.head;ve(n,s,i,.012),ve(n,s,e,.004),r&&ve(n,r,i,.006),ve(n,o.map(([c,l])=>[c,l+.008]),"rgba(255, 255, 255, 0.22)",.008),ve(n,o,e,.009),n.beginPath(),n.arc(Tn(a[0]),An(a[1]),qo(.004),0,Math.PI*2),n.fillStyle=e,n.fill()}function tC(n,t){let e=_u(),i=e.getContext("2d");return n.paint(i,t),K3(i,t,n.rayInk),Nn(i,()=>ts(i,t.outline,!0),()=>$3(i,t,n)),J3(i,t),Q3(i,n,n.headInk),e}function eC(n,t){let e=_u(),i=e.getContext("2d");i.fillStyle="rgb(128, 128, 128)",i.fillRect(0,0,cn.width,cn.height);let s=qo(n.scales.size*.6);Nn(i,()=>ts(i,t.outline,!0),()=>{X_(t,n,(a,c)=>{let l=Tn(a),h=i.createLinearGradient(l-s,0,l+s*.6,0);h.addColorStop(0,"rgba(96, 96, 96, 0.9)"),h.addColorStop(1,"rgba(176, 176, 176, 0.9)"),i.fillStyle=h,i.beginPath(),i.arc(l-s*.4,An(c),s,-1.3,1.3),i.fill()})});for(let a of Object.values(t.fins))ys(i,a.outline,"rgb(116, 116, 116)"),Nn(i,()=>Qi(i,a.outline),()=>{for(let c of a.rays)ve(i,c,"rgb(200, 200, 200)",.006)});let{gillCover:r,mouth:o}=n.head;return ve(i,r.map(([a,c])=>[a+.008,c]),"rgb(70, 70, 70)",.012),ve(i,r.map(([a,c])=>[a-.006,c]),"rgb(180, 180, 180)",.012),ve(i,o,"rgb(40, 40, 40)",.008),i.filter="blur(1.2px)",i.drawImage(e,0,0),i.filter="none",e}function Y_(n){let t=Z3(n),e=new Kn(tC(n,t));e.colorSpace=De,e.anisotropy=4;let i=new Kn(k_(eC(n,t),2.2));return i.anisotropy=4,{map:e,normalMap:i}}var q_={sciName:"Amphiprion ocellaris",isSculpted:!0,totalLength:1.25,snout:.05,profile:[[0,.032,-.066,.04],[.025,.066,-.09,.054],[.06,.103,-.112,.069],[.1,.134,-.13,.08],[.15,.171,-.153,.092],[.22,.207,-.18,.102],[.3,.229,-.2,.107],[.4,.237,-.212,.107],[.5,.227,-.211,.099],[.6,.2,-.194,.085],[.7,.163,-.164,.067],[.8,.124,-.13,.049],[.88,.1,-.105,.036],[.94,.092,-.095,.026],[1,.094,-.096,.011]],eye:{station:.131,height:.05,radius:.0402,aside:.0735,iris:9191188,ring:13208133,rim:2756358},head:{mouth:[[0,-.019]],gillStation:.3},swim:{waveNumber:4.8,tailSwing:.15,headShare:.1,restBeat:2.2,beatPerSpeed:1.7,rowRate:2.4,waddle:.09}};function nC(n,t){ys(n,t.outline,"#f8f1c8"),Nn(n,()=>Qi(n,t.outline),()=>{n.fillStyle=vs(n,[0,.12],[0,.6],[[0,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.9)"]]),n.fillRect(0,0,cn.width,cn.height),ve(n,t.rays[0],"#e2553a",.008)})}function j_(n,t){Nn(n,()=>Qi(n,t.outline),()=>{ve(n,t.band(.12),"rgba(250, 214, 120, 0.55)",.03),ve(n,t.band(.58),"rgba(140, 18, 30, 0.85)",.028),ve(n,t.edge,"#3a0c18",.03),ve(n,t.band(.86),"rgba(170, 90, 220, 0.7)",.006)})}function iC(n,t){Nn(n,()=>Qi(n,t.outline),()=>{let e=t.rays[0],i=t.rays[t.rays.length-1];ve(n,e,"#16060a",.05),ve(n,i,"#16060a",.05),ve(n,t.rays[4],"rgba(20, 6, 10, 0.7)",.014),ve(n,t.rays[t.rays.length-5],"rgba(20, 6, 10, 0.7)",.014),ve(n,t.edge,"rgba(240, 120, 60, 0.5)",.01)})}function sC(n,t){let{fins:e,body:i}=t;n.fillStyle=vs(n,[0,0],[1.3,0],[[0,"#f4d75e"],[.07,"#f9eaa2"],[.16,"#f8f4ea"],[.3,"#f5efe6"],[.38,"#f8cf96"],[.46,"#f59448"],[.56,"#e44d2b"],[.66,"#b82022"],[.76,"#6e121a"],[.86,"#3d0a10"],[1,"#2a070c"]]),n.fillRect(0,0,cn.width,cn.height),Nn(n,()=>ts(n,t.outline,!0),()=>{n.fillStyle=vs(n,[0,i.top(.3)],[0,i.bottom(.3)],[[0,"rgba(190, 150, 220, 0.3)"],[.5,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.2)"]]),n.fillRect(0,0,cn.width*.4,cn.height);let s=[0,.05,.1,.16,.22].map(r=>[r,i.top(r)-.006]);ve(n,s,"rgba(176, 80, 200, 0.75)",.022)}),nC(n,e.dorsalSpiny),j_(n,e.dorsalSoft),j_(n,e.anal),iC(n,e.tail),ys(n,e.pelvic.outline,"#efe6c8"),ys(n,e.pectoral.outline,"#e9e2cc")}var Z_={sciName:"Nemateleotris magnifica",totalLength:1.22,snout:.04,profile:[[0,.04,-.045,.036],[.04,.066,-.066,.05],[.09,.084,-.084,.058],[.16,.097,-.098,.062],[.27,.104,-.106,.061],[.42,.105,-.107,.057],[.6,.096,-.098,.049],[.78,.079,-.079,.037],[.91,.061,-.06,.024],[1,.055,-.053,.015]],fins:{dorsalSpiny:{root:"back",rays:6,scallop:1,keys:[[.235,.52,76],[.25,.47,74],[.272,.3,69],[.3,.15,61],[.335,.1,53],[.37,.07,45]]},dorsalSoft:{root:"back",rays:24,scallop:.97,keys:[[.41,.07,63],[.5,.1,56],[.68,.115,50],[.85,.125,42],[.935,.1,25]]},anal:{root:"belly",rays:22,scallop:.97,keys:[[.47,.06,-63],[.56,.095,-56],[.72,.11,-50],[.86,.12,-42],[.935,.095,-25]]},tail:{root:"tail",rays:17,keys:[[1,.2,17],[.5,.232,8],[0,.215,0],[-.5,.232,-8],[-1,.2,-17]]},pelvic:{root:"belly",rays:6,keys:[[.2,.08,-68],[.215,.17,-57],[.235,.15,-47],[.255,.08,-36]]},pectoral:{root:[.215,-.012],rays:15,keys:[[.022,.07,34],[.012,.105,18],[0,.12,2],[-.012,.108,-14],[-.022,.07,-31]]}},eye:{station:.085,height:.03,radius:.035,iris:15327150,ring:3158074,rim:13613146},head:{gillStation:.2,gillCover:[[.165,.07],[.195,.04],[.206,0],[.195,-.045],[.165,-.075]],cheek:null,mouth:[[0,-.01],[.02,-.016],[.034,-.026]],nostril:[.03,.03]},scales:{size:.012,from:.22,edge:"rgba(80, 30, 20, 0.08)"},rayInk:{shade:"rgba(90, 20, 20, 0.22)",shine:"rgba(255, 235, 200, 0.2)"},headInk:{line:"rgba(120, 90, 40, 0.5)",soft:"rgba(140, 110, 60, 0.16)"},swim:{waveNumber:6.2,tailSwing:.095,headShare:.05,restBeat:2,beatPerSpeed:2,rowRate:2.8,waddle:0},paint:sC};var rC="#8f2bb6",K_="#ffd21c",wc=[.4,.62],oC=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function aC(n){let e=0;for(let i=-.4;i<.45;i+=.014*.86,e++){let s=0;for(let r=wc[0]+e%2*.014*.5;r<wc[1];r+=.014,s++){let o=(r-wc[0])/(wc[1]-wc[0]),a=oC(s,e)<o;r>.5===a||jp(n,r,i,.014*.46,a?K_:"#9632b8")}}}function cC(n){ve(n,[[0,0],[.06,.028],[.12,.048],[.215,.082]],"#1b0f24",.016),ve(n,[[.02,-.02],[.08,-.004],[.16,.012],[.22,.03]],"#f0b62a",.007)}function lC(n,t){let{fins:e}=t;Nn(n,()=>Qi(n,e.dorsalSpiny.outline),()=>jp(n,.325,.215,.03,"#120a18")),ys(n,e.pelvic.outline,"#7a249e"),ve(n,e.pelvic.rays[1],"#c44ccc",.01),ys(n,e.pectoral.outline,"#9a48bc");for(let i of["dorsalSpiny","dorsalSoft","anal"])Nn(n,()=>Qi(n,e[i].outline),()=>ve(n,e[i].edge,"rgba(120, 170, 255, 0.55)",.012))}function hC(n,t){n.fillStyle=vs(n,[0,0],[1.25,0],[[0,"#7a22a8"],[.3,rC],[.4,"#a236b4"],[.42,K_],[.8,"#ffc41a"],[1,"#ffb420"]]),n.fillRect(0,0,cn.width,cn.height),aC(n),Nn(n,()=>ts(n,t.outline,!0),()=>{n.fillStyle=vs(n,[0,.02],[0,-.16],[[0,"rgba(214, 70, 170, 0)"],[1,"rgba(214, 70, 170, 0.28)"]]),n.fillRect(0,0,cn.width*.42,cn.height)}),lC(n,t),cC(n)}var $_={sciName:"Gramma loreto",totalLength:1.26,snout:.05,profile:[[0,.04,-.05,.036],[.05,.072,-.078,.05],[.11,.1,-.106,.062],[.19,.127,-.132,.072],[.3,.147,-.151,.077],[.43,.152,-.156,.076],[.57,.139,-.145,.067],[.71,.114,-.118,.053],[.84,.088,-.09,.037],[.93,.074,-.074,.026],[1,.07,-.07,.017]],fins:{dorsalSpiny:{root:"back",rays:12,scallop:.9,keys:[[.26,.05,80],[.3,.085,74],[.4,.095,67],[.5,.095,61],[.6,.09,56]]},dorsalSoft:{root:"back",rays:11,keys:[[.61,.1,56],[.68,.14,49],[.76,.168,39],[.83,.15,27],[.885,.09,14]]},anal:{root:"belly",rays:12,keys:[[.58,.05,-74],[.63,.11,-61],[.72,.15,-47],[.81,.152,-31],[.885,.09,-14]]},tail:{root:"tail",rays:17,keys:[[1,.27,27],[.6,.235,14],[0,.185,0],[-.6,.235,-14],[-1,.27,-27]]},pelvic:{root:"belly",rays:6,scallop:.9,keys:[[.3,.1,-60],[.31,.29,-31],[.33,.2,-25],[.352,.1,-18]]},pectoral:{root:[.27,-.03],rays:15,keys:[[.026,.09,34],[.014,.14,18],[0,.16,2],[-.014,.145,-14],[-.026,.09,-31]]}},eye:{station:.105,height:.042,radius:.034,iris:14263868,ring:1773348,rim:4856432},head:{gillStation:.235,gillCover:[[.19,.1],[.228,.06],[.243,0],[.228,-.065],[.19,-.105]],cheek:[[.14,.01],[.158,-.04],[.146,-.085]],mouth:[[0,-.014],[.028,-.02],[.048,-.03]],nostril:[.04,.04]},scales:{size:.02,from:.25,edge:"rgba(40, 0, 60, 0.14)"},rayInk:{shade:"rgba(60, 20, 70, 0.26)",shine:"rgba(255, 240, 200, 0.22)"},headInk:{line:"rgba(40, 8, 60, 0.6)",soft:"rgba(50, 10, 70, 0.2)"},swim:{waveNumber:5.6,tailSwing:.11,headShare:.06,restBeat:1.8,beatPerSpeed:1.9,rowRate:2,waddle:0},paint:hC};var Q_=Object.freeze({clown:q_,gramma:$_,firefish:Z_}),bu=new Map;function ty(n,t){bu.set(n,t)}function uC(n){if(!bu.has(n)){let t=Q_[n];bu.set(n,{geometry:G_(t),skin:Y_(t)})}return bu.get(n)}var J_=new v(0,1,0),fC=new v,dC=new v(0,0,1),Ss={matrix:new wt,target:new kt,twist:new kt},pC=n=>Math.atan2(Math.sin(n),Math.cos(n));function ey(n,{length:t,isMirrored:e=!1}){let i=e?-1:1,s=Q_[n],{swim:r}=s,{geometry:o,skin:a}=uC(n),{material:c,uniforms:l}=W_(a,s),h=z_(s),f=new Ht(o,c);f.castShadow=!0,f.frustumCulled=!1;let u=new le;u.add(f,...h.meshes),u.scale.setScalar(t/s.totalLength),u.scale.x*=i;let d={beat:Math.random()*dt,row:Math.random()*dt,breath:Math.random()*dt,finWave:Math.random()*dt,stroke:.2,turn:0,heading:null,speed:0,braking:0,inverted:0,glanceTimer:0,glance:new gt,glanceTarget:new gt,placed:!1};function g(x,p){let m=x.velocity.length()/t,_=1-lt(.25,1.1,m),T=Math.max(x.effort,x.alarm,x.display*.8),M=Math.atan2(x.forward.x,x.forward.z),E=d.heading===null||p<=0?0:pC(M-d.heading)/p;d.heading=M,d.turn+=(At(E,-4,4)-d.turn)*Qt(6,p);let b=Math.min(Math.abs(d.turn)/2,1),R=p>0?At((d.speed-m)/p/3,0,1):0;d.braking+=(R-d.braking)*Qt(R>d.braking?12:3,p),d.speed=m;let y=.1+.9*T;d.stroke+=(y-d.stroke)*Qt(y>d.stroke?14:3.5,p);let A=r.restBeat+r.beatPerSpeed*Math.min(m,3)+x.display*5;d.beat+=dt*A*p,l.uBeat.value=d.beat,l.uStroke.value=d.stroke;let C=d.turn*i;l.uCurl.value=At(C*.4,-1,1),l.uTailSpread.value=.72+.36*d.stroke,d.row+=dt*r.rowRate*(.6+.8*_)*p;let P=.1+.32*_+.5*d.braking,N=.16+.44*_,O=P+N*(.5+.5*Math.sin(d.row))+Math.max(0,-C)*.15,L=P+N*(.5+.5*Math.sin(d.row+Math.PI*.9))+Math.max(0,C)*.15,B=l.uRow.value,Z=Qt(9,p);B.z+=(B.x-B.z)*Z,B.w+=(B.y-B.w)*Z,B.x=O,B.y=L;let X=Math.max(_*.8,b,x.alarm,x.display,d.braking),$=l.uErect.value,H=Qt(5,p),K=.4+.6*X;if(n==="firefish"){let st=Math.sin(d.finWave*.42)>.1?1:.15,at=Math.max(0,Math.sin(d.finWave*1.15))*st;K=x.alarm>.3?.1:.5+.5*(x.display>0?at:.3)}$.x+=(K-$.x)*Qt(n==="firefish"?16:5,p),$.y+=(.7+.3*X-$.y)*H,$.z+=(.65+.35*X-$.z)*H,$.w+=(.3+.7*Math.max(d.braking,_*.7,x.alarm)-$.w)*H,d.finWave+=(3+4*_)*p,l.uFinWave.value=d.finWave,d.breath+=dt*(1.4+1.3*T+(x.posing?.6:0))*p,l.uBreath.value=d.breath,d.glanceTimer-=p,d.glanceTimer<=0&&(d.glanceTimer=.5+Math.random()*1.6,d.glanceTarget.set(Math.random()*1.4-.4,Math.random()*1.2-.6)),d.glance.lerp(d.glanceTarget,Qt(18,p)),h.glance(At(d.glance.x+b*.5,-1,1),d.glance.y),Ss.matrix.lookAt(x.forward,fC,J_),Ss.target.setFromRotationMatrix(Ss.matrix);let V=At(-d.turn*.12,-.4,.4);if(n==="gramma"){let{x:st,y:at,z:Ot}=x.position,it=Jt(st,at+.4,Ot)<.1&&m<.9;d.inverted+=((it?1:0)-d.inverted)*Qt(1.6,p),V+=d.inverted*2.7}if(Ss.target.multiply(Ss.twist.setFromAxisAngle(dC,V)),r.waddle){let st=Math.sin(d.beat)*i*r.waddle*(.4+.6*d.stroke);Ss.target.multiply(Ss.twist.setFromAxisAngle(J_,st))}d.placed?u.quaternion.slerp(Ss.target,Qt(14,p)):u.quaternion.copy(Ss.target),d.placed=!0,u.position.copy(x.position)}return{object:u,update:g,sciName:s.sciName}}var ny=Object.freeze({clown:"Amphiprion ocellaris",gramma:"Gramma loreto",firefish:"Nemateleotris magnifica",shrimp:"Lysmata amboinensis",hermit:"Clibanarius tricolor"}),mC=.26;function gC(n){let t={length:n.length};return n.species==="shrimp"?U_(t):n.species==="hermit"?w_(t):ey(n.species,{...t,isMirrored:n.id==="clown-male"})}function iy(n){let t=new Map,e=[];function i(s){let r=!1;return s.forEach((o,a)=>{let c=e[a];if(c?.shell===o.shell)return;c&&n.remove(c.object);let l=__(o.shell,{length:mC});l.position.copy(o.position),l.rotation.y=a*2.1,n.add(l),e[a]={shell:o.shell,object:l},r=!0}),r}return{add(s){let r=gC(s);t.set(s.id,r),n.add(r.object),r.update(s.view,0)},syncSpareShells:i,get objects(){return[...t.values()].map(s=>s.object)},update(s,r){for(let o of s.animals)t.get(o.id).update(o.view,r);return i(s.spareShells)}}}var sy=2e4,xC=4096;function _C(n){let[t,e]=new Uint32Array(n,0,2),i=8,s=(l,h)=>{let f=new l(n,i,h);return i+=f.byteLength,f},r=(l,h)=>Float32Array.from(l,f=>f/h),o=(l,h,f)=>new xe(l,h,f),a=new oe,c=r(s(Int16Array,t*3),sy);return a.setAttribute("position",o(c,3)),a.setAttribute("aBase",o(r(s(Int16Array,t*3),sy),3)),a.setAttribute("aFin",o(r(s(Int16Array,t*4),xC),4)),a.setAttribute("uv",o(s(Uint16Array,t*2),2,!0)),a.setAttribute("normal",o(s(Int8Array,t*4),4,!0)),a.setIndex(o(s(Uint16Array,e),1)),a}async function ry(n,t){let e=new Image;e.src=n,await e.decode();let i=new fn(e);return i.colorSpace=t,i.anisotropy=8,i.needsUpdate=!0,i}async function oy(n){let[t,e,i]=await Promise.all([fetch(n("clown.bin")).then(async s=>{if(!s.ok)throw new Error(`reef-tank: no clownfish (${s.status})`);return _C(await s.arrayBuffer())}),ry(n("clown-color.webp"),De),ry(n("clown-normal.webp"),ni)]);return{geometry:t,skin:{map:e,normalMap:i}}}var ay=80,Eu=[13124908,14259514,7313978,10115628,14725722].map(n=>new tt(n)),yC=9,vC=new kt().setFromEuler(new $e(-Math.PI/2,0,0)),SC=je({instanced:!0,glsl:"glow = 1.0;"}),cy=new wt,ly=new $e,hy=new kt,wu=new v,uy=new v;function fy(n){let t=new dr(.03,6),e=t.attributes.position;for(let s=1;s<e.count;s++)e.setZ(s,(s%2?1:-1)*.006);t.computeVertexNormals(),Uo(t,16777215);let i=new dn(t,Ze(SC,{fluorescence:.12}),ay);return i.frustumCulled=!1,i.count=0,i.setColorAt(0,Eu[0]),n.add(i),{update(s,r){let o=0;for(let a of s){if(o>=ay||a.delay>pc)continue;if(wu.copy(a.position),a.delay>0){let l=qe(a.delay/pc),h=r(a);wu.set(a.position.x,ft.waterLevel,a.position.z).lerp(h,l),wu.y+=Math.sin(l*Math.PI)*.12}let c=a.tumble-a.delay*yC;ly.set(c,c*.7,Math.sin(c*.6)),hy.setFromEuler(ly).slerp(vC,a.lying),uy.setScalar(.75+.5*(a.look*7.3%1)),cy.compose(wu,hy,uy),i.setMatrixAt(o,cy),i.setColorAt(o,Eu[Math.floor(a.look*Eu.length)%Eu.length]),o++}i.count=o,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}}var Rn=Object.freeze(new v(0,1,0)),Ko=Math.PI*(3-Math.sqrt(5)),Dn=class{positions=[];colors=[];glows=[];uvs=[];indices=[];get vertexCount(){return this.positions.length/3}add(t,e,i=0,s=0,r=0){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.glows.push(i),this.uvs.push(s,r),this.vertexCount-1}toGeometry(){let t=new oe;return t.setAttribute("position",new Wt(this.positions,3)),t.setAttribute("color",new Wt(this.colors,3)),t.setAttribute("glow",new Wt(this.glows,1)),t.setAttribute("uv",new Wt(this.uvs,2)),t.setIndex(this.indices),t.computeVertexNormals(),t}};function Ve(n,t,e,i,{wrap:s=!1,flip:r=!1}={}){let o=s?i:i-1;for(let a=0;a<e-1;a++)for(let c=0;c<o;c++){let l=t+a*i+c,h=t+a*i+(c+1)%i,f=l+i,u=h+i;r?n.push(l,h,f,h,u,f):n.push(l,f,h,h,f,u)}}function Gn(n,t,e,i){for(let s=0;s<e;s++){let r=t+s,o=t+(s+1)%e;n.push(r,i,o)}}function Tu(n,t,e,i){t?e.copy(t):e.set(n.y,-n.x,.013),e.addScaledVector(n,-e.dot(n)).normalize(),i.crossVectors(e,n)}function $o(n,t,e,i){return i.copy(n.centre).addScaledVector(n.side,Math.cos(t)*e).addScaledVector(n.other,Math.sin(t)*e)}var my=.12,MC=.08,Zp=.004,bC=[["x",ft.halfWidth],["z",ft.halfDepth]],dy=new v,py=new v;function gy({x:n,z:t,fromY:e=4,scale:i=1},{sink:s=.04,upright:r=.5}={}){let o=Ye(n,t,e),a=Pi(n,o,t,new v);Jt(n,o,t)>MC&&a.copy(Rn),a.lerp(Rn,r).normalize();let c=new v(n,o-s,t),l=new kt().setFromUnitVectors(Rn,a),h=new wt().compose(c,l,new v(i,i,i));return{position:c,quaternion:l,scale:i,up:a,matrix:h,inverse:h.clone().invert()}}function xy(n,t){return n.position.copy(t.position),n.quaternion.copy(t.quaternion),n.scale.setScalar(t.scale),n}function Au(n,t){let e=n.y-on(n.x,n.z);if(Jt(n.x,n.y,n.z)<e){for(let i=0;i<8;i++)Pi(n.x,n.y,n.z,t),n.addScaledVector(t,-.9*Jt(n.x,n.y,n.z));if(Pi(n.x,n.y,n.z,t),n.y>=on(n.x,n.z))return!0}return n.y=on(n.x,n.z),t.copy(Rn),!1}function _y(n,t,e,i){let s=0,r=Jt(n.x,n.y,n.z);for(;r>Zp&&s<e;){let o=Math.max(r*.7,Zp);n.addScaledVector(t,o),s+=o,r=Jt(n.x,n.y,n.z)}return Pi(n.x,n.y,n.z,i),r<=Zp&&n.y>=on(n.x,n.z)}function Kp(n,t,e=0){let i=1/0;for(let[s,r]of bC){let o=r-my-e,a=t[s];a>1e-6&&(i=Math.min(i,(o-n[s])/a)),a<-1e-6&&(i=Math.min(i,(-o-n[s])/a))}return Math.max(i,0)}function yy(n,t,e,i=0){return dy.copy(t).applyMatrix4(n.matrix),py.copy(e).transformDirection(n.matrix),Kp(dy,py,i)/n.scale}function $p(n,t,e=0){let i=my+e;return Math.abs(n)<=ft.halfWidth-i&&Math.abs(t)<=ft.halfDepth-i}var EC=1.35*Zs.flow,Ru=`
  // What the water does to a soft thing at 'anchor' (tank space): the shared
  // current, plus a small motion of its own that 'phase' sets apart from its
  // neighbours'. Scaled so that it swings between about -1 and 1 at the
  // tank's normal flow: multiply by how far the tip should travel.
  vec3 drift(vec3 anchor, float phase) {
    vec3 own = vec3(sin(uTime * 0.83 + phase), 0.0, cos(uTime * 0.61 + phase * 1.7));
    return (current(anchor, uTime) + own * uFlow * 0.16) / ${EC.toFixed(4)};
  }

  // Turns a nudge given in tank space into the space 'transformed' lives in.
  vec3 tankToLocal(vec3 nudge) {
    return inverse(mat3(modelMatrix) * mat3(instanceMatrix)) * nudge;
  }
`;var Iu={sciName:"Caulerpa prolifera",baseColor:1532970,tipColor:8376134,sway:.1,curl:.07,twist:1.1,wave:.5,midrib:!0,castShadow:!0},vy={sciName:"Chlorodesmis fastigiata",baseColor:1799206,tipColor:9429072,sway:.04,curl:.05,twist:2,wave:0},e0={sciName:"Gracilaria hayi",baseColor:6033190,tipColor:13779808,sway:.03,curl:0,twist:.6,wave:.3},wC=[{x:-1.8,z:-1.45,radius:.4,blades:50,length:.95,halfWidth:.06},{x:1.85,z:-1.4,radius:.4,blades:50,length:1.2,halfWidth:.06},{x:-.6,z:-1.6,radius:.3,blades:26,length:.95,halfWidth:.055},{x:.8,z:-1.65,radius:.28,blades:20,length:.7,halfWidth:.055},{x:-2,z:-1,radius:.22,blades:18,length:.75,halfWidth:.055},{x:1.95,z:-.8,radius:.26,blades:26,length:.75,halfWidth:.055},{x:-.72,z:.92,radius:.13,blades:12,length:.42,halfWidth:.045}],TC=.95,Cu=.125,AC=10,My={x:-.18,z:.88,fromY:1.2,radius:.11,hairs:800},RC=3,CC=[{x:-1.95,z:.28,fromY:1.2,stems:5,jointLength:.16},{x:.5,z:-.95,fromY:1.2,stems:4,jointLength:.15},{x:1.9,z:-.62,fromY:1.4,stems:4,jointLength:.15}],Sy=4,Jp=.78,IC=3,PC=.3,LC=`
  attribute vec4 root;    // xyz: where the plant holds on (tank space); w: how far it reaches

  uniform float uSway;    // how far the current carries the tips, in tank units
  uniform float uCurl;    // lasting bend of every plant, as the offset of its tips
  uniform float uTwist;   // most that a ribbon turns about its own length, in radians
  uniform float uWave;    // depth of the ripples along a ribbon, in half-widths

  varying vec2 vRibbon;   // across the ribbon (0..1) and along it (0 at its foot .. 1 at its end)
  varying float vSeed;    // a number of its own for every ribbon, 0..1

  ${Ru}

  vec2 turned(vec2 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }
`,NC=`
  float ribbonSeed = fract(float(gl_InstanceID) * 0.6180339 + 0.17);
  float ribbonTwist = uTwist * (ribbonSeed * 2.0 - 1.0) * position.y;
  objectNormal.xz = turned(objectNormal.xz, ribbonTwist);
`,DC=`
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
`,OC=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uMidrib;  // 1 for blades with a midrib, 0 for plain ribbons

  varying vec2 vRibbon;
  varying float vSeed;
`,UC=`
  float fromMidrib = abs(vRibbon.x - 0.5) * 2.0;
  vec3 frond = mix(uBaseColor, uTipColor, vRibbon.y * vRibbon.y) * mix(0.7, 1.25, vSeed);
  frond *= 1.0 - 0.3 * uMidrib * smoothstep(0.14, 0.0, fromMidrib);
  frond *= 0.84 + 0.32 * valueNoise(vec3(vRibbon * vec2(5.0, 24.0), vSeed * 50.0));
  diffuseColor.rgb = frond;
`,FC=`
  totalEmissiveRadiance += frond * 0.16 * uLight;
`;function BC(n){let t=.16+.84*Math.min(1,n/.3)**2,e=Math.sqrt(Math.max(0,1-Math.max(0,(n-.8)/.2)**2));return t*e}var zC=n=>1-.7*n;function kC(n){let t=.55+.45*Math.min(n/.7,1),e=1-Math.max(0,n-.7);return t*e}function Qp(n,t,e){let i=e?[-1,0,1]:[-1,1],s=[],r=[];for(let c=0;c<=n;c++){let l=1-(1-c/n)**1.5,h=t(l);for(let f of i)s.push(f*h,l,f===0?-h*PC:0),r.push((f+1)/2,l)}let o=[];Ve(o,0,n+1,i.length);let a=new oe;return a.setAttribute("position",new Wt(s,3)),a.setAttribute("uv",new Wt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function t0(n,t,e,i){let s=En(new ui({roughness:.5,side:ke}),{key:"garden-ribbons",uniforms:{uSway:{value:e.sway},uCurl:{value:e.curl},uTwist:{value:e.twist},uWave:{value:e.wave},uBaseColor:{value:new tt(e.baseColor)},uTipColor:{value:new tt(e.tipColor)},uMidrib:{value:e.midrib?1:0}},vertexHead:LC,vertexNormal:NC,vertex:DC,keepInsideTank:!0,fragmentHead:OC,albedo:UC,emissive:FC}),r=new dn(t,s,n.length),o=new Float32Array(n.length*4),a=new wt,c=new kt,l=new kt,h=new v;return n.forEach(({position:f,direction:u,length:d,halfWidth:g,root:x,reach:p},m)=>{c.setFromUnitVectors(Rn,u).multiply(l.setFromAxisAngle(Rn,i.range(0,dt))),h.set(g,d,g),r.setMatrixAt(m,a.compose(f,c,h)),o.set([x.x,x.y,x.z,p],m*4)}),t.setAttribute("root",new Ai(o,4)),r.castShadow=!!e.castShadow,r.receiveShadow=!0,r}function HC(n,t,e){for(let i=0,s=0;s<n.blades&&i<n.blades*8;i++){let r=t.range(0,dt),o=Math.sqrt(t.next())*n.radius,a=n.x+Math.cos(r)*o,c=n.z+Math.sin(r)*o,l=new v(t.range(-Cu,Cu),1,t.range(-Cu,Cu)).normalize(),h=n.length*t.range(.45,1.1),f=n.halfWidth*t.range(.8,1.2),u=new v(a,Ye(a,c)-.02,c),d=Iu.sway+Iu.curl+f,g=$p(a,c,d)&&Kp(u,l,d)>=h;u.y>TC||!g||(e.push({position:u,direction:l,length:h,halfWidth:f,root:u,reach:h}),s++)}}function VC(n){let{x:t,z:e,fromY:i,radius:s,hairs:r}=My,o=[];for(let a=0;a<r;a++){let c=n.range(0,dt),l=Math.sqrt(n.next())*s,h=Math.cos(c)*l,f=Math.sin(c)*l,u=t+h,d=e+f,g=new v(u,Ye(u,d,i)-.01,d),x=new v(h*5+n.range(-.3,.3),1,f*5+n.range(-.3,.3)).normalize(),p=n.range(.16,.34);o.push({position:g,direction:x,length:p,halfWidth:n.range(.0045,.0065),root:g,reach:p})}return o}function GC(n,t,e){let i=new v(n.x,Ye(n.x,n.z,n.fromY),n.z),s=n.jointLength*(1-Jp**(Sy+1))/(1-Jp),r=(o,a,c,l)=>{let h=o.clone().addScaledVector(a,c*.8),f=c*.2;if(!$p(h.x,h.z,e0.sway+f)||(e.push({position:o,direction:a,length:c,halfWidth:f,root:i,reach:s}),l===0))return;let u=t.chance(.35)?3:2;for(let d=0;d<u;d++){let g=a.clone();g.x+=t.range(-.7,.7),g.y+=.15,g.z+=t.range(-.7,.7),r(h,g.normalize(),c*Jp*t.range(.8,1.15),l-1)}};for(let o=0;o<n.stems;o++){let a=t.range(0,dt),c=i.clone();c.x+=Math.cos(a)*.05,c.z+=Math.sin(a)*.05;let l=new v(Math.cos(a)*.6,.9,Math.sin(a)*.6).normalize();r(c,l,n.jointLength,Sy)}return i}function by(){let n=an(41),t=[],e=[];for(let a of wC){HC(a,n,e);let c=new v(a.x,Ye(a.x,a.z)+a.length*.45,a.z);t.push({sciName:Iu.sciName,position:c,radius:Math.max(a.radius,a.length*.45)})}let i=VC(n),s=My;t.push({sciName:vy.sciName,position:new v(s.x,Ye(s.x,s.z,s.fromY)+.14,s.z),radius:.26});let r=[];for(let a of CC){let c=GC(a,n,r);t.push({sciName:e0.sciName,position:c.clone().setY(c.y+.2),radius:.3})}return{objects:[t0(e,Qp(AC,BC,!0),Iu,n),t0(i,Qp(RC,zC,!1),vy,n),t0(r,Qp(IC,kC,!1),e0,n)],named:t}}var WC=.27,XC=new v(1.1,.86,1),YC=.06,Ey=1.9,n0=22,Pu=72,i0=128,s0=2,qC=2.3,jC=2,ZC=3,KC=16,wy=.2,r0=3,$C=5623690,JC=8014388,Ty=je({noises:{mottle:30},declarations:`
  // r: height, 0 in a valley .. 1 on the crest of a wall; g: fine ribs down the walls
  uniform sampler2D uMaze;
  uniform vec3 uValleyColor;
  uniform vec3 uWallColor;
`,uniforms:{uMaze:{value:null},uValleyColor:{value:new tt($C)},uWallColor:{value:new tt(JC)}},glsl:`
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
`}),Or=new v;function Lu(n,t,e,i,s,r){let o=2*i+1;for(let a=0;a<e;a++){let c=h=>a*r+(h+e)%e*s,l=0;for(let h=-i;h<=i;h++)l+=n[c(h)];for(let h=0;h<e;h++)t[c(h)]=l/o,l+=n[c(h+i+1)]-n[c(h-i)]}}function o0(n,t,e,i,s){Lu(n,e,i,s,1,i),Lu(e,t,i,s,i,1),Lu(t,e,i,s,1,i),Lu(e,t,i,s,i,1)}function QC(n,t){let e=Float32Array.from({length:n*n},()=>t.range(-1,1)),i=new Float32Array(e.length),s=new Float32Array(e.length),r=new Float32Array(e.length);for(let o=0;o<KC;o++){o0(e,i,r,n,jC),o0(e,s,r,n,ZC);let a=1/0,c=-1/0;for(let l=0;l<e.length;l++)e[l]+=i[l]>s[l]?wy:-wy,a=Math.min(a,e[l]),c=Math.max(c,e[l]);for(let l=0;l<e.length;l++)e[l]=ct(-1,1,(e[l]-a)/(c-a))}return e}function tI(n,t,e){let i=t*e,s=new Float32Array(i*i),r=(o,a)=>n[a%t*t+o%t];for(let o=0;o<i;o++){let a=Math.floor(o/e),c=o/e-a;for(let l=0;l<i;l++){let h=Math.floor(l/e),f=l/e-h,u=ct(r(h,a),r(h+1,a),f),d=ct(r(h,a+1),r(h+1,a+1),f);s[o*i+l]=ct(u,d,c)}}return s}function eI(n,t,e){let i=Float32Array.from(n,()=>e.next()),s=new Float32Array(n.length),r=a=>(a+t)%t,o=(a,c)=>n[r(c)*t+r(a)];for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=o(c+1,a)-o(c-1,a),h=o(c,a+1)-o(c,a-1),f=Math.hypot(l,h)||1,u=0;for(let d=-r0;d<=r0;d++){let g=r(Math.round(c+l/f*d)),x=r(Math.round(a+h/f*d));u+=i[x*t+g]}s[a*t+c]=u/(2*r0+1)}return s}function nI(){let n=an(5),t=i0*s0,e=tI(QC(i0,n),i0,s0),i=new Float32Array(e.length);o0(e,i,new Float32Array(e.length),t,s0);let s=eI(i,t,n),r=new Uint8Array(t*t*2);for(let a=0;a<i.length;a++)r[a*2]=At(i[a]*.62+.5,0,1)*255,r[a*2+1]=At(.5+(s[a]-.5)*2.4,0,1)*255;let o=new Vi(r,t,t,Yi,Mn);return o.wrapS=bi,o.wrapT=bi,o.magFilter=Be,o.minFilter=Xi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function iI(){let n=new Dn,t=new tt,e=(r,o)=>{Or.set(Math.sin(r)*Math.cos(o),Math.cos(r),Math.sin(r)*Math.sin(o));let a=1+.14*(_e(Or.x*2.1+4,Or.y*2.1,Or.z*2.1)-.5);Or.multiplyScalar(WC*a).multiply(XC),Or.y+=YC,t.setScalar(ct(.4,1,lt(1.8,1.1,r)));let c=.5*qC*r/Ey;return n.add(Or,t,0,.5+c*Math.cos(o),.5+c*Math.sin(o))},i=e(0,0),s=n.vertexCount;for(let r=1;r<=n0;r++)for(let o=0;o<Pu;o++)e(r/n0*Ey,o/Pu*dt);return Gn(n.indices,s,Pu,i),Ve(n.indices,s,n0,Pu,{wrap:!0,flip:!0}),n.toGeometry()}function Ay(){Ty.uniforms.uMaze.value=nI();let n=new Ht(iI(),Ze(Ty,{fluorescence:.26}));return n.castShadow=!0,n.receiveShadow=!0,n}var Nu=4,Du=18,sI=.1,Ry=.012,rI=.03,a0=new v,Cy=new v;function Jo(n,t,{radius:e,thickness:i,colorAt:s,edgeGlow:r=.6,seed:o=0}){let a=(h,f,u)=>(a0.set(Math.cos(h)*f,sI,Math.sin(h)*f).applyMatrix4(t.matrix),Au(a0,Cy),a0.addScaledVector(Cy,u*t.scale).applyMatrix4(t.inverse)),c=n.add(a(0,0,Ry+i),s(0)),l=n.vertexCount;for(let h=1;h<=Nu+1;h++){let f=h>Nu,u=Math.min(h/Nu,1),d=f?-rI:Ry+i*(1-u*u);for(let g=0;g<Du;g++){let x=g/Du*dt,p=.7+.6*_e(Math.cos(x)*1.4+o,Math.sin(x)*1.4,o),m=e*p*(f?1.05:u);n.add(a(x,m,d),s(u),r*u**3)}}Gn(n.indices,l,Du,c),Ve(n.indices,l,Nu+1,Du,{wrap:!0,flip:!0})}var oI=[{height:.03,radius:.5,facing:.9,span:4.9,lift:.06,climb:.05},{height:.1,radius:.41,facing:.2,span:4.5,lift:.07,climb:-.06},{height:.17,radius:.31,facing:1.7,span:4.7,lift:.07,climb:.06},{height:.24,radius:.19,facing:.6,span:5.3,lift:.07,climb:-.05}],c0=52,l0=9,aI=13787692,cI=16767416,lI=je({noises:{wobble:5,dots:120,mottle:24},instanced:!0,glsl:`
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
`}),Ou=new v,Tc=new tt;function hI(n,t,e,i){let s=n.vertexCount;for(let r=0;r<=c0;r++){let o=r/c0,a=t.facing+(o-.5)*t.span,c=Math.sin(Math.PI*o)**.4,l=.86+.2*_e(a*2.2+e*9,e*5,2)+.05*Math.sin(a*7+e*4),h=Math.sin(a*6+e*8)*.07*t.radius;for(let f=0;f<=l0;f++){let u=f/l0,d=t.radius*(.08+.92*u)*l*c,g=(_e(a*9,u*9,e)-.5)*.02,x=t.height+t.lift*u**2+t.climb*(o-.5)*u+(h*u+g)*u;Ou.set(Math.cos(a)*d,x,Math.sin(a)*d);let p=.78+.44*_e(a*14,u*16,e*3);Tc.copy(i.body).multiplyScalar(p*(.6+.4*lt(0,.5,u))).lerp(i.rim,lt(.88,1,u)*.9),n.add(Ou,Tc,lt(.75,1,u),a,u)}}Ve(n.indices,s,c0+1,l0+1)}function uI(n,t){let i=[{height:-.06,radius:.11},{height:.12,radius:.075},{height:.26,radius:.03}],s=n.vertexCount;Tc.copy(t.body).multiplyScalar(.55);for(let{height:r,radius:o}of i)for(let a=0;a<8;a++){let c=a/8*dt;Ou.set(Math.cos(c)*o,r,Math.sin(c)*o),n.add(Ou,Tc)}Ve(n.indices,s,i.length,8,{wrap:!0})}function Iy(n){let t={body:new tt(aI),rim:new tt(cI)},e=new Dn;oI.forEach((r,o)=>hI(e,r,o,t)),uI(e,t),Jo(e,n,{radius:.24,thickness:.03,seed:5,colorAt:r=>Tc.copy(t.body).multiplyScalar(.6).lerp(t.rim,lt(.7,1,r)*.8)});let i=Ze(lI,{fluorescence:.35,roughness:.7}),s=new dn(e.toGeometry(),i,1);return s.setMatrixAt(0,new wt),s.setColorAt(0,new tt(1,1,1)),s.castShadow=!0,s.receiveShadow=!0,s}var Py=.27,Ny=.078,h0=Ny/2.5,Ly=.14,u0=.04,Ac=7,f0=12,Qo={column:0,disc:1,fringe:2},fI=je({noises:{mottle:60},instanced:!0,glsl:`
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
`}),Rc=new v,Ur=new v;function dI(){let n=new Dn,t=new tt(1,1,1),e=(a,c,l)=>{for(let h=0;h<Ac;h++){let f=h/Ac*dt;Rc.set(Math.cos(f)*a,c,Math.sin(f)*a),n.add(Rc,t,0,a/u0,l)}};e(.022,-.012,Qo.column),e(.037,.044,Qo.column),Ve(n.indices,0,2,Ac,{wrap:!0});let i=n.vertexCount;e(.016,.044,Qo.disc),e(u0,.05,Qo.disc),Ve(n.indices,i,2,Ac,{wrap:!0,flip:!0});let s=n.add(Rc.set(0,.041,0),t,0,0,Qo.disc);Gn(n.indices,i,Ac,s);let r=[{turn:0,rootRadius:.038,rootHeight:.05,tipRadius:.059,tipHeight:.054},{turn:.5,rootRadius:.035,rootHeight:.051,tipRadius:.051,tipHeight:.065}],o=.55*Math.PI/f0;for(let{turn:a,rootRadius:c,rootHeight:l,tipRadius:h,tipHeight:f}of r)for(let u=0;u<f0;u++){let d=(u+a)/f0*dt,g=[[d-o,c,l],[d+o,c,l],[d,h,f]];for(let[x,p,m]of g)Rc.set(Math.cos(x)*p,m,Math.sin(x)*p),n.indices.push(n.add(Rc,t,0,p/u0,Qo.fringe))}return n.toGeometry()}function pI(n,t){let e=[],i=Math.ceil(Py/h0);for(let s=-i;s<=i;s++)for(let r=-i;r<=i;r++){let o=(r+n.range(-.4,.4))*h0,a=(s+n.range(-.4,.4))*h0,c=Math.hypot(o,a)/Py,l=.7+.5*_e(o*9+t,a*9,t);c<=l&&e.push({across:o,along:a,fromMiddle:c})}return e.sort((s,r)=>s.fromMiddle-r.fromMiddle)}function mI({x:n,z:t,fromY:e},i){let s=new v(n,Ye(n,t,e),t);Au(s,Ur);let r=new kt().setFromUnitVectors(Rn,Ur),o=Ur.clone().multiplyScalar(Ly),a=Ur.clone().negate(),c=[];for(let{across:l,along:h,fromMiddle:f}of pI(i,n*7+t*13)){let u=new v(l,0,h).applyQuaternion(r).add(s).add(o),d=_y(u,a,Ly*3,Ur),g=i.range(.75,1)*(1-.3*f*f),x=c.some(p=>p.position.distanceTo(u)<Ny*(g+p.size)/2);!d||Ur.y<-.1||x||c.push({position:u,size:g,facing:Ur.clone()})}return{middle:s,polyps:c}}function Dy(n){let t=an(97),e=[],i=[];for(let f of n){let u=mI(f,t);e.push(u.middle);for(let d of u.polyps)i.push({...d,color:f.color})}let s=Ze(fI,{fluorescence:.32,roughness:.6}),r=new dn(dI(),s,i.length),o=new wt,a=new kt,c=new kt,l=new v,h=new tt;return i.forEach(({position:f,size:u,facing:d,color:g},x)=>{d.x+=t.range(-.12,.12),d.z+=t.range(-.12,.12),a.setFromUnitVectors(Rn,d.normalize()),a.multiply(c.setFromAxisAngle(Rn,t.range(0,dt))),l.set(u,u*t.range(.8,1.3),u),r.setMatrixAt(x,o.compose(f,a,l)),r.setColorAt(x,h.set(g).multiplyScalar(t.range(.62,.9)))}),r.receiveShadow=!0,{object:r,middles:e}}var gI={blue:{seed:41,bodyColor:3812508,tipColor:12178687,limbs:9,limbLength:.48,limbRadius:.066,spread:1,wander:.2},green:{seed:77,bodyColor:2920277,tipColor:16052169,limbs:8,limbLength:.56,limbRadius:.058,spread:.8,wander:.11}},Uy=[{steps:7,sides:8,forkChance:.5},{steps:5,sides:7,forkChance:.3},{steps:4,sides:6,forkChance:0}],xI=.36,_I=1.3,yI=.85,vI=540,d0=5,SI=1.7,MI=1.5,bI=je({noises:{grain:30},glsl:`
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
`}),EI=je({instanced:!0,glsl:`
  // The hollow of a cup lies in shadow; its lip catches the light.
  diffuseColor.rgb *= gl_FrontFacing ? 0.7 + 0.3 * vPatch.y : 0.3;
`}),On=new v,Oy=new v,Fy=new tt,By=n=>lt(.8,1,n)**1.5;function zy(n,t,e){let i=.55+.45*lt(-.05,.3,e);return Fy.copy(n.bodyColor).lerp(n.tipColor,By(t)).multiplyScalar(i)}function wI(n,t,e,i,s,r){let{random:o,variety:a}=n,c=[],l=t.clone(),h=e.clone();for(let f=0;f<=r;f++){let u=1-(1-f/r)**_I;f>0&&(h.x+=o.range(-1,1)*a.wander,h.z+=o.range(-1,1)*a.wander,h.y+=.09,h.normalize(),l.addScaledVector(h,(u-c.at(-1).along)*i));let d={along:u,centre:l.clone(),axis:h.clone(),side:new v,other:new v,radius:s*ct(1,xI,u**1.6)*o.range(.93,1.07)};Tu(d.axis,c.at(-1)?.side,d.side,d.other),c.push(d)}return c}function TI(n,t,e){let i=t*(n.length-1),s=Math.min(Math.floor(i),n.length-2),r=i-s,o=n[s],a=n[s+1];return e.along=ct(o.along,a.along,r),e.centre.lerpVectors(o.centre,a.centre,r),e.axis.lerpVectors(o.axis,a.axis,r).normalize(),e.side.lerpVectors(o.side,a.side,r).normalize(),e.other.crossVectors(e.side,e.axis),e.radius=ct(o.radius,a.radius,r),e}function AI(n,t,e){let{mesh:i}=n,s=i.vertexCount;for(let a of t)for(let c=0;c<e;c++){$o(a,c/e*dt,a.radius,On);let l=.88+.24*_e(On.x*17,On.y*17,On.z*17);On.sub(a.centre).multiplyScalar(l).add(a.centre),i.add(On,zy(n,a.along,On.y),By(a.along))}Ve(i.indices,s,t.length,e,{wrap:!0});let r=t.at(-1);On.copy(r.centre).addScaledVector(r.axis,r.radius);let o=i.add(On,n.tipColor,1);Gn(i.indices,o-e,e,o)}function RI(n,t,e){let{cups:i,random:s}=n,r=(t[0].radius+t.at(-1).radius)/2,o=Math.round(dt*r*e*vI),a=s.range(0,dt),c={centre:new v,axis:new v,side:new v,other:new v};for(let h=0;h<o;h++)TI(t,(h+s.next())/o*.95,c),$o(c,a+h*Ko,c.radius*.9,On),Oy.subVectors(On,c.centre).normalize(),i.push({position:On.clone(),direction:Oy.clone().addScaledVector(c.axis,.8).normalize(),size:c.radius*.19+.003,stretch:1,tint:zy(n,c.along,On.y).lerp(n.tipColor,.12).clone()});let l=t.at(-1);i.push({position:l.centre.clone().addScaledVector(l.axis,l.radius*.5),direction:l.axis.clone(),size:l.radius*.5,stretch:MI,tint:n.tipColor})}function CI(n,t,e,i){let{random:s}=n;for(let r of t.slice(1,-2)){if(!s.chance(Uy[i].forkChance))continue;let o=s.range(0,dt),a=r.axis.clone().multiplyScalar(.8).addScaledVector(r.side,Math.cos(o)*.8).addScaledVector(r.other,Math.sin(o)*.8);a.x+=r.centre.x*1.2,a.y+=.25,a.z+=r.centre.z*1.2,a.normalize(),ky(n,r.centre,a,e*s.range(.5,.75),r.radius*yI,i+1)}}function ky(n,t,e,i,s,r){let{steps:o,sides:a}=Uy[r],c=wI(n,t,e,i,s,o);AI(n,c,a),RI(n,c,i),CI(n,c,i,r)}function II(n){let{random:t,variety:e}=n;for(let i=0;i<e.limbs;i++){let s=i/e.limbs*dt+t.range(0,.5),r=(i%3===0?.25:.85)*e.spread,o=new v(Math.cos(s)*.09,-.08,Math.sin(s)*.09),a=new v(Math.cos(s)*r,.85,Math.sin(s)*r).normalize();ky(n,o,a,e.limbLength*t.range(.85,1.1),e.limbRadius,0)}}function PI(){let n=new Dn,t=new tt(1,1,1),e=[{height:0,radius:1},{height:SI,radius:.8}];return e.forEach(({height:i,radius:s},r)=>{for(let o=0;o<d0;o++){let a=o/d0*dt;On.set(Math.cos(a)*s,i,Math.sin(a)*s),n.add(On,t,r*.5,0,r)}}),Ve(n.indices,0,e.length,d0,{wrap:!0}),n.toGeometry()}function LI(n){let t=Ze(EI,{fluorescence:.4}),e=new dn(PI(),t,n.length),i=new wt,s=new kt,r=new v;return n.forEach(({position:o,direction:a,size:c,stretch:l,tint:h},f)=>{s.setFromUnitVectors(Rn,a),r.set(c,c*l,c),e.setMatrixAt(f,i.compose(o,s,r)),e.setColorAt(f,h)}),e.receiveShadow=!0,e}function Hy(n,{tint:t}){let e=gI[t],i={variety:e,random:an(e.seed),bodyColor:new tt(e.bodyColor),tipColor:new tt(e.tipColor),mesh:new Dn,cups:[]};II(i),Jo(i.mesh,n,{radius:.24,thickness:.03,seed:e.seed,edgeGlow:.4,colorAt:r=>Fy.copy(i.bodyColor).multiplyScalar(.75).lerp(i.tipColor,lt(.75,1,r)*.6)});let s=new Ht(i.mesh.toGeometry(),Ze(bI,{fluorescence:.4}));return s.castShadow=!0,s.receiveShadow=!0,new le().add(s,LI(i.cups))}var NI=Array.from({length:9},(n,t)=>1-(1-t/9)**1.6),DI=`
  uniform float uSway;    // how far the current carries a tip, in tank units
  uniform float uCurl;    // lasting bend of every tentacle, as the offset of its tip
  uniform float uExtend;  // 1 at full length, less when drawn in

  varying float vAlong;   // 0 at the root .. 1 at the tip
  varying float vSeed;    // a number of its own for every tentacle, 0..1

  ${Ru}
`,OI=`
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
`,UI=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform vec2 uTipSpan;  // where along the tentacle the tip colour begins, and where it is full
  uniform float uGlow;

  varying float vAlong;
  varying float vSeed;

  ${_p}
`,FI=`
  float tipness = smoothstep(uTipSpan.x, uTipSpan.y, vAlong);
  vec3 flesh = mix(uBaseColor, uTipColor, tipness);
  flesh *= mix(0.8, 1.15, vSeed); // no two tentacles are quite the same shade
  flesh *= 0.55 + 0.45 * smoothstep(0.0, 0.5, vAlong); // little light reaches down among the roots
  diffuseColor.rgb = flesh;
`,BI=`
  float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += fluorescence(flesh, uGlow * (0.25 + 0.75 * tipness));
  totalEmissiveRadiance += flesh * edge * edge * 0.2 * uLight;
`;function zI(n,t,e){let i=[];for(let a of t){let c=n(a);for(let l=0;l<e;l++){let h=l/e*dt;i.push(Math.cos(h)*c,a,Math.sin(h)*c)}}let s=i.length/3;i.push(0,1,0);let r=[];Ve(r,0,t.length,e,{wrap:!0}),Gn(r,s-e,e,s);let o=new oe;return o.setAttribute("position",new Wt(i,3)),o.setIndex(r),o.computeVertexNormals(),o}function Uu(n,t,e={}){let{baseColor:i=5925690,tipColor:s=15925168,tipStart:r=.8,tipEnd:o=Math.min(r+.12,1),sway:a=.05,curl:c=0,glow:l=.3,stations:h=NI,sides:f=6,castShadow:u=!1}=e,d={uBaseColor:{value:new tt(i)},uTipColor:{value:new tt(s)},uTipSpan:{value:new gt(r,o)},uSway:{value:a},uCurl:{value:c},uGlow:{value:l},uExtend:{value:1}},g=En(new ui({roughness:.42}),{key:"garden-tentacles",uniforms:d,vertexHead:DI,vertex:OI,keepInsideTank:!0,fragmentHead:UI,albedo:FI,emissive:BI}),x=new dn(zI(t,h,f),g,n.length),p=new wt,m=new kt,_=new v;return n.forEach(({position:T,normal:M,length:E,radius:b},R)=>{m.setFromUnitVectors(Rn,M),_.set(b,E,b),x.setMatrixAt(R,p.compose(T,m,_))}),x.castShadow=u,x.receiveShadow=!0,x.userData.uniforms=d,x}var Ic=.43,Cc=64,Vy=[[.2,-.2],[.15,-.08],[.125,.08],[.13,.22],[.18,.31],[.28,.36],[.38,.39],[.43,.41],[.44,.43]],kI=[.425,.36,.28,.2,.11],Xy=5,Gy=700,HI=[0,.6,.86],VI=.01,GI=13349004,WI=12163694,XI=12098154,YI=16183752,qI=je({noises:{blotches:9,fine:70},glsl:`
  // vPatch: under the cap and down the stalk, a unit vector that points round
  // the axis; nothing on top. Leather: faint wrinkles down the stalk and out
  // under the cap, and a fine, even grain all over.
  float around = atan(vPatch.y, vPatch.x + 1e-5);
  float wrinkles = sin(around * 30.0 + 12.0 * blotches) + 0.6 * sin(around * 13.0 - 9.0 * blotches);
  wrinkles *= length(vPatch) * resolved(0.014);
  float grain = fine * resolved(0.012);
  diffuseColor.rgb *= 0.8 + 0.02 * wrinkles + 0.14 * grain + 0.2 * blotches;
  relief = wrinkles * 0.0005 + grain * 0.003;
`}),p0=new v,Wy=new tt,Bu=n=>.42+.03*lt(0,.38,n);function Yy(n,t){let e=Math.atan2(t,n),i=lt(.16,Ic,Math.hypot(n,t));return(Math.sin(e*Xy+.6)*.075+Math.sin(e*3+2)*.03)*i}function qy(n,t,e,i){let s=1+.05*Math.sin(e*Xy+.6)*lt(.16,Ic,n);return i.set(Math.cos(e)*n*s,0,Math.sin(e)*n*s),i.y=t+Yy(i.x,i.z),i}function jI(){let n=new Dn,t=new tt(GI),e=new tt(WI),i=[...Vy,...kI.map(r=>[r,Bu(r)])];i.forEach(([r,o],a)=>{let c=a>=Vy.length,l=c?0:1;Wy.copy(t).lerp(e,lt(.2,.4,o));for(let h=0;h<Cc;h++){let f=h/Cc*dt;qy(r,o,f,p0),n.add(p0,Wy,c?.5:.15,l*Math.cos(f),l*Math.sin(f))}}),Ve(n.indices,0,i.length,Cc,{wrap:!0});let s=n.add(p0.set(0,Bu(0),0),e,.5);return Gn(n.indices,s-Cc,Cc,s),n.toGeometry()}var Fu=(n,t)=>Bu(Math.hypot(n,t))+Yy(n,t),ZI=n=>n<.6?1:1+1.1*Math.sin(Math.PI*(n-.6)/.4);function KI(){let n=an(61),t=[],e=.01;for(let i=0;i<Gy;i++){let s=(.05+.92*Math.sqrt((i+.5)/Gy))*Ic,r=qy(s,Bu(s),i*Ko,new v),{x:o,z:a}=r,c=(Fu(o+e,a)-Fu(o-e,a))/(2*e),l=(Fu(o,a+e)-Fu(o,a-e))/(2*e),h=new v(-c+.5*o/Ic,1,-l+.5*a/Ic);t.push({position:r,normal:h.normalize(),length:n.range(.05,.085),radius:n.range(.0042,.0054)})}return Uu(t,ZI,{baseColor:XI,tipColor:YI,tipStart:.5,tipEnd:.8,sway:VI,curl:.008,glow:.3,stations:HI,sides:3})}function jy(){let n=new Ht(jI(),Ze(qI,{fluorescence:.25,roughness:.65}));return n.castShadow=!0,n.receiveShadow=!0,new le().add(n,KI())}var $I=[{x:.03,z:0,height:.28},{x:.23,z:.07,height:.21},{x:-.19,z:.1,height:.2},{x:.06,z:-.23,height:.22},{x:0,z:.24,height:.15}],Zy=5,Pc=10,JI=.048,QI=.09,Ky=.012,$y=46,tv=.06,ev=.12,nv=1.35,ku=.94,m0=.042,tP=[-1.1,-.5,0,.5,.84].map(n=>ku+n*m0),eP=[0,.4,.75,...tP],nP=13616550,iP=7038795,Jy=5202736,sP=15004316,rP=je({noises:{pitting:42},glsl:`
  // vPatch: on the bone, a unit vector that points round the stalk; nothing
  // on the flesh. Fine ribs run down the outside of every cup, and the old
  // skeleton is pitted.
  float ribs = sin(atan(vPatch.y, vPatch.x + 1e-5) * 16.0) * length(vPatch) * resolved(0.01);
  diffuseColor.rgb *= 0.78 + 0.12 * ribs + 0.3 * pitting;
  relief = ribs * 0.004 + pitting * 0.007;
`}),zu=new v,Qy=new tt;function oP(n){let t=1-.35*n,e=nv*Math.sqrt(Math.max(0,1-((n-ku)/m0)**2));return Math.max(t,e)}function aP({x:n,z:t,height:e}){let i=new v(n*.3,-.1,t*.3),s=new v(n*.75,e*.4,t*.75),r=new v(n,e,t),o=new Ga(i,s,r),a=[];for(let c=0;c<=Zy;c++){let l=c/Zy,h={along:l,centre:o.getPoint(l),axis:o.getTangent(l),side:new v,other:new v,radius:ct(JI,QI-Ky,l)+Ky*lt(.7,1,l)};Tu(h.axis,a.at(-1)?.side,h.side,h.other),a.push(h)}return a}function cP(n,t,e){let i=n.vertexCount,s=t.at(-1),r=(a,c,l,h,f,u)=>{for(let d=0;d<Pc;d++){let g=d/Pc*dt;$o(a,g,c,zu).addScaledVector(a.axis,l),n.add(zu,h,f,u?Math.cos(g):0,u?Math.sin(g):0)}};for(let a of t)Qy.copy(e.agedBone).lerp(e.bone,a.along**.7),r(a,a.radius,0,Qy,0,!0);r(s,s.radius*.86,.006,e.bone,0,!1),r(s,s.radius*.8,.002,e.flesh,.2,!1),r(s,s.radius*.45,.022,e.flesh,.4,!1),Ve(n.indices,i,t.length+3,Pc,{wrap:!0}),zu.copy(s.centre).addScaledVector(s.axis,.028);let o=n.add(zu,e.flesh,.6);Gn(n.indices,o-Pc,Pc,o)}function lP(n,t,e,i,s){let r=new v;for(let o=0;o<$y;o++){let a=Math.sqrt((o+.5)/$y),c=o*Ko+s,l=$o(t,c,a*t.radius*.8,new v);r.subVectors(l,t.centre).normalize(),l.addScaledVector(t.axis,.02*(1-a*a));let h=t.axis.clone().multiplyScalar(1.15-.8*a).addScaledVector(r,1.1*a);h.x+=i.range(-.15,.15),h.y-=.12*a,h.z+=i.range(-.15,.15),h.normalize();let f=i.range(.014,.018),u=i.range(.3,.46)*ct(1.1,.85,a),d=yy(e,l,h,tv+ev+f*nv);n.push({position:l,normal:h,radius:f,length:Math.min(u,d)})}}function iv(n){let t=an(23),e={bone:new tt(nP),agedBone:new tt(iP),flesh:new tt(Jy)},i=new Dn,s=[];$I.forEach((a,c)=>{let l=aP(a);cP(i,l,e),lP(s,l.at(-1),n,t,c)}),Jo(i,n,{radius:.2,thickness:.05,seed:23,edgeGlow:0,colorAt:()=>e.agedBone});let r=new Ht(i.toGeometry(),Ze(rP,{roughness:.9}));r.castShadow=!0,r.receiveShadow=!0;let o=Uu(s,oP,{baseColor:Jy,tipColor:sP,tipStart:ku-m0,tipEnd:ku-.02,sway:tv,curl:ev,glow:.22,stations:eP,sides:8,castShadow:!0});return new le().add(r,o)}var hP={staghorn:{build:Hy,seating:{},tap:{height:.32,radius:.42}},torch:{build:iv,seating:{},tap:{height:.36,radius:.5}},plate:{build:Iy,seating:{sink:.02,upright:.75},tap:{height:.2,radius:.48}},brain:{build:Ay,seating:{sink:.05},tap:{height:.1,radius:.32}},toadstool:{build:jy,seating:{sink:.03},tap:{height:.3,radius:.46}}},uP="Zoanthus sp.",fP=.3;function sv(n){let t=[];for(let s of hc){let{build:r,seating:o,tap:a}=hP[s.kind],c=gy(s,o);n.add(xy(r(c,s),c)),t.push({sciName:s.sciName,position:c.position.clone().addScaledVector(c.up,a.height*c.scale),radius:a.radius*c.scale})}let e=Dy(Ax);n.add(e.object);for(let s of e.middles)t.push({sciName:uP,position:s,radius:fP});let i=by();return n.add(...i.objects),t.push(...i.named),{named:t}}function rv(n){let t=new Eo(15134719,3.7);t.position.set(.9,11,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-.002,t.shadow.normalBias=.02,Object.assign(t.shadow.camera,{left:-ft.halfWidth-1.1,right:ft.halfWidth+2.1,top:ft.halfDepth+.9,bottom:-ft.halfDepth-.9,near:4,far:13});let e=new qa(14085887,9073488,1.1),i=new Eo(14281983,.75);return i.position.set(0,2.5,8),n.add(t,e,i),{lamp:t,bounce:e,room:i}}var dP=9,pP=500,mP=350,gP=24,Hu=new Za,ov=new gt,Vu=new v,Ms=new v;function av({canvas:n,camera:t,getLife:e,bottleTarget:i,scenery:s,on:r}){function o(u){for(let d=1;d<24;d++)if(Ms.lerpVectors(t.position,u,d/24),Math.abs(Ms.x)<ft.halfWidth&&Math.abs(Ms.z)<ft.halfDepth&&Ms.distanceTo(u)>.14&&Jt(Ms.x,Ms.y,Ms.z)<0)return!0;return!1}function a(u,d,g,x){let p=null,m=gP,_=x/2/Math.tan(t.fov*Math.PI/360);for(let T of e().animals){let{position:M}=T.view;if(Vu.copy(M).project(t),Vu.z>1)continue;let E=(Vu.x*.5+.5)*g-u,b=(.5-Vu.y*.5)*x-d,R=T.length*.4/t.position.distanceTo(M)*_,y=Math.hypot(E,b)-R;y<m&&!o(M)&&(m=y,p=T)}return p&&{animal:p,miss:m}}function c(){let u=null,d=1/0;for(let g of s){let x=Hu.ray.distanceSqToPoint(g.position);if(x>g.radius*g.radius)continue;let p=t.position.distanceTo(g.position)-Math.sqrt(g.radius*g.radius-x);Hu.ray.at(p,Ms),p<d&&!o(Ms.clone())&&(d=p,u=g)}return u}let l=-1/0;function h(u,d,g,x){ov.set(u/g*2-1,1-d/x*2),Hu.setFromCamera(ov,t);let p=Hu.intersectObject(i)[0],m=a(u,d,g,x),_=m&&p&&t.position.distanceTo(m.animal.view.position)<p.distance;if(p&&!_){r.bottle();return}let T=c();if(m&&!(T&&m.miss>7)){let{animal:E}=m;r.name({sciName:ny[E.species],anchor:b=>b.copy(E.view.position).setY(E.view.position.y+E.length*.4+.1)});return}if(T){r.name({sciName:T.sciName,anchor:E=>E.copy(T.position).setY(T.position.y+T.radius*.75)});return}r.nothing();let M=performance.now();M-l<mP&&r.home(),l=M}let f=null;return n.addEventListener("pointerdown",u=>{f=u.isPrimary?{x:u.clientX,y:u.clientY,at:performance.now()}:null}),n.addEventListener("pointerup",u=>{if(!f)return;let d=Math.hypot(u.clientX-f.x,u.clientY-f.y),g=performance.now()-f.at;if(f=null,d>dP||g>pP)return;let x=n.getBoundingClientRect();h(u.clientX-x.left,u.clientY-x.top,x.width,x.height)}),{tap:h}}var xP=8e3;function cv(n){let[t,e]=new Uint32Array(n,0,2),i=8,s=new Int16Array(n,i,t*3);i+=s.byteLength;let r=new Uint8Array(n,i,t);i+=t+t%2;let o=new Uint16Array(n.slice(i,i+e*2)),a=Float32Array.from(s,l=>l/xP),c=new oe;return c.setAttribute("position",new xe(a,3)),c.setIndex(new xe(o,1)),c.computeVertexNormals(),{geometry:c,occlusion:r}}function _P(n,t){let e=n.attributes.position,i=n.attributes.normal,s=new Float32Array(e.count*3),r=new tt(11048058),o=new tt(7170876),a=new tt(9060210),c=new tt(12745366),l=new tt(3878952),h=new tt(10111532),f=new tt(6126136),u=new tt(14207408),d=new tt;for(let g=0;g<e.count;g++){let x=e.getX(g),p=e.getY(g),m=e.getZ(g),_=_e(x*2.3,p*2.3,m*2.3+20),T=_e(x*6+4,p*6,m*6),M=_e(x*1.2+30,p*1.2,m*1.2);d.copy(r).lerp(o,Math.max(0,M-.55)*1.1);let E=_+(_e(x*9,p*9+5,m*9)-.5)*.22,b=Math.min(1,Math.max(0,(E-.52)*11));d.lerp(T>.56?c:a,b*.78);let R=_e(x*13+2,p*13,m*13+8);if(R>.66){let C=_e(x*3.1+50,p*3.1,m*3.1),P=C>.58?h:C<.42?f:u;d.lerp(P,Math.min(1,(R-.66)*7)*.65)}let y=Jt(x+i.getX(g)*.35,p+i.getY(g)*.35,m+i.getZ(g)*.35),A=Math.min(1,Math.max(.12,(y+.02)/.3));d.lerp(l,(1-A)*.55).multiplyScalar(.75+T*.5),d.lerp(l,Math.min(.85,(1-t[g]/255)*1.15)),d.toArray(s,g*3)}n.setAttribute("color",new xe(s,3))}var yP=je({noises:{coarse:14,medium:31,fine:83,pitted:22,bumps:8,smallBumps:19},glsl:`
    float rockGrain = coarse * 0.4 + medium * 0.35 + fine * 0.25;
    float rockPores = smoothstep(0.2, 0.45, pitted);
    diffuseColor.rgb *= (0.5 + rockGrain * 1.1) * (0.62 + 0.38 * rockPores);

    // Relief is kept coarser than the colour: fine bumps turn to speckle at a distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float rockRelief = bumps * 0.7 + smallBumps * 0.3 * closeUp;
    relief = rockRelief * 0.07 + rockPores * 0.015 * closeUp;
  `}),vP=je({noises:{grains:46,fine:130,patches:5,ripples:7,dark:[170,3],pale:[135,11]},glsl:`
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
  `}),lv={fluorescence:0};function SP(n){let{geometry:t,occlusion:e}=cv(n);_P(t,e),yp(t);let i=new Ht(t,Ze(yP,{roughness:.95,...lv}));return i.castShadow=!0,i.receiveShadow=!0,i}function MP(){let n=ft.halfWidth*2-.04,t=ft.halfDepth*2-.04,e=new Pn(n,t,70,60).rotateX(-Math.PI/2),i=e.attributes.position;for(let o=0;o<i.count;o++)i.setY(o,on(i.getX(o),i.getZ(o)));e.computeVertexNormals(),Uo(e,15129803),yp(e);let s=new Ht(e,Ze(vP,{roughness:1,...lv}));s.receiveShadow=!0;let r=new Ht(new zn(n,.3,t),wn({color:12431514,roughness:1}));return r.position.y=.1,[s,r]}function hv(n,t){n.add(SP(t),...MP())}var{halfWidth:pi,halfDepth:Un,height:mi,waterLevel:uv,glassThickness:ln}=ft,Fr=-.1;function Wn(n,t,e,i){return new Ht(new zn(n,t,e),i)}function fv(n,t){let e=Ki(128,128),i=e.getContext("2d"),s=i.createRadialGradient(64,64,0,64,64,64);return s.addColorStop(0,n),s.addColorStop(1,t),i.fillStyle=s,i.fillRect(0,0,128,128),new Kn(e)}function bP(){let n=new ze({side:Je,depthWrite:!1,uniforms:Zi,vertexShader:`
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
    `});return new Ht(new xs(45,32,16),n)}function EP(){let n=Ki(1024,512),t=n.getContext("2d"),e=an(5),i=4,s=n.height/i;for(let o=0;o<i;o++){let a=o*s;t.fillStyle=`hsl(${e.range(25,29)} 42% ${e.range(42,50)}%)`,t.fillRect(0,a,n.width,s),t.save(),t.beginPath(),t.rect(0,a,n.width,s),t.clip();let c=e.range(200,800),l=a+e.range(30,100);for(let h=0;h<52;h++){let f=a+h*2.6+e.range(0,2);t.strokeStyle=`hsla(${e.range(18,26)} 55% ${e.range(20,36)}% / ${e.range(.1,.38)})`,t.lineWidth=e.range(.5,2.2),t.beginPath();for(let u=0;u<=n.width;u+=16){let d=Math.exp(-(((u-c)/120)**2)),g=f>l?1:-1,x=d*g*20*Math.exp(-Math.abs(f-l)/40);t.lineTo(u,f+Math.sin(u*.006+o*2)*5+x)}t.stroke()}t.fillStyle="rgba(40, 18, 6, 0.75)",t.fillRect(0,a,n.width,2),t.restore()}let r=new Kn(n);return r.colorSpace=De,r.anisotropy=4,r.wrapS=r.wrapT=bi,r}function wP(){let n=new le,t=EP(),e=t.clone();e.repeat.set(1,.12);let i={roughness:.42,reflection:.55},s=wn({picture:t,...i}),r=wn({picture:e,...i}),o=Wn(12.5,.42,7.6,[r,r,s,s,r,r]);o.position.y=Fr-.21,o.receiveShadow=!0,n.add(o);for(let l of[3.2,-3.2]){let h=Wn(11.3,.75,.22,r);h.position.set(0,Fr-.8,l),n.add(h)}for(let l of[-5.6,5.6])for(let h of[-3.2,3.2]){let f=Wn(.5,9,.5,r);f.position.set(l,Fr-4.9,h),n.add(f)}let a=new Ht(new Pn(pi*2+2.2,Un*2+2.2),new Sn({map:fv("rgba(0, 0, 0, 0.55)","rgba(0, 0, 0, 0)"),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=Fr+.004;let c=new Ht(new Pn(pi*2+5,Un*2+4.5),new Sn({map:fv("rgba(70, 150, 230, 0.33)","rgba(70, 150, 230, 0)"),transparent:!0,depthWrite:!1,blending:$a}));return c.rotation.x=-Math.PI/2,c.position.y=Fr+.006,n.add(a,c),n}function TP(){let n=new ze({side:ke,uniforms:Zi,vertexShader:`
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
    `}),t=new Ht(new Pn(pi*2,mi),n);return t.position.set(0,mi/2,-(Un+ln+.006)),t}function AP(){let n=new le,t=Wx(),e=(pi+ln)*2,i=[[e,ln,0,Un+ln/2],[e,ln,0,-(Un+ln/2)],[ln,Un*2,pi+ln/2,0],[ln,Un*2,-(pi+ln/2),0]];for(let[l,h,f,u]of i){let d=Wn(l,mi,h,t);d.position.set(f,mi/2,u),d.renderOrder=6,n.add(d)}let s=new Sn({color:12578530,transparent:!0,opacity:.4,depthWrite:!1}),r=new Sn({color:725267,transparent:!0,opacity:.45,depthWrite:!1}),o=new Sn({color:13627391,transparent:!0,opacity:.35,depthWrite:!1}),a=(l,h,f,u,d,g,x=.02)=>{let p=Wn(l,x,h,g);p.position.set(f,u,d),p.renderOrder=7,n.add(p)};for(let l of[1,-1]){a(e,ln,0,mi,l*(Un+ln/2),s),a(ln,Un*2,l*(pi+ln/2),mi,0,s),a(pi*2,.012,0,uv,l*(Un-.006),o,.014),a(.012,Un*2,l*(pi-.006),uv,0,o,.014);for(let h of[1,-1])a(.03,.03,l*(pi-.015),mi/2,h*(Un-.015),r,mi)}let c=Wn(e+.1,.07,(Un+ln)*2+.1,wn({color:1185046,roughness:.95}));return c.position.y=Fr+.035,n.add(c,TP()),n}function RP(){let n=new le,t=wn({color:1842977,roughness:.35,metalness:.7,reflection:1}),e=new Sn({...wr,color:new tt(1.6,1.8,2.2)}),i=mi+1,s=Wn(3.5,.11,1.05,t);s.position.set(0,i,0);let r=Wn(3.2,.02,.8,e);r.position.set(0,i-.06,0),n.add(s,r);let o=-(Un+ln);for(let a of[-1.5,1.5]){let c=Wn(.06,1.15,.06,t);c.position.set(a,mi+.45,o);let l=Wn(.06,.06,Un+.2,t);l.position.set(a,i,o/2-.05);let h=Wn(.2,.22,.22,t);h.position.set(a,mi-.05,o),n.add(c,l,h)}return{lamp:n,diffuser:e}}function CP(){let n=new le,t=wn({color:1382683,roughness:.5}),e=new Ht(new hi(Ii.radius-.02,Ii.radius,Ii.length-.04,24),t);e.rotation.z=Math.PI/2,e.position.x=.17;let i=new Ht(new hi(.16,.16,.14,24),t);i.rotation.z=Math.PI/2,i.position.x=-ln-.07,n.add(e,i);for(let s of[.05,.1,.15]){let r=new Ht(new Wa(s,.008,6,24),t);r.rotation.y=Math.PI/2,r.position.x=.33,n.add(r)}return n.position.set(-pi,Ii.y,Ii.z),n}function IP(){let n=new le,t=wn({color:15328991,roughness:.4,reflection:.5}),e=wn({color:2369578,roughness:.5}),i=wn({color:13208122,roughness:.2,reflection:1,opacity:.78}),s=Wn(.3,.4,.6,t);s.position.set(-.06,.25,0);let r=Wn(.16,.3,.4,e);r.position.set(-.02,-.08,0);let o=new Ht(new hi(.19,.19,.34,28),i);o.rotation.z=Math.PI/2,o.position.set(.26,.25,0);let a=Wn(.3,.05,.1,e);a.position.set(0,-.19,0),o.add(a),n.add(s,r,o),n.position.set(-(pi+ln/2),mi,pn.feeder.z);let c=-1;return{object:n,turn(){c=0},update(l){c<0||(c+=l/2.2,o.rotation.x=Er(Math.min(c,1))*dt,c>=1&&(c=-1))}}}function dv(n){let{lamp:t,diffuser:e}=RP(),i=IP();return n.add(bP(),wP(),AP(),t,CP(),i.object),{tableTop:Fr,feeder:i,update(s){i.update(s);let r=Zi.uLight.value;e.color.setRGB(1.6*r,1.8*r,2.2*r)}}}var _v=new MessageChannel,yv=[];_v.port1.onmessage=()=>yv.shift()();var vv=()=>new Promise(n=>{yv.push(n),_v.port2.postMessage(null)}),pv=()=>new Promise(n=>{requestAnimationFrame(n),setTimeout(n,100)}),PP=n=>new Promise(t=>setTimeout(t,n));async function mv(n){let t=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);n.flush();let e=performance.now();do await PP(1);while(n.getSyncParameter(t,n.SYNC_STATUS)!==n.SIGNALED&&performance.now()-e<1500);n.deleteSync(t)}function LP(n){let t=[],e=0,i=()=>{for(;e<n&&t.length>0;){e++;let{job:s,resolve:r}=t.shift();s().then(()=>{e--,r(),i()})}};return s=>new Promise(r=>{t.push({job:s,resolve:r}),i()})}var gv=0,xv=1,NP=n=>n.isMesh||n.isPoints;function Sv(n,t,e){let i=n.getContext(),s=LP(3),r=[],o=new Set,a=new Set,c=Promise.resolve();function l({material:g}){let x=a.size;for(let p of[g].flat())a.add(n.properties.get(p).currentProgram);return a.size>x}async function h(g){let x=performance.now();if(g(),await mv(i),!(performance.now()-x<12))for(let p=0;p<2;p++)await pv()}async function f({material:g}){for(let x of[g].flat())for(let p of Object.values(x))!p?.isTexture||o.has(p)||(o.add(p),await h(()=>n.initTexture(p)))}async function u(g){await f(g);let x=()=>{g.layers.set(gv),n.setViewport(0,0,4,4),n.shadowMap.needsUpdate=!0,n.render(t,e.camera),g.layers.set(xv)};l(g)?await h(x):x()}async function d(){let g=new Uint8Array(4),x=()=>i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,g),p=1/0;for(let m=0;m<3;m++){await pv(),x();let _=performance.now();n.shadowMap.needsUpdate=!0,n.render(t,e.camera),x(),m>0&&(p=Math.min(p,performance.now()-_))}return p}return e.camera.updateMatrixWorld(),{add(g){let x=s(()=>n.compileAsync(g,e.camera,t));g.traverse(p=>{NP(p)&&(p.layers.set(xv),r.push(p),c=c.then(()=>x).then(()=>u(p)))})},async finish(g){await c;for(let x of r)x.layers.set(gv);g(),await mv(i),e.fillCanvas(),e.fitTo(await d())}}}function Mv(n,t,e){let i=n.getContext(),{x:s,y:r}=e.shadow.mapSize,o=h=>n.properties.get(h).__webglFramebuffer,a=null,c=[],l=new Ht(new Pn(0,0),eu());return l.castShadow=!0,l.frustumCulled=!1,l.onBeforeShadow=()=>{a&&(i.bindFramebuffer(i.READ_FRAMEBUFFER,o(a)),i.blitFramebuffer(0,0,s,r,0,0,s,r,i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,o(e.shadow.map)))},t.add(l),{keep(h,f){for(let x of c)x.castShadow=!0;let u=new Set([l]);for(let x of h)x.traverse(p=>u.add(p));let d=[];t.traverse(x=>{x.isMesh&&x.castShadow&&d.push(x)});let g=d.filter(x=>u.has(x));c=d.filter(x=>!u.has(x)),a?.dispose(),a=null;for(let x of g)x.castShadow=!1;n.shadowMap.needsUpdate=!0,n.render(t,f),a=e.shadow.map,e.shadow.map=null;for(let x of g)x.castShadow=!0;for(let x of c)x.castShadow=!1;n.shadowMap.needsUpdate=!0}}}var bv=[3.02,1.85];async function Ev(n,t,e,i){let s=fetch(i("rock.bin")).then(O=>{if(!O.ok)throw new Error(`reef-tank: no rock (${O.status})`);return O.arrayBuffer()}),r=oy(i),o=new $h({canvas:n,antialias:!0,powerPreference:"high-performance"});o.toneMapping=Ja,o.shadowMap.enabled=!0,o.shadowMap.type=mr;let a=new Oa,c=Jx(n,o),{lamp:l}=rv(a),h=Mv(o,a,l),f=Sv(o,a,c);async function u(O){let L=a.children.length,B=O();for(let Z of a.children.slice(L))f.add(Z);return await vv(),B}let d=t(),g=await u(()=>Ux(a)),x=await s;await u(()=>hv(a,x));let p=await u(()=>sv(a)),m=await u(()=>zx(a));ty("clown",await r);let _=iy(a);for(let O of d.animals)await u(()=>_.add(O));await u(()=>_.syncSpareShells(d.spareShells));let T=await u(()=>fy(a)),M=await u(()=>dv(a)),E=await u(()=>Xx(a,{home:new v(bv[0],M.tableTop,bv[1])})),b=new v(-ft.halfWidth+.3,ft.height+.1,pn.feeder.z),R=O=>O.position.x>(pn.bottle.x+pn.feeder.x)/2?E.mouth:b;function y(){E.busy||(t().hasPlenty?E.refuse():E.pour(()=>e.feed({...pn.bottle,delay:pc})))}av({canvas:n,camera:c.camera,getLife:t,bottleTarget:E.hitTarget,scenery:[...p.named,m.named],on:{bottle:y,name:e.name,nothing:()=>e.name(null),home:c.goHome}});let A=new v,C=0;o.shadowMap.autoUpdate=!1;let P=()=>h.keep([..._.objects,E.object],c.camera);await f.finish(P);let N=!1;return n.addEventListener("webglcontextrestored",()=>N=!0),{debug:{renderer:o,scene:a,camera:c.camera,controls:c.controls},setTime:g.setTime,frame(O,L=O){let B=t();g.update(O),M.update(O),E.update(O),(_.update(B,O)||N)&&(N=!1,P()),m.update(O,B),T.update(B.foods,R),c.update(O),c.watchFrameTime(L),C++%2===0&&(o.shadowMap.needsUpdate=!0),o.render(a,c.camera)},feederTurns(){M.feeder.turn()},toScreen(O){return O(A).project(c.camera),A.z>1?null:[(A.x*.5+.5)*n.clientWidth,(.5-A.y*.5)*n.clientHeight]}}}function Nc(n,t,e){return Object.freeze(new v(n,t,e))}function Tv(n,{size:t,offset:e}){let[i,s,r]=e,[o,a,c]=t;return Object.freeze({center:Nc(n.x+i,n.y+s,n.z+r),a:o,b:a,c,longest:Math.max(o,a,c),shortest:Math.min(o,a,c)})}function na({center:n,a:t,b:e,c:i,longest:s,shortest:r},o,a,c,l){let h=o-n.x,f=a-n.y,u=c-n.z;if(br(h,f,u)-s>=l)return l;let d=br(h/t,f/e,u/i),g=br(h/(t*t),f/(e*e),u/(i*i));return g>1e-6?Math.min(d*(d-1)/g,l):-r}var Ee=Nc(ii.x,ii.crownY,ii.z),Gu=.5,DP=1.15;function Dc(n){return n.distanceTo(Ee)<DP}var wv=.2,Li=Object.freeze({x:ft.halfWidth-wv,z:ft.halfDepth-wv}),Br=Object.freeze([bs(-.95,1.45),bs(.55,1.5),bs(1.75,1.05)]),OP=.24,UP=Object.freeze([...hc.map(n=>Object.freeze({x:n.x,z:n.z,radius:n.keepOut})),Object.freeze({x:ii.x,z:ii.z,radius:Gu}),...Br.map(({x:n,z:t})=>Object.freeze({x:n,z:t,radius:OP}))]);function Xn(n,t){for(let e of UP)if(Math.hypot(n-e.x,t-e.z)<e.radius)return!0;return!1}var ea=Object.freeze(hc.map(({x:n,z:t,fromY:e=4,keepOut:i,spread:s})=>Tv(Nc(n,Ye(n,t,e)+i,t),s))),FP=Tv(Ee,Rx);function zr(n,t,e){let i=1/0;for(let s=0;s<ea.length;s++)i=na(ea[s],n,t,e,i);return i}function Es(n,t,e){let{x:i,y:s,z:r}=Ee,o=br(n-i,t-s,e-r)-Gu;return na(FP,n,t,e,o)}function Av(n,t,e){let i=n+ft.halfWidth-Ii.length,s=br(0,t-Ii.y,e-Ii.z)-Ii.radius;return i>0&&s>0?br(i,s,0):Math.max(i,s)}function bs(n,t,e){return Nc(n,Ye(n,t,e),t)}function Rv(n){let t={};for(let[e,[i,s,r]]of Object.entries(n))Xn(i,s)||(t[e]=Object.freeze({position:bs(i,s,r)}));return Object.freeze(t)}function g0(n){let t=n.filter(([e,i])=>!Xn(e,i));return Object.freeze(t.map(([e,i])=>bs(e,i)))}function ta(n,t,e,i,s,r){return Object.freeze({position:Nc(n,t,e),outward:Object.freeze(new v(i,s,r).normalize())})}var ri=Object.freeze({arch:ta(-.5,1.72,-.3,.25,-.1,1),shelf:ta(-.45,1.83,.17,.1,0,1),nook:ta(-1.93,2.03,-.2,-.2,.1,1),back:ta(-1.16,1.74,-1.13,.3,.1,-1),gate:ta(-1.1,1.55,0,.5,0,1),gap:ta(.45,1,-.67,-.2,.2,.8)}),Yn=bs(.15,1.02),Lc=bs(-.62,-.22),Wu=g0([[-.62,-.22],[-.5,-.06],[-.78,-.1],[-.7,-.38]]);function Cv(n,t){return t.set(Lc.x-.08,Lc.y+.34+n*.2,Lc.z+.18)}var Iv=bs(-1.42,-.2,2.55),Xu=Rv({"pillar-foot":[-1,-.42],"shelf-tip":[0,-.05],"shelf-back":[-.45,-.75],"shelf-left":[-1.1,-.1],"shelf-lip":[-.3,0],"shelf-middle":[-.75,-.55]}),Oc=bs(.3,1.35),Uc=Object.freeze({minX:-1.9,maxX:.85,minZ:1,maxZ:1.65}),Fc=Rv({"left-foot":[-.5,.7],"left-shoulder":[-.4,.2,1.2],"front-stone":[-.25,1],"right-foot":[.3,.75],"right-step":[.8,.85],"anemone-rock":[.1,.2,1.2]}),Pv=g0([[.2,.95],[.95,.95],[1.4,.95]]),Lv=g0([[-2.2,1],[-2.2,.4],[-2.15,-.2]]),Nv=Object.freeze({clown:Object.freeze([]),gramma:Object.freeze(Object.keys(ri)),firefish:Object.freeze([]),shrimp:Object.freeze(Object.keys(Xu)),hermit:Object.freeze(Object.keys(Fc))});var BP=Object.freeze({clown:Object.freeze({swims:!0,hosted:!0,cruise:.95,fleePace:3.6,tilt:0}),gramma:Object.freeze({swims:!0,hosted:!1,cruise:.95,fleePace:3.6,tilt:0}),firefish:Object.freeze({swims:!0,hosted:!1,cruise:.8,fleePace:5.5,tilt:.2}),shrimp:Object.freeze({swims:!1,hosted:!1,stride:.24,stepUp:.1,turnRate:2.4,carriage:.09,girth:.05,spine:Object.freeze([[-.72,.045],[-.55,.05],[-.3,.06],[.35,.1]]),lurches:!1}),hermit:Object.freeze({swims:!1,hosted:!1,stride:.17,stepUp:.05,turnRate:1.5,carriage:.12,girth:.085,spine:Object.freeze([[-.9,.11],[-.4,.07],[.3,.07]]),lurches:!0})}),Dv=Object.freeze(["bold","curious","social","active"]);function ia(n,t,e,i,s,r,o){return Object.freeze({id:n,species:t,length:e,traits:Object.freeze(i),rest:s,start:Object.freeze(r),heading:o})}function x0(n,t,e,i){return new v(n.x+t,n.y+e,n.z+i)}var ws=Object.freeze([ia("clown-female","clown",.8,{bold:.82,curious:.45,social:.6,active:.55},90,x0(Ee,.3,.2,.05),.4),ia("clown-male","clown",.59,{bold:.5,curious:.75,social:.85,active:.8},58,x0(Ee,-.35,.26,.3),-.5),ia("gramma","gramma",.6,{bold:.4,curious:.7,social:.3,active:.6},74,ri.arch.position.clone(),.25),ia("firefish","firefish",.63,{bold:.18,curious:.5,social:.5,active:.4},46,x0(Yn,0,.55,.05),-.9),ia("shrimp","shrimp",.5,{bold:.6,curious:.55,social:.9,active:.5},66,Lc.clone(),.3),ia("hermit","hermit",.34,{bold:.7,curious:.85,social:.2,active:.35},82,Oc.clone(),-1.2)]),_0=.41;function Yu({position:n,forward:t,length:e},i){return i.copy(n).addScaledVector(t,e*_0)}var zP=4,kP=6,HP=5,VP=14,GP=1.1;function Ov(){return{position:new v,forward:new v(0,0,1),up:new v(0,1,0),velocity:new v,effort:0,alarm:0,display:0,picking:0,withdrawn:0}}function WP(){return{...Ov(),feeding:!1,resting:!1,posing:!1,shell:0,client:null}}function XP(){return{aim:new v,pace:1,gaze:new v,gazing:!1,hovering:!1,display:!1,posing:!1,picking:!1,feeding:!1,resting:!1,withdrawn:!1,outing:!1,client:null}}function Uv(n){let{intent:t}=n;t.aim.copy(n.position),t.pace=1,t.gazing=!1,t.hovering=!1,t.display=!1,t.posing=!1,t.picking=!1,t.feeding=!1,t.resting=!1,t.withdrawn=!1,t.outing=!1,t.client=null}function Fv(n,t,e,i){let s={id:n.id,species:n.species,length:n.length,view:WP(),index:t,role:n,kind:BP[n.species],habits:i,mind:e,position:n.start.clone(),velocity:new v,forward:new v(Math.sin(n.heading),0,Math.cos(n.heading)),up:new v(0,1,0),effort:0,alarm:0,display:0,picking:0,withdrawn:0,before:Ov(),intent:XP(),activity:"home",goal:null,lastChoice:null,recentPlaces:[],blocked:!1,startled:0,dash:0,chase:{target:null,timeLeft:0,struck:!1},carrying:null,quarry:null,quarryFor:0,chewing:0,lastMealAt:-1/0,wasOut:!1,bitesThisOuting:0,motion:null};return qu(s),ju(s,1),s}function qu(n){let{before:t}=n;t.position.copy(n.position),t.forward.copy(n.forward),t.up.copy(n.up),t.velocity.copy(n.velocity),t.effort=n.effort,t.alarm=n.alarm,t.display=n.display,t.picking=n.picking,t.withdrawn=n.withdrawn}function Bv(n,t){let{intent:e}=n,i=e.withdrawn?VP:GP;n.alarm=Math.max(0,n.alarm-t/zP),n.chewing=Math.max(0,n.chewing-t),n.display=ct(n.display,e.display?1:0,Qt(kP,t)),n.picking=ct(n.picking,e.picking?1:0,Qt(HP,t)),n.withdrawn=ct(n.withdrawn,e.withdrawn?1:0,Qt(i,t))}function ju(n,t){let{view:e,before:i,intent:s}=n;e.position.lerpVectors(i.position,n.position,t),e.velocity.lerpVectors(i.velocity,n.velocity,t),e.up.lerpVectors(i.up,n.up,t).normalize(),e.forward.lerpVectors(i.forward,n.forward,t).normalize(),e.effort=ct(i.effort,n.effort,t),e.alarm=ct(i.alarm,n.alarm,t),e.display=ct(i.display,n.display,t),e.picking=ct(i.picking,n.picking,t),e.withdrawn=ct(i.withdrawn,n.withdrawn,t),e.feeding=s.feeding||n.chewing>0,e.resting=s.resting,e.posing=s.posing,e.client=s.client?s.client.view.position:null}var YP=130,Bc=960,zv=Object.freeze({digesting:.8,idle:.975}),qP=Object.freeze([Object.freeze({size:.045,rate:.07}),Object.freeze({size:.03,rate:.023})]),jP=.1;function Hv(n){return n.anemone.sinceMeal>=Bc}function Vv(n){n.anemone.sinceMeal=0}function kv(n,t){if(n.anemone.sinceMeal<YP)return zv.digesting;let e=zv.idle;for(let i of qP)e+=Math.sin(t*i.rate)*i.size;return e}function Gv(n){let t={openness:kv(n,0)};return{view:t,digest(e){n.anemone.sinceMeal=Math.min(Bc,n.anemone.sinceMeal+e)},follow(e,i){t.openness=ct(t.openness,kv(n,i),Qt(jP,e))}}}var kr=Object.freeze({fullness:38,rest:20,calm:45}),es=100,Wv=Object.freeze({down:.15,up:.25}),Xv=Object.freeze({min:.05,max:.98}),y0=40,v0=5,ZP=.9,KP=900,Yv=Object.freeze({pair:.92,neighbours:.35}),qv=Object.freeze({pair:.8,neighbours:.12}),$P=.05,JP=.13,QP=.35,tL=.9,jv=(n,t)=>n.species==="clown"&&t.species==="clown";function S0(n,t){let e=n.traits[t];return{min:Math.max(Xv.min,e-Wv.down),max:Math.min(Xv.max,e+Wv.up)}}function Ni(n,t,e){let{traits:i}=n.mind,{min:s,max:r}=S0(n.role,t);i[t]=At(i[t]+e,s,r)}function Qs(n,t,e=0,i=1){let{mind:s}=n;s.confidence=At(s.confidence+t,e,i)}function Hr(n,t,e){let{places:i}=n.mind.memory;i[t]=At((i[t]??0)+e,0,y0)}function zc(n,t){return n.mind.memory.places[t]??0}function Zv(n,t,e,i){let{scares:s}=n.mind.memory;s.unshift({x:t,z:e,weight:i}),s.length=Math.min(s.length,v0)}function M0(n,t,e){let i=0;for(let s of n.mind.memory.scares){let r=Math.hypot(s.x-t,s.z-e);i+=s.weight*At(1-r/ZP,0,1)}return i}function b0(n,t){let{scares:e}=n.mind.memory;for(let i=e.length-1;i>=0;i--)e[i].weight-=t/KP,e[i].weight<=0&&e.splice(i,1)}function Zu(n,t){return`${n}+${t}`}function Kv(n,t){return n.index<t.index?Zu(n.id,t.id):Zu(t.id,n.id)}function $v(n,t){return jv(n,t)?Yv.pair:Yv.neighbours}function E0(n,t){return{min:jv(n,t)?qv.pair:qv.neighbours,max:1}}function sa(n,t,e){return n.bonds[Kv(t,e)]}function ns(n,t,e,i){let s=Kv(t,e),r=n.bonds[s],o=i>0?i*(1.05-r)*.8:i,{min:a,max:c}=E0(t,e);n.bonds[s]=At(r+o,a,c)}function ra(n,t){let{needs:e}=n.mind;e.fullness=Math.min(es,e.fullness+t)}function kc(n,t){let{needs:e}=n.mind;e.calm=At(e.calm+t,kr.calm,es)}function eL(n){return JP*(1.3-.6*n.mind.traits.active)}function Jv(n,t){let{needs:e}=n.mind,i=n.activity==="home"||n.activity==="nap";e.fullness=Math.max(kr.fullness,e.fullness-$P*t),n.intent.resting||(e.rest=Math.max(kr.rest,e.rest-eL(n)*t)),e.calm=Math.min(es,e.calm+(i?tL:QP)*t),b0(n,t)}var w0=!0,nL=2,iL=.25,sL=.02,rL=.06,oL=.7,aL=2,tr=Object.freeze({tries:30,pickyTries:24,unease:.5,maxX:2.05,maxZ:1.7,rockClearance:.32,coralClearance:.25,anemoneClearance:.4}),cL=Object.freeze(new v(0,3.4,.9));function we(n,t,e,i=null){return{kind:n,timeLeft:t,run:e,finish:i,client:null}}function Qv(n,t,e){n.goal||(n.goal=n.habits.plan(n,t),n.blocked=!1);let{goal:i}=n;n.activity=i.kind,i.timeLeft-=e,n.blocked&&(i.timeLeft=Math.min(i.timeLeft,nL)),(i.run(e)===w0||i.timeLeft<=0)&&n.goal===i&&(n.goal=null,i.finish&&i.finish())}function Ku(n){n.goal=null}function is(n,t,e){let i=([c,l])=>Math.max(sL,l)*(c===n.lastChoice?iL:1),s=0;for(let c of e)s+=i(c);let r=t.random.next()*s,o=e[e.length-1];for(let c of e)if(r-=i(c),r<=0){o=c;break}let[a]=o;return n.lastChoice=a,a(n,t)}function Vr(n,t,e){let i=null,s=-1/0;for(let r in e){let{position:o}=e[r],a=n.recentPlaces.includes(r),c=zc(n,r)*rL+t.random.next()-M0(n,o.x,o.z)-(a?oL:0);c>s&&(s=c,i=r)}return n.recentPlaces.unshift(i),n.recentPlaces.length=Math.min(n.recentPlaces.length,aL),i}function Pe(n,t){return n.position.distanceTo(n.intent.aim)<t}function Di(n,t){let{position:e,intent:i}=n;return Math.hypot(i.aim.x-e.x,i.aim.z-e.z)<t}function Ts(n,t,e,i){n.intent.gaze.set(t,e,i),n.intent.gazing=!0}function ss(n,t){n.intent.gaze.copy(t).sub(n.position),n.intent.gazing=!0}function Hc(n,t,e,i,s){return{minX:n-e,maxX:n+e,minY:i,maxY:s,minZ:t-e,maxZ:t+e}}function T0(n,t){return{minX:-2,maxX:2,minY:n,maxY:t,minZ:-1.5,maxZ:1.6}}function lL(n,t){if(Math.abs(t.x)>tr.maxX||Math.abs(t.z)>tr.maxZ||Jt(t.x,t.y,t.z)<tr.rockClearance||zr(t.x,t.y,t.z)<tr.coralClearance)return!1;let e=Es(t.x,t.y,t.z);return n.kind.hosted||e>tr.anemoneClearance}function er(n,t,e,i){let{random:s}=t;for(let r=0;r<tr.tries;r++)if(i.set(s.range(e.minX,e.maxX),s.range(e.minY,e.maxY),s.range(e.minZ,e.maxZ)),!(!lL(n,i)||M0(n,i.x,i.z)>tr.unease&&r<tr.pickyTries))return i;return i.copy(cL)}var Gr=24,hL=.28;function t1(n){return n*kn.tankMinutesPerSecond/60}function A0(n){return n*60/kn.tankMinutesPerSecond}function Vc(n){return n.day-1+n.hour/Gr}function R0(n,t){let e=(n.day-1)*Gr+n.hour+t,i=Math.floor(e/Gr)+1,s=i-n.day;return n.hour=e-(i-1)*Gr,n.day=i,s}function Gc(n,t){let e=0;for(let i of kn.mealTimes)i<=t&&e++;return(n-1)*kn.mealTimes.length+e}function C0(n,t){for(let e of n){let i=e-t;if(i>0&&i<hL)return!0}return!1}var I0=1,e1=8,uL=20261224,$u=4,fL=1.5,P0=3,o1=1e9,dL=1e9,pL=4,a1=Gr-1e-4,n1=Object.freeze({min:-(2**31),max:2**31-1}),i1=1e4,c1=ws.filter(n=>n.species==="clown").map(n=>n.id),l1=ws.flatMap((n,t)=>ws.slice(t+1).map(e=>({key:Zu(n.id,e.id),first:n,second:e})));function mL(n){return{id:n.id,traits:{...n.traits},confidence:n.traits.bold,needs:{fullness:72,rest:n.rest,calm:88},memory:{places:{},scares:[],meals:0,feederSpot:null,keeperSpot:null,keeperHours:[],trust:.25}}}function h1(){let n={};for(let{key:t,first:e,second:i}of l1)n[t]=$v(e,i);return{version:I0,seed:uL,day:1,hour:e1,mealsServed:0,turn:c1[1],anemone:{sinceMeal:Bc},shells:{worn:0,spare:[1,2,3],wornSince:e1/Gr-fL},bonds:n,animals:ws.map(mL)}}function hn(n){if(!n)throw new Error("damaged save")}var Oi=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),gL=Object.freeze({number(n,t,e){return hn(typeof n=="number"&&Number.isFinite(n)),At(n,t,e)},whole(n,t,e){return hn(Number.isInteger(n)),At(n,t,e)}}),xL=Object.freeze({number:(n,t,e)=>At(Math.round(n*i1)/i1,t,e),whole:(n,t,e)=>At(n,t,e)});function s1(n,t){return n===null?null:(hn(Oi(n)),{x:t.number(n.x,-ft.halfWidth,ft.halfWidth),z:t.number(n.z,-ft.halfDepth,ft.halfDepth)})}function _L(n,t){return hn(Oi(n)),{x:t.number(n.x,-ft.halfWidth,ft.halfWidth),z:t.number(n.z,-ft.halfDepth,ft.halfDepth),weight:t.number(n.weight,0,pL)}}function r1(n,t,e,i){hn(Array.isArray(n)&&n.length<=t);let s=[];for(let r=0;r<n.length;r++)s.push(e(n[r],i));return s}function yL(n,t,e){hn(Oi(n));let i={};for(let s of Nv[t.species])Object.hasOwn(n,s)&&(i[s]=e.number(n[s],0,y0));return i}function vL(n,t,e){return hn(Oi(n)),{places:yL(n.places,t,e),scares:r1(n.scares,v0,_L,e),meals:e.whole(n.meals,0,dL),feederSpot:s1(n.feederSpot,e),keeperSpot:s1(n.keeperSpot,e),keeperHours:r1(n.keeperHours,P0,i=>e.number(i,0,a1),e),trust:e.number(n.trust,0,1)}}function SL(n,t,e){hn(Oi(n));let i={};for(let s of Dv){let{min:r,max:o}=S0(t,s);i[s]=e.number(n[s],r,o)}return i}function ML(n,t){return hn(Oi(n)),{fullness:t.number(n.fullness,kr.fullness,es),rest:t.number(n.rest,kr.rest,es),calm:t.number(n.calm,kr.calm,es)}}function bL(n,t,e){return hn(Oi(n)&&n.id===t.id),{id:t.id,traits:SL(n.traits,t,e),confidence:e.number(n.confidence,0,1),needs:ML(n.needs,e),memory:vL(n.memory,t,e)}}function EL(n,t){hn(Oi(n));let e={};for(let{key:i,first:s,second:r}of l1){let{min:o,max:a}=E0(s,r);e[i]=t.number(n[i],o,a)}return e}function wL(n,t,e){hn(Oi(n)),hn(Array.isArray(n.spare)&&n.spare.length===$u-1);let i=e.whole(n.worn,0,$u-1),s=n.spare.map(r=>e.whole(r,0,$u-1));return hn(new Set([i,...s]).size===$u),{worn:i,spare:s,wornSince:e.number(n.wornSince,-o1,t)}}function u1(n,t){hn(Oi(n)&&n.version===I0),hn(Oi(n.anemone)),hn(c1.includes(n.turn)),hn(Array.isArray(n.animals)&&n.animals.length===ws.length);let e=t.whole(n.day,1,o1),i=t.number(n.hour,0,a1);return{version:I0,seed:t.whole(n.seed,n1.min,n1.max),day:e,hour:i,mealsServed:t.whole(n.mealsServed,0,Gc(e,i)),turn:n.turn,anemone:{sinceMeal:t.number(n.anemone.sinceMeal,0,Bc)},shells:wL(n.shells,Vc({day:e,hour:i}),t),bonds:EL(n.bonds,t),animals:ws.map((s,r)=>bL(n.animals[r],s,t))}}function f1(n){try{return u1(n,gL)}catch{return null}}function d1(n){return u1(n,xL)}var Pt=(n,t,e,i)=>Object.freeze({at:n,above:t,below:e,aside:i}),m1=Object.freeze({clown:Object.freeze([Pt(.4,.03,.03,.03),Pt(.35,.15,.14,.08),Pt(.2,.22,.2,.09),Pt(0,.23,.2,.09),Pt(-.2,.2,.19,.075),Pt(-.36,.15,.15,.06),Pt(-.47,.12,.12,.05),Pt(-.56,.11,.11,.04)]),gramma:Object.freeze([Pt(.4,.03,.03,.03),Pt(.35,.09,.09,.055),Pt(.2,.13,.14,.065),Pt(0,.145,.145,.065),Pt(-.2,.135,.135,.055),Pt(-.36,.11,.11,.045),Pt(-.47,.12,.12,.04),Pt(-.57,.15,.15,.03)]),firefish:Object.freeze([Pt(.4,.03,.03,.03),Pt(.35,.08,.08,.052),Pt(.2,.09,.1,.052),Pt(0,.11,.11,.05),Pt(-.2,.105,.105,.045),Pt(-.36,.09,.09,.045),Pt(-.47,.09,.09,.04),Pt(-.57,.09,.09,.03)])}),TL=.09,AL=Object.freeze([Object.freeze([0,1]),Object.freeze([0,-1]),Object.freeze([1,0]),Object.freeze([-1,0])]),g1=.02,RL=12,L0=Object.freeze({turning:5,sliding:3}),CL=.4,IL=.8,PL=2.2,Wr=.04,Qu=new v,x1=new v,_1=new v,N0=Object.freeze({nose:Qu,above:x1,left:_1}),Ju=new v,Fn=new v,p1=new v;function nr(n,t,e,i){let s=Math.min(Jt(n,t,e),ft.halfWidth-Math.abs(n),ft.halfDepth-Math.abs(e),ft.waterLevel-t);return t<IL&&(s=Math.min(s,t-on(n,e))),s=Math.min(s,zr(n,t,e),Av(n,t,e)),i?s:Math.min(s,Es(n,t,e))}function LL({x:n,y:t,z:e},i,s){s.set(nr(n+Wr,t,e,i)-nr(n-Wr,t,e,i),nr(n,t+Wr,e,i)-nr(n,t-Wr,e,i),nr(n,t,e+Wr,i)-nr(n,t,e-Wr,i)).divideScalar(2*Wr);let r=s.length();return s.normalize(),Math.max(r,1)}function tf({nose:n,above:t,left:e},i,s){let r=Math.cos(s);n.set(Math.sin(i)*r,Math.sin(s),Math.cos(i)*r),t.set(-Math.sin(i)*Math.sin(s),r,-Math.cos(i)*Math.sin(s)),e.set(Math.cos(i),0,-Math.sin(i))}function ef(n,{left:t,above:e},i,s,r,o){let{position:a,length:c,motion:l}=n,h=o?r*RL:0,f=s/(1+h*r);a.addScaledVector(i,f),l.yaw+=i.dot(t)*h*f/c,l.pitch+=i.dot(e)*h*f/c}function NL(n,t,e){let{hosted:i}=n.kind,s=g1-nr(Fn.x,Fn.y,Fn.z,i);if(s<=0)return!1;let r=LL(Fn,i,p1);return ef(n,N0,p1,s/r,t.at,e),!0}function nf(n){let{position:t,length:e,motion:i}=n,{hosted:s}=n.kind,r=i.yaw;for(let o=0;o<L0.turning+L0.sliding;o++){let a=!1;tf(N0,i.yaw,i.pitch);for(let c of m1[n.species]){Ju.copy(t).addScaledVector(Qu,c.at*e);let l=Math.max(c.above,c.below,c.aside)*e+g1;if(!(nr(Ju.x,Ju.y,Ju.z,s)>l*PL))for(let[h,f]of AL)Fn.copy(t).addScaledVector(Qu,c.at*e).addScaledVector(_1,h*c.aside*e).addScaledVector(x1,f*(f>0?c.above:c.below)*e),NL(n,c,o<L0.turning)&&(a=!0)}if(!a)break}(i.yaw-r)*i.yawRate<0&&(i.yawRate*=CL)}function y1(n,t,e){let{position:i,length:s,motion:r}=n,o=1/0;tf(N0,r.yaw,r.pitch);for(let c of m1[n.species]){Fn.copy(i).addScaledVector(Qu,c.at*s);let l=Jt(Fn.x,Fn.y,Fn.z)-c.aside*s;l>=o||(o=l,e.copy(Fn))}Fn.copy(n.velocity).setLength(s*t),Fn.add(i);let a=Jt(Fn.x,Fn.y,Fn.z)-TL*s;return Math.min(o,a)}var v1=Object.freeze({clown:Object.freeze([Pt(.41,.07,.08,.05),Pt(.33,.16,.14,.09),Pt(.2,.225,.2,.15),Pt(.08,.26,.25,.18),Pt(-.04,.26,.25,.14),Pt(-.18,.24,.24,.1),Pt(-.32,.2,.21,.08),Pt(-.44,.15,.165,.07),Pt(-.55,.13,.14,.06),Pt(-.62,.08,.08,.04)]),gramma:Object.freeze([Pt(.41,.06,.06,.04),Pt(.33,.1,.1,.065),Pt(.2,.135,.14,.11),Pt(.08,.17,.17,.13),Pt(-.04,.17,.17,.12),Pt(-.18,.16,.18,.09),Pt(-.32,.15,.17,.065),Pt(-.44,.14,.17,.06),Pt(-.55,.16,.18,.06),Pt(-.64,.14,.15,.04)]),firefish:Object.freeze([Pt(.41,.06,.06,.04),Pt(.33,.095,.09,.055),Pt(.2,.16,.12,.1),Pt(.08,.3,.14,.1),Pt(-.04,.25,.135,.07),Pt(-.18,.14,.14,.06),Pt(-.32,.12,.14,.06),Pt(-.44,.1,.12,.055),Pt(-.55,.09,.11,.05),Pt(-.63,.07,.07,.04)]),shrimp:Object.freeze([Pt(.42,.26,0,.08),Pt(.2,.3,0,.16),Pt(-.1,.28,0,.16),Pt(-.45,.24,0,.1),Pt(-.75,.16,0,.1)]),hermit:Object.freeze([Pt(.5,.2,0,.2),Pt(.2,.3,0,.28),Pt(-.3,.42,0,.24),Pt(-.75,.45,0,.24),Pt(-.95,.4,0,.12)])}),DL=.4,OL=.25,UL=.16,FL=.4,S1=4,BL=6,M1=.025,b1=.35,E1=Object.freeze({turning:5,all:9}),C1=Object.freeze({settled:.15,cornered:.3}),w1=Object.freeze({first:.45,halvings:4}),D0=.015,sf=new v,T1=new v,As=new v,rf=new v,A1=new v;function zL(n){let t=v1[n.species].map(e=>({...e,fromSnout:(DL-e.at)**2,offset:0,width:e.aside}));return{animal:n,sections:t,radius:n.length*Math.max(...v1[n.species].map(({at:e})=>Math.abs(e))),nose:new v,above:new v,left:new v,give:1,reachAt:0}}function O0(n){let{animal:t,nose:e,above:i,left:s}=n;t.kind.swims?tf(n,t.motion.yaw,t.motion.pitch):(e.copy(t.forward),i.copy(t.up),s.crossVectors(i,e))}function kL({animal:n,sections:t}){if(!n.kind.swims)return;let{bend:e}=n.motion;for(let i of t)i.offset=e*OL*i.fromSnout,i.width=i.aside+(.1+.9*n.effort)*UL*i.fromSnout}function R1(n,t,e,i){let{nose:s,above:r,left:o,sections:a}=n,c=s.x*t+s.y*e+s.z*i,l=r.x*t+r.y*e+r.z*i,h=o.x*t+o.y*e+o.z*i,f=-1/0;for(let u of a){let d=l*(l>0?u.above:u.below),g=h*u.width,x=u.at*c+u.offset*h+Math.sqrt(d*d+g*g);x>f&&(f=x,n.reachAt=u.at)}return f*n.animal.length}function U0({a:n,b:t},e){let{x:i,y:s,z:r}=e,o=n.animal.position,a=t.animal.position;return(o.x-a.x)*i+(o.y-a.y)*s+(o.z-a.z)*r-R1(n,-i,-s,-r)-R1(t,i,s,r)}function Wc(n,t,e=0){t.dot(rf)<0&&t.negate();let i=U0(n,t);return i<=n.gap+e?!1:(n.gap=i,n.normal.copy(t),!0)}function HL(n){let t=w1.first;for(let e=0;e<=w1.halvings;e++,t/=2){let{normal:i}=n;sf.set(Math.abs(i.y)<.8?0:1,Math.abs(i.y)<.8?1:0,0),sf.cross(i).normalize(),T1.crossVectors(i,sf);for(let s of[sf,T1])As.copy(i).addScaledVector(s,t).normalize(),!Wc(n,As)&&(As.copy(i).addScaledVector(s,-t).normalize(),Wc(n,As))}}function VL(n){let{a:t,b:e,normal:i}=n;rf.copy(t.animal.position).sub(e.animal.position);let s=rf.length();if(s>t.radius+e.radius+b1){n.gap=1/0;return}if(n.gap=i.lengthSq()>0?U0(n,i):-1/0,s>1e-4&&Wc(n,As.copy(rf).divideScalar(s),D0),!(n.gap>b1)){for(let{left:r,above:o}of[t,e])Wc(n,As.copy(r),D0),Wc(n,As.copy(o),D0);HL(n)}}function GL(n,t,e){let{a:i,b:s,normal:r}=n;U0(n,r);let o=i.give/(i.give+s.give);i.give>0&&ef(i.animal,i,r,t*o,i.reachAt,e),As.copy(r).negate(),s.give>0&&ef(s.animal,s,As,t*(1-o),s.reachAt,e)}function WL({kind:n,length:t,intent:e}){return n.swims?(e.resting||e.posing?C1.settled:1)/t**2:0}function I1(n){let t=n.map(zL),e=[],i=new Map(n.map(r=>[r,[]]));t.forEach((r,o)=>{for(let a of t.slice(o+1)){if(!r.animal.kind.swims&&!a.animal.kind.swims)continue;let c={a:r,b:a,normal:new v,gap:1/0};e.push(c),i.get(r.animal).push({other:a.animal,pair:c,side:1}),i.get(a.animal).push({other:r.animal,pair:c,side:-1})}});function s(r){A1.copy(r.animal.position),nf(r.animal),A1.distanceToSquared(r.animal.position)>1e-8&&(r.give*=C1.cornered),O0(r)}return{near:r=>i.get(r),keepApart(){for(let r of t)O0(r),kL(r),r.give=WL(r.animal);for(let r=0;r<E1.all;r++){let o=new Set;for(let a of e)if(!(r>0&&a.gap===1/0)&&(VL(a),!(a.gap>=M1))){GL(a,M1-a.gap,r<E1.turning);for(let c of[a.a,a.b])c.give!==0&&(O0(c),o.add(c))}if(o.size===0)break;for(let a of o)s(a)}}}}function P1(n,t,e){let i=At(t/e,-S1,S1);n.turning=ct(n.turning,i,Qt(BL,e)),n.bend=At(n.turning*FL,-1,1)}var Cs=.25,af=Object.freeze({rock:.1,coral:.05,sand:.06,anemone:.1}),of=Object.freeze({rock:.05,coral:0,anemone:.05,spacing:.1}),L1=.18,XL=12,rs=Math.ceil(ft.halfWidth*2/Cs),Rs=Math.ceil(ft.waterLevel/Cs),lf=Math.ceil(ft.halfDepth*2/Cs),hf=rs*Rs*lf,gi=rs,Ui=rs*Rs,cf=-1,z1=n=>-ft.halfWidth+(n+.5)*Cs,k1=n=>(n+.5)*Cs,H1=n=>-ft.halfDepth+(n+.5)*Cs,N1=n=>Math.min(Math.max(Math.floor((n+ft.halfWidth)/Cs),0),rs-1),D1=n=>Math.min(Math.max(Math.floor(n/Cs),0),Rs-1),O1=n=>Math.min(Math.max(Math.floor((n+ft.halfDepth)/Cs),0),lf-1);function YL(n,t,e){return t>ft.waterLevel||t<on(n,e)+af.sand?!1:Jt(n,t,e)>af.rock&&zr(n,t,e)>af.coral}function V1(n){let t=new Uint8Array(hf);for(let e=0;e<lf;e++)for(let i=0;i<Rs;i++)for(let s=0;s<rs;s++){let r=s+gi*i+Ui*e;t[r]=n(z1(s),k1(i),H1(e),r)?1:0}return t}var k0=V1(YL),qL=V1((n,t,e,i)=>k0[i]===1&&Es(n,t,e)>af.anemone),oi=new Int16Array(hf),B0=new Int32Array(hf),F0=new Int32Array(hf),U1=new v,z0=0,G1=k0;function H0(n,t,e){let i=n.distanceTo(t),s=Math.ceil(i/of.spacing);for(let r=1;r<s;r++){let o=r/s*i;if(o<L1||i-o<L1)continue;let a=r/s,c=n.x+(t.x-n.x)*a,l=n.y+(t.y-n.y)*a,h=n.z+(t.z-n.z)*a;if(Jt(c,l,h)<of.rock||zr(c,l,h)<of.coral||!e&&Es(c,l,h)<of.anemone)return!1}return!0}function oa(n,t,e){oi[n]!==cf||G1[n]===0&&n!==e||(oi[n]=t,B0[z0++]=n)}function jL(n,t){oi.fill(cf),oi[n]=0,B0[0]=n,z0=1;for(let e=0;e<z0&&oi[t]===cf;e++){let i=B0[e],s=oi[i]+1,r=i%rs,o=Math.floor(i/gi)%Rs,a=Math.floor(i/Ui);r>0&&oa(i-1,s,t),r<rs-1&&oa(i+1,s,t),o>0&&oa(i-gi,s,t),o<Rs-1&&oa(i+gi,s,t),a>0&&oa(i-Ui,s,t),a<lf-1&&oa(i+Ui,s,t)}return oi[t]!==cf}function F1(n){let t=oi[n]-1,e=n%rs,i=Math.floor(n/gi)%Rs,s=Math.floor(n/Ui);return e>0&&oi[n-1]===t?n-1:e<rs-1&&oi[n+1]===t?n+1:i>0&&oi[n-gi]===t?n-gi:i<Rs-1&&oi[n+gi]===t?n+gi:s>0&&oi[n-Ui]===t?n-Ui:n+Ui}function B1(n,t){return t.set(z1(n%rs),k1(Math.floor(n/gi)%Rs),H1(Math.floor(n/Ui)))}function W1(n,t,e,i){G1=i?k0:qL;let s=N1(n.x)+gi*D1(n.y)+Ui*O1(n.z),r=N1(t.x)+gi*D1(t.y)+Ui*O1(t.z);if(s===r)return e.copy(t),!0;if(!jL(r,s))return!1;let o=0;for(let c=F1(s);c!==r;c=F1(c))F0[o++]=c;if(o===0)return e.copy(t),!0;let a=Math.max(1,Math.ceil(o/XL));for(let c=o-1;c>0;c-=a)if(H0(n,B1(F0[c],U1),i))return e.copy(U1),!0;return B1(F0[0],e),!0}var ZL=1.15,KL=.02,$L=1.6,JL=5,X1=Object.freeze({relaxed:2.4,hurried:6}),QL=1.2,Y1=Object.freeze({below:.3,above:.8}),q1=Object.freeze({from:.6,fully:1.6}),V0=Object.freeze({checkEvery:.25,aimShift:.3,reached:.2}),tN=.35,eN=.85,nN=.25,j1=Object.freeze({min:.25,max:.4}),Z1=Object.freeze({min:.5,max:1.5}),iN=.15,K1=Object.freeze({relaxed:Object.freeze({push:1.6,glide:.5}),hurried:Object.freeze({push:1.15,glide:.95})}),sN=Object.freeze({push:7,glide:1.6}),rN=Object.freeze({push:18,glide:2.5}),oN=.2,G0=Object.freeze({relaxed:4,hurried:7,startled:12}),aN=16,W0=Object.freeze({relaxed:2.8,hurried:5,startled:14}),uf=Object.freeze({below:.15,above:.6}),cN=.55,$1=.58,lN=.6,hN=3,J1=2,X0=Object.freeze({follow:.4,limit:.3}),uN=.3,Q1=Object.freeze({reach:.12,rate:.45}),fN=.05,dN=.3,Y0=Object.freeze({open:.2,snug:.05,extra:.03}),pN=.5,tS=Object.freeze({lengths:.25,extra:.05}),eS=.25,ff=Object.freeze({neighbours:.32,pair:.17,push:1.1,pass:.7}),nS=Object.freeze({fixed:.16,lengths:.35}),mN=.3,q0=Object.freeze({fixed:.1,lengths:.2,snug:.05}),df=4,Fe=new v,mf=new v,pf=new v,ir=new v,gf=n=>n-dt*Math.round(n/dt);function iS(n,t){return{drive:new v,travelling:0,way:{direct:!0,point:new v,aim:new v,checkIn:0},yaw:n,pitch:0,yawRate:0,turning:0,bend:0,pushing:!1,strokeTime:0,surge:1,power:0,driftPhase:t*17.3}}function sS({motion:n,forward:t,velocity:e}){n.drive.copy(e),n.yaw=Math.atan2(t.x,t.z),n.pitch=0,n.yawRate=0,n.turning=0,n.bend=0}function rS(n,t,e){let{motion:i,intent:s,position:r,velocity:o,length:a}=n,c=At((s.pace-1)/QL,0,1),l=s.hovering||n.startled>0;xN(n,t,l,e),i.drive.lerp(Fe,Qt(ct(X1.relaxed,X1.hurried,c),e)),n.dash=Math.max(0,n.dash-e);let{drive:h}=i,f=Math.hypot(h.x,h.z),u=s.gazing&&h.length()<cN*a,d=lt(Y1.below*a,Y1.above*a,f),g=u?0:Math.max(d,i.travelling);EN(i,t.random,c,e),wN(n,u,c,e);let x=Math.sin(i.yaw),p=Math.cos(i.yaw),m=Math.max(h.x*x+h.z*p,f*nN),_=Math.min(1,tN*a/Math.max(f,1e-9)),T=g*eN,M=ct(1,i.surge,g);o.set(ct(h.x*_,x*m,T)*M,h.y,ct(h.z*_,p*m,T)*M),r.addScaledVector(o,e),nf(n),n.effort=i.power*ct(oN,1,Math.max(g,c))}function oS({motion:n,forward:t,before:e},i){let{x:s,z:r}=e.forward;P1(n,gf(n.yaw-Math.atan2(s,r)),i),n.yaw=gf(n.yaw);let o=Math.cos(n.pitch);t.set(Math.sin(n.yaw)*o,Math.sin(n.pitch),Math.cos(n.yaw)*o)}function gN(n,t){let{intent:e,position:i}=n,{way:s}=n.motion;s.checkIn-=t;let r=s.aim.distanceTo(e.aim)>V0.aimShift,o=!s.direct&&i.distanceTo(s.point)<V0.reached;if(s.checkIn>0&&!r&&!o)return;s.checkIn=V0.checkEvery,s.aim.copy(e.aim);let{hosted:a}=n.kind;if(H0(i,e.aim,a)){s.direct=!0,n.blocked=!1;return}let c=W1(i,e.aim,s.point,a);s.direct=!c,n.blocked=!c}function xN(n,t,e,i){let{motion:s,intent:r,position:o,length:a}=n,c=n.kind.cruise*a,l=c*ZL*r.pace+KL,h=Math.max(l,dN);gN(n,i),s.way.direct?(Fe.copy(r.aim),r.hovering&&_N(Fe,n,t.time)):Fe.copy(s.way.point),Fe.sub(o);let f=s.way.direct?Fe.length():o.distanceTo(r.aim);s.travelling=lt(q1.from*a,q1.fully*a,f),Fe.setLength(Math.min(l,f*$L)),n.dash>0&&Fe.setLength(c*JL),Fe.x+=Math.sin(t.time*.37+o.z)*fN*Zs.flow,yN(n,t.crowd.near(n),h),vN(n,h,e),SN(n,h),n.kind.hosted||MN(o),bN(n,e)}function _N(n,t,e){let i=t.length*Q1.reach,s=e*Q1.rate,r=t.motion.driftPhase;n.x+=(_e(s,r,.5)-.5)*2*i,n.y+=(_e(s,r,7.5)-.5)*i,n.z+=(_e(s,r,13.5)-.5)*2*i}function yN(n,t,e){for(let{other:i,pair:s,side:r}of t){if(i===n.chase.target)continue;let a=n.kind.hosted&&i.kind.hosted?ff.pair:ff.neighbours;if(s.gap>=a)continue;let c=At(1-s.gap/a,0,1);ir.copy(s.normal).multiplyScalar(r);let l=-Fe.dot(ir);if(Fe.addScaledVector(ir,c*c*e*ff.push),l<=0)continue;Fe.addScaledVector(ir,l*c);let h=n.position.y-i.position.y||n.index-i.index;Fe.y+=Math.sign(h)*l*c*ff.pass}}function vN(n,t,e){let{intent:i,position:s,length:r}=n,o=r*(e?Y0.snug:Y0.open)+Y0.extra,a=Math.max(0,y1(n,pN,pf));if(a>=o)return;Pi(pf.x,pf.y,pf.z,ir),Fe.addScaledVector(ir,(o-a)/o*t*2.2);let c=Fe.dot(ir);c<0&&Fe.addScaledVector(ir,-c*.8),Fe.y+=.05*Math.sign(i.aim.y-s.y||1)}function SN(n,t){let{position:e,length:i}=n,s=i*tS.lengths+tS.extra;for(let r of ea){let o=na(r,e.x,e.y,e.z,s);o>=s||(mf.copy(e).sub(r.center).normalize(),Fe.addScaledVector(mf,(1-o/s)*t*1.5))}}function MN(n){let t=Es(n.x,n.y,n.z);t>=eS||(mf.copy(n).sub(Ee).normalize(),Fe.addScaledVector(mf,(eS-t)*.9))}function bN(n,t){let{position:e,length:i}=n,s=nS.fixed+i*nS.lengths,r=ft.halfWidth-s,o=ft.halfDepth-s,a=ft.waterLevel-mN,c=t?q0.snug:q0.fixed+i*q0.lengths,l=on(e.x,e.z)+c;Math.abs(e.x)>r&&(Fe.x-=Math.sign(e.x)*(Math.abs(e.x)-r)*df),Math.abs(e.z)>o&&(Fe.z-=Math.sign(e.z)*(Math.abs(e.z)-o)*df),e.y>a&&(Fe.y-=(e.y-a)*df),e.y<l&&(Fe.y+=(l-e.y)*df)}function EN(n,t,e,i){n.strokeTime-=i,n.strokeTime<=0&&(n.pushing=!n.pushing,n.strokeTime=n.pushing?t.range(j1.min,j1.max):ct(t.range(Z1.min,Z1.max),iN,e));let s=n.pushing?"push":"glide",r=ct(K1.relaxed[s],K1.hurried[s],e);n.surge=ct(n.surge,r,Qt(sN[s],i)),n.power=ct(n.power,n.pushing?1:e,Qt(rN[s],i))}function j0({x:n,y:t,z:e}){let i=Math.atan2(t,Math.hypot(n,e))*X0.follow;return At(i,-X0.limit,X0.limit)}function wN(n,t,e,i){let{motion:s,intent:r,length:o}=n,{drive:a}=s,c=Math.hypot(a.x,a.z),l=(r.resting?0:n.kind.tilt)+(r.posing?uN:0),h=s.yaw,f=0,u=1;if(t){let{gaze:_}=r;h=Math.atan2(_.x,_.z),f=l+j0(_)}else{let _=lt(uf.below*o,uf.above*o,c);u=Math.max(_,s.travelling),c>1e-6&&(h=Math.atan2(a.x,a.z));let T=lt(uf.below*o,uf.above*o,a.length());f=ct(l,Math.atan2(a.y*lN,c),T)}let d=n.dash>0,g=d?G0.startled:ct(G0.relaxed,G0.hurried,e),x=d?W0.startled:ct(W0.relaxed,W0.hurried,e),p=At(gf(h-s.yaw)*g*u,-x,x);s.yawRate=d?p:ct(s.yawRate,p,Qt(aN,i)),s.yaw=gf(s.yaw+s.yawRate*i);let m=At(f,-$1,$1)-s.pitch;s.pitch+=At(m*hN,-J1,J1)*i}var aS=Object.freeze({min:2.2,max:4.5}),TN=.5,Z0=Object.freeze({calm:9,confidence:.006,bold:.001}),AN=.12,xf=Object.freeze({pace:2.7,strike:.55,weight:2,grudge:.012}),K0=Object.freeze({past:.6,overWalker:.3}),RN=1.6,CN=.85,IN=96,$0=Object.freeze({fullness:3.5,calm:1,chewTime:.6}),cS=Object.freeze({swimmer:1.9,walker:1.5}),_f=Object.freeze({mouth:.09,awkwardAfter:2.5,fixed:.1,lengths:.45}),lS=Object.freeze({across:.14,up:.3}),hS=Object.freeze({walker:3,swimmer:8}),PN=30,uS=Object.freeze({trust:.02,bold:.003}),LN=1,NN=78,fS=Object.freeze({height:.25,reach:.3}),DN=.08,aa=new v,ON=new v;function J0(n){return n.mind.needs.fullness<IN}function UN(n,t,e){let{mind:i,position:s}=n,r=i.traits.bold*.55+i.confidence*.35;return t.random.next()>e*(1.25-r)?!1:(n.startled=t.random.range(aS.min,aS.max)*(1.35-r),n.dash=TN,n.alarm=1,n.carrying&&(n.carrying.carrier=null,n.carrying=null),Ku(n),kc(n,-Z0.calm*e),Zv(n,s.x,s.z,e),Ni(n,"bold",-Z0.bold),n.species==="firefish"&&Qs(n,-Z0.confidence,AN),!0)}function FN(n,t,e){if(n.startled<=0)return!1;n.startled-=e,n.activity="hide";let{intent:i}=n;return n.kind.swims?(n.habits.refuge(n,t,i.aim),i.pace=n.kind.fleePace):(i.pace=0,i.withdrawn=!0),!0}function BN(n,t,e){let{chase:i,intent:s,position:r}=n,{target:o}=i;if(!o)return!1;i.timeLeft-=e;let a=o.position.distanceTo(Ee)>RN,c=r.distanceTo(Ee)>CN;return i.timeLeft<0||a||c?(i.target=null,!1):(n.activity="chase",s.aim.copy(o.position),o.kind.swims?(aa.copy(o.position).sub(r).setLength(K0.past),s.aim.add(aa)):s.aim.y+=K0.overWalker,s.pace=xf.pace,!i.struck&&r.distanceTo(s.aim)<xf.strike+(o.kind.swims?K0.past:0)&&(i.struck=!0,UN(o,t,xf.weight),ns(t.state,n,o,-xf.grudge)),!0)}function zN(n,t){if(!n.carrying)return!1;let{intent:e}=n;return n.activity="feed-anemone",e.feeding=!0,e.aim.copy(Ee),e.aim.y+=fS.height,e.pace=1,Pe(n,fS.reach)&&(n.carrying.eaten=!0,Vv(t.state)),!0}function kN(n,t){let e=null,i=1/0;for(let s of t.food.pieces){if(s.delay>0||s.eaten||s.carrier||s.shunnedBy.includes(n)||!n.habits.wantsFlake(n,s,t))continue;let r=s.spot.distanceTo(n.position);r<i&&(e=s,i=r)}return e}function HN(n,t){let{position:e,length:i}=n;if(n.kind.swims){if(t.spot.distanceTo(Yu(n,ON))<_f.mouth)return!0;let r=n.quarry===t&&n.quarryFor>_f.awkwardAfter,o=_f.fixed+i*_f.lengths;return r&&t.spot.distanceTo(e)<o}return Math.hypot(t.spot.x-e.x,t.spot.z-e.z)<lS.across&&t.spot.y-e.y<lS.up}function VN(n,t,e){return n.kind.swims?(n.quarryFor=n.quarry===t?n.quarryFor+e:0,n.quarry=t,n.blocked||n.quarryFor>hS.swimmer):n.motion.stuckFor>hS.walker}function GN(n,t){if(!n.kind.hosted||n.mind.needs.fullness<=NN||!Hv(t.state))return!1;for(let e of t.animals)if(e.carrying)return!1;return!0}function WN(n,t){let{memory:e}=n.mind;e.trust=At(e.trust+uS.trust,0,1),Ni(n,"bold",uS.bold);let i=Math.round(t.state.hour*2)/2,s=e.keeperHours.includes(i),r=kn.mealTimes.some(o=>Math.abs(o-i)<LN);s||r||(e.keeperHours.unshift(i),e.keeperHours.length=Math.min(e.keeperHours.length,P0))}function XN(n,t,e){let{memory:i}=n.mind,s=t.source==="keeper",r={x:t.origin.x,z:t.origin.z};s?i.keeperSpot=r:i.feederSpot=r,e.time-n.lastMealAt>PN&&(i.meals+=1,s&&WN(n,e)),n.lastMealAt=e.time}function YN(n,t,e){if(n.intent.outing&&(n.bitesThisOuting+=1),GN(n,e)){n.carrying=t,t.carrier=n;return}t.eaten=!0,n.chewing=$0.chewTime,ra(n,$0.fullness),kc(n,$0.calm),XN(n,t,e)}function qN(n,t){let{intent:e,position:i,forward:s}=n;ss(n,t);let{gaze:r,aim:o}=e,a=Math.hypot(r.x,r.z);a>DN?aa.set(r.x/a,0,r.z/a):aa.set(s.x,0,s.z).normalize();let c=j0(r);aa.multiplyScalar(Math.cos(c)).setY(Math.sin(c)),o.copy(t).addScaledVector(aa,-n.length*_0)}function jN(n,t,e){if(!J0(n))return!1;let i=kN(n,t);if(!i)return!1;let{intent:s,kind:r}=n;return n.activity="food",s.feeding=!0,r.swims?qN(n,i.spot):s.aim.copy(i.spot),s.pace=r.swims?cS.swimmer:cS.walker,s.picking=!r.swims,s.outing=r.hosted&&!Dc(i.spot),HN(n,i)?YN(n,i,t):VN(n,i,e)&&i.shunnedBy.push(n),!0}function dS(n,t,e){return FN(n,t,e)||BN(n,t,e)||zN(n,t)||jN(n,t,e)}var Fi=.1,ZN=.025,pS=.07,yf=Object.freeze({across:.17,up:.3}),KN=8,$N=Object.freeze([Object.freeze([1,0]),Object.freeze([0,1]),Object.freeze([1,1]),Object.freeze([1,-1])]),vf=-1,mS=new v;function gS(n,t){let e=[],i=new Map;function s(x,p,m,_,T){let M=Math.hypot(_-x,T-m),E=Math.max(1,Math.ceil(M/ZN)),b=(_-x)/Math.max(M,1e-9),R=(T-m)/Math.max(M,1e-9),y=p;for(let A=1;A<=E;A++){let C=A/E;if(y=t(x+(_-x)*C,y,m+(T-m)*C,b,R),y===null)return null}return y}function r(x,p,m){let _=`${x},${p}`,T=i.get(_);T||i.set(_,T=[]);for(let E of T)if(Math.abs(E.y-m)<pS)return E;let M={index:e.length,i:x,k:p,x:x*Fi,y:m,z:p*Fi,links:[]};return T.push(M),e.push(M),M}function o(x,p,m){let _=(x.i+p)*Fi,T=(x.k+m)*Fi;if(x.links.some(({i:R,k:y})=>R===x.i+p&&y===x.k+m))return;let M=s(x.x,x.y,x.z,_,T);if(M===null)return;let E=s(_,M,T,x.x,x.z);if(E===null||Math.abs(E-x.y)>pS)return;let b=r(x.i+p,x.k+m,M);x.links.push(b),b.links.push(x)}let a=Math.round(n.x/Fi),c=Math.round(n.z/Fi);r(a,c,s(n.x,n.y,n.z,a*Fi,c*Fi)??n.y);for(let x=0;x<e.length;x++)for(let[p,m]of $N)o(e[x],p,m),o(e[x],-p,-m);let l=new Int16Array(e.length),h=[],f=[];function u({x,y:p,z:m}){let _=Math.ceil(yf.across/Fi),T=Math.round(x/Fi),M=Math.round(m/Fi),E=null,b=1/0;for(let R=-_;R<=_;R++)for(let y=-_;y<=_;y++)for(let A of i.get(`${T+R},${M+y}`)??[]){let C=Math.hypot(A.x-x,A.z-m),P=Math.abs(A.y-p);C>yf.across||P>yf.up||C+P>=b||(b=C+P,E=A)}return E}function d(x,p){l.fill(vf),l[x.index]=0,h.length=0,h.push(x);for(let m=0;m<h.length&&l[p.index]===vf;m++){let _=l[h[m].index]+1;for(let T of h[m].links)l[T.index]===vf&&(l[T.index]=_,h.push(T))}return l[p.index]!==vf}function g(x,p){let m=s(x.x,x.y,x.z,p.x,p.z);return m!==null&&Math.abs(m-p.y)<yf.up}return{size:e.length,isWalkClear:g,serves:x=>u(x)!==null,findWay(x,p,m){let _=u(p),T=u(x);if(!_||!T)return!1;if(T===_)return m.copy(p),!0;if(!d(_,T))return!1;f.length=0;for(let E=T;E!==_;){let b=l[E.index]-1;E=E.links.find(R=>l[R.index]===b),f.push(E)}let M=Math.max(1,Math.ceil(f.length/KN));for(let E=f.length-1;E>0;E-=M)if(g(x,mS.set(f[E].x,f[E].y,f[E].z)))return m.copy(mS),!0;return m.set(f[0].x,f[0].y,f[0].z),!0}}}var JN=.03,QN=Object.freeze([.06,.14,.24]),tD=.014,eD=3,xS=Object.freeze({reach:.38,room:.02}),nD=.012,_S=Object.freeze([0,.6,-.6,1.2,-1.2,1.9,-1.9]),iD=.5,Q0=Object.freeze({slowest:.55,swing:.45,rate:1.3}),sD=.15,rD=.04,oD=1,aD=4,tm=Object.freeze({checkEvery:.5,aimShift:.1,reached:.04}),cD=.3,em=Object.freeze({rate:12,slack:.045}),Xc=Object.freeze({room:.03,most:.1,rate:7}),yS=Object.freeze({distance:.15,pace:.2}),ca=Object.freeze({ringStep:.06,radius:.6,points:12,maxClimb:.4}),la=Object.freeze({probes:8,radius:.05,tolerance:.06,enough:6}),lD=.2,hD=.015,vS=Object.freeze({gain:3,ease:10}),bf=Object.freeze({rate:4,reach:.4,steepest:1.1}),Is=new v,Sf=new v,SS=new v,MS=new v,bS=new v,ES=n=>n-dt*Math.round(n/dt);function wS(n){return wf.has(n.species)||uD(n),{yaw:n.role.heading,yawRate:0,ground:n.position.y,height:n.position.y,lift:0,detour:0,way:{isOpen:!0,point:new v,aim:new v,checkIn:0},stuckFor:0,passed:new v(1/0,0,0),backingOut:!1,wayOut:new v}}function Xr(n,t,e){for(let i of QN)if(Jt(n,e+i,t)>tD)return Ye(n,t,e+i);return null}function TS(n,t,e){let{motion:i,intent:s,position:r,velocity:o}=n,a=n.withdrawn>sD,c=Math.hypot(s.aim.x-r.x,s.aim.z-r.z),l=c>JN&&s.pace>0&&!a&&!i.backingOut,h=!1;if(l){fD(n,e),Is.set(i.way.point.x-r.x,0,i.way.point.z-r.z);let d=Is.length();if(i.way.isOpen&&d>1e-4){Is.divideScalar(d);let g=n.kind.stride*s.pace*dD(n,t.time);h=pD(n,t.random,Math.min(d,g*e),e)}}let f=c>yS.distance&&s.pace>yS.pace&&!a&&!i.backingOut,u=r.distanceTo(i.passed)>rD;u&&i.passed.copy(r),i.stuckFor=f&&!u?i.stuckFor+e:0,n.blocked=i.stuckFor>oD,i.stuckFor>aD&&(i.stuckFor=0,i.backingOut=mD(n,i.wayOut)),i.backingOut&&(h=xD(n,e)),h||o.multiplyScalar(.8),_D(n,e),vD(n,e),SD(n,h,e)}var wf=new Map;function uD(n){let t=(e,i,s,r,o)=>{if(Math.abs(e)>Li.x||Math.abs(s)>Li.z||Xn(e,s))return null;let a=Xr(e,s,i);return a===null||Math.abs(a-i)>n.kind.stepUp||Ef(n,e,a,s,r,o)<0?null:a};wf.set(n.species,gS(n.position,t))}function Tf({species:n},t){return wf.get(n).serves(t)}function fD(n,t){let{intent:e,position:i,species:s}=n,{way:r}=n.motion;r.checkIn-=t;let o=r.aim.distanceTo(e.aim);o>cD&&(n.motion.stuckFor=0);let a=Math.hypot(r.point.x-i.x,r.point.z-i.z)<tm.reached;if(r.checkIn>0&&o<tm.aimShift&&!a)return;r.checkIn=tm.checkEvery,r.aim.copy(e.aim);let c=wf.get(s);r.isOpen=!0,c.isWalkClear(i,e.aim)?r.point.copy(e.aim):r.isOpen=c.findWay(i,e.aim,r.point)}function dD(n,t){return n.kind.lurches?Q0.slowest+Q0.swing*Math.max(0,Math.sin(t*Q0.rate)):1}function pD(n,t,e,i){let{motion:s,position:r,velocity:o,up:a}=n,{ground:c}=s,l=n.kind.stepUp+e*eD,h=Xn(r.x,r.z),f=Ef(n,r.x,c,r.z,Is.x,Is.z);for(let u=-1;u<_S.length;u++){let d=u<0?s.detour:_S[u],g=Math.cos(d),x=Math.sin(d),p=Is.x*g-Is.z*x,m=Is.x*x+Is.z*g,_=At(r.x+p*e,-Li.x,Li.x),T=At(r.z+m*e,-Li.z,Li.z),M=Xr(_,T,c);if(M===null||Math.abs(M-c)>l||Xn(_,T)&&!h)continue;let E=Ef(n,_,M,T,p,m);if(E<-nD&&E<=f)continue;o.set(_-r.x,0,T-r.z).divideScalar(i),o.y=-(o.x*a.x+o.z*a.z)/a.y;let b=Math.hypot(o.x,o.z);return o.multiplyScalar(b/Math.max(o.length(),1e-9)),r.x+=o.x*i,r.z+=o.z*i,s.detour=t.chance(iD*i)?0:d,!0}return!1}function Ef({kind:n,length:t},e,i,s,r,o){let a=Jt(e,i+n.carriage,s)-n.girth,c=t*xS.reach,l=e+r*c,h=s+o*c,f=Xr(l,h,i);if(f===null)return-1/0;let u=bf.steepest*c,d=i+At(f-i,-u,u)+n.carriage;return Math.min(a,Jt(l,d,h)-xS.room)}function mD(n,t){let{intent:e,position:i,forward:s}=n;for(let r=ca.ringStep;r<ca.radius;r+=ca.ringStep){let o=1/0;for(let a=0;a<ca.points;a++){let c=a/ca.points*dt,l=At(i.x+Math.cos(c)*r,-Li.x,Li.x),h=At(i.z+Math.sin(c)*r,-Li.z,Li.z),f=Xr(l,h,i.y+.1);if(f===null||Math.abs(f-i.y)>ca.maxClimb||Xn(l,h)||!gD(l,f,h)||Ef(n,l,f,h,s.x,s.z)<0)continue;let u=Math.hypot(l-e.aim.x,h-e.aim.z)+r;u<o&&(o=u,t.set(l,f,h))}if(o<1/0)return!0}return!1}function gD(n,t,e){let i=0;for(let s=0;s<la.probes;s++){let r=s/la.probes*dt,o=Xr(n+Math.cos(r)*la.radius,e+Math.sin(r)*la.radius,t);o!==null&&Math.abs(o-t)<la.tolerance&&i++}return i>=la.enough}function xD(n,t){let{motion:e,position:i,velocity:s}=n;Sf.copy(e.wayOut).sub(i);let r=Sf.length();if(r<hD)return e.backingOut=!1,!1;let o=Math.min(r,lD*t);return s.copy(Sf).setLength(o/t),i.addScaledVector(Sf,o/r),!0}function _D(n,t){let{motion:e,position:i}=n;if(e.backingOut){e.ground=i.y,e.height=i.y,e.lift=0;return}let s=Xr(i.x,i.z,e.ground);s!==null&&(e.ground=s);let r=ct(e.height,e.ground,Qt(em.rate,t));e.height=At(r,e.ground-em.slack,e.ground+em.slack),e.lift=ct(e.lift,yD(n),Qt(Xc.rate,t)),i.y=e.height+e.lift}function yD({motion:n,position:t,forward:e,up:i,length:s,kind:r}){let o=0;for(let[a,c]of r.spine){let l=t.x+e.x*a*s+i.x*c,h=n.height+e.y*a*s+i.y*c,f=t.z+e.z*a*s+i.z*c,u=Xc.room-Jt(l,h,f);u>o&&Jt(l,h+Xc.most,f)>Xc.room&&(o=u)}return Math.min(o,Xc.most)}function Mf({motion:{ground:n},position:t},e,i,s){let r=Xr(t.x+e*s,t.z+i*s,n),o=bf.steepest*s;return r===null?0:At(r-n,-o,o)}function vD(n,t){let{motion:e,up:i,length:s}=n,r=s*bf.reach,o=Math.sin(e.yaw),a=Math.cos(e.yaw),c=Mf(n,o,a,r)-Mf(n,-o,-a,r),l=Mf(n,a,-o,r)-Mf(n,-a,o,r);SS.set(o,c/(2*r),a),MS.set(a,l/(2*r),-o),bS.crossVectors(SS,MS).normalize(),i.lerp(bS,Qt(bf.rate,t)).normalize()}function SD(n,t,e){let{motion:i,intent:s,velocity:r,forward:o,up:a}=n,c=i.yaw;t&&Math.hypot(r.x,r.z)>1e-6?c=Math.atan2(r.x,r.z):s.gazing&&(c=Math.atan2(s.gaze.x,s.gaze.z));let l=n.kind.turnRate,h=At(ES(c-i.yaw)*vS.gain,-l,l);i.yawRate=ct(i.yawRate,h,Qt(vS.ease,e)),i.yaw=ES(i.yaw+i.yawRate*e),o.set(Math.sin(i.yaw),0,Math.cos(i.yaw)),o.addScaledVector(a,-o.dot(a)).normalize()}var MD=30,bD=2,nm=Object.freeze({shortest:60,longest:150,travelTime:20}),AS=Object.freeze({far:.8,pace:.9}),ED=2,Yc=Object.freeze({z:ft.halfDepth-.38,spread:1.2,low:1.9,high:3.2}),Af=Object.freeze({height:3.9,sway:.45,bob:.12,seconds:14}),Rf=Object.freeze({maxX:1.6,minZ:-1,maxZ:1.2}),wD=2,TD=35,ha=Object.freeze({patience:26,reach:.75,enough:8,worthIt:4,bond:.02,calm:10}),AD=.5,RS=Gu+.8,qc=Object.freeze({bond:.012,closeEnough:1.2,rockClearance:.15,distance:.6}),im=new v;function Yr(n){return n.goal!==null&&n.goal.kind==="nap"}function os(n,t){if(n.mind.needs.rest>=MD)return!1;let e=0;for(let i of t.animals)Yr(i)&&e++;return e<bD}function as(n,t,e,i){let{needs:s}=n.mind,r=t.random.range(nm.shortest,nm.longest),o=(es-s.rest)/r,a=n.kind.swims?Pe:Di,c=!1,l=0;return we("nap",r+nm.travelTime,h=>{let{intent:f}=n;return e(f),c=a(n,c?i*ED:i),c?(f.resting=!0,s.rest=Math.min(es,s.rest+o*h),l+=h,l>=r):(f.pace>0&&!a(n,AS.far)&&(f.pace=AS.pace),!1)})}function ua(n,t){let{random:e}=t,i=e.range(-Yc.spread,Yc.spread),s=e.range(Yc.low,Yc.high);return we("keeper",e.range(7,12),()=>{let{intent:r,position:o}=n;r.aim.set(i+Math.sin(t.time*.7)*.12,s+Math.sin(t.time*1.1)*.06,Yc.z),r.pace=Pe(n,.5)?.3:.9,Pe(n,.4)&&Ts(n,o.x*.4,0,1)})}function qr(n,t){let{memory:e}=n.mind,{hour:i}=t.state;return e.meals<=wD?null:e.feederSpot&&C0(kn.mealTimes,i)?e.feederSpot:e.keeperSpot&&C0(e.keeperHours,i)?e.keeperSpot:null}function fa(n,t,e=Af.height,i=null){let s=qr(n,t)??n.position,r=At(s.x,-Rf.maxX,Rf.maxX),o=At(s.z,Rf.minZ,Rf.maxZ),a=n.index*2.4;return we("wait",Af.seconds,()=>{let{intent:c}=n;c.aim.set(r+Math.sin(t.time*.5+a)*Af.sway,e+Math.sin(t.time*.8+a)*Af.bob,o),i&&c.aim.sub(i.center).clampLength(0,i.radius).add(i.center),c.pace=Pe(n,.4)?.4:.9})}function Cf(n){for(let t of n.animals)if(t.goal!==null&&t.goal.kind==="cleaning")return t;return null}function da(n){let{shrimp:t}=n.cast,e=t.goal!==null&&t.goal.kind==="work"&&t.intent.display,i=n.time-n.station.lastVisit>TD;return e&&i&&Cf(n)===null}function pa(n,t){let{shrimp:e}=t.cast,i=Cv(n.length,new v),s=0;return t.station.lastVisit=t.time,we("cleaning",ha.patience,r=>{let{intent:o,position:a}=n;return o.aim.copy(i),o.pace=Pe(n,.4)?.35:.85,Pe(n,.3)?(o.posing=!0,e.goal!==null&&e.goal.client===n&&e.position.distanceTo(a)<ha.reach&&(s+=r),s>ha.enough):!1},()=>{s<=ha.worthIt||(ns(t.state,n,e,ha.bond),kc(n,ha.calm),Ni(e,"social",.001))})}function If(n,t,e){let{position:i}=n;return Xn(t.spot.x,t.spot.z)||Math.abs(t.spot.y-i.y)>AD?!1:t.spot.distanceTo(i)<e&&Tf(n,t.spot)}function RD(n){im.copy(n).sub(Ee),!(im.length()>=RS)&&n.copy(Ee).add(im.setLength(RS))}function Pf(n,t,e){let{random:i}=t,s=new v(i.range(-.5,.5),i.range(.05,.35),i.range(.2,.6)).clampLength(qc.distance,1/0);return we("social",i.range(6,11),()=>{let{intent:r}=n;r.aim.copy(e.position).add(s),Jt(r.aim.x,r.aim.y,r.aim.z)<qc.rockClearance&&(r.aim.copy(n.position).sub(e.position).setLength(qc.distance),r.aim.add(e.position)),n.kind.hosted||RD(r.aim),r.pace=Pe(n,.4)?.35:.75,Pe(n,.6)&&ss(n,e.position)},()=>{n.position.distanceTo(e.position)<qc.closeEnough&&ns(t.state,n,e,qc.bond)})}var CS=Object.freeze({female:Object.freeze(new v(.2,.1,-.12)),male:Object.freeze(new v(-.28,.16,.24))}),ma=Object.freeze({halfX:.42,minY:.05,maxY:.3,minZ:-.32,maxZ:.44}),CD=.62,ID=6,jc=Object.freeze({radius:.68,height:.42,swell:.16,turnRate:.6}),PD=.8,Zc=Object.freeze({aside:.42,behind:.12,above:.08}),sm=Object.freeze({aside:.46,above:.02}),LD=.7,OS=Object.freeze(new v(0,.35,0).add(Ee)),US=3,IS=Object.freeze({swimmer:1,walker:.85}),PS=Object.freeze({swimmer:.4,walker:.05}),LS=Object.freeze({female:1.2,male:.7}),ND=1.8,ga=new v,Lf=new v,xa=(n,t)=>n===t.cast.clownFemale,_a=(n,t)=>xa(n,t)?t.cast.clownMale:t.cast.clownFemale,rm=(n,t)=>xa(n,t)?CS.female:CS.male,Kc=n=>Dc(n.position),Nf=n=>n.intent.outing||!Kc(n);function DD(n,t){let e=_a(n,t);return Kc(n)&&!Nf(e)&&!Yr(e)}function OD(n,t){let e=_a(n,t);return Nf(e)?!1:J0(e)&&e.startled<=0?n.wasOut?n.bitesThisOuting<US:t.state.turn===n.id:!0}function Df(n,t){let{run:e}=t;return t.run=i=>(n.intent.outing=!0,n.bitesThisOuting>=US?w0:e(i)),t}function FS(n){n.sub(Ee).clampLength(0,PD).add(Ee)}function UD(n,t,e,i){let{random:s}=t,r=_a(n,t),o=-1/0;for(let a=0;a<ID&&o<CD;a++){Lf.set(s.range(-ma.halfX,ma.halfX),s.range(ma.minY,ma.maxY)+e,s.range(ma.minZ,ma.maxZ)),ga.copy(Ee).add(Lf).sub(r.position);let c=Yr(r)?Math.min(ga.length(),Lf.distanceTo(rm(r,t))):ga.length();c<=o||(o=c,i.copy(Lf))}}function FD(n,t){let{random:e}=t,i=xa(n,t)?0:.06,s=new v,r=0;return we("home",e.range(8,15),o=>{let{intent:a}=n;a.aim.copy(Ee).add(s),a.pace=.55,a.hovering=!0,r-=o,!(r>0&&!Pe(n,.1))&&(r=e.range(1.2,3),UD(n,t,i,s))})}function BD(n,t){let{random:e}=t,i=e.chance(.5)?1:-1,s=e.range(0,6);return we("guard",e.range(9,14),r=>{let{intent:o}=n;s+=r*jc.turnRate*i,o.aim.set(Ee.x+Math.cos(s)*jc.radius,Ee.y+jc.height+Math.sin(s*2)*jc.swell,Ee.z+Math.sin(s)*jc.radius),o.pace=.8})}function zD(n,t){let e=_a(n,t),i=t.random.chance(.5)?Zc.aside:-Zc.aside;return we("social",t.random.range(8,13),()=>{let{intent:s}=n,{forward:r}=e;s.aim.copy(e.position),s.aim.x+=r.z*i-r.x*Zc.behind,s.aim.y+=Zc.above,s.aim.z+=-r.x*i-r.z*Zc.behind,FS(s.aim),s.pace=.9},()=>ns(t.state,n,e,.004))}function kD(n,t){let e=_a(n,t);ga.copy(n.position).sub(e.position);let s=ga.x*e.forward.z-ga.z*e.forward.x>0?sm.aside:-sm.aside;return we("social",t.random.range(4,6),()=>{let{intent:r}=n;r.aim.copy(e.position),r.aim.x+=e.forward.z*s,r.aim.y+=sm.above,r.aim.z-=e.forward.x*s,FS(r.aim),r.pace=.7,Pe(n,.35)&&(r.display=!0,ss(n,e.position))},()=>ns(t.state,n,e,.005))}function HD(n,t){let e=[er(n,t,Hc(.3,.5,1.5,2.2,4.1),new v),er(n,t,Hc(-.2,.6,1.3,1.7,3.9),new v),OS],i=0,s=we("explore",24,()=>{let{intent:r}=n;return r.aim.copy(e[i]),r.pace=.85,Pe(n,.22)&&i++,i===e.length},()=>Ni(n,"curious",.001));return Df(n,s)}function VD(n){return we("return",12,()=>{let{intent:t}=n;return t.aim.copy(OS),t.pace=1.2,Pe(n,LD)})}function GD(n,t){let e=rm(n,t);return as(n,t,s=>{s.aim.copy(Ee).add(e),s.pace=.3,s.hovering=!0},.25)}var WD=(n,t)=>Df(n,pa(n,t)),XD=(n,t)=>Df(n,ua(n,t)),YD=(n,t)=>Df(n,fa(n,t));function qD(n,t){let{traits:e,needs:i,memory:s}=n.mind,r=_a(n,t);if(!Kc(n))return VD(n);if(os(n,t)&&!Yr(r)&&!Nf(r))return GD(n,t);let o=[[FD,3],[BD,xa(n,t)?3.4:1.3],[zD,1.2+e.social]];if(xa(n,t)||o.push([kD,.8]),DD(n,t)){let a=lt(50,85,i.calm);t.state.turn===n.id&&o.push([HD,(1.6+e.curious*2.4)*a]),da(t)&&o.push([WD,.35]),s.trust>.4&&o.push([XD,s.trust*.9*a]),qr(n,t)&&o.push([YD,9])}return is(n,t,o)}function jD(n,t,e){return e.copy(Ee).add(rm(n,t))}function ZD(n,t,e){return Dc(t.spot)||OD(n,e)}var BS=Object.freeze({plan:qD,refuge:jD,wantsFlake:ZD});function NS(n,t,e){let i=Nf(n);n.wasOut&&!i&&(e.turn=t.id,n.bitesThisOuting=0),n.wasOut=i;let s=n.intent.outing||n.startled>0||n.chase.target!==null,r=!Kc(n)&&!s,o=n.goal!==null&&(n.goal.kind==="return"||Yr(n));r&&n.goal!==null&&!o&&Ku(n)}function zS(n){let{clownFemale:t,clownMale:e}=n.cast;NS(t,e,n.state),NS(e,t,n.state)}function KD(n){let t=n.kind.swims?IS.swimmer:IS.walker;return n.startled<=0&&n.position.distanceTo(Ee)<t}function DS(n,t){if(!(Kc(n)&&!n.intent.outing&&!n.intent.feeding&&!Yr(n)&&n.startled<=0&&n.chase.target===null))return;let i=xa(n,t)?LS.female:LS.male;for(let s of t.animals){if(s.kind.hosted||!KD(s))continue;let r=s.kind.swims?PS.swimmer:PS.walker,o=1.3-sa(t.state,n,s);if(t.random.chance(r*o*i)){n.chase.target=s,n.chase.timeLeft=ND,n.chase.struck=!1;return}}}function kS(n){DS(n.cast.clownFemale,n),DS(n.cast.clownMale,n)}var ya=Object.freeze({max:.95,perQuietDay:.006,perTrip:.003,perHourAway:.001}),Of=Object.freeze({height:.42,withConfidence:.75,sway:.16,bob:.06}),om=Object.freeze({x:-.75,y:.12,z:.55}),$c=Object.freeze({range:.6,rangeWithConfidence:1.5,low:1.1,high:1.5,highWithConfidence:2.2}),HS=Object.freeze(new v(0,.08,0).add(Yn)),am=Object.freeze(new v(-.15,0,1)),cm=Object.freeze({fixed:1,withConfidence:2.2,whenHungry:.9}),lm=Object.freeze({below:70,starved:40}),$D=2.1,VS=n=>Of.height+n.mind.confidence*Of.withConfidence,GS=n=>$c.range+n.mind.confidence*$c.rangeWithConfidence;function JD(n,t){let e=VS(n),i=t.random.range(0,6);return we("home",t.random.range(11,18),()=>{let{intent:s}=n;s.aim.set(Yn.x+Math.sin(t.time*.35+i)*Of.sway,Yn.y+e+Math.sin(t.time*.9)*Of.bob,Yn.z+.05),s.pace=.5,s.hovering=!0,s.display=!0,Pe(n,.3)&&Ts(n,om.x,om.y,om.z)})}function QD(n,t){let{confidence:e}=n.mind,i=$c.high+e*$c.highWithConfidence,s=er(n,t,Hc(Yn.x,Yn.z,GS(n),$c.low,i),new v),r=new v(Yn.x,Yn.y+VS(n),Yn.z),o=!1;return we("explore",18,()=>{let{intent:a}=n;return a.aim.copy(o?r:s),a.pace=o?1:.6,a.display=!0,Pe(n,.2)?o?!0:(o=!0,!1):!1},()=>{Qs(n,ya.perTrip,0,ya.max),Ni(n,"bold",.002)})}function tO(n,t){return as(n,t,i=>{i.aim.copy(HS),i.pace=.5,i.hovering=!0,Pe(n,.3)&&Ts(n,am.x,am.y,am.z)},.2)}var eO=(n,t)=>Pf(n,t,t.cast.gramma);function nO(n,t){let e={center:Yn,radius:GS(n)};return fa(n,t,$D,e)}function iO(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(os(n,t))return tO(n,t);let o=lt(50,85,i.calm),a=sa(t.state,n,t.cast.gramma),c=[[JD,3.6-r],[QD,(.7+r*2+e.curious*.6)*o],[eO,a*r*1.6*o]];return r>.4&&da(t)&&c.push([pa,.5]),s.trust>.6&&r>.5&&c.push([ua,.5*o]),qr(n,t)&&c.push([nO,5]),is(n,t,c)}function sO(n,t,e){return e.copy(HS)}function rO(n,t){let{confidence:e,needs:i}=n.mind,s=At((lm.below-i.fullness)/(lm.below-lm.starved),0,1),r=cm.fixed+e*cm.withConfidence+s*cm.whenHungry;return t.spot.distanceTo(Yn)<r}function oO(n){Qs(n,ya.perQuietDay,0,ya.max)}function aO(n,t){Qs(n,ya.perHourAway*t,0,ya.max)}var WS=Object.freeze({plan:iO,refuge:sO,wantsFlake:rO,newDay:oO,whileAway:aO});var hm=Object.freeze({reach:.18,withConfidence:.4,rate:.9}),XS=3,cO=.02,YS=Object.freeze({fixed:2.6,withConfidence:1.5});function lO(n,t){let e=Vr(n,t,ri),{position:i,outward:s}=ri[e],r=hm.reach+n.mind.confidence*hm.withConfidence,o=0;return we("home",t.random.range(12,20),a=>{let{intent:c}=n;o+=a;let l=Math.max(0,Math.sin(o*hm.rate-1))*r;c.aim.copy(i).addScaledVector(s,l),c.pace=Pe(n,.6)?.5:.85,c.hovering=!0,n.position.distanceTo(i)<.7&&Ts(n,s.x,s.y,s.z)},()=>Hr(n,e,1))}function hO(n,t){let e=[];for(let s=0;s<XS;s++)e.push(Vr(n,t,ri));let i=0;return we("explore",28,()=>{let{intent:s}=n;return s.aim.copy(ri[e[i]].position),s.pace=.8,s.hovering=Pe(n,.6),Pe(n,.22)?(Hr(n,e[i],.4),i++,i===XS):!1},()=>Ni(n,"curious",.001))}function uO(n,t){let e=[er(n,t,T0(2.7,4.2),new v),er(n,t,T0(2.4,4.4),new v)],i=0;return we("explore",18,()=>{let{intent:s}=n;return s.aim.copy(e[i]),s.pace=.75,Pe(n,.22)&&i++,i===e.length},()=>Qs(n,.003))}function fO(n){let t="arch",e=0;for(let i in ri){let s=zc(n,i);s>e&&(e=s,t=i)}return ri[t]}function dO(n,t){let e=fO(n);return as(n,t,s=>{s.aim.copy(e.position),s.pace=.3,s.hovering=!0},.25)}var pO=(n,t)=>Pf(n,t,t.cast.firefish);function mO(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(os(n,t))return dO(n,t);let o=lt(50,85,i.calm),a=[[lO,3.4-e.active],[hO,1+e.curious*1.8],[uO,(.5+r*1.8)*o],[pO,.3+sa(t.state,n,t.cast.firefish)]];return da(t)&&a.push([pa,.9]),s.trust>.45&&a.push([ua,s.trust*.8*o]),qr(n,t)&&a.push([fa,8]),is(n,t,a)}function gO(n,t,e){let i=ri.arch,s=1/0;for(let r in ri){let o=ri[r],a=o.position.distanceTo(n.position)-zc(n,r)*cO;a<s&&(s=a,i=o)}return e.copy(i.position)}function xO(n,t){let e=YS.fixed+n.mind.confidence*YS.withConfidence;return t.spot.distanceTo(n.position)<e}var qS=Object.freeze({plan:mO,refuge:gO,wantsFlake:xO});var um=Object.freeze({reached:.12,minLinger:1,maxLinger:4}),_O=.85,jS=Object.freeze({spots:3,tries:12}),ZS=2,yO=1.8,sr=Object.freeze({beside:Object.freeze({x:.22,z:.14}),arrived:.05,inspectTime:5,swapAfter:.6,outAfter:1.2}),vO=3;function Uf(n,t,e,i,s,r,o=null,a=null){let{random:c}=t,l=0,h=-1;return we(e,i,f=>{let{intent:u}=n;return u.picking=r,l===s.length?(u.pace=0,h-=f,h<0):(u.aim.copy(s[l]),u.pace=_O,Di(n,um.reached)&&(o&&o(l),l++,l===s.length&&(h=c.range(um.minLinger,um.maxLinger))),!1)},a)}function KS(n,t){let e=t[0],i=t[t.length-1],{position:s}=n;return s.distanceTo(e)<=s.distanceTo(i)?t:[...t].reverse()}function SO(n,t){let e=new v;for(let i=0;i<jS.tries;i++){let s=t.range(Uc.minX,Uc.maxX),r=t.range(Uc.minZ,Uc.maxZ);if(e.set(s,Oc.y,r),!Xn(s,r)&&Tf(n,e))return e}return Oc}function MO(n,t){let e=[];for(let i=0;i<jS.spots;i++)e.push(SO(n,t.random));return Uf(n,t,"food",40,e,!0,null,()=>ra(n,5))}function bO(n,t){let e=[];for(let r=0;r<ZS;r++)e.push(Vr(n,t,Fc));let i=e.map(r=>Fc[r].position);return Uf(n,t,"explore",40,i,!1,r=>Hr(n,e[r],.5))}function EO(n,t){let e=KS(n,Pv);return Uf(n,t,"explore",60,e,!1)}function wO(n,t){let e=KS(n,Lv);return Uf(n,t,"explore",70,e,!1)}function $S(){let n=[];for(let t=0;t<Br.length;t++){let e=Br[t];Xn(e.x+sr.beside.x,e.z+sr.beside.z)||n.push(t)}return n}function TO(n){return Vc(n)-n.shells.wornSince>yO}function AO(n,t){let{shells:e}=t.state,i=t.random.pick($S()),s=Br[i],r=0,o=0,a=!1;return we("home",70,c=>{let{intent:l}=n;if(l.aim.set(s.x+sr.beside.x,s.y,s.z+sr.beside.z),l.pace=.95,!Di(n,sr.arrived))return!1;if(l.pace=0,ss(n,s),r<sr.inspectTime)return r+=c,l.picking=!0,!1;if(l.withdrawn=!0,o+=c,!a&&o>sr.swapAfter){a=!0;let h=e.worn;e.worn=e.spare[i],e.spare[i]=h,e.wornSince=Vc(t.state)}return o>sr.outAfter})}function RO(n,t){return as(n,t,i=>{i.pace=0,i.withdrawn=!0},.1)}function CO(n,t){let{traits:e,needs:i}=n.mind;if(os(n,t))return RO(n,t);let s=(70-i.fullness)*.03,r=[[MO,3+s],[EO,.9],[wO,.7]];return Object.keys(Fc).length>=ZS&&r.push([bO,1+e.curious*1.4]),TO(t.state)&&$S().length>0&&r.push([AO,14]),is(n,t,r)}function IO(n,t){return If(n,t,vO)}var JS=Object.freeze({plan:CO,wantsFlake:IO});var dm=Object.freeze({arrived:.05,inPlace:.12}),QS=Object.freeze({x:.25,z:1}),Ps=Object.freeze({radius:.14,arrived:.05,minPick:1.5,maxPick:3.5}),fm=Object.freeze({seconds:11,near:.5,creep:.15}),PO=1.7,LO=.2;function tM(n,t){let{random:e,station:i}=t;i.perch=(i.perch+1+Math.floor(e.next()*(Wu.length-1)))%Wu.length;let s=Wu[i.perch];return we("work",e.range(14,24),()=>{let{intent:r}=n;if(r.aim.copy(s),r.pace=Di(n,dm.arrived)?0:.9,!Di(n,dm.inPlace))return!1;r.display=!0,Ts(n,QS.x,0,QS.z);let o=Cf(t);return o!==null&&o.intent.posing})}function NO(n,t,e){let i=we("work",fm.seconds,()=>{let{intent:s}=n;return s.aim.copy(e.position),s.pace=Di(n,fm.near)?fm.creep:1,s.display=!0,s.client=e,ss(n,e.position),e.goal===null||e.goal.kind!=="cleaning"});return i.client=e,i}function DO(n,t,e){e.set(n.x+t.range(-Ps.radius,Ps.radius),n.y,n.z+t.range(-Ps.radius,Ps.radius)),Xn(e.x,e.z)&&e.copy(n)}function OO(n,t){let{random:e}=t,i=Vr(n,t,Xu),s=Xu[i].position,r=s.clone(),o=e.range(Ps.minPick,Ps.maxPick),a=0;return we("food",e.range(14,22),c=>{let{intent:l}=n;l.aim.copy(r),l.pace=.8,l.picking=!0,Di(n,Ps.arrived)&&(a+=c,!(a<o)&&(a=0,o=e.range(Ps.minPick,Ps.maxPick),DO(s,e,r)))},()=>{ra(n,4),Hr(n,i,.5)})}function UO(n,t){return as(n,t,i=>{i.aim.copy(Iv),i.pace=Di(n,dm.arrived)?0:.6},LO)}function FO(n,t){let{traits:e,needs:i}=n.mind,s=Cf(t);if(s!==null)return s.intent.posing?NO(n,t,s):tM(n,t);if(os(n,t))return UO(n,t);let r=(70-i.fullness)*.03;return is(n,t,[[tM,3+e.social],[OO,1.4+e.active+r]])}function BO(n,t){return If(n,t,PO)}var eM=Object.freeze({plan:FO,wantsFlake:BO});var zO=120,kO=Object.freeze({keeper:20,feeder:18}),HO=24,VO=.42,GO=.12,iM=.2,WO=.05,XO=.16,nM=.25,Ff=Object.freeze({rate:2.3,slide:.06,brake:.3}),YO=.22,qO=1.3,jO=.02,ZO=.6,Bf=ft.halfWidth-iM,zf=ft.halfDepth-iM,pm=new v;function KO(n,t,e,i,s){let r=n.range(0,dt),o=VO*Math.sqrt(n.next()),a=new v(At(t+Math.cos(r)*o,-Bf,Bf),ft.waterLevel-WO,At(e+Math.sin(r)*o,-zf,zf));return{position:a.clone(),age:0,delay:i,tumble:n.range(0,dt),lying:0,look:n.next(),spot:a,lastSpot:a.clone(),sinkRate:XO*n.range(1-nM,1+nM),phase:n.range(0,dt),source:s,origin:Object.freeze({x:t,z:e}),settled:!1,shunnedBy:[],carrier:null,eaten:!1}}function $O(n,t,e){let{spot:i,phase:s}=n,r=Math.sin(n.age*Ff.rate+s),o=YO*Zs.flow;i.x+=(Math.sin(e*.5+s)*o+Math.cos(s*3)*r*Ff.slide)*t,i.z+=(Math.cos(e*.6+s)*o+Math.sin(s*3)*r*Ff.slide)*t,i.x=At(i.x,-Bf,Bf),i.z=At(i.z,-zf,zf),i.y-=n.sinkRate*(1-Ff.brake*Math.abs(r))*t,n.tumble+=qO*t;let a=Ye(i.x,i.z,i.y+.1)+jO;i.y<=a&&(i.y=a,n.settled=!0),JO(n)}function JO(n){let{spot:t}=n;for(let e of ea){if(na(e,t.x,t.y,t.z,0)>=0)continue;pm.copy(t).sub(e.center);let i=(pm.x/e.a)**2+(pm.z/e.c)**2;t.y=e.center.y+e.b*Math.sqrt(Math.max(0,1-i)),n.settled=!0;return}}function QO(n){Yu(n.carrier,n.spot)}function sM(n){let t=[];return{pieces:t,isPlentiful:()=>t.length>HO,drop(e,i,s,r){for(let o=0;o<kO[r];o++){let a=(o+n.next())*GO;t.push(KO(n,e,i,s+a,r))}},clear(){t.length=0},remember(){for(let e of t)e.lastSpot.copy(e.spot)},step(e,i){for(let s=t.length-1;s>=0;s--){let r=t[s];if(r.delay>0){r.delay=Math.max(0,r.delay-e);continue}r.age+=e,r.carrier?QO(r):r.settled?r.lying=Math.min(1,r.lying+e/ZO):$O(r,e,i),(r.eaten||r.age>zO)&&(r.carrier&&(r.carrier.carrying=null),t.splice(s,1))}},refreshView(e){for(let i of t)i.position.lerpVectors(i.lastSpot,i.spot,e)}}}var t5=1,rM=6,e5=.006,oM=n=>n.startled<=0&&n.chase.target===null;function aM(n){let t=n.length,e=new Float32Array(t*t);return function(s,r){for(let o=0;o<t;o++)for(let a=o+1;a<t;a++){let c=n[o],l=n[a];if(!(oM(c)&&oM(l)&&c.position.distanceTo(l.position)<t5))continue;let f=o*t+a;e[f]+=r,!(e[f]<rM)&&(e[f]-=rM,ns(s,c,l,e5))}}}var n5=Object.freeze({clown:BS,gramma:qS,firefish:WS,shrimp:eM,hermit:JS}),i5=.5,mm=.5,s5=.5,cM=.3,r5=10,lM=Object.freeze({shortest:.5,longest:72}),kf=Object.freeze({fed:80,hungerPerHour:2,hungriest:45,calm:95}),gm=(n,t)=>Number.isFinite(n)?n:t;function hM(n){let t=f1(n)??h1(),e=gp(t),i=sM(e),s=Gv(t),r=[],o=ws.map((R,y)=>{let A=Fv(R,y,t.animals[y],n5[R.species]);return A.motion=A.kind.swims?iS(R.heading,y):wS(A),A}),[a,c,l,h,f,u]=o,d=Br.map((R,y)=>({shell:t.shells.spare[y],position:R.clone()})),g={state:t,random:e,time:0,animals:o,cast:{clownFemale:a,clownMale:c,gramma:l,firefish:h,shrimp:f,hermit:u},food:i,crowd:I1(o),station:{lastVisit:-1/0,perch:0}},x=aM(o),p=0,m=mm;function _(R){if(R0(t,t1(R))>0)for(let C of o)C.habits.newDay?.(C);let A=Gc(t.day,t.hour);A<=t.mealsServed||(t.mealsServed=A,i.drop(pn.feeder.x,pn.feeder.z,s5,"feeder"),r.push({type:"meal"}))}function T(R,y){Jv(R,y),Uv(R),dS(R,g,y)||Qv(R,g,y),R.kind.swims?rS(R,g,y):TS(R,g,y),Bv(R,y)}function M(){let R=kn.step;for(let y of o)qu(y);i.remember(),g.time+=R,_(R),s.digest(R);for(let y of o)T(y,R);g.crowd.keepApart();for(let y of o)y.kind.swims&&oS(y,R);zS(g),m-=R,m<=0&&(m+=mm,x(t,mm),kS(g)),i.step(R,g.time)}function E(R){for(let y of o)ju(y,R);i.refreshView(R),u.view.shell=t.shells.worn;for(let y=0;y<d.length;y++)d[y].shell=t.shells.spare[y]}function b(R,y,A){let{needs:C,memory:P}=R.mind,N=C.fullness-y*kf.hungerPerHour;C.fullness=A>0?kf.fed:Math.max(kf.hungriest,N),C.calm=kf.calm,P.meals+=A,b0(R,A0(y)),R.carrying=null,R.quarry=null,R.habits.whileAway?.(R,y)}return E(1),{animals:o,foods:i.pieces,spareShells:d,anemone:s.view,get time(){return g.time+p},step(R){let y=Number.isFinite(R)&&R>0?R:0;for(p=Math.min(p+y,i5);p>=kn.step;)p-=kn.step,M();E(p/kn.step),s.follow(y,g.time+p)},place(R,{x:y,y:A,z:C,vx:P,vy:N,heading:O}){let L=o.find(B=>B.id===R);L.position.set(y,A,C),L.velocity.set(P,N,0),L.forward.set(O,0,0),sS(L),qu(L),ju(L,1)},get hasPlenty(){return i.isPlentiful()},feed(R){if(i.isPlentiful())return!1;let{x:y,z:A,delay:C}=R??{},P=ft.halfWidth-cM,N=ft.halfDepth-cM;return i.drop(At(gm(y,pn.bottle.x),-P,P),At(gm(A,pn.bottle.z),-N,N),At(gm(C,0),0,r5),"keeper"),!0},elapse(R){if(!Number.isFinite(R)||R<lM.shortest)return;let y=Math.min(R,lM.longest);R0(t,y);let A=Gc(t.day,t.hour),C=A-t.mealsServed;t.mealsServed=A,s.digest(A0(y)),i.clear();for(let P of o)b(P,y,C)},drainEvents(){return r.splice(0)},save(){return d1(t)}}}var Hf=Object.freeze({start:.5,seconds:48}),o5=.6,a5=2.5,c5=["pointerup","touchend","click","keydown"];function uM(n){navigator.audioSession&&(navigator.audioSession.type="playback");let t=new AudioContext;function e(){t.state!=="running"&&t.resume().catch(()=>{})}async function i(){let s=await fetch(n);if(!s.ok)throw new Error(`${n.pathname}: ${s.status}`);let r=t.createBufferSource();r.buffer=await t.decodeAudioData(await s.arrayBuffer()),r.loop=!0,r.loopStart=Hf.start,r.loopEnd=Hf.start+Hf.seconds;let o=t.createGain();o.gain.value=0,o.gain.setTargetAtTime(o5,t.currentTime,a5/3),r.connect(o).connect(t.destination),r.start(0,Hf.start)}for(let s of c5)window.addEventListener(s,e);return document.addEventListener("visibilitychange",()=>{document.hidden||e()}),e(),i().catch(s=>console.warn("reef-tank: no sound",s)),t}var fM="reef-tank",l5="reef-tank";function dM(){let n=null,t=!1;function e(){try{return JSON.parse(localStorage.getItem(fM))}catch{return null}}function i(r){let o={at:Date.now(),data:r};try{localStorage.setItem(fM,JSON.stringify(o))}catch{}if(!n||t)return;t=!0;let a=setTimeout(()=>t=!1,15e3);n.set({at:o.at,json:JSON.stringify(r)}).catch(c=>console.warn("reef-tank: cloud save failed",c)).finally(()=>{clearTimeout(a),t=!1})}async function s(){if(!window.claude?.use)return null;try{let[r,o]=await Promise.all([window.claude.use("db"),window.claude.use("user")]),a=r&&o?await o.id():null;if(!a)return null;let c=r.doc(`data/users/${a}/${l5}`),l=await c.get();for(let u=0;u<3&&l.metadata?.fromCache;u++)await new Promise(d=>setTimeout(d,4e3)),l=await c.get();if(l.metadata?.fromCache||(n=c,!l.exists))return null;let{at:h,json:f}=l.data();return{at:h,data:JSON.parse(f)}}catch(r){return console.warn("reef-tank: cloud storage unavailable",r),null}}return{loadLocal:e,save:i,connectCloud:s}}var h5=15,u5=4.5,Vf=40,f5=6e4,d5=.6,p5=.05,va=dM(),pM=n=>(Date.now()-n)/36e5,{opening:_m}=window;function mM(n){let t=hM(n?.data);return n?.at&&t.elapse(pM(n.at)),t}var gM=va.loadLocal(),xi=mM(gM),xM=!1;function _M(){let n=_m.time();for(let t of Pm)xi.place(t.id,Lm(t,n))}_M();function m5(){try{let n=new URL(import.meta.url);return uM(new URL(`../assets/water.mp3${n.search}`,n))}catch(n){return console.warn("reef-tank: no sound",n),null}}var g5=m5();function x5(n){let t=new URL(import.meta.url);return new URL(`../assets/${n}${t.search}`,t).href}var Wf=document.getElementById("name"),rr=null;function yM(n){rr=n&&{...n,until:performance.now()+u5*1e3},rr&&(Wf.textContent=rr.sciName)}function _5([n,t]){let{innerWidth:e,innerHeight:i}=window;return n>-Vf&&n<e+Vf&&t>-Vf&&t<i+Vf}function y5(n){rr&&n>rr.until&&(rr=null);let t=rr&&Jc.toScreen(rr.anchor),e=!!t&&_5(t);if(Wf.classList.toggle("on",e),!e)return;let i=Wf.offsetWidth/2+12,s=Math.min(Math.max(t[0],i),window.innerWidth-i),r=Math.max(t[1],44);Wf.style.transform=`translate(${s}px, ${r}px) translate(-50%, -100%)`}var Jc=await Ev(document.getElementById("tank"),()=>xi,{name:yM,feed(n){xM=!0;let t=xi.feed(n);return t&&va.save(xi.save()),t}},x5);va.connectCloud().then(n=>{n&&n.at>(gM?.at??0)+f5&&!xM&&(xi=mM(n),yM(null))});var ym=d5;function v5(n){Jc.setTime(_m.time()),_M(),ym-=n,ym<=0&&_m.close()}var vm=performance.now(),xm=0;function vM(n){requestAnimationFrame(vM);let t=(n-vm)/1e3,e=Math.min(t,p5);if(vm=n,!document.hidden){ym>0?v5(e):xi.step(e);for(let i of xi.drainEvents())i.type==="meal"&&Jc.feederTurns();Jc.frame(e,t),y5(n),document.body.classList.add("live"),xm+=e,xm>h5&&(xm=0,va.save(xi.save()))}}var Gf=null;document.addEventListener("visibilitychange",()=>{vm=performance.now(),document.hidden?(Gf=Date.now(),va.save(xi.save())):Gf!==null&&(xi.elapse(pM(Gf)),Gf=null)});window.addEventListener("pagehide",()=>va.save(xi.save()));requestAnimationFrame(vM);window.ready=!0;new URLSearchParams(window.location.search).has("debug")&&(window.reef={scene:Jc,sound:g5,get life(){return xi}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
