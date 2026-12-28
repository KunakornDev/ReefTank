var Lm=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),el=Object.freeze({height:.03,rate:.9});function Nm({from:n,way:t,ease:e},i){let s=Math.exp(-i/e),r=el.rate*i+n[0]*4;return{x:n[0]+t*(1-s),y:n[1]+el.height*Math.sin(r),z:n[2],vx:t/e*s,vy:el.height*el.rate*Math.cos(r),heading:Math.sign(t)}}var Xs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dg=0,Td=1,pg=2;var mr=1,mg=2,To=3,qi=0,Qe=1,ke=2,ji=0,Ao=1,$a=2,Ad=3,Rd=4,ih=5;var gr=100,gg=101,_g=102,xg=103,yg=104,vg=200,sh=201,Sg=202,Mg=203,Cd=204,Id=205,bg=206,Eg=207,wg=208,Tg=209,Ag=210,Rg=211,Cg=212,Ig=213,Pg=214,Al=0,Rl=1,Cl=2,fo=3,Il=4,Pl=5,Ll=6,Nl=7,Pd=0,Lg=1,Ng=2,Ii=0,Ld=1,Nd=2,Dd=3,Od=4,Ud=5,Fd=6,Ja=7,gd="attached",Dg="detached",Bd=300,qs=301,_r=302,rh=303,oh=304,Qa=306,wi=1e3,ci=1001,Dl=1002,rn=1003,Og=1004;var tc=1005;var Be=1006,ah=1007;var Zi=1008;var bn=1009,zd=1010,kd=1011,Ro=1012,ch=1013,Pi=1014,Qn=1015,ti=1016,lh=1017,hh=1018,Co=1020,Hd=35902,Vd=35899,Gd=1021,Wd=1022,ei=1023,Xi=1026,js=1027,Io=1028,uh=1029,Ki=1030,fh=1031;var dh=1033,ec=33776,nc=33777,ic=33778,sc=33779,ph=35840,mh=35841,gh=35842,_h=35843,xh=36196,yh=37492,vh=37496,Sh=37488,Mh=37489,rc=37490,bh=37491,Eh=37808,wh=37809,Th=37810,Ah=37811,Rh=37812,Ch=37813,Ih=37814,Ph=37815,Lh=37816,Nh=37817,Dh=37818,Oh=37819,Uh=37820,Fh=37821,Bh=36492,zh=36494,kh=36495,Hh=36283,Vh=36284,oc=36285,Gh=36286;var Ia=2300,Ol=2301,wl=2302,_d=2303,xd=2400,yd=2401,vd=2402;var Ug=3200;var Wh=0,Fg=1,Li="",De="srgb",Pa="srgb-linear",La="linear",me="srgb";var Tl=7680;var Bg=519,zg=512,kg=513,Hg=514,Xh=515,Vg=516,Gg=517,Yh=518,Wg=519,Xg=35044;var Xd="300 es",Ei=2e3,po=2001;function TM(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function AM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yg(){let n=Na("canvas");return n.style.display="block",n}var Dm={},mo=null;function Yd(...n){let t="THREE."+n.shift();mo?mo("log",t,...n):console.log(t,...n)}function qg(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=qg(n);let t="THREE."+n.shift();if(mo)mo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Yt(...n){n=qg(n);let t="THREE."+n.shift();if(mo)mo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ur(...n){let t=n.join(" ");t in Dm||(Dm[t]=!0,Gt(...n))}function jg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zg={[Al]:Rl,[Cl]:Ll,[Il]:Nl,[fo]:Pl,[Rl]:Al,[Ll]:Cl,[Nl]:Il,[Pl]:fo},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Om=1234567,Ra=Math.PI/180,go=180/Math.PI;function xr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function qd(n,t){return(n%t+t)%t}function RM(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function CM(n,t,e){return n!==t?(e-n)/(t-n):0}function Ca(n,t,e){return(1-e)*n+e*t}function IM(n,t,e,i){return Ca(n,t,1-Math.exp(-e*i))}function PM(n,t=1){return t-Math.abs(qd(n,t*2)-t)}function LM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function NM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function DM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function OM(n,t){return n+Math.random()*(t-n)}function UM(n){return n*(.5-Math.random())}function FM(n){n!==void 0&&(Om=n);let t=Om+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function BM(n){return n*Ra}function zM(n){return n*go}function kM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function HM(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function VM(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function GM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ho(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var jd={DEG2RAD:Ra,RAD2DEG:go,generateUUID:xr,clamp:$t,euclideanModulo:qd,mapLinear:RM,inverseLerp:CM,lerp:Ca,damp:IM,pingpong:PM,smoothstep:LM,smootherstep:NM,randInt:DM,randFloat:OM,randFloatSpread:UM,seededRandom:FM,degToRad:BM,radToDeg:zM,isPowerOfTwo:kM,ceilPowerOfTwo:HM,floorPowerOfTwo:VM,setQuaternionFromProperEuler:GM,normalize:Pn,denormalize:ho},gt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==m){let p=c*f+l*d+h*m+u*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),T=Math.sin(x);g=Math.sin(g*x)/T,a=Math.sin(a*x)/T,c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+_*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+_*a;let x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Um.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Um.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yf.copy(this).projectOnVector(t),this.sub(Yf)}reflect(t){return this.sub(Yf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yf=new v,Um=new kt,Zt=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],_=s[0],p=s[3],g=s[6],x=s[1],T=s[4],M=s[7],E=s[2],b=s[5],R=s[8];return r[0]=o*_+a*x+c*E,r[3]=o*p+a*T+c*b,r[6]=o*g+a*M+c*R,r[1]=l*_+h*x+u*E,r[4]=l*p+h*T+u*b,r[7]=l*g+h*M+u*R,r[2]=f*_+d*x+m*E,r[5]=f*p+d*T+m*b,r[8]=f*g+d*M+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qf.makeScale(t,e)),this}rotate(t){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qf.makeRotation(-t)),this}translate(t,e){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qf=new Zt,Fm=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bm=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WM(){let n={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ur("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ur("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pa]:{primaries:t,whitePoint:i,transfer:La,toXYZ:Fm,fromXYZ:Bm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Fm,fromXYZ:Bm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),n}var re=WM();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Kr,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kr===void 0&&(Kr=Na("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Kr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gs(e[i]/255)*255):e[i]=gs(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},XM=0,_o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jf(s[o].image)):r.push(jf(s[o]))}else r=jf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function jf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var YM=0,Zf=new v,on=class n extends Ti{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ci,s=ci,r=Be,o=Zi,a=ei,c=bn,l=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=xr(),this.name="",this.source=new _o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zf).x}get height(){return this.source.getSize(Zf).y}get depth(){return this.source.getSize(Zf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Bd;on.DEFAULT_ANISOTROPY=1;var ae=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,M=(d+1)/2,E=(g+1)/2,b=(h+f)/4,R=(u+_)/4,y=(m+p)/4;return T>M&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=R/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=R/r,s=y/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Ti{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new on(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Da=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),r=1/$r.setFromMatrixColumn(t,1).length(),o=1/$r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,_=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qM,t,jM)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Os.crossVectors(i,qn),Os.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Os.crossVectors(i,qn)),Os.normalize(),nl.crossVectors(qn,Os),s[0]=Os.x,s[4]=nl.x,s[8]=qn.x,s[1]=Os.y,s[5]=nl.y,s[9]=qn.y,s[2]=Os.z,s[6]=nl.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],_=i[6],p=i[10],g=i[14],x=i[3],T=i[7],M=i[11],E=i[15],b=s[0],R=s[4],y=s[8],A=s[12],C=s[1],P=s[5],N=s[9],D=s[13],L=s[2],B=s[6],Z=s[10],X=s[14],tt=s[3],H=s[7],K=s[11],W=s[15];return r[0]=o*b+a*C+c*L+l*tt,r[4]=o*R+a*P+c*B+l*H,r[8]=o*y+a*N+c*Z+l*K,r[12]=o*A+a*D+c*X+l*W,r[1]=h*b+u*C+f*L+d*tt,r[5]=h*R+u*P+f*B+d*H,r[9]=h*y+u*N+f*Z+d*K,r[13]=h*A+u*D+f*X+d*W,r[2]=m*b+_*C+p*L+g*tt,r[6]=m*R+_*P+p*B+g*H,r[10]=m*y+_*N+p*Z+g*K,r[14]=m*A+_*D+p*X+g*W,r[3]=x*b+T*C+M*L+E*tt,r[7]=x*R+T*P+M*B+E*H,r[11]=x*y+T*N+M*Z+E*K,r[15]=x*A+T*D+M*X+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=c*d-l*f,T=a*d-l*u,M=a*f-c*u,E=o*d-l*h,b=o*f-c*h,R=o*u-a*h;return e*(_*x-p*T+g*M)-i*(m*x-p*E+g*b)+s*(m*T-_*E+g*R)-r*(m*M-_*b+p*R)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*a-i*o,T=e*c-s*o,M=e*l-r*o,E=i*c-s*a,b=i*l-r*a,R=s*l-r*c,y=h*_-u*m,A=h*p-f*m,C=h*g-d*m,P=u*p-f*_,N=u*g-d*_,D=f*g-d*p,L=x*D-T*N+M*P+E*C-b*A+R*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return t[0]=(a*D-c*N+l*P)*B,t[1]=(s*N-i*D-r*P)*B,t[2]=(_*R-p*b+g*E)*B,t[3]=(f*b-u*R-d*E)*B,t[4]=(c*C-o*D-l*A)*B,t[5]=(e*D-s*C+r*A)*B,t[6]=(p*M-m*R-g*T)*B,t[7]=(h*R-f*M+d*T)*B,t[8]=(o*N-a*C+l*y)*B,t[9]=(i*C-e*N-r*y)*B,t[10]=(m*b-_*M+g*x)*B,t[11]=(u*M-h*b-d*x)*B,t[12]=(a*A-o*P-c*y)*B,t[13]=(e*P-i*A+s*y)*B,t[14]=(_*T-m*E-p*x)*B,t[15]=(h*E-u*T+f*x)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,_=o*h,p=o*u,g=a*u,x=c*l,T=c*h,M=c*u,E=i.x,b=i.y,R=i.z;return s[0]=(1-(_+g))*E,s[1]=(d+M)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(m+T)*R,s[9]=(p-x)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),c=$r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let l=1/o,h=1/a,u=1/c;return Si.elements[0]*=l,Si.elements[1]*=l,Si.elements[2]*=l,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Ei,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===Ei)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ei,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===Ei)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===po)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$r=new v,Si=new wt,qM=new v(0,0,0),jM=new v(1,1,1),Os=new v,nl=new v,qn=new v,zm=new wt,km=new kt,Je=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return km.setFromEuler(this),this.setFromQuaternion(km,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ZM=0,Hm=new v,Jr=new kt,hs=new wt,il=new v,Sa=new v,KM=new v,$M=new kt,Vm=new v(1,0,0),Gm=new v(0,1,0),Wm=new v(0,0,1),Xm={type:"added"},JM={type:"removed"},Qr={type:"childadded",child:null},Kf={type:"childremoved",child:null},an=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZM++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new v,e=new Je,i=new kt,s=new v(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Zt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Vm,t)}rotateY(t){return this.rotateOnAxis(Gm,t)}rotateZ(t){return this.rotateOnAxis(Wm,t)}translateOnAxis(t,e){return Hm.copy(t).applyQuaternion(this.quaternion),this.position.add(Hm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vm,t)}translateY(t){return this.translateOnAxis(Gm,t)}translateZ(t){return this.translateOnAxis(Wm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?il.copy(t):il.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Sa,il,this.up):hs.lookAt(il,Sa,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(hs),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xm),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(JM),Kf.child=t,this.dispatchEvent(Kf),Kf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xm),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,KM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,$M,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new v(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ce=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},QM={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(QM)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},sl={h:0,s:0,l:0};function $f(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Q=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=qd(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$f(o,r,t+1/3),this.g=$f(o,r,t),this.b=$f(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=Kg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return re.workingToColorSpace(vn.copy(this),t),Math.round($t(vn.r*255,0,255))*65536+Math.round($t(vn.g*255,0,255))*256+Math.round($t(vn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(vn.copy(this),e);let i=vn.r,s=vn.g,r=vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=De){re.workingToColorSpace(vn.copy(this),t);let e=vn.r,i=vn.g,s=vn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Us),this.setHSL(Us.h+t,Us.s+e,Us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Us),t.getHSL(sl);let i=Ca(Us.h,sl.h,e),s=Ca(Us.s,sl.s,e),r=Ca(Us.l,sl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Q;Q.NAMES=Kg;var Oa=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new v,us=new v,Jf=new v,fs=new v,to=new v,eo=new v,Ym=new v,Qf=new v,td=new v,ed=new v,nd=new ae,id=new ae,sd=new ae,ks=class n{constructor(t=new v,e=new v,i=new v){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),us.subVectors(i,e),Jf.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(us),c=Mi.dot(Jf),l=us.dot(us),h=us.dot(Jf),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fs.x),c.addScaledVector(o,fs.y),c.addScaledVector(a,fs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return nd.setScalar(0),id.setScalar(0),sd.setScalar(0),nd.fromBufferAttribute(t,e),id.fromBufferAttribute(t,i),sd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nd,r.x),o.addScaledVector(id,r.y),o.addScaledVector(sd,r.z),o}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),us.subVectors(t,e),Mi.cross(us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Mi.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,i),eo.subVectors(r,i),Qf.subVectors(t,i);let c=to.dot(Qf),l=eo.dot(Qf);if(c<=0&&l<=0)return e.copy(i);td.subVectors(t,s);let h=to.dot(td),u=eo.dot(td);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(to,o);ed.subVectors(t,r);let d=to.dot(ed),m=eo.dot(ed);if(m>=0&&d<=m)return e.copy(r);let _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(eo,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Ym.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Ym,a);let g=1/(p+_+f);return o=_*g,a=f*g,e.copy(i).addScaledVector(to,o).addScaledVector(eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new v(1/0,1/0,1/0),e=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rl.copy(i.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),ol.subVectors(this.max,Ma),no.subVectors(t.a,Ma),io.subVectors(t.b,Ma),so.subVectors(t.c,Ma),Fs.subVectors(io,no),Bs.subVectors(so,io),ar.subVectors(no,so);let e=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-ar.z,ar.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,ar.z,0,-ar.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-ar.y,ar.x,0];return!rd(e,no,io,so,ol)||(e=[1,0,0,0,1,0,0,0,1],!rd(e,no,io,so,ol))?!1:(al.crossVectors(Fs,Bs),e=[al.x,al.y,al.z],rd(e,no,io,so,ol))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new v,new v,new v,new v,new v,new v,new v,new v],bi=new v,rl=new Ai,no=new v,io=new v,so=new v,Fs=new v,Bs=new v,ar=new v,Ma=new v,ol=new v,al=new v,cr=new v;function rd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cr.fromArray(n,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=t.dot(cr),l=e.dot(cr),h=i.dot(cr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ms=tb();function tb(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function eb(n){Math.abs(n)>65504&&Gt("DataUtils.toHalfFloat(): Value out of range."),n=$t(n,-65504,65504),ms.floatView[0]=n;let t=ms.uint32View[0],e=t>>23&511;return ms.baseTable[e]+((t&8388607)>>ms.shiftTable[e])}function nb(n){let t=n>>10;return ms.uint32View[0]=ms.mantissaTable[ms.offsetTable[t]+(n&1023)]+ms.exponentTable[t],ms.floatView[0]}var Ua=class{static toHalfFloat(t){return eb(t)}static fromHalfFloat(t){return nb(t)}},Ye=new v,cl=new gt,ib=0,be=class extends Ti{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ib++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xg,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ho(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ho(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ho(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ho(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ho(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var fr=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}},sb=new Ai,ba=new v,od=new v,Ri=class{constructor(t=new v,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sb.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(od.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(od)),this.expandByPoint(ba.copy(t.center).sub(od))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rb=0,ai=new wt,ad=new an,ro=new v,jn=new Ai,Ea=new Ai,sn=new v,le=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(TM(t)?Fa:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return ad.lookAt(t),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(t){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ea.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(jn.min,Ea.min),jn.expandByPoint(sn),sn.addVectors(jn.max,Ea.max),jn.expandByPoint(sn)):(jn.expandByPoint(Ea.min),jn.expandByPoint(Ea.max))}jn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(ro.fromBufferAttribute(t,l),sn.add(ro)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new be(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let y=0;y<i.count;y++)a[y]=new v,c[y]=new v;let l=new v,h=new v,u=new v,f=new gt,d=new gt,m=new gt,_=new v,p=new v;function g(y,A,C){l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,C),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,C),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[y].add(_),a[A].add(_),a[C].add(_),c[y].add(p),c[A].add(p),c[C].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let y=0,A=x.length;y<A;++y){let C=x[y],P=C.start,N=C.count;for(let D=P,L=P+N;D<L;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new v,M=new v,E=new v,b=new v;function R(y){E.fromBufferAttribute(s,y),b.copy(E);let A=a[y];T.copy(A),T.sub(E.multiplyScalar(E.dot(A))).normalize(),M.crossVectors(b,A);let P=M.dot(c[y])<0?-1:1;o.setXYZW(y,T.x,T.y,T.z,P)}for(let y=0,A=x.length;y<A;++y){let C=x[y],P=C.start,N=C.count;for(let D=P,L=P+N;D<L;D+=3)R(t.getX(D+0)),R(t.getX(D+1)),R(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new v,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v,u=new v;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new be(f,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cd=new v,ob=new v,ab=new Zt,Zn=class{constructor(t=new v(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=cd.subVectors(i,e).cross(ob.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ab.getNormalMatrix(t),s=this.coplanarPoint(cd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cb=0,_s=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Ao,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Id,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ps=new v,ld=new v,ll=new v,hl=new v,xs=class{constructor(t=new v,e=new v(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ld.copy(t).add(e).multiplyScalar(.5),ll.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(ld);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ll),a=hl.dot(this.direction),c=-hl.dot(ll),l=hl.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ld).addScaledVector(ll,f),d}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,_=e.y-o.y,p=e.z-o.z,g=i.x-o.x,x=i.y-o.y,T=i.z-o.z,M=Math.abs(c),E=Math.abs(l),b=Math.abs(h),R,y,A,C,P,N,D,L,B,Z,X,tt;if(M>=E&&M>=b?(A=c,N=u,B=m,tt=g,c>=0?(R=l,y=h,C=f,P=d,D=_,L=p,Z=x,X=T):(R=h,y=l,C=d,P=f,D=p,L=_,Z=T,X=x)):E>=b?(A=l,N=f,B=_,tt=x,l>=0?(R=h,y=c,C=d,P=u,D=p,L=m,Z=T,X=g):(R=c,y=h,C=u,P=d,D=m,L=p,Z=g,X=T)):(A=h,N=d,B=p,tt=T,h>=0?(R=c,y=l,C=u,P=f,D=m,L=_,Z=g,X=x):(R=l,y=c,C=f,P=u,D=_,L=m,Z=x,X=g)),A===0)return null;let H=R/A,K=y/A,W=1/A,st=C-H*N,ct=P-K*N,Ut=D-H*B,it=L-K*B,rt=Z-H*tt,z=X-K*tt,q=rt*it-z*Ut,ht=st*z-ct*rt,mt=Ut*ct-it*st;if(s){if(q<0||ht<0||mt<0)return null}else if((q<0||ht<0||mt<0)&&(q>0||ht>0||mt>0))return null;let ut=q+ht+mt;if(ut===0)return null;let Lt=W*(q*N+ht*B+mt*tt);return(ut>0?Lt<0:Lt>0)?null:this.at(Lt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends _s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qm=new wt,lr=new xs,ul=new Ri,jm=new v,fl=new v,dl=new v,pl=new v,hd=new v,ml=new v,Zm=new v,gl=new v,Ht=class extends an{constructor(t=new le,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ml.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(hd.fromBufferAttribute(u,t),o?ml.addScaledVector(hd,h):ml.addScaledVector(hd.sub(e),h))}e.add(ml)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(ul.containsPoint(lr.origin)===!1&&(lr.intersectSphere(ul,jm)===null||lr.origin.distanceToSquared(jm)>(t.far-t.near)**2))&&(qm.copy(r).invert(),lr.copy(t.ray).applyMatrix4(qm),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),T=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,E=T;M<E;M+=3){let b=a.getX(M),R=a.getX(M+1),y=a.getX(M+2);s=_l(this,g,t,i,l,h,u,b,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=a.getX(p),T=a.getX(p+1),M=a.getX(p+2);s=_l(this,o,t,i,l,h,u,x,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let p=f[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),T=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,E=T;M<E;M+=3){let b=M,R=M+1,y=M+2;s=_l(this,g,t,i,l,h,u,b,R,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){let x=p,T=p+1,M=p+2;s=_l(this,o,t,i,l,h,u,x,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lb(n,t,e,i,s,r,o,a){let c;if(t.side===Qe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===qi,a),c===null)return null;gl.copy(a),gl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gl);return l<e.near||l>e.far?null:{distance:l,point:gl.clone(),object:n}}function _l(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,fl),n.getVertexPosition(c,dl),n.getVertexPosition(l,pl);let h=lb(n,t,e,i,fl,dl,pl,Zm);if(h){let u=new v;ks.getBarycoord(Zm,fl,dl,pl,u),s&&(h.uv=ks.getInterpolatedAttribute(s,a,c,l,u,new gt)),r&&(h.uv1=ks.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=ks.getInterpolatedAttribute(o,a,c,l,u,new v),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new v,materialIndex:0};ks.getNormal(fl,dl,pl,f.normal),h.face=f,h.barycoord=u}return h}var wa=new ae,Km=new ae,$m=new ae,hb=new ae,Jm=new wt,xl=new v,ud=new Ri,Qm=new wt,fd=new xs,Ba=class extends Ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gd,this.bindMatrix=new wt,this.bindMatrixInverse=new wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,xl),this.boundingSphere.expandByPoint(xl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ud.copy(this.boundingSphere),ud.applyMatrix4(s),t.ray.intersectsSphere(ud)!==!1&&(Qm.copy(s).invert(),fd.copy(t.ray).applyMatrix4(Qm),!(this.boundingBox!==null&&fd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ae,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Gt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Km.fromBufferAttribute(s.attributes.skinIndex,t),$m.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(wa.copy(e),e.set(0,0,0,0)):(wa.set(...e,1),e.set(0,0,0)),wa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=$m.getComponent(r);if(o!==0){let a=Km.getComponent(r);Jm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(hb.copy(wa).applyMatrix4(Jm),o)}}return e.isVector4&&(e.w=wa.w),e.applyMatrix4(this.bindMatrixInverse)}},So=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yi=class extends on{constructor(t=null,e=1,i=1,s,r,o,a,c,l=rn,h=rn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tg=new wt,ub=new wt,za=class n{constructor(t=[],e=[]){this.uuid=xr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Gt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ub;tg.multiplyMatrices(a,e[r]),tg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Yi(e,t,t,ei,Qn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(Gt("Skeleton: No bone found with UUID:",r),o=new So),this.bones.push(o),this.boneInverses.push(new wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Ci=class extends be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oo=new wt,eg=new wt,yl=[],ng=new Ai,fb=new wt,Ta=new Ht,Aa=new Ri,dn=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oo),ng.copy(t.boundingBox).applyMatrix4(oo),this.boundingBox.union(ng)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oo),Aa.copy(t.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),eg.multiplyMatrices(i,oo),Ta.matrixWorld=eg,Ta.raycast(t,yl);for(let o=0,a=yl.length;o<a;o++){let c=yl[o];c.instanceId=r,c.object=this,e.push(c)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(s*this.count),s,this.count,Io,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hr=new Ri,db=new gt(.5,.5),vl=new v,Mo=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,g-m,E-x).normalize(),s[1].setComponents(l+o,d+h,g+m,E+x).normalize(),s[2].setComponents(l+a,d+u,g+_,E+T).normalize(),s[3].setComponents(l-a,d-u,g-_,E-T).normalize(),i)s[4].setComponents(c,f,p,M).normalize(),s[5].setComponents(l-c,d-f,g-p,E-M).normalize();else if(s[4].setComponents(l-c,d-f,g-p,E-M).normalize(),e===Ei)s[5].setComponents(l+c,d+f,g+p,E+M).normalize();else if(e===po)s[5].setComponents(c,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=db.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vl.x=s.normal.x>0?t.max.x:t.min.x,vl.y=s.normal.y>0?t.max.y:t.min.y,vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bl=class extends _s{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ig=new wt,Sd=new xs,Sl=new Ri,Ml=new v,ka=class extends an{constructor(t=new le,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;ig.copy(s).invert(),Sd.copy(t.ray).applyMatrix4(ig);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,_=d;m<_;m++){let p=l.getX(m);Ml.fromBufferAttribute(u,p),sg(Ml,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Ml.fromBufferAttribute(u,m),sg(Ml,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sg(n,t,e,i,s,r,o){let a=Sd.distanceSqToPoint(n);if(a<e){let c=new v;Sd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ha=class extends on{constructor(t=[],e=qs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kn=class extends on{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends on{constructor(t,e,i=Pi,s,r,o,a=rn,c=rn,l,h=Xi,u=1){if(h!==Xi&&h!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zl=class extends Hs{constructor(t,e=Pi,i=qs,s,r,o=rn,a=rn,c,l=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function m(_,p,g,x,T,M,E,b,R,y,A){let C=M/R,P=E/y,N=M/2,D=E/2,L=b/2,B=R+1,Z=y+1,X=0,tt=0,H=new v;for(let K=0;K<Z;K++){let W=K*P-D;for(let st=0;st<B;st++){let ct=st*C-N;H[_]=ct*x,H[p]=W*T,H[g]=L,l.push(H.x,H.y,H.z),H[_]=0,H[p]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),u.push(st/R),u.push(1-K/y),X+=1}}for(let K=0;K<y;K++)for(let W=0;W<R;W++){let st=f+W+B*K,ct=f+W+B*(K+1),Ut=f+(W+1)+B*(K+1),it=f+(W+1)+B*K;c.push(st,ct,it),c.push(ct,Ut,it),tt+=6}a.addGroup(d,tt,A),d+=tt,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dr=class n extends le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new v,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,_=[],p=i/2,g=0;x(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function x(){let M=new v,E=new v,b=0,R=(e-t)/i;for(let y=0;y<=r;y++){let A=[],C=y/r,P=C*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,L=D*c+a,B=Math.sin(L),Z=Math.cos(L);E.x=P*B,E.y=-C*i+p,E.z=P*Z,u.push(E.x,E.y,E.z),M.set(B,R,Z).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-C),A.push(m++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let C=_[A][y],P=_[A+1][y],N=_[A+1][y+1],D=_[A][y+1];(t>0||A!==0)&&(h.push(C,P,D),b+=3),(e>0||A!==r-1)&&(h.push(P,N,D),b+=3)}l.addGroup(g,b,0),g+=b}function T(M){let E=m,b=new gt,R=new v,y=0,A=M===!0?t:e,C=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*C,0),f.push(0,C,0),d.push(.5,.5),m++;let P=m;for(let N=0;N<=s;N++){let L=N/s*c+a,B=Math.cos(L),Z=Math.sin(L);R.x=A*Z,R.y=p*C,R.z=A*B,u.push(R.x,R.y,R.z),f.push(0,C,0),b.x=B*.5+.5,b.y=Z*.5*C+.5,d.push(b.x,b.y),m++}for(let N=0;N<s;N++){let D=E+N,L=P+N;M===!0?h.push(L,L+1,D):h.push(L+1,L,D),y+=3}l.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new v);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new v,s=[],r=[],o=[],a=new v,c=new wt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new v)}r[0]=new v,o[0]=new v;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function pb(n,t){let e=1-n;return e*e*t}function mb(n,t){return 2*(1-n)*n*t}function gb(n,t){return n*n*t}function dd(n,t,e,i){return pb(n,t)+mb(n,e)+gb(n,i)}var Ga=class extends kl{constructor(t=new v,e=new v,i=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new v){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(dd(t,s.x,r.x,o.x),dd(t,s.y,r.y,o.y),dd(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var pr=class n extends le{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new v,f=new gt,d=new v,m=new v,_=new v,p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=e;x++){let T=i+x*h*s,M=Math.sin(T),E=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*E,o.push(u.x,u.y,u.z),f.x=x/e,f.y=b/(t.length-1),a.push(f.x,f.y);let R=c[3*b+0]*M,y=c[3*b+1],A=c[3*b+0]*E;l.push(R,y,A)}}for(let x=0;x<e;x++)for(let T=0;T<t.length-1;T++){let M=T+x*t.length,E=M,b=M+t.length,R=M+t.length+1,y=M+1;r.push(E,b,y),r.push(R,y,b)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ln=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let x=g*f-o;for(let T=0;T<l;T++){let M=T*u-r;m.push(M,-x,0),_.push(0,0,1),p.push(T/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let T=x+l*g,M=x+l*(g+1),E=x+1+l*(g+1),b=x+1+l*g;d.push(T,M,b),d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ys=class n extends le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new v,f=new v,d=[],m=[],_=[],p=[];for(let g=0;g<=i;g++){let x=[],T=g/i,M=o+T*a,E=t*Math.cos(M),b=Math.sqrt(t*t-E*E),R=0;g===0&&o===0?R=.5/e:g===i&&c===Math.PI&&(R=-.5/e);for(let y=0;y<=e;y++){let A=y/e,C=s+A*r;u.x=-b*Math.cos(C),u.y=E,u.z=b*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(A+R,1-T),x.push(l++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let T=h[g][x+1],M=h[g][x],E=h[g+1][x],b=h[g+1][x+1];(g!==0||o>0)&&d.push(T,M,b),(g!==i-1||c<Math.PI)&&d.push(M,E,b)}this.setIndex(d),this.setAttribute("position",new Wt(m,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wa=class n extends le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new v,d=new v,m=new v;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,M=(s+1)*_+p;c.push(g,x,M),c.push(x,T,M)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(rg(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(rg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=yr(n[e]);for(let s in i)t[s]=i[s]}return t}function rg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function _b(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var $g={clone:yr,merge:En},xb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends _s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xb,this.fragmentShader=yb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=_b(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Q().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new v().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hl=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends _s{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$n=class extends hi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Vl=class extends _s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends _s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ao(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function pd(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:r=t,a=2*e-i;break;case vd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case yd:o=t,c=2*i-e;break;case vd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,p=_*m,g=-f*p+2*f*_-f*m,x=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*m+1,T=(-1-d)*p+(1.5+d)*_+.5*m,M=d*p-d*_;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+x*o[l+E]+T*o[c+E]+M*o[u+E];return r}},Xl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Yl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ql=class extends Vs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),_=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*_+o[c+p]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let _=o[l+m],p=o[c+m],g=d*f+m*2,x=u[g],T=u[g+1],M=t*f+m*2,E=h[M],b=h[M+1],R=Sb(i,e,x,E,s);r[m]=Jg(R,_,T,b,p)}return r}};function Jg(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function vb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Sb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Jg(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=vb(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ao(e,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ao(t.times,Array),values:ao(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),pd(t.settings)&&(i.settings={inTangents:ao(t.settings.inTangents,Array),outTangents:ao(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case _d:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return _d}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;pd(this.settings)&&(og(this.settings.inTangents,t),og(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Yt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Yt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&AM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Yt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let _=e[u+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,pd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function og(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ol;var Gs=class extends Jn{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ia;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="color";var Zl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Zl.prototype.ValueTypeName="number";var Kl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)kt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xa=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Ia;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qg=new Jl,Ql=class{constructor(t){this.manager=t!==void 0?t:Qg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends Ya{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},md=new wt,ag=new v,cg=new v,th=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ag.setFromMatrixPosition(t.matrixWorld),e.position.copy(ag),cg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){md.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(md,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===po||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(md)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bl=new v,El=new kt,Wi=new v,ja=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bl,El,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(bl,El,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,El,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new v,lg=new gt,hg=new gt,Sn=class extends ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,lg,hg),e.subVectors(hg,lg)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bo=class extends ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Md=class extends th{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Md}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var co=-90,lo=1,eh=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(co,lo,t,e);s.layers=this.layers,this.add(s);let r=new Sn(co,lo,t,e);r.layers=this.layers,this.add(r);let o=new Sn(co,lo,t,e);o.layers=this.layers,this.add(o);let a=new Sn(co,lo,t,e);a.layers=this.layers,this.add(a);let c=new Sn(co,lo,t,e);c.layers=this.layers,this.add(c);let l=new Sn(co,lo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},nh=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Kd="\\[\\]\\.:\\/",Mb=new RegExp("["+Kd+"]","g"),$d="[^"+Kd+"]",bb="[^"+Kd.replace("\\.","")+"]",Eb=/((?:WC+[\/:])*)/.source.replace("WC",$d),wb=/(WCOD+)?/.source.replace("WCOD",bb),Tb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$d),Ab=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$d),Rb=new RegExp("^"+Eb+wb+Tb+Ab+"$"),Cb=["material","materials","bones","map"],bd=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mb,"")}static parseTrackName(t){let e=Rb.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=bd;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v5=new Float32Array(1);var ug=new wt,Za=class{constructor(t,e,i=0,s=1/0){this.ray=new xs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ug.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ug),this}intersectObject(t,e=!0,i=[]){return Ed(t,this,i,e),i.sort(fg),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ed(t[s],this,i,e);return i.sort(fg),i}};function fg(n,t){return n.distance-t.distance}function Ed(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ed(r[o],t,e,!0)}}var wo=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wd=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Ka=class extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Jd(n,t,e,i){let s=Ib(i);switch(e){case Gd:return n*t;case Io:return n*t/s.components*s.byteLength;case uh:return n*t/s.components*s.byteLength;case Ki:return n*t*2/s.components*s.byteLength;case fh:return n*t*2/s.components*s.byteLength;case Wd:return n*t*3/s.components*s.byteLength;case ei:return n*t*4/s.components*s.byteLength;case dh:return n*t*4/s.components*s.byteLength;case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mh:case _h:return Math.max(n,16)*Math.max(t,8)/4;case ph:case gh:return Math.max(n,8)*Math.max(t,8)/2;case xh:case yh:case Sh:case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vh:case rc:case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bh:case zh:case kh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Hh:case Vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oc:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ib(n){switch(n){case bn:case zd:return{byteLength:1,components:1};case Ro:case kd:case ti:return{byteLength:2,components:1};case lh:case hh:return{byteLength:2,components:4};case Pi:case ch:case Qn:return{byteLength:4,components:1};case Hd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function S_(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Fb(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zb=`#ifdef USE_ALPHAHASH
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
#endif`,kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wb=`#ifdef USE_AOMAP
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
#endif`,Xb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yb=`#ifdef USE_BATCHING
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
#endif`,qb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$b=`#ifdef USE_IRIDESCENCE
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
#endif`,Jb=`#ifdef USE_BUMPMAP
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,aE=`#define PI 3.141592653589793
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
} // validated`,cE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lE=`vec3 transformedNormal = objectNormal;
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
#endif`,hE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pE="gl_FragColor = linearToOutputTexel( gl_FragColor );",mE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gE=`#ifdef USE_ENVMAP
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
#endif`,_E=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xE=`#ifdef USE_ENVMAP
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
#endif`,yE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vE=`#ifdef USE_ENVMAP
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
#endif`,SE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ME=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,EE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wE=`#ifdef USE_GRADIENTMAP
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
}`,TE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,IE=`#ifdef USE_ENVMAP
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
#endif`,PE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OE=`PhysicalMaterial material;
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
#endif`,UE=`uniform sampler2D dfgLUT;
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
}`,FE=`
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
#endif`,BE=`#if defined( RE_IndirectDiffuse )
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
#endif`,zE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kE=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,HE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jE=`#if defined( USE_POINTS_UV )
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
#endif`,ZE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$E=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tw=`#ifdef USE_MORPHTARGETS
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
#endif`,ew=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ow=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,aw=`#ifdef USE_NORMALMAP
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
#endif`,cw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_w=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bw=`float getShadowMask() {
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
}`,Ew=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ww=`#ifdef USE_SKINNING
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
#endif`,Tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Aw=`#ifdef USE_SKINNING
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
#endif`,Rw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lw=`#ifdef USE_TRANSMISSION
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
#endif`,Nw=`#ifdef USE_TRANSMISSION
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
#endif`,Dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zw=`uniform sampler2D t2D;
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ww=`#include <common>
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
}`,Xw=`#if DEPTH_PACKING == 3200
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
}`,Yw=`#define DISTANCE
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
}`,qw=`#define DISTANCE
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
}`,jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kw=`uniform float scale;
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
}`,$w=`uniform vec3 diffuse;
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
}`,Jw=`#include <common>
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
}`,Qw=`uniform vec3 diffuse;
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
}`,tT=`#define LAMBERT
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
}`,eT=`#define LAMBERT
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
}`,nT=`#define MATCAP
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
}`,iT=`#define MATCAP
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
}`,sT=`#define NORMAL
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
}`,rT=`#define NORMAL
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
}`,oT=`#define PHONG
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
}`,aT=`#define PHONG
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
}`,cT=`#define STANDARD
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
}`,lT=`#define STANDARD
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
}`,hT=`#define TOON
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
}`,uT=`#define TOON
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
}`,fT=`uniform float size;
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
}`,dT=`uniform vec3 diffuse;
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
}`,pT=`#include <common>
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
}`,mT=`uniform vec3 color;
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
}`,gT=`uniform float rotation;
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
}`,_T=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Bb,alphahash_pars_fragment:zb,alphamap_fragment:kb,alphamap_pars_fragment:Hb,alphatest_fragment:Vb,alphatest_pars_fragment:Gb,aomap_fragment:Wb,aomap_pars_fragment:Xb,batching_pars_vertex:Yb,batching_vertex:qb,begin_vertex:jb,beginnormal_vertex:Zb,bsdfs:Kb,iridescence_fragment:$b,bumpmap_pars_fragment:Jb,clipping_planes_fragment:Qb,clipping_planes_pars_fragment:tE,clipping_planes_pars_vertex:eE,clipping_planes_vertex:nE,color_fragment:iE,color_pars_fragment:sE,color_pars_vertex:rE,color_vertex:oE,common:aE,cube_uv_reflection_fragment:cE,defaultnormal_vertex:lE,displacementmap_pars_vertex:hE,displacementmap_vertex:uE,emissivemap_fragment:fE,emissivemap_pars_fragment:dE,colorspace_fragment:pE,colorspace_pars_fragment:mE,envmap_fragment:gE,envmap_common_pars_fragment:_E,envmap_pars_fragment:xE,envmap_pars_vertex:yE,envmap_physical_pars_fragment:IE,envmap_vertex:vE,fog_vertex:SE,fog_pars_vertex:ME,fog_fragment:bE,fog_pars_fragment:EE,gradientmap_pars_fragment:wE,lightmap_pars_fragment:TE,lights_lambert_fragment:AE,lights_lambert_pars_fragment:RE,lights_pars_begin:CE,lights_toon_fragment:PE,lights_toon_pars_fragment:LE,lights_phong_fragment:NE,lights_phong_pars_fragment:DE,lights_physical_fragment:OE,lights_physical_pars_fragment:UE,lights_fragment_begin:FE,lights_fragment_maps:BE,lights_fragment_end:zE,lightprobes_pars_fragment:kE,logdepthbuf_fragment:HE,logdepthbuf_pars_fragment:VE,logdepthbuf_pars_vertex:GE,logdepthbuf_vertex:WE,map_fragment:XE,map_pars_fragment:YE,map_particle_fragment:qE,map_particle_pars_fragment:jE,metalnessmap_fragment:ZE,metalnessmap_pars_fragment:KE,morphinstance_vertex:$E,morphcolor_vertex:JE,morphnormal_vertex:QE,morphtarget_pars_vertex:tw,morphtarget_vertex:ew,normal_fragment_begin:nw,normal_fragment_maps:iw,normal_pars_fragment:sw,normal_pars_vertex:rw,normal_vertex:ow,normalmap_pars_fragment:aw,clearcoat_normal_fragment_begin:cw,clearcoat_normal_fragment_maps:lw,clearcoat_pars_fragment:hw,iridescence_pars_fragment:uw,opaque_fragment:fw,packing:dw,premultiplied_alpha_fragment:pw,project_vertex:mw,dithering_fragment:gw,dithering_pars_fragment:_w,roughnessmap_fragment:xw,roughnessmap_pars_fragment:yw,shadowmap_pars_fragment:vw,shadowmap_pars_vertex:Sw,shadowmap_vertex:Mw,shadowmask_pars_fragment:bw,skinbase_vertex:Ew,skinning_pars_vertex:ww,skinning_vertex:Tw,skinnormal_vertex:Aw,specularmap_fragment:Rw,specularmap_pars_fragment:Cw,tonemapping_fragment:Iw,tonemapping_pars_fragment:Pw,transmission_fragment:Lw,transmission_pars_fragment:Nw,uv_pars_fragment:Dw,uv_pars_vertex:Ow,uv_vertex:Uw,worldpos_vertex:Fw,background_vert:Bw,background_frag:zw,backgroundCube_vert:kw,backgroundCube_frag:Hw,cube_vert:Vw,cube_frag:Gw,depth_vert:Ww,depth_frag:Xw,distance_vert:Yw,distance_frag:qw,equirect_vert:jw,equirect_frag:Zw,linedashed_vert:Kw,linedashed_frag:$w,meshbasic_vert:Jw,meshbasic_frag:Qw,meshlambert_vert:tT,meshlambert_frag:eT,meshmatcap_vert:nT,meshmatcap_frag:iT,meshnormal_vert:sT,meshnormal_frag:rT,meshphong_vert:oT,meshphong_frag:aT,meshphysical_vert:cT,meshphysical_frag:lT,meshtoon_vert:hT,meshtoon_frag:uT,points_vert:fT,points_frag:dT,shadow_vert:pT,shadow_frag:mT,sprite_vert:gT,sprite_frag:_T},bt={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new v},probesMax:{value:new v},probesResolution:{value:new v}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ji={basic:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:En([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:En([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:En([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Q(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:En([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:En([bt.points,bt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:En([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:En([bt.common,bt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:En([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:En([bt.sprite,bt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:En([bt.common,bt.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:En([bt.lights,bt.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Ji.physical={uniforms:En([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var qh={r:0,b:0,g:0},xT=new wt,M_=new Zt;M_.set(-1,0,0,0,1,0,0,0,1);function yT(n,t,e,i,s,r){let o=new Q(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){let M=x.backgroundBlurriness>0;T=t.get(T,M)}return T}function m(x){let T=!1,M=d(x);M===null?p(o,a):M&&M.isColor&&(p(M,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,T){let M=d(T);M&&(M.isCubeTexture||M.mapping===Qa)?(l===void 0&&(l=new Ht(new zn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:yr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xT.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(M_),l.material.toneMapped=re.getTransfer(M.colorSpace)!==me,(h!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ht(new Ln(2,2),new ze({name:"BackgroundMaterial",uniforms:yr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=re.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,T){x.getRGB(qh,Zd(n)),e.buffers.color.setClear(qh.r,qh.g,qh.b,T,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,T=1){o.set(x),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function vT(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(P,N,D,L,B){let Z=!1,X=u(P,L,D,N);r!==X&&(r=X,l(r.object)),Z=d(P,L,D,B),Z&&m(P,L,D,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(P,N,D,L),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,N,D,L){let B=L.wireframe===!0,Z=i[N.id];Z===void 0&&(Z={},i[N.id]=Z);let X=P.isInstancedMesh===!0?P.id:0,tt=Z[X];tt===void 0&&(tt={},Z[X]=tt);let H=tt[D.id];H===void 0&&(H={},tt[D.id]=H);let K=H[B];return K===void 0&&(K=f(c()),H[B]=K),K}function f(P){let N=[],D=[],L=[];for(let B=0;B<e;B++)N[B]=0,D[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,N,D,L){let B=r.attributes,Z=N.attributes,X=0,tt=D.getAttributes();for(let H in tt)if(tt[H].location>=0){let W=B[H],st=Z[H];if(st===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(st=P.instanceColor)),W===void 0||W.attribute!==st||st&&W.data!==st.data)return!0;X++}return r.attributesNum!==X||r.index!==L}function m(P,N,D,L){let B={},Z=N.attributes,X=0,tt=D.getAttributes();for(let H in tt)if(tt[H].location>=0){let W=Z[H];W===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let st={};st.attribute=W,W&&W.data&&(st.data=W.data),B[H]=st,X++}r.attributes=B,r.attributesNum=X,r.index=L}function _(){let P=r.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function p(P){g(P,0)}function g(P,N){let D=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;D[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),B[P]!==N&&(n.vertexAttribDivisor(P,N),B[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let D=0,L=N.length;D<L;D++)N[D]!==P[D]&&(n.disableVertexAttribArray(D),N[D]=0)}function T(P,N,D,L,B,Z,X){X===!0?n.vertexAttribIPointer(P,N,D,B,Z):n.vertexAttribPointer(P,N,D,L,B,Z)}function M(P,N,D,L){_();let B=L.attributes,Z=D.getAttributes(),X=N.defaultAttributeValues;for(let tt in Z){let H=Z[tt];if(H.location>=0){let K=B[tt];if(K===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let W=K.normalized,st=K.itemSize,ct=t.get(K);if(ct===void 0)continue;let Ut=ct.buffer,it=ct.type,rt=ct.bytesPerElement,z=it===n.INT||it===n.UNSIGNED_INT||K.gpuType===ch;if(K.isInterleavedBufferAttribute){let q=K.data,ht=q.stride,mt=K.offset;if(q.isInstancedInterleavedBuffer){for(let ut=0;ut<H.locationSize;ut++)g(H.location+ut,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let ut=0;ut<H.locationSize;ut++)T(H.location+ut,st/H.locationSize,it,W,ht*rt,(mt+st/H.locationSize*ut)*rt,z)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)g(H.location+q,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<H.locationSize;q++)p(H.location+q);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let q=0;q<H.locationSize;q++)T(H.location+q,st/H.locationSize,it,W,st*rt,st/H.locationSize*q*rt,z)}}else if(X!==void 0){let W=X[tt];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(H.location,W);break;case 3:n.vertexAttrib3fv(H.location,W);break;case 4:n.vertexAttrib4fv(H.location,W);break;default:n.vertexAttrib1fv(H.location,W)}}}}x()}function E(){A();for(let P in i){let N=i[P];for(let D in N){let L=N[D];for(let B in L){let Z=L[B];for(let X in Z)h(Z[X].object),delete Z[X];delete L[B]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let D in N){let L=N[D];for(let B in L){let Z=L[B];for(let X in Z)h(Z[X].object),delete Z[X];delete L[B]}}delete i[P.id]}function R(P){for(let N in i){let D=i[N];for(let L in D){let B=D[L];if(B[P.id]===void 0)continue;let Z=B[P.id];for(let X in Z)h(Z[X].object),delete Z[X];delete B[P.id]}}}function y(P){for(let N in i){let D=i[N],L=P.isInstancedMesh===!0?P.id:0,B=D[L];if(B!==void 0){for(let Z in B){let X=B[Z];for(let tt in X)h(X[tt].object),delete X[tt];delete B[Z]}delete D[L],Object.keys(D).length===0&&delete i[N]}}}function A(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function ST(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function MT(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let y=R===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==bn&&R!==Qn&&!y&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:b}}function bT(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Zn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let x=r?0:i,T=x*4,M=g.clippingState||null;c.value=M,M=h(m,f,T,d);for(let E=0;E!==T;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,m!==!0||p===null){let g=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,M=d;T!==_;++T,M+=4)o.copy(u[T]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Lo=4,ET=6,wT=20,TT=256,ac=new bo,t_=new Q,Qd=null,tp=0,ep=0,np=!1,AT=new v,vr=new v,Zh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=AT}=r;Qd=this._renderer.getRenderTarget(),tp=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Qd,tp,ep),this._renderer.xr.enabled=np,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qd=this._renderer.getRenderTarget(),tp=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:ti,format:ei,colorSpace:Pa,depthBuffer:!1},s=e_(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e_(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=RT(r)),this._blurMaterial=IT(r,t,e),this._ggxMaterial=CT(r,t,e)}return s}_compileMaterial(t){let e=new Ht(new le,t);this._renderer.compile(e,ac)}_sceneToCubeUV(t,e,i,s,r){let c=new Sn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(t_),u.toneMapping=Ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new zn,new Mn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,g=!1,x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(t_),g=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let E=this._cubeSize;Po(s,M*E,T>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(_,c),u.render(t,c)}u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qs||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=i_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n_());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Po(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ac)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=l*1.25,d=u*f,{_lodMax:m}=this,_=this._sizeLods[i],p=3*_*(i>m-Lo?i-m+Lo:0),g=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=d,c.mipInt.value=m-e,Po(r,p,g,3*_,2*_),s.setRenderTarget(r),s.render(a,ac),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-i,Po(t,p,g,3*_,2*_),s.setRenderTarget(t),s.render(a,ac)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-Lo?s-this._lodMax+Lo:0),f=4*(this._cubeSize-h);Po(e,u,f,3*h,2*h),o.setRenderTarget(e),o.render(c,ac)}};function RT(n){let t=[],e=[],i=n,s=n-Lo+1+ET;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,f=6,d=3,m=new Float32Array(d*f*u),_=new Float32Array(d*f*u);for(let g=0;g<u;g++){let x=g%3*2/3-1,T=g>2?0:-1,M=[x,T,0,x+2/3,T,0,x+2/3,T+1,0,x,T,0,x+2/3,T+1,0,x,T+1,0];m.set(M,d*f*g);for(let E=0;E<f;E++){let b=h[E*2]*2-1,R=h[E*2+1]*2-1;g===0?vr.set(1,R,b):g===1?vr.set(-b,1,-R):g===2?vr.set(-b,R,1):g===3?vr.set(-1,R,-b):g===4?vr.set(-b,-1,R):vr.set(b,R,-1),vr.toArray(_,(g*f+E)*d)}}let p=new le;p.setAttribute("position",new be(m,d)),p.setAttribute("outputDirection",new be(_,d)),e.push(new Ht(p,null)),i>Lo&&i--}return{lodMeshes:e,sizeLods:t}}function e_(n,t,e){let i=new Bn(n,t,e);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Po(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function CT(n,t,e){return new ze({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:TT,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function IT(n,t,e){return new ze({name:"SphericalGaussianBlur",defines:{SAMPLES:wT,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function n_(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function i_(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
			`},s=new zn(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:ji});r.uniforms.tEquirect.value=e;let o=new Ht(s,r),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Be),new eh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function PT(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===rh||d===oh)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Kh(m.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let d=f.mapping,m=d===rh||d===oh,_=d===qs||d===_r;if(m||_){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Zh(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return m&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new Zh(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===rh?f.mapping=qs:d===oh&&(f.mapping=_r),f}function c(f){let d=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function LT(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ur("WebGLRenderer: "+i+" extension not supported."),s}}}function NT(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,_=0;if(m===void 0)return;if(d!==null){let x=d.array;_=d.version;for(let T=0,M=x.length;T<M;T+=3){let E=x[T+0],b=x[T+1],R=x[T+2];f.push(E,b,b,R,R,E)}}else{let x=m.array;_=m.version;for(let T=0,M=x.length/3-1;T<M;T+=3){let E=T+0,b=T+1,R=T+2;f.push(E,b,b,R,R,E)}}let p=new(m.count>=65535?Fa:fr)(f,1);p.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function DT(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function OT(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function UT(n,t,e){let i=new WeakMap,s=new ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let M=a.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*E*4*u),R=new Da(b,M,E,u);R.type=Qn,R.needsUpdate=!0;let y=T*4;for(let C=0;C<u;C++){let P=p[C],N=g[C],D=x[C],L=M*E*4*C;for(let B=0;B<P.count;B++){let Z=B*y;d===!0&&(s.fromBufferAttribute(P,B),b[L+Z+0]=s.x,b[L+Z+1]=s.y,b[L+Z+2]=s.z,b[L+Z+3]=0),m===!0&&(s.fromBufferAttribute(N,B),b[L+Z+4]=s.x,b[L+Z+5]=s.y,b[L+Z+6]=s.z,b[L+Z+7]=0),_===!0&&(s.fromBufferAttribute(D,B),b[L+Z+8]=s.x,b[L+Z+9]=s.y,b[L+Z+10]=s.z,b[L+Z+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new gt(M,E)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function FT(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var BT={[Ld]:"LINEAR_TONE_MAPPING",[Nd]:"REINHARD_TONE_MAPPING",[Dd]:"CINEON_TONE_MAPPING",[Od]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[Ja]:"NEUTRAL_TONE_MAPPING",[Ud]:"CUSTOM_TONE_MAPPING"};function zT(n,t,e,i,s,r){let o=new Bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new le;l.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let h=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(l,h),f=new bo(-1,1,1,-1,0,1),d=null,m=null,_=!1,p,g=null,x=[],T=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),c!==null&&c.setSize(M,E);for(let b=0;b<x.length;b++){let R=x[b];R.setSize&&R.setSize(M,E)}},this.setEffects=function(M){x=M,T=x.length>0&&x[0].isRenderPass===!0;let E=o.width,b=o.height;x.length>0&&a===null&&(a=new Bn(E,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(E,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<x.length;R++){let y=x[R];y.setSize&&y.setSize(E,b)}},this.begin=function(M,E){if(_||M.toneMapping===Ii&&x.length===0)return!1;if(g=E,E!==null){let b=E.width,R=E.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return T===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Ii,!0},this.hasRenderPass=function(){return T},this.end=function(M,E){M.toneMapping=p,_=!0;let b=o,R=a;for(let y=0;y<x.length;y++){let A=x[y];A.enabled!==!1&&(A.render(M,R,b,E),A.needsSwap!==!1&&(b=R,R=R===a?c:a))}if(d!==M.outputColorSpace||m!==M.toneMapping){d=M.outputColorSpace,m=M.toneMapping,h.defines={},re.getTransfer(d)===me&&(h.defines.SRGB_TRANSFER="");let y=BT[m];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(g),M.render(u,f),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var b_=new on,rp=new Hs(1,1),E_=new Da,w_=new xo,T_=new Ha,s_=[],r_=[],o_=new Float32Array(16),a_=new Float32Array(9),c_=new Float32Array(4);function Do(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=s_[s];if(r===void 0&&(r=new Float32Array(s),s_[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function en(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qh(n,t){let e=r_[t];e===void 0&&(e=new Int32Array(t),r_[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function HT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2fv(this.addr,t),en(e,t)}}function VT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;n.uniform3fv(this.addr,t),en(e,t)}}function GT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4fv(this.addr,t),en(e,t)}}function WT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;c_.set(i),n.uniformMatrix2fv(this.addr,!1,c_),en(e,i)}}function XT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;a_.set(i),n.uniformMatrix3fv(this.addr,!1,a_),en(e,i)}}function YT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,i))return;o_.set(i),n.uniformMatrix4fv(this.addr,!1,o_),en(e,i)}}function qT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function jT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2iv(this.addr,t),en(e,t)}}function ZT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3iv(this.addr,t),en(e,t)}}function KT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4iv(this.addr,t),en(e,t)}}function $T(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function JT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;n.uniform2uiv(this.addr,t),en(e,t)}}function QT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;n.uniform3uiv(this.addr,t),en(e,t)}}function tA(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;n.uniform4uiv(this.addr,t),en(e,t)}}function eA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rp.compareFunction=e.isReversedDepthBuffer()?Yh:Xh,r=rp):r=b_,e.setTexture2D(t||r,s)}function nA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||w_,s)}function iA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||T_,s)}function sA(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||E_,s)}function rA(n){switch(n){case 5126:return kT;case 35664:return HT;case 35665:return VT;case 35666:return GT;case 35674:return WT;case 35675:return XT;case 35676:return YT;case 5124:case 35670:return qT;case 35667:case 35671:return jT;case 35668:case 35672:return ZT;case 35669:case 35673:return KT;case 5125:return $T;case 36294:return JT;case 36295:return QT;case 36296:return tA;case 35678:case 36198:case 36298:case 36306:case 35682:return eA;case 35679:case 36299:case 36307:return nA;case 35680:case 36300:case 36308:case 36293:return iA;case 36289:case 36303:case 36311:case 36292:return sA}}function oA(n,t){n.uniform1fv(this.addr,t)}function aA(n,t){let e=Do(t,this.size,2);n.uniform2fv(this.addr,e)}function cA(n,t){let e=Do(t,this.size,3);n.uniform3fv(this.addr,e)}function lA(n,t){let e=Do(t,this.size,4);n.uniform4fv(this.addr,e)}function hA(n,t){let e=Do(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uA(n,t){let e=Do(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fA(n,t){let e=Do(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dA(n,t){n.uniform1iv(this.addr,t)}function pA(n,t){n.uniform2iv(this.addr,t)}function mA(n,t){n.uniform3iv(this.addr,t)}function gA(n,t){n.uniform4iv(this.addr,t)}function _A(n,t){n.uniform1uiv(this.addr,t)}function xA(n,t){n.uniform2uiv(this.addr,t)}function yA(n,t){n.uniform3uiv(this.addr,t)}function vA(n,t){n.uniform4uiv(this.addr,t)}function SA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rp:o=b_;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function MA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||w_,r[o])}function bA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||T_,r[o])}function EA(n,t,e){let i=this.cache,s=t.length,r=Qh(e,s);tn(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||E_,r[o])}function wA(n){switch(n){case 5126:return oA;case 35664:return aA;case 35665:return cA;case 35666:return lA;case 35674:return hA;case 35675:return uA;case 35676:return fA;case 5124:case 35670:return dA;case 35667:case 35671:return pA;case 35668:case 35672:return mA;case 35669:case 35673:return gA;case 5125:return _A;case 36294:return xA;case 36295:return yA;case 36296:return vA;case 35678:case 36198:case 36298:case 36306:case 35682:return SA;case 35679:case 36299:case 36307:return MA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return EA}}var op=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rA(e.type)}},ap=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wA(e.type)}},cp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ip=/(\w+)(\])?(\[|\.)?/g;function l_(n,t){n.seq.push(t),n.map[t.id]=t}function TA(n,t,e){let i=n.name,s=i.length;for(ip.lastIndex=0;;){let r=ip.exec(i),o=ip.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){l_(e,l===void 0?new op(a,n,t):new ap(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new cp(a),l_(e,u)),e=u}}}var No=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);TA(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function h_(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var AA=37297,RA=0;function CA(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var u_=new Zt;function IA(n){re._getMatrix(u_,re.workingColorSpace,n);let t=`mat3( ${u_.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case La:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function f_(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+CA(n.getShaderSource(t),a)}else return r}function PA(n,t){let e=IA(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var LA={[Ld]:"Linear",[Nd]:"Reinhard",[Dd]:"Cineon",[Od]:"ACESFilmic",[Fd]:"AgX",[Ja]:"Neutral",[Ud]:"Custom"};function NA(n,t){let e=LA[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jh=new v;function DA(){re.getLuminanceCoefficients(jh);let n=jh.x.toFixed(4),t=jh.y.toFixed(4),e=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lc).join(`
`)}function UA(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function FA(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function lc(n){return n!==""}function d_(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function p_(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var BA=/^[ \t]*#include +<([\w\d./]+)>/gm;function lp(n){return n.replace(BA,kA)}var zA=new Map;function kA(n,t){let e=Kt[t];if(e===void 0){let i=zA.get(t);if(i!==void 0)e=Kt[i],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return lp(e)}var HA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m_(n){return n.replace(HA,VA)}function VA(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function g_(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var GA={[mr]:"SHADOWMAP_TYPE_PCF",[To]:"SHADOWMAP_TYPE_VSM"};function WA(n){return GA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XA={[qs]:"ENVMAP_TYPE_CUBE",[_r]:"ENVMAP_TYPE_CUBE",[Qa]:"ENVMAP_TYPE_CUBE_UV"};function YA(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":XA[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var qA={[_r]:"ENVMAP_MODE_REFRACTION"};function jA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ZA={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[Lg]:"ENVMAP_BLENDING_MIX",[Ng]:"ENVMAP_BLENDING_ADD"};function KA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ZA[n.combine]||"ENVMAP_BLENDING_NONE"}function $A(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function JA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=WA(e),l=YA(e),h=jA(e),u=KA(e),f=$A(e),d=OA(e),m=UA(r),_=s.createProgram(),p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lc).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lc).join(`
`),g.length>0&&(g+=`
`)):(p=[g_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lc).join(`
`),g=[g_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?NA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,PA("linearToOutputTexel",e.outputColorSpace),DA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lc).join(`
`)),o=lp(o),o=d_(o,e),o=p_(o,e),a=lp(a),a=d_(a,e),a=p_(a,e),o=m_(o),a=m_(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+p+o,M=x+g+a,E=h_(s,s.VERTEX_SHADER,T),b=h_(s,s.FRAGMENT_SHADER,M);s.attachShader(_,E),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(b)||"",B=N.trim(),Z=D.trim(),X=L.trim(),tt=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,b);else{let K=f_(s,E,"vertex"),W=f_(s,b,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+K+`
`+W)}else B!==""?Gt("WebGLProgram: Program Info Log:",B):(Z===""||X==="")&&(H=!1);H&&(P.diagnostics={runnable:tt,programLog:B,vertexShader:{log:Z,prefix:p},fragmentShader:{log:X,prefix:g}})}s.deleteShader(E),s.deleteShader(b),y=new No(s,_),A=FA(s,_)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(_,AA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=RA++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var QA=0,hp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new up(t),e.set(t,i)),i}},up=class{constructor(t){this.id=QA++,this.code=t,this.usedTimes=0}};function tR(n){return n===Ki||n===rc||n===oc}function eR(n,t,e,i,s,r){let o=new yo,a=new hp,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function _(y,A,C,P,N,D){let L=P.fog,B=N.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,tt=t.get(y.envMap||Z,X),H=tt&&tt.mapping===Qa?tt.image.height:null,K=d[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&Gt("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let W=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,st=W!==void 0?W.length:0,ct=0;B.morphAttributes.position!==void 0&&(ct=1),B.morphAttributes.normal!==void 0&&(ct=2),B.morphAttributes.color!==void 0&&(ct=3);let Ut,it,rt,z;if(K){let Te=Ji[K];Ut=Te.vertexShader,it=Te.fragmentShader}else{Ut=y.vertexShader,it=y.fragmentShader;let Te=a.getVertexShaderStage(y),de=a.getFragmentShaderStage(y);a.update(y,Te,de),rt=Te.id,z=de.id}let q=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),mt=N.isInstancedMesh===!0,ut=N.isBatchedMesh===!0,Lt=!!y.map,ue=!!y.matcap,qt=!!tt,te=!!y.aoMap,oe=!!y.lightMap,jt=!!y.bumpMap&&y.wireframe===!1,ve=!!y.normalMap,We=!!y.displacementMap,fn=!!y.emissiveMap,Re=!!y.metalnessMap,Le=!!y.roughnessMap,F=y.anisotropy>0,_n=y.clearcoat>0,_e=y.dispersion>0,I=y.retroreflectivity>0,S=y.iridescence>0,k=y.sheen>0,Y=y.transmission>0,$=F&&!!y.anisotropyMap,pt=_n&&!!y.clearcoatMap,_t=_n&&!!y.clearcoatNormalMap,J=_n&&!!y.clearcoatRoughnessMap,nt=S&&!!y.iridescenceMap,xt=S&&!!y.iridescenceThicknessMap,Bt=k&&!!y.sheenColorMap,Mt=k&&!!y.sheenRoughnessMap,yt=!!y.specularMap,zt=!!y.specularColorMap,Xt=!!y.specularIntensityMap,ee=Y&&!!y.transmissionMap,U=Y&&!!y.thicknessMap,vt=!!y.gradientMap,et=!!y.alphaMap,St=y.alphaTest>0,Rt=!!y.alphaHash,ot=!!y.extensions,Vt=Ii;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let Ot={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:it,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ut,batchingColor:ut&&N._colorsTexture!==null,instancing:mt,instancingColor:mt&&N.instanceColor!==null,instancingMorph:mt&&N.morphTexture!==null,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:ue,envMap:qt,envMapMode:qt&&tt.mapping,envMapCubeUVHeight:H,aoMap:te,lightMap:oe,bumpMap:jt,normalMap:ve,displacementMap:We,emissiveMap:fn,normalMapObjectSpace:ve&&y.normalMapType===Fg,normalMapTangentSpace:ve&&y.normalMapType===Wh,packedNormalMap:ve&&y.normalMapType===Wh&&tR(y.normalMap.format),metalnessMap:Re,roughnessMap:Le,anisotropy:F,anisotropyMap:$,clearcoat:_n,clearcoatMap:pt,clearcoatNormalMap:_t,clearcoatRoughnessMap:J,dispersion:_e,retroreflection:I,iridescence:S,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:k,sheenColorMap:Bt,sheenRoughnessMap:Mt,specularMap:yt,specularColorMap:zt,specularIntensityMap:Xt,transmission:Y,transmissionMap:ee,thicknessMap:U,gradientMap:vt,opaque:y.transparent===!1&&y.blending===Ao&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:Rt,combine:y.combine,mapUv:Lt&&m(y.map.channel),aoMapUv:te&&m(y.aoMap.channel),lightMapUv:oe&&m(y.lightMap.channel),bumpMapUv:jt&&m(y.bumpMap.channel),normalMapUv:ve&&m(y.normalMap.channel),displacementMapUv:We&&m(y.displacementMap.channel),emissiveMapUv:fn&&m(y.emissiveMap.channel),metalnessMapUv:Re&&m(y.metalnessMap.channel),roughnessMapUv:Le&&m(y.roughnessMap.channel),anisotropyMapUv:$&&m(y.anisotropyMap.channel),clearcoatMapUv:pt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:_t&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&m(y.sheenRoughnessMap.channel),specularMapUv:yt&&m(y.specularMap.channel),specularColorMapUv:zt&&m(y.specularColorMap.channel),specularIntensityMapUv:Xt&&m(y.specularIntensityMap.channel),transmissionMapUv:ee&&m(y.transmissionMap.channel),thicknessMapUv:U&&m(y.thicknessMap.channel),alphaMapUv:et&&m(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ve||F),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Lt||et),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&ve===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ct,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===me,decodeVideoTextureEmissive:fn&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===Qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)A.push(C),A.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(A,y),x(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function x(y,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function T(y){let A=d[y.type],C;if(A){let P=Ji[A];C=$g.clone(P.uniforms)}else C=y.uniforms;return C}function M(y,A){let C=h.get(A);return C!==void 0?++C.usedTimes:(C=new JA(n,A,y,s),l.push(C),h.set(A,C)),C}function E(y){if(--y.usedTimes===0){let A=l.indexOf(y);l[A]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:T,acquireProgram:M,releaseProgram:E,releaseShaderCache:b,programs:l,dispose:R}}function nR(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function iR(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function x_(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,p,g){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},n[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=p,x.group=g),t++,x}function c(f,d,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let T=a(f,d,m,_,p,g);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function l(f,d,m,_,p,g){let x=a(f,d,m,_,p,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||iR),i.length>1&&i.sort(d||__),s.length>1&&s.sort(d||__)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function sR(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new x_,n.set(i,[o])):s>=r.length?(o=new x_,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function rR(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new v,color:new Q};break;case"SpotLight":e={position:new v,direction:new v,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new v,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new v,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new v,halfWidth:new v,halfHeight:new v};break}return n[t.id]=e,e}}}function oR(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var aR=0;function cR(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function lR(n){let t=new rR,e=oR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new v);let s=new v,r=new wt,o=new wt;function a(l){let h=0,u=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,x=0,T=0,M=0,E=0,b=0,R=0,y=0,A=0,C=0;l.sort(cR);for(let N=0,D=l.length;N<D;N++){let L=l[N],B=L.color,Z=L.intensity,X=L.distance,tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ki?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*Z,u+=B.g*Z,f+=B.b*Z;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],Z);C++}else if(L.isSunLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=tt;let st=K.getViewportCount();for(let ct=0;ct<st;ct++)i.sunShadowMatrix[_+ct]=K.getMatrix(ct),i.sunShadowCascade[_+ct]=K._cascadeData[ct];_+=st,m++}i.sun[d]=H,d++}else if(L.isDirectionalLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=tt,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=H,p++}else if(L.isSpotLight){let H=t.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(B).multiplyScalar(Z),H.distance=X,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[x]=H;let K=L.shadow;if(L.map&&(i.spotLightMap[y]=L.map,y++,K.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=K.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=tt,R++}x++}else if(L.isRectAreaLight){let H=t.get(L);H.color.copy(B).multiplyScalar(Z),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=H,T++}else if(L.isPointLight){let H=t.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let K=L.shadow,W=e.get(L);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=tt,i.pointShadowMatrix[g]=L.shadow.matrix,b++}i.point[g]=H,g++}else if(L.isHemisphereLight){let H=t.get(L);H.skyColor.copy(L.color).multiplyScalar(Z),H.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[M]=H,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==T||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==E||P.numPointShadows!==b||P.numSpotShadows!==R||P.numSpotMaps!==y||P.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=T,i.point.length=g,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.sunLength=d,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=T,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=E,P.numPointShadows=b,P.numSpotShadows=R,P.numSpotMaps=y,P.numLightProbes=C,i.version=aR++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let x=0,T=l.length;x<T;x++){let M=l[x];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function y_(n){let t=new lR(n),e=[],i=[],s=[];function r(f){u.camera=f,e.length=0,i.length=0,s.length=0}function o(f){e.push(f)}function a(f){i.push(f)}function c(f){s.push(f)}function l(){t.setup(e)}function h(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function hR(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new y_(n),t.set(s,[a])):r>=o.length?(a=new y_(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var uR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fR=`uniform sampler2D shadow_pass;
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
}`,dR=[new v(1,0,0),new v(-1,0,0),new v(0,1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1)],pR=[new v(0,-1,0),new v(0,-1,0),new v(0,0,1),new v(0,0,-1),new v(0,-1,0),new v(0,-1,0)],v_=new wt,cc=new v,sp=new v;function mR(n,t,e){let i=new Mo,s=new gt,r=new gt,o=new ae,a=new Vl,c=new Gl,l={},h=e.maxTextureSize,u={[qi]:Qe,[Qe]:qi,[ke]:ke},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:uR,fragmentShader:fR}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new le;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let g=this.type;this.render=function(b,R,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===mg&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let A=n.getRenderTarget(),C=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ji),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=g!==this.type;D&&R.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=b.length;L<B;L++){let Z=b[L],X=Z.shadow;if(X===void 0){Gt("WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let tt=X.getFrameExtents();s.multiply(tt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,X.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=H,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===To){if(Z.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Bn(s.x,s.y,{format:Ki,type:ti,minFilter:Be,magFilter:Be,generateMipmaps:!1}),X.map.texture.name=Z.name+".shadowMap",X.map.depthTexture=new Hs(s.x,s.y,Qn),X.map.depthTexture.name=Z.name+".shadowMapDepth",X.map.depthTexture.format=Xi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn}else Z.isPointLight?(X.map=new Kh(s.x),X.map.depthTexture=new zl(s.x,Pi)):(X.map=new Bn(s.x,s.y),X.map.depthTexture=new Hs(s.x,s.y,Pi)),X.map.depthTexture.name=Z.name+".shadowMap",X.map.depthTexture.format=Xi,this.type===mr?(X.map.depthTexture.compareFunction=H?Yh:Xh,X.map.depthTexture.minFilter=Be,X.map.depthTexture.magFilter=Be):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=rn,X.map.depthTexture.magFilter=rn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Z.isPointLight!==!0&&X.updateMatrices(Z,y);for(let W=0;W<K;W++){let st=X.getCamera(W);if(Z.isPointLight){let ct=X.camera,Ut=X.matrix,it=Z.distance||ct.far;it!==ct.far&&(ct.far=it,ct.updateProjectionMatrix()),cc.setFromMatrixPosition(Z.matrixWorld),ct.position.copy(cc),sp.copy(ct.position),sp.add(dR[W]),ct.up.copy(pR[W]),ct.lookAt(sp),ct.updateMatrixWorld(),Ut.makeTranslation(-cc.x,-cc.y,-cc.z),v_.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),X._frustum.setFromProjectionMatrix(v_,ct.coordinateSystem,ct.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,W),n.clear();else{W===0&&(n.setRenderTarget(X.map),n.clear());let ct=X.getViewport(W);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),N.viewport(o)}i=X.getFrustum(W),M(R,y,st,Z,this.type)}X.isPointLightShadow!==!0&&this.type===To&&x(X,y),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(A,C,P)};function x(b,R){let y=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:Ki,type:ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,y,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,y,d,_,null)}function T(b,R,y,A){let C=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=y.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=C.uuid,D=R.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let B=L[D];B===void 0&&(B=C.clone(),L[D]=B,R.addEventListener("dispose",E)),C=B}if(C.visible=R.visible,C.wireframe=R.wireframe,A===To?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:u[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=y}return C}function M(b,R,y,A,C){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===To)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let D=t.update(b),L=b.material;if(Array.isArray(L)){let B=D.groups;for(let Z=0,X=B.length;Z<X;Z++){let tt=B[Z],H=L[tt.materialIndex];if(H&&H.visible){let K=T(b,H,A,C);b.onBeforeShadow(n,b,R,y,D,K,tt),n.renderBufferDirect(y,null,D,K,b,tt),b.onAfterShadow(n,b,R,y,D,K,tt)}}}else if(L.visible){let B=T(b,L,A,C);b.onBeforeShadow(n,b,R,y,D,B,null),n.renderBufferDirect(y,null,D,B,b,null),b.onAfterShadow(n,b,R,y,D,B,null)}}let N=b.children;for(let D=0,L=N.length;D<L;D++)M(N[D],R,y,A,C)}function E(b){b.target.removeEventListener("dispose",E);for(let y in l){let A=l[y],C=b.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function gR(n,t){function e(){let U=!1,vt=new ae,et=null,St=new ae(0,0,0,0);return{setMask:function(Rt){et!==Rt&&!U&&(n.colorMask(Rt,Rt,Rt,Rt),et=Rt)},setLocked:function(Rt){U=Rt},setClear:function(Rt,ot,Vt,Ot,Te){Te===!0&&(Rt*=Ot,ot*=Ot,Vt*=Ot),vt.set(Rt,ot,Vt,Ot),St.equals(vt)===!1&&(n.clearColor(Rt,ot,Vt,Ot),St.copy(vt))},reset:function(){U=!1,et=null,St.set(-1,0,0,0)}}}function i(){let U=!1,vt=!1,et=null,St=null,Rt=null;return{setReversed:function(ot){if(vt!==ot){let Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),vt=ot;let Ot=Rt;Rt=null,this.setClear(Ot)}},getReversed:function(){return vt},setTest:function(ot){ot?q(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(ot){et!==ot&&!U&&(n.depthMask(ot),et=ot)},setFunc:function(ot){if(vt&&(ot=Zg[ot]),St!==ot){switch(ot){case Al:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=ot}},setLocked:function(ot){U=ot},setClear:function(ot){Rt!==ot&&(Rt=ot,vt&&(ot=1-ot),n.clearDepth(ot))},reset:function(){U=!1,et=null,St=null,Rt=null,vt=!1}}}function s(){let U=!1,vt=null,et=null,St=null,Rt=null,ot=null,Vt=null,Ot=null,Te=null;return{setTest:function(de){U||(de?q(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(de){vt!==de&&!U&&(n.stencilMask(de),vt=de)},setFunc:function(de,vi,Vi){(et!==de||St!==vi||Rt!==Vi)&&(n.stencilFunc(de,vi,Vi),et=de,St=vi,Rt=Vi)},setOp:function(de,vi,Vi){(ot!==de||Vt!==vi||Ot!==Vi)&&(n.stencilOp(de,vi,Vi),ot=de,Vt=vi,Ot=Vi)},setLocked:function(de){U=de},setClear:function(de){Te!==de&&(n.clearStencil(de),Te=de)},reset:function(){U=!1,vt=null,et=null,St=null,Rt=null,ot=null,Vt=null,Ot=null,Te=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,T=null,M=null,E=null,b=null,R=null,y=new Q(0,0,0),A=0,C=!1,P=null,N=null,D=null,L=null,B=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,tt=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=tt>=2);let K=null,W={},st=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),Ut=new ae().fromArray(st),it=new ae().fromArray(ct);function rt(U,vt,et,St){let Rt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(U,ot),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<et;Vt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(vt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return ot}let z={};z[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(fo),jt(!1),ve(Td),q(n.CULL_FACE),te(ji);function q(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ht(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function mt(U,vt){return f[U]!==vt?(n.bindFramebuffer(U,vt),f[U]=vt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function ut(U,vt){let et=m,St=!1;if(U){et=d.get(vt),et===void 0&&(et=[],d.set(vt,et));let Rt=U.textures;if(et.length!==Rt.length||et[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Vt=Rt.length;ot<Vt;ot++)et[ot]=n.COLOR_ATTACHMENT0+ot;et.length=Rt.length,St=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,St=!0);St&&n.drawBuffers(et)}function Lt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let ue={[gr]:n.FUNC_ADD,[gg]:n.FUNC_SUBTRACT,[_g]:n.FUNC_REVERSE_SUBTRACT};ue[xg]=n.MIN,ue[yg]=n.MAX;let qt={[vg]:n.ZERO,[sh]:n.ONE,[Sg]:n.SRC_COLOR,[Cd]:n.SRC_ALPHA,[Ag]:n.SRC_ALPHA_SATURATE,[wg]:n.DST_COLOR,[bg]:n.DST_ALPHA,[Mg]:n.ONE_MINUS_SRC_COLOR,[Id]:n.ONE_MINUS_SRC_ALPHA,[Tg]:n.ONE_MINUS_DST_COLOR,[Eg]:n.ONE_MINUS_DST_ALPHA,[Rg]:n.CONSTANT_COLOR,[Cg]:n.ONE_MINUS_CONSTANT_COLOR,[Ig]:n.CONSTANT_ALPHA,[Pg]:n.ONE_MINUS_CONSTANT_ALPHA};function te(U,vt,et,St,Rt,ot,Vt,Ot,Te,de){if(U===ji){p===!0&&(ht(n.BLEND),p=!1);return}if(p===!1&&(q(n.BLEND),p=!0),U!==ih){if(U!==g||de!==C){if((x!==gr||E!==gr)&&(n.blendEquation(n.FUNC_ADD),x=gr,E=gr),de)switch(U){case Ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFunc(n.ONE,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ad:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rd:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",U);break}T=null,M=null,b=null,R=null,y.set(0,0,0),A=0,g=U,C=de}return}Rt=Rt||vt,ot=ot||et,Vt=Vt||St,(vt!==x||Rt!==E)&&(n.blendEquationSeparate(ue[vt],ue[Rt]),x=vt,E=Rt),(et!==T||St!==M||ot!==b||Vt!==R)&&(n.blendFuncSeparate(qt[et],qt[St],qt[ot],qt[Vt]),T=et,M=St,b=ot,R=Vt),(Ot.equals(y)===!1||Te!==A)&&(n.blendColor(Ot.r,Ot.g,Ot.b,Te),y.copy(Ot),A=Te),g=U,C=!1}function oe(U,vt){U.side===ke?ht(n.CULL_FACE):q(n.CULL_FACE);let et=U.side===Qe;vt&&(et=!et),jt(et),U.blending===Ao&&U.transparent===!1?te(ji):te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let St=U.stencilWrite;a.setTest(St),St&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){P!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),P=U)}function ve(U){U!==dg?(q(n.CULL_FACE),U!==N&&(U===Td?n.cullFace(n.BACK):U===pg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),N=U}function We(U){U!==D&&(X&&n.lineWidth(U),D=U)}function fn(U,vt,et){U?(q(n.POLYGON_OFFSET_FILL),(L!==vt||B!==et)&&(L=vt,B=et,o.getReversed()&&(vt=-vt),n.polygonOffset(vt,et))):ht(n.POLYGON_OFFSET_FILL)}function Re(U){U?q(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Le(U){U===void 0&&(U=n.TEXTURE0+Z-1),K!==U&&(n.activeTexture(U),K=U)}function F(U,vt,et){et===void 0&&(K===null?et=n.TEXTURE0+Z-1:et=K);let St=W[et];St===void 0&&(St={type:void 0,texture:void 0},W[et]=St),(St.type!==U||St.texture!==vt)&&(K!==et&&(n.activeTexture(et),K=et),n.bindTexture(U,vt||z[U]),St.type=U,St.texture=vt)}function _n(){let U=W[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _e(){try{n.compressedTexImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function S(){try{n.texSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function k(){try{n.texSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function pt(){try{n.texStorage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function _t(){try{n.texStorage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function J(){try{n.texImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function nt(){try{n.texImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function xt(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function Bt(U,vt){u[U]!==vt&&(n.pixelStorei(U,vt),u[U]=vt)}function Mt(U){Ut.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ut.copy(U))}function yt(U){it.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function zt(U,vt){let et=l.get(vt);et===void 0&&(et=new WeakMap,l.set(vt,et));let St=et.get(U);St===void 0&&(St=n.getUniformBlockIndex(vt,U.name),et.set(U,St))}function Xt(U,vt){let St=l.get(vt).get(U);c.get(vt)!==St&&(n.uniformBlockBinding(vt,St,U.__bindingPointIndex),c.set(vt,St))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,W={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,x=null,T=null,M=null,E=null,b=null,R=null,y=new Q(0,0,0),A=0,C=!1,P=null,N=null,D=null,L=null,B=null,Ut.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ht,bindFramebuffer:mt,drawBuffers:ut,useProgram:Lt,setBlending:te,setMaterial:oe,setFlipSided:jt,setCullFace:ve,setLineWidth:We,setPolygonOffset:fn,setScissorTest:Re,activeTexture:Le,bindTexture:F,unbindTexture:_n,compressedTexImage2D:_e,compressedTexImage3D:I,texImage2D:J,texImage3D:nt,pixelStorei:Bt,getParameter:xt,updateUBOMapping:zt,uniformBlockBinding:Xt,texStorage2D:pt,texStorage3D:_t,texSubImage2D:S,texSubImage3D:k,compressedTexSubImage2D:Y,compressedTexSubImage3D:$,scissor:Mt,viewport:yt,reset:ee}}function _R(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,S){return m?new OffscreenCanvas(I,S):Na("canvas")}function p(I,S,k){let Y=1,$=_e(I);if(($.width>k||$.height>k)&&(Y=k/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let pt=Math.floor(Y*$.width),_t=Math.floor(Y*$.height);f===void 0&&(f=_(pt,_t));let J=S?_(pt,_t):f;return J.width=pt,J.height=_t,J.getContext("2d").drawImage(I,0,0,pt,_t),Gt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+pt+"x"+_t+")."),J}else return"data"in I&&Gt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function g(I){return I.generateMipmaps}function x(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,S,k,Y,$,pt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;Y&&(_t=t.get("EXT_texture_norm16"),_t||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&_t&&(J=_t.R16_EXT),k===n.SHORT&&_t&&(J=_t.R16_SNORM_EXT)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),S===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&_t&&(J=_t.RG16_EXT),k===n.SHORT&&_t&&(J=_t.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_SHORT&&_t&&(J=_t.RGB16_EXT),k===n.SHORT&&_t&&(J=_t.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){let nt=pt?La:re.getTransfer($);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=nt===me?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&_t&&(J=_t.RGBA16_EXT),k===n.SHORT&&_t&&(J=_t.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function E(I,S){let k;return I?S===null||S===Pi||S===Co?k=n.DEPTH24_STENCIL8:S===Qn?k=n.DEPTH32F_STENCIL8:S===Ro&&(k=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===Co?k=n.DEPTH_COMPONENT24:S===Qn?k=n.DEPTH_COMPONENT32F:S===Ro&&(k=n.DEPTH_COMPONENT16),k}function b(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==Be?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function R(I){let S=I.target;S.removeEventListener("dispose",R),A(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function y(I){let S=I.target;S.removeEventListener("dispose",y),P(S)}function A(I){let S=i.get(I);if(S.__webglInit===void 0)return;let k=I.source,Y=d.get(k);if(Y){let $=Y[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&C(I),Object.keys(Y).length===0&&d.delete(k)}i.remove(I)}function C(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let k=I.source,Y=d.get(k);delete Y[S.__cacheKey],o.memory.textures--}function P(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let $=0;$<S.__webglFramebuffer[Y].length;$++)n.deleteFramebuffer(S.__webglFramebuffer[Y][$]);else n.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)n.deleteFramebuffer(S.__webglFramebuffer[Y]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=I.textures;for(let Y=0,$=k.length;Y<$;Y++){let pt=i.get(k[Y]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(I)}let N=0;function D(){N=0}function L(){return N}function B(I){N=I}function Z(){let I=N;return I>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function X(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function tt(I,S){let k=i.get(I);if(I.isVideoTexture&&F(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){let Y=I.image;if(Y===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(k,I,S);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function H(I,S){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,S);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function K(I,S){let k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){ht(k,I,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function W(I,S){let k=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){mt(k,I,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let st={[wi]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},ct={[rn]:n.NEAREST,[Og]:n.NEAREST_MIPMAP_NEAREST,[tc]:n.NEAREST_MIPMAP_LINEAR,[Be]:n.LINEAR,[ah]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},Ut={[zg]:n.NEVER,[Wg]:n.ALWAYS,[kg]:n.LESS,[Xh]:n.LEQUAL,[Hg]:n.EQUAL,[Yh]:n.GEQUAL,[Vg]:n.GREATER,[Gg]:n.NOTEQUAL};function it(I,S){if(S.type===Qn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Be||S.magFilter===ah||S.magFilter===tc||S.magFilter===Zi||S.minFilter===Be||S.minFilter===ah||S.minFilter===tc||S.minFilter===Zi)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,st[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,st[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,st[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ct[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ct[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==tc&&S.minFilter!==Zi||S.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function rt(I,S){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",R));let Y=S.source,$=d.get(Y);$===void 0&&($={},d.set(Y,$));let pt=X(S);if(pt!==I.__cacheKey){$[pt]===void 0&&($[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),$[pt].usedTimes++;let _t=$[I.__cacheKey];_t!==void 0&&($[I.__cacheKey].usedTimes--,_t.usedTimes===0&&C(S)),I.__cacheKey=pt,I.__webglTexture=$[pt].texture}return k}function z(I,S,k){return Math.floor(Math.floor(I/k)/S)}function q(I,S,k,Y){let pt=I.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,Y,S.data);else{pt.sort((Bt,Mt)=>Bt.start-Mt.start);let _t=0;for(let Bt=1;Bt<pt.length;Bt++){let Mt=pt[_t],yt=pt[Bt],zt=Mt.start+Mt.count,Xt=z(yt.start,S.width,4),ee=z(Mt.start,S.width,4);yt.start<=zt+1&&Xt===ee&&z(yt.start+yt.count-1,S.width,4)===Xt?Mt.count=Math.max(Mt.count,yt.start+yt.count-Mt.start):(++_t,pt[_t]=yt)}pt.length=_t+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Bt=0,Mt=pt.length;Bt<Mt;Bt++){let yt=pt[Bt],zt=Math.floor(yt.start/4),Xt=Math.ceil(yt.count/4),ee=zt%S.width,U=Math.floor(zt/S.width),vt=Xt,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,ee,U,vt,et,k,Y,S.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function ht(I,S,k){let Y=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=n.TEXTURE_3D);let $=rt(I,S),pt=S.source;e.bindTexture(Y,I.__webglTexture,n.TEXTURE0+k);let _t=i.get(pt);if(pt.version!==_t.__version||$===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let et=re.getPrimaries(re.workingColorSpace),St=S.colorSpace===Li?null:re.getPrimaries(S.colorSpace),Rt=S.colorSpace===Li||et===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=p(S.image,!1,s.maxTextureSize);nt=_n(S,nt);let xt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),Mt=M(S.internalFormat,xt,Bt,S.normalized,S.colorSpace,S.isVideoTexture);it(Y,S);let yt,zt=S.mipmaps,Xt=S.isVideoTexture!==!0,ee=_t.__version===void 0||$===!0,U=pt.dataReady,vt=b(S,nt);if(S.isDepthTexture)Mt=E(S.format===js,S.type),ee&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Mt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Mt,nt.width,nt.height,0,xt,Bt,null));else if(S.isDataTexture)if(zt.length>0){Xt&&ee&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,zt[0].width,zt[0].height);for(let et=0,St=zt.length;et<St;et++)yt=zt[et],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,xt,Bt,yt.data):e.texImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,xt,Bt,yt.data);S.generateMipmaps=!1}else Xt?(ee&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,nt.width,nt.height),U&&q(S,nt,xt,Bt)):e.texImage2D(n.TEXTURE_2D,0,Mt,nt.width,nt.height,0,xt,Bt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Mt,zt[0].width,zt[0].height,nt.depth);for(let et=0,St=zt.length;et<St;et++)if(yt=zt[et],S.format!==ei)if(xt!==null)if(Xt){if(U)if(S.layerUpdates.size>0){let Rt=Jd(yt.width,yt.height,S.format,S.type);for(let ot of S.layerUpdates){let Vt=yt.data.subarray(ot*Rt/yt.data.BYTES_PER_ELEMENT,(ot+1)*Rt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,ot,yt.width,yt.height,1,xt,Vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,yt.width,yt.height,nt.depth,xt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Mt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,yt.width,yt.height,nt.depth,xt,Bt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Mt,yt.width,yt.height,nt.depth,0,xt,Bt,yt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Xt&&ee&&e.texStorage2D(n.TEXTURE_2D,vt,Mt,zt[0].width,zt[0].height);for(let et=0,St=zt.length;et<St;et++)yt=zt[et],S.format!==ei?xt!==null?Xt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,yt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,yt.width,yt.height,xt,Bt,yt.data):e.texImage2D(n.TEXTURE_2D,et,Mt,yt.width,yt.height,0,xt,Bt,yt.data)}else if(S.isDataArrayTexture)if(Xt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,Mt,nt.width,nt.height,nt.depth),U)if(S.layerUpdates.size>0){let et=Jd(nt.width,nt.height,S.format,S.type);for(let St of S.layerUpdates){let Rt=nt.data.subarray(St*et/nt.data.BYTES_PER_ELEMENT,(St+1)*et/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,nt.width,nt.height,1,xt,Bt,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Bt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,nt.width,nt.height,nt.depth,0,xt,Bt,nt.data);else if(S.isData3DTexture)Xt?(ee&&e.texStorage3D(n.TEXTURE_3D,vt,Mt,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Bt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,nt.width,nt.height,nt.depth,0,xt,Bt,nt.data);else if(S.isFramebufferTexture){if(ee)if(Xt)e.texStorage2D(n.TEXTURE_2D,vt,Mt,nt.width,nt.height);else{let et=nt.width,St=nt.height;for(let Rt=0;Rt<vt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Mt,et,St,0,xt,Bt,null),et>>=1,St>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let et=n.canvas;if(et.hasAttribute("layoutsubtree")||et.setAttribute("layoutsubtree","true"),nt.parentNode!==et){et.appendChild(nt),u.add(S),et.onpaint=St=>{let Rt=St.changedElements;for(let ot of u)Rt.includes(ot.image)&&(ot.needsUpdate=!0)},et.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,nt);else{let Rt=n.RGBA,ot=n.RGBA,Vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Rt,ot,Vt,nt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Xt&&ee){let et=_e(zt[0]);e.texStorage2D(n.TEXTURE_2D,vt,Mt,et.width,et.height)}for(let et=0,St=zt.length;et<St;et++)yt=zt[et],Xt?U&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,xt,Bt,yt):e.texImage2D(n.TEXTURE_2D,et,Mt,xt,Bt,yt);S.generateMipmaps=!1}else if(Xt){if(ee){let et=_e(nt);e.texStorage2D(n.TEXTURE_2D,vt,Mt,et.width,et.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Bt,nt)}else e.texImage2D(n.TEXTURE_2D,0,Mt,xt,Bt,nt);g(S)&&x(Y),_t.__version=pt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function mt(I,S,k){if(S.image.length!==6)return;let Y=rt(I,S),$=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);let pt=i.get($);if($.version!==pt.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);let _t=re.getPrimaries(re.workingColorSpace),J=S.colorSpace===Li?null:re.getPrimaries(S.colorSpace),nt=S.colorSpace===Li||_t===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!xt&&!Bt?Mt[ot]=p(S.image[ot],!0,s.maxCubemapSize):Mt[ot]=Bt?S.image[ot].image:S.image[ot],Mt[ot]=_n(S,Mt[ot]);let yt=Mt[0],zt=r.convert(S.format,S.colorSpace),Xt=r.convert(S.type),ee=M(S.internalFormat,zt,Xt,S.normalized,S.colorSpace),U=S.isVideoTexture!==!0,vt=pt.__version===void 0||Y===!0,et=$.dataReady,St=b(S,yt);it(n.TEXTURE_CUBE_MAP,S);let Rt;if(xt){U&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,ee,yt.width,yt.height);for(let ot=0;ot<6;ot++){Rt=Mt[ot].mipmaps;for(let Vt=0;Vt<Rt.length;Vt++){let Ot=Rt[Vt];S.format!==ei?zt!==null?U?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Ot.width,Ot.height,zt,Ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,ee,Ot.width,Ot.height,0,Ot.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Ot.width,Ot.height,zt,Xt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,ee,Ot.width,Ot.height,0,zt,Xt,Ot.data)}}}else{if(Rt=S.mipmaps,U&&vt){Rt.length>0&&St++;let ot=_e(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,ee,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Bt){U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,zt,Xt,Mt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,Mt[ot].width,Mt[ot].height,0,zt,Xt,Mt[ot].data);for(let Vt=0;Vt<Rt.length;Vt++){let Te=Rt[Vt].image[ot].image;U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,Te.width,Te.height,zt,Xt,Te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,ee,Te.width,Te.height,0,zt,Xt,Te.data)}}else{U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Xt,Mt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,zt,Xt,Mt[ot]);for(let Vt=0;Vt<Rt.length;Vt++){let Ot=Rt[Vt];U?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,zt,Xt,Ot.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,ee,zt,Xt,Ot.image[ot])}}}g(S)&&x(n.TEXTURE_CUBE_MAP),pt.__version=$.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ut(I,S,k,Y,$,pt){let _t=r.convert(k.format,k.colorSpace),J=r.convert(k.type),nt=M(k.internalFormat,_t,J,k.normalized,k.colorSpace),xt=i.get(S),Bt=i.get(k);if(Bt.__renderTarget=S,!xt.__hasExternalTextures){let Mt=Math.max(1,S.width>>pt),yt=Math.max(1,S.height>>pt);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,pt,nt,Mt,yt,S.depth,0,_t,J,null):e.texImage2D($,pt,nt,Mt,yt,0,_t,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,$,Bt.__webglTexture,0,Re(S)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,$,Bt.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(I,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let Y=S.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,pt=E(S.stencilBuffer,$),_t=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Le(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(S),pt,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(S),pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,I)}else{let Y=S.textures;for(let $=0;$<Y.length;$++){let pt=Y[$],_t=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),nt=M(pt.internalFormat,_t,J,pt.normalized,pt.colorSpace);Le(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(S),nt,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(I,S,k){let Y=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(S.depthTexture);if($.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y){if($.__webglInit===void 0&&($.__webglInit=!0,S.depthTexture.addEventListener("dispose",R)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),it(n.TEXTURE_CUBE_MAP,S.depthTexture);let xt=r.convert(S.depthTexture.format),Bt=r.convert(S.depthTexture.type),Mt;S.depthTexture.format===Xi?Mt=n.DEPTH_COMPONENT24:S.depthTexture.format===js&&(Mt=n.DEPTH24_STENCIL8);for(let yt=0;yt<6;yt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,Mt,S.width,S.height,0,xt,Bt,null)}}else tt(S.depthTexture,0);let pt=$.__webglTexture,_t=Re(S),J=Y?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,nt=S.depthTexture.format===js?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Xi)Le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,J,pt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,nt,J,pt,0);else if(S.depthTexture.format===js)Le(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,J,pt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,nt,J,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(I){let S=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=Y}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let Y=0;Y<6;Y++)ue(S.__webglFramebuffer[Y],I,Y);else{let Y=I.texture.mipmaps;Y&&Y.length>0?ue(S.__webglFramebuffer[0],I,0):ue(S.__webglFramebuffer,I,0)}else if(k){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=n.createRenderbuffer(),Lt(S.__webglDepthbuffer[Y],I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,pt)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Lt(S.__webglDepthbuffer,I,!1);else{let $=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(I,S,k){let Y=i.get(I);S!==void 0&&ut(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&qt(I)}function oe(I){let S=I.texture,k=i.get(I),Y=i.get(S);I.addEventListener("dispose",y);let $=I.textures,pt=I.isWebGLCubeRenderTarget===!0,_t=$.length>1;if(_t||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=S.version,o.memory.textures++),pt){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let nt=0;nt<S.mipmaps.length;nt++)k.__webglFramebuffer[J][nt]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(_t)for(let J=0,nt=$.length;J<nt;J++){let xt=i.get($[J]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Le(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let nt=$[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let xt=r.convert(nt.format,nt.colorSpace),Bt=r.convert(nt.type),Mt=M(nt.internalFormat,xt,Bt,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),yt=Re(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Mt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),it(n.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps&&S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ut(k.__webglFramebuffer[J][nt],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,nt);else ut(k.__webglFramebuffer[J],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);g(S)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let J=0,nt=$.length;J<nt;J++){let xt=$[J],Bt=i.get(xt),Mt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Bt.__webglTexture),it(Mt,xt),ut(k.__webglFramebuffer,I,xt,n.COLOR_ATTACHMENT0+J,Mt,0),g(xt)&&x(Mt)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,Y.__webglTexture),it(J,S),S.mipmaps&&S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)ut(k.__webglFramebuffer[nt],I,S,n.COLOR_ATTACHMENT0,J,nt);else ut(k.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,J,0);g(S)&&x(J),e.unbindTexture()}I.depthBuffer&&qt(I)}function jt(I){let S=I.textures;for(let k=0,Y=S.length;k<Y;k++){let $=S[k];if(g($)){let pt=T(I),_t=i.get($).__webglTexture;e.bindTexture(pt,_t),x(pt),e.unbindTexture()}}}let ve=[],We=[];function fn(I){if(I.samples>0){if(Le(I)===!1){let S=I.textures,k=I.width,Y=I.height,$=n.COLOR_BUFFER_BIT,pt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(I),J=S.length>1;if(J)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let nt=I.texture.mipmaps;nt&&nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Bt=i.get(S[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Bt,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,$,n.NEAREST),c===!0&&(ve.length=0,We.length=0,ve.push(n.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(ve.push(pt),We.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,We)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Bt=i.get(S[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Re(I){return Math.min(s.maxSamples,I.samples)}function Le(I){let S=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function F(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function _n(I,S){let k=I.colorSpace,Y=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Pa&&k!==Li&&(re.getTransfer(k)===me?(Y!==ei||$!==bn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",k)),S}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Z,this.resetTextureUnits=D,this.getTextureUnits=L,this.setTextureUnits=B,this.setTexture2D=tt,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=te,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Le,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function xR(n,t){function e(i,s=Li){let r,o=re.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===lh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zd)return n.BYTE;if(i===kd)return n.SHORT;if(i===Ro)return n.UNSIGNED_SHORT;if(i===ch)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===ti)return n.HALF_FLOAT;if(i===Gd)return n.ALPHA;if(i===Wd)return n.RGB;if(i===ei)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Io)return n.RED;if(i===uh)return n.RED_INTEGER;if(i===Ki)return n.RG;if(i===fh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===ec||i===nc||i===ic||i===sc)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ph||i===mh||i===gh||i===_h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xh||i===yh||i===vh||i===Sh||i===Mh||i===rc||i===bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xh||i===yh)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sh)return r.COMPRESSED_R11_EAC;if(i===Mh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rc)return r.COMPRESSED_RG11_EAC;if(i===bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===wh||i===Th||i===Ah||i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===Nh||i===Dh||i===Oh||i===Uh||i===Fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ch)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fh)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bh||i===zh||i===kh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bh)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===Vh||i===oc||i===Gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vR=`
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

}`,fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ze({vertexShader:yR,fragmentShader:vR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dp=class extends Ti{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,_=typeof XRWebGLBinding<"u",p=new fp,g={},x=e.getContextAttributes(),T=null,M=null,E=[],b=[],R=new gt,y=null,A=null,C=new Sn;C.viewport=new ae;let P=new Sn;P.viewport=new ae;let N=[C,P],D=new nh,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let q=E[z];return q===void 0&&(q=new vo,E[z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(z){let q=E[z];return q===void 0&&(q=new vo,E[z]=q),q.getGripSpace()},this.getHand=function(z){let q=E[z];return q===void 0&&(q=new vo,E[z]=q),q.getHandSpace()};function Z(z){let q=b.indexOf(z.inputSource);if(q===-1)return;let ht=E[q];ht!==void 0&&(ht.update(z.inputSource,z.frame,l||o),ht.dispatchEvent({type:z.type,data:z.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",tt);for(let z=0;z<E.length;z++){let q=b[z];q!==null&&(b[z]=null,E[z].disconnect(q))}L=null,B=null,p.reset();for(let z in g)delete g[z];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,M=null,rt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),A!==null){let z=A.camera;z.fov=A.fov,z.zoom=A.zoom,z.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,mt=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?js:Xi,mt=x.stencil?Co:Pi);let Lt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Lt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Bn(f.textureWidth,f.textureHeight,{format:ei,type:bn,depthTexture:new Hs(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bn(d.framebufferWidth,d.framebufferHeight,{format:ei,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(z){for(let q=0;q<z.removed.length;q++){let ht=z.removed[q],mt=b.indexOf(ht);mt>=0&&(b[mt]=null,E[mt].disconnect(ht))}for(let q=0;q<z.added.length;q++){let ht=z.added[q],mt=b.indexOf(ht);if(mt===-1){for(let Lt=0;Lt<E.length;Lt++)if(Lt>=b.length){b.push(ht),mt=Lt;break}else if(b[Lt]===null){b[Lt]=ht,mt=Lt;break}if(mt===-1)break}let ut=E[mt];ut&&ut.connect(ht)}}let H=new v,K=new v;function W(z,q,ht){H.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(ht.matrixWorld);let mt=H.distanceTo(K),ut=q.projectionMatrix.elements,Lt=ht.projectionMatrix.elements,ue=ut[14]/(ut[10]-1),qt=ut[14]/(ut[10]+1),te=(ut[9]+1)/ut[5],oe=(ut[9]-1)/ut[5],jt=(ut[8]-1)/ut[0],ve=(Lt[8]+1)/Lt[0],We=ue*jt,fn=ue*ve,Re=mt/(-jt+ve),Le=Re*-jt;if(q.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Le),z.translateZ(Re),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ut[10]===-1)z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let F=ue+Re,_n=qt+Re,_e=We-Le,I=fn+(mt-Le),S=te*qt/_n*F,k=oe*qt/_n*F;z.projectionMatrix.makePerspective(_e,I,S,k,F,_n),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function st(z,q){q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let q=z.near,ht=z.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ht=p.depthFar)),D.near=P.near=C.near=q,D.far=P.far=C.far=ht,(L!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,B=D.far),D.layers.mask=z.layers.mask|6,C.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let mt=z.parent,ut=D.cameras;st(D,mt);for(let Lt=0;Lt<ut.length;Lt++)st(ut[Lt],mt);ut.length===2?W(D,C,P):D.projectionMatrix.copy(C.projectionMatrix),A===null&&z.isPerspectiveCamera&&(A={camera:z,fov:z.fov,zoom:z.zoom}),ct(z,D,mt)};function ct(z,q,ht){ht===null?z.matrix.copy(q.matrixWorld):(z.matrix.copy(ht.matrixWorld),z.matrix.invert(),z.matrix.multiply(q.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=go*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(z){c=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(z){return g[z]};let Ut=null;function it(z,q){if(h=q.getViewerPose(l||o),m=q,h!==null){let ht=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let mt=!1;ht.length!==D.cameras.length&&(D.cameras.length=0,mt=!0);for(let qt=0;qt<ht.length;qt++){let te=ht[qt],oe=null;if(d!==null)oe=d.getViewport(te);else{let ve=u.getViewSubImage(f,te);oe=ve.viewport,qt===0&&(t.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(M))}let jt=N[qt];jt===void 0&&(jt=new Sn,jt.layers.enable(qt),jt.viewport=new ae,N[qt]=jt),jt.matrix.fromArray(te.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(te.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(oe.x,oe.y,oe.width,oe.height),qt===0&&(D.matrix.copy(jt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),mt===!0&&D.cameras.push(jt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let qt=u.getDepthInformation(ht[0]);qt&&qt.isValid&&qt.texture&&p.init(qt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let qt=0;qt<ht.length;qt++){let te=ht[qt].camera;if(te){let oe=g[te];oe||(oe=new Va,g[te]=oe);let jt=u.getCameraImage(te);oe.sourceTexture=jt}}}}for(let ht=0;ht<E.length;ht++){let mt=b[ht],ut=E[ht];mt!==null&&ut!==void 0&&ut.update(mt,q,l||o)}Ut&&Ut(z,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),m=null}let rt=new S_;rt.setAnimationLoop(it),this.setAnimationLoop=function(z){Ut=z},this.dispose=function(){}}},SR=new wt,A_=new Zt;A_.set(-1,0,0,0,1,0,0,0,1);function MR(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Zd(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,x,T):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),T=x.envMap,M=x.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(SR.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(A_),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bR(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,E){let b=E.program;i.uniformBlockBinding(M,b)}function l(M,E){let b=s[M.id];b===void 0&&(p(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",x));let R=E.program;i.updateUBOMapping(M,R);let y=t.render.frame;r[M.id]!==y&&(f(M),r[M.id]=y)}function h(M){let E=u();M.__bindingPointIndex=E;let b=n.createBuffer(),R=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let E=s[M.id],b=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,A=b.length;y<A;y++){let C=b[y];if(Array.isArray(C))for(let P=0,N=C.length;P<N;P++)d(C[P],y,P,R);else d(C,y,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,E,b,R){if(_(M,E,b,R)===!0){let y=M.__offset,A=M.value;if(Array.isArray(A)){let C=0;for(let P=0;P<A.length;P++){let N=A[P],D=g(N);m(N,M.__data,C),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(C+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function m(M,E,b){typeof M=="number"||typeof M=="boolean"?E[0]=M:M.isMatrix3?(E[0]=M.elements[0],E[1]=M.elements[1],E[2]=M.elements[2],E[3]=0,E[4]=M.elements[3],E[5]=M.elements[4],E[6]=M.elements[5],E[7]=0,E[8]=M.elements[6],E[9]=M.elements[7],E[10]=M.elements[8],E[11]=0):ArrayBuffer.isView(M)?E.set(new M.constructor(M.buffer,M.byteOffset,E.length)):M.toArray(E,b)}function _(M,E,b,R){let y=M.value,A=E+"_"+b;if(R[A]===void 0)return typeof y=="number"||typeof y=="boolean"?R[A]=y:ArrayBuffer.isView(y)?R[A]=y.slice():R[A]=y.clone(),!0;{let C=R[A];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return R[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(M){let E=M.uniforms,b=0,R=16;for(let A=0,C=E.length;A<C;A++){let P=Array.isArray(E[A])?E[A]:[E[A]];for(let N=0,D=P.length;N<D;N++){let L=P[N],B=Array.isArray(L.value)?L.value:[L.value];for(let Z=0,X=B.length;Z<X;Z++){let tt=B[Z],H=g(tt),K=b%R,W=K%H.boundary,st=K+W;b+=W,st!==0&&R-st<H.storage&&(b+=R-st),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=H.storage}}}let y=b%R;return y>0&&(b+=R-y),M.__size=b,M.__cache={},this}function g(M){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=48,E.storage=48):M.isMatrix4?(E.boundary=64,E.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),E}function x(M){let E=M.target;E.removeEventListener("dispose",x);let b=o.indexOf(E.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function T(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:T}}var ER=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function wR(){return $i===null&&($i=new Yi(ER,16,16,Ki,ti),$i.name="DFG_LUT",$i.minFilter=Be,$i.magFilter=Be,$i.wrapS=ci,$i.wrapT=ci,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var $h=class{constructor(t={}){let{canvas:e=Yg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=d,p=new Set([dh,fh,uh]),g=new Set([bn,Pi,Ro,Co,lh,hh]),x=new Uint32Array(4),T=new Int32Array(4),M=new v,E=null,b=null,R=[],y=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,N=null,D=null,L=null,B=null;this._outputColorSpace=De;let Z=0,X=0,tt=null,H=-1,K=null,W=new ae,st=new ae,ct=null,Ut=new Q(0),it=0,rt=e.width,z=e.height,q=1,ht=null,mt=null,ut=new ae(0,0,rt,z),Lt=new ae(0,0,rt,z),ue=!1,qt=new Mo,te=!1,oe=!1,jt=new wt,ve=new v,We=new ae,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Le(){return tt===null?q:1}let F=i;function _n(w,O){return e.getContext(w,O)}let _e,I,S,k,Y,$,pt,_t,J,nt,xt,Bt,Mt,yt,zt,Xt,ee,U,vt,et,St,Rt,ot;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",vi,!1),F===null){let O="webgl2";if(F=_n(O,w),F===null)throw _n(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(w){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",vi,!1),Yt("WebGLRenderer: "+w.message),w}function Vt(){_e=new LT(F),_e.init(),St=new xR(F,_e),I=new MT(F,_e,t,St),S=new gR(F,_e),I.reversedDepthBuffer&&f&&S.buffers.depth.setReversed(!0),D=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),k=new OT(F),Y=new nR,$=new _R(F,_e,S,Y,I,St,k),pt=new PT(C),_t=new Fb(F),Rt=new vT(F,_t),J=new NT(F,_t,k,Rt),nt=new FT(F,J,_t,Rt,k),U=new UT(F,I,$),zt=new bT(Y),xt=new eR(C,pt,_e,I,Rt,zt),Bt=new MR(C,Y),Mt=new sR,yt=new hR(_e),ee=new yT(C,pt,S,nt,m,c),Xt=new mR(C,nt,I),ot=new bR(F,k,I,S),vt=new ST(F,_e,k),et=new DT(F,_e,k),k.programs=xt.programs,C.capabilities=I,C.extensions=_e,C.properties=Y,C.renderLists=Mt,C.shadowMap=Xt,C.state=S,C.info=k}_!==bn&&(A=new zT(_,e.width,e.height,a,s,r));let Ot=new dp(C,F);this.xr=Ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=_e.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=_e.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(rt,z,!1))},this.getSize=function(w){return w.set(rt,z)},this.setSize=function(w,O,j=!0){if(Ot.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=w,z=O,e.width=Math.floor(w*q),e.height=Math.floor(O*q),j===!0&&(e.style.width=w+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(rt*q,z*q).floor()},this.setDrawingBufferSize=function(w,O,j){rt=w,z=O,q=j,e.width=Math.floor(w*j),e.height=Math.floor(O*j),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===bn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,O,j,V){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,O,j,V),S.viewport(W.copy(ut).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(Lt)},this.setScissor=function(w,O,j,V){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,O,j,V),S.scissor(st.copy(Lt).multiplyScalar(q).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){S.setScissorTest(ue=w)},this.setOpaqueSort=function(w){ht=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,j=!0){let V=0;if(w){let G=!1;if(tt!==null){let Tt=tt.texture.format;G=p.has(Tt)}if(G){let Tt=tt.texture.type,It=g.has(Tt),Et=ee.getClearColor(),Nt=ee.getClearAlpha(),Ft=Et.r,ie=Et.g,se=Et.b;It?(x[0]=Ft,x[1]=ie,x[2]=se,x[3]=Nt,F.clearBufferuiv(F.COLOR,0,x)):(T[0]=Ft,T[1]=ie,T[2]=se,T[3]=Nt,F.clearBufferiv(F.COLOR,0,T))}else V|=F.COLOR_BUFFER_BIT}O&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",vi,!1),ee.dispose(),Mt.dispose(),yt.dispose(),Y.dispose(),pt.dispose(),nt.dispose(),Rt.dispose(),ot.dispose(),xt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",bm),Ot.removeEventListener("sessionend",Em),or.stop()};function Te(w){w.preventDefault(),Yd("WebGLRenderer: Context Lost."),P=!0}function de(){Yd("WebGLRenderer: Context Restored."),P=!1;let w=k.autoReset,O=Xt.enabled,j=Xt.autoUpdate,V=Xt.needsUpdate,G=Xt.type;Vt(),k.autoReset=w,Xt.enabled=O,Xt.autoUpdate=j,Xt.needsUpdate=V,Xt.type=G}function vi(w){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Vi(w){let O=w.target;O.removeEventListener("dispose",Vi),yM(O)}function yM(w){vM(w),Y.remove(w)}function vM(w){let O=Y.get(w).programs;O!==void 0&&(O.forEach(function(j){xt.releaseProgram(j)}),w.isShaderMaterial&&xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,j,V,G,Tt){O===null&&(O=fn);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,Et=bM(w,O,j,V,G);S.setMaterial(V,It);let Nt=j.index,Ft=1;if(V.wireframe===!0){if(Nt=J.getWireframeAttribute(j),Nt===void 0)return;Ft=2}let ie=j.drawRange,se=j.attributes.position,Dt=ie.start*Ft,pe=(ie.start+ie.count)*Ft;Tt!==null&&(Dt=Math.max(Dt,Tt.start*Ft),pe=Math.min(pe,(Tt.start+Tt.count)*Ft)),Nt!==null?(Dt=Math.max(Dt,0),pe=Math.min(pe,Nt.count)):se!=null&&(Dt=Math.max(Dt,0),pe=Math.min(pe,se.count));let Xe=pe-Dt;if(Xe<0||Xe===1/0)return;Rt.setup(G,V,Et,j,Nt);let Ce,Me=vt;if(Nt!==null&&(Ce=_t.get(Nt),Me=et,Me.setIndex(Ce)),G.isMesh)V.wireframe===!0?(S.setLineWidth(V.wireframeLinewidth*Le()),Me.setMode(F.LINES)):Me.setMode(F.TRIANGLES);else if(G.isLine){let xn=V.linewidth;xn===void 0&&(xn=1),S.setLineWidth(xn*Le()),G.isLineSegments?Me.setMode(F.LINES):G.isLineLoop?Me.setMode(F.LINE_LOOP):Me.setMode(F.LINE_STRIP)}else G.isPoints?Me.setMode(F.POINTS):G.isSprite&&Me.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let xn=G._multiDrawStarts,Ct=G._multiDrawCounts,In=G._multiDrawCount,he=Nt?_t.get(Nt).bytesPerElement:1,oi=Y.get(V).currentProgram.getUniforms();for(let Gi=0;Gi<In;Gi++)oi.setValue(F,"_gl_DrawID",Gi),Me.render(xn[Gi]/he,Ct[Gi])}else if(G.isInstancedMesh)Me.renderInstances(Dt,Xe,G.count);else if(j.isInstancedBufferGeometry){let xn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ct=Math.min(j.instanceCount,xn);Me.renderInstances(Dt,Xe,Ct)}else Me.render(Dt,Xe)};function Mm(w,O,j,V){N!==null&&w.isNodeMaterial&&N.setObject(V,w),te===!0&&zt.setState(w,j,!1),w.transparent===!0&&w.side===ke&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,tl(w,O,V),w.side=qi,w.needsUpdate=!0,tl(w,O,V),w.side=ke):tl(w,O,V)}this.compile=function(w,O,j=null){j===null&&(j=w),N!==null&&N.renderStart(w,O,j),b=yt.get(j),b.init(O),y.push(b),j.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),w!==j&&w.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),oe=this.localClippingEnabled,te=zt.init(this.clippingPlanes,oe),te===!0&&zt.setGlobalState(this.clippingPlanes,O),N!==null&&Xt.render(b.state.shadowsArray,j,O);let V=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Tt=G.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){let Et=Tt[It];Mm(Et,j,O,G),V.add(Et)}else Mm(Tt,j,O,G),V.add(Tt)}),b=y.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(w,O,j=null){let V=this.compile(w,O,j);return new Promise(G=>{function Tt(){if(V.forEach(function(It){let Nt=Y.get(It).currentProgram;(Nt===void 0||Nt.isReady())&&V.delete(It)}),V.size===0){G(w);return}setTimeout(Tt,10)}_e.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Wf=null;function SM(w){Wf&&Wf(w)}function bm(){or.stop()}function Em(){or.start()}let or=new S_;or.setAnimationLoop(SM),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(w){Wf=w,Ot.setAnimationLoop(w),w===null?or.stop():or.start()},Ot.addEventListener("sessionstart",bm),Ot.addEventListener("sessionend",Em),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(w,O);let j=Ot.enabled===!0&&Ot.isPresenting===!0,V=A!==null&&(tt===null||j)&&A.begin(C,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(O),O=Ot.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,tt),b=yt.get(w,y.length),b.init(O),b.state.textureUnits=$.getTextureUnits(),y.push(b),jt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),qt.setFromProjectionMatrix(jt,Ei,O.reversedDepth),oe=this.localClippingEnabled,te=zt.init(this.clippingPlanes,oe),E=Mt.get(w,R.length),E.init(),R.push(E),Ot.enabled===!0&&Ot.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&Xf(It,O,-1/0,C.sortObjects)}Xf(w,O,0,C.sortObjects),E.finish(),N!==null&&N.updateLights(b.state.lightsArray),C.sortObjects===!0&&E.sort(ht,mt),Re=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Re&&ee.addToRenderList(E,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),te===!0&&zt.beginShadows();let G=b.state.shadowsArray;if(Xt.render(G,w,O),te===!0&&zt.endShadows(),(V&&A.hasRenderPass())===!1){let It=E.opaque,Et=E.transmissive;if(b.setupLights(),O.isArrayCamera){let Nt=O.cameras;if(Et.length>0)for(let Ft=0,ie=Nt.length;Ft<ie;Ft++){let se=Nt[Ft];Tm(It,Et,w,se)}Re&&ee.render(w);for(let Ft=0,ie=Nt.length;Ft<ie;Ft++){let se=Nt[Ft];wm(E,w,se,se.viewport)}}else Et.length>0&&Tm(It,Et,w,O),Re&&ee.render(w),wm(E,w,O)}tt!==null&&X===0&&($.updateMultisampleRenderTarget(tt),$.updateRenderTargetMipmap(tt)),V&&A.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),Rt.resetDefaultState(),H=-1,K=null,y.pop(),y.length>0?(b=y[y.length-1],$.setTextureUnits(b.state.textureUnits),te===!0&&zt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,R.pop(),R.length>0?E=R[R.length-1]:E=null,N!==null&&N.renderEnd()};function Xf(w,O,j,V){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLightProbeGrid)b.pushLightProbeGrid(w);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(qt)){V&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(jt);let It=nt.update(w),Et=w.material;Et.visible&&E.push(w,It,Et,j,We.z,null,O)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(qt))){let It=nt.update(w),Et=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),We.copy(It.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(jt)),Array.isArray(Et)){let Nt=It.groups;for(let Ft=0,ie=Nt.length;Ft<ie;Ft++){let se=Nt[Ft],Dt=Et[se.materialIndex];Dt&&Dt.visible&&E.push(w,It,Dt,j,We.z,se,O)}}else Et.visible&&E.push(w,It,Et,j,We.z,null,O)}}let Tt=w.children;for(let It=0,Et=Tt.length;It<Et;It++)Xf(Tt[It],O,j,V)}function wm(w,O,j,V){let{opaque:G,transmissive:Tt,transparent:It}=w;b.setupLightsView(j),te===!0&&zt.setGlobalState(C.clippingPlanes,j),V&&S.viewport(W.copy(V)),G.length>0&&Qc(G,O,j),Tt.length>0&&Qc(Tt,O,j),It.length>0&&Qc(It,O,j),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Tm(w,O,j,V){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Dt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Bn(1,1,{generateMipmaps:!0,type:Dt?ti:bn,minFilter:Zi,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let Tt=b.state.transmissionRenderTarget[V.id],It=V.viewport||W;Tt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let Et=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Ft=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(Ut),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),Re&&ee.render(j);let ie=C.toneMapping;C.toneMapping=Ii;let se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),te===!0&&zt.setGlobalState(C.clippingPlanes,V),Qc(w,j,V),$.updateMultisampleRenderTarget(Tt),$.updateRenderTargetMipmap(Tt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let pe=0,Xe=O.length;pe<Xe;pe++){let Ce=O[pe],{object:Me,geometry:xn,material:Ct,group:In}=Ce;if(Ct.side===ke&&Me.layers.test(V.layers)){let he=Ct.side;Ct.side=Qe,Ct.needsUpdate=!0,Am(Me,j,V,xn,Ct,In),Ct.side=he,Ct.needsUpdate=!0,Dt=!0}}Dt===!0&&($.updateMultisampleRenderTarget(Tt),$.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Et,Nt,Ft),C.setClearColor(Ut,it),se!==void 0&&(V.viewport=se),C.toneMapping=ie}function Qc(w,O,j){let V=O.isScene===!0?O.overrideMaterial:null;for(let G=0,Tt=w.length;G<Tt;G++){let It=w[G],{object:Et,geometry:Nt,group:Ft}=It,ie=It.material;ie.allowOverride===!0&&V!==null&&(ie=V),Et.layers.test(j.layers)&&Am(Et,O,j,Nt,ie,Ft)}}function Am(w,O,j,V,G,Tt){N!==null&&G.isNodeMaterial&&N.setObject(w,G),w.onBeforeRender(C,O,j,V,G,Tt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(C,O,j,V,w,Tt),G.transparent===!0&&G.side===ke&&G.forceSinglePass===!1?(G.side=Qe,G.needsUpdate=!0,C.renderBufferDirect(j,O,V,G,w,Tt),G.side=qi,G.needsUpdate=!0,C.renderBufferDirect(j,O,V,G,w,Tt),G.side=ke):C.renderBufferDirect(j,O,V,G,w,Tt),w.onAfterRender(C,O,j,V,G,Tt)}function tl(w,O,j){O.isScene!==!0&&(O=fn);let V=Y.get(w),G=b.state.lights,Tt=b.state.shadowsArray,It=G.state.version,Et=xt.getParameters(w,G.state,Tt,O,j,b.state.lightProbeGridArray),Nt=xt.getProgramCacheKey(Et),Ft=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=pt.get(w.envMap||V.environment,ie),V.envMapRotation=V.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Vi),Ft=new Map,V.programs=Ft);let se=Ft.get(Nt);if(se!==void 0){if(V.currentProgram===se&&V.lightsStateVersion===It)return Cm(w,Et),se}else Et.uniforms=xt.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,j,Et),w.onBeforeCompile(Et,C),se=xt.acquireProgram(Et,Nt),Ft.set(Nt,se),V.uniforms=Et.uniforms;let Dt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=zt.uniform),Cm(w,Et),V.needsLights=wM(w),V.lightsStateVersion=It,V.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.lightProbe.value=G.state.probe,Dt.sunLights.value=G.state.sun,Dt.sunLightShadows.value=G.state.sunShadow,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.sunShadowMatrix.value=G.state.sunShadowMatrix,Dt.sunShadowCascade.value=G.state.sunShadowCascade,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=b.state.lightProbeGridArray.length>0,V.currentProgram=se,V.uniformsList=null,se}function Rm(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=No.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Cm(w,O){let j=Y.get(w);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function MM(w,O){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;M.setFromMatrixPosition(O.matrixWorld);for(let j=0,V=w.length;j<V;j++){let G=w[j];if(G.texture!==null&&G.boundingBox.containsPoint(M))return G}return null}function bM(w,O,j,V,G){O.isScene!==!0&&(O=fn),$.resetTextureUnits();let Tt=O.fog,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,Et=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:re.workingColorSpace,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=pt.get(V.envMap||It,Nt),ie=V.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,se=!!j.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,Xe=!!j.morphAttributes.color,Ce=Ii;V.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ce=C.toneMapping);let Me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xn=Me!==void 0?Me.length:0,Ct=Y.get(V),In=b.state.lights;if(te===!0&&(oe===!0||w!==K)){let Ae=w===K&&V.id===H;zt.setState(V,w,Ae)}let he=!1;V.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==In.state.version||Ct.outputColorSpace!==Et||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Ft||V.fog===!0&&Ct.fog!==Tt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==zt.numPlanes||Ct.numIntersection!==zt.numIntersection)||Ct.vertexAlphas!==ie||Ct.vertexTangents!==se||Ct.morphTargets!==Dt||Ct.morphNormals!==pe||Ct.morphColors!==Xe||Ct.toneMapping!==Ce||Ct.morphTargetsCount!==xn||!!Ct.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(he=!0):(he=!0,Ct.__version=V.version);let oi=Ct.currentProgram;he===!0&&(oi=tl(V,O,G),N&&V.isNodeMaterial&&N.onUpdateProgram(V,oi,Ct));let Gi=!1,Ls=!1,jr=!1,Se=oi.getUniforms(),He=Ct.uniforms;if(S.useProgram(oi.program)&&(Gi=!0,Ls=!0,jr=!0),V.id!==H&&(H=V.id,Ls=!0),Ct.needsLights){let Ae=MM(b.state.lightProbeGridArray,G);Ct.lightProbeGrid!==Ae&&(Ct.lightProbeGrid=Ae,Ls=!0)}if(Gi||K!==w){S.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(F,"projectionMatrix",w.projectionMatrix),Se.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ds=Se.map.cameraPosition;Ds!==void 0&&Ds.setValue(F,ve.setFromMatrixPosition(w.matrixWorld)),I.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Se.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Ls=!0,jr=!0)}if(Ct.needsLights&&(In.state.sunShadowMap.length>0&&Se.setValue(F,"sunShadowMap",In.state.sunShadowMap,$),In.state.directionalShadowMap.length>0&&Se.setValue(F,"directionalShadowMap",In.state.directionalShadowMap,$),In.state.spotShadowMap.length>0&&Se.setValue(F,"spotShadowMap",In.state.spotShadowMap,$),In.state.pointShadowMap.length>0&&Se.setValue(F,"pointShadowMap",In.state.pointShadowMap,$)),G.isSkinnedMesh){Se.setOptional(F,G,"bindMatrix"),Se.setOptional(F,G,"bindMatrixInverse");let Ae=G.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),Se.setValue(F,"boneTexture",Ae.boneTexture,$))}G.isBatchedMesh&&(Se.setOptional(F,G,"batchingTexture"),Se.setValue(F,"batchingTexture",G._matricesTexture,$),Se.setOptional(F,G,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",G._indirectTexture,$),Se.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",G._colorsTexture,$));let Ns=j.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&U.update(G,j,oi),(Ls||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,Se.setValue(F,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(He.envMapIntensity.value=O.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=wR()),Ls){if(Se.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ct.needsLights&&EM(He,jr),Tt&&V.fog===!0&&Bt.refreshFogUniforms(He,Tt),Bt.refreshMaterialUniforms(He,V,q,z,b.state.transmissionRenderTarget[w.id]),Ct.needsLights&&Ct.lightProbeGrid){let Ae=Ct.lightProbeGrid;He.probesSH.value=Ae.texture,He.probesMin.value.copy(Ae.boundingBox.min),He.probesMax.value.copy(Ae.boundingBox.max),He.probesResolution.value.copy(Ae.resolution)}No.upload(F,Rm(Ct),He,$)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(No.upload(F,Rm(Ct),He,$),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Se.setValue(F,"center",G.center),Se.setValue(F,"modelViewMatrix",G.modelViewMatrix),Se.setValue(F,"normalMatrix",G.normalMatrix),Se.setValue(F,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Ae=V.uniformsGroups;for(let Ds=0,Zr=Ae.length;Ds<Zr;Ds++){let Pm=Ae[Ds];ot.update(Pm,oi),ot.bind(Pm,oi)}}return oi}function EM(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function wM(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,O,j){let V=Y.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Y.get(w.texture).__webglTexture=O,Y.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:j,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let j=Y.get(w);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,j=0){tt=w,Z=O,X=j;let V=null,G=!1,Tt=!1;if(w){let Et=Y.get(w);if(Et.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(F.FRAMEBUFFER,Et.__webglFramebuffer),W.copy(w.viewport),st.copy(w.scissor),ct=w.scissorTest,S.viewport(W),S.scissor(st),S.setScissorTest(ct),H=-1;return}else if(Et.__webglFramebuffer===void 0)$.setupRenderTarget(w);else if(Et.__hasExternalTextures)$.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(Et.__boundDepthTexture!==ie){if(ie!==null&&Y.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(w)}}let Nt=w.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let Ft=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[O])?V=Ft[O][j]:V=Ft[O],G=!0):w.samples>0&&$.useMultisampledRTT(w)===!1?V=Y.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[j]:V=Ft,W.copy(w.viewport),st.copy(w.scissor),ct=w.scissorTest}else W.copy(ut).multiplyScalar(q).floor(),st.copy(Lt).multiplyScalar(q).floor(),ct=ue;if(j!==0&&(V=D),S.bindFramebuffer(F.FRAMEBUFFER,V)&&S.drawBuffers(w,V),S.viewport(W),S.scissor(st),S.setScissorTest(ct),G){let Et=Y.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,j)}else if(Tt){let Et=O;for(let Nt=0;Nt<w.textures.length;Nt++){let Ft=Y.get(w.textures[Nt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Nt,Ft.__webglTexture,j,Et)}}else if(w!==null&&j!==0){let Et=Y.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,j)}H=-1};function Im(w){let O=Y.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=I.textureFormatReadable(w.format),O.__typeReadable=I.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,j,V,G,Tt,It,Et=0){if(!(w&&w.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){S.bindFramebuffer(F.FRAMEBUFFER,Nt);try{let Ft=w.textures[Et],ie=Ft.format,se=Ft.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let Dt=Im(Ft);if(Dt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-V&&j>=0&&j<=w.height-G&&F.readPixels(O,j,V,G,St.convert(ie),St.convert(se),Tt)}finally{let Ft=tt!==null?Y.get(tt).__webglFramebuffer:null;S.bindFramebuffer(F.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,O,j,V,G,Tt,It,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt)if(O>=0&&O<=w.width-V&&j>=0&&j<=w.height-G){S.bindFramebuffer(F.FRAMEBUFFER,Nt);let Ft=w.textures[Et],ie=Ft.format,se=Ft.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let Dt=Im(Ft);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(O,j,V,G,St.convert(ie),St.convert(se),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Xe=tt!==null?Y.get(tt).__webglFramebuffer:null;S.bindFramebuffer(F.FRAMEBUFFER,Xe);let Ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await jg(F,Ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pe),F.deleteSync(Ce),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,j=0){let V=Math.pow(2,-j),G=Math.floor(w.image.width*V),Tt=Math.floor(w.image.height*V),It=O!==null?O.x:0,Et=O!==null?O.y:0;$.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,It,Et,G,Tt),S.unbindTexture()},this.copyTextureToTexture=function(w,O,j=null,V=null,G=0,Tt=0){let It,Et,Nt,Ft,ie,se,Dt,pe,Xe,Ce=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(j!==null)It=j.max.x-j.min.x,Et=j.max.y-j.min.y,Nt=j.isBox3?j.max.z-j.min.z:1,Ft=j.min.x,ie=j.min.y,se=j.isBox3?j.min.z:0;else{let He=Math.pow(2,-G);It=Math.floor(Ce.width*He),Et=Math.floor(Ce.height*He),w.isDataArrayTexture?Nt=Ce.depth:w.isData3DTexture?Nt=Math.floor(Ce.depth*He):Nt=1,Ft=0,ie=0,se=0}V!==null?(Dt=V.x,pe=V.y,Xe=V.z):(Dt=0,pe=0,Xe=0);let Me=St.convert(O.format),xn=St.convert(O.type),Ct;O.isData3DTexture?($.setTexture3D(O,0),Ct=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?($.setTexture2DArray(O,0),Ct=F.TEXTURE_2D_ARRAY):($.setTexture2D(O,0),Ct=F.TEXTURE_2D),S.activeTexture(F.TEXTURE0),S.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),S.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),S.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let In=S.getParameter(F.UNPACK_ROW_LENGTH),he=S.getParameter(F.UNPACK_IMAGE_HEIGHT),oi=S.getParameter(F.UNPACK_SKIP_PIXELS),Gi=S.getParameter(F.UNPACK_SKIP_ROWS),Ls=S.getParameter(F.UNPACK_SKIP_IMAGES);S.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),S.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),S.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),S.pixelStorei(F.UNPACK_SKIP_ROWS,ie),S.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let jr=w.isDataArrayTexture||w.isData3DTexture,Se=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let He=Y.get(w),Ns=Y.get(O),Ae=Y.get(He.__renderTarget),Ds=Y.get(Ns.__renderTarget);S.bindFramebuffer(F.READ_FRAMEBUFFER,Ae.__webglFramebuffer),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ds.__webglFramebuffer);for(let Zr=0;Zr<Nt;Zr++)jr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(w).__webglTexture,G,se+Zr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Y.get(O).__webglTexture,Tt,Xe+Zr)),F.blitFramebuffer(Ft,ie,It,Et,Dt,pe,It,Et,F.DEPTH_BUFFER_BIT,F.NEAREST);S.bindFramebuffer(F.READ_FRAMEBUFFER,null),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Y.has(w)){let He=Y.get(w),Ns=Y.get(O);S.bindFramebuffer(F.READ_FRAMEBUFFER,L),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ae=0;Ae<Nt;Ae++)jr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,G,se+Ae):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,He.__webglTexture,G),Se?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ns.__webglTexture,Tt,Xe+Ae):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ns.__webglTexture,Tt),G!==0?F.blitFramebuffer(Ft,ie,It,Et,Dt,pe,It,Et,F.COLOR_BUFFER_BIT,F.NEAREST):Se?F.copyTexSubImage3D(Ct,Tt,Dt,pe,Xe+Ae,Ft,ie,It,Et):F.copyTexSubImage2D(Ct,Tt,Dt,pe,Ft,ie,It,Et);S.bindFramebuffer(F.READ_FRAMEBUFFER,null),S.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Se?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ct,Tt,Dt,pe,Xe,It,Et,Nt,Me,xn,Ce.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,Tt,Dt,pe,Xe,It,Et,Nt,Me,Ce.data):F.texSubImage3D(Ct,Tt,Dt,pe,Xe,It,Et,Nt,Me,xn,Ce):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,Dt,pe,It,Et,Me,xn,Ce.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,Dt,pe,Ce.width,Ce.height,Me,Ce.data):F.texSubImage2D(F.TEXTURE_2D,Tt,Dt,pe,It,Et,Me,xn,Ce);S.pixelStorei(F.UNPACK_ROW_LENGTH,In),S.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he),S.pixelStorei(F.UNPACK_SKIP_PIXELS,oi),S.pixelStorei(F.UNPACK_SKIP_ROWS,Gi),S.pixelStorei(F.UNPACK_SKIP_IMAGES,Ls),Tt===0&&O.generateMipmaps&&F.generateMipmap(Ct),S.unbindTexture()},this.initRenderTarget=function(w){Y.get(w).__webglFramebuffer===void 0&&$.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?$.setTextureCube(w,0):w.isData3DTexture?$.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?$.setTexture2DArray(w,0):$.setTexture2D(w,0),S.unbindTexture()},this.resetState=function(){Z=0,X=0,tt=null,S.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ft=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),Zs=Object.freeze({flow:.22}),kn=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var Sr=(n,t)=>Object.freeze({size:n,offset:t}),hc=Object.freeze([{kind:"staghorn",sciName:"Acropora tortuosa",x:-1.6,z:-.55,scale:.95,tint:"blue",keepOut:.3,spread:Sr([.55,.3,.44],[.03,-.05,.04])},{kind:"staghorn",sciName:"Acropora yongei",x:0,z:-1.15,scale:.8,tint:"green",keepOut:.28,spread:Sr([.42,.26,.38],[-.02,-.06,.01])},{kind:"torch",sciName:"Euphyllia glabrescens",x:-1.76,z:.74,scale:.9,keepOut:.36,spread:Sr([.54,.31,.58],[.06,-.07,-.06])},{kind:"plate",sciName:"Montipora capricornis",x:1.82,z:.28,scale:.9,fromY:1.6,keepOut:.4,spread:Sr([.38,.17,.4],[.06,-.25,.07])},{kind:"brain",sciName:"Platygyra daedalea",x:1.32,z:1.5,scale:1,fromY:1,keepOut:.42,spread:Sr([.41,.15,.38],[0,-.28,0])},{kind:"toadstool",sciName:"Sarcophyton glaucum",x:-.22,z:-.38,scale:.72,keepOut:.3,spread:Sr([.38,.19,.37],[-.03,-.02,-.08])}]),R_=Object.freeze([{x:-1.05,z:.36,fromY:1.1,color:16740270},{x:.62,z:.5,fromY:1.1,color:5234826},{x:1.35,z:.55,fromY:1,color:16754234},{x:-.5,z:.98,fromY:1,color:5814527},{x:-1.62,z:.1,fromY:1,color:13204479}]),C_=Sr([.95,.27,.95],[0,-.17,0]),Ni=Object.freeze({y:4.2,z:-1.2,radius:.19,length:.34}),pn=Object.freeze({bottle:Object.freeze({x:1.15,z:1.2}),feeder:Object.freeze({x:-2,z:.5})});function Ks(n,t,e){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}var Mr=(n,t,e)=>n+(t-n)*e,pp=n=>n*n*(3-2*n);function xe(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),o=pp(n-i),a=pp(t-s),c=pp(e-r);return Mr(Mr(Mr(Ks(i,s,r),Ks(i+1,s,r),o),Mr(Ks(i,s+1,r),Ks(i+1,s+1,r),o),a),Mr(Mr(Ks(i,s,r+1),Ks(i+1,s,r+1),o),Mr(Ks(i,s+1,r+1),Ks(i+1,s+1,r+1),o),a),c)}var TR=[[-1.4,.55,-.35,.72,.75,.85],[-1.55,1.45,-.5,.52,.75,.6],[-.8,2.2,-.4,.95,.27,.68],[-1.6,2.5,-.55,.4,.52,.42],[1.05,.5,-.2,1,.62,.9],[1.15,1.15,-.25,.68,.42,.62],[0,.62,-1.15,.5,.6,.4],[-.35,.36,.95,.4,.24,.3],[-1.75,.4,.75,.36,.3,.36]];function AR(n,t,e){let i=9;for(let[s,r,o,a,c,l]of TR){let h=(n-s)/a,u=(t-r)/c,f=(e-o)/l,d=Math.hypot(h,u,f),m=Math.hypot(h/a,u/c,f/l),_=m>1e-6?d*(d-1)/m:-.3,p=Math.max(0,1-Math.abs(i-_)/.2);i=Math.min(i,_)-p*p*.05}return i}function RR(n,t,e){let i=AR(n,t,e);return i<.7&&(i+=(xe(n*1.9,t*2.1,e*1.9)-.5)*.36+(xe(n*4.6+9,t*4.6,e*4.6)-.5)*.18+(xe(n*11,t*11+3,e*11)-.5)*.06),i}var tu=(()=>{let s={x:-2.346,y:-.06,z:-1.9130000000000003},r=new Float32Array(3536*54),o=(a,c,l)=>a+68*(c+52*l);for(let a=0;a<54;a++)for(let c=0;c<52;c++)for(let l=0;l<68;l++)r[o(l,c,a)]=RR(s.x+l*.069,s.y+c*.069,s.z+a*.069);return{cell:.069,nx:68,ny:52,nz:54,origin:s,values:r,index:o}})();function Jt(n,t,e){let{cell:i,nx:s,ny:r,nz:o,origin:a,values:c,index:l}=tu,h=Math.min(Math.max((n-a.x)/i,0),s-1.01),u=Math.min(Math.max((t-a.y)/i,0),r-1.01),f=Math.min(Math.max((e-a.z)/i,0),o-1.01),d=h|0,m=u|0,_=f|0,p=h-d,g=u-m,x=f-_,T=l(d,m,_),M=s,E=s*r,b=(R,y,A)=>R+(y-R)*A;return b(b(b(c[T],c[T+1],p),b(c[T+M],c[T+M+1],p),g),b(b(c[T+E],c[T+E+1],p),b(c[T+E+M],c[T+E+M+1],p),g),x)}function Di(n,t,e,i){return i.set(Jt(n+.07,t,e)-Jt(n-.07,t,e),Jt(n,t+.07,e)-Jt(n,t-.07,e),Jt(n,t,e+.07)-Jt(n,t,e-.07)).normalize()}function cn(n,t){return .34+(xe(n*.8+3,1,t*.8)-.5)*.18+(xe(n*2.4,5,t*2.4)-.5)*.05}var CR=3;function qe(n,t,e=4){let i=cn(n,t),s=e;for(let r=0;r<80&&s>i;r++){let o=Jt(n,s,t);if(o<.012)return Math.max(IR(n,s,t),i);s-=Math.max(o*.7,.012)}return i}function IR(n,t,e){for(let i=0;i<CR;i++){let s=Jt(n,t,e);if(s>=0)break;t-=s}return t}var ni=(()=>{let e=qe(1.12,-.12);return Object.freeze({x:1.12,z:-.12,y:e,crownY:e+.5})})();var dt=Math.PI*2,At=(n,t,e)=>Math.min(Math.max(n,t),e),je=n=>At(n,0,1),at=(n,t,e)=>n+(t-n)*e,br=(n,t,e)=>Math.sqrt(n*n+t*t+e*e);function lt(n,t,e){let i=je((e-n)/(t-n));return i*i*(3-2*i)}var Qt=(n,t)=>1-Math.exp(-n*t),Er=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2;function mp(n,t="seed"){let e=()=>{n[t]=n[t]+1831565813|0;let i=n[t];return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,s)=>i+e()*(s-i),pick:i=>i[Math.floor(e()*i.length)],chance:i=>e()<i}}function ln(n){return mp({seed:n})}var PR=`
  vec2 reflectance(float r, float dotNV) {
    float lost = r * (0.425 + r * (-0.563 + 0.216 * r)
      + dotNV * (-1.038 + r * (3.108 - 0.648 * r) + dotNV * (0.106 - 0.935 * r)));
    float bias = exp2(0.273 + r * (-4.818 - 1.182 * r)
      + dotNV * (-9.98 + r * (47.038 + r * (-78.735 + 37.954 * r))
      + dotNV * r * (-56.831 + 60.624 * r)));
    return vec2(1.0 - lost - bias, bias);
  }
`,LR="uniform sampler2D dfgLUT;",NR=/texture2D\( dfgLUT, vec2\( ([\w.]+), (\w+) \) \)\.rg/g;for(let n of["lights_physical_pars_fragment","lights_fragment_begin"])Kt[n]=Kt[n].replace(LR,PR).replace(NR,"reflectance($1, $2)");var DR=Array.from({length:5},(n,t)=>{let e=Math.sqrt((t+.5)/5),i=t*2.399963229728653;return`vec2(${(Math.cos(i)*e).toFixed(6)}, ${(Math.sin(i)*e).toFixed(6)})`});Kt.shadowmap_pars_fragment=Kt.shadowmap_pars_fragment.replace("float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;",`float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
    mat2 turn = mat2( cos( phi ), sin( phi ), - sin( phi ), cos( phi ) );`).replace(/vogelDiskSample\( (\d), 5, phi \)/g,(n,t)=>`turn * ${DR[t]}`);var wr={blending:ih,blendSrcAlpha:sh},eu=()=>new Mn({...wr,opacity:0,depthWrite:!1});function nu(n){let t=n.onBeforeCompile,e=n.customProgramCacheKey();return n.onBeforeCompile=(i,s)=>{t.call(n,i,s),i.vertexShader=`#undef USE_SHADOWMAP
${i.vertexShader}`,i.fragmentShader=`#undef USE_SHADOWMAP
${i.fragmentShader}`},n.customProgramCacheKey=()=>`${e}:shadowless`,n}function OR(){let{nx:n,ny:t,nz:e,values:i}=tu,s=Uint16Array.from(i,Ua.toHalfFloat),r=new xo(s,n,t,e);return r.format=Io,r.type=ti,r.minFilter=Be,r.magFilter=Be,r.unpackAlignment=1,r.needsUpdate=!0,r}var{cell:I_,nx:UR,ny:FR,nz:BR,origin:gp}=tu,P_={uRockField:{value:OR()},uRockOrigin:{value:new v(gp.x,gp.y,gp.z)},uRockSize:{value:new v(UR,FR,BR).multiplyScalar(I_)}},L_=`
  uniform highp sampler3D uRockField;
  uniform vec3 uRockOrigin, uRockSize;

  const float ROCK_SKIN = 0.006;
  const float FARTHEST = 0.08; // what is deeper in than this stays in: better hidden than torn

  float rockAt(vec3 p) {
    return texture(uRockField, (p - uRockOrigin + ${(I_/2).toFixed(5)}) / uRockSize).r;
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
`;var N_=`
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
`,D_=`
  // The slow push and pull of the current. Neighbours feel almost the same
  // value, so soft things sway together instead of each on its own.
  vec3 current(vec3 p, float t) {
    float a = sin(t * 0.31 + p.x * 0.9 + p.z * 0.6);
    float b = sin(t * 0.23 - p.z * 1.1 + p.x * 0.4 + 1.7);
    float c = sin(t * 0.47 + p.y * 0.8 + p.x * 0.3 + 4.1);
    return vec3(a + 0.35 * c, 0.25 * b * c, b + 0.35 * a) * uFlow;
  }
`;var Qi={uTime:{value:0},uLight:{value:1},uFlow:{value:Zs.flow},uLevel:{value:ft.waterLevel},uTankMin:{value:new v(-ft.halfWidth,0,-ft.halfDepth)},uTankMax:{value:new v(ft.halfWidth,ft.waterLevel,ft.halfDepth)},uScatter:{value:new Q(880294)}},uc=`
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

  ${N_}

  // Colour after its trip through water: red fades first, blue haze builds.
  vec3 seenThroughWater(vec3 color, vec3 point) {
    float path = waterPath(point);
    return color * exp(-path * vec3(0.060, 0.020, 0.012))
      + uScatter * uLight * (1.0 - exp(-path * 0.045));
  }

  ${D_}
`,zR=`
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
`,O_=`
  varying vec3 vWorld;
  varying float vFacingUp;
`,kR=(n,t)=>`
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
`,HR=`
  {
    float depth = max(uLevel - vWorld.y, 0.0);
    float ripple = caustics(vWorld.xz + vWorld.y * 0.25, uTime * 0.55);
    float exposed = smoothstep(-0.3, 0.6, vFacingUp) * smoothstep(0.0, 0.5, depth);
    reflectedLight.directDiffuse *=
      mix(1.0, 0.62 + ripple * 1.1, exposed) * exp(-depth * vec3(0.07, 0.025, 0.012));
  }
`;function Oo(n,t=n.length){let e=n.map(i=>new gt(...[i,0].flat()));for(;e.length<t;)e.push(new gt);return{uNoises:{value:e},uNoiseCount:{value:n.length}}}var VR=n=>`
  for (int i = 0; i < uNoiseCount; i++) {
    noises[i] = valueNoise((${n}) * uNoises[i].x + uNoises[i].y);
  }
`;function wn(n,t={}){let{key:e="",uniforms:i={},vertexHead:s="",vertexNormal:r="",vertex:o="",keepInsideTank:a=!1,keepOutOfRock:c=!1,fragmentHead:l="",noisesAt:h="",noiseRoom:u=1,albedo:f="",normal:d="",emissive:m=""}=t,_=h?`uniform vec2 uNoises[${u}]; uniform int uNoiseCount; float noises[${u}];`:"",p=h?VR(h):"";return n.onBeforeCompile=g=>{Object.assign(g.uniforms,Qi,c?P_:{},i);let x=c?L_:"";g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
${uc}${x}${O_}${s}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${r}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${o}`).replace("#include <project_vertex>",kR(a,c)),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
${uc}${zR}${O_}${_}${l}`).replace("#include <color_fragment>",`#include <color_fragment>
${p}${f}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${d}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${m}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${HR}`).replace("#include <opaque_fragment>",`outgoingLight = seenThroughWater(outgoingLight, vWorld);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`submerged:${e}:${a}:${c}`,n}var U_=`
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function GR(){let{halfWidth:n,halfDepth:t,waterLevel:e}=ft,i=new ze({side:Qe,transparent:!0,depthWrite:!1,uniforms:Qi,vertexShader:U_,fragmentShader:`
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
    `}),s=new Ht(new zn(1,1,1),i);return s.scale.set(n*2,e,t*2),s.position.y=e/2,s.renderOrder=-2,s}function WR(){let{halfWidth:n,halfDepth:t,waterLevel:e}=ft,i=new Ln(n*2,t*2).rotateX(-Math.PI/2),s=new ze({side:ke,transparent:!0,depthWrite:!1,uniforms:Qi,vertexShader:U_,fragmentShader:`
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
    `}),r=new Ht(i,s);return r.position.y=e,r.renderOrder=3,r}function XR(n=70){let{halfWidth:t,halfDepth:e,waterLevel:i}=ft,s=new Float32Array(n*3);for(let c=0;c<n;c++)s[c*3]=(Math.random()*2-1)*(t-.1),s[c*3+1]=Math.random()*(i-.3)+.2,s[c*3+2]=(Math.random()*2-1)*(e-.1);let r=new le;r.setAttribute("position",new be(s,3));let o=new ze({transparent:!0,depthWrite:!1,uniforms:Qi,vertexShader:`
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
    `}),a=new ka(r,o);return a.frustumCulled=!1,a.renderOrder=2,a}function F_(n){return n.add(GR(),WR(),XR()),{setTime(t){Qi.uTime.value=t},update(t){Qi.uTime.value+=t}}}var _p=`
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
`,fc=[],z_=6;function Ze({glsl:n,noises:t={},declarations:e="",uniforms:i={},instanced:s=!1}){let r={id:fc.length,glsl:n,noises:t,declarations:e,uniforms:i,instanced:s};return fc.push(r),r}var B_=n=>fc.map(t=>`#if${t.instanced?"":"n"}def INSTANCED_SURFACE
${n(t)}
#endif
`).join(""),YR=n=>Object.keys(n).map((t,e)=>`float ${t} = noises[${e}];`).join(" "),qR=()=>({key:`surfaces-${fc.length}`,vertexHead:`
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
    ${B_(({declarations:n})=>n)}
  `,noisesAt:"vWorld",noiseRoom:z_,albedo:`
    float glow = vGlow;
    float relief = 0.0;
    ${B_(({id:n,noises:t,glsl:e})=>`if (uSurface == ${n}) {
${YR(t)}
${e}
}`)}
  `,normal:`
    normal = bumpNormal(normal, -vViewPosition, relief);
  `,emissive:`
    totalEmissiveRadiance += fluorescence(diffuseColor.rgb, glow * uFluorescence);
  `});function Ke(n,{fluorescence:t=.3,roughness:e=.8}={}){let i=new hi({vertexColors:!0,roughness:e,side:n.instanced?ke:qi});return n.instanced&&(i.defines.INSTANCED_SURFACE=""),wn(i,{...qR(),uniforms:{...Object.assign({},...fc.map(({uniforms:s})=>s)),...Oo(Object.values(n.noises),z_),uSurface:{value:n.id},uFluorescence:{value:t}}})}function xp(n){let{count:t}=n.attributes.position;for(let[e,i]of[["glow",1],["uv",2]])n.attributes[e]||n.setAttribute(e,new be(new Float32Array(t*i),i))}function Uo(n,t){let{count:e}=n.attributes.position,i=new Q(t).toArray(),s=Float32Array.from({length:e*3},(r,o)=>i[o%3]);n.setAttribute("color",new be(s,3))}var vp=.46,dc=270,yp={radius:.9,height:.42},jR=2.39996,iu={column:11035738,stalk:10704463,bulb:15622013,tip:16762575};function ZR(){let n=new li(1,1,1,8,13,!0);n.translate(0,.5,0);let t=n.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,1-(1-t.getY(e))**1.8);return n}var KR=`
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
`,$R=`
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
`,JR=`
  vec3 flesh = mix(uStalk, uBulbColor, smoothstep(0.4, 0.8, vAlong));
  flesh = mix(flesh, uTipColor, smoothstep(0.91, 0.98, vAlong));
  // The pale band that rings a bubble tip.
  flesh = mix(flesh, vec3(1.0, 0.93, 0.9), smoothstep(0.035, 0.0, abs(vAlong - 0.83)) * 0.45 * vBulb);
  flesh *= 0.82 + 0.36 * valueNoise(vWorld * 38.0);
  diffuseColor.rgb = flesh;
`,QR=`
  float edge = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.0);
  totalEmissiveRadiance += diffuseColor.rgb * (0.1 + 0.16 * vAlong + 0.22 * edge) * uLight;
`;function t2(n){let t=ln(7),e=new dn(ZR(),wn(new $n({roughness:.4,clearcoat:.25}),{key:"anemone-tentacle",uniforms:n,keepInsideTank:!0,vertexHead:KR,vertex:$R,fragmentHead:`
        uniform vec3 uStalk, uBulbColor, uTipColor;
        varying float vAlong;
        varying float vBulb;
      `,albedo:JR,emissive:QR}),dc),i=new Float32Array(dc),s=new Float32Array(dc),r=new wt,o=new kt,a=new v,c=new v,l=new v,h=new v(0,1,0);for(let u=0;u<dc;u++){let f=Math.sqrt((u+.5)/dc),d=vp*(.16+.84*f),m=u*jR;a.set(Math.cos(m)*d,.03-.07*f*f,Math.sin(m)*d),c.set(Math.cos(m)*f*1.1,1.05-.6*f,Math.sin(m)*f*1.1).normalize(),o.setFromUnitVectors(h,c);let _=.36+.22*f+t.range(0,.14),p=t.range(.026,.034);l.set(p,_,p),e.setMatrixAt(u,r.compose(a,o,l)),i[u]=t.range(0,dt),s[u]=t.range(.55,1)}return e.geometry.setAttribute("aPhase",new Ci(i,1)),e.geometry.setAttribute("aBulb",new Ci(s,1)),e.frustumCulled=!1,e}function e2(){let n=new Ht(new ys(1,20,5,0,dt,0,Math.PI/2),eu());return n.material.shadowSide=ke,n.scale.set(yp.radius,yp.height,yp.radius),n.castShadow=!0,n}var n2=Ze({noises:{mottle:30},glsl:`
    // Fine pale lines radiate across the disc from the mouth.
    float rays = 0.5 + 0.5 * sin(atan(vPatch.y, vPatch.x) * 46.0);
    diffuseColor.rgb *= 0.85 + 0.3 * mottle;
    diffuseColor.rgb *= 1.0 + 0.15 * rays * vGlow;
    glow = 1.0;
  `});function i2(){let n=[[.2,-.34],[.2,-.12],[.27,-.03],[vp+.02,0],[vp,.035],[.25,.045],[.09,.03],[.06,.05],[.03,.045],[0,.025]].map(([o,a])=>new gt(o,a)),t=new pr(n,40);Uo(t,iu.column);let{position:e,uv:i}=t.attributes,s=new Float32Array(e.count);for(let o=0;o<e.count;o++)i.setXY(o,e.getX(o),e.getZ(o)),s[o]=lt(-.02,.02,e.getY(o));t.setAttribute("glow",new be(s,1));let r=new Ht(t,Ke(n2,{roughness:.5,fluorescence:.12}));return r.castShadow=!0,r.receiveShadow=!0,r}function k_(n){let t={uOpen:{value:1},uGuestA:{value:new ae(0,-9,0,.01)},uGuestB:{value:new ae(0,-9,0,.01)},uStalk:{value:new Q(iu.stalk)},uBulbColor:{value:new Q(iu.bulb)},uTipColor:{value:new Q(iu.tip)}},e=new ce;e.add(i2(),t2(t),e2()),e.position.set(ni.x,ni.y+.1,ni.z),n.add(e);let i=[t.uGuestA.value,t.uGuestB.value];return{object:e,named:{sciName:"Entacmaea quadricolor",position:new v(ni.x,ni.y+.4,ni.z),radius:.85},update(s,r){let o=t.uOpen;o.value+=(r.anemone.openness-o.value)*Qt(.6,s),e.scale.setScalar(.9+.1*o.value);let a=0;for(let c of r.animals){if(c.species!=="clown"||a>=i.length)continue;let{x:l,y:h,z:u}=c.view.position;i[a++].set(l,h,u,.12+c.length*.28)}}}}function V_(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=H_(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let m=H_(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function H_(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new be(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);a.setComponent(f+u,m,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function ts(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0}),e}var G_=`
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
`,s2=`
  {
    vec3 mirrored = mix(reflect(-geometryViewDir, geometryNormal), geometryNormal, pow2(material.roughness));
    radiance += roomLight(inverseTransformDirection(mirrored, viewMatrix), material.roughness) * uReflection;
    iblIrradiance += roomLight(inverseTransformDirection(geometryNormal, viewMatrix), 1.0) * PI * 1.4 * uReflection;
  }
`,W_=new Yi(new Uint8Array([255,255,255,255]),1,1);W_.needsUpdate=!0;function Tn({color:n=16777215,picture:t=W_,roughness:e,metalness:i=0,reflection:s=0,opacity:r=1}){let o=new hi({color:n,map:t,roughness:e,metalness:i,...r<1?{opacity:r,transparent:!0}:wr});return o.onBeforeCompile=a=>{a.uniforms.uReflection={value:s},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${G_}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${s2}`)},o.customProgramCacheKey=()=>"room",o}function X_(){return new ze({transparent:!0,depthWrite:!1,uniforms:{uReflection:{value:1.15}},vertexShader:`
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
      ${G_}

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
    `})}var r2=Object.freeze({lift:.95,shake:2.6,back:1.05}),pc=.4,Sp=(n,t)=>{let e=n.map(([s,r])=>new gt(s,r)),i=new Ht(new pr(e,48),t);return i.castShadow=!0,i.receiveShadow=!0,i};function o2(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i);let s="#17130f",r=()=>{n.beginPath(),n.ellipse(0,0,78,45,0,0,dt)};for(let[o,a]of[[s,1],["#f47a1c",.86]])n.fillStyle=o,n.beginPath(),n.moveTo(66,0),n.quadraticCurveTo(98,-44*a,118+4*a,-30*a),n.quadraticCurveTo(124+7*a,0,118+4*a,30*a),n.quadraticCurveTo(98,44*a,66,0),n.fill();n.fillStyle="#e4660f",n.beginPath(),n.moveTo(-34,-38),n.quadraticCurveTo(-8,-72,18,-48),n.quadraticCurveTo(38,-62,54,-28),n.lineTo(40,-10),n.lineTo(-34,-20),n.fill(),n.beginPath(),n.moveTo(-6,38),n.quadraticCurveTo(16,68,40,30),n.fill(),r(),n.fillStyle="#f98324",n.fill(),n.save(),r(),n.clip();for(let[o,a]of[[-42,15],[6,22],[58,13]])n.fillStyle=s,n.fillRect(o-a/2-4,-60,a+8,120),n.fillStyle="#ffffff",n.fillRect(o-a/2,-60,a,120);n.restore(),n.fillStyle=s,n.beginPath(),n.arc(-60,-8,6.5,0,dt),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(-62,-10,2.2,0,dt),n.fill(),n.restore()}function a2(){let n=ts(1024,400),t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,400);e.addColorStop(0,"#0a6a96"),e.addColorStop(1,"#084a70"),t.fillStyle=e,t.fillRect(0,0,1024,400),t.fillStyle="#0d7fa8";for(let r=0;r<=1024;r+=128)t.beginPath(),t.ellipse(r,404,96,70,0,0,dt),t.fill();t.strokeStyle="#ff8a5c",t.lineCap="round";for(let[r,o]of[[250,-1],[770,1]])for(let a=-2;a<=2;a++)t.lineWidth=12-Math.abs(a)*2,t.beginPath(),t.moveTo(r,385),t.quadraticCurveTo(r+a*14,320,r+a*34+o*8,262+Math.abs(a)*16),t.stroke();t.fillStyle="rgba(255, 255, 255, 0.35)";for(let[r,o,a]of[[398,150,9],[380,118,6],[650,190,8],[664,160,5],[140,170,8],[884,120,8]])t.beginPath(),t.arc(r,o,a,0,dt),t.fill();let i=["#e2553a","#e9a23b","#7aa83c","#b5652a"];for(let r=0;r<26;r++)t.fillStyle=i[r%i.length],t.beginPath(),t.ellipse(60+r*197%900,40+r*71%70,9,5,r,0,dt),t.fill();o2(t,512,215,1.3),t.fillStyle="#f3ead2",t.fillRect(0,0,1024,14),t.fillRect(0,386,1024,14);let s=new Kn(n);return s.colorSpace=De,s.anisotropy=8,s}function Y_(n,{home:t}){let e=new ce,i=Tn({color:15985362,roughness:.3,reflection:1}),s=Tn({color:14239754,roughness:.3,reflection:1}),r=Tn({color:7030054,roughness:1,reflection:0});e.add(Sp([[0,0],[.38,0],[.43,.03],[.44,.08],[.44,1.02],[.42,1.1],[.35,1.17],[.33,1.2],[.33,1.24]],i),Sp([[.37,1.19],[.375,1.21],[.375,1.33],[.36,1.35],[.2,1.35],[.2,1.33]],s));let o=new Ht(new li(.446,.446,.8,64,1,!0,Math.PI,dt),Tn({picture:a2(),roughness:.36,reflection:1}));o.position.y=.55,e.add(o);let a=new zn(.014,.11,.014).translate(0,1.27,.377),c=new Ht(V_(Array.from({length:36},(T,M)=>a.clone().rotateY(M/36*dt))),s),l=new Ht(new dr(.2,24).rotateX(-Math.PI/2),r);l.position.y=1.335;let h=new ce,u=Sp([[0,0],[.235,0],[.235,.03],[.22,.045],[0,.045]],s);u.position.x=-.24,h.position.set(.24,1.352,0),h.add(u),e.add(c,l,h);let f=new Ht(new li(.62,.62,1.75,12),new Mn({visible:!1}));f.position.y=.7,e.add(f);let d=-.2,m=new v(pn.bottle.x+1.12,ft.height+1.25,pn.bottle.z);e.position.copy(t),e.rotation.y=d,n.add(e);let _=-1,p=null,g=!1,x=0;return{object:e,hitTarget:f,mouth:new v(pn.bottle.x+.2,ft.height+.75,pn.bottle.z),get busy(){return _>=0},pour(T){_>=0||(_=0,g=!1,p=T)},refuse(){x=.5},update(T){if(x>0&&(x=Math.max(0,x-T),e.rotation.z=Math.sin(x*38)*.06*x*2),_<0)return;_+=T;let{lift:M,shake:E,back:b}=r2,R=Er(je(_/M)),y=Er(je((_-M-E)/b)),A=R*(1-y),C=Er(je((_-M*.55)/(M*.6)))*(1-Er(je((_-M-E+.1)/(b*.55)))),P=_>M&&_<M+E?Math.sin((_-M)*21):0;!g&&_>M-.05&&(g=!0,p?.()),e.position.lerpVectors(t,m,A),e.position.x+=Math.sin(A*Math.PI)*.55,e.position.y+=Math.max(0,Math.min(A*3,1)-A)*2.2+P*.07,e.rotation.set(0,d*(1-A),C*2.25+P*.07),h.rotation.z=-C*2.3,_>M+E+b&&(_=-1,e.position.copy(t),e.rotation.set(0,d,0),h.rotation.z=0)}}}var q_={type:"change"},bp={type:"start"},Z_={type:"end"},su=new xs,j_=new Zn,c2=Math.cos(70*jd.DEG2RAD),nn=new v,Hn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mp=1e-6,ru=class extends Ka{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xs.ROTATE,MIDDLE:Xs.DOLLY,RIGHT:Xs.PAN},this.touches={ONE:Ys.ROTATE,TWO:Ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new kt,this._lastTargetPosition=new v,this._quat=new kt().setFromUnitVectors(t.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wo,this._sphericalDelta=new wo,this._scale=1,this._panOffset=new v,this._rotateStart=new gt,this._rotateEnd=new gt,this._rotateDelta=new gt,this._panStart=new gt,this._panEnd=new gt,this._panDelta=new gt,this._dollyStart=new gt,this._dollyEnd=new gt,this._dollyDelta=new gt,this._dollyDirection=new v,this._mouse=new gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=h2.bind(this),this._onPointerDown=l2.bind(this),this._onPointerUp=u2.bind(this),this._onContextMenu=x2.bind(this),this._onMouseWheel=p2.bind(this),this._onKeyDown=m2.bind(this),this._onTouchStart=g2.bind(this),this._onTouchMove=_2.bind(this),this._onMouseDown=f2.bind(this),this._onMouseMove=d2.bind(this),this._interceptControlDown=y2.bind(this),this._interceptControlUp=v2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(q_),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;nn.copy(e).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Hn:i>Math.PI&&(i-=Hn),s<-Math.PI?s+=Hn:s>Math.PI&&(s-=Hn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=nn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new v(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new v(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(su.origin.copy(this.object.position),su.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(su.direction))<c2?this.object.lookAt(this.target):(j_.setFromNormalAndCoplanarPoint(this.object.up,this.target),su.intersectPlane(j_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mp||this._lastTargetPosition.distanceToSquared(this.target)>Mp?(this.dispatchEvent(q_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Hn/60*this.autoRotateSpeed*t:Hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){nn.setFromMatrixColumn(e,0),nn.multiplyScalar(-t),this._panOffset.add(nn)}_panUp(t,e){this.screenSpacePanning===!0?nn.setFromMatrixColumn(e,1):(nn.setFromMatrixColumn(e,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(t),this._panOffset.add(nn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new gt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function l2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function h2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function u2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Z_),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function f2(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ye.DOLLY;break;case Xs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}break;case Xs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(bp)}function d2(n){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function p2(n){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(n.preventDefault(),this.dispatchEvent(bp),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Z_))}function m2(n){this.enabled!==!1&&this._handleKeyDown(n)}function g2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ys.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ye.TOUCH_ROTATE;break;case Ys.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ye.TOUCH_DOLLY_PAN;break;case Ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(bp)}function _2(n){switch(this._trackPointer(n),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ye.NONE}}function x2(n){this.enabled!==!1&&n.preventDefault()}function y2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function v2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var S2=n=>n*Math.PI/180,Ep={target:[.38,3.3,0],from:[.5,4.6]},M2={target:[.45,3.05,0],from:[1.6,4.3]},wp=Object.freeze({wide:au({narrowest:1,size:[2e3,908],...M2,distance:12,slope:ou(38)}),square:au({narrowest:4/5,size:[1598,1600],...Ep,distance:10.8,slope:ou(44)}),card:au({narrowest:5/8,size:[1120,1800],...Ep,distance:12.36,slope:ou(44)*.72/(1120/1800)}),tall:au({narrowest:0,size:[900,2140],...Ep,distance:17.8,slope:ou(44)*.5/(900/2140)})});function ou(n){return Math.tan(S2(n)/2)}function au({narrowest:n,size:t,from:e,distance:i,target:s,slope:r}){let o=[...e,i];return Object.freeze({narrowest:n,size:t,aspect:t[0]/t[1],position:o,target:s,slope:r})}function b2(n){return Object.keys(wp).find(t=>n>=wp[t].narrowest)}function Tp(n,t=b2(n)){let{position:e,target:i,slope:s,aspect:r}=wp[t];return{position:e,target:i,slope:n>r?s*r/n:s}}var E2=1.4,w2=.05,T2=2,K_=13,A2=.03,R2=.1,C2=120,I2=.1,$_=.15,J_=.55,Ap=.12,P2=.25,L2=new v(-ft.halfWidth+.2,.3,-ft.halfDepth+.2),N2=new v(ft.halfWidth+.9,ft.waterLevel,ft.halfDepth-.2),D2=new v;function Q_(n,t){let e=new Sn(38,1,.04,90),i=new ru(e,n);Object.assign(i,{enableDamping:!0,dampingFactor:.07,minDistance:.7,maxDistance:24,minPolarAngle:.5,maxPolarAngle:1.62,panSpeed:.6,rotateSpeed:.55,zoomSpeed:.8});let s=1,r=!1,o={frames:0,seconds:0},a=null,c=null;function l(){let{position:b,target:R}=Tp(e.aspect);return{position:new v(...b),target:new v(...R)}}function h(){let b=n.clientWidth,R=n.clientHeight;if(r=!1,!b||!R)return;let y=Math.min(window.devicePixelRatio||1,T2)*s;n.width===Math.floor(b*y)&&n.height===Math.floor(R*y)||(t.setPixelRatio(y),t.setSize(b,R,!1));let C=f(),P=u();e.aspect=b/R,e.fov=Math.atan(Tp(e.aspect).slope)*360/Math.PI,e.updateProjectionMatrix(),P?d(l()):m(C/f())}function u(){let{position:b,target:R}=l();return e.position.distanceTo(b)+i.target.distanceTo(R)<w2}function f(){return Math.tan(e.fov*Math.PI/360)*Math.min(e.aspect,1)}function d({position:b,target:R}){c=null,e.position.copy(b),i.target.copy(R)}function m(b){e.position.sub(i.target).multiplyScalar(b).add(i.target),c&&Object.assign(c,l())}function _(){let{position:b,target:R}=l();c={progress:0,fromPosition:e.position.clone(),fromTarget:i.target.clone(),position:b,target:R}}function p(b){if(r&&h(),c){c.progress=Math.min(1,c.progress+b/E2);let R=1-(1-c.progress)**3;e.position.lerpVectors(c.fromPosition,c.position,R),i.target.lerpVectors(c.fromTarget,c.target,R),c.progress>=1&&(c=null)}i.target.clamp(L2,N2),g(e.position),i.update()}function g(b){if(b.y=Math.max(b.y,P2),!(Math.abs(b.x)<ft.halfWidth&&Math.abs(b.z)<ft.halfDepth)||b.y>ft.waterLevel)return;b.y=Math.max(b.y,cn(b.x,b.z)+Ap);let y=Jt(b.x,b.y,b.z);y<Ap&&b.addScaledVector(Di(b.x,b.y,b.z,D2),Ap-y)}function x(){t.setViewport(0,0,n.clientWidth,n.clientHeight)}function T(b){s=Math.min(Math.max(b,J_),1),h()}function M(b){b>K_&&T(Math.sqrt(K_/b))}function E(b){if(!o||b>R2||(o.frames++,o.seconds+=b,o.frames<C2))return;let R=o.seconds/o.frames;o={frames:0,seconds:0},a&&R>a*(1-I2)?(T(s+$_),o=null):R>A2&&s>J_?(a=R,T(s-$_)):a=null}return new ResizeObserver(()=>r=!0).observe(n),i.addEventListener("start",()=>c=null),h(),d(l()),i.update(),{camera:e,controls:i,update:p,goHome:_,fillCanvas:x,fitTo:M,watchFrameTime:E}}var O2={key:"chitin",vertexHead:`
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
  `};function mc({glass:n=!1,grain:t=220,mottle:e=.25,flecks:i=0,fleckColor:s=16777215,glow:r=.3}={}){let o=new $n({vertexColors:!0,roughness:.38,clearcoat:.8,clearcoatRoughness:.22,...n?{transparent:!0}:wr});return wn(o,{...O2,keepInsideTank:!0,keepOutOfRock:!0,uniforms:{...Oo([t,t*2.7,[t*1.6,17]]),uMottle:{value:e},uFlecks:{value:i},uFleckColor:{value:new Q(s)},uGlow:{value:r}}})}var U2=new Je,tx=new kt,ex=new v,Tr=new v,Fo=new v,nx=new wt;function ge(n,t=0,e=0,i=0){tx.setFromEuler(U2.set(t,e,i)),n.quaternion.multiplyQuaternions(n.userData.rest,tx)}function Oe(n,t){return .6*Math.sin(n+t*12.9898)+.4*Math.sin(n*1.618+t*78.233)}function ix(n,t,e,i){let s=n/t+i*3.7,r=Math.floor(s),o=.15+.6*Math.abs(Math.sin(r*91.7+i*47.3)),a=(s-r-o)*t/e;return a<=0||a>=1?0:Math.sin(a*Math.PI)**2}function cu(n,t,e,i){Tr.copy(i).normalize(),Fo.copy(e).addScaledVector(Tr,-e.dot(Tr)),Fo.lengthSq()<1e-8&&Fo.set(Tr.y,0,-Tr.x),Fo.normalize(),ex.crossVectors(Tr,Fo),nx.makeBasis(ex,Tr,Fo),n.quaternion.setFromRotationMatrix(nx),n.position.copy(t)}var sx=new v(1,0,0),Bo=new v,Ar=new v,lu=new v,Rp=new v,rx=new wt;function zo({upper:n,middle:t,lower:e},{lengths:i,wrist:s=[.15,1.2]}){let[r,o,a]=i,l=(r+(h=>Math.sqrt(o**2+a**2+2*o*a*Math.cos(h)))(s[0]))*.985;return{upper:n,middle:t,lower:e,upperLength:r,middleLength:o,lowerLength:a,wrist:s,longest:l,shortest:l*.12,stretch:0}}function ko(n,t,e){let{upper:i,middle:s,lower:r,upperLength:o,middleLength:a,lowerLength:c,wrist:l}=n;Bo.subVectors(t,i.position);let h=At(Bo.length(),n.shortest,n.longest);Bo.normalize(),n.stretch=(h-n.shortest)/(n.longest-n.shortest);let u=at(l[1],l[0],lt(0,1,n.stretch)),f=Math.sqrt(a**2+c**2+2*a*c*Math.cos(u)),d=Math.atan2(c*Math.sin(u),a+c*Math.cos(u)),m=(o**2+h**2-f**2)/(2*o*h),_=(o**2+f**2-h**2)/(2*o*f),p=Math.acos(At(m,-1,1)),g=Math.PI-Math.acos(At(_,-1,1));Ar.crossVectors(e,Bo),Ar.lengthSq()<1e-10&&Ar.set(1,0,0),Ar.normalize(),lu.crossVectors(Bo,Ar),Rp.copy(Bo).multiplyScalar(Math.cos(p)).addScaledVector(lu,Math.sin(p)),lu.crossVectors(Rp,Ar),rx.makeBasis(Ar,lu,Rp),i.quaternion.setFromRotationMatrix(rx),s.quaternion.setFromAxisAngle(sx,g-d),r.quaternion.setFromAxisAngle(sx,u)}var F2=[1,.72,.46],Cp=.003,gc=new v,hu=new v,Ip=new v,Rr=new v,Cr=new v,B2=new v;function Pp(n){let t=(n.y-cn(n.x,n.z))*.9;return Math.min(Jt(n.x,n.y,n.z),t)}function uu(n,t){let e=n.map(({home:h,hip:u,reach:f,neighbours:d})=>({home:h,hip:u,reach:f,neighbours:d,position:new v,lift:0,rest:new v,from:new v,to:new v,swing:-1,duration:0,strain:0})),i=0,s=null,r=(h,u,f)=>{let d=t.reachUp+t.reachDown,m=!1;for(let _ of F2)if(Cr.lerpVectors(Ip,h,_).addScaledVector(Rr,t.reachUp),!(Pp(Cr)<=0)){m=!0;for(let p=0;p<d;){let g=Pp(Cr);if(g<Cp)break;let x=Math.max(g*.8,Cp*.5);Cr.addScaledVector(Rr,-x),p+=x}if(Pp(Cr)<Cp&&Cr.distanceTo(u)<f*.96){h.copy(Cr);return}}h.lerpVectors(Ip,h,.3),m&&h.addScaledVector(Rr,-t.reachDown*.5)},o=(h,u,f)=>B2.copy(h.hip).applyMatrix4(s).addScaledVector(gc,f*u),a=h=>h.neighbours.every(u=>e[u].swing<0);function c(h,u){let f=t.stride/t.swing[1];h.duration=At(.42*t.stride/Math.max(u,1e-4),t.swing[0],t.swing[1]);let d=u*h.duration+t.stride*.45*je(u/f);h.from.copy(h.position),h.to.copy(h.rest).addScaledVector(gc,d),r(h.to,o(h,h.duration,u),h.reach),h.swing=0}let l=h=>{s=h,Ip.setFromMatrixPosition(h),Rr.setFromMatrixColumn(h,1).normalize()};return{feet:e,gait:t,airborne:0,plantAll(h){l(h),gc.set(0,0,0);for(let u of e)u.position.copy(u.home).applyMatrix4(h),r(u.position,o(u,0,0),u.reach),u.swing=-1,u.lift=0},update(h,u,f){l(h);let d=u.length();gc.copy(u),d>1e-5&&gc.divideScalar(d),i=d<t.stride*.2?i+f:0;let m=0;for(let p of e)p.rest.copy(p.home).applyMatrix4(h),p.swing>=0&&(p.swing+=f/p.duration,p.swing>=1?(p.position.copy(p.to),p.swing=-1,p.lift=0):(p.lift=Math.sin(p.swing*Math.PI),p.position.lerpVectors(p.from,p.to,lt(0,1,p.swing)).addScaledVector(Rr,t.lift*p.lift))),m+=p.lift,hu.subVectors(p.position,p.rest),hu.addScaledVector(Rr,-hu.dot(Rr)),p.strain=hu.length(),p.position.distanceTo(o(p,0,0))>p.reach&&(p.strain+=t.stride);this.airborne=m/e.length;let _=t.stride*(i>.6?.2:.5);for(;;){let p=null;for(let g of e)g.swing>=0||g.strain<_||p&&p.strain>=g.strain||a(g)&&(p=g);if(!p)break;c(p,d)}}}}var z2=18,k2=5,H2=.35,ox=1.3,V2=2.5;function ax(n){let t=[n[0]];for(;t.length<Math.min(z2,n.length);){let e=null,i=-1;for(let s of n){let r=Math.min(...t.map(o=>o.distanceToSquared(s)));r<=i||(i=r,e=s)}t.push(e)}return t}function cx(){let n=new kt,t=new kt,e=new kt,i=new kt,s=new kt,r=new v,o=new v,a=new v,c=new v,l=new v,h=new v;function u(f,d,m){let _=0;i.multiplyQuaternions(n,f.quaternion);for(let p of d){r.copy(p).applyQuaternion(i),o.copy(r).add(f.position).applyMatrix4(m);let g=-Jt(o.x,o.y,o.z);g<=_||(_=g,a.copy(r),c.copy(o))}return _}return function(d,m,_,p){n.slerp(t,Qt(V2,p)),s.setFromRotationMatrix(_).invert();for(let g=0;g<k2;g++){let x=u(d,m,_);if(x===0)break;Di(c.x,c.y,c.z,l).applyQuaternion(s);let T=h.crossVectors(a,l).length();if(T<1e-4)break;e.setFromAxisAngle(h.divideScalar(T),Math.min(x/T,H2)),n.premultiply(e);let M=n.angleTo(t);M>ox&&n.slerp(t,1-ox/M)}d.quaternion.premultiply(n)}}var Ho=0,_c=1;function mn(n,t=0,e=1){let i=[];for(let s=0;s<=n;s++)i.push(at(t,e,s/n));return i}function $e(n){return mn(n,0,dt).slice(0,n)}function Nn(n){return t=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++){let[i,s]=n[e];if(t>i)continue;let[r,o]=n[e-1],a=(t-r)/(i-r);return at(o,s,a*a*(3-2*a))}return n[n.length-1][1]}}function $s(n,t,e){let i=Math.abs(n-t)/e;return i>=1?0:(1-i*i)**2}function fu(){let n=[],t=[],e=[],i=[],s=[],r=[],o=[],a=[[],[]],c=new wt,l=new wt().makeScale(-1,1,1),h=new v,u=new v,f=new gt,d=new Q,m=new v,_=new v,p=new v,g={bone:null,next:null,blend:0};function x(b,R=[0,0,0],y=[0,0,0]){let A=new So;return A.position.fromArray(R),A.rotation.fromArray(y),A.userData.rest=A.quaternion.clone(),A.userData.index=n.length,n.push(A),b&&b.add(A),A}function T(b,R){let{stations:y,angles:A,section:C,paint:P}=R,{spine:N,frame:D,skin:L,glass:B=!1,thin:Z=!1,mirror:X=!1}=R;b.updateWorldMatrix(!0,!1),c.copy(b.matrixWorld),X&&c.multiply(l),D&&c.multiply(D);let tt=t.length/3,H=A.length;for(let st of y){N?N(st,h.set(0,0,0)):h.set(0,0,st),g.bone=b,g.next=null,g.blend=0,L&&L(st,g);for(let ct of A){C(st,ct,f.set(0,0)),u.set(h.x+f.x,h.y+f.y,h.z).applyMatrix4(c),t.push(u.x,u.y,u.z),e.push(0,0,0);let Ut=P(st,ct,d.setRGB(1,1,1))??1;i.push(d.r,d.g,d.b,Ut),Z?(p.copy(h).applyMatrix4(c),s.push(u.x-p.x,u.y-p.y,u.z-p.z)):s.push(0,0,0);let it=g.next?g.next.userData.index:0;r.push(g.bone.userData.index,it,0,0),o.push(1-g.blend,g.blend,0,0)}}let K=a[B?_c:Ho],W=K.length;for(let st=0;st<y.length-1;st++)for(let ct=0;ct<H;ct++){let Ut=tt+st*H+ct,it=Ut+H,rt=tt+st*H+(ct+1)%H,z=rt+H;X?K.push(Ut,rt,it,it,rt,z):K.push(Ut,it,rt,it,z,rt)}M(K,W,tt,y.length*H)}function M(b,R,y,A){for(let C=R;C<b.length;C+=3){p.fromArray(t,b[C]*3),m.fromArray(t,b[C+1]*3).sub(p),_.fromArray(t,b[C+2]*3).sub(p),m.cross(_);for(let P=0;P<3;P++){let N=b[C+P]*3;e[N]+=m.x,e[N+1]+=m.y,e[N+2]+=m.z}}for(let C=y;C<y+A;C++)p.fromArray(e,C*3),p.lengthSq()<1e-20&&p.set(0,1,0),p.normalize().toArray(e,C*3)}function E(b,R){let y=new le;y.setAttribute("position",new Wt(t,3)),y.setAttribute("normal",new Wt(e,3)),y.setAttribute("color",new Wt(i,4)),y.setAttribute("thinOffset",new Wt(s,3)),y.setAttribute("skinIndex",new fr(r,4)),y.setAttribute("skinWeight",new Wt(o,4));let A=R&&a[_c].length>0;y.setIndex(A?a[Ho].concat(a[_c]):a[Ho]),A&&(y.addGroup(0,a[Ho].length,Ho),y.addGroup(a[Ho].length,a[_c].length,_c));let C=new Ba(y,A?[b,R]:b);return n[0].updateMatrixWorld(!0),C.bind(new za(n)),C.frustumCulled=!1,C.castShadow=!0,C.receiveShadow=!0,C}return{bone:x,tube:T,build:E}}function du(n,t,e,i,{wrap:s=!1,flipped:r=!1}={}){let o=new ImageData(t,e),a=new Uint32Array(o.data.buffer),c=r?i:-i,l=t-1;for(let h=0;h<e;h++){let u=h*t,f=Math.max(h-1,0)*t,d=Math.min(h+1,e-1)*t;for(let m=0;m<t;m++){let _=u+(m>0?m-1:s?l:0),p=u+(m<l?m+1:s?0:l),g=(n[_]-n[p])*i,x=(n[d+m]-n[f+m])*c,T=127.5/Math.sqrt(g*g+x*x+1);a[u+m]=4278190080|T+127.5<<16|x*T+127.5<<8|g*T+127.5}}return o}var Ne=512,Ue=512,ii=.9,Vn=(n,t)=>{let e=n>>16&255,i=n>>8&255,s=n&255;return`rgba(${e}, ${i}, ${s}, ${t})`};function G2(n){let t=ts(Ne,Ue),e=t.getContext("2d"),i=ln(n),s=r=>{for(let o of[-Ne,0,Ne])e.save(),e.translate(o,0),r(),e.restore()};return{canvas:t,random:i,wash(r,o){let a=e.createLinearGradient(0,0,0,Ue);a.addColorStop(0,Vn(r,1)),a.addColorStop(1,Vn(o,1)),e.fillStyle=a,e.fillRect(0,0,Ne,Ue)},clouds(r,{color:o,alpha:a,size:c,from:l=0,to:h=ii}){for(let u=0;u<r;u++){let f=i.next()*Ne,d=i.range(l,h)*Ue,m=i.range(c*.5,c);s(()=>{let _=e.createRadialGradient(f,d,0,f,d,m);_.addColorStop(0,Vn(o,a)),_.addColorStop(1,Vn(o,0)),e.fillStyle=_,e.fillRect(f-m,d-m,m*2,m*2)})}},spiralBand(r,o,{color:a,alpha:c,ragged:l=.004}){e.fillStyle=Vn(a,c);let h=4,u=()=>(i.next()-.5)*2*l*Ue,f=u(),d=u();for(let m=0;m<Ne;m+=h){f=at(f,u(),.5),d=at(d,u(),.5);let _=r*Ue+f;e.fillRect(m,_,h,o*Ue+d-_)}},marks(r,o,{color:a,alpha:c,length:l,thickness:h,offset:u=0,jitter:f=.25,gaps:d=0}){e.fillStyle=Vn(a,c);for(let m=0;m<o;m++){if(i.next()<d)continue;let _=(m+u+(i.next()-.5)*f)/o*Ne,p=r*Ue+(i.next()-.5)*h*.4,g=l*i.range(.7,1.2);s(()=>{e.beginPath(),e.ellipse(_,p,g/2,h/2,0,0,dt),e.fill()})}},flames(r,{color:o,alpha:a,from:c,to:l,width:h,slant:u,zigzag:f,gaps:d=0}){e.fillStyle=Vn(o,a);let m=9;for(let _=0;_<r;_++){if(i.next()<d)continue;let p=(_+i.range(-.2,.2))/r*Ne,g=[],x=[];for(let M=0;M<=m;M++){let E=M/m,b=at(c,l,E)*Ue,R=(M%2===0?-1:1)*f+i.range(-.3,.3)*f,y=p+u*E+R,A=h/2*i.range(.6,1.2)*Math.sin(at(.25,.9,E)*Math.PI);g.push([y-A,b]),x.push([y+A,b])}let T=[...g,...x.reverse()];s(()=>{e.beginPath(),e.moveTo(...T[0]);for(let M of T)e.lineTo(...M);e.closePath(),e.fill()})}},zigzag(r,o,{color:a,alpha:c,height:l,weight:h}){let u=Array.from({length:o*2},()=>i.range(.6,1.1));e.strokeStyle=Vn(a,c),e.lineWidth=h,e.lineJoin="round",s(()=>{e.beginPath();for(let f=0;f<=o*2;f++){let d=f%2?.5:-.5,m=f/(o*2)*Ne,_=(r+d*l*u[f%u.length])*Ue;f===0?e.moveTo(m,_):e.lineTo(m,_)}e.stroke()})},growthLines(r,{color:o,alpha:a}){for(let c=0;c<r;c++)e.fillStyle=Vn(o,a*i.range(.3,1)),e.fillRect(i.next()*Ne,0,i.range(.6,1.6),ii*Ue)},wornCrests(r,{color:o,alpha:a,width:c,from:l,to:h}){for(let u=0;u<r;u++){let f=u/r*Ne;s(()=>{let d=e.createLinearGradient(f-c,0,f+c,0);d.addColorStop(0,Vn(o,0)),d.addColorStop(.5,Vn(o,a*i.range(.6,1))),d.addColorStop(1,Vn(o,0)),e.fillStyle=d,e.fillRect(f-c,l*Ue,c*2,(h-l)*Ue)})}},flecks(r,{color:o,alpha:a,size:c=1.5,from:l=0,to:h=ii}){e.fillStyle=Vn(o,a);for(let u=0;u<r;u++){let f=i.range(.5,c);e.fillRect(i.next()*Ne,i.range(l,h)*Ue,f,f)}},shade(r,{width:o,alpha:a}){let c=r*Ue,l=o*Ue,h=e.createLinearGradient(0,c-l,0,c+l);h.addColorStop(0,"rgba(30, 18, 12, 0)"),h.addColorStop(.5,`rgba(30, 18, 12, ${a})`),h.addColorStop(1,"rgba(30, 18, 12, 0)"),e.fillStyle=h,e.fillRect(0,c-l,Ne,l*2)},plain(r){e.fillStyle=Vn(r,1),e.fillRect(0,ii*Ue,Ne,Ue)}}}var W2=[function(t,{upper:e,lower:i,ribCount:s}){t.wash(15327696,14208438),t.clouds(46,{color:9206370,alpha:.3,size:60}),t.clouds(20,{color:5193780,alpha:.26,size:34,from:e,to:i}),t.growthLines(110,{color:6048312,alpha:.16});let r=5;for(let o=0;o<r;o++){let a=at(e,i,(o+.5)/r),c={color:3350810,alpha:.85,length:11,thickness:5.5,gaps:.18};t.marks(a,s*2,{...c,offset:.5}),t.marks(a,s,{color:16512746,alpha:.7,length:9,thickness:7,jitter:.1})}for(let o=0;o<7;o++){let a=at(i+.02,ii-.04,o/6);t.marks(a,22,{color:3810844,alpha:.7,length:9,thickness:3.5,gaps:.25})}t.flecks(900,{color:4008994,alpha:.4}),t.shade(e,{width:.022,alpha:.5}),t.plain(15853786)},function(t,{upper:e,lower:i}){t.wash(15391170,14863796),t.clouds(30,{color:12881798,alpha:.22,size:70}),t.clouds(18,{color:8227406,alpha:.16,size:80});let s={color:8135732,from:e-.01,to:i+.01};t.flames(8,{...s,alpha:.82,width:40,slant:46,zigzag:7,gaps:.08}),t.flames(8,{...s,alpha:.5,width:16,slant:46,zigzag:9,gaps:.3}),t.flames(16,{color:9057088,alpha:.7,from:i+.01,to:ii-.06,width:15,slant:-30,zigzag:4,gaps:.15}),t.growthLines(90,{color:4992038,alpha:.12});let r=6;for(let o=0;o<r;o++){let a=at(e,i,(o+.5)/r);t.marks(a,40,{color:16314080,alpha:.42,length:7,thickness:6,jitter:.1})}t.flecks(600,{color:4860458,alpha:.3}),t.shade(e,{width:.02,alpha:.5}),t.shade(i,{width:.014,alpha:.25}),t.plain(15328991)},function(t,{upper:e,lower:i,ribCount:s}){t.wash(13809034,13017975),t.clouds(36,{color:10910798,alpha:.3,size:60});let r={color:6175522,alpha:.78,ragged:.006};t.spiralBand(e+.004,e+.034,r),t.spiralBand(at(e,i,.62),at(e,i,.86),r),t.spiralBand(i+.11,i+.17,{...r,alpha:.6});for(let o=0;o<22;o++){let a=at(e,ii-.03,o/21);t.spiralBand(a,a+.003,{color:5059104,alpha:.28,ragged:.001})}t.wornCrests(s,{color:15983558,alpha:.6,width:10,from:e,to:i+.12}),t.growthLines(80,{color:4861982,alpha:.13}),t.flecks(700,{color:4139548,alpha:.3}),t.shade(e,{width:.022,alpha:.55}),t.plain(15918800)},function(t,{upper:e}){t.wash(15186326,14457714),t.clouds(30,{color:13204046,alpha:.28,size:90}),t.clouds(24,{color:16047300,alpha:.3,size:70}),t.spiralBand(e-.01,e+.035,{color:16248029,alpha:.9,ragged:.005});let i=ii-.2-e;for(let s=0;s<3;s++){let r=e+i*(.24+s*.3);t.spiralBand(r-.03,r+.03,{color:16114380,alpha:.75,ragged:.006}),t.zigzag(r,26,{color:7289378,alpha:.8,height:.042,weight:3})}t.spiralBand(ii-.17,ii,{color:16183010,alpha:.9,ragged:.01}),t.growthLines(130,{color:8012840,alpha:.1}),t.shade(e,{width:.016,alpha:.4}),t.plain(16248804)}],X2=[{cords:5,baseCords:7,cordHeight:1,beads:.75,beadsPerTurn:26,growth:.1,strength:5},{cords:6,baseCords:9,cordHeight:.8,beads:.9,beadsPerTurn:40,growth:.1,strength:4.5},{cords:9,baseCords:8,cordHeight:.5,beads:.35,beadsPerTurn:12,growth:.16,strength:3.5},{cords:0,baseCords:0,cordHeight:0,beads:0,beadsPerTurn:0,growth:.1,strength:1.6}];function Y2(n,{upper:t,lower:e},i){let s=new Float32Array(Ne*Ue),r=new Float32Array(Ne);for(let c=0;c<Ne;c++)r[c]=i.next()<.12?i.next():0;let o=c=>.5+.5*Math.cos(c*dt),a=new Float32Array(Ne);for(let c=0;c<Ne;c++)a[c]=at(1,o(c/Ne*n.beadsPerTurn),n.beads);for(let c=0;c<Ue;c++){let l=c/Ue,h=lt(t-.01,t+.01,l)*lt(e+.01,e-.01,l),u=lt(e,e+.02,l)*lt(ii,ii-.04,l),f=o((l-t)/(e-t)*n.cords+.5)**1.5,d=o((l-e)/(ii-e)*n.baseCords)**1.5,m=(f*h+d*u*.7)*n.cordHeight,_=Math.max(h,u);for(let p=0;p<Ne;p++)s[c*Ne+p]=m*a[p]-r[p]*n.growth*_}return s}function q2(n,t){let e=ts(Ne,Ue);return e.getContext("2d").putImageData(du(n,Ne,Ue,t,{wrap:!0}),0,0),e}function lx(n,t){let e=new Kn(n);return e.colorSpace=t,e.wrapS=wi,e.wrapT=ci,e.flipY=!1,e.anisotropy=4,e}function hx(n,t,e){let i={upper:(e.axis-e.upper)/dt,lower:(e.axis-e.lower)/dt,ribCount:t.ribs?t.ribs.count:0},s=G2(101+n*37);W2[n](s,i);let r=X2[n],o=Y2(r,i,s.random),a=q2(o,r.strength);return{pigment:lx(s.canvas,De),relief:lx(a,Li)}}var px=[{name:"cerith",turns:9.4,growth:1.235,centre:{out:.085,down:.79},reach:{out:.112,down:.172},squareness:2.5,lean:-.1,spout:{toward:-1.95,length:.32,width:.3},ribs:{count:13,height:.05,sharpness:1.4},detail:[4,2,2,1],lip:{flare:.05,wall:.09,slant:.42,varix:0},size:1,rest:{roll:2.1}},{name:"top shell",turns:6.6,growth:1.55,centre:{out:.262,down:.735},reach:{out:.3,down:.215},squareness:3.6,lean:-.42,spout:null,ribs:{count:16,height:.035,sharpness:1},detail:[3,2,1],lip:{flare:.02,wall:.07,slant:.2,varix:0},size:.6,rest:{roll:2.6}},{name:"nassa",turns:6.6,growth:1.42,centre:{out:.138,down:.7},reach:{out:.2,down:.265},squareness:2.2,lean:-.06,spout:{toward:-1.9,length:.22,width:.26},ribs:{count:12,height:.085,sharpness:1.7},detail:[4,2,2,1],lip:{flare:.04,wall:.13,slant:.3,varix:.09},size:.66,rest:{roll:2.2}},{name:"moon snail",turns:3.9,growth:2.35,centre:{out:.25,down:.52},reach:{out:.36,down:.4},squareness:2.15,lean:.12,spout:null,ribs:null,detail:[44,30,20,14],lip:{flare:.015,wall:.06,slant:.34,varix:0},size:.52,rest:{roll:2.5}}],ux=.34,fx=3,Op=n=>Math.exp(-n*n);function mx(n,t){let e=(n-t)%dt;return e>Math.PI?e-dt:e<-Math.PI?e+dt:e}function Lp(n,t,e){let i=[];for(let s=0;s<=e;s++)i.push(at(n,t,s/e));return i}function Dp(n,t){let{reach:e,squareness:i,lean:s,spout:r}=n,o=Math.abs(Math.cos(t-s))/e.out,a=Math.abs(Math.sin(t-s))/e.down,c=(o**i+a**i)**(-1/i);return r?c*(1+r.length*Op(mx(t,r.toward)/r.width)):c}function j2(n){let{centre:t,growth:e}=n,i=.004,s=l=>{let h=Dp(n,l);return[t.out+h*Math.cos(l),-t.down+h*Math.sin(l)]},r=(l,h)=>{let u=l-t.out,f=h+t.down;return Math.hypot(u,f)<Dp(n,Math.atan2(f,u))},o=Math.PI/2;for(;o<Math.PI&&s(o)[0]>0;)o+=i;let a=o;for(;a>-Math.PI/2;a-=i){let[l,h]=s(a);if(!r(l*e,h*e))break}let c=a-i;for(;c>-Math.PI;c-=i){let[l,h]=s(c);if(r(l/e,h/e))break}return{axis:o,upper:a,lower:c}}function Z2(n,t){let{centre:e,growth:i,ribs:s,lip:r,reach:o}=n,a=(c,l)=>{if(!s)return 0;let h=(.5+.5*Math.cos(c*dt*s.count))**s.sharpness,u=lt(t.upper+.05,t.upper-.35,l)*lt(t.lower-.9,t.lower+.1,l);return s.height*h*u};return function(l,h,u,f){let d=Dp(n,h),m=lt(-.26,0,l),_=l+r.slant*m*(d*Math.sin(h)/o.down)*.16,p=i**_*(1+r.flare*lt(-.14,0,l)),g=r.varix*Op((l+.05)/.035),x=d*(1+(a(_,h)+g)*(1-u))*(1-r.wall*u),T=p*(e.out+x*Math.cos(h)),M=p*(-e.down+x*Math.sin(h)),E=_*dt;return f.set(T*Math.cos(E),M,T*Math.sin(E))}}function K2(){let n={position:[],normal:[],uv:[],color:[],age:[],index:[]},t=new v,e=new v,i=new v;function s(o,a,c,l=!1){let h=n.position.length/3,u={position:new v,normal:new v,uv:new gt,color:new Q,age:0};for(let d=0;d<o;d++)for(let m=0;m<a;m++)u.normal.set(0,0,0),c(d,m,u),n.position.push(u.position.x,u.position.y,u.position.z),n.normal.push(u.normal.x,u.normal.y,u.normal.z),n.uv.push(u.uv.x,u.uv.y),n.color.push(u.color.r,u.color.g,u.color.b),n.age.push(u.age);let f=(d,m)=>h+d*a+m;for(let d=0;d<o-1;d++)for(let m=0;m<a-1;m++)n.index.push(f(d,m),f(d+1,m),f(d,m+1)),n.index.push(f(d+1,m),f(d+1,m+1),f(d,m+1));l&&r(h,o*a,(o-1)*(a-1)*6)}function r(o,a,c){let{position:l,normal:h,index:u}=n;for(let f=u.length-c;f<u.length;f+=3){t.fromArray(l,u[f]*3),e.fromArray(l,u[f+1]*3).sub(t),i.fromArray(l,u[f+2]*3).sub(t),e.cross(i);for(let d=0;d<3;d++){let m=u[f+d]*3;h[m]+=e.x,h[m+1]+=e.y,h[m+2]+=e.z}}for(let f=o;f<o+a;f++)t.fromArray(h,f*3).normalize().toArray(h,f*3)}return{data:n,addGrid:s}}function $2(n){let{turns:t,ribs:e,detail:i}=n,s=[0];for(let r=0;r<t;r++){let o=i[Math.min(r,i.length-1)],a=e?o*e.count:o;for(let c=1;c<=a;c++){let l=-r-c/a;l>-t&&s.push(l)}}return s.push(-t),s.reverse()}function J2(n){let t=j2(n),e=Z2(n,t),{data:i,addGrid:s}=K2(),{turns:r,lip:o}=n,a=[t.axis,at(t.axis,t.upper,.55)],c=Lp(t.upper,t.lower,7),l=[...a,...c,t.lower-.45],h=Lp(t.lower-.45,t.axis-dt,15).slice(1),u=[...l,...h],f=$2(n),d=f.findIndex(X=>X>=-1),m=f.slice(0,d+1),_=f.slice(d),p=new v,g=new v,x=new v,T=new v,M=new Q(16777215),E=(X,tt,H)=>{e(X,tt,0,H.position);let K=.002;T.subVectors(e(X,tt+K,0,g),e(X,tt-K,0,p)),x.subVectors(e(X+K,tt,0,g),e(X-K,tt,0,p)),H.normal.crossVectors(T,x),H.normal.lengthSq()<1e-16&&H.normal.set(0,1,0),H.normal.normalize(),H.uv.set(X,(t.axis-tt)/dt),H.age=At(-X/r,0,1);let W=Op(mx(tt,t.upper)/.1);H.color.copy(M).multiplyScalar(1-.3*W)};s(m.length,l.length,(X,tt,H)=>{let K=X===0?t.axis:l[tt];E(m[X],K,H)}),s(_.length,u.length,(X,tt,H)=>{E(_[X],u[tt],H)});let b=.955,R=new Q(15984338),y=new Q(7030320),A=new Q(657158);s(fx+1,u.length,(X,tt,H)=>{let K=X/fx,W=.012*Math.sin(K*Math.PI);e(W,u[tt],K,H.position),H.uv.set(0,b),H.color.copy(R).lerp(y,K*.35),H.age=0},!0);let C=Lp(0,-ux,9);s(C.length+1,u.length,(X,tt,H)=>{let K=X===C.length,W=C[Math.min(X,C.length-1)];e(W,u[tt],K?1/o.wall:1,H.position);let st=-W/ux;H.uv.set(W,b),H.color.copy(R).lerp(y,lt(0,.25,st)),H.color.lerp(A,lt(.12,.8,st)),H.age=0},!0);let P=new le;P.setAttribute("position",new Wt(i.position,3)),P.setAttribute("normal",new Wt(i.normal,3)),P.setAttribute("uv",new Wt(i.uv,2)),P.setAttribute("color",new Wt(i.color,3)),P.setAttribute("age",new Wt(i.age,1)),P.setIndex(i.index),P.computeBoundingBox();let N=P.boundingBox,D=Math.max(N.max.y-N.min.y,N.max.x-N.min.x,N.max.z-N.min.z),L=n.size/D;P.scale(L,L,L),P.computeBoundingSphere();let B=e(0,0,1/o.wall,new v).multiplyScalar(L),Z=(n.reach.out+n.reach.down)/2*(1-o.wall)*L;return{geometry:P,seams:t,opening:B,openingRadius:Z}}var gx=[1,2.7,9,[.6,5],6],Q2={vertexHead:`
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
  `,noisesAt:"vShell * 7.0 + uShellSeed",noiseRoom:gx.length,albedo:`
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
  `};function t3(n,t,e){let{pigment:i,relief:s}=hx(t,n,e),r=new $n({map:i,normalMap:s,normalScale:new gt(1,1),vertexColors:!0,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});return wn(r,{key:"shell",uniforms:{uShellSeed:{value:t*13.7},...Oo(gx)},...Q2})}function e3(n,t){let e=n.attributes.position,i=[],s=new v;for(let f=0;f<e.count;f+=3){let d=new v().fromBufferAttribute(e,f);i.push(d),s.add(d)}s.divideScalar(i.length);let r=new v,o=f=>{let d=1/0;for(let m of i)d=Math.min(d,r.copy(m).applyQuaternion(f).y);return r.copy(s).applyQuaternion(f).y-d},a=t.clone(),c=new kt,l=new kt,h=[new v(1,0,0),new v(0,0,1)],u=o(a);for(let f=.2;f>.002;f*=.7)for(let d=0;d<4;d++)for(let m of h)for(let _ of[-1,1]){l.setFromAxisAngle(m,f*_),c.multiplyQuaternions(l,a);let p=o(c);p<u-1e-6&&(u=p,a.copy(c))}return{rotation:a,centre:s,height:u}}var Np=[];function _x(n){if(!Np[n]){let t=px[n],{geometry:e,seams:i,opening:s,openingRadius:r}=J2(t),o=t3(t,n,i),a=new kt().setFromAxisAngle(new v(0,0,1),t.rest.roll).multiply(new kt().setFromAxisAngle(new v(1,0,0),-Math.PI/2)),c=e3(e,a);Np[n]={geometry:e,material:o,opening:s,openingRadius:r,rest:c}}return Np[n]}function xx(n){let t=new Ht(n.geometry,n.material);return t.castShadow=!0,t.receiveShadow=!0,t}function yx(n,{length:t}){let e=_x(n),{rotation:i,centre:s,height:r}=e.rest,o=xx(e);o.quaternion.copy(i),o.scale.setScalar(t),o.position.copy(s).applyQuaternion(i).multiplyScalar(-t),o.position.y+=(r-.035*px[n].size)*t;let a=new ce;return a.add(o),a}var dx=new kt().setFromRotationMatrix(new wt().makeBasis(new v(-1,0,0),new v(0,0,-1),new v(0,-1,0)));function vx(n,{length:t}){let e=_x(n),i=xx(e);i.quaternion.copy(dx),i.scale.setScalar(t),i.position.copy(e.opening).applyQuaternion(dx).multiplyScalar(-t);let s=new ce;return s.add(i),s.userData.openingRadius=e.openingRadius*t,s}function pu(n,{curl:t,sweep:e,ripple:i,pace:s=1,seed:r}){let o=n.length-1;return{bones:n,update(a,c,l,h){let u=e*(.45+1.1*c),f=a*s*(1+.9*c);ge(n[0],u*Oe(f*.53,r),u*Oe(f*.41,r+5));let d=i*(.5+1.2*c);for(let m=1;m<=o;m++){let p=.35+.65*(m/o),g=m*.85;ge(n[m],t[0]+d*p*Math.sin(f*2.1-g+r*9)-h*p,t[1]+d*p*Math.sin(f*1.7-g+r*4)+l*p)}}}}var mu=new Q(1721284),Vo=new Q(925542),Js=new Q(15620634),Bp=new Q(15975482),Ex=new Q(1709072),wx=new Q(5657139),n3=new Q(11901043),Fp=new Q(15129796),i3=new Q(460552),xc={height:.17,ahead:.14},Sx={height:.12,ahead:.24},Mx={pitch:.3,yaw:.42},s3=.68,Up={distance:.36,pause:.34},r3=new v(0,0,1),o3=[[1,2],[0,3],[3,0],[2,1]];function ui(n,t,e){let{length:i,girth:s,paint:r,mirror:o,flat:a=.72,rise:c=0,rings:l=7,sides:h=8}=e;n.tube(t,{stations:mn(l,0,i),angles:$e(h),spine:(u,f)=>f.set(0,u*c,u),section:(u,f,d)=>{let m=s(u/i);d.set(Math.sin(f)*m*a,Math.cos(f)*m)},paint:(u,f,d)=>r(u/i,d,f),mirror:o})}function yc(n,t){t.copy(Vo).lerp(mu,lt(0,.3,n)),t.lerp(Bp,lt(.7,.74,n)*lt(.82,.78,n)),t.lerp(Js,lt(.79,.83,n)),t.lerp(Ex,.5*lt(.97,1,n))}var vc=n=>Nn([[0,n*.62],[.2,n*.9],[.75,n],[.93,n*.95],[1,n*.6]]);function a3(n,t,e){let i=Nn([[-.2,.01],[-.17,.045],[-.09,.062],[-.02,.068],[.03,.064],[.058,.052],[.07,.03],[.074,.002]]);n.tube(t,{stations:[-.2,-.17,-.13,-.09,-.05,-.02,.005,.03,.045,.058,.07,.074],angles:$e(14),spine:(r,o)=>o.set(0,0,r*e),section:(r,o,a)=>{let c=Math.cos(o),l=(c>0?.034:.028)*(i(r)/.068)**.6;a.set(Math.sin(o)*i(r),c*l).multiplyScalar(e)},paint:(r,o,a)=>{let c=.5+.5*Math.sin(r*260+Math.sin(o*3)*2.2);a.copy(wx).lerp(Fp,.38*c*lt(-.3,.6,Math.cos(o))),a.lerp(Vo,.35*lt(.03,.07,r)),a.lerp(n3,lt(-.015,-.05,r))}});let s=[];for(let r of[1,-1]){let o=n.bone(t,[r*.024*e,.02*e,.064*e],[-.85,r*.26,0]),a=.125,c=Nn([[0,.0135],[.3,.0105],[.78,.0105],[.88,.0135],[.96,.012],[1,.003]]);n.tube(o,{stations:[0,.15,.3,.55,.74,.8,.86,.9,.94,.975,1].map(l=>l*a*e),angles:$e(8),section:(l,h,u)=>{let f=c(l/(a*e))*e;u.set(Math.sin(h)*f,Math.cos(h)*f)},paint:(l,h,u)=>{let f=l/(a*e);u.copy(Vo).lerp(Js,.25*lt(.5,0,f)),u.lerp(Fp,$s(f,.77,.05)),f>.81&&u.copy(i3)},mirror:r<0}),s.push({bone:o,side:r})}return s}function c3(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=[.055,.05,.034].map(u=>u*e),a=n.bone(t,[s*.009*e,.006*e,.07*e],[-.55,s*.12,0]),c=n.bone(a,[0,0,o[0]],[1.05,0,0]),l=n.bone(c,[0,0,o[1]],[.25,0,0]),h=(u,f)=>f.copy(mu).lerp(Vo,.4*$s(u,0,.3));ui(n,a,{length:o[0],girth:u=>at(.0075,.006,u)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),ui(n,c,{length:o[1],girth:u=>at(.006,.0052,u)*e,paint:h,mirror:r,flat:1,rings:3,sides:6}),ui(n,l,{length:o[2],girth:u=>at(.0058,.0012,u**1.3)*e,paint:(u,f)=>f.copy(Js).lerp(Bp,.4*u),mirror:r,flat:1.5,rings:4,sides:6}),i.push({first:a,second:c,brush:l,side:s})}return i}function l3(n,t,e){let i=[];for(let s of[1,-1]){let r=s<0,o=.065*e,a=n.bone(t,[s*.047*e,.004*e,.056*e],[-.2,s*.55,0]);ui(n,a,{length:o,girth:f=>at(.0095,.0065,f)*e,paint:(f,d)=>d.copy(Vo).lerp(Js,lt(.5,1,f)),mirror:r,flat:1,rings:4,sides:6});let c=6,l=.3*e,h=l/c,u=[n.bone(a,[0,0,o],[-.25,s*.1,0])];for(let f=1;f<c;f++)u.push(n.bone(u[f-1],[0,0,h]));n.tube(u[0],{stations:mn(c*3,0,l),angles:$e(4),section:(f,d,m)=>{let _=at(.0052,.0012,(f/l)**.8)*e;m.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(f,d,m)=>{m.copy(Js).lerp(Bp,.35*(f/l))},skin:(f,d)=>{let m=Math.min(f/h,c-1e-6),_=Math.floor(m),p=m-_,g=p<.5?_-1:_+1;d.bone=u[_],g>=0&&g<c&&(d.next=u[g],d.blend=Math.abs(p-.5))},thin:!0,mirror:r}),i.push({stalk:a,bones:u,side:s})}return i}function h3(n,t,e){let i=[];for(let s of[1,-1]){let r=[.05,.045].map(l=>l*e),o=n.bone(t,[s*.017*e,-.02*e,.055*e],[.75,s*-.1,0]),a=n.bone(o,[0,0,r[0]],[-1.1,0,0]),c=(l,h)=>h.copy(wx).lerp(Js,.5*l);ui(n,o,{length:r[0],girth:l=>at(.0095,.0078,l)*e,paint:c,mirror:s<0,rings:3,sides:6}),ui(n,a,{length:r[1],girth:l=>at(.0078,.002,l**1.4)*e,paint:c,mirror:s<0,rings:3,sides:6}),i.push({base:o,end:a,side:s})}return i}function bx(n,t,e,i){let s=i<0,r=.1*e,o=.07*e,a=.135*e,c=.075*e,l=n.bone(t,[i*.048*e,-.022*e,.04*e]),h=n.bone(l,[0,0,r]),u=n.bone(h,[0,0,o]),f=n.bone(u,[-.011*e,0,c]);ui(n,l,{length:r,girth:p=>vc(.024)(p)*e,paint:yc,mirror:s}),ui(n,h,{length:o,girth:p=>vc(.026)(p)*e,paint:yc,mirror:s,flat:.85,rings:5});let d=(p,g)=>{g.copy(Vo).lerp(mu,.35),g.lerp(Js,lt(.78,.93,p)).lerp(Fp,lt(.93,1,p))},m=Nn([[0,.6],[.2,1],[.55,1],[.62,.55],[.9,.3],[1,.05]]);n.tube(u,{stations:mn(10,0,a),angles:$e(10),spine:(p,g)=>g.set(.012*e*lt(.5,.7,p/a),0,p),section:(p,g,x)=>{let T=p/a;x.set(Math.sin(g)*.024*m(T),Math.cos(g)*.021*m(T)**.7),x.multiplyScalar(e)},paint:(p,g,x)=>d(p/a,x),mirror:s});let _=a-c;return n.tube(f,{stations:mn(5,0,_),angles:$e(8),section:(p,g,x)=>{let T=p/_,M=at(.0125,.0015,T**1.3)*e;x.set(Math.sin(g)*M,Math.cos(g)*M*1.25)},paint:(p,g,x)=>d(at(.56,1,p/_),x),mirror:s}),{limb:zo({upper:l,middle:h,lower:u},{lengths:[r,o,a],wrist:[.3,1.5]}),finger:f,side:i,pole:new v(i*.7,.7,-.15).normalize()}}function u3(n,t,e){let i=[[.058,-.02,.022],[.062,-.02,-.022]],s=[[.25,0,xc.ahead+.3],[.34,0,xc.ahead+.02]],r=.14*e,o=.09*e,a=.11*e,c=.1*e,l=.5,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),u=a*Math.cos(h)+c*Math.cos(l-h),f=[];for(let d of[1,-1]){let m=d<0;i.forEach((_,p)=>{let g=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(g,[0,0,r]),T=n.bone(x,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);ui(n,g,{length:r,girth:E=>vc(.0235)(E)*e,paint:yc,mirror:m,flat:.6}),ui(n,x,{length:o,girth:E=>vc(.021)(E)*e,paint:yc,mirror:m,rings:5}),ui(n,T,{length:a*Math.cos(h),girth:E=>vc(.018)(E)*e,paint:yc,mirror:m,rise:Math.tan(h)}),ui(n,M,{length:c,girth:E=>at(.0135,.0012,E**.85)*e,paint:(E,b)=>{b.copy(mu).lerp(Js,$s(E,.5,.2)).lerp(Ex,lt(.78,.95,E))},mirror:m,rings:6}),f.push({limb:zo({upper:g,middle:x,lower:T},{lengths:[r,o,u],wrist:[.25,1.5]}),tip:M,side:d,hip:new v(d*_[0],_[1]+Sx.height,_[2]+Sx.ahead).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.25,1,p===0?.25:-.2).normalize(),folded:new v(d*(.03+p*.022),-.035,.1-p*.035).multiplyScalar(e)})})}return f}function f3(n,t){let e=n.children[0];e.updateMatrix();let i=e.geometry.attributes.position,s=[];for(let f=0;f<i.count;f+=3)s.push(new v().fromBufferAttribute(i,f).applyMatrix4(e.matrix));let r=new kt,o=new Je(0,0,0,"YXZ"),a=new v,c=f=>{r.setFromEuler(o.set(Mx.pitch,Mx.yaw,f));let d=1/0;for(let m of s)d=Math.min(d,a.copy(m).applyQuaternion(r).y);return-d},l=0,h=1.25;for(let f=0;f<12;f++){let d=(l+h)/2;c(d)>t?l=d:h=d}let u=c(h);return{hold:r.clone(),height:u,feelers:ax(s)}}function Tx({length:n}){let t=n,e=fu(),i=e.bone(null),s=e.bone(i),r=a3(e,s,t),o=c3(e,s,t),a=l3(e,s,t),c=h3(e,s,t),l=[bx(e,s,t,1),bx(e,s,t,-1)],h=u3(e,s,t),u=e.build(mc({grain:700,mottle:.3,flecks:.4,fleckColor:10468607,glow:.12})),f=new ce;i.add(f);let d=new ce;d.add(i,u);let m=a.map(({bones:it,side:rt},z)=>pu(it,{curl:[-.05,rt*.07],sweep:.3,ripple:.1,pace:1.3,seed:z*2.3+.7})),_=uu(h.map(({home:it,hip:rt,limb:z},q)=>({home:it,hip:rt,reach:z.longest,neighbours:o3[q]})),{stride:.2*t,lift:.055*t,swing:[.07,.2],reachUp:.14*t,reachDown:.1*t}),p=cx(),g=[],x={clock:0,started:!1,worn:-1,fit:null,tucked:0,wasTucked:!1,busy:0,walked:0,drag:0,rise:0,roll:0},T=new v,M=new v,E=new wt,b=new wt,R=new wt,y=new kt,A=new kt,C=new kt,P=new Je,N=new v,D=new v,L=new v,B=new v,Z=new v,X=new v;function tt(it){if(x.worn>=0&&f.remove(g[x.worn].object),!g[it]){let rt=vx(it,{length:n});g[it]={object:rt,...f3(rt,xc.height*t)}}f.add(g[it].object),x.fit=g[it],x.worn=it}function H(){let it=Up.distance*t,rt=x.walked/it%1,z=Up.pause;return-(rt<z?rt:z*(1-rt)/(1-z))*it}function K(it,rt,z){let{fit:q,tucked:ht}=x,mt=1-ht,ut=0,Lt=0,ue=0;_.feet.forEach((fn,Re)=>{D.subVectors(fn.position,d.position);let Le=D.dot(it.up)-fn.lift*_.gait.lift;ut+=Le/4,Re<2?Lt+=Le/2:ue+=Le/2});let qt=Qt(8,rt);x.rise=at(x.rise,ut*.5*mt,qt),x.roll=at(x.roll,Math.atan2(Lt-ue,.6*t)*.5*mt,qt);let te=_.airborne,oe=Math.sin(x.walked*(dt/(Up.distance*t))*2);i.position.set(0,x.rise,0),ge(i,0,0,x.roll),x.drag=at(x.drag,je(z/(.5*t))*mt,Qt(6,rt)),P.set(.1*x.drag+.02*oe*x.drag,0,.07*oe*x.drag+.02*te),A.setFromEuler(P),f.quaternion.multiplyQuaternions(A,q.hold),f.position.set(0,q.height,(xc.ahead-.035*x.drag)*t),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),p(f,q.feelers,E,rt);let jt=q.object.userData.openingRadius,ve=lt(.08,.8,ht),We=-te*.012*t+.004*t*Oe(x.clock*1.1,2);N.set(0,1,0).applyQuaternion(f.quaternion),D.copy(f.position).addScaledVector(N,.7*jt),s.position.set(0,q.height-.55*jt+We,xc.ahead*t+jt).lerp(D,ve),ge(s,-.12+.03*oe*x.drag,0,.04*oe*x.drag),C.setFromUnitVectors(r3,N.negate()),s.quaternion.slerp(C,ve*.8),s.scale.setScalar(1-s3*ve),s.updateMatrix(),b.multiplyMatrices(E,s.matrix),R.copy(b).invert()}function W(){let it=lt(.12,.9,x.tucked);for(let rt=0;rt<h.length;rt++){let z=h[rt],q=_.feet[rt];D.copy(q.position).applyMatrix4(R).lerp(z.folded,it),ko(z.limb,D,z.pole),ge(z.tip,q.lift*.35+it*.5)}}function st(){let{clock:it,busy:rt,tucked:z}=x,q=-s.position.y-i.position.y,ht=lt(.2,.7,z);l.forEach((mt,ut)=>{let Lt=(it*.85+ut*.5)%1,ue=lt(0,.28,Lt)*(1-lt(.42,.7,Lt)),qt=Oe(it*.6,ut+4);D.set(mt.side*.075,q/t+.035+.012*Oe(it*1.2,ut),.2),D.multiplyScalar(t),L.set(mt.side*(.06+.03*qt),q/t+.004,.2+.04*qt),L.multiplyScalar(t),B.set(mt.side*.018,-.03,.085).multiplyScalar(t),D.lerp(B,rt*(1-ue)*lt(.55,.85,Lt)).lerp(L,rt*ue),Z.set(mt.side*-.012,-.03+ut*.012,.085).multiplyScalar(t),D.lerp(Z,ht),ko(mt.limb,D,mt.pole);let te=at(.3,lt(.3,.12,Lt)+lt(.85,1,Lt),rt);ge(mt.finger,0,-.55*te*(1-ht))});for(let mt of c){let ut=Math.sin(it*15+mt.side),Lt=.06*Oe(it*1.7,mt.side+12);ge(mt.base,Lt+rt*.2*ut),ge(mt.end,rt*.35*ut)}}function ct(it){let{clock:rt,tucked:z}=x,q=lt(.35,.8,z);for(let{bone:ht,side:mt}of r){let ut=.12*Oe(rt*.7,mt+30),Lt=mt*.14*Oe(rt*.5,mt+33);ge(ht,ut+q*1.15,Lt-mt*q*.2)}for(let{first:ht,second:mt,brush:ut,side:Lt}of o){let ue=ix(rt,.42,.13,Lt+1.5);ge(ht,.08*Oe(rt*1.3,Lt+40)+q*.6),ge(mt,.55*ue-q*.5),ge(ut,.7*ue+.12*Math.sin(rt*23+Lt))}y.copy(d.quaternion).invert(),D.copy(M).applyQuaternion(y).multiplyScalar(-.6/t),X.lerp(D,Qt(5,it)),a.forEach(({stalk:ht,side:mt},ut)=>{ge(ht,.1*Oe(rt*.9,ut+50)+q*.5,-mt*q*.5);let Lt=At(X.z,-.25,.25);m[ut].update(rt,.3*(1-q),mt*Lt*.5,Lt*.3-q*.12)})}function Ut(it,rt){x.clock+=rt,it.shell!==x.worn&&tt(it.shell),x.tucked=it.withdrawn;let z=1-x.tucked;cu(d,it.position,it.forward,it.up),d.position.addScaledVector(it.forward,H()*z),d.updateWorldMatrix(!0,!1);let q=T.distanceTo(d.position)>n*.8;M.subVectors(d.position,T).divideScalar(Math.max(rt,1e-4)),T.copy(d.position);let ht=q?0:M.length();x.walked+=it.velocity.length()*rt;let mt=x.wasTucked&&x.tucked<.55;!x.started||q||mt?(_.plantAll(d.matrixWorld),M.set(0,0,0),x.started=!0,x.wasTucked=!1):x.tucked<.55&&_.update(d.matrixWorld,M,rt),x.tucked>.8&&(x.wasTucked=!0),x.busy=at(x.busy,it.picking*z,Qt(6,rt)),K(it,rt,ht),W(),st(),ct(rt)}return{object:d,update:Ut}}var d3=.9,Px=.165,Vp=new Q(14262340),ns=new Q(15520410),Pr=new Q(12849691),vs=new Q(16184038),p3=new Q(16184038).multiplyScalar(1.5),Hp=new Q(7998742),m3=new Q(657673),g3=.15,_3=.88,Lx=(()=>{let n=[.11,.19,.38,.6,.82,.94,1.2,1.5,1.8,2.1,2.36,2.513,2.72];return[0,...n,Math.PI,...n.map(t=>dt-t).reverse()]})(),Nx=n=>n>Math.PI?dt-n:n;function Dx(n,t){let e=Nx(n);e<g3?t.copy(vs):e<_3?t.copy(Pr):t.copy(Vp).lerp(ns,lt(1.3,2.6,e))}function Ox(n,t,e,i,s){let r=Nx(n)/Math.PI,o=n>Math.PI?-1:1,a=.8;if(r<=a){let h=(1-Math.cos(Math.PI*r/a))/2,u=Math.sin(Math.PI*.62*r/a)**.75;return s.set(o*t*u,e-i*h)}let c=(r-a)/(1-a),l=.945*(1-c);return s.set(o*t*l,e-i*(1-.2*lt(0,.5,c)))}function x3(n,t,e){let i=Nn([[-.137,.046],[-.08,.053],[0,.052],[.07,.047],[.115,.041],[.142,.035]]),s=Nn([[-.137,.096],[-.08,.108],[0,.106],[.07,.094],[.115,.076],[.142,.058]]),r=Nn([[-.137,.039],[-.08,.043],[0,.042],[.07,.036],[.115,.028],[.142,.021]]),o=Nn([[-.1375,.5],[-.137,1.02],[-.12,1],[.142,1],[.156,.55],[.162,0]]),a=[-.1375,-.137,-.12,-.08,-.04,0,.04,.07,.095,.115,.13];return a.push(.142,.151,.158,.162),n.tube(t,{stations:a,angles:Lx,spine:(c,l)=>l.set(0,0,c*e),section:(c,l,h)=>{Ox(l,r(c)*o(c),i(c),s(c),h),h.y=at(i(c)-.012,h.y,o(c)),h.multiplyScalar(e)},paint:(c,l,h)=>{Dx(l,h),h.lerp(ns,.35*lt(-.12,-.137,c))}}),y3(n,t,e),{eyes:[Ax(n,t,e,1),Ax(n,t,e,-1)]}}function y3(n,t,e){let r=u=>(u-.085)/.195,o=u=>.04+.003*u+.012*u*u,a=u=>.0085*(1-u)**.7+7e-4,c=(u,f,d,m,_)=>{let p=(u-f)/(d-f)*m;if(p<0||p>m)return 0;let g=p-Math.floor(p),x=g<.78?g/.78:(1-g)/.22;return _*x*(1-.45*u)},l=new Set([0,1]);for(let u=0;u<=7;u++)l.add(.03+u/7*.87),u<7&&l.add(.03+(u+.78)/7*.87);for(let u=0;u<=4;u++)l.add(.42+u/4*.5),u<4&&l.add(.42+(u+.78)/4*.5);let h=[...l].sort((u,f)=>u-f).map(u=>at(.085,.28,u));n.tube(t,{stations:h,angles:$e(4),spine:(u,f)=>f.set(0,o(r(u))*e,u*e),section:(u,f,d)=>{let m=r(u),_=a(m)+c(m,.03,.9,7,.0048),p=a(m)+c(m,.42,.92,4,.0036),g=.0034*(1-m)+6e-4,x=Math.cos(f);d.set(Math.sin(f)*g,x>0?x*_:x*p).multiplyScalar(e)},paint:(u,f,d)=>{d.copy(vs)}})}function Ax(n,t,e,i){let s=n.bone(t,[i*.019*e,.021*e,.136*e],[-.25,i*.9,0]),r=.014,o=.0115,a=r+o*.55,c=[0,.005,.01,r];for(let h of mn(8,-1,Math.PI/2))c.push(a+Math.sin(h)*o);let l=h=>{if(h<=r)return at(.0062,.0082,h/r);let u=(h-a)/o;return o*Math.sqrt(Math.max(0,1-u*u))};return n.tube(s,{stations:c.map(h=>h*e),angles:$e(10),section:(h,u,f)=>{let d=l(h/e)*e;f.set(Math.sin(u)*d,Math.cos(u)*d)},paint:(h,u,f)=>{let d=h/e;d>r+5e-4?f.copy(m3):f.copy(ns).lerp(Pr,$s(d,.008,.005))},mirror:i<0}),s}function zp(n,t,{at:e,aim:i,length:s,joints:r,radius:o,unit:a,mirror:c}){let l=s*a/r,h=4,u=[n.bone(t,e,i)];for(let f=1;f<r;f++)u.push(n.bone(u[f-1],[0,0,l]));return n.tube(u[0],{stations:mn(r*h,0,s*a),angles:$e(4),section:(f,d,m)=>{let _=at(o,o*.25,(f/(s*a))**.7)*a;m.set(Math.sin(d)*_,Math.cos(d)*_)},paint:(f,d,m)=>{m.copy(Hp).lerp(p3,lt(0,.035,f/(s*a)))},skin:(f,d)=>{let m=Math.min(f/l,r-1e-6),_=Math.floor(m),p=m-_,g=p<.5?_-1:_+1;d.bone=u[_],g>=0&&g<r&&(d.next=u[g],d.blend=Math.abs(p-.5))},thin:!0,mirror:c}),u}function v3(n,t,e){let i=[],s=[],r=(o,a)=>{let c=[[0,a[0]*.8]],l=0;return o.forEach((h,u)=>{c.push([l+h*.15,a[u]],[l+h*.85,a[u]]),l+=h,c.push([l,a[u]*.78])}),{girth:Nn(c),length:l}};for(let o of[1,-1]){let a=o<0,c=n.bone(t,[o*.011*e,.013*e,.14*e],[-.16,o*.16,0]),l=r([.046,.028,.026],[.008,.0068,.0058]);n.tube(c,{stations:mn(12,0,l.length*e),angles:$e(8),section:(p,g,x)=>{let T=l.girth(p/e)*e;x.set(Math.sin(g)*T,Math.cos(g)*T)},paint:(p,g,x)=>{x.copy(Hp)},mirror:a});let h=l.length*e;i.push(zp(n,c,{at:[o*.002*e,.003*e,h],aim:[-.5,o*.5,0],length:.9,joints:10,radius:.0042,unit:e,mirror:a}),zp(n,c,{at:[o*-.002*e,-.002*e,h],aim:[-.12,o*.08,0],length:.78,joints:10,radius:.0038,unit:e,mirror:a}));let u=n.bone(t,[o*.026*e,-.006*e,.13*e],[.02,o*.5,0]),f=r([.03,.034],[.009,.0076]);n.tube(u,{stations:mn(8,0,f.length*e),angles:$e(8),section:(p,g,x)=>{let T=f.girth(p/e)*e;x.set(Math.sin(g)*T,Math.cos(g)*T)},paint:(p,g,x)=>{x.copy(Hp)},mirror:a}),i.push(zp(n,u,{at:[0,0,f.length*e],aim:[-.45,o*.45,0],length:1.5,joints:16,radius:.0046,unit:e,mirror:a})),s.push(c,u);let d=.115,m=Nn([[0,.007],[.03,.012],[.08,.0135],[.105,.0095],[d,.002]]),_=new wt().compose(new v(.03*e,-.012*e,.128*e),new kt().setFromEuler(new Je(.06,.2,-.35)),new v(1,1,1));n.tube(t,{frame:_,stations:mn(9,0,d*e),angles:$e(8),section:(p,g,x)=>{let T=m(p/e)*e;x.set(Math.sin(g)*T,Math.cos(g)*.0022*e)},paint:(p,g,x)=>(x.copy(ns).lerp(Pr,.35*lt(.5,1,Math.sin(g))),.4),glass:!0,mirror:a})}return{whips:i,bases:s}}var Sc=[{length:.05,height:.094,halfWidth:.039,droop:0},{length:.062,height:.099,halfWidth:.0395,droop:.04},{length:.08,height:.092,halfWidth:.036,droop:.13},{length:.066,height:.076,halfWidth:.031,droop:.17},{length:.06,height:.062,halfWidth:.026,droop:.14},{length:.085,height:.048,halfWidth:.021,droop:.1}],S3={height:.035,halfWidth:.0165},kp=.3;function M3(n,t,e){let i=[],s=t,r=[0,(.046-kp*Sc[0].height)*e,-.13*e];return Sc.forEach((o,a)=>{let c=Sc[a+1]??S3,l=n.bone(s,r,[-o.droop,0,0]),{length:h}=o,u=[-1,-1,-.82,-.6,-.4,-.2,0,.16,.3,.32].map(g=>g*h),f=[.5,1.045,1,1,1,1,.96,.9,.86,.3],d=g=>f[u.indexOf(g)],m=(g,x,T)=>at(x,T,je(-g/h)),_=[.16,.3,.2,.18,.14,0][a],p=g=>1+_*Math.sin(je(-g/h)*Math.PI);n.tube(l,{stations:u,angles:Lx,spine:(g,x)=>x.set(0,0,g*e),section:(g,x,T)=>{let M=m(g,o.height,c.height),E=m(g,o.halfWidth,c.halfWidth)*d(g);Ox(x,E,kp*M,M*p(g),T),T.y=at(kp*M*.5,T.y,d(g)>.6?1:.6),T.multiplyScalar(e)},paint:(g,x,T)=>{Dx(x,T),T.lerp(ns,.4*lt(-.8*h,-h,g)),T.multiplyScalar(at(1,.55,lt(-.05*h,.12*h,g)))}}),i.push(l),s=l,r=[0,0,-h*e]}),i}function Rx(n,t,{length:e,width:i,unit:s,mirror:r,spotAt:o}){let a=Nn([[0,.3],[.2,.72],[.6,1],[.85,.82],[.96,.45],[1,.05]]);n.tube(t,{stations:mn(12,0,e*s),angles:$e(14),section:(c,l,h)=>{let u=c/(e*s),f=Math.sin(l),d=(.0034-.0016*u)*(1+.5*Math.max(0,-f));h.set(f*i*a(u),Math.cos(l)*d).multiplyScalar(s)},paint:(c,l,h)=>{let u=c/(e*s),f=Math.sin(l),d=Math.hypot((u-o)/.17,(f-.05)/.62);h.copy(Pr).lerp(vs,lt(1.12,.82,d)),h.lerp(vs,.8*lt(.93,1,u))},mirror:r})}function b3(n,t,e){let i=-Sc[5].length*e,s=n.bone(t,[0,.004*e,i],[-.06,Math.PI,0]),r=.125,o=Nn([[0,.016],[.5,.0115],[.88,.0068],[.97,.0045],[1,5e-4]]);n.tube(s,{stations:[-.1,0,.12,.3,.5,.7,.88,.97,1].map(c=>c*r*e),angles:$e(10),section:(c,l,h)=>{let u=Math.max(c/(r*e),0),f=Math.cos(l),d=(.0075-.005*u)*(f>0?1:.5);h.set(Math.sin(l)*o(u),f*d).multiplyScalar(e)},paint:(c,l,h)=>{let u=c/(r*e);h.copy(vs).lerp(Pr,.85*lt(.18,0,u)*lt(.3,.9,Math.abs(Math.sin(l))))}});let a=[];for(let c of[1,-1]){let l=c<0,h=[c*.012*e,-.001*e,i+.004*e],u=n.bone(t,h,[-.1,c*(Math.PI-.34),c*.22]),f=n.bone(t,h,[-.08,c*(Math.PI-.13),c*.08]);Rx(n,u,{length:.142,width:.0235,unit:e,mirror:l,spotAt:.6}),Rx(n,f,{length:.128,width:.02,unit:e,mirror:l,spotAt:.56}),a.push({outer:u,inner:f,side:c})}return{telson:s,blades:a}}function E3(n,t,e){let i=[];for(let s=0;s<5;s++){let r=Sc[s],o=s===0?.8:1;for(let a of[1,-1]){let c=a<0,l=.034*o*e,h=n.bone(t[s],[a*r.halfWidth*.5*e,-.5*r.height*e,-.5*r.length*e],[2.15,0,a*-.12]),u=n.bone(h,[0,0,l],[.25,0,0]);n.tube(h,{stations:mn(4,0,l),angles:$e(6),section:(d,m,_)=>{let p=at(.0068,.0052,d/l)*e;_.set(Math.sin(m)*p,Math.cos(m)*p)},paint:(d,m,_)=>(_.copy(ns).lerp(Pr,.25),.6),glass:!0,mirror:c});let f=.044*o*e;for(let d of[-1,1])n.tube(u,{frame:new wt().makeRotationY(d*.16).setPosition(d*.004*e,0,0),stations:mn(5,0,f),angles:$e(6),section:(m,_,p)=>{let g=m/f,x=.0075*Math.sin(at(.5,Math.PI,g))**.6*e;p.set(Math.sin(_)*x,Math.cos(_)*.0016*e)},paint:(m,_,p)=>(p.copy(ns).lerp(Pr,.18*(1-m/f)),.36),glass:!0,mirror:c});i.push({stalk:h,fan:u,pair:s})}}return i}var Ir=(n,t)=>Nn([[0,n*.8],[.08,n],[.5,(n+t)/2],[.9,t],[.97,t*1.12],[1,t*.7]]);function es(n,t,{length:e,girth:i,paint:s,mirror:r,rise:o=0,rings:a=6}){n.tube(t,{stations:mn(a,0,e),angles:$e(7),spine:(c,l)=>l.set(0,c*o,c),section:(c,l,h)=>{let u=i(c/e);h.set(Math.sin(l)*u,Math.cos(l)*u)},paint:(c,l,h)=>s(c/e,h),glass:!0,thin:!0,mirror:r})}var Ux=.56,Go=(n,t)=>(t.copy(ns).lerp(vs,.5*($s(n,0,.12)+$s(n,1,.12))),Ux);function w3(n,t,e){let i=[[.02,-.049,.028],[.021,-.051,-.006],[.021,-.051,-.04]],s=[[.215,0,.165],[.255,0,.02],[.225,0,-.135]],r=.15*e,o=.06*e,a=.112*e,c=.038*e,l=.4,h=Math.atan2(c*Math.sin(l),a+c*Math.cos(l)),u=a*Math.cos(h)+c*Math.cos(l-h),f=[];for(let d of[1,-1]){let m=d<0;i.forEach((_,p)=>{let g=n.bone(t,[d*_[0]*e,_[1]*e,_[2]*e]),x=n.bone(g,[0,0,r]),T=n.bone(x,[0,0,o]),M=n.bone(T,[0,a*Math.sin(h),a*Math.cos(h)],[l-h,0,0]);es(n,g,{length:r,girth:E=>Ir(.0062,.005)(E)*e,paint:Go,mirror:m,rings:7}),es(n,x,{length:o,girth:E=>Ir(.005,.0046)(E)*e,paint:Go,mirror:m,rings:4}),es(n,T,{length:a*Math.cos(h),girth:E=>Ir(.0044,.0034)(E)*e,paint:Go,mirror:m,rise:Math.tan(h)}),es(n,M,{length:c,girth:E=>at(.0031,4e-4,E**.8)*e,paint:(E,b)=>(b.copy(ns).lerp(Vp,E),.9),mirror:m,rings:3}),f.push({limb:zo({upper:g,middle:x,lower:T},{lengths:[r,o,u],wrist:[.2,1.25]}),tip:M,side:d,hip:new v(d*_[0],_[1]+Px,_[2]).multiplyScalar(e),home:new v(d*s[p][0],s[p][1],s[p][2]).multiplyScalar(e),pole:new v(d*.2,1,(1-p)*.18).normalize(),tucked:new v(d*.06,-.1,_[2]-.17).multiplyScalar(e)})})}return f}function Cx(n,t,e,i,s){let{hip:r,lengths:o,thickness:a,banded:c}=s,[l,h,u]=o.map(x=>x*e),f=i<0,d=n.bone(t,[i*r[0]*e,r[1]*e,r[2]*e]),m=n.bone(d,[0,0,l]),_=n.bone(m,[0,0,h]),p=u*.55,g=n.bone(_,[0,a*.5*e,p]);return es(n,d,{length:l,girth:x=>Ir(a,a*.85)(x)*e,paint:Go,mirror:f}),es(n,m,{length:h,girth:x=>Ir(a*.85,a*.8)(x)*e,paint:(x,T)=>(Go(x,T),c&&T.lerp(Vp,.45*(.5+.5*Math.cos(x*dt*9))),Ux),mirror:f,rings:c?18:5}),n.tube(_,{stations:mn(8,0,u),angles:$e(7),spine:(x,T)=>T.set(0,-a*.35*e*lt(p*.8,u,x),x),section:(x,T,M)=>{let E=x/u,b=(E<.55?at(.85,1.25,Math.sin(E/.55*Math.PI)):at(.62,.06,(E-.55)/.45))*a*e;M.set(Math.sin(T)*b*.9,Math.cos(T)*b)},paint:(x,T,M)=>(M.copy(ns).lerp(vs,lt(.4,.9,x/u)),.88),glass:!0,thin:!0,mirror:f}),es(n,g,{length:u-p,girth:x=>at(.5,.06,x)*a*e,paint:(x,T)=>(T.copy(vs),.9),mirror:f,rings:3}),{limb:zo({upper:d,middle:m,lower:_},{lengths:[l,h,u],wrist:[.25,1.3]}),finger:g,side:i,pole:new v(i*.75,.66,0).normalize()}}function Ix(n,t,e,i){let s=i<0,r=[.105,.046,.05].map(h=>h*e),o=n.bone(t,[i*.011*e,-.042*e,.09*e],[.32,i*.1,0]),a=n.bone(o,[0,0,r[0]],[-.22,0,0]),c=n.bone(a,[0,0,r[1]],[-.1,0,0]);es(n,o,{length:r[0],girth:h=>Ir(.0068,.0058)(h)*e,paint:Go,mirror:s});let l=(h,u)=>(u.copy(vs),.95);return es(n,a,{length:r[1],girth:h=>Ir(.0058,.0052)(h)*e,paint:l,mirror:s,rings:4}),es(n,c,{length:r[2],girth:h=>at(.0052,.0012,h**1.4)*e,paint:l,mirror:s,rings:4}),{base:o,middle:a,end:c,side:i}}var T3=[.1,.24,.5,.56,.5,.4],A3=[[1,3],[0,2,4],[1,5],[4,0],[3,5,1],[4,2]];function R3(n){let t=[0,.24],e=.28,i=.48,s=[1.3,3.2],r=[.36,.22,.1],o=.13*n,a=new v,c=1/0,l=null,h=f=>f<=0||f>=1?0:f<.16?lt(0,.16,f):1-lt(.3,1,f);function u(f){let{position:d,forward:m}=f;a.set(0,0,0);for(let _ of r){let p=d.x-m.x*_*n,g=d.z-m.z*_*n,x=Math.abs(p)<ft.halfWidth-.6*n&&Math.abs(g)<ft.halfDepth-.6*n,T=qe(p,g,d.y+.25*n);if(x&&Math.abs(T-d.y)<.2*n){a.set(p-d.x,T-d.y,g-d.z);return}}}return{offset:new v,airborne:0,snap:0,landed:!1,update(f,d){l!==null&&f.alarm-l>.3&&(c=0,u(f)),l=f.alarm;let m=this.airborne>0;c+=d,this.snap=Math.max(h((c-t[0])/e),.8*h((c-t[1])/e)),this.airborne=c<i?1:0,this.landed=m&&this.airborne===0;let p=(.62*lt(t[0],t[0]+.12,c)+.38*lt(t[1],t[1]+.12,c))*(1-lt(s[0],s[1],c)),g=Math.sin(je(c/i)**.6*Math.PI)*o;this.offset.copy(a).multiplyScalar(p).addScaledVector(f.up,g)}}}function Fx({length:n}){let t=n/d3,e=fu(),i=e.bone(null),s=x3(e,i,t),r=v3(e,i,t),o=M3(e,i,t),a=b3(e,o[5],t),c=E3(e,o,t),l=[Ix(e,i,t,1),Ix(e,i,t,-1)],h=[];for(let W of[1,-1])h.push(Cx(e,i,t,W,{hip:[.016,-.048,.064],lengths:[.075,.042,.058],thickness:.0072,banded:!1}),Cx(e,i,t,W,{hip:[.018,-.049,.047],lengths:[.135,.105,.038],thickness:.0052,banded:!0}));let u=w3(e,i,t),f=e.build(mc({mottle:.22,glow:.35}),mc({glass:!0,mottle:.15,glow:.5})),d=new ce;d.add(i,f),i.updateWorldMatrix(!1,!0);let m=r.whips.map((W,st)=>{let ct=W.length>10,Ut=st<3?1:-1,it=ct?[-.026,Ut*.095]:[st%3===0?-.055:.012,Ut*.04],rt=pu(W,{curl:it,sweep:ct?.3:.26,ripple:ct?.055:.065,pace:ct?.8:1.1,seed:st*1.37+.4});return rt.fromBody=W[0].getWorldQuaternion(new kt).invert(),rt}),_=uu(u.map(({home:W,hip:st,limb:ct},Ut)=>({home:W,hip:st,reach:ct.longest,neighbours:A3[Ut]})),{stride:.17*t,lift:.045*t,swing:[.1,.3],reachUp:.13*t,reachDown:.11*t}),p=R3(n),g=Px*t,x={clock:0,started:!1,tuck:0,busy:0,calm:0,rise:0,pitch:0,roll:0,paddle:0,walked:0},T=new v,M=new v,E=new wt,b=new wt,R=new kt,y=new v,A=new v,C=new v,P=new v,N=new v,D=new v;function L(W,st){let ct=0,Ut=0,it=0,rt=0,z=0;_.feet.forEach((te,oe)=>{C.subVectors(te.position,d.position);let jt=C.dot(W.up)-te.lift*_.gait.lift;ct+=jt/6,oe%3===0&&(Ut+=jt/2),oe%3===2&&(it+=jt/2),oe<3?rt+=jt/3:z+=jt/3});let q=0;if(W.client){C.subVectors(W.client,d.position);let te=C.dot(W.forward);q=At(Math.atan2(C.dot(W.up)-g,Math.abs(te)),0,.6)*.6}let ht=Qt(7,st),mt=1-x.tuck,ut=Math.atan2(it-Ut,.3*t)*.6*mt;x.rise=at(x.rise,ct*.7*mt,ht),x.pitch=at(x.pitch,ut-q-.2*x.tuck,ht),x.roll=at(x.roll,Math.atan2(rt-z,.45*t)*.6*mt,ht);let Lt=1-.14*W.alarm-.22*x.calm,ue=-_.airborne*.012*t+Oe(x.clock*.9,3)*.002*t,qt=Math.sin(Math.max(0,-x.pitch))*.14*t;i.position.set(0,g*Lt+x.rise+ue+qt,0),ge(i,x.pitch,0,x.roll),i.updateMatrix(),E.multiplyMatrices(d.matrixWorld,i.matrix),b.copy(E).invert()}function B(){let W=lt(0,1,x.tuck);for(let st=0;st<u.length;st++){let ct=u[st],Ut=_.feet[st];C.copy(Ut.position).applyMatrix4(b).lerp(ct.tucked,W),ko(ct.limb,C,ct.pole),ge(ct.tip,Ut.lift*.5+W*.4)}}function Z(W){let{clock:st,busy:ct}=x,Ut=-i.position.y;W.client&&D.copy(W.client).applyMatrix4(b),h.forEach((it,rt)=>{let z=rt%2===1,ht=(st*(z?1.15:1.7)+rt*.37+(it.side>0?0:.5))%1,mt=lt(0,.3,ht)*(1-lt(.5,.85,ht)),ut=Oe(st*.7,rt+9);N.set(it.side*.01,-.062,.1).multiplyScalar(t),W.client?(P.copy(D),P.x+=(it.side*.05+ut*.04)*t,P.y+=(z?.02:-.03)*t):z?P.set(it.side*(.085+ut*.03)*t,Ut,(.2+ut*.04)*t):P.set(it.side*(.035+ut*.015)*t,Ut,(.15+ut*.02)*t);let Lt=z?[.07,-.13,.19]:[.028,-.1,.15];C.set(it.side*Lt[0],Lt[1]+.012*Oe(st*1.3,rt),Lt[2]),C.multiplyScalar(t);let ue=ct*(.25+.75*mt);C.lerp(N,ct*(1-mt)*.85).lerp(P,ue),ko(it.limb,C,it.pole);let qt=at(.25,lt(.3,.1,ht)+lt(.8,.95,ht),ct);ge(it.finger,-.6*qt)});for(let it of l){let rt=Math.sin(st*9.5+it.side*1.3),z=Oe(st*.8,it.side+20);ge(it.base,.05*z+ct*.12*rt,it.side*.05*z),ge(it.middle,ct*.22*rt),ge(it.end,.08*z-ct*.2*rt)}}function X(W){let{clock:st,walked:ct}=x,Ut=je(W/(.25*t));o.forEach((z,q)=>{let ht=.025*Ut*Math.sin(ct*46-q*.8),mt=.012*Oe(st*.6,q*.3);ge(z,-(ht+mt+p.snap*T3[q]))});let it=.22+.12*Oe(st*.5,7),rt=je(it+Math.max(p.snap,x.tuck)*.8);ge(a.telson,.08*p.snap);for(let{outer:z,inner:q,side:ht}of a.blades)ge(z,0,-ht*.52*rt),ge(q,0,-ht*.24*rt)}function tt(W,st){let ct=je(.18+W/(.3*t))*(1-.7*x.tuck)*(1-.6*x.calm);x.paddle+=st*dt*at(1.4,3.6,ct);for(let{stalk:Ut,fan:it,pair:rt}of c){let z=x.paddle-(4-rt)*1.15,q=Math.sin(z),ht=Math.max(0,-Math.cos(z));ge(Ut,.42*ct*q-.5*x.tuck),ge(it,.75*ct*ht)}}function H(W,st){R.copy(d.quaternion).invert(),A.copy(M).applyQuaternion(R).multiplyScalar(-.55/t),y.lerp(A,Qt(4,st));let ct=.2+.8*W.display+(W.client?.25:0),Ut=je(ct)*(1-.7*x.calm);for(let it of m)C.copy(y).applyQuaternion(it.fromBody),it.update(x.clock,Ut,At(C.x,-.22,.22),At(C.y,-.22,.22));r.bases.forEach((it,rt)=>{let z=Oe(x.clock*.6,rt+30);ge(it,.06*z*(1+Ut),.05*Oe(x.clock*.45,rt+40))}),s.eyes.forEach((it,rt)=>{ge(it,.08*Oe(x.clock*1.1,rt+50),.1*Oe(x.clock*.7,rt+60))})}function K(W,st){x.clock+=st,p.update(W,st),cu(d,W.position,W.forward,W.up),d.position.add(p.offset),d.updateWorldMatrix(!0,!1);let ct=T.distanceTo(d.position)>n*.6;M.subVectors(d.position,T).divideScalar(Math.max(st,1e-4)),T.copy(d.position);let Ut=ct?0:M.length();x.walked+=Ut*st,!x.started||ct||p.landed?(_.plantAll(d.matrixWorld),M.set(0,0,0),x.started=!0):p.airborne===0&&_.update(d.matrixWorld,M,st),x.tuck=at(x.tuck,p.airborne,Qt(p.airborne?30:9,st)),x.busy=at(x.busy,Math.max(W.picking,W.client?1:0),Qt(5,st)),x.calm=at(x.calm,W.resting?1:0,Qt(1.5,st)),L(W,st),B(),Z(W),X(Ut),tt(Ut,st),H(W,st)}return{object:d,update:K}}function zx(n,t,e,i,s){return .5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s)}function Mc(n,t,e){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[Math.max(i-1,0)],r=n[i],o=n[i+1],a=n[Math.min(i+2,n.length-1)],c=At((t-r[0])/(o[0]-r[0]),0,1);return zx(s[e],r[e],o[e],a[e],c)}function Gp(n,t,e){let i=Math.min(Math.floor(t),n.length-2),s=r=>n[At(r,0,n.length-1)][e];return zx(s(i-1),s(i),s(i+1),s(i+2),t-i)}function Wo(n,t){let e=r=>r>=t?1:Math.sqrt(Math.max(0,1-(1-r/t)**2)),i=r=>(Mc(n,r,1)+Mc(n,r,2))/2,s=r=>Math.max((Mc(n,r,1)-Mc(n,r,2))/2*e(r),.002);return{middle:i,halfDepth:s,top:r=>i(r)+s(r),bottom:r=>i(r)-s(r),halfWidth:r=>Math.max(Mc(n,r,3)*e(r),.002)}}var Bx=.012;function C3(n,t,e){switch(n.root){case"back":return[e,t.top(e)-Bx];case"belly":return[e,t.bottom(e)+Bx];case"tail":return[.985,t.middle(1)+e*t.halfDepth(1)*.92];default:return[n.root[0],n.root[1]+e]}}function gu(n,t){let e=[],i=n.keys.length-1;for(let o=0;o<n.rays;o++){let a=o/(n.rays-1),c=a*i,l=Gp(n.keys,c,2)*Math.PI/180;e.push({along:a,isRay:!0,base:C3(n,t,Gp(n.keys,c,0)),direction:[Math.cos(l),Math.sin(l)],length:Gp(n.keys,c,1)})}let s=[e[0]],r=n.scallop??.96;for(let o=1;o<e.length;o++){let a=e[o-1],c=e[o],l=a.direction[0]+c.direction[0],h=a.direction[1]+c.direction[1],u=Math.hypot(l,h);s.push({along:(a.along+c.along)/2,isRay:!1,base:[(a.base[0]+c.base[0])/2,(a.base[1]+c.base[1])/2],direction:[l/u,h/u],length:(a.length+c.length)/2*r},c)}return s}function _u(n,t){return[n.base[0]+n.direction[0]*n.length*t,n.base[1]+n.direction[1]*n.length*t]}var I3=new ys(1,24,12,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2),P3=`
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
`;function kx(n){let t=Wo(n.profile,n.snout),{station:e,height:i,radius:s,iris:r,ring:o,rim:a}=n.eye,c=(i-t.middle(e))/t.halfDepth(e),l=t.halfWidth(e)*Math.sqrt(Math.max(0,1-c*c)),h=[1,-1].map(u=>{let f={uGaze:{value:new gt(0,0)},uSize:{value:new gt(.5,1.02)},uIris:{value:new Q(r)},uRing:{value:new Q(o)},uRim:{value:new Q(a)}},d=nu(wn(new $n({roughness:.2,clearcoat:1,clearcoatRoughness:.04}),{key:"eye",uniforms:f,vertexHead:"varying vec3 vEye;",vertex:"vEye = position;",fragmentHead:`
          varying vec3 vEye;
          uniform vec2 uGaze, uSize;
          uniform vec3 uIris, uRing, uRim;
        `,albedo:P3,emissive:"totalEmissiveRadiance += diffuseColor.rgb * 0.05 * uLight;"})),m=new Ht(I3,d),_=new v(u,.1,.22).normalize();return m.quaternion.setFromUnitVectors(new v(0,0,1),_),m.position.set(u*l*.9,i,.5-e),m.scale.set(s,s,s*.55),{mesh:m,uniforms:f,side:u}});return{meshes:h.map(u=>u.mesh),glance(u,f){for(let d of h)d.uniforms.uGaze.value.set(-d.side*u*.45,f*.35)}}}var Ve=Object.freeze({sMin:-.06,sMax:1.46,yMin:-.62,yMax:.62,width:1024,height:836}),Yo=Object.freeze([.03,-.43]),{sMin:Ec,sMax:Yp,yMin:Wp,yMax:Xp,width:Xo,height:bc}=Ve,An=n=>(n-Ec)/(Yp-Ec)*Xo,Rn=n=>(Xp-n)/(Xp-Wp)*bc,qo=n=>n/(Yp-Ec)*Xo,Lr=n=>(n-Ec)/(Yp-Ec),Nr=n=>(n-Wp)/(Xp-Wp),xu=()=>ts(Xo,bc);function fi(n,t){n.beginPath(),t.forEach(([e,i],s)=>{s===0?n.moveTo(An(e),Rn(i)):n.lineTo(An(e),Rn(i))})}function di(n,t,e=!1){n.beginPath();let i=t.length,s=(r,o)=>[(r[0]+o[0])/2,(r[1]+o[1])/2];if(e){let r=s(t[i-1],t[0]);n.moveTo(An(r[0]),Rn(r[1]));for(let o=0;o<i;o++){let a=t[o],c=s(a,t[(o+1)%i]);n.quadraticCurveTo(An(a[0]),Rn(a[1]),An(c[0]),Rn(c[1]))}n.closePath();return}n.moveTo(An(t[0][0]),Rn(t[0][1]));for(let r=1;r<i-1;r++){let o=t[r],a=s(o,t[r+1]);n.quadraticCurveTo(An(o[0]),Rn(o[1]),An(a[0]),Rn(a[1]))}n.lineTo(An(t[i-1][0]),Rn(t[i-1][1]))}function pi(n,t,e){di(n,t,!0),n.fillStyle=e,n.fill()}function fe(n,t,e,i){di(n,t),n.strokeStyle=e,n.lineWidth=qo(i),n.lineCap="round",n.lineJoin="round",n.stroke()}function qp(n,t,e,i,s){n.beginPath(),n.arc(An(t),Rn(e),qo(i),0,Math.PI*2),n.fillStyle=s,n.fill()}function Oi(n,t,e,i){let s=n.createLinearGradient(An(t[0]),Rn(t[1]),An(e[0]),Rn(e[1]));for(let[r,o]of i)s.addColorStop(r,o);return s}function gn(n,t,e){n.save(),t(),n.clip(),e(),n.restore()}function Hx(n,t){let{data:e}=n.getContext("2d").getImageData(0,0,Xo,bc),i=new Uint8Array(Xo*bc);for(let r=0;r<i.length;r++)i[r]=e[r*4];let s=xu();return s.getContext("2d").putImageData(du(i,Xo,bc,t/255,{flipped:!0}),0,0),s}var Dr=Object.freeze({body:0,dorsalSpiny:1,dorsalSoft:2,anal:3,tail:4,pelvic:5,pectoral:6}),yu=56,mi=22,vu=5,Vx=.5,Gx=.32,Zo=n=>.5-n;function L3(){let n={position:[],uv:[],base:[],fin:[],index:[]};return n.add=(t,e,i,s,r,o,a)=>(n.position.push(t,e,i),n.uv.push(s,r),n.base.push(...o),n.fin.push(...a),n.position.length/3-1),n}function N3(n,t){let e=[0,0,Dr.body,0],i=[0,0,0],s=n.position.length/3;for(let h=0;h<=yu;h++){let u=(h/yu)**1.6*.9995+5e-4,f=t.middle(u),d=t.halfDepth(u),m=t.halfWidth(u);for(let _=0;_<mi;_++){let p=_/mi*dt,g=Math.cos(p),x=Math.sin(p),T=Math.sign(x)*Math.abs(x)**.85*m*(1+.1*g),M=f+d*g;n.add(T,M,Zo(u),Lr(u),Nr(M),i,e)}}for(let h=0;h<yu;h++)for(let u=0;u<mi;u++){let f=s+h*mi+u,d=s+h*mi+(u+1)%mi;n.index.push(f,f+mi,d,d,f+mi,d+mi)}let r=t.middle(0),o=n.add(0,r,Zo(0),Lr(0),Nr(r),i,e),a=t.middle(1),c=n.add(0,a,Zo(1.002),Lr(1.002),Nr(a),i,e),l=s+yu*mi;for(let h=0;h<mi;h++){let u=(h+1)%mi;n.index.push(o,s+u,s+h),n.index.push(c,l+h,l+u)}}function jo(n,t,e,i,s){let r=n.position.length/3;for(let a of t){let c=_u(a,0),l=s.base(c);for(let h=0;h<=vu;h++){let u=h/vu,f=a.length*u,d=[a.direction[0]*f,a.direction[1]*f],[m,_,p]=s.vertex(l,d),[g,x]=s.texture(c,d);n.add(m,_,p,g,x,l,[f,a.along,e,i])}}let o=vu+1;for(let a=0;a<t.length-1;a++)for(let c=0;c<vu;c++){let l=r+a*o+c,h=l+o;n.index.push(l,h,l+1,l+1,h,h+1)}}var Su={base:([n,t])=>[0,t,Zo(n)],vertex:(n,[t,e])=>[0,n[1]+e,n[2]-t],texture:([n,t],[e,i])=>[Lr(n+e),Nr(t+i)]},D3=(n,t)=>({base:([e,i])=>[t*n.halfWidth(e)*.42,i,Zo(e)],vertex:(e,[i,s])=>[e[0]-t*s*Math.sin(Vx),e[1]+s*Math.cos(Vx),e[2]-i],texture:([e,i],[s,r])=>[Lr(e+s),Nr(i+r)]}),O3=(n,t,e)=>({base:([i,s])=>{let r=(s-n.middle(i))/n.halfDepth(i),o=n.halfWidth(i)*Math.sqrt(Math.max(0,1-r*r));return[t*o*.96,s,Zo(i)]},vertex:(i,[s,r])=>[i[0]+t*s*Math.sin(Gx),i[1]+r,i[2]-s*Math.cos(Gx)],texture:([,i],[s,r])=>[Lr(Yo[0]+s),Nr(Yo[1]+(i-e[1])+r)]});function Wx(n){let t=Wo(n.profile,n.snout),e=L3();N3(e,t);let{fins:i}=n,s=o=>gu(o,t);i.dorsalSpiny&&jo(e,s(i.dorsalSpiny),Dr.dorsalSpiny,1,Su),i.dorsalSoft&&jo(e,s(i.dorsalSoft),Dr.dorsalSoft,1,Su),jo(e,s(i.anal),Dr.anal,-1,Su),jo(e,s(i.tail),Dr.tail,1,Su);for(let o of[1,-1])jo(e,s(i.pelvic),Dr.pelvic,o,D3(t,o)),jo(e,s(i.pectoral),Dr.pectoral,o,O3(t,o,i.pectoral.root));let r=new le;return r.setAttribute("position",new Wt(e.position,3)),r.setAttribute("uv",new Wt(e.uv,2)),r.setAttribute("aBase",new Wt(e.base,3)),r.setAttribute("aFin",new Wt(e.fin,4)),r.setIndex(e.index),r.computeVertexNormals(),r}var U3=`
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
`,F3=`
  {
    float s = 0.5 - position.z;
    float slope = (swing(s + 0.01) - swing(s - 0.01)) / 0.02;
    objectNormal.z += slope * objectNormal.x;
  }
`,B3=`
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
`,z3=`
  totalEmissiveRadiance += diffuseColor.rgb * (0.08 + 0.1 * vFin) * uLight;
`;function Xx(n,t){let{swim:e,head:i}=t,s={uBeat:{value:0},uStroke:{value:.2},uCurl:{value:0},uBreath:{value:0},uTailSpread:{value:1},uFinWave:{value:0},uErect:{value:new ae(1,1,1,1)},uRow:{value:new ae(.3,.3,.3,.3)},uSwim:{value:new v(e.waveNumber,e.tailSwing,e.headShare)},uHead:{value:new gt(i.gillStation,i.mouth[0][1])}},r=new $n({map:n.map,normalMap:n.normalMap,normalScale:new gt(.8,.8),roughness:.5,clearcoat:.3,clearcoatRoughness:.35,side:ke});return nu(wn(r,{key:"fish",uniforms:s,vertexHead:U3,vertexNormal:F3,vertex:B3,keepInsideTank:!0,keepOutOfRock:!0,fragmentHead:"varying float vFin;",emissive:z3})),{material:r,uniforms:s}}var Mu=64;function k3(n){let t=Wo(n.profile,n.snout),e=[];for(let s=0;s<=Mu;s++){let r=s/Mu;e.push([r,t.top(r)])}for(let s=Mu;s>=0;s--){let r=s/Mu;e.push([r,t.bottom(r)])}let i={};for(let[s,r]of Object.entries(n.fins)){let o=gu(r,t),a=s==="pectoral"?[Yo[0]-r.root[0],Yo[1]-r.root[1]]:[0,0],c=(u,f)=>{let[d,m]=_u(u,f);return[d+a[0],m+a[1]]},l=o.map(u=>c(u,-.08)),h=o.map(u=>c(u,1));i[s]={edge:h,outline:[...l,...h.slice().reverse()],rays:o.filter(u=>u.isRay).map(u=>[c(u,0),c(u,1)]),band:u=>o.map(f=>c(f,u))}}return{body:t,outline:e,fins:i}}function H3(n,t,{shade:e,shine:i}){for(let s of Object.values(t.fins))gn(n,()=>fi(n,s.outline),()=>{for(let[r,o]of s.rays)fe(n,[r,o],e,.0045),fe(n,[[r[0]+.004,r[1]],[o[0]+.004,o[1]]],i,.002)})}function Yx(n,t,e){let{size:i,from:s}=t.scales,{body:r}=n,o=0;for(let a=-.4;a<.4;a+=i*.86,o++)for(let c=s+o%2*i*.5;c<1;c+=i)a<r.top(c)-i*.3&&a>r.bottom(c)+i*.3&&e(c,a)}function V3(n,t,e){let i=qo(e.scales.size*.62);n.lineWidth=Math.max(1,i*.16),n.strokeStyle=e.scales.edge,Yx(t,e,(s,r)=>{n.beginPath(),n.arc(An(s)-i*.5,Rn(r),i,-1.15,1.15),n.stroke()})}function G3(n,t){let{body:e}=t;gn(n,()=>di(n,t.outline,!0),()=>{let i=e.top(.4),s=e.bottom(.4);n.fillStyle=Oi(n,[0,i],[0,s],[[0,"rgba(20, 10, 0, 0.30)"],[.3,"rgba(20, 10, 0, 0.0)"],[.72,"rgba(255, 255, 255, 0.0)"],[1,"rgba(255, 255, 255, 0.20)"]]),n.fillRect(0,0,Ve.width,Ve.height)})}function W3(n,t,{line:e,soft:i}){let{gillCover:s,cheek:r,mouth:o,nostril:a}=t.head;fe(n,s,i,.012),fe(n,s,e,.004),r&&fe(n,r,i,.006),fe(n,o.map(([c,l])=>[c,l+.008]),"rgba(255, 255, 255, 0.22)",.008),fe(n,o,e,.009),n.beginPath(),n.arc(An(a[0]),Rn(a[1]),qo(.004),0,Math.PI*2),n.fillStyle=e,n.fill()}function X3(n,t){let e=xu(),i=e.getContext("2d");return n.paint(i,t),H3(i,t,n.rayInk),gn(i,()=>di(i,t.outline,!0),()=>V3(i,t,n)),G3(i,t),W3(i,n,n.headInk),e}function Y3(n,t){let e=xu(),i=e.getContext("2d");i.fillStyle="rgb(128, 128, 128)",i.fillRect(0,0,Ve.width,Ve.height);let s=qo(n.scales.size*.6);gn(i,()=>di(i,t.outline,!0),()=>{Yx(t,n,(a,c)=>{let l=An(a),h=i.createLinearGradient(l-s,0,l+s*.6,0);h.addColorStop(0,"rgba(96, 96, 96, 0.9)"),h.addColorStop(1,"rgba(176, 176, 176, 0.9)"),i.fillStyle=h,i.beginPath(),i.arc(l-s*.4,Rn(c),s,-1.3,1.3),i.fill()})});for(let a of Object.values(t.fins))pi(i,a.outline,"rgb(116, 116, 116)"),gn(i,()=>fi(i,a.outline),()=>{for(let c of a.rays)fe(i,c,"rgb(200, 200, 200)",.006)});let{gillCover:r,mouth:o}=n.head;return fe(i,r.map(([a,c])=>[a+.008,c]),"rgb(70, 70, 70)",.012),fe(i,r.map(([a,c])=>[a-.006,c]),"rgb(180, 180, 180)",.012),fe(i,o,"rgb(40, 40, 40)",.008),i.filter="blur(1.2px)",i.drawImage(e,0,0),i.filter="none",e}function qx(n){let t=k3(n),e=new Kn(X3(n,t));e.colorSpace=De,e.anisotropy=4;let i=new Kn(Hx(Y3(n,t),2.2));return i.anisotropy=4,{map:e,normalMap:i}}var q3="#15100d",j3="#fbfaf3",Z3=[{front:[[.178,.26],[.168,.12],[.174,-.04],[.192,-.2]],back:[[.262,.27],[.288,.1],[.28,-.06],[.252,-.23]]},{front:[[.5,.36],[.49,.2],[.412,.03],[.468,-.12],[.5,-.25]],back:[[.592,.36],[.606,.1],[.602,-.1],[.588,-.25]]},{front:[[.888,.14],[.874,0],[.888,-.13]],back:[[.946,.14],[.96,0],[.946,-.13]]}];function K3(n){for(let{front:t,back:e}of Z3){let i=[...t,...e.slice().reverse()];di(n,i,!0),n.strokeStyle=q3,n.lineWidth=9,n.stroke(),pi(n,i,j3)}}function $3(n,t){for(let[e,i]of Object.entries(t.fins))pi(n,i.outline,e==="pectoral"?"#f68b30":"#ef7519")}function J3(n,t){for(let[e,i]of Object.entries(t.fins))gn(n,()=>fi(n,i.outline),()=>{fe(n,i.edge,"rgba(21, 16, 13, 0.92)",e==="pectoral"?.018:.03),e==="tail"&&fe(n,i.edge,"rgba(255, 244, 225, 0.6)",.006)})}function Q3(n,t){let{body:e}=t;n.fillStyle=Oi(n,[0,e.top(.4)],[0,e.bottom(.4)],[[0,"#cf4f0a"],[.4,"#f37318"],[1,"#fb9b3f"]]),n.fillRect(0,0,Ve.width,Ve.height),$3(n,t),K3(n),J3(n,t)}var jx={sciName:"Amphiprion ocellaris",totalLength:1.25,snout:.06,profile:[[0,.055,-.075,.05],[.05,.112,-.108,.07],[.11,.165,-.148,.088],[.19,.212,-.185,.1],[.29,.245,-.212,.108],[.4,.256,-.226,.108],[.52,.244,-.224,.098],[.64,.208,-.198,.08],[.76,.158,-.152,.058],[.86,.114,-.108,.04],[.94,.092,-.086,.026],[1,.088,-.082,.018]],fins:{dorsalSpiny:{root:"back",rays:11,scallop:.88,keys:[[.27,.05,82],[.31,.1,78],[.38,.112,70],[.47,.098,63],[.555,.07,56]]},dorsalSoft:{root:"back",rays:15,keys:[[.57,.085,60],[.63,.15,54],[.71,.172,43],[.79,.15,31],[.855,.09,18]]},anal:{root:"belly",rays:13,keys:[[.6,.06,-74],[.65,.135,-63],[.72,.162,-49],[.8,.14,-33],[.86,.085,-18]]},tail:{root:"tail",rays:17,keys:[[1,.19,26],[.5,.24,13],[0,.26,0],[-.5,.24,-13],[-1,.19,-26]]},pelvic:{root:"belly",rays:6,keys:[[.33,.11,-70],[.345,.2,-54],[.365,.2,-42],[.39,.12,-28]]},pectoral:{root:[.292,-.03],rays:17,keys:[[.03,.11,36],[.017,.17,19],[0,.195,2],[-.017,.18,-15],[-.03,.12,-33]]}},eye:{station:.125,height:.06,radius:.041,iris:12083484,ring:2759184,rim:3809296},head:{gillStation:.25,gillCover:[[.2,.15],[.245,.09],[.262,0],[.245,-.09],[.2,-.15]],cheek:[[.15,.03],[.17,-.04],[.155,-.11]],mouth:[[0,-.022],[.026,-.026],[.046,-.034]],nostril:[.05,.04]},scales:{size:.021,from:.27,edge:"rgba(110, 40, 0, 0.16)"},rayInk:{shade:"rgba(120, 45, 0, 0.3)",shine:"rgba(255, 215, 160, 0.25)"},headInk:{line:"rgba(90, 30, 0, 0.55)",soft:"rgba(120, 45, 0, 0.18)"},swim:{waveNumber:4.8,tailSwing:.15,headShare:.1,restBeat:2.2,beatPerSpeed:1.7,rowRate:2.4,waddle:.09},paint:Q3};function tC(n,t){pi(n,t.outline,"#f8f1c8"),gn(n,()=>fi(n,t.outline),()=>{n.fillStyle=Oi(n,[0,.12],[0,.6],[[0,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.9)"]]),n.fillRect(0,0,Ve.width,Ve.height),fe(n,t.rays[0],"#e2553a",.008)})}function Zx(n,t){gn(n,()=>fi(n,t.outline),()=>{fe(n,t.band(.12),"rgba(250, 214, 120, 0.55)",.03),fe(n,t.band(.58),"rgba(140, 18, 30, 0.85)",.028),fe(n,t.edge,"#3a0c18",.03),fe(n,t.band(.86),"rgba(170, 90, 220, 0.7)",.006)})}function eC(n,t){gn(n,()=>fi(n,t.outline),()=>{let e=t.rays[0],i=t.rays[t.rays.length-1];fe(n,e,"#16060a",.05),fe(n,i,"#16060a",.05),fe(n,t.rays[4],"rgba(20, 6, 10, 0.7)",.014),fe(n,t.rays[t.rays.length-5],"rgba(20, 6, 10, 0.7)",.014),fe(n,t.edge,"rgba(240, 120, 60, 0.5)",.01)})}function nC(n,t){let{fins:e,body:i}=t;n.fillStyle=Oi(n,[0,0],[1.3,0],[[0,"#f4d75e"],[.07,"#f9eaa2"],[.16,"#f8f4ea"],[.3,"#f5efe6"],[.38,"#f8cf96"],[.46,"#f59448"],[.56,"#e44d2b"],[.66,"#b82022"],[.76,"#6e121a"],[.86,"#3d0a10"],[1,"#2a070c"]]),n.fillRect(0,0,Ve.width,Ve.height),gn(n,()=>di(n,t.outline,!0),()=>{n.fillStyle=Oi(n,[0,i.top(.3)],[0,i.bottom(.3)],[[0,"rgba(190, 150, 220, 0.3)"],[.5,"rgba(255, 255, 255, 0)"],[1,"rgba(255, 255, 255, 0.2)"]]),n.fillRect(0,0,Ve.width*.4,Ve.height);let s=[0,.05,.1,.16,.22].map(r=>[r,i.top(r)-.006]);fe(n,s,"rgba(176, 80, 200, 0.75)",.022)}),tC(n,e.dorsalSpiny),Zx(n,e.dorsalSoft),Zx(n,e.anal),eC(n,e.tail),pi(n,e.pelvic.outline,"#efe6c8"),pi(n,e.pectoral.outline,"#e9e2cc")}var Kx={sciName:"Nemateleotris magnifica",totalLength:1.22,snout:.04,profile:[[0,.04,-.045,.036],[.04,.066,-.066,.05],[.09,.084,-.084,.058],[.16,.097,-.098,.062],[.27,.104,-.106,.061],[.42,.105,-.107,.057],[.6,.096,-.098,.049],[.78,.079,-.079,.037],[.91,.061,-.06,.024],[1,.055,-.053,.015]],fins:{dorsalSpiny:{root:"back",rays:6,scallop:1,keys:[[.235,.52,76],[.25,.47,74],[.272,.3,69],[.3,.15,61],[.335,.1,53],[.37,.07,45]]},dorsalSoft:{root:"back",rays:24,scallop:.97,keys:[[.41,.07,63],[.5,.1,56],[.68,.115,50],[.85,.125,42],[.935,.1,25]]},anal:{root:"belly",rays:22,scallop:.97,keys:[[.47,.06,-63],[.56,.095,-56],[.72,.11,-50],[.86,.12,-42],[.935,.095,-25]]},tail:{root:"tail",rays:17,keys:[[1,.2,17],[.5,.232,8],[0,.215,0],[-.5,.232,-8],[-1,.2,-17]]},pelvic:{root:"belly",rays:6,keys:[[.2,.08,-68],[.215,.17,-57],[.235,.15,-47],[.255,.08,-36]]},pectoral:{root:[.215,-.012],rays:15,keys:[[.022,.07,34],[.012,.105,18],[0,.12,2],[-.012,.108,-14],[-.022,.07,-31]]}},eye:{station:.085,height:.03,radius:.035,iris:15327150,ring:3158074,rim:13613146},head:{gillStation:.2,gillCover:[[.165,.07],[.195,.04],[.206,0],[.195,-.045],[.165,-.075]],cheek:null,mouth:[[0,-.01],[.02,-.016],[.034,-.026]],nostril:[.03,.03]},scales:{size:.012,from:.22,edge:"rgba(80, 30, 20, 0.08)"},rayInk:{shade:"rgba(90, 20, 20, 0.22)",shine:"rgba(255, 235, 200, 0.2)"},headInk:{line:"rgba(120, 90, 40, 0.5)",soft:"rgba(140, 110, 60, 0.16)"},swim:{waveNumber:6.2,tailSwing:.095,headShare:.05,restBeat:2,beatPerSpeed:2,rowRate:2.8,waddle:0},paint:nC};var iC="#8f2bb6",$x="#ffd21c",wc=[.4,.62],sC=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function rC(n){let e=0;for(let i=-.4;i<.45;i+=.014*.86,e++){let s=0;for(let r=wc[0]+e%2*.014*.5;r<wc[1];r+=.014,s++){let o=(r-wc[0])/(wc[1]-wc[0]),a=sC(s,e)<o;r>.5===a||qp(n,r,i,.014*.46,a?$x:"#9632b8")}}}function oC(n){fe(n,[[0,0],[.06,.028],[.12,.048],[.215,.082]],"#1b0f24",.016),fe(n,[[.02,-.02],[.08,-.004],[.16,.012],[.22,.03]],"#f0b62a",.007)}function aC(n,t){let{fins:e}=t;gn(n,()=>fi(n,e.dorsalSpiny.outline),()=>qp(n,.325,.215,.03,"#120a18")),pi(n,e.pelvic.outline,"#7a249e"),fe(n,e.pelvic.rays[1],"#c44ccc",.01),pi(n,e.pectoral.outline,"#9a48bc");for(let i of["dorsalSpiny","dorsalSoft","anal"])gn(n,()=>fi(n,e[i].outline),()=>fe(n,e[i].edge,"rgba(120, 170, 255, 0.55)",.012))}function cC(n,t){n.fillStyle=Oi(n,[0,0],[1.25,0],[[0,"#7a22a8"],[.3,iC],[.4,"#a236b4"],[.42,$x],[.8,"#ffc41a"],[1,"#ffb420"]]),n.fillRect(0,0,Ve.width,Ve.height),rC(n),gn(n,()=>di(n,t.outline,!0),()=>{n.fillStyle=Oi(n,[0,.02],[0,-.16],[[0,"rgba(214, 70, 170, 0)"],[1,"rgba(214, 70, 170, 0.28)"]]),n.fillRect(0,0,Ve.width*.42,Ve.height)}),aC(n,t),oC(n)}var Jx={sciName:"Gramma loreto",totalLength:1.26,snout:.05,profile:[[0,.04,-.05,.036],[.05,.072,-.078,.05],[.11,.1,-.106,.062],[.19,.127,-.132,.072],[.3,.147,-.151,.077],[.43,.152,-.156,.076],[.57,.139,-.145,.067],[.71,.114,-.118,.053],[.84,.088,-.09,.037],[.93,.074,-.074,.026],[1,.07,-.07,.017]],fins:{dorsalSpiny:{root:"back",rays:12,scallop:.9,keys:[[.26,.05,80],[.3,.085,74],[.4,.095,67],[.5,.095,61],[.6,.09,56]]},dorsalSoft:{root:"back",rays:11,keys:[[.61,.1,56],[.68,.14,49],[.76,.168,39],[.83,.15,27],[.885,.09,14]]},anal:{root:"belly",rays:12,keys:[[.58,.05,-74],[.63,.11,-61],[.72,.15,-47],[.81,.152,-31],[.885,.09,-14]]},tail:{root:"tail",rays:17,keys:[[1,.27,27],[.6,.235,14],[0,.185,0],[-.6,.235,-14],[-1,.27,-27]]},pelvic:{root:"belly",rays:6,scallop:.9,keys:[[.3,.1,-60],[.31,.29,-31],[.33,.2,-25],[.352,.1,-18]]},pectoral:{root:[.27,-.03],rays:15,keys:[[.026,.09,34],[.014,.14,18],[0,.16,2],[-.014,.145,-14],[-.026,.09,-31]]}},eye:{station:.105,height:.042,radius:.034,iris:14263868,ring:1773348,rim:4856432},head:{gillStation:.235,gillCover:[[.19,.1],[.228,.06],[.243,0],[.228,-.065],[.19,-.105]],cheek:[[.14,.01],[.158,-.04],[.146,-.085]],mouth:[[0,-.014],[.028,-.02],[.048,-.03]],nostril:[.04,.04]},scales:{size:.02,from:.25,edge:"rgba(40, 0, 60, 0.14)"},rayInk:{shade:"rgba(60, 20, 70, 0.26)",shine:"rgba(255, 240, 200, 0.22)"},headInk:{line:"rgba(40, 8, 60, 0.6)",soft:"rgba(50, 10, 70, 0.2)"},swim:{waveNumber:5.6,tailSwing:.11,headShare:.06,restBeat:1.8,beatPerSpeed:1.9,rowRate:2,waddle:0},paint:cC};var ty=Object.freeze({clown:jx,gramma:Jx,firefish:Kx}),jp=new Map,Zp=new Map;function ey(n,t,e){Zp.set(n,{colour:t,relief:e})}function lC(n){if(!jp.has(n)){let t=ty[n],e=Zp.has(n)?hC(Zp.get(n)):qx(t);jp.set(n,{geometry:Wx(t),skin:e})}return jp.get(n)}function hC({colour:n,relief:t}){let e=new on(n);e.colorSpace=De;let i=new on(t);for(let s of[e,i])s.anisotropy=4,s.needsUpdate=!0;return{map:e,normalMap:i}}var Qx=new v(0,1,0),uC=new v,fC=new v(0,0,1),Ss={matrix:new wt,target:new kt,twist:new kt},dC=n=>Math.atan2(Math.sin(n),Math.cos(n));function ny(n,{length:t}){let e=ty[n],{swim:i}=e,{geometry:s,skin:r}=lC(n),{material:o,uniforms:a}=Xx(r,e),c=kx(e),l=new Ht(s,o);l.castShadow=!0,l.frustumCulled=!1;let h=new ce;h.add(l,...c.meshes),h.scale.setScalar(t/e.totalLength);let u={beat:Math.random()*dt,row:Math.random()*dt,breath:Math.random()*dt,finWave:Math.random()*dt,stroke:.2,turn:0,heading:null,speed:0,braking:0,inverted:0,glanceTimer:0,glance:new gt,glanceTarget:new gt,placed:!1};function f(d,m){let _=d.velocity.length()/t,p=1-lt(.25,1.1,_),g=Math.max(d.effort,d.alarm,d.display*.8),x=Math.atan2(d.forward.x,d.forward.z),T=u.heading===null||m<=0?0:dC(x-u.heading)/m;u.heading=x,u.turn+=(At(T,-4,4)-u.turn)*Qt(6,m);let M=Math.min(Math.abs(u.turn)/2,1),E=m>0?At((u.speed-_)/m/3,0,1):0;u.braking+=(E-u.braking)*Qt(E>u.braking?12:3,m),u.speed=_;let b=.1+.9*g;u.stroke+=(b-u.stroke)*Qt(b>u.stroke?14:3.5,m);let R=i.restBeat+i.beatPerSpeed*Math.min(_,3)+d.display*5;u.beat+=dt*R*m,a.uBeat.value=u.beat,a.uStroke.value=u.stroke,a.uCurl.value=At(u.turn*.4,-1,1),a.uTailSpread.value=.72+.36*u.stroke,u.row+=dt*i.rowRate*(.6+.8*p)*m;let y=.1+.32*p+.5*u.braking,A=.16+.44*p,C=y+A*(.5+.5*Math.sin(u.row))+Math.max(0,-u.turn)*.15,P=y+A*(.5+.5*Math.sin(u.row+Math.PI*.9))+Math.max(0,u.turn)*.15,N=a.uRow.value,D=Qt(9,m);N.z+=(N.x-N.z)*D,N.w+=(N.y-N.w)*D,N.x=C,N.y=P;let L=Math.max(p*.8,M,d.alarm,d.display,u.braking),B=a.uErect.value,Z=Qt(5,m),X=.4+.6*L;if(n==="firefish"){let H=Math.sin(u.finWave*.42)>.1?1:.15,K=Math.max(0,Math.sin(u.finWave*1.15))*H;X=d.alarm>.3?.1:.5+.5*(d.display>0?K:.3)}B.x+=(X-B.x)*Qt(n==="firefish"?16:5,m),B.y+=(.7+.3*L-B.y)*Z,B.z+=(.65+.35*L-B.z)*Z,B.w+=(.3+.7*Math.max(u.braking,p*.7,d.alarm)-B.w)*Z,u.finWave+=(3+4*p)*m,a.uFinWave.value=u.finWave,u.breath+=dt*(1.4+1.3*g+(d.posing?.6:0))*m,a.uBreath.value=u.breath,u.glanceTimer-=m,u.glanceTimer<=0&&(u.glanceTimer=.5+Math.random()*1.6,u.glanceTarget.set(Math.random()*1.4-.4,Math.random()*1.2-.6)),u.glance.lerp(u.glanceTarget,Qt(18,m)),c.glance(At(u.glance.x+M*.5,-1,1),u.glance.y),Ss.matrix.lookAt(d.forward,uC,Qx),Ss.target.setFromRotationMatrix(Ss.matrix);let tt=At(-u.turn*.12,-.4,.4);if(n==="gramma"){let{x:H,y:K,z:W}=d.position,st=Jt(H,K+.4,W)<.1&&_<.9;u.inverted+=((st?1:0)-u.inverted)*Qt(1.6,m),tt+=u.inverted*2.7}if(Ss.target.multiply(Ss.twist.setFromAxisAngle(fC,tt)),i.waddle){let H=Math.sin(u.beat)*i.waddle*(.4+.6*u.stroke);Ss.target.multiply(Ss.twist.setFromAxisAngle(Qx,H))}u.placed?h.quaternion.slerp(Ss.target,Qt(14,m)):h.quaternion.copy(Ss.target),u.placed=!0,h.position.copy(d.position)}return{object:h,update:f,sciName:e.sciName}}var iy=Object.freeze({clown:"Amphiprion ocellaris",gramma:"Gramma loreto",firefish:"Nemateleotris magnifica",shrimp:"Lysmata amboinensis",hermit:"Clibanarius tricolor"}),pC=.26;function mC(n){let t={length:n.length};return n.species==="shrimp"?Fx(t):n.species==="hermit"?Tx(t):ny(n.species,t)}function sy(n){let t=new Map,e=[];function i(s){let r=!1;return s.forEach((o,a)=>{let c=e[a];if(c?.shell===o.shell)return;c&&n.remove(c.object);let l=yx(o.shell,{length:pC});l.position.copy(o.position),l.rotation.y=a*2.1,n.add(l),e[a]={shell:o.shell,object:l},r=!0}),r}return{add(s){let r=mC(s);t.set(s.id,r),n.add(r.object),r.update(s.view,0)},syncSpareShells:i,get objects(){return[...t.values()].map(s=>s.object)},update(s,r){for(let o of s.animals)t.get(o.id).update(o.view,r);return i(s.spareShells)}}}var ry=80,bu=[13124908,14259514,7313978,10115628,14725722].map(n=>new Q(n)),gC=9,_C=new kt().setFromEuler(new Je(-Math.PI/2,0,0)),xC=Ze({instanced:!0,glsl:"glow = 1.0;"}),oy=new wt,ay=new Je,cy=new kt,Eu=new v,ly=new v;function hy(n){let t=new dr(.03,6),e=t.attributes.position;for(let s=1;s<e.count;s++)e.setZ(s,(s%2?1:-1)*.006);t.computeVertexNormals(),Uo(t,16777215);let i=new dn(t,Ke(xC,{fluorescence:.12}),ry);return i.frustumCulled=!1,i.count=0,i.setColorAt(0,bu[0]),n.add(i),{update(s,r){let o=0;for(let a of s){if(o>=ry||a.delay>pc)continue;if(Eu.copy(a.position),a.delay>0){let l=je(a.delay/pc),h=r(a);Eu.set(a.position.x,ft.waterLevel,a.position.z).lerp(h,l),Eu.y+=Math.sin(l*Math.PI)*.12}let c=a.tumble-a.delay*gC;ay.set(c,c*.7,Math.sin(c*.6)),cy.setFromEuler(ay).slerp(_C,a.lying),ly.setScalar(.75+.5*(a.look*7.3%1)),oy.compose(Eu,cy,ly),i.setMatrixAt(o,oy),i.setColorAt(o,bu[Math.floor(a.look*bu.length)%bu.length]),o++}i.count=o,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}}var Cn=Object.freeze(new v(0,1,0)),Ko=Math.PI*(3-Math.sqrt(5)),Dn=class{positions=[];colors=[];glows=[];uvs=[];indices=[];get vertexCount(){return this.positions.length/3}add(t,e,i=0,s=0,r=0){return this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.glows.push(i),this.uvs.push(s,r),this.vertexCount-1}toGeometry(){let t=new le;return t.setAttribute("position",new Wt(this.positions,3)),t.setAttribute("color",new Wt(this.colors,3)),t.setAttribute("glow",new Wt(this.glows,1)),t.setAttribute("uv",new Wt(this.uvs,2)),t.setIndex(this.indices),t.computeVertexNormals(),t}};function Ge(n,t,e,i,{wrap:s=!1,flip:r=!1}={}){let o=s?i:i-1;for(let a=0;a<e-1;a++)for(let c=0;c<o;c++){let l=t+a*i+c,h=t+a*i+(c+1)%i,u=l+i,f=h+i;r?n.push(l,h,u,h,f,u):n.push(l,u,h,h,u,f)}}function Gn(n,t,e,i){for(let s=0;s<e;s++){let r=t+s,o=t+(s+1)%e;n.push(r,i,o)}}function wu(n,t,e,i){t?e.copy(t):e.set(n.y,-n.x,.013),e.addScaledVector(n,-e.dot(n)).normalize(),i.crossVectors(e,n)}function $o(n,t,e,i){return i.copy(n.centre).addScaledVector(n.side,Math.cos(t)*e).addScaledVector(n.other,Math.sin(t)*e)}var dy=.12,yC=.08,Kp=.004,vC=[["x",ft.halfWidth],["z",ft.halfDepth]],uy=new v,fy=new v;function py({x:n,z:t,fromY:e=4,scale:i=1},{sink:s=.04,upright:r=.5}={}){let o=qe(n,t,e),a=Di(n,o,t,new v);Jt(n,o,t)>yC&&a.copy(Cn),a.lerp(Cn,r).normalize();let c=new v(n,o-s,t),l=new kt().setFromUnitVectors(Cn,a),h=new wt().compose(c,l,new v(i,i,i));return{position:c,quaternion:l,scale:i,up:a,matrix:h,inverse:h.clone().invert()}}function my(n,t){return n.position.copy(t.position),n.quaternion.copy(t.quaternion),n.scale.setScalar(t.scale),n}function Tu(n,t){let e=n.y-cn(n.x,n.z);if(Jt(n.x,n.y,n.z)<e){for(let i=0;i<8;i++)Di(n.x,n.y,n.z,t),n.addScaledVector(t,-.9*Jt(n.x,n.y,n.z));if(Di(n.x,n.y,n.z,t),n.y>=cn(n.x,n.z))return!0}return n.y=cn(n.x,n.z),t.copy(Cn),!1}function gy(n,t,e,i){let s=0,r=Jt(n.x,n.y,n.z);for(;r>Kp&&s<e;){let o=Math.max(r*.7,Kp);n.addScaledVector(t,o),s+=o,r=Jt(n.x,n.y,n.z)}return Di(n.x,n.y,n.z,i),r<=Kp&&n.y>=cn(n.x,n.z)}function $p(n,t,e=0){let i=1/0;for(let[s,r]of vC){let o=r-dy-e,a=t[s];a>1e-6&&(i=Math.min(i,(o-n[s])/a)),a<-1e-6&&(i=Math.min(i,(-o-n[s])/a))}return Math.max(i,0)}function _y(n,t,e,i=0){return uy.copy(t).applyMatrix4(n.matrix),fy.copy(e).transformDirection(n.matrix),$p(uy,fy,i)/n.scale}function Jp(n,t,e=0){let i=dy+e;return Math.abs(n)<=ft.halfWidth-i&&Math.abs(t)<=ft.halfDepth-i}var SC=1.35*Zs.flow,Au=`
  // What the water does to a soft thing at 'anchor' (tank space): the shared
  // current, plus a small motion of its own that 'phase' sets apart from its
  // neighbours'. Scaled so that it swings between about -1 and 1 at the
  // tank's normal flow: multiply by how far the tip should travel.
  vec3 drift(vec3 anchor, float phase) {
    vec3 own = vec3(sin(uTime * 0.83 + phase), 0.0, cos(uTime * 0.61 + phase * 1.7));
    return (current(anchor, uTime) + own * uFlow * 0.16) / ${SC.toFixed(4)};
  }

  // Turns a nudge given in tank space into the space 'transformed' lives in.
  vec3 tankToLocal(vec3 nudge) {
    return inverse(mat3(modelMatrix) * mat3(instanceMatrix)) * nudge;
  }
`;var Cu={sciName:"Caulerpa prolifera",baseColor:1532970,tipColor:8376134,sway:.1,curl:.07,twist:1.1,wave:.5,midrib:!0,castShadow:!0},xy={sciName:"Chlorodesmis fastigiata",baseColor:1799206,tipColor:9429072,sway:.04,curl:.05,twist:2,wave:0},n0={sciName:"Gracilaria hayi",baseColor:6033190,tipColor:13779808,sway:.03,curl:0,twist:.6,wave:.3},MC=[{x:-1.8,z:-1.45,radius:.4,blades:50,length:.95,halfWidth:.06},{x:1.85,z:-1.4,radius:.4,blades:50,length:1.2,halfWidth:.06},{x:-.6,z:-1.6,radius:.3,blades:26,length:.95,halfWidth:.055},{x:.8,z:-1.65,radius:.28,blades:20,length:.7,halfWidth:.055},{x:-2,z:-1,radius:.22,blades:18,length:.75,halfWidth:.055},{x:1.95,z:-.8,radius:.26,blades:26,length:.75,halfWidth:.055},{x:-.72,z:.92,radius:.13,blades:12,length:.42,halfWidth:.045}],bC=.95,Ru=.125,EC=10,vy={x:-.18,z:.88,fromY:1.2,radius:.11,hairs:800},wC=3,TC=[{x:-1.95,z:.28,fromY:1.2,stems:5,jointLength:.16},{x:.5,z:-.95,fromY:1.2,stems:4,jointLength:.15},{x:1.9,z:-.62,fromY:1.4,stems:4,jointLength:.15}],yy=4,Qp=.78,AC=3,RC=.3,CC=`
  attribute vec4 root;    // xyz: where the plant holds on (tank space); w: how far it reaches

  uniform float uSway;    // how far the current carries the tips, in tank units
  uniform float uCurl;    // lasting bend of every plant, as the offset of its tips
  uniform float uTwist;   // most that a ribbon turns about its own length, in radians
  uniform float uWave;    // depth of the ripples along a ribbon, in half-widths

  varying vec2 vRibbon;   // across the ribbon (0..1) and along it (0 at its foot .. 1 at its end)
  varying float vSeed;    // a number of its own for every ribbon, 0..1

  ${Au}

  vec2 turned(vec2 v, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }
`,IC=`
  float ribbonSeed = fract(float(gl_InstanceID) * 0.6180339 + 0.17);
  float ribbonTwist = uTwist * (ribbonSeed * 2.0 - 1.0) * position.y;
  objectNormal.xz = turned(objectNormal.xz, ribbonTwist);
`,PC=`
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
`,LC=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uMidrib;  // 1 for blades with a midrib, 0 for plain ribbons

  varying vec2 vRibbon;
  varying float vSeed;
`,NC=`
  float fromMidrib = abs(vRibbon.x - 0.5) * 2.0;
  vec3 frond = mix(uBaseColor, uTipColor, vRibbon.y * vRibbon.y) * mix(0.7, 1.25, vSeed);
  frond *= 1.0 - 0.3 * uMidrib * smoothstep(0.14, 0.0, fromMidrib);
  frond *= 0.84 + 0.32 * valueNoise(vec3(vRibbon * vec2(5.0, 24.0), vSeed * 50.0));
  diffuseColor.rgb = frond;
`,DC=`
  totalEmissiveRadiance += frond * 0.16 * uLight;
`;function OC(n){let t=.16+.84*Math.min(1,n/.3)**2,e=Math.sqrt(Math.max(0,1-Math.max(0,(n-.8)/.2)**2));return t*e}var UC=n=>1-.7*n;function FC(n){let t=.55+.45*Math.min(n/.7,1),e=1-Math.max(0,n-.7);return t*e}function t0(n,t,e){let i=e?[-1,0,1]:[-1,1],s=[],r=[];for(let c=0;c<=n;c++){let l=1-(1-c/n)**1.5,h=t(l);for(let u of i)s.push(u*h,l,u===0?-h*RC:0),r.push((u+1)/2,l)}let o=[];Ge(o,0,n+1,i.length);let a=new le;return a.setAttribute("position",new Wt(s,3)),a.setAttribute("uv",new Wt(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function e0(n,t,e,i){let s=wn(new hi({roughness:.5,side:ke}),{key:"garden-ribbons",uniforms:{uSway:{value:e.sway},uCurl:{value:e.curl},uTwist:{value:e.twist},uWave:{value:e.wave},uBaseColor:{value:new Q(e.baseColor)},uTipColor:{value:new Q(e.tipColor)},uMidrib:{value:e.midrib?1:0}},vertexHead:CC,vertexNormal:IC,vertex:PC,keepInsideTank:!0,fragmentHead:LC,albedo:NC,emissive:DC}),r=new dn(t,s,n.length),o=new Float32Array(n.length*4),a=new wt,c=new kt,l=new kt,h=new v;return n.forEach(({position:u,direction:f,length:d,halfWidth:m,root:_,reach:p},g)=>{c.setFromUnitVectors(Cn,f).multiply(l.setFromAxisAngle(Cn,i.range(0,dt))),h.set(m,d,m),r.setMatrixAt(g,a.compose(u,c,h)),o.set([_.x,_.y,_.z,p],g*4)}),t.setAttribute("root",new Ci(o,4)),r.castShadow=!!e.castShadow,r.receiveShadow=!0,r}function BC(n,t,e){for(let i=0,s=0;s<n.blades&&i<n.blades*8;i++){let r=t.range(0,dt),o=Math.sqrt(t.next())*n.radius,a=n.x+Math.cos(r)*o,c=n.z+Math.sin(r)*o,l=new v(t.range(-Ru,Ru),1,t.range(-Ru,Ru)).normalize(),h=n.length*t.range(.45,1.1),u=n.halfWidth*t.range(.8,1.2),f=new v(a,qe(a,c)-.02,c),d=Cu.sway+Cu.curl+u,m=Jp(a,c,d)&&$p(f,l,d)>=h;f.y>bC||!m||(e.push({position:f,direction:l,length:h,halfWidth:u,root:f,reach:h}),s++)}}function zC(n){let{x:t,z:e,fromY:i,radius:s,hairs:r}=vy,o=[];for(let a=0;a<r;a++){let c=n.range(0,dt),l=Math.sqrt(n.next())*s,h=Math.cos(c)*l,u=Math.sin(c)*l,f=t+h,d=e+u,m=new v(f,qe(f,d,i)-.01,d),_=new v(h*5+n.range(-.3,.3),1,u*5+n.range(-.3,.3)).normalize(),p=n.range(.16,.34);o.push({position:m,direction:_,length:p,halfWidth:n.range(.0045,.0065),root:m,reach:p})}return o}function kC(n,t,e){let i=new v(n.x,qe(n.x,n.z,n.fromY),n.z),s=n.jointLength*(1-Qp**(yy+1))/(1-Qp),r=(o,a,c,l)=>{let h=o.clone().addScaledVector(a,c*.8),u=c*.2;if(!Jp(h.x,h.z,n0.sway+u)||(e.push({position:o,direction:a,length:c,halfWidth:u,root:i,reach:s}),l===0))return;let f=t.chance(.35)?3:2;for(let d=0;d<f;d++){let m=a.clone();m.x+=t.range(-.7,.7),m.y+=.15,m.z+=t.range(-.7,.7),r(h,m.normalize(),c*Qp*t.range(.8,1.15),l-1)}};for(let o=0;o<n.stems;o++){let a=t.range(0,dt),c=i.clone();c.x+=Math.cos(a)*.05,c.z+=Math.sin(a)*.05;let l=new v(Math.cos(a)*.6,.9,Math.sin(a)*.6).normalize();r(c,l,n.jointLength,yy)}return i}function Sy(){let n=ln(41),t=[],e=[];for(let a of MC){BC(a,n,e);let c=new v(a.x,qe(a.x,a.z)+a.length*.45,a.z);t.push({sciName:Cu.sciName,position:c,radius:Math.max(a.radius,a.length*.45)})}let i=zC(n),s=vy;t.push({sciName:xy.sciName,position:new v(s.x,qe(s.x,s.z,s.fromY)+.14,s.z),radius:.26});let r=[];for(let a of TC){let c=kC(a,n,r);t.push({sciName:n0.sciName,position:c.clone().setY(c.y+.2),radius:.3})}return{objects:[e0(e,t0(EC,OC,!0),Cu,n),e0(i,t0(wC,UC,!1),xy,n),e0(r,t0(AC,FC,!1),n0,n)],named:t}}var HC=.27,VC=new v(1.1,.86,1),GC=.06,My=1.9,i0=22,Iu=72,s0=128,r0=2,WC=2.3,XC=2,YC=3,qC=16,by=.2,o0=3,jC=5623690,ZC=8014388,Ey=Ze({noises:{mottle:30},declarations:`
  // r: height, 0 in a valley .. 1 on the crest of a wall; g: fine ribs down the walls
  uniform sampler2D uMaze;
  uniform vec3 uValleyColor;
  uniform vec3 uWallColor;
`,uniforms:{uMaze:{value:null},uValleyColor:{value:new Q(jC)},uWallColor:{value:new Q(ZC)}},glsl:`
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
`}),Or=new v;function Pu(n,t,e,i,s,r){let o=2*i+1;for(let a=0;a<e;a++){let c=h=>a*r+(h+e)%e*s,l=0;for(let h=-i;h<=i;h++)l+=n[c(h)];for(let h=0;h<e;h++)t[c(h)]=l/o,l+=n[c(h+i+1)]-n[c(h-i)]}}function a0(n,t,e,i,s){Pu(n,e,i,s,1,i),Pu(e,t,i,s,i,1),Pu(t,e,i,s,1,i),Pu(e,t,i,s,i,1)}function KC(n,t){let e=Float32Array.from({length:n*n},()=>t.range(-1,1)),i=new Float32Array(e.length),s=new Float32Array(e.length),r=new Float32Array(e.length);for(let o=0;o<qC;o++){a0(e,i,r,n,XC),a0(e,s,r,n,YC);let a=1/0,c=-1/0;for(let l=0;l<e.length;l++)e[l]+=i[l]>s[l]?by:-by,a=Math.min(a,e[l]),c=Math.max(c,e[l]);for(let l=0;l<e.length;l++)e[l]=at(-1,1,(e[l]-a)/(c-a))}return e}function $C(n,t,e){let i=t*e,s=new Float32Array(i*i),r=(o,a)=>n[a%t*t+o%t];for(let o=0;o<i;o++){let a=Math.floor(o/e),c=o/e-a;for(let l=0;l<i;l++){let h=Math.floor(l/e),u=l/e-h,f=at(r(h,a),r(h+1,a),u),d=at(r(h,a+1),r(h+1,a+1),u);s[o*i+l]=at(f,d,c)}}return s}function JC(n,t,e){let i=Float32Array.from(n,()=>e.next()),s=new Float32Array(n.length),r=a=>(a+t)%t,o=(a,c)=>n[r(c)*t+r(a)];for(let a=0;a<t;a++)for(let c=0;c<t;c++){let l=o(c+1,a)-o(c-1,a),h=o(c,a+1)-o(c,a-1),u=Math.hypot(l,h)||1,f=0;for(let d=-o0;d<=o0;d++){let m=r(Math.round(c+l/u*d)),_=r(Math.round(a+h/u*d));f+=i[_*t+m]}s[a*t+c]=f/(2*o0+1)}return s}function QC(){let n=ln(5),t=s0*r0,e=$C(KC(s0,n),s0,r0),i=new Float32Array(e.length);a0(e,i,new Float32Array(e.length),t,r0);let s=JC(i,t,n),r=new Uint8Array(t*t*2);for(let a=0;a<i.length;a++)r[a*2]=At(i[a]*.62+.5,0,1)*255,r[a*2+1]=At(.5+(s[a]-.5)*2.4,0,1)*255;let o=new Yi(r,t,t,Ki,bn);return o.wrapS=wi,o.wrapT=wi,o.magFilter=Be,o.minFilter=Zi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function tI(){let n=new Dn,t=new Q,e=(r,o)=>{Or.set(Math.sin(r)*Math.cos(o),Math.cos(r),Math.sin(r)*Math.sin(o));let a=1+.14*(xe(Or.x*2.1+4,Or.y*2.1,Or.z*2.1)-.5);Or.multiplyScalar(HC*a).multiply(VC),Or.y+=GC,t.setScalar(at(.4,1,lt(1.8,1.1,r)));let c=.5*WC*r/My;return n.add(Or,t,0,.5+c*Math.cos(o),.5+c*Math.sin(o))},i=e(0,0),s=n.vertexCount;for(let r=1;r<=i0;r++)for(let o=0;o<Iu;o++)e(r/i0*My,o/Iu*dt);return Gn(n.indices,s,Iu,i),Ge(n.indices,s,i0,Iu,{wrap:!0,flip:!0}),n.toGeometry()}function wy(){Ey.uniforms.uMaze.value=QC();let n=new Ht(tI(),Ke(Ey,{fluorescence:.26}));return n.castShadow=!0,n.receiveShadow=!0,n}var Lu=4,Nu=18,eI=.1,Ty=.012,nI=.03,c0=new v,Ay=new v;function Jo(n,t,{radius:e,thickness:i,colorAt:s,edgeGlow:r=.6,seed:o=0}){let a=(h,u,f)=>(c0.set(Math.cos(h)*u,eI,Math.sin(h)*u).applyMatrix4(t.matrix),Tu(c0,Ay),c0.addScaledVector(Ay,f*t.scale).applyMatrix4(t.inverse)),c=n.add(a(0,0,Ty+i),s(0)),l=n.vertexCount;for(let h=1;h<=Lu+1;h++){let u=h>Lu,f=Math.min(h/Lu,1),d=u?-nI:Ty+i*(1-f*f);for(let m=0;m<Nu;m++){let _=m/Nu*dt,p=.7+.6*xe(Math.cos(_)*1.4+o,Math.sin(_)*1.4,o),g=e*p*(u?1.05:f);n.add(a(_,g,d),s(f),r*f**3)}}Gn(n.indices,l,Nu,c),Ge(n.indices,l,Lu+1,Nu,{wrap:!0,flip:!0})}var iI=[{height:.03,radius:.5,facing:.9,span:4.9,lift:.06,climb:.05},{height:.1,radius:.41,facing:.2,span:4.5,lift:.07,climb:-.06},{height:.17,radius:.31,facing:1.7,span:4.7,lift:.07,climb:.06},{height:.24,radius:.19,facing:.6,span:5.3,lift:.07,climb:-.05}],l0=52,h0=9,sI=13787692,rI=16767416,oI=Ze({noises:{wobble:5,dots:120,mottle:24},instanced:!0,glsl:`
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
`}),Du=new v,Tc=new Q;function aI(n,t,e,i){let s=n.vertexCount;for(let r=0;r<=l0;r++){let o=r/l0,a=t.facing+(o-.5)*t.span,c=Math.sin(Math.PI*o)**.4,l=.86+.2*xe(a*2.2+e*9,e*5,2)+.05*Math.sin(a*7+e*4),h=Math.sin(a*6+e*8)*.07*t.radius;for(let u=0;u<=h0;u++){let f=u/h0,d=t.radius*(.08+.92*f)*l*c,m=(xe(a*9,f*9,e)-.5)*.02,_=t.height+t.lift*f**2+t.climb*(o-.5)*f+(h*f+m)*f;Du.set(Math.cos(a)*d,_,Math.sin(a)*d);let p=.78+.44*xe(a*14,f*16,e*3);Tc.copy(i.body).multiplyScalar(p*(.6+.4*lt(0,.5,f))).lerp(i.rim,lt(.88,1,f)*.9),n.add(Du,Tc,lt(.75,1,f),a,f)}}Ge(n.indices,s,l0+1,h0+1)}function cI(n,t){let i=[{height:-.06,radius:.11},{height:.12,radius:.075},{height:.26,radius:.03}],s=n.vertexCount;Tc.copy(t.body).multiplyScalar(.55);for(let{height:r,radius:o}of i)for(let a=0;a<8;a++){let c=a/8*dt;Du.set(Math.cos(c)*o,r,Math.sin(c)*o),n.add(Du,Tc)}Ge(n.indices,s,i.length,8,{wrap:!0})}function Ry(n){let t={body:new Q(sI),rim:new Q(rI)},e=new Dn;iI.forEach((r,o)=>aI(e,r,o,t)),cI(e,t),Jo(e,n,{radius:.24,thickness:.03,seed:5,colorAt:r=>Tc.copy(t.body).multiplyScalar(.6).lerp(t.rim,lt(.7,1,r)*.8)});let i=Ke(oI,{fluorescence:.35,roughness:.7}),s=new dn(e.toGeometry(),i,1);return s.setMatrixAt(0,new wt),s.setColorAt(0,new Q(1,1,1)),s.castShadow=!0,s.receiveShadow=!0,s}var Cy=.27,Py=.078,u0=Py/2.5,Iy=.14,f0=.04,Ac=7,d0=12,Qo={column:0,disc:1,fringe:2},lI=Ze({noises:{mottle:60},instanced:!0,glsl:`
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
`}),Rc=new v,Ur=new v;function hI(){let n=new Dn,t=new Q(1,1,1),e=(a,c,l)=>{for(let h=0;h<Ac;h++){let u=h/Ac*dt;Rc.set(Math.cos(u)*a,c,Math.sin(u)*a),n.add(Rc,t,0,a/f0,l)}};e(.022,-.012,Qo.column),e(.037,.044,Qo.column),Ge(n.indices,0,2,Ac,{wrap:!0});let i=n.vertexCount;e(.016,.044,Qo.disc),e(f0,.05,Qo.disc),Ge(n.indices,i,2,Ac,{wrap:!0,flip:!0});let s=n.add(Rc.set(0,.041,0),t,0,0,Qo.disc);Gn(n.indices,i,Ac,s);let r=[{turn:0,rootRadius:.038,rootHeight:.05,tipRadius:.059,tipHeight:.054},{turn:.5,rootRadius:.035,rootHeight:.051,tipRadius:.051,tipHeight:.065}],o=.55*Math.PI/d0;for(let{turn:a,rootRadius:c,rootHeight:l,tipRadius:h,tipHeight:u}of r)for(let f=0;f<d0;f++){let d=(f+a)/d0*dt,m=[[d-o,c,l],[d+o,c,l],[d,h,u]];for(let[_,p,g]of m)Rc.set(Math.cos(_)*p,g,Math.sin(_)*p),n.indices.push(n.add(Rc,t,0,p/f0,Qo.fringe))}return n.toGeometry()}function uI(n,t){let e=[],i=Math.ceil(Cy/u0);for(let s=-i;s<=i;s++)for(let r=-i;r<=i;r++){let o=(r+n.range(-.4,.4))*u0,a=(s+n.range(-.4,.4))*u0,c=Math.hypot(o,a)/Cy,l=.7+.5*xe(o*9+t,a*9,t);c<=l&&e.push({across:o,along:a,fromMiddle:c})}return e.sort((s,r)=>s.fromMiddle-r.fromMiddle)}function fI({x:n,z:t,fromY:e},i){let s=new v(n,qe(n,t,e),t);Tu(s,Ur);let r=new kt().setFromUnitVectors(Cn,Ur),o=Ur.clone().multiplyScalar(Iy),a=Ur.clone().negate(),c=[];for(let{across:l,along:h,fromMiddle:u}of uI(i,n*7+t*13)){let f=new v(l,0,h).applyQuaternion(r).add(s).add(o),d=gy(f,a,Iy*3,Ur),m=i.range(.75,1)*(1-.3*u*u),_=c.some(p=>p.position.distanceTo(f)<Py*(m+p.size)/2);!d||Ur.y<-.1||_||c.push({position:f,size:m,facing:Ur.clone()})}return{middle:s,polyps:c}}function Ly(n){let t=ln(97),e=[],i=[];for(let u of n){let f=fI(u,t);e.push(f.middle);for(let d of f.polyps)i.push({...d,color:u.color})}let s=Ke(lI,{fluorescence:.32,roughness:.6}),r=new dn(hI(),s,i.length),o=new wt,a=new kt,c=new kt,l=new v,h=new Q;return i.forEach(({position:u,size:f,facing:d,color:m},_)=>{d.x+=t.range(-.12,.12),d.z+=t.range(-.12,.12),a.setFromUnitVectors(Cn,d.normalize()),a.multiply(c.setFromAxisAngle(Cn,t.range(0,dt))),l.set(f,f*t.range(.8,1.3),f),r.setMatrixAt(_,o.compose(u,a,l)),r.setColorAt(_,h.set(m).multiplyScalar(t.range(.62,.9)))}),r.receiveShadow=!0,{object:r,middles:e}}var dI={blue:{seed:41,bodyColor:3812508,tipColor:12178687,limbs:9,limbLength:.48,limbRadius:.066,spread:1,wander:.2},green:{seed:77,bodyColor:2920277,tipColor:16052169,limbs:8,limbLength:.56,limbRadius:.058,spread:.8,wander:.11}},Dy=[{steps:7,sides:8,forkChance:.5},{steps:5,sides:7,forkChance:.3},{steps:4,sides:6,forkChance:0}],pI=.36,mI=1.3,gI=.85,_I=540,p0=5,xI=1.7,yI=1.5,vI=Ze({noises:{grain:30},glsl:`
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
`}),SI=Ze({instanced:!0,glsl:`
  // The hollow of a cup lies in shadow; its lip catches the light.
  diffuseColor.rgb *= gl_FrontFacing ? 0.7 + 0.3 * vPatch.y : 0.3;
`}),On=new v,Ny=new v,Oy=new Q,Uy=n=>lt(.8,1,n)**1.5;function Fy(n,t,e){let i=.55+.45*lt(-.05,.3,e);return Oy.copy(n.bodyColor).lerp(n.tipColor,Uy(t)).multiplyScalar(i)}function MI(n,t,e,i,s,r){let{random:o,variety:a}=n,c=[],l=t.clone(),h=e.clone();for(let u=0;u<=r;u++){let f=1-(1-u/r)**mI;u>0&&(h.x+=o.range(-1,1)*a.wander,h.z+=o.range(-1,1)*a.wander,h.y+=.09,h.normalize(),l.addScaledVector(h,(f-c.at(-1).along)*i));let d={along:f,centre:l.clone(),axis:h.clone(),side:new v,other:new v,radius:s*at(1,pI,f**1.6)*o.range(.93,1.07)};wu(d.axis,c.at(-1)?.side,d.side,d.other),c.push(d)}return c}function bI(n,t,e){let i=t*(n.length-1),s=Math.min(Math.floor(i),n.length-2),r=i-s,o=n[s],a=n[s+1];return e.along=at(o.along,a.along,r),e.centre.lerpVectors(o.centre,a.centre,r),e.axis.lerpVectors(o.axis,a.axis,r).normalize(),e.side.lerpVectors(o.side,a.side,r).normalize(),e.other.crossVectors(e.side,e.axis),e.radius=at(o.radius,a.radius,r),e}function EI(n,t,e){let{mesh:i}=n,s=i.vertexCount;for(let a of t)for(let c=0;c<e;c++){$o(a,c/e*dt,a.radius,On);let l=.88+.24*xe(On.x*17,On.y*17,On.z*17);On.sub(a.centre).multiplyScalar(l).add(a.centre),i.add(On,Fy(n,a.along,On.y),Uy(a.along))}Ge(i.indices,s,t.length,e,{wrap:!0});let r=t.at(-1);On.copy(r.centre).addScaledVector(r.axis,r.radius);let o=i.add(On,n.tipColor,1);Gn(i.indices,o-e,e,o)}function wI(n,t,e){let{cups:i,random:s}=n,r=(t[0].radius+t.at(-1).radius)/2,o=Math.round(dt*r*e*_I),a=s.range(0,dt),c={centre:new v,axis:new v,side:new v,other:new v};for(let h=0;h<o;h++)bI(t,(h+s.next())/o*.95,c),$o(c,a+h*Ko,c.radius*.9,On),Ny.subVectors(On,c.centre).normalize(),i.push({position:On.clone(),direction:Ny.clone().addScaledVector(c.axis,.8).normalize(),size:c.radius*.19+.003,stretch:1,tint:Fy(n,c.along,On.y).lerp(n.tipColor,.12).clone()});let l=t.at(-1);i.push({position:l.centre.clone().addScaledVector(l.axis,l.radius*.5),direction:l.axis.clone(),size:l.radius*.5,stretch:yI,tint:n.tipColor})}function TI(n,t,e,i){let{random:s}=n;for(let r of t.slice(1,-2)){if(!s.chance(Dy[i].forkChance))continue;let o=s.range(0,dt),a=r.axis.clone().multiplyScalar(.8).addScaledVector(r.side,Math.cos(o)*.8).addScaledVector(r.other,Math.sin(o)*.8);a.x+=r.centre.x*1.2,a.y+=.25,a.z+=r.centre.z*1.2,a.normalize(),By(n,r.centre,a,e*s.range(.5,.75),r.radius*gI,i+1)}}function By(n,t,e,i,s,r){let{steps:o,sides:a}=Dy[r],c=MI(n,t,e,i,s,o);EI(n,c,a),wI(n,c,i),TI(n,c,i,r)}function AI(n){let{random:t,variety:e}=n;for(let i=0;i<e.limbs;i++){let s=i/e.limbs*dt+t.range(0,.5),r=(i%3===0?.25:.85)*e.spread,o=new v(Math.cos(s)*.09,-.08,Math.sin(s)*.09),a=new v(Math.cos(s)*r,.85,Math.sin(s)*r).normalize();By(n,o,a,e.limbLength*t.range(.85,1.1),e.limbRadius,0)}}function RI(){let n=new Dn,t=new Q(1,1,1),e=[{height:0,radius:1},{height:xI,radius:.8}];return e.forEach(({height:i,radius:s},r)=>{for(let o=0;o<p0;o++){let a=o/p0*dt;On.set(Math.cos(a)*s,i,Math.sin(a)*s),n.add(On,t,r*.5,0,r)}}),Ge(n.indices,0,e.length,p0,{wrap:!0}),n.toGeometry()}function CI(n){let t=Ke(SI,{fluorescence:.4}),e=new dn(RI(),t,n.length),i=new wt,s=new kt,r=new v;return n.forEach(({position:o,direction:a,size:c,stretch:l,tint:h},u)=>{s.setFromUnitVectors(Cn,a),r.set(c,c*l,c),e.setMatrixAt(u,i.compose(o,s,r)),e.setColorAt(u,h)}),e.receiveShadow=!0,e}function zy(n,{tint:t}){let e=dI[t],i={variety:e,random:ln(e.seed),bodyColor:new Q(e.bodyColor),tipColor:new Q(e.tipColor),mesh:new Dn,cups:[]};AI(i),Jo(i.mesh,n,{radius:.24,thickness:.03,seed:e.seed,edgeGlow:.4,colorAt:r=>Oy.copy(i.bodyColor).multiplyScalar(.75).lerp(i.tipColor,lt(.75,1,r)*.6)});let s=new Ht(i.mesh.toGeometry(),Ke(vI,{fluorescence:.4}));return s.castShadow=!0,s.receiveShadow=!0,new ce().add(s,CI(i.cups))}var II=Array.from({length:9},(n,t)=>1-(1-t/9)**1.6),PI=`
  uniform float uSway;    // how far the current carries a tip, in tank units
  uniform float uCurl;    // lasting bend of every tentacle, as the offset of its tip
  uniform float uExtend;  // 1 at full length, less when drawn in

  varying float vAlong;   // 0 at the root .. 1 at the tip
  varying float vSeed;    // a number of its own for every tentacle, 0..1

  ${Au}
`,LI=`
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
`,NI=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform vec2 uTipSpan;  // where along the tentacle the tip colour begins, and where it is full
  uniform float uGlow;

  varying float vAlong;
  varying float vSeed;

  ${_p}
`,DI=`
  float tipness = smoothstep(uTipSpan.x, uTipSpan.y, vAlong);
  vec3 flesh = mix(uBaseColor, uTipColor, tipness);
  flesh *= mix(0.8, 1.15, vSeed); // no two tentacles are quite the same shade
  flesh *= 0.55 + 0.45 * smoothstep(0.0, 0.5, vAlong); // little light reaches down among the roots
  diffuseColor.rgb = flesh;
`,OI=`
  float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += fluorescence(flesh, uGlow * (0.25 + 0.75 * tipness));
  totalEmissiveRadiance += flesh * edge * edge * 0.2 * uLight;
`;function UI(n,t,e){let i=[];for(let a of t){let c=n(a);for(let l=0;l<e;l++){let h=l/e*dt;i.push(Math.cos(h)*c,a,Math.sin(h)*c)}}let s=i.length/3;i.push(0,1,0);let r=[];Ge(r,0,t.length,e,{wrap:!0}),Gn(r,s-e,e,s);let o=new le;return o.setAttribute("position",new Wt(i,3)),o.setIndex(r),o.computeVertexNormals(),o}function Ou(n,t,e={}){let{baseColor:i=5925690,tipColor:s=15925168,tipStart:r=.8,tipEnd:o=Math.min(r+.12,1),sway:a=.05,curl:c=0,glow:l=.3,stations:h=II,sides:u=6,castShadow:f=!1}=e,d={uBaseColor:{value:new Q(i)},uTipColor:{value:new Q(s)},uTipSpan:{value:new gt(r,o)},uSway:{value:a},uCurl:{value:c},uGlow:{value:l},uExtend:{value:1}},m=wn(new hi({roughness:.42}),{key:"garden-tentacles",uniforms:d,vertexHead:PI,vertex:LI,keepInsideTank:!0,fragmentHead:NI,albedo:DI,emissive:OI}),_=new dn(UI(t,h,u),m,n.length),p=new wt,g=new kt,x=new v;return n.forEach(({position:T,normal:M,length:E,radius:b},R)=>{g.setFromUnitVectors(Cn,M),x.set(b,E,b),_.setMatrixAt(R,p.compose(T,g,x))}),_.castShadow=f,_.receiveShadow=!0,_.userData.uniforms=d,_}var Ic=.43,Cc=64,ky=[[.2,-.2],[.15,-.08],[.125,.08],[.13,.22],[.18,.31],[.28,.36],[.38,.39],[.43,.41],[.44,.43]],FI=[.425,.36,.28,.2,.11],Gy=5,Hy=700,BI=[0,.6,.86],zI=.01,kI=13349004,HI=12163694,VI=12098154,GI=16183752,WI=Ze({noises:{blotches:9,fine:70},glsl:`
  // vPatch: under the cap and down the stalk, a unit vector that points round
  // the axis; nothing on top. Leather: faint wrinkles down the stalk and out
  // under the cap, and a fine, even grain all over.
  float around = atan(vPatch.y, vPatch.x + 1e-5);
  float wrinkles = sin(around * 30.0 + 12.0 * blotches) + 0.6 * sin(around * 13.0 - 9.0 * blotches);
  wrinkles *= length(vPatch) * resolved(0.014);
  float grain = fine * resolved(0.012);
  diffuseColor.rgb *= 0.8 + 0.02 * wrinkles + 0.14 * grain + 0.2 * blotches;
  relief = wrinkles * 0.0005 + grain * 0.003;
`}),m0=new v,Vy=new Q,Fu=n=>.42+.03*lt(0,.38,n);function Wy(n,t){let e=Math.atan2(t,n),i=lt(.16,Ic,Math.hypot(n,t));return(Math.sin(e*Gy+.6)*.075+Math.sin(e*3+2)*.03)*i}function Xy(n,t,e,i){let s=1+.05*Math.sin(e*Gy+.6)*lt(.16,Ic,n);return i.set(Math.cos(e)*n*s,0,Math.sin(e)*n*s),i.y=t+Wy(i.x,i.z),i}function XI(){let n=new Dn,t=new Q(kI),e=new Q(HI),i=[...ky,...FI.map(r=>[r,Fu(r)])];i.forEach(([r,o],a)=>{let c=a>=ky.length,l=c?0:1;Vy.copy(t).lerp(e,lt(.2,.4,o));for(let h=0;h<Cc;h++){let u=h/Cc*dt;Xy(r,o,u,m0),n.add(m0,Vy,c?.5:.15,l*Math.cos(u),l*Math.sin(u))}}),Ge(n.indices,0,i.length,Cc,{wrap:!0});let s=n.add(m0.set(0,Fu(0),0),e,.5);return Gn(n.indices,s-Cc,Cc,s),n.toGeometry()}var Uu=(n,t)=>Fu(Math.hypot(n,t))+Wy(n,t),YI=n=>n<.6?1:1+1.1*Math.sin(Math.PI*(n-.6)/.4);function qI(){let n=ln(61),t=[],e=.01;for(let i=0;i<Hy;i++){let s=(.05+.92*Math.sqrt((i+.5)/Hy))*Ic,r=Xy(s,Fu(s),i*Ko,new v),{x:o,z:a}=r,c=(Uu(o+e,a)-Uu(o-e,a))/(2*e),l=(Uu(o,a+e)-Uu(o,a-e))/(2*e),h=new v(-c+.5*o/Ic,1,-l+.5*a/Ic);t.push({position:r,normal:h.normalize(),length:n.range(.05,.085),radius:n.range(.0042,.0054)})}return Ou(t,YI,{baseColor:VI,tipColor:GI,tipStart:.5,tipEnd:.8,sway:zI,curl:.008,glow:.3,stations:BI,sides:3})}function Yy(){let n=new Ht(XI(),Ke(WI,{fluorescence:.25,roughness:.65}));return n.castShadow=!0,n.receiveShadow=!0,new ce().add(n,qI())}var jI=[{x:.03,z:0,height:.28},{x:.23,z:.07,height:.21},{x:-.19,z:.1,height:.2},{x:.06,z:-.23,height:.22},{x:0,z:.24,height:.15}],qy=5,Pc=10,ZI=.048,KI=.09,jy=.012,Zy=46,Jy=.06,Qy=.12,tv=1.35,zu=.94,g0=.042,$I=[-1.1,-.5,0,.5,.84].map(n=>zu+n*g0),JI=[0,.4,.75,...$I],QI=13616550,tP=7038795,Ky=5202736,eP=15004316,nP=Ze({noises:{pitting:42},glsl:`
  // vPatch: on the bone, a unit vector that points round the stalk; nothing
  // on the flesh. Fine ribs run down the outside of every cup, and the old
  // skeleton is pitted.
  float ribs = sin(atan(vPatch.y, vPatch.x + 1e-5) * 16.0) * length(vPatch) * resolved(0.01);
  diffuseColor.rgb *= 0.78 + 0.12 * ribs + 0.3 * pitting;
  relief = ribs * 0.004 + pitting * 0.007;
`}),Bu=new v,$y=new Q;function iP(n){let t=1-.35*n,e=tv*Math.sqrt(Math.max(0,1-((n-zu)/g0)**2));return Math.max(t,e)}function sP({x:n,z:t,height:e}){let i=new v(n*.3,-.1,t*.3),s=new v(n*.75,e*.4,t*.75),r=new v(n,e,t),o=new Ga(i,s,r),a=[];for(let c=0;c<=qy;c++){let l=c/qy,h={along:l,centre:o.getPoint(l),axis:o.getTangent(l),side:new v,other:new v,radius:at(ZI,KI-jy,l)+jy*lt(.7,1,l)};wu(h.axis,a.at(-1)?.side,h.side,h.other),a.push(h)}return a}function rP(n,t,e){let i=n.vertexCount,s=t.at(-1),r=(a,c,l,h,u,f)=>{for(let d=0;d<Pc;d++){let m=d/Pc*dt;$o(a,m,c,Bu).addScaledVector(a.axis,l),n.add(Bu,h,u,f?Math.cos(m):0,f?Math.sin(m):0)}};for(let a of t)$y.copy(e.agedBone).lerp(e.bone,a.along**.7),r(a,a.radius,0,$y,0,!0);r(s,s.radius*.86,.006,e.bone,0,!1),r(s,s.radius*.8,.002,e.flesh,.2,!1),r(s,s.radius*.45,.022,e.flesh,.4,!1),Ge(n.indices,i,t.length+3,Pc,{wrap:!0}),Bu.copy(s.centre).addScaledVector(s.axis,.028);let o=n.add(Bu,e.flesh,.6);Gn(n.indices,o-Pc,Pc,o)}function oP(n,t,e,i,s){let r=new v;for(let o=0;o<Zy;o++){let a=Math.sqrt((o+.5)/Zy),c=o*Ko+s,l=$o(t,c,a*t.radius*.8,new v);r.subVectors(l,t.centre).normalize(),l.addScaledVector(t.axis,.02*(1-a*a));let h=t.axis.clone().multiplyScalar(1.15-.8*a).addScaledVector(r,1.1*a);h.x+=i.range(-.15,.15),h.y-=.12*a,h.z+=i.range(-.15,.15),h.normalize();let u=i.range(.014,.018),f=i.range(.3,.46)*at(1.1,.85,a),d=_y(e,l,h,Jy+Qy+u*tv);n.push({position:l,normal:h,radius:u,length:Math.min(f,d)})}}function ev(n){let t=ln(23),e={bone:new Q(QI),agedBone:new Q(tP),flesh:new Q(Ky)},i=new Dn,s=[];jI.forEach((a,c)=>{let l=sP(a);rP(i,l,e),oP(s,l.at(-1),n,t,c)}),Jo(i,n,{radius:.2,thickness:.05,seed:23,edgeGlow:0,colorAt:()=>e.agedBone});let r=new Ht(i.toGeometry(),Ke(nP,{roughness:.9}));r.castShadow=!0,r.receiveShadow=!0;let o=Ou(s,iP,{baseColor:Ky,tipColor:eP,tipStart:zu-g0,tipEnd:zu-.02,sway:Jy,curl:Qy,glow:.22,stations:JI,sides:8,castShadow:!0});return new ce().add(r,o)}var aP={staghorn:{build:zy,seating:{},tap:{height:.32,radius:.42}},torch:{build:ev,seating:{},tap:{height:.36,radius:.5}},plate:{build:Ry,seating:{sink:.02,upright:.75},tap:{height:.2,radius:.48}},brain:{build:wy,seating:{sink:.05},tap:{height:.1,radius:.32}},toadstool:{build:Yy,seating:{sink:.03},tap:{height:.3,radius:.46}}},cP="Zoanthus sp.",lP=.3;function nv(n){let t=[];for(let s of hc){let{build:r,seating:o,tap:a}=aP[s.kind],c=py(s,o);n.add(my(r(c,s),c)),t.push({sciName:s.sciName,position:c.position.clone().addScaledVector(c.up,a.height*c.scale),radius:a.radius*c.scale})}let e=Ly(R_);n.add(e.object);for(let s of e.middles)t.push({sciName:cP,position:s,radius:lP});let i=Sy();return n.add(...i.objects),t.push(...i.named),{named:t}}function iv(n){let t=new Eo(15134719,3.7);t.position.set(.9,11,1.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.bias=-.002,t.shadow.normalBias=.02,Object.assign(t.shadow.camera,{left:-ft.halfWidth-1.1,right:ft.halfWidth+2.1,top:ft.halfDepth+.9,bottom:-ft.halfDepth-.9,near:4,far:13});let e=new qa(14085887,9073488,1.1),i=new Eo(14281983,.75);return i.position.set(0,2.5,8),n.add(t,e,i),{lamp:t,bounce:e,room:i}}var hP=9,uP=500,fP=350,dP=24,ku=new Za,sv=new gt,Hu=new v,Ms=new v;function rv({canvas:n,camera:t,getLife:e,bottleTarget:i,scenery:s,on:r}){function o(f){for(let d=1;d<24;d++)if(Ms.lerpVectors(t.position,f,d/24),Math.abs(Ms.x)<ft.halfWidth&&Math.abs(Ms.z)<ft.halfDepth&&Ms.distanceTo(f)>.14&&Jt(Ms.x,Ms.y,Ms.z)<0)return!0;return!1}function a(f,d,m,_){let p=null,g=dP,x=_/2/Math.tan(t.fov*Math.PI/360);for(let T of e().animals){let{position:M}=T.view;if(Hu.copy(M).project(t),Hu.z>1)continue;let E=(Hu.x*.5+.5)*m-f,b=(.5-Hu.y*.5)*_-d,R=T.length*.4/t.position.distanceTo(M)*x,y=Math.hypot(E,b)-R;y<g&&!o(M)&&(g=y,p=T)}return p&&{animal:p,miss:g}}function c(){let f=null,d=1/0;for(let m of s){let _=ku.ray.distanceSqToPoint(m.position);if(_>m.radius*m.radius)continue;let p=t.position.distanceTo(m.position)-Math.sqrt(m.radius*m.radius-_);ku.ray.at(p,Ms),p<d&&!o(Ms.clone())&&(d=p,f=m)}return f}let l=-1/0;function h(f,d,m,_){sv.set(f/m*2-1,1-d/_*2),ku.setFromCamera(sv,t);let p=ku.intersectObject(i)[0],g=a(f,d,m,_),x=g&&p&&t.position.distanceTo(g.animal.view.position)<p.distance;if(p&&!x){r.bottle();return}let T=c();if(g&&!(T&&g.miss>7)){let{animal:E}=g;r.name({sciName:iy[E.species],anchor:b=>b.copy(E.view.position).setY(E.view.position.y+E.length*.4+.1)});return}if(T){r.name({sciName:T.sciName,anchor:E=>E.copy(T.position).setY(T.position.y+T.radius*.75)});return}r.nothing();let M=performance.now();M-l<fP&&r.home(),l=M}let u=null;return n.addEventListener("pointerdown",f=>{u=f.isPrimary?{x:f.clientX,y:f.clientY,at:performance.now()}:null}),n.addEventListener("pointerup",f=>{if(!u)return;let d=Math.hypot(f.clientX-u.x,f.clientY-u.y),m=performance.now()-u.at;if(u=null,d>hP||m>uP)return;let _=n.getBoundingClientRect();h(f.clientX-_.left,f.clientY-_.top,_.width,_.height)}),{tap:h}}var pP=8e3;function ov(n){let[t,e]=new Uint32Array(n,0,2),i=8,s=new Int16Array(n,i,t*3);i+=s.byteLength;let r=new Uint8Array(n,i,t);i+=t+t%2;let o=new Uint16Array(n.slice(i,i+e*2)),a=Float32Array.from(s,l=>l/pP),c=new le;return c.setAttribute("position",new be(a,3)),c.setIndex(new be(o,1)),c.computeVertexNormals(),{geometry:c,occlusion:r}}function mP(n,t){let e=n.attributes.position,i=n.attributes.normal,s=new Float32Array(e.count*3),r=new Q(11048058),o=new Q(7170876),a=new Q(9060210),c=new Q(12745366),l=new Q(3878952),h=new Q(10111532),u=new Q(6126136),f=new Q(14207408),d=new Q;for(let m=0;m<e.count;m++){let _=e.getX(m),p=e.getY(m),g=e.getZ(m),x=xe(_*2.3,p*2.3,g*2.3+20),T=xe(_*6+4,p*6,g*6),M=xe(_*1.2+30,p*1.2,g*1.2);d.copy(r).lerp(o,Math.max(0,M-.55)*1.1);let E=x+(xe(_*9,p*9+5,g*9)-.5)*.22,b=Math.min(1,Math.max(0,(E-.52)*11));d.lerp(T>.56?c:a,b*.78);let R=xe(_*13+2,p*13,g*13+8);if(R>.66){let C=xe(_*3.1+50,p*3.1,g*3.1),P=C>.58?h:C<.42?u:f;d.lerp(P,Math.min(1,(R-.66)*7)*.65)}let y=Jt(_+i.getX(m)*.35,p+i.getY(m)*.35,g+i.getZ(m)*.35),A=Math.min(1,Math.max(.12,(y+.02)/.3));d.lerp(l,(1-A)*.55).multiplyScalar(.75+T*.5),d.lerp(l,Math.min(.85,(1-t[m]/255)*1.15)),d.toArray(s,m*3)}n.setAttribute("color",new be(s,3))}var gP=Ze({noises:{coarse:14,medium:31,fine:83,pitted:22,bumps:8,smallBumps:19},glsl:`
    float rockGrain = coarse * 0.4 + medium * 0.35 + fine * 0.25;
    float rockPores = smoothstep(0.2, 0.45, pitted);
    diffuseColor.rgb *= (0.5 + rockGrain * 1.1) * (0.62 + 0.38 * rockPores);

    // Relief is kept coarser than the colour: fine bumps turn to speckle at a distance.
    float closeUp = smoothstep(8.0, 2.5, length(vViewPosition));
    float rockRelief = bumps * 0.7 + smallBumps * 0.3 * closeUp;
    relief = rockRelief * 0.07 + rockPores * 0.015 * closeUp;
  `}),_P=Ze({noises:{grains:46,fine:130,patches:5,ripples:7,dark:[170,3],pale:[135,11]},glsl:`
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
  `}),av={fluorescence:0};function xP(n){let{geometry:t,occlusion:e}=ov(n);mP(t,e),xp(t);let i=new Ht(t,Ke(gP,{roughness:.95,...av}));return i.castShadow=!0,i.receiveShadow=!0,i}function yP(){let n=ft.halfWidth*2-.04,t=ft.halfDepth*2-.04,e=new Ln(n,t,70,60).rotateX(-Math.PI/2),i=e.attributes.position;for(let o=0;o<i.count;o++)i.setY(o,cn(i.getX(o),i.getZ(o)));e.computeVertexNormals(),Uo(e,15129803),xp(e);let s=new Ht(e,Ke(_P,{roughness:1,...av}));s.receiveShadow=!0;let r=new Ht(new zn(n,.3,t),Tn({color:12431514,roughness:1}));return r.position.y=.1,[s,r]}function cv(n,t){n.add(xP(t),...yP())}var{halfWidth:gi,halfDepth:Un,height:_i,waterLevel:lv,glassThickness:hn}=ft,Fr=-.1;function Wn(n,t,e,i){return new Ht(new zn(n,t,e),i)}function hv(n,t){let e=ts(128,128),i=e.getContext("2d"),s=i.createRadialGradient(64,64,0,64,64,64);return s.addColorStop(0,n),s.addColorStop(1,t),i.fillStyle=s,i.fillRect(0,0,128,128),new Kn(e)}function vP(){let n=new ze({side:Qe,depthWrite:!1,uniforms:Qi,vertexShader:`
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
    `});return new Ht(new ys(45,32,16),n)}function SP(){let n=ts(1024,512),t=n.getContext("2d"),e=ln(5),i=4,s=n.height/i;for(let o=0;o<i;o++){let a=o*s;t.fillStyle=`hsl(${e.range(25,29)} 42% ${e.range(42,50)}%)`,t.fillRect(0,a,n.width,s),t.save(),t.beginPath(),t.rect(0,a,n.width,s),t.clip();let c=e.range(200,800),l=a+e.range(30,100);for(let h=0;h<52;h++){let u=a+h*2.6+e.range(0,2);t.strokeStyle=`hsla(${e.range(18,26)} 55% ${e.range(20,36)}% / ${e.range(.1,.38)})`,t.lineWidth=e.range(.5,2.2),t.beginPath();for(let f=0;f<=n.width;f+=16){let d=Math.exp(-(((f-c)/120)**2)),m=u>l?1:-1,_=d*m*20*Math.exp(-Math.abs(u-l)/40);t.lineTo(f,u+Math.sin(f*.006+o*2)*5+_)}t.stroke()}t.fillStyle="rgba(40, 18, 6, 0.75)",t.fillRect(0,a,n.width,2),t.restore()}let r=new Kn(n);return r.colorSpace=De,r.anisotropy=4,r.wrapS=r.wrapT=wi,r}function MP(){let n=new ce,t=SP(),e=t.clone();e.repeat.set(1,.12);let i={roughness:.42,reflection:.55},s=Tn({picture:t,...i}),r=Tn({picture:e,...i}),o=Wn(12.5,.42,7.6,[r,r,s,s,r,r]);o.position.y=Fr-.21,o.receiveShadow=!0,n.add(o);for(let l of[3.2,-3.2]){let h=Wn(11.3,.75,.22,r);h.position.set(0,Fr-.8,l),n.add(h)}for(let l of[-5.6,5.6])for(let h of[-3.2,3.2]){let u=Wn(.5,9,.5,r);u.position.set(l,Fr-4.9,h),n.add(u)}let a=new Ht(new Ln(gi*2+2.2,Un*2+2.2),new Mn({map:hv("rgba(0, 0, 0, 0.55)","rgba(0, 0, 0, 0)"),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=Fr+.004;let c=new Ht(new Ln(gi*2+5,Un*2+4.5),new Mn({map:hv("rgba(70, 150, 230, 0.33)","rgba(70, 150, 230, 0)"),transparent:!0,depthWrite:!1,blending:$a}));return c.rotation.x=-Math.PI/2,c.position.y=Fr+.006,n.add(a,c),n}function bP(){let n=new ze({side:ke,uniforms:Qi,vertexShader:`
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
    `}),t=new Ht(new Ln(gi*2,_i),n);return t.position.set(0,_i/2,-(Un+hn+.006)),t}function EP(){let n=new ce,t=X_(),e=(gi+hn)*2,i=[[e,hn,0,Un+hn/2],[e,hn,0,-(Un+hn/2)],[hn,Un*2,gi+hn/2,0],[hn,Un*2,-(gi+hn/2),0]];for(let[l,h,u,f]of i){let d=Wn(l,_i,h,t);d.position.set(u,_i/2,f),d.renderOrder=6,n.add(d)}let s=new Mn({color:12578530,transparent:!0,opacity:.4,depthWrite:!1}),r=new Mn({color:725267,transparent:!0,opacity:.45,depthWrite:!1}),o=new Mn({color:13627391,transparent:!0,opacity:.35,depthWrite:!1}),a=(l,h,u,f,d,m,_=.02)=>{let p=Wn(l,_,h,m);p.position.set(u,f,d),p.renderOrder=7,n.add(p)};for(let l of[1,-1]){a(e,hn,0,_i,l*(Un+hn/2),s),a(hn,Un*2,l*(gi+hn/2),_i,0,s),a(gi*2,.012,0,lv,l*(Un-.006),o,.014),a(.012,Un*2,l*(gi-.006),lv,0,o,.014);for(let h of[1,-1])a(.03,.03,l*(gi-.015),_i/2,h*(Un-.015),r,_i)}let c=Wn(e+.1,.07,(Un+hn)*2+.1,Tn({color:1185046,roughness:.95}));return c.position.y=Fr+.035,n.add(c,bP()),n}function wP(){let n=new ce,t=Tn({color:1842977,roughness:.35,metalness:.7,reflection:1}),e=new Mn({...wr,color:new Q(1.6,1.8,2.2)}),i=_i+1,s=Wn(3.5,.11,1.05,t);s.position.set(0,i,0);let r=Wn(3.2,.02,.8,e);r.position.set(0,i-.06,0),n.add(s,r);let o=-(Un+hn);for(let a of[-1.5,1.5]){let c=Wn(.06,1.15,.06,t);c.position.set(a,_i+.45,o);let l=Wn(.06,.06,Un+.2,t);l.position.set(a,i,o/2-.05);let h=Wn(.2,.22,.22,t);h.position.set(a,_i-.05,o),n.add(c,l,h)}return{lamp:n,diffuser:e}}function TP(){let n=new ce,t=Tn({color:1382683,roughness:.5}),e=new Ht(new li(Ni.radius-.02,Ni.radius,Ni.length-.04,24),t);e.rotation.z=Math.PI/2,e.position.x=.17;let i=new Ht(new li(.16,.16,.14,24),t);i.rotation.z=Math.PI/2,i.position.x=-hn-.07,n.add(e,i);for(let s of[.05,.1,.15]){let r=new Ht(new Wa(s,.008,6,24),t);r.rotation.y=Math.PI/2,r.position.x=.33,n.add(r)}return n.position.set(-gi,Ni.y,Ni.z),n}function AP(){let n=new ce,t=Tn({color:15328991,roughness:.4,reflection:.5}),e=Tn({color:2369578,roughness:.5}),i=Tn({color:13208122,roughness:.2,reflection:1,opacity:.78}),s=Wn(.3,.4,.6,t);s.position.set(-.06,.25,0);let r=Wn(.16,.3,.4,e);r.position.set(-.02,-.08,0);let o=new Ht(new li(.19,.19,.34,28),i);o.rotation.z=Math.PI/2,o.position.set(.26,.25,0);let a=Wn(.3,.05,.1,e);a.position.set(0,-.19,0),o.add(a),n.add(s,r,o),n.position.set(-(gi+hn/2),_i,pn.feeder.z);let c=-1;return{object:n,turn(){c=0},update(l){c<0||(c+=l/2.2,o.rotation.x=Er(Math.min(c,1))*dt,c>=1&&(c=-1))}}}function uv(n){let{lamp:t,diffuser:e}=wP(),i=AP();return n.add(vP(),MP(),EP(),t,TP(),i.object),{tableTop:Fr,feeder:i,update(s){i.update(s);let r=Qi.uLight.value;e.color.setRGB(1.6*r,1.8*r,2.2*r)}}}var gv=new MessageChannel,_v=[];gv.port1.onmessage=()=>_v.shift()();var xv=()=>new Promise(n=>{_v.push(n),gv.port2.postMessage(null)}),fv=()=>new Promise(n=>{requestAnimationFrame(n),setTimeout(n,100)}),RP=n=>new Promise(t=>setTimeout(t,n));async function dv(n){let t=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);n.flush();let e=performance.now();do await RP(1);while(n.getSyncParameter(t,n.SYNC_STATUS)!==n.SIGNALED&&performance.now()-e<1500);n.deleteSync(t)}function CP(n){let t=[],e=0,i=()=>{for(;e<n&&t.length>0;){e++;let{job:s,resolve:r}=t.shift();s().then(()=>{e--,r(),i()})}};return s=>new Promise(r=>{t.push({job:s,resolve:r}),i()})}var pv=0,mv=1,IP=n=>n.isMesh||n.isPoints;function yv(n,t,e){let i=n.getContext(),s=CP(3),r=[],o=new Set,a=new Set,c=Promise.resolve();function l({material:m}){let _=a.size;for(let p of[m].flat())a.add(n.properties.get(p).currentProgram);return a.size>_}async function h(m){let _=performance.now();if(m(),await dv(i),!(performance.now()-_<12))for(let p=0;p<2;p++)await fv()}async function u({material:m}){for(let _ of[m].flat())for(let p of Object.values(_))!p?.isTexture||o.has(p)||(o.add(p),await h(()=>n.initTexture(p)))}async function f(m){await u(m);let _=()=>{m.layers.set(pv),n.setViewport(0,0,4,4),n.shadowMap.needsUpdate=!0,n.render(t,e.camera),m.layers.set(mv)};l(m)?await h(_):_()}async function d(){let m=new Uint8Array(4),_=()=>i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,m),p=1/0;for(let g=0;g<3;g++){await fv(),_();let x=performance.now();n.shadowMap.needsUpdate=!0,n.render(t,e.camera),_(),g>0&&(p=Math.min(p,performance.now()-x))}return p}return e.camera.updateMatrixWorld(),{add(m){let _=s(()=>n.compileAsync(m,e.camera,t));m.traverse(p=>{IP(p)&&(p.layers.set(mv),r.push(p),c=c.then(()=>_).then(()=>f(p)))})},async finish(m){await c;for(let _ of r)_.layers.set(pv);m(),await dv(i),e.fillCanvas(),e.fitTo(await d())}}}function vv(n,t,e){let i=n.getContext(),{x:s,y:r}=e.shadow.mapSize,o=h=>n.properties.get(h).__webglFramebuffer,a=null,c=[],l=new Ht(new Ln(0,0),eu());return l.castShadow=!0,l.frustumCulled=!1,l.onBeforeShadow=()=>{a&&(i.bindFramebuffer(i.READ_FRAMEBUFFER,o(a)),i.blitFramebuffer(0,0,s,r,0,0,s,r,i.DEPTH_BUFFER_BIT,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,o(e.shadow.map)))},t.add(l),{keep(h,u){for(let _ of c)_.castShadow=!0;let f=new Set([l]);for(let _ of h)_.traverse(p=>f.add(p));let d=[];t.traverse(_=>{_.isMesh&&_.castShadow&&d.push(_)});let m=d.filter(_=>f.has(_));c=d.filter(_=>!f.has(_)),a?.dispose(),a=null;for(let _ of m)_.castShadow=!1;n.shadowMap.needsUpdate=!0,n.render(t,u),a=e.shadow.map,e.shadow.map=null;for(let _ of m)_.castShadow=!0;for(let _ of c)_.castShadow=!1;n.shadowMap.needsUpdate=!0}}}var Sv=[3.02,1.85];async function PP(n){let t=new Image;return t.src=n,await t.decode(),t}async function Mv(n,t,e,i){let s=fetch(i("rock.bin")).then(D=>{if(!D.ok)throw new Error(`reef-tank: no rock (${D.status})`);return D.arrayBuffer()}),r=Promise.all(["clown-color.webp","clown-normal.webp"].map(D=>PP(i(D)))),o=new $h({canvas:n,antialias:!0,powerPreference:"high-performance"});o.toneMapping=Ja,o.shadowMap.enabled=!0,o.shadowMap.type=mr;let a=new Oa,c=Q_(n,o),{lamp:l}=iv(a),h=vv(o,a,l),u=yv(o,a,c);async function f(D){let L=a.children.length,B=D();for(let Z of a.children.slice(L))u.add(Z);return await xv(),B}let d=t(),m=await f(()=>F_(a)),_=await s;await f(()=>cv(a,_));let p=await f(()=>nv(a)),g=await f(()=>k_(a));ey("clown",...await r);let x=sy(a);for(let D of d.animals)await f(()=>x.add(D));await f(()=>x.syncSpareShells(d.spareShells));let T=await f(()=>hy(a)),M=await f(()=>uv(a)),E=await f(()=>Y_(a,{home:new v(Sv[0],M.tableTop,Sv[1])})),b=new v(-ft.halfWidth+.3,ft.height+.1,pn.feeder.z),R=D=>D.position.x>(pn.bottle.x+pn.feeder.x)/2?E.mouth:b;function y(){E.busy||(t().hasPlenty?E.refuse():E.pour(()=>e.feed({...pn.bottle,delay:pc})))}rv({canvas:n,camera:c.camera,getLife:t,bottleTarget:E.hitTarget,scenery:[...p.named,g.named],on:{bottle:y,name:e.name,nothing:()=>e.name(null),home:c.goHome}});let A=new v,C=0;o.shadowMap.autoUpdate=!1;let P=()=>h.keep([...x.objects,E.object],c.camera);await u.finish(P);let N=!1;return n.addEventListener("webglcontextrestored",()=>N=!0),{debug:{renderer:o,scene:a,camera:c.camera,controls:c.controls},setTime:m.setTime,frame(D,L=D){let B=t();m.update(D),M.update(D),E.update(D),(x.update(B,D)||N)&&(N=!1,P()),g.update(D,B),T.update(B.foods,R),c.update(D),c.watchFrameTime(L),C++%2===0&&(o.shadowMap.needsUpdate=!0),o.render(a,c.camera)},feederTurns(){M.feeder.turn()},toScreen(D){return D(A).project(c.camera),A.z>1?null:[(A.x*.5+.5)*n.clientWidth,(.5-A.y*.5)*n.clientHeight]}}}function Nc(n,t,e){return Object.freeze(new v(n,t,e))}function Ev(n,{size:t,offset:e}){let[i,s,r]=e,[o,a,c]=t;return Object.freeze({center:Nc(n.x+i,n.y+s,n.z+r),a:o,b:a,c,longest:Math.max(o,a,c),shortest:Math.min(o,a,c)})}function na({center:n,a:t,b:e,c:i,longest:s,shortest:r},o,a,c,l){let h=o-n.x,u=a-n.y,f=c-n.z;if(br(h,u,f)-s>=l)return l;let d=br(h/t,u/e,f/i),m=br(h/(t*t),u/(e*e),f/(i*i));return m>1e-6?Math.min(d*(d-1)/m,l):-r}var Ee=Nc(ni.x,ni.crownY,ni.z),Vu=.5,LP=1.15;function Dc(n){return n.distanceTo(Ee)<LP}var bv=.2,Ui=Object.freeze({x:ft.halfWidth-bv,z:ft.halfDepth-bv}),Br=Object.freeze([bs(-.95,1.45),bs(.55,1.5),bs(1.75,1.05)]),NP=.24,DP=Object.freeze([...hc.map(n=>Object.freeze({x:n.x,z:n.z,radius:n.keepOut})),Object.freeze({x:ni.x,z:ni.z,radius:Vu}),...Br.map(({x:n,z:t})=>Object.freeze({x:n,z:t,radius:NP}))]);function Xn(n,t){for(let e of DP)if(Math.hypot(n-e.x,t-e.z)<e.radius)return!0;return!1}var ea=Object.freeze(hc.map(({x:n,z:t,fromY:e=4,keepOut:i,spread:s})=>Ev(Nc(n,qe(n,t,e)+i,t),s))),OP=Ev(Ee,C_);function zr(n,t,e){let i=1/0;for(let s=0;s<ea.length;s++)i=na(ea[s],n,t,e,i);return i}function Es(n,t,e){let{x:i,y:s,z:r}=Ee,o=br(n-i,t-s,e-r)-Vu;return na(OP,n,t,e,o)}function wv(n,t,e){let i=n+ft.halfWidth-Ni.length,s=br(0,t-Ni.y,e-Ni.z)-Ni.radius;return i>0&&s>0?br(i,s,0):Math.max(i,s)}function bs(n,t,e){return Nc(n,qe(n,t,e),t)}function Tv(n){let t={};for(let[e,[i,s,r]]of Object.entries(n))Xn(i,s)||(t[e]=Object.freeze({position:bs(i,s,r)}));return Object.freeze(t)}function _0(n){let t=n.filter(([e,i])=>!Xn(e,i));return Object.freeze(t.map(([e,i])=>bs(e,i)))}function ta(n,t,e,i,s,r){return Object.freeze({position:Nc(n,t,e),outward:Object.freeze(new v(i,s,r).normalize())})}var si=Object.freeze({arch:ta(-.5,1.72,-.3,.25,-.1,1),shelf:ta(-.45,1.83,.17,.1,0,1),nook:ta(-1.93,2.03,-.2,-.2,.1,1),back:ta(-1.16,1.74,-1.13,.3,.1,-1),gate:ta(-1.1,1.55,0,.5,0,1),gap:ta(.45,1,-.67,-.2,.2,.8)}),Yn=bs(.15,1.02),Lc=bs(-.62,-.22),Gu=_0([[-.62,-.22],[-.5,-.06],[-.78,-.1],[-.7,-.38]]);function Av(n,t){return t.set(Lc.x-.08,Lc.y+.34+n*.2,Lc.z+.18)}var Rv=bs(-1.42,-.2,2.55),Wu=Tv({"pillar-foot":[-1,-.42],"shelf-tip":[0,-.05],"shelf-back":[-.45,-.75],"shelf-left":[-1.1,-.1],"shelf-lip":[-.3,0],"shelf-middle":[-.75,-.55]}),Oc=bs(.3,1.35),Uc=Object.freeze({minX:-1.9,maxX:.85,minZ:1,maxZ:1.65}),Fc=Tv({"left-foot":[-.5,.7],"left-shoulder":[-.4,.2,1.2],"front-stone":[-.25,1],"right-foot":[.3,.75],"right-step":[.8,.85],"anemone-rock":[.1,.2,1.2]}),Cv=_0([[.2,.95],[.95,.95],[1.4,.95]]),Iv=_0([[-2.2,1],[-2.2,.4],[-2.15,-.2]]),Pv=Object.freeze({clown:Object.freeze([]),gramma:Object.freeze(Object.keys(si)),firefish:Object.freeze([]),shrimp:Object.freeze(Object.keys(Wu)),hermit:Object.freeze(Object.keys(Fc))});var UP=Object.freeze({clown:Object.freeze({swims:!0,hosted:!0,cruise:.95,fleePace:3.6,tilt:0}),gramma:Object.freeze({swims:!0,hosted:!1,cruise:.95,fleePace:3.6,tilt:0}),firefish:Object.freeze({swims:!0,hosted:!1,cruise:.8,fleePace:5.5,tilt:.2}),shrimp:Object.freeze({swims:!1,hosted:!1,stride:.24,stepUp:.1,turnRate:2.4,carriage:.09,girth:.05,spine:Object.freeze([[-.72,.045],[-.55,.05],[-.3,.06],[.35,.1]]),lurches:!1}),hermit:Object.freeze({swims:!1,hosted:!1,stride:.17,stepUp:.05,turnRate:1.5,carriage:.12,girth:.085,spine:Object.freeze([[-.9,.11],[-.4,.07],[.3,.07]]),lurches:!0})}),Lv=Object.freeze(["bold","curious","social","active"]);function ia(n,t,e,i,s,r,o){return Object.freeze({id:n,species:t,length:e,traits:Object.freeze(i),rest:s,start:Object.freeze(r),heading:o})}function x0(n,t,e,i){return new v(n.x+t,n.y+e,n.z+i)}var ws=Object.freeze([ia("clown-female","clown",.8,{bold:.82,curious:.45,social:.6,active:.55},90,x0(Ee,.3,.2,.05),.4),ia("clown-male","clown",.59,{bold:.5,curious:.75,social:.85,active:.8},58,x0(Ee,-.35,.26,.3),-.5),ia("gramma","gramma",.6,{bold:.4,curious:.7,social:.3,active:.6},74,si.arch.position.clone(),.25),ia("firefish","firefish",.63,{bold:.18,curious:.5,social:.5,active:.4},46,x0(Yn,0,.55,.05),-.9),ia("shrimp","shrimp",.5,{bold:.6,curious:.55,social:.9,active:.5},66,Lc.clone(),.3),ia("hermit","hermit",.34,{bold:.7,curious:.85,social:.2,active:.35},82,Oc.clone(),-1.2)]),y0=.41;function Xu({position:n,forward:t,length:e},i){return i.copy(n).addScaledVector(t,e*y0)}var FP=4,BP=6,zP=5,kP=14,HP=1.1;function Nv(){return{position:new v,forward:new v(0,0,1),up:new v(0,1,0),velocity:new v,effort:0,alarm:0,display:0,picking:0,withdrawn:0}}function VP(){return{...Nv(),feeding:!1,resting:!1,posing:!1,shell:0,client:null}}function GP(){return{aim:new v,pace:1,gaze:new v,gazing:!1,hovering:!1,display:!1,posing:!1,picking:!1,feeding:!1,resting:!1,withdrawn:!1,outing:!1,client:null}}function Dv(n){let{intent:t}=n;t.aim.copy(n.position),t.pace=1,t.gazing=!1,t.hovering=!1,t.display=!1,t.posing=!1,t.picking=!1,t.feeding=!1,t.resting=!1,t.withdrawn=!1,t.outing=!1,t.client=null}function Ov(n,t,e,i){let s={id:n.id,species:n.species,length:n.length,view:VP(),index:t,role:n,kind:UP[n.species],habits:i,mind:e,position:n.start.clone(),velocity:new v,forward:new v(Math.sin(n.heading),0,Math.cos(n.heading)),up:new v(0,1,0),effort:0,alarm:0,display:0,picking:0,withdrawn:0,before:Nv(),intent:GP(),activity:"home",goal:null,lastChoice:null,recentPlaces:[],blocked:!1,startled:0,dash:0,chase:{target:null,timeLeft:0,struck:!1},carrying:null,quarry:null,quarryFor:0,chewing:0,lastMealAt:-1/0,wasOut:!1,bitesThisOuting:0,motion:null};return Yu(s),qu(s,1),s}function Yu(n){let{before:t}=n;t.position.copy(n.position),t.forward.copy(n.forward),t.up.copy(n.up),t.velocity.copy(n.velocity),t.effort=n.effort,t.alarm=n.alarm,t.display=n.display,t.picking=n.picking,t.withdrawn=n.withdrawn}function Uv(n,t){let{intent:e}=n,i=e.withdrawn?kP:HP;n.alarm=Math.max(0,n.alarm-t/FP),n.chewing=Math.max(0,n.chewing-t),n.display=at(n.display,e.display?1:0,Qt(BP,t)),n.picking=at(n.picking,e.picking?1:0,Qt(zP,t)),n.withdrawn=at(n.withdrawn,e.withdrawn?1:0,Qt(i,t))}function qu(n,t){let{view:e,before:i,intent:s}=n;e.position.lerpVectors(i.position,n.position,t),e.velocity.lerpVectors(i.velocity,n.velocity,t),e.up.lerpVectors(i.up,n.up,t).normalize(),e.forward.lerpVectors(i.forward,n.forward,t).normalize(),e.effort=at(i.effort,n.effort,t),e.alarm=at(i.alarm,n.alarm,t),e.display=at(i.display,n.display,t),e.picking=at(i.picking,n.picking,t),e.withdrawn=at(i.withdrawn,n.withdrawn,t),e.feeding=s.feeding||n.chewing>0,e.resting=s.resting,e.posing=s.posing,e.client=s.client?s.client.view.position:null}var WP=130,Bc=960,Fv=Object.freeze({digesting:.8,idle:.975}),XP=Object.freeze([Object.freeze({size:.045,rate:.07}),Object.freeze({size:.03,rate:.023})]),YP=.1;function zv(n){return n.anemone.sinceMeal>=Bc}function kv(n){n.anemone.sinceMeal=0}function Bv(n,t){if(n.anemone.sinceMeal<WP)return Fv.digesting;let e=Fv.idle;for(let i of XP)e+=Math.sin(t*i.rate)*i.size;return e}function Hv(n){let t={openness:Bv(n,0)};return{view:t,digest(e){n.anemone.sinceMeal=Math.min(Bc,n.anemone.sinceMeal+e)},follow(e,i){t.openness=at(t.openness,Bv(n,i),Qt(YP,e))}}}var kr=Object.freeze({fullness:38,rest:20,calm:45}),is=100,Vv=Object.freeze({down:.15,up:.25}),Gv=Object.freeze({min:.05,max:.98}),v0=40,S0=5,qP=.9,jP=900,Wv=Object.freeze({pair:.92,neighbours:.35}),Xv=Object.freeze({pair:.8,neighbours:.12}),ZP=.05,KP=.13,$P=.35,JP=.9,Yv=(n,t)=>n.species==="clown"&&t.species==="clown";function M0(n,t){let e=n.traits[t];return{min:Math.max(Gv.min,e-Vv.down),max:Math.min(Gv.max,e+Vv.up)}}function Fi(n,t,e){let{traits:i}=n.mind,{min:s,max:r}=M0(n.role,t);i[t]=At(i[t]+e,s,r)}function Qs(n,t,e=0,i=1){let{mind:s}=n;s.confidence=At(s.confidence+t,e,i)}function Hr(n,t,e){let{places:i}=n.mind.memory;i[t]=At((i[t]??0)+e,0,v0)}function zc(n,t){return n.mind.memory.places[t]??0}function qv(n,t,e,i){let{scares:s}=n.mind.memory;s.unshift({x:t,z:e,weight:i}),s.length=Math.min(s.length,S0)}function b0(n,t,e){let i=0;for(let s of n.mind.memory.scares){let r=Math.hypot(s.x-t,s.z-e);i+=s.weight*At(1-r/qP,0,1)}return i}function E0(n,t){let{scares:e}=n.mind.memory;for(let i=e.length-1;i>=0;i--)e[i].weight-=t/jP,e[i].weight<=0&&e.splice(i,1)}function ju(n,t){return`${n}+${t}`}function jv(n,t){return n.index<t.index?ju(n.id,t.id):ju(t.id,n.id)}function Zv(n,t){return Yv(n,t)?Wv.pair:Wv.neighbours}function w0(n,t){return{min:Yv(n,t)?Xv.pair:Xv.neighbours,max:1}}function sa(n,t,e){return n.bonds[jv(t,e)]}function ss(n,t,e,i){let s=jv(t,e),r=n.bonds[s],o=i>0?i*(1.05-r)*.8:i,{min:a,max:c}=w0(t,e);n.bonds[s]=At(r+o,a,c)}function ra(n,t){let{needs:e}=n.mind;e.fullness=Math.min(is,e.fullness+t)}function kc(n,t){let{needs:e}=n.mind;e.calm=At(e.calm+t,kr.calm,is)}function QP(n){return KP*(1.3-.6*n.mind.traits.active)}function Kv(n,t){let{needs:e}=n.mind,i=n.activity==="home"||n.activity==="nap";e.fullness=Math.max(kr.fullness,e.fullness-ZP*t),n.intent.resting||(e.rest=Math.max(kr.rest,e.rest-QP(n)*t)),e.calm=Math.min(is,e.calm+(i?JP:$P)*t),E0(n,t)}var T0=!0,tL=2,eL=.25,nL=.02,iL=.06,sL=.7,rL=2,tr=Object.freeze({tries:30,pickyTries:24,unease:.5,maxX:2.05,maxZ:1.7,rockClearance:.32,coralClearance:.25,anemoneClearance:.4}),oL=Object.freeze(new v(0,3.4,.9));function we(n,t,e,i=null){return{kind:n,timeLeft:t,run:e,finish:i,client:null}}function $v(n,t,e){n.goal||(n.goal=n.habits.plan(n,t),n.blocked=!1);let{goal:i}=n;n.activity=i.kind,i.timeLeft-=e,n.blocked&&(i.timeLeft=Math.min(i.timeLeft,tL)),(i.run(e)===T0||i.timeLeft<=0)&&n.goal===i&&(n.goal=null,i.finish&&i.finish())}function Zu(n){n.goal=null}function rs(n,t,e){let i=([c,l])=>Math.max(nL,l)*(c===n.lastChoice?eL:1),s=0;for(let c of e)s+=i(c);let r=t.random.next()*s,o=e[e.length-1];for(let c of e)if(r-=i(c),r<=0){o=c;break}let[a]=o;return n.lastChoice=a,a(n,t)}function Vr(n,t,e){let i=null,s=-1/0;for(let r in e){let{position:o}=e[r],a=n.recentPlaces.includes(r),c=zc(n,r)*iL+t.random.next()-b0(n,o.x,o.z)-(a?sL:0);c>s&&(s=c,i=r)}return n.recentPlaces.unshift(i),n.recentPlaces.length=Math.min(n.recentPlaces.length,rL),i}function Pe(n,t){return n.position.distanceTo(n.intent.aim)<t}function Bi(n,t){let{position:e,intent:i}=n;return Math.hypot(i.aim.x-e.x,i.aim.z-e.z)<t}function Ts(n,t,e,i){n.intent.gaze.set(t,e,i),n.intent.gazing=!0}function os(n,t){n.intent.gaze.copy(t).sub(n.position),n.intent.gazing=!0}function Hc(n,t,e,i,s){return{minX:n-e,maxX:n+e,minY:i,maxY:s,minZ:t-e,maxZ:t+e}}function A0(n,t){return{minX:-2,maxX:2,minY:n,maxY:t,minZ:-1.5,maxZ:1.6}}function aL(n,t){if(Math.abs(t.x)>tr.maxX||Math.abs(t.z)>tr.maxZ||Jt(t.x,t.y,t.z)<tr.rockClearance||zr(t.x,t.y,t.z)<tr.coralClearance)return!1;let e=Es(t.x,t.y,t.z);return n.kind.hosted||e>tr.anemoneClearance}function er(n,t,e,i){let{random:s}=t;for(let r=0;r<tr.tries;r++)if(i.set(s.range(e.minX,e.maxX),s.range(e.minY,e.maxY),s.range(e.minZ,e.maxZ)),!(!aL(n,i)||b0(n,i.x,i.z)>tr.unease&&r<tr.pickyTries))return i;return i.copy(oL)}var Gr=24,cL=.28;function Jv(n){return n*kn.tankMinutesPerSecond/60}function R0(n){return n*60/kn.tankMinutesPerSecond}function Vc(n){return n.day-1+n.hour/Gr}function C0(n,t){let e=(n.day-1)*Gr+n.hour+t,i=Math.floor(e/Gr)+1,s=i-n.day;return n.hour=e-(i-1)*Gr,n.day=i,s}function Gc(n,t){let e=0;for(let i of kn.mealTimes)i<=t&&e++;return(n-1)*kn.mealTimes.length+e}function I0(n,t){for(let e of n){let i=e-t;if(i>0&&i<cL)return!0}return!1}var P0=1,Qv=8,lL=20261224,Ku=4,hL=1.5,L0=3,s1=1e9,uL=1e9,fL=4,r1=Gr-1e-4,t1=Object.freeze({min:-(2**31),max:2**31-1}),e1=1e4,o1=ws.filter(n=>n.species==="clown").map(n=>n.id),a1=ws.flatMap((n,t)=>ws.slice(t+1).map(e=>({key:ju(n.id,e.id),first:n,second:e})));function dL(n){return{id:n.id,traits:{...n.traits},confidence:n.traits.bold,needs:{fullness:72,rest:n.rest,calm:88},memory:{places:{},scares:[],meals:0,feederSpot:null,keeperSpot:null,keeperHours:[],trust:.25}}}function c1(){let n={};for(let{key:t,first:e,second:i}of a1)n[t]=Zv(e,i);return{version:P0,seed:lL,day:1,hour:Qv,mealsServed:0,turn:o1[1],anemone:{sinceMeal:Bc},shells:{worn:0,spare:[1,2,3],wornSince:Qv/Gr-hL},bonds:n,animals:ws.map(dL)}}function un(n){if(!n)throw new Error("damaged save")}var zi=n=>typeof n=="object"&&n!==null&&!Array.isArray(n),pL=Object.freeze({number(n,t,e){return un(typeof n=="number"&&Number.isFinite(n)),At(n,t,e)},whole(n,t,e){return un(Number.isInteger(n)),At(n,t,e)}}),mL=Object.freeze({number:(n,t,e)=>At(Math.round(n*e1)/e1,t,e),whole:(n,t,e)=>At(n,t,e)});function n1(n,t){return n===null?null:(un(zi(n)),{x:t.number(n.x,-ft.halfWidth,ft.halfWidth),z:t.number(n.z,-ft.halfDepth,ft.halfDepth)})}function gL(n,t){return un(zi(n)),{x:t.number(n.x,-ft.halfWidth,ft.halfWidth),z:t.number(n.z,-ft.halfDepth,ft.halfDepth),weight:t.number(n.weight,0,fL)}}function i1(n,t,e,i){un(Array.isArray(n)&&n.length<=t);let s=[];for(let r=0;r<n.length;r++)s.push(e(n[r],i));return s}function _L(n,t,e){un(zi(n));let i={};for(let s of Pv[t.species])Object.hasOwn(n,s)&&(i[s]=e.number(n[s],0,v0));return i}function xL(n,t,e){return un(zi(n)),{places:_L(n.places,t,e),scares:i1(n.scares,S0,gL,e),meals:e.whole(n.meals,0,uL),feederSpot:n1(n.feederSpot,e),keeperSpot:n1(n.keeperSpot,e),keeperHours:i1(n.keeperHours,L0,i=>e.number(i,0,r1),e),trust:e.number(n.trust,0,1)}}function yL(n,t,e){un(zi(n));let i={};for(let s of Lv){let{min:r,max:o}=M0(t,s);i[s]=e.number(n[s],r,o)}return i}function vL(n,t){return un(zi(n)),{fullness:t.number(n.fullness,kr.fullness,is),rest:t.number(n.rest,kr.rest,is),calm:t.number(n.calm,kr.calm,is)}}function SL(n,t,e){return un(zi(n)&&n.id===t.id),{id:t.id,traits:yL(n.traits,t,e),confidence:e.number(n.confidence,0,1),needs:vL(n.needs,e),memory:xL(n.memory,t,e)}}function ML(n,t){un(zi(n));let e={};for(let{key:i,first:s,second:r}of a1){let{min:o,max:a}=w0(s,r);e[i]=t.number(n[i],o,a)}return e}function bL(n,t,e){un(zi(n)),un(Array.isArray(n.spare)&&n.spare.length===Ku-1);let i=e.whole(n.worn,0,Ku-1),s=n.spare.map(r=>e.whole(r,0,Ku-1));return un(new Set([i,...s]).size===Ku),{worn:i,spare:s,wornSince:e.number(n.wornSince,-s1,t)}}function l1(n,t){un(zi(n)&&n.version===P0),un(zi(n.anemone)),un(o1.includes(n.turn)),un(Array.isArray(n.animals)&&n.animals.length===ws.length);let e=t.whole(n.day,1,s1),i=t.number(n.hour,0,r1);return{version:P0,seed:t.whole(n.seed,t1.min,t1.max),day:e,hour:i,mealsServed:t.whole(n.mealsServed,0,Gc(e,i)),turn:n.turn,anemone:{sinceMeal:t.number(n.anemone.sinceMeal,0,Bc)},shells:bL(n.shells,Vc({day:e,hour:i}),t),bonds:ML(n.bonds,t),animals:ws.map((s,r)=>SL(n.animals[r],s,t))}}function h1(n){try{return l1(n,pL)}catch{return null}}function u1(n){return l1(n,mL)}var Pt=(n,t,e,i)=>Object.freeze({at:n,above:t,below:e,aside:i}),d1=Object.freeze({clown:Object.freeze([Pt(.4,.03,.03,.03),Pt(.35,.15,.14,.08),Pt(.2,.22,.2,.09),Pt(0,.23,.2,.09),Pt(-.2,.2,.19,.075),Pt(-.36,.15,.15,.06),Pt(-.47,.12,.12,.05),Pt(-.56,.11,.11,.04)]),gramma:Object.freeze([Pt(.4,.03,.03,.03),Pt(.35,.09,.09,.055),Pt(.2,.13,.14,.065),Pt(0,.145,.145,.065),Pt(-.2,.135,.135,.055),Pt(-.36,.11,.11,.045),Pt(-.47,.12,.12,.04),Pt(-.57,.15,.15,.03)]),firefish:Object.freeze([Pt(.4,.03,.03,.03),Pt(.35,.08,.08,.052),Pt(.2,.09,.1,.052),Pt(0,.11,.11,.05),Pt(-.2,.105,.105,.045),Pt(-.36,.09,.09,.045),Pt(-.47,.09,.09,.04),Pt(-.57,.09,.09,.03)])}),EL=.09,wL=Object.freeze([Object.freeze([0,1]),Object.freeze([0,-1]),Object.freeze([1,0]),Object.freeze([-1,0])]),p1=.02,TL=12,N0=Object.freeze({turning:5,sliding:3}),AL=.4,RL=.8,CL=2.2,Wr=.04,Ju=new v,m1=new v,g1=new v,D0=Object.freeze({nose:Ju,above:m1,left:g1}),$u=new v,Fn=new v,f1=new v;function nr(n,t,e,i){let s=Math.min(Jt(n,t,e),ft.halfWidth-Math.abs(n),ft.halfDepth-Math.abs(e),ft.waterLevel-t);return t<RL&&(s=Math.min(s,t-cn(n,e))),s=Math.min(s,zr(n,t,e),wv(n,t,e)),i?s:Math.min(s,Es(n,t,e))}function IL({x:n,y:t,z:e},i,s){s.set(nr(n+Wr,t,e,i)-nr(n-Wr,t,e,i),nr(n,t+Wr,e,i)-nr(n,t-Wr,e,i),nr(n,t,e+Wr,i)-nr(n,t,e-Wr,i)).divideScalar(2*Wr);let r=s.length();return s.normalize(),Math.max(r,1)}function Qu({nose:n,above:t,left:e},i,s){let r=Math.cos(s);n.set(Math.sin(i)*r,Math.sin(s),Math.cos(i)*r),t.set(-Math.sin(i)*Math.sin(s),r,-Math.cos(i)*Math.sin(s)),e.set(Math.cos(i),0,-Math.sin(i))}function tf(n,{left:t,above:e},i,s,r,o){let{position:a,length:c,motion:l}=n,h=o?r*TL:0,u=s/(1+h*r);a.addScaledVector(i,u),l.yaw+=i.dot(t)*h*u/c,l.pitch+=i.dot(e)*h*u/c}function PL(n,t,e){let{hosted:i}=n.kind,s=p1-nr(Fn.x,Fn.y,Fn.z,i);if(s<=0)return!1;let r=IL(Fn,i,f1);return tf(n,D0,f1,s/r,t.at,e),!0}function ef(n){let{position:t,length:e,motion:i}=n,{hosted:s}=n.kind,r=i.yaw;for(let o=0;o<N0.turning+N0.sliding;o++){let a=!1;Qu(D0,i.yaw,i.pitch);for(let c of d1[n.species]){$u.copy(t).addScaledVector(Ju,c.at*e);let l=Math.max(c.above,c.below,c.aside)*e+p1;if(!(nr($u.x,$u.y,$u.z,s)>l*CL))for(let[h,u]of wL)Fn.copy(t).addScaledVector(Ju,c.at*e).addScaledVector(g1,h*c.aside*e).addScaledVector(m1,u*(u>0?c.above:c.below)*e),PL(n,c,o<N0.turning)&&(a=!0)}if(!a)break}(i.yaw-r)*i.yawRate<0&&(i.yawRate*=AL)}function _1(n,t,e){let{position:i,length:s,motion:r}=n,o=1/0;Qu(D0,r.yaw,r.pitch);for(let c of d1[n.species]){Fn.copy(i).addScaledVector(Ju,c.at*s);let l=Jt(Fn.x,Fn.y,Fn.z)-c.aside*s;l>=o||(o=l,e.copy(Fn))}Fn.copy(n.velocity).setLength(s*t),Fn.add(i);let a=Jt(Fn.x,Fn.y,Fn.z)-EL*s;return Math.min(o,a)}var x1=Object.freeze({clown:Object.freeze([Pt(.41,.07,.08,.05),Pt(.33,.16,.14,.09),Pt(.2,.225,.2,.15),Pt(.08,.26,.25,.18),Pt(-.04,.26,.25,.14),Pt(-.18,.24,.24,.1),Pt(-.32,.2,.21,.08),Pt(-.44,.15,.165,.07),Pt(-.55,.13,.14,.06),Pt(-.62,.08,.08,.04)]),gramma:Object.freeze([Pt(.41,.06,.06,.04),Pt(.33,.1,.1,.065),Pt(.2,.135,.14,.11),Pt(.08,.17,.17,.13),Pt(-.04,.17,.17,.12),Pt(-.18,.16,.18,.09),Pt(-.32,.15,.17,.065),Pt(-.44,.14,.17,.06),Pt(-.55,.16,.18,.06),Pt(-.64,.14,.15,.04)]),firefish:Object.freeze([Pt(.41,.06,.06,.04),Pt(.33,.095,.09,.055),Pt(.2,.16,.12,.1),Pt(.08,.3,.14,.1),Pt(-.04,.25,.135,.07),Pt(-.18,.14,.14,.06),Pt(-.32,.12,.14,.06),Pt(-.44,.1,.12,.055),Pt(-.55,.09,.11,.05),Pt(-.63,.07,.07,.04)]),shrimp:Object.freeze([Pt(.42,.26,0,.08),Pt(.2,.3,0,.16),Pt(-.1,.28,0,.16),Pt(-.45,.24,0,.1),Pt(-.75,.16,0,.1)]),hermit:Object.freeze([Pt(.5,.2,0,.2),Pt(.2,.3,0,.28),Pt(-.3,.42,0,.24),Pt(-.75,.45,0,.24),Pt(-.95,.4,0,.12)])}),LL=.4,NL=.25,DL=.16,OL=.4,y1=4,UL=6,v1=.025,S1=.35,M1=Object.freeze({turning:5,all:9}),A1=Object.freeze({settled:.15,cornered:.3}),b1=Object.freeze({first:.45,halvings:4}),O0=.015,nf=new v,E1=new v,As=new v,sf=new v,w1=new v;function FL(n){let t=x1[n.species].map(e=>({...e,fromSnout:(LL-e.at)**2,offset:0,width:e.aside}));return{animal:n,sections:t,radius:n.length*Math.max(...x1[n.species].map(({at:e})=>Math.abs(e))),nose:new v,above:new v,left:new v,give:1,reachAt:0}}function U0(n){let{animal:t,nose:e,above:i,left:s}=n;t.kind.swims?Qu(n,t.motion.yaw,t.motion.pitch):(e.copy(t.forward),i.copy(t.up),s.crossVectors(i,e))}function BL({animal:n,sections:t}){if(!n.kind.swims)return;let{bend:e}=n.motion;for(let i of t)i.offset=e*NL*i.fromSnout,i.width=i.aside+(.1+.9*n.effort)*DL*i.fromSnout}function T1(n,t,e,i){let{nose:s,above:r,left:o,sections:a}=n,c=s.x*t+s.y*e+s.z*i,l=r.x*t+r.y*e+r.z*i,h=o.x*t+o.y*e+o.z*i,u=-1/0;for(let f of a){let d=l*(l>0?f.above:f.below),m=h*f.width,_=f.at*c+f.offset*h+Math.sqrt(d*d+m*m);_>u&&(u=_,n.reachAt=f.at)}return u*n.animal.length}function F0({a:n,b:t},e){let{x:i,y:s,z:r}=e,o=n.animal.position,a=t.animal.position;return(o.x-a.x)*i+(o.y-a.y)*s+(o.z-a.z)*r-T1(n,-i,-s,-r)-T1(t,i,s,r)}function Wc(n,t,e=0){t.dot(sf)<0&&t.negate();let i=F0(n,t);return i<=n.gap+e?!1:(n.gap=i,n.normal.copy(t),!0)}function zL(n){let t=b1.first;for(let e=0;e<=b1.halvings;e++,t/=2){let{normal:i}=n;nf.set(Math.abs(i.y)<.8?0:1,Math.abs(i.y)<.8?1:0,0),nf.cross(i).normalize(),E1.crossVectors(i,nf);for(let s of[nf,E1])As.copy(i).addScaledVector(s,t).normalize(),!Wc(n,As)&&(As.copy(i).addScaledVector(s,-t).normalize(),Wc(n,As))}}function kL(n){let{a:t,b:e,normal:i}=n;sf.copy(t.animal.position).sub(e.animal.position);let s=sf.length();if(s>t.radius+e.radius+S1){n.gap=1/0;return}if(n.gap=i.lengthSq()>0?F0(n,i):-1/0,s>1e-4&&Wc(n,As.copy(sf).divideScalar(s),O0),!(n.gap>S1)){for(let{left:r,above:o}of[t,e])Wc(n,As.copy(r),O0),Wc(n,As.copy(o),O0);zL(n)}}function HL(n,t,e){let{a:i,b:s,normal:r}=n;F0(n,r);let o=i.give/(i.give+s.give);i.give>0&&tf(i.animal,i,r,t*o,i.reachAt,e),As.copy(r).negate(),s.give>0&&tf(s.animal,s,As,t*(1-o),s.reachAt,e)}function VL({kind:n,length:t,intent:e}){return n.swims?(e.resting||e.posing?A1.settled:1)/t**2:0}function R1(n){let t=n.map(FL),e=[],i=new Map(n.map(r=>[r,[]]));t.forEach((r,o)=>{for(let a of t.slice(o+1)){if(!r.animal.kind.swims&&!a.animal.kind.swims)continue;let c={a:r,b:a,normal:new v,gap:1/0};e.push(c),i.get(r.animal).push({other:a.animal,pair:c,side:1}),i.get(a.animal).push({other:r.animal,pair:c,side:-1})}});function s(r){w1.copy(r.animal.position),ef(r.animal),w1.distanceToSquared(r.animal.position)>1e-8&&(r.give*=A1.cornered),U0(r)}return{near:r=>i.get(r),keepApart(){for(let r of t)U0(r),BL(r),r.give=VL(r.animal);for(let r=0;r<M1.all;r++){let o=new Set;for(let a of e)if(!(r>0&&a.gap===1/0)&&(kL(a),!(a.gap>=v1))){HL(a,v1-a.gap,r<M1.turning);for(let c of[a.a,a.b])c.give!==0&&(U0(c),o.add(c))}if(o.size===0)break;for(let a of o)s(a)}}}}function C1(n,t,e){let i=At(t/e,-y1,y1);n.turning=at(n.turning,i,Qt(UL,e)),n.bend=At(n.turning*OL,-1,1)}var Cs=.25,of=Object.freeze({rock:.1,coral:.05,sand:.06,anemone:.1}),rf=Object.freeze({rock:.05,coral:0,anemone:.05,spacing:.1}),I1=.18,GL=12,as=Math.ceil(ft.halfWidth*2/Cs),Rs=Math.ceil(ft.waterLevel/Cs),cf=Math.ceil(ft.halfDepth*2/Cs),lf=as*Rs*cf,xi=as,ki=as*Rs,af=-1,F1=n=>-ft.halfWidth+(n+.5)*Cs,B1=n=>(n+.5)*Cs,z1=n=>-ft.halfDepth+(n+.5)*Cs,P1=n=>Math.min(Math.max(Math.floor((n+ft.halfWidth)/Cs),0),as-1),L1=n=>Math.min(Math.max(Math.floor(n/Cs),0),Rs-1),N1=n=>Math.min(Math.max(Math.floor((n+ft.halfDepth)/Cs),0),cf-1);function WL(n,t,e){return t>ft.waterLevel||t<cn(n,e)+of.sand?!1:Jt(n,t,e)>of.rock&&zr(n,t,e)>of.coral}function k1(n){let t=new Uint8Array(lf);for(let e=0;e<cf;e++)for(let i=0;i<Rs;i++)for(let s=0;s<as;s++){let r=s+xi*i+ki*e;t[r]=n(F1(s),B1(i),z1(e),r)?1:0}return t}var H0=k1(WL),XL=k1((n,t,e,i)=>H0[i]===1&&Es(n,t,e)>of.anemone),ri=new Int16Array(lf),z0=new Int32Array(lf),B0=new Int32Array(lf),D1=new v,k0=0,H1=H0;function V0(n,t,e){let i=n.distanceTo(t),s=Math.ceil(i/rf.spacing);for(let r=1;r<s;r++){let o=r/s*i;if(o<I1||i-o<I1)continue;let a=r/s,c=n.x+(t.x-n.x)*a,l=n.y+(t.y-n.y)*a,h=n.z+(t.z-n.z)*a;if(Jt(c,l,h)<rf.rock||zr(c,l,h)<rf.coral||!e&&Es(c,l,h)<rf.anemone)return!1}return!0}function oa(n,t,e){ri[n]!==af||H1[n]===0&&n!==e||(ri[n]=t,z0[k0++]=n)}function YL(n,t){ri.fill(af),ri[n]=0,z0[0]=n,k0=1;for(let e=0;e<k0&&ri[t]===af;e++){let i=z0[e],s=ri[i]+1,r=i%as,o=Math.floor(i/xi)%Rs,a=Math.floor(i/ki);r>0&&oa(i-1,s,t),r<as-1&&oa(i+1,s,t),o>0&&oa(i-xi,s,t),o<Rs-1&&oa(i+xi,s,t),a>0&&oa(i-ki,s,t),a<cf-1&&oa(i+ki,s,t)}return ri[t]!==af}function O1(n){let t=ri[n]-1,e=n%as,i=Math.floor(n/xi)%Rs,s=Math.floor(n/ki);return e>0&&ri[n-1]===t?n-1:e<as-1&&ri[n+1]===t?n+1:i>0&&ri[n-xi]===t?n-xi:i<Rs-1&&ri[n+xi]===t?n+xi:s>0&&ri[n-ki]===t?n-ki:n+ki}function U1(n,t){return t.set(F1(n%as),B1(Math.floor(n/xi)%Rs),z1(Math.floor(n/ki)))}function V1(n,t,e,i){H1=i?H0:XL;let s=P1(n.x)+xi*L1(n.y)+ki*N1(n.z),r=P1(t.x)+xi*L1(t.y)+ki*N1(t.z);if(s===r)return e.copy(t),!0;if(!YL(r,s))return!1;let o=0;for(let c=O1(s);c!==r;c=O1(c))B0[o++]=c;if(o===0)return e.copy(t),!0;let a=Math.max(1,Math.ceil(o/GL));for(let c=o-1;c>0;c-=a)if(V0(n,U1(B0[c],D1),i))return e.copy(D1),!0;return U1(B0[0],e),!0}var qL=1.15,jL=.02,ZL=1.6,KL=5,G1=Object.freeze({relaxed:2.4,hurried:6}),$L=1.2,W1=Object.freeze({below:.3,above:.8}),X1=Object.freeze({from:.6,fully:1.6}),G0=Object.freeze({checkEvery:.25,aimShift:.3,reached:.2}),JL=.35,QL=.85,tN=.25,Y1=Object.freeze({min:.25,max:.4}),q1=Object.freeze({min:.5,max:1.5}),eN=.15,j1=Object.freeze({relaxed:Object.freeze({push:1.6,glide:.5}),hurried:Object.freeze({push:1.15,glide:.95})}),nN=Object.freeze({push:7,glide:1.6}),iN=Object.freeze({push:18,glide:2.5}),sN=.2,W0=Object.freeze({relaxed:4,hurried:7,startled:12}),rN=16,X0=Object.freeze({relaxed:2.8,hurried:5,startled:14}),hf=Object.freeze({below:.15,above:.6}),oN=.55,Z1=.58,aN=.6,cN=3,K1=2,Y0=Object.freeze({follow:.4,limit:.3}),lN=.3,$1=Object.freeze({reach:.12,rate:.45}),hN=.05,uN=.3,q0=Object.freeze({open:.2,snug:.05,extra:.03}),fN=.5,J1=Object.freeze({lengths:.25,extra:.05}),Q1=.25,uf=Object.freeze({neighbours:.32,pair:.17,push:1.1,pass:.7}),tS=Object.freeze({fixed:.16,lengths:.35}),dN=.3,j0=Object.freeze({fixed:.1,lengths:.2,snug:.05}),ff=4,Fe=new v,pf=new v,df=new v,ir=new v,mf=n=>n-dt*Math.round(n/dt);function eS(n,t){return{drive:new v,travelling:0,way:{direct:!0,point:new v,aim:new v,checkIn:0},yaw:n,pitch:0,yawRate:0,turning:0,bend:0,pushing:!1,strokeTime:0,surge:1,power:0,driftPhase:t*17.3}}function nS({motion:n,forward:t,velocity:e}){n.drive.copy(e),n.yaw=Math.atan2(t.x,t.z),n.pitch=0,n.yawRate=0,n.turning=0,n.bend=0}function iS(n,t,e){let{motion:i,intent:s,position:r,velocity:o,length:a}=n,c=At((s.pace-1)/$L,0,1),l=s.hovering||n.startled>0;mN(n,t,l,e),i.drive.lerp(Fe,Qt(at(G1.relaxed,G1.hurried,c),e)),n.dash=Math.max(0,n.dash-e);let{drive:h}=i,u=Math.hypot(h.x,h.z),f=s.gazing&&h.length()<oN*a,d=lt(W1.below*a,W1.above*a,u),m=f?0:Math.max(d,i.travelling);MN(i,t.random,c,e),bN(n,f,c,e);let _=Math.sin(i.yaw),p=Math.cos(i.yaw),g=Math.max(h.x*_+h.z*p,u*tN),x=Math.min(1,JL*a/Math.max(u,1e-9)),T=m*QL,M=at(1,i.surge,m);o.set(at(h.x*x,_*g,T)*M,h.y,at(h.z*x,p*g,T)*M),r.addScaledVector(o,e),ef(n),n.effort=i.power*at(sN,1,Math.max(m,c))}function sS({motion:n,forward:t,before:e},i){let{x:s,z:r}=e.forward;C1(n,mf(n.yaw-Math.atan2(s,r)),i),n.yaw=mf(n.yaw);let o=Math.cos(n.pitch);t.set(Math.sin(n.yaw)*o,Math.sin(n.pitch),Math.cos(n.yaw)*o)}function pN(n,t){let{intent:e,position:i}=n,{way:s}=n.motion;s.checkIn-=t;let r=s.aim.distanceTo(e.aim)>G0.aimShift,o=!s.direct&&i.distanceTo(s.point)<G0.reached;if(s.checkIn>0&&!r&&!o)return;s.checkIn=G0.checkEvery,s.aim.copy(e.aim);let{hosted:a}=n.kind;if(V0(i,e.aim,a)){s.direct=!0,n.blocked=!1;return}let c=V1(i,e.aim,s.point,a);s.direct=!c,n.blocked=!c}function mN(n,t,e,i){let{motion:s,intent:r,position:o,length:a}=n,c=n.kind.cruise*a,l=c*qL*r.pace+jL,h=Math.max(l,uN);pN(n,i),s.way.direct?(Fe.copy(r.aim),r.hovering&&gN(Fe,n,t.time)):Fe.copy(s.way.point),Fe.sub(o);let u=s.way.direct?Fe.length():o.distanceTo(r.aim);s.travelling=lt(X1.from*a,X1.fully*a,u),Fe.setLength(Math.min(l,u*ZL)),n.dash>0&&Fe.setLength(c*KL),Fe.x+=Math.sin(t.time*.37+o.z)*hN*Zs.flow,_N(n,t.crowd.near(n),h),xN(n,h,e),yN(n,h),n.kind.hosted||vN(o),SN(n,e)}function gN(n,t,e){let i=t.length*$1.reach,s=e*$1.rate,r=t.motion.driftPhase;n.x+=(xe(s,r,.5)-.5)*2*i,n.y+=(xe(s,r,7.5)-.5)*i,n.z+=(xe(s,r,13.5)-.5)*2*i}function _N(n,t,e){for(let{other:i,pair:s,side:r}of t){if(i===n.chase.target)continue;let a=n.kind.hosted&&i.kind.hosted?uf.pair:uf.neighbours;if(s.gap>=a)continue;let c=At(1-s.gap/a,0,1);ir.copy(s.normal).multiplyScalar(r);let l=-Fe.dot(ir);if(Fe.addScaledVector(ir,c*c*e*uf.push),l<=0)continue;Fe.addScaledVector(ir,l*c);let h=n.position.y-i.position.y||n.index-i.index;Fe.y+=Math.sign(h)*l*c*uf.pass}}function xN(n,t,e){let{intent:i,position:s,length:r}=n,o=r*(e?q0.snug:q0.open)+q0.extra,a=Math.max(0,_1(n,fN,df));if(a>=o)return;Di(df.x,df.y,df.z,ir),Fe.addScaledVector(ir,(o-a)/o*t*2.2);let c=Fe.dot(ir);c<0&&Fe.addScaledVector(ir,-c*.8),Fe.y+=.05*Math.sign(i.aim.y-s.y||1)}function yN(n,t){let{position:e,length:i}=n,s=i*J1.lengths+J1.extra;for(let r of ea){let o=na(r,e.x,e.y,e.z,s);o>=s||(pf.copy(e).sub(r.center).normalize(),Fe.addScaledVector(pf,(1-o/s)*t*1.5))}}function vN(n){let t=Es(n.x,n.y,n.z);t>=Q1||(pf.copy(n).sub(Ee).normalize(),Fe.addScaledVector(pf,(Q1-t)*.9))}function SN(n,t){let{position:e,length:i}=n,s=tS.fixed+i*tS.lengths,r=ft.halfWidth-s,o=ft.halfDepth-s,a=ft.waterLevel-dN,c=t?j0.snug:j0.fixed+i*j0.lengths,l=cn(e.x,e.z)+c;Math.abs(e.x)>r&&(Fe.x-=Math.sign(e.x)*(Math.abs(e.x)-r)*ff),Math.abs(e.z)>o&&(Fe.z-=Math.sign(e.z)*(Math.abs(e.z)-o)*ff),e.y>a&&(Fe.y-=(e.y-a)*ff),e.y<l&&(Fe.y+=(l-e.y)*ff)}function MN(n,t,e,i){n.strokeTime-=i,n.strokeTime<=0&&(n.pushing=!n.pushing,n.strokeTime=n.pushing?t.range(Y1.min,Y1.max):at(t.range(q1.min,q1.max),eN,e));let s=n.pushing?"push":"glide",r=at(j1.relaxed[s],j1.hurried[s],e);n.surge=at(n.surge,r,Qt(nN[s],i)),n.power=at(n.power,n.pushing?1:e,Qt(iN[s],i))}function Z0({x:n,y:t,z:e}){let i=Math.atan2(t,Math.hypot(n,e))*Y0.follow;return At(i,-Y0.limit,Y0.limit)}function bN(n,t,e,i){let{motion:s,intent:r,length:o}=n,{drive:a}=s,c=Math.hypot(a.x,a.z),l=(r.resting?0:n.kind.tilt)+(r.posing?lN:0),h=s.yaw,u=0,f=1;if(t){let{gaze:x}=r;h=Math.atan2(x.x,x.z),u=l+Z0(x)}else{let x=lt(hf.below*o,hf.above*o,c);f=Math.max(x,s.travelling),c>1e-6&&(h=Math.atan2(a.x,a.z));let T=lt(hf.below*o,hf.above*o,a.length());u=at(l,Math.atan2(a.y*aN,c),T)}let d=n.dash>0,m=d?W0.startled:at(W0.relaxed,W0.hurried,e),_=d?X0.startled:at(X0.relaxed,X0.hurried,e),p=At(mf(h-s.yaw)*m*f,-_,_);s.yawRate=d?p:at(s.yawRate,p,Qt(rN,i)),s.yaw=mf(s.yaw+s.yawRate*i);let g=At(u,-Z1,Z1)-s.pitch;s.pitch+=At(g*cN,-K1,K1)*i}var rS=Object.freeze({min:2.2,max:4.5}),EN=.5,K0=Object.freeze({calm:9,confidence:.006,bold:.001}),wN=.12,gf=Object.freeze({pace:2.7,strike:.55,weight:2,grudge:.012}),$0=Object.freeze({past:.6,overWalker:.3}),TN=1.6,AN=.85,RN=96,J0=Object.freeze({fullness:3.5,calm:1,chewTime:.6}),oS=Object.freeze({swimmer:1.9,walker:1.5}),_f=Object.freeze({mouth:.09,awkwardAfter:2.5,fixed:.1,lengths:.45}),aS=Object.freeze({across:.14,up:.3}),cS=Object.freeze({walker:3,swimmer:8}),CN=30,lS=Object.freeze({trust:.02,bold:.003}),IN=1,PN=78,hS=Object.freeze({height:.25,reach:.3}),LN=.08,aa=new v,NN=new v;function Q0(n){return n.mind.needs.fullness<RN}function DN(n,t,e){let{mind:i,position:s}=n,r=i.traits.bold*.55+i.confidence*.35;return t.random.next()>e*(1.25-r)?!1:(n.startled=t.random.range(rS.min,rS.max)*(1.35-r),n.dash=EN,n.alarm=1,n.carrying&&(n.carrying.carrier=null,n.carrying=null),Zu(n),kc(n,-K0.calm*e),qv(n,s.x,s.z,e),Fi(n,"bold",-K0.bold),n.species==="firefish"&&Qs(n,-K0.confidence,wN),!0)}function ON(n,t,e){if(n.startled<=0)return!1;n.startled-=e,n.activity="hide";let{intent:i}=n;return n.kind.swims?(n.habits.refuge(n,t,i.aim),i.pace=n.kind.fleePace):(i.pace=0,i.withdrawn=!0),!0}function UN(n,t,e){let{chase:i,intent:s,position:r}=n,{target:o}=i;if(!o)return!1;i.timeLeft-=e;let a=o.position.distanceTo(Ee)>TN,c=r.distanceTo(Ee)>AN;return i.timeLeft<0||a||c?(i.target=null,!1):(n.activity="chase",s.aim.copy(o.position),o.kind.swims?(aa.copy(o.position).sub(r).setLength($0.past),s.aim.add(aa)):s.aim.y+=$0.overWalker,s.pace=gf.pace,!i.struck&&r.distanceTo(s.aim)<gf.strike+(o.kind.swims?$0.past:0)&&(i.struck=!0,DN(o,t,gf.weight),ss(t.state,n,o,-gf.grudge)),!0)}function FN(n,t){if(!n.carrying)return!1;let{intent:e}=n;return n.activity="feed-anemone",e.feeding=!0,e.aim.copy(Ee),e.aim.y+=hS.height,e.pace=1,Pe(n,hS.reach)&&(n.carrying.eaten=!0,kv(t.state)),!0}function BN(n,t){let e=null,i=1/0;for(let s of t.food.pieces){if(s.delay>0||s.eaten||s.carrier||s.shunnedBy.includes(n)||!n.habits.wantsFlake(n,s,t))continue;let r=s.spot.distanceTo(n.position);r<i&&(e=s,i=r)}return e}function zN(n,t){let{position:e,length:i}=n;if(n.kind.swims){if(t.spot.distanceTo(Xu(n,NN))<_f.mouth)return!0;let r=n.quarry===t&&n.quarryFor>_f.awkwardAfter,o=_f.fixed+i*_f.lengths;return r&&t.spot.distanceTo(e)<o}return Math.hypot(t.spot.x-e.x,t.spot.z-e.z)<aS.across&&t.spot.y-e.y<aS.up}function kN(n,t,e){return n.kind.swims?(n.quarryFor=n.quarry===t?n.quarryFor+e:0,n.quarry=t,n.blocked||n.quarryFor>cS.swimmer):n.motion.stuckFor>cS.walker}function HN(n,t){if(!n.kind.hosted||n.mind.needs.fullness<=PN||!zv(t.state))return!1;for(let e of t.animals)if(e.carrying)return!1;return!0}function VN(n,t){let{memory:e}=n.mind;e.trust=At(e.trust+lS.trust,0,1),Fi(n,"bold",lS.bold);let i=Math.round(t.state.hour*2)/2,s=e.keeperHours.includes(i),r=kn.mealTimes.some(o=>Math.abs(o-i)<IN);s||r||(e.keeperHours.unshift(i),e.keeperHours.length=Math.min(e.keeperHours.length,L0))}function GN(n,t,e){let{memory:i}=n.mind,s=t.source==="keeper",r={x:t.origin.x,z:t.origin.z};s?i.keeperSpot=r:i.feederSpot=r,e.time-n.lastMealAt>CN&&(i.meals+=1,s&&VN(n,e)),n.lastMealAt=e.time}function WN(n,t,e){if(n.intent.outing&&(n.bitesThisOuting+=1),HN(n,e)){n.carrying=t,t.carrier=n;return}t.eaten=!0,n.chewing=J0.chewTime,ra(n,J0.fullness),kc(n,J0.calm),GN(n,t,e)}function XN(n,t){let{intent:e,position:i,forward:s}=n;os(n,t);let{gaze:r,aim:o}=e,a=Math.hypot(r.x,r.z);a>LN?aa.set(r.x/a,0,r.z/a):aa.set(s.x,0,s.z).normalize();let c=Z0(r);aa.multiplyScalar(Math.cos(c)).setY(Math.sin(c)),o.copy(t).addScaledVector(aa,-n.length*y0)}function YN(n,t,e){if(!Q0(n))return!1;let i=BN(n,t);if(!i)return!1;let{intent:s,kind:r}=n;return n.activity="food",s.feeding=!0,r.swims?XN(n,i.spot):s.aim.copy(i.spot),s.pace=r.swims?oS.swimmer:oS.walker,s.picking=!r.swims,s.outing=r.hosted&&!Dc(i.spot),zN(n,i)?WN(n,i,t):kN(n,i,e)&&i.shunnedBy.push(n),!0}function uS(n,t,e){return ON(n,t,e)||UN(n,t,e)||FN(n,t)||YN(n,t,e)}var Hi=.1,qN=.025,fS=.07,xf=Object.freeze({across:.17,up:.3}),jN=8,ZN=Object.freeze([Object.freeze([1,0]),Object.freeze([0,1]),Object.freeze([1,1]),Object.freeze([1,-1])]),yf=-1,dS=new v;function pS(n,t){let e=[],i=new Map;function s(_,p,g,x,T){let M=Math.hypot(x-_,T-g),E=Math.max(1,Math.ceil(M/qN)),b=(x-_)/Math.max(M,1e-9),R=(T-g)/Math.max(M,1e-9),y=p;for(let A=1;A<=E;A++){let C=A/E;if(y=t(_+(x-_)*C,y,g+(T-g)*C,b,R),y===null)return null}return y}function r(_,p,g){let x=`${_},${p}`,T=i.get(x);T||i.set(x,T=[]);for(let E of T)if(Math.abs(E.y-g)<fS)return E;let M={index:e.length,i:_,k:p,x:_*Hi,y:g,z:p*Hi,links:[]};return T.push(M),e.push(M),M}function o(_,p,g){let x=(_.i+p)*Hi,T=(_.k+g)*Hi;if(_.links.some(({i:R,k:y})=>R===_.i+p&&y===_.k+g))return;let M=s(_.x,_.y,_.z,x,T);if(M===null)return;let E=s(x,M,T,_.x,_.z);if(E===null||Math.abs(E-_.y)>fS)return;let b=r(_.i+p,_.k+g,M);_.links.push(b),b.links.push(_)}let a=Math.round(n.x/Hi),c=Math.round(n.z/Hi);r(a,c,s(n.x,n.y,n.z,a*Hi,c*Hi)??n.y);for(let _=0;_<e.length;_++)for(let[p,g]of ZN)o(e[_],p,g),o(e[_],-p,-g);let l=new Int16Array(e.length),h=[],u=[];function f({x:_,y:p,z:g}){let x=Math.ceil(xf.across/Hi),T=Math.round(_/Hi),M=Math.round(g/Hi),E=null,b=1/0;for(let R=-x;R<=x;R++)for(let y=-x;y<=x;y++)for(let A of i.get(`${T+R},${M+y}`)??[]){let C=Math.hypot(A.x-_,A.z-g),P=Math.abs(A.y-p);C>xf.across||P>xf.up||C+P>=b||(b=C+P,E=A)}return E}function d(_,p){l.fill(yf),l[_.index]=0,h.length=0,h.push(_);for(let g=0;g<h.length&&l[p.index]===yf;g++){let x=l[h[g].index]+1;for(let T of h[g].links)l[T.index]===yf&&(l[T.index]=x,h.push(T))}return l[p.index]!==yf}function m(_,p){let g=s(_.x,_.y,_.z,p.x,p.z);return g!==null&&Math.abs(g-p.y)<xf.up}return{size:e.length,isWalkClear:m,serves:_=>f(_)!==null,findWay(_,p,g){let x=f(p),T=f(_);if(!x||!T)return!1;if(T===x)return g.copy(p),!0;if(!d(x,T))return!1;u.length=0;for(let E=T;E!==x;){let b=l[E.index]-1;E=E.links.find(R=>l[R.index]===b),u.push(E)}let M=Math.max(1,Math.ceil(u.length/jN));for(let E=u.length-1;E>0;E-=M)if(m(_,dS.set(u[E].x,u[E].y,u[E].z)))return g.copy(dS),!0;return g.set(u[0].x,u[0].y,u[0].z),!0}}}var KN=.03,$N=Object.freeze([.06,.14,.24]),JN=.014,QN=3,mS=Object.freeze({reach:.38,room:.02}),tD=.012,gS=Object.freeze([0,.6,-.6,1.2,-1.2,1.9,-1.9]),eD=.5,tm=Object.freeze({slowest:.55,swing:.45,rate:1.3}),nD=.15,iD=.04,sD=1,rD=4,em=Object.freeze({checkEvery:.5,aimShift:.1,reached:.04}),oD=.3,nm=Object.freeze({rate:12,slack:.045}),Xc=Object.freeze({room:.03,most:.1,rate:7}),_S=Object.freeze({distance:.15,pace:.2}),ca=Object.freeze({ringStep:.06,radius:.6,points:12,maxClimb:.4}),la=Object.freeze({probes:8,radius:.05,tolerance:.06,enough:6}),aD=.2,cD=.015,xS=Object.freeze({gain:3,ease:10}),Mf=Object.freeze({rate:4,reach:.4,steepest:1.1}),Is=new v,vf=new v,yS=new v,vS=new v,SS=new v,MS=n=>n-dt*Math.round(n/dt);function bS(n){return Ef.has(n.species)||lD(n),{yaw:n.role.heading,yawRate:0,ground:n.position.y,height:n.position.y,lift:0,detour:0,way:{isOpen:!0,point:new v,aim:new v,checkIn:0},stuckFor:0,passed:new v(1/0,0,0),backingOut:!1,wayOut:new v}}function Xr(n,t,e){for(let i of $N)if(Jt(n,e+i,t)>JN)return qe(n,t,e+i);return null}function ES(n,t,e){let{motion:i,intent:s,position:r,velocity:o}=n,a=n.withdrawn>nD,c=Math.hypot(s.aim.x-r.x,s.aim.z-r.z),l=c>KN&&s.pace>0&&!a&&!i.backingOut,h=!1;if(l){hD(n,e),Is.set(i.way.point.x-r.x,0,i.way.point.z-r.z);let d=Is.length();if(i.way.isOpen&&d>1e-4){Is.divideScalar(d);let m=n.kind.stride*s.pace*uD(n,t.time);h=fD(n,t.random,Math.min(d,m*e),e)}}let u=c>_S.distance&&s.pace>_S.pace&&!a&&!i.backingOut,f=r.distanceTo(i.passed)>iD;f&&i.passed.copy(r),i.stuckFor=u&&!f?i.stuckFor+e:0,n.blocked=i.stuckFor>sD,i.stuckFor>rD&&(i.stuckFor=0,i.backingOut=dD(n,i.wayOut)),i.backingOut&&(h=mD(n,e)),h||o.multiplyScalar(.8),gD(n,e),xD(n,e),yD(n,h,e)}var Ef=new Map;function lD(n){let t=(e,i,s,r,o)=>{if(Math.abs(e)>Ui.x||Math.abs(s)>Ui.z||Xn(e,s))return null;let a=Xr(e,s,i);return a===null||Math.abs(a-i)>n.kind.stepUp||bf(n,e,a,s,r,o)<0?null:a};Ef.set(n.species,pS(n.position,t))}function wf({species:n},t){return Ef.get(n).serves(t)}function hD(n,t){let{intent:e,position:i,species:s}=n,{way:r}=n.motion;r.checkIn-=t;let o=r.aim.distanceTo(e.aim);o>oD&&(n.motion.stuckFor=0);let a=Math.hypot(r.point.x-i.x,r.point.z-i.z)<em.reached;if(r.checkIn>0&&o<em.aimShift&&!a)return;r.checkIn=em.checkEvery,r.aim.copy(e.aim);let c=Ef.get(s);r.isOpen=!0,c.isWalkClear(i,e.aim)?r.point.copy(e.aim):r.isOpen=c.findWay(i,e.aim,r.point)}function uD(n,t){return n.kind.lurches?tm.slowest+tm.swing*Math.max(0,Math.sin(t*tm.rate)):1}function fD(n,t,e,i){let{motion:s,position:r,velocity:o,up:a}=n,{ground:c}=s,l=n.kind.stepUp+e*QN,h=Xn(r.x,r.z),u=bf(n,r.x,c,r.z,Is.x,Is.z);for(let f=-1;f<gS.length;f++){let d=f<0?s.detour:gS[f],m=Math.cos(d),_=Math.sin(d),p=Is.x*m-Is.z*_,g=Is.x*_+Is.z*m,x=At(r.x+p*e,-Ui.x,Ui.x),T=At(r.z+g*e,-Ui.z,Ui.z),M=Xr(x,T,c);if(M===null||Math.abs(M-c)>l||Xn(x,T)&&!h)continue;let E=bf(n,x,M,T,p,g);if(E<-tD&&E<=u)continue;o.set(x-r.x,0,T-r.z).divideScalar(i),o.y=-(o.x*a.x+o.z*a.z)/a.y;let b=Math.hypot(o.x,o.z);return o.multiplyScalar(b/Math.max(o.length(),1e-9)),r.x+=o.x*i,r.z+=o.z*i,s.detour=t.chance(eD*i)?0:d,!0}return!1}function bf({kind:n,length:t},e,i,s,r,o){let a=Jt(e,i+n.carriage,s)-n.girth,c=t*mS.reach,l=e+r*c,h=s+o*c,u=Xr(l,h,i);if(u===null)return-1/0;let f=Mf.steepest*c,d=i+At(u-i,-f,f)+n.carriage;return Math.min(a,Jt(l,d,h)-mS.room)}function dD(n,t){let{intent:e,position:i,forward:s}=n;for(let r=ca.ringStep;r<ca.radius;r+=ca.ringStep){let o=1/0;for(let a=0;a<ca.points;a++){let c=a/ca.points*dt,l=At(i.x+Math.cos(c)*r,-Ui.x,Ui.x),h=At(i.z+Math.sin(c)*r,-Ui.z,Ui.z),u=Xr(l,h,i.y+.1);if(u===null||Math.abs(u-i.y)>ca.maxClimb||Xn(l,h)||!pD(l,u,h)||bf(n,l,u,h,s.x,s.z)<0)continue;let f=Math.hypot(l-e.aim.x,h-e.aim.z)+r;f<o&&(o=f,t.set(l,u,h))}if(o<1/0)return!0}return!1}function pD(n,t,e){let i=0;for(let s=0;s<la.probes;s++){let r=s/la.probes*dt,o=Xr(n+Math.cos(r)*la.radius,e+Math.sin(r)*la.radius,t);o!==null&&Math.abs(o-t)<la.tolerance&&i++}return i>=la.enough}function mD(n,t){let{motion:e,position:i,velocity:s}=n;vf.copy(e.wayOut).sub(i);let r=vf.length();if(r<cD)return e.backingOut=!1,!1;let o=Math.min(r,aD*t);return s.copy(vf).setLength(o/t),i.addScaledVector(vf,o/r),!0}function gD(n,t){let{motion:e,position:i}=n;if(e.backingOut){e.ground=i.y,e.height=i.y,e.lift=0;return}let s=Xr(i.x,i.z,e.ground);s!==null&&(e.ground=s);let r=at(e.height,e.ground,Qt(nm.rate,t));e.height=At(r,e.ground-nm.slack,e.ground+nm.slack),e.lift=at(e.lift,_D(n),Qt(Xc.rate,t)),i.y=e.height+e.lift}function _D({motion:n,position:t,forward:e,up:i,length:s,kind:r}){let o=0;for(let[a,c]of r.spine){let l=t.x+e.x*a*s+i.x*c,h=n.height+e.y*a*s+i.y*c,u=t.z+e.z*a*s+i.z*c,f=Xc.room-Jt(l,h,u);f>o&&Jt(l,h+Xc.most,u)>Xc.room&&(o=f)}return Math.min(o,Xc.most)}function Sf({motion:{ground:n},position:t},e,i,s){let r=Xr(t.x+e*s,t.z+i*s,n),o=Mf.steepest*s;return r===null?0:At(r-n,-o,o)}function xD(n,t){let{motion:e,up:i,length:s}=n,r=s*Mf.reach,o=Math.sin(e.yaw),a=Math.cos(e.yaw),c=Sf(n,o,a,r)-Sf(n,-o,-a,r),l=Sf(n,a,-o,r)-Sf(n,-a,o,r);yS.set(o,c/(2*r),a),vS.set(a,l/(2*r),-o),SS.crossVectors(yS,vS).normalize(),i.lerp(SS,Qt(Mf.rate,t)).normalize()}function yD(n,t,e){let{motion:i,intent:s,velocity:r,forward:o,up:a}=n,c=i.yaw;t&&Math.hypot(r.x,r.z)>1e-6?c=Math.atan2(r.x,r.z):s.gazing&&(c=Math.atan2(s.gaze.x,s.gaze.z));let l=n.kind.turnRate,h=At(MS(c-i.yaw)*xS.gain,-l,l);i.yawRate=at(i.yawRate,h,Qt(xS.ease,e)),i.yaw=MS(i.yaw+i.yawRate*e),o.set(Math.sin(i.yaw),0,Math.cos(i.yaw)),o.addScaledVector(a,-o.dot(a)).normalize()}var vD=30,SD=2,im=Object.freeze({shortest:60,longest:150,travelTime:20}),wS=Object.freeze({far:.8,pace:.9}),MD=2,Yc=Object.freeze({z:ft.halfDepth-.38,spread:1.2,low:1.9,high:3.2}),Tf=Object.freeze({height:3.9,sway:.45,bob:.12,seconds:14}),Af=Object.freeze({maxX:1.6,minZ:-1,maxZ:1.2}),bD=2,ED=35,ha=Object.freeze({patience:26,reach:.75,enough:8,worthIt:4,bond:.02,calm:10}),wD=.5,TS=Vu+.8,qc=Object.freeze({bond:.012,closeEnough:1.2,rockClearance:.15,distance:.6}),sm=new v;function Yr(n){return n.goal!==null&&n.goal.kind==="nap"}function cs(n,t){if(n.mind.needs.rest>=vD)return!1;let e=0;for(let i of t.animals)Yr(i)&&e++;return e<SD}function ls(n,t,e,i){let{needs:s}=n.mind,r=t.random.range(im.shortest,im.longest),o=(is-s.rest)/r,a=n.kind.swims?Pe:Bi,c=!1,l=0;return we("nap",r+im.travelTime,h=>{let{intent:u}=n;return e(u),c=a(n,c?i*MD:i),c?(u.resting=!0,s.rest=Math.min(is,s.rest+o*h),l+=h,l>=r):(u.pace>0&&!a(n,wS.far)&&(u.pace=wS.pace),!1)})}function ua(n,t){let{random:e}=t,i=e.range(-Yc.spread,Yc.spread),s=e.range(Yc.low,Yc.high);return we("keeper",e.range(7,12),()=>{let{intent:r,position:o}=n;r.aim.set(i+Math.sin(t.time*.7)*.12,s+Math.sin(t.time*1.1)*.06,Yc.z),r.pace=Pe(n,.5)?.3:.9,Pe(n,.4)&&Ts(n,o.x*.4,0,1)})}function qr(n,t){let{memory:e}=n.mind,{hour:i}=t.state;return e.meals<=bD?null:e.feederSpot&&I0(kn.mealTimes,i)?e.feederSpot:e.keeperSpot&&I0(e.keeperHours,i)?e.keeperSpot:null}function fa(n,t,e=Tf.height,i=null){let s=qr(n,t)??n.position,r=At(s.x,-Af.maxX,Af.maxX),o=At(s.z,Af.minZ,Af.maxZ),a=n.index*2.4;return we("wait",Tf.seconds,()=>{let{intent:c}=n;c.aim.set(r+Math.sin(t.time*.5+a)*Tf.sway,e+Math.sin(t.time*.8+a)*Tf.bob,o),i&&c.aim.sub(i.center).clampLength(0,i.radius).add(i.center),c.pace=Pe(n,.4)?.4:.9})}function Rf(n){for(let t of n.animals)if(t.goal!==null&&t.goal.kind==="cleaning")return t;return null}function da(n){let{shrimp:t}=n.cast,e=t.goal!==null&&t.goal.kind==="work"&&t.intent.display,i=n.time-n.station.lastVisit>ED;return e&&i&&Rf(n)===null}function pa(n,t){let{shrimp:e}=t.cast,i=Av(n.length,new v),s=0;return t.station.lastVisit=t.time,we("cleaning",ha.patience,r=>{let{intent:o,position:a}=n;return o.aim.copy(i),o.pace=Pe(n,.4)?.35:.85,Pe(n,.3)?(o.posing=!0,e.goal!==null&&e.goal.client===n&&e.position.distanceTo(a)<ha.reach&&(s+=r),s>ha.enough):!1},()=>{s<=ha.worthIt||(ss(t.state,n,e,ha.bond),kc(n,ha.calm),Fi(e,"social",.001))})}function Cf(n,t,e){let{position:i}=n;return Xn(t.spot.x,t.spot.z)||Math.abs(t.spot.y-i.y)>wD?!1:t.spot.distanceTo(i)<e&&wf(n,t.spot)}function TD(n){sm.copy(n).sub(Ee),!(sm.length()>=TS)&&n.copy(Ee).add(sm.setLength(TS))}function If(n,t,e){let{random:i}=t,s=new v(i.range(-.5,.5),i.range(.05,.35),i.range(.2,.6)).clampLength(qc.distance,1/0);return we("social",i.range(6,11),()=>{let{intent:r}=n;r.aim.copy(e.position).add(s),Jt(r.aim.x,r.aim.y,r.aim.z)<qc.rockClearance&&(r.aim.copy(n.position).sub(e.position).setLength(qc.distance),r.aim.add(e.position)),n.kind.hosted||TD(r.aim),r.pace=Pe(n,.4)?.35:.75,Pe(n,.6)&&os(n,e.position)},()=>{n.position.distanceTo(e.position)<qc.closeEnough&&ss(t.state,n,e,qc.bond)})}var AS=Object.freeze({female:Object.freeze(new v(.2,.1,-.12)),male:Object.freeze(new v(-.28,.16,.24))}),ma=Object.freeze({halfX:.42,minY:.05,maxY:.3,minZ:-.32,maxZ:.44}),AD=.62,RD=6,jc=Object.freeze({radius:.68,height:.42,swell:.16,turnRate:.6}),CD=.8,Zc=Object.freeze({aside:.42,behind:.12,above:.08}),rm=Object.freeze({aside:.46,above:.02}),ID=.7,NS=Object.freeze(new v(0,.35,0).add(Ee)),DS=3,RS=Object.freeze({swimmer:1,walker:.85}),CS=Object.freeze({swimmer:.4,walker:.05}),IS=Object.freeze({female:1.2,male:.7}),PD=1.8,ga=new v,Pf=new v,_a=(n,t)=>n===t.cast.clownFemale,xa=(n,t)=>_a(n,t)?t.cast.clownMale:t.cast.clownFemale,om=(n,t)=>_a(n,t)?AS.female:AS.male,Kc=n=>Dc(n.position),Lf=n=>n.intent.outing||!Kc(n);function LD(n,t){let e=xa(n,t);return Kc(n)&&!Lf(e)&&!Yr(e)}function ND(n,t){let e=xa(n,t);return Lf(e)?!1:Q0(e)&&e.startled<=0?n.wasOut?n.bitesThisOuting<DS:t.state.turn===n.id:!0}function Nf(n,t){let{run:e}=t;return t.run=i=>(n.intent.outing=!0,n.bitesThisOuting>=DS?T0:e(i)),t}function OS(n){n.sub(Ee).clampLength(0,CD).add(Ee)}function DD(n,t,e,i){let{random:s}=t,r=xa(n,t),o=-1/0;for(let a=0;a<RD&&o<AD;a++){Pf.set(s.range(-ma.halfX,ma.halfX),s.range(ma.minY,ma.maxY)+e,s.range(ma.minZ,ma.maxZ)),ga.copy(Ee).add(Pf).sub(r.position);let c=Yr(r)?Math.min(ga.length(),Pf.distanceTo(om(r,t))):ga.length();c<=o||(o=c,i.copy(Pf))}}function OD(n,t){let{random:e}=t,i=_a(n,t)?0:.06,s=new v,r=0;return we("home",e.range(8,15),o=>{let{intent:a}=n;a.aim.copy(Ee).add(s),a.pace=.55,a.hovering=!0,r-=o,!(r>0&&!Pe(n,.1))&&(r=e.range(1.2,3),DD(n,t,i,s))})}function UD(n,t){let{random:e}=t,i=e.chance(.5)?1:-1,s=e.range(0,6);return we("guard",e.range(9,14),r=>{let{intent:o}=n;s+=r*jc.turnRate*i,o.aim.set(Ee.x+Math.cos(s)*jc.radius,Ee.y+jc.height+Math.sin(s*2)*jc.swell,Ee.z+Math.sin(s)*jc.radius),o.pace=.8})}function FD(n,t){let e=xa(n,t),i=t.random.chance(.5)?Zc.aside:-Zc.aside;return we("social",t.random.range(8,13),()=>{let{intent:s}=n,{forward:r}=e;s.aim.copy(e.position),s.aim.x+=r.z*i-r.x*Zc.behind,s.aim.y+=Zc.above,s.aim.z+=-r.x*i-r.z*Zc.behind,OS(s.aim),s.pace=.9},()=>ss(t.state,n,e,.004))}function BD(n,t){let e=xa(n,t);ga.copy(n.position).sub(e.position);let s=ga.x*e.forward.z-ga.z*e.forward.x>0?rm.aside:-rm.aside;return we("social",t.random.range(4,6),()=>{let{intent:r}=n;r.aim.copy(e.position),r.aim.x+=e.forward.z*s,r.aim.y+=rm.above,r.aim.z-=e.forward.x*s,OS(r.aim),r.pace=.7,Pe(n,.35)&&(r.display=!0,os(n,e.position))},()=>ss(t.state,n,e,.005))}function zD(n,t){let e=[er(n,t,Hc(.3,.5,1.5,2.2,4.1),new v),er(n,t,Hc(-.2,.6,1.3,1.7,3.9),new v),NS],i=0,s=we("explore",24,()=>{let{intent:r}=n;return r.aim.copy(e[i]),r.pace=.85,Pe(n,.22)&&i++,i===e.length},()=>Fi(n,"curious",.001));return Nf(n,s)}function kD(n){return we("return",12,()=>{let{intent:t}=n;return t.aim.copy(NS),t.pace=1.2,Pe(n,ID)})}function HD(n,t){let e=om(n,t);return ls(n,t,s=>{s.aim.copy(Ee).add(e),s.pace=.3,s.hovering=!0},.25)}var VD=(n,t)=>Nf(n,pa(n,t)),GD=(n,t)=>Nf(n,ua(n,t)),WD=(n,t)=>Nf(n,fa(n,t));function XD(n,t){let{traits:e,needs:i,memory:s}=n.mind,r=xa(n,t);if(!Kc(n))return kD(n);if(cs(n,t)&&!Yr(r)&&!Lf(r))return HD(n,t);let o=[[OD,3],[UD,_a(n,t)?3.4:1.3],[FD,1.2+e.social]];if(_a(n,t)||o.push([BD,.8]),LD(n,t)){let a=lt(50,85,i.calm);t.state.turn===n.id&&o.push([zD,(1.6+e.curious*2.4)*a]),da(t)&&o.push([VD,.35]),s.trust>.4&&o.push([GD,s.trust*.9*a]),qr(n,t)&&o.push([WD,9])}return rs(n,t,o)}function YD(n,t,e){return e.copy(Ee).add(om(n,t))}function qD(n,t,e){return Dc(t.spot)||ND(n,e)}var US=Object.freeze({plan:XD,refuge:YD,wantsFlake:qD});function PS(n,t,e){let i=Lf(n);n.wasOut&&!i&&(e.turn=t.id,n.bitesThisOuting=0),n.wasOut=i;let s=n.intent.outing||n.startled>0||n.chase.target!==null,r=!Kc(n)&&!s,o=n.goal!==null&&(n.goal.kind==="return"||Yr(n));r&&n.goal!==null&&!o&&Zu(n)}function FS(n){let{clownFemale:t,clownMale:e}=n.cast;PS(t,e,n.state),PS(e,t,n.state)}function jD(n){let t=n.kind.swims?RS.swimmer:RS.walker;return n.startled<=0&&n.position.distanceTo(Ee)<t}function LS(n,t){if(!(Kc(n)&&!n.intent.outing&&!n.intent.feeding&&!Yr(n)&&n.startled<=0&&n.chase.target===null))return;let i=_a(n,t)?IS.female:IS.male;for(let s of t.animals){if(s.kind.hosted||!jD(s))continue;let r=s.kind.swims?CS.swimmer:CS.walker,o=1.3-sa(t.state,n,s);if(t.random.chance(r*o*i)){n.chase.target=s,n.chase.timeLeft=PD,n.chase.struck=!1;return}}}function BS(n){LS(n.cast.clownFemale,n),LS(n.cast.clownMale,n)}var ya=Object.freeze({max:.95,perQuietDay:.006,perTrip:.003,perHourAway:.001}),Df=Object.freeze({height:.42,withConfidence:.75,sway:.16,bob:.06}),am=Object.freeze({x:-.75,y:.12,z:.55}),$c=Object.freeze({range:.6,rangeWithConfidence:1.5,low:1.1,high:1.5,highWithConfidence:2.2}),zS=Object.freeze(new v(0,.08,0).add(Yn)),cm=Object.freeze(new v(-.15,0,1)),lm=Object.freeze({fixed:1,withConfidence:2.2,whenHungry:.9}),hm=Object.freeze({below:70,starved:40}),ZD=2.1,kS=n=>Df.height+n.mind.confidence*Df.withConfidence,HS=n=>$c.range+n.mind.confidence*$c.rangeWithConfidence;function KD(n,t){let e=kS(n),i=t.random.range(0,6);return we("home",t.random.range(11,18),()=>{let{intent:s}=n;s.aim.set(Yn.x+Math.sin(t.time*.35+i)*Df.sway,Yn.y+e+Math.sin(t.time*.9)*Df.bob,Yn.z+.05),s.pace=.5,s.hovering=!0,s.display=!0,Pe(n,.3)&&Ts(n,am.x,am.y,am.z)})}function $D(n,t){let{confidence:e}=n.mind,i=$c.high+e*$c.highWithConfidence,s=er(n,t,Hc(Yn.x,Yn.z,HS(n),$c.low,i),new v),r=new v(Yn.x,Yn.y+kS(n),Yn.z),o=!1;return we("explore",18,()=>{let{intent:a}=n;return a.aim.copy(o?r:s),a.pace=o?1:.6,a.display=!0,Pe(n,.2)?o?!0:(o=!0,!1):!1},()=>{Qs(n,ya.perTrip,0,ya.max),Fi(n,"bold",.002)})}function JD(n,t){return ls(n,t,i=>{i.aim.copy(zS),i.pace=.5,i.hovering=!0,Pe(n,.3)&&Ts(n,cm.x,cm.y,cm.z)},.2)}var QD=(n,t)=>If(n,t,t.cast.gramma);function tO(n,t){let e={center:Yn,radius:HS(n)};return fa(n,t,ZD,e)}function eO(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(cs(n,t))return JD(n,t);let o=lt(50,85,i.calm),a=sa(t.state,n,t.cast.gramma),c=[[KD,3.6-r],[$D,(.7+r*2+e.curious*.6)*o],[QD,a*r*1.6*o]];return r>.4&&da(t)&&c.push([pa,.5]),s.trust>.6&&r>.5&&c.push([ua,.5*o]),qr(n,t)&&c.push([tO,5]),rs(n,t,c)}function nO(n,t,e){return e.copy(zS)}function iO(n,t){let{confidence:e,needs:i}=n.mind,s=At((hm.below-i.fullness)/(hm.below-hm.starved),0,1),r=lm.fixed+e*lm.withConfidence+s*lm.whenHungry;return t.spot.distanceTo(Yn)<r}function sO(n){Qs(n,ya.perQuietDay,0,ya.max)}function rO(n,t){Qs(n,ya.perHourAway*t,0,ya.max)}var VS=Object.freeze({plan:eO,refuge:nO,wantsFlake:iO,newDay:sO,whileAway:rO});var um=Object.freeze({reach:.18,withConfidence:.4,rate:.9}),GS=3,oO=.02,WS=Object.freeze({fixed:2.6,withConfidence:1.5});function aO(n,t){let e=Vr(n,t,si),{position:i,outward:s}=si[e],r=um.reach+n.mind.confidence*um.withConfidence,o=0;return we("home",t.random.range(12,20),a=>{let{intent:c}=n;o+=a;let l=Math.max(0,Math.sin(o*um.rate-1))*r;c.aim.copy(i).addScaledVector(s,l),c.pace=Pe(n,.6)?.5:.85,c.hovering=!0,n.position.distanceTo(i)<.7&&Ts(n,s.x,s.y,s.z)},()=>Hr(n,e,1))}function cO(n,t){let e=[];for(let s=0;s<GS;s++)e.push(Vr(n,t,si));let i=0;return we("explore",28,()=>{let{intent:s}=n;return s.aim.copy(si[e[i]].position),s.pace=.8,s.hovering=Pe(n,.6),Pe(n,.22)?(Hr(n,e[i],.4),i++,i===GS):!1},()=>Fi(n,"curious",.001))}function lO(n,t){let e=[er(n,t,A0(2.7,4.2),new v),er(n,t,A0(2.4,4.4),new v)],i=0;return we("explore",18,()=>{let{intent:s}=n;return s.aim.copy(e[i]),s.pace=.75,Pe(n,.22)&&i++,i===e.length},()=>Qs(n,.003))}function hO(n){let t="arch",e=0;for(let i in si){let s=zc(n,i);s>e&&(e=s,t=i)}return si[t]}function uO(n,t){let e=hO(n);return ls(n,t,s=>{s.aim.copy(e.position),s.pace=.3,s.hovering=!0},.25)}var fO=(n,t)=>If(n,t,t.cast.firefish);function dO(n,t){let{traits:e,needs:i,memory:s,confidence:r}=n.mind;if(cs(n,t))return uO(n,t);let o=lt(50,85,i.calm),a=[[aO,3.4-e.active],[cO,1+e.curious*1.8],[lO,(.5+r*1.8)*o],[fO,.3+sa(t.state,n,t.cast.firefish)]];return da(t)&&a.push([pa,.9]),s.trust>.45&&a.push([ua,s.trust*.8*o]),qr(n,t)&&a.push([fa,8]),rs(n,t,a)}function pO(n,t,e){let i=si.arch,s=1/0;for(let r in si){let o=si[r],a=o.position.distanceTo(n.position)-zc(n,r)*oO;a<s&&(s=a,i=o)}return e.copy(i.position)}function mO(n,t){let e=WS.fixed+n.mind.confidence*WS.withConfidence;return t.spot.distanceTo(n.position)<e}var XS=Object.freeze({plan:dO,refuge:pO,wantsFlake:mO});var fm=Object.freeze({reached:.12,minLinger:1,maxLinger:4}),gO=.85,YS=Object.freeze({spots:3,tries:12}),qS=2,_O=1.8,sr=Object.freeze({beside:Object.freeze({x:.22,z:.14}),arrived:.05,inspectTime:5,swapAfter:.6,outAfter:1.2}),xO=3;function Of(n,t,e,i,s,r,o=null,a=null){let{random:c}=t,l=0,h=-1;return we(e,i,u=>{let{intent:f}=n;return f.picking=r,l===s.length?(f.pace=0,h-=u,h<0):(f.aim.copy(s[l]),f.pace=gO,Bi(n,fm.reached)&&(o&&o(l),l++,l===s.length&&(h=c.range(fm.minLinger,fm.maxLinger))),!1)},a)}function jS(n,t){let e=t[0],i=t[t.length-1],{position:s}=n;return s.distanceTo(e)<=s.distanceTo(i)?t:[...t].reverse()}function yO(n,t){let e=new v;for(let i=0;i<YS.tries;i++){let s=t.range(Uc.minX,Uc.maxX),r=t.range(Uc.minZ,Uc.maxZ);if(e.set(s,Oc.y,r),!Xn(s,r)&&wf(n,e))return e}return Oc}function vO(n,t){let e=[];for(let i=0;i<YS.spots;i++)e.push(yO(n,t.random));return Of(n,t,"food",40,e,!0,null,()=>ra(n,5))}function SO(n,t){let e=[];for(let r=0;r<qS;r++)e.push(Vr(n,t,Fc));let i=e.map(r=>Fc[r].position);return Of(n,t,"explore",40,i,!1,r=>Hr(n,e[r],.5))}function MO(n,t){let e=jS(n,Cv);return Of(n,t,"explore",60,e,!1)}function bO(n,t){let e=jS(n,Iv);return Of(n,t,"explore",70,e,!1)}function ZS(){let n=[];for(let t=0;t<Br.length;t++){let e=Br[t];Xn(e.x+sr.beside.x,e.z+sr.beside.z)||n.push(t)}return n}function EO(n){return Vc(n)-n.shells.wornSince>_O}function wO(n,t){let{shells:e}=t.state,i=t.random.pick(ZS()),s=Br[i],r=0,o=0,a=!1;return we("home",70,c=>{let{intent:l}=n;if(l.aim.set(s.x+sr.beside.x,s.y,s.z+sr.beside.z),l.pace=.95,!Bi(n,sr.arrived))return!1;if(l.pace=0,os(n,s),r<sr.inspectTime)return r+=c,l.picking=!0,!1;if(l.withdrawn=!0,o+=c,!a&&o>sr.swapAfter){a=!0;let h=e.worn;e.worn=e.spare[i],e.spare[i]=h,e.wornSince=Vc(t.state)}return o>sr.outAfter})}function TO(n,t){return ls(n,t,i=>{i.pace=0,i.withdrawn=!0},.1)}function AO(n,t){let{traits:e,needs:i}=n.mind;if(cs(n,t))return TO(n,t);let s=(70-i.fullness)*.03,r=[[vO,3+s],[MO,.9],[bO,.7]];return Object.keys(Fc).length>=qS&&r.push([SO,1+e.curious*1.4]),EO(t.state)&&ZS().length>0&&r.push([wO,14]),rs(n,t,r)}function RO(n,t){return Cf(n,t,xO)}var KS=Object.freeze({plan:AO,wantsFlake:RO});var pm=Object.freeze({arrived:.05,inPlace:.12}),$S=Object.freeze({x:.25,z:1}),Ps=Object.freeze({radius:.14,arrived:.05,minPick:1.5,maxPick:3.5}),dm=Object.freeze({seconds:11,near:.5,creep:.15}),CO=1.7,IO=.2;function JS(n,t){let{random:e,station:i}=t;i.perch=(i.perch+1+Math.floor(e.next()*(Gu.length-1)))%Gu.length;let s=Gu[i.perch];return we("work",e.range(14,24),()=>{let{intent:r}=n;if(r.aim.copy(s),r.pace=Bi(n,pm.arrived)?0:.9,!Bi(n,pm.inPlace))return!1;r.display=!0,Ts(n,$S.x,0,$S.z);let o=Rf(t);return o!==null&&o.intent.posing})}function PO(n,t,e){let i=we("work",dm.seconds,()=>{let{intent:s}=n;return s.aim.copy(e.position),s.pace=Bi(n,dm.near)?dm.creep:1,s.display=!0,s.client=e,os(n,e.position),e.goal===null||e.goal.kind!=="cleaning"});return i.client=e,i}function LO(n,t,e){e.set(n.x+t.range(-Ps.radius,Ps.radius),n.y,n.z+t.range(-Ps.radius,Ps.radius)),Xn(e.x,e.z)&&e.copy(n)}function NO(n,t){let{random:e}=t,i=Vr(n,t,Wu),s=Wu[i].position,r=s.clone(),o=e.range(Ps.minPick,Ps.maxPick),a=0;return we("food",e.range(14,22),c=>{let{intent:l}=n;l.aim.copy(r),l.pace=.8,l.picking=!0,Bi(n,Ps.arrived)&&(a+=c,!(a<o)&&(a=0,o=e.range(Ps.minPick,Ps.maxPick),LO(s,e,r)))},()=>{ra(n,4),Hr(n,i,.5)})}function DO(n,t){return ls(n,t,i=>{i.aim.copy(Rv),i.pace=Bi(n,pm.arrived)?0:.6},IO)}function OO(n,t){let{traits:e,needs:i}=n.mind,s=Rf(t);if(s!==null)return s.intent.posing?PO(n,t,s):JS(n,t);if(cs(n,t))return DO(n,t);let r=(70-i.fullness)*.03;return rs(n,t,[[JS,3+e.social],[NO,1.4+e.active+r]])}function UO(n,t){return Cf(n,t,CO)}var QS=Object.freeze({plan:OO,wantsFlake:UO});var FO=120,BO=Object.freeze({keeper:20,feeder:18}),zO=24,kO=.42,HO=.12,eM=.2,VO=.05,GO=.16,tM=.25,Uf=Object.freeze({rate:2.3,slide:.06,brake:.3}),WO=.22,XO=1.3,YO=.02,qO=.6,Ff=ft.halfWidth-eM,Bf=ft.halfDepth-eM,mm=new v;function jO(n,t,e,i,s){let r=n.range(0,dt),o=kO*Math.sqrt(n.next()),a=new v(At(t+Math.cos(r)*o,-Ff,Ff),ft.waterLevel-VO,At(e+Math.sin(r)*o,-Bf,Bf));return{position:a.clone(),age:0,delay:i,tumble:n.range(0,dt),lying:0,look:n.next(),spot:a,lastSpot:a.clone(),sinkRate:GO*n.range(1-tM,1+tM),phase:n.range(0,dt),source:s,origin:Object.freeze({x:t,z:e}),settled:!1,shunnedBy:[],carrier:null,eaten:!1}}function ZO(n,t,e){let{spot:i,phase:s}=n,r=Math.sin(n.age*Uf.rate+s),o=WO*Zs.flow;i.x+=(Math.sin(e*.5+s)*o+Math.cos(s*3)*r*Uf.slide)*t,i.z+=(Math.cos(e*.6+s)*o+Math.sin(s*3)*r*Uf.slide)*t,i.x=At(i.x,-Ff,Ff),i.z=At(i.z,-Bf,Bf),i.y-=n.sinkRate*(1-Uf.brake*Math.abs(r))*t,n.tumble+=XO*t;let a=qe(i.x,i.z,i.y+.1)+YO;i.y<=a&&(i.y=a,n.settled=!0),KO(n)}function KO(n){let{spot:t}=n;for(let e of ea){if(na(e,t.x,t.y,t.z,0)>=0)continue;mm.copy(t).sub(e.center);let i=(mm.x/e.a)**2+(mm.z/e.c)**2;t.y=e.center.y+e.b*Math.sqrt(Math.max(0,1-i)),n.settled=!0;return}}function $O(n){Xu(n.carrier,n.spot)}function nM(n){let t=[];return{pieces:t,isPlentiful:()=>t.length>zO,drop(e,i,s,r){for(let o=0;o<BO[r];o++){let a=(o+n.next())*HO;t.push(jO(n,e,i,s+a,r))}},clear(){t.length=0},remember(){for(let e of t)e.lastSpot.copy(e.spot)},step(e,i){for(let s=t.length-1;s>=0;s--){let r=t[s];if(r.delay>0){r.delay=Math.max(0,r.delay-e);continue}r.age+=e,r.carrier?$O(r):r.settled?r.lying=Math.min(1,r.lying+e/qO):ZO(r,e,i),(r.eaten||r.age>FO)&&(r.carrier&&(r.carrier.carrying=null),t.splice(s,1))}},refreshView(e){for(let i of t)i.position.lerpVectors(i.lastSpot,i.spot,e)}}}var JO=1,iM=6,QO=.006,sM=n=>n.startled<=0&&n.chase.target===null;function rM(n){let t=n.length,e=new Float32Array(t*t);return function(s,r){for(let o=0;o<t;o++)for(let a=o+1;a<t;a++){let c=n[o],l=n[a];if(!(sM(c)&&sM(l)&&c.position.distanceTo(l.position)<JO))continue;let u=o*t+a;e[u]+=r,!(e[u]<iM)&&(e[u]-=iM,ss(s,c,l,QO))}}}var t5=Object.freeze({clown:US,gramma:XS,firefish:VS,shrimp:QS,hermit:KS}),e5=.5,gm=.5,n5=.5,oM=.3,i5=10,aM=Object.freeze({shortest:.5,longest:72}),zf=Object.freeze({fed:80,hungerPerHour:2,hungriest:45,calm:95}),_m=(n,t)=>Number.isFinite(n)?n:t;function cM(n){let t=h1(n)??c1(),e=mp(t),i=nM(e),s=Hv(t),r=[],o=ws.map((R,y)=>{let A=Ov(R,y,t.animals[y],t5[R.species]);return A.motion=A.kind.swims?eS(R.heading,y):bS(A),A}),[a,c,l,h,u,f]=o,d=Br.map((R,y)=>({shell:t.shells.spare[y],position:R.clone()})),m={state:t,random:e,time:0,animals:o,cast:{clownFemale:a,clownMale:c,gramma:l,firefish:h,shrimp:u,hermit:f},food:i,crowd:R1(o),station:{lastVisit:-1/0,perch:0}},_=rM(o),p=0,g=gm;function x(R){if(C0(t,Jv(R))>0)for(let C of o)C.habits.newDay?.(C);let A=Gc(t.day,t.hour);A<=t.mealsServed||(t.mealsServed=A,i.drop(pn.feeder.x,pn.feeder.z,n5,"feeder"),r.push({type:"meal"}))}function T(R,y){Kv(R,y),Dv(R),uS(R,m,y)||$v(R,m,y),R.kind.swims?iS(R,m,y):ES(R,m,y),Uv(R,y)}function M(){let R=kn.step;for(let y of o)Yu(y);i.remember(),m.time+=R,x(R),s.digest(R);for(let y of o)T(y,R);m.crowd.keepApart();for(let y of o)y.kind.swims&&sS(y,R);FS(m),g-=R,g<=0&&(g+=gm,_(t,gm),BS(m)),i.step(R,m.time)}function E(R){for(let y of o)qu(y,R);i.refreshView(R),f.view.shell=t.shells.worn;for(let y=0;y<d.length;y++)d[y].shell=t.shells.spare[y]}function b(R,y,A){let{needs:C,memory:P}=R.mind,N=C.fullness-y*zf.hungerPerHour;C.fullness=A>0?zf.fed:Math.max(zf.hungriest,N),C.calm=zf.calm,P.meals+=A,E0(R,R0(y)),R.carrying=null,R.quarry=null,R.habits.whileAway?.(R,y)}return E(1),{animals:o,foods:i.pieces,spareShells:d,anemone:s.view,get time(){return m.time+p},step(R){let y=Number.isFinite(R)&&R>0?R:0;for(p=Math.min(p+y,e5);p>=kn.step;)p-=kn.step,M();E(p/kn.step),s.follow(y,m.time+p)},place(R,{x:y,y:A,z:C,vx:P,vy:N,heading:D}){let L=o.find(B=>B.id===R);L.position.set(y,A,C),L.velocity.set(P,N,0),L.forward.set(D,0,0),nS(L),Yu(L),qu(L,1)},get hasPlenty(){return i.isPlentiful()},feed(R){if(i.isPlentiful())return!1;let{x:y,z:A,delay:C}=R??{},P=ft.halfWidth-oM,N=ft.halfDepth-oM;return i.drop(At(_m(y,pn.bottle.x),-P,P),At(_m(A,pn.bottle.z),-N,N),At(_m(C,0),0,i5),"keeper"),!0},elapse(R){if(!Number.isFinite(R)||R<aM.shortest)return;let y=Math.min(R,aM.longest);C0(t,y);let A=Gc(t.day,t.hour),C=A-t.mealsServed;t.mealsServed=A,s.digest(R0(y)),i.clear();for(let P of o)b(P,y,C)},drainEvents(){return r.splice(0)},save(){return u1(t)}}}var kf=Object.freeze({start:.5,seconds:48}),s5=.6,r5=2.5,o5=["pointerup","touchend","click","keydown"];function lM(n){navigator.audioSession&&(navigator.audioSession.type="playback");let t=new AudioContext;function e(){t.state!=="running"&&t.resume().catch(()=>{})}async function i(){let s=await fetch(n);if(!s.ok)throw new Error(`${n.pathname}: ${s.status}`);let r=t.createBufferSource();r.buffer=await t.decodeAudioData(await s.arrayBuffer()),r.loop=!0,r.loopStart=kf.start,r.loopEnd=kf.start+kf.seconds;let o=t.createGain();o.gain.value=0,o.gain.setTargetAtTime(s5,t.currentTime,r5/3),r.connect(o).connect(t.destination),r.start(0,kf.start)}for(let s of o5)window.addEventListener(s,e);return document.addEventListener("visibilitychange",()=>{document.hidden||e()}),e(),i().catch(s=>console.warn("reef-tank: no sound",s)),t}var hM="reef-tank",a5="reef-tank";function uM(){let n=null,t=!1;function e(){try{return JSON.parse(localStorage.getItem(hM))}catch{return null}}function i(r){let o={at:Date.now(),data:r};try{localStorage.setItem(hM,JSON.stringify(o))}catch{}if(!n||t)return;t=!0;let a=setTimeout(()=>t=!1,15e3);n.set({at:o.at,json:JSON.stringify(r)}).catch(c=>console.warn("reef-tank: cloud save failed",c)).finally(()=>{clearTimeout(a),t=!1})}async function s(){if(!window.claude?.use)return null;try{let[r,o]=await Promise.all([window.claude.use("db"),window.claude.use("user")]),a=r&&o?await o.id():null;if(!a)return null;let c=r.doc(`data/users/${a}/${a5}`),l=await c.get();for(let f=0;f<3&&l.metadata?.fromCache;f++)await new Promise(d=>setTimeout(d,4e3)),l=await c.get();if(l.metadata?.fromCache||(n=c,!l.exists))return null;let{at:h,json:u}=l.data();return{at:h,data:JSON.parse(u)}}catch(r){return console.warn("reef-tank: cloud storage unavailable",r),null}}return{loadLocal:e,save:i,connectCloud:s}}var c5=15,l5=4.5,Hf=40,h5=6e4,u5=.6,f5=.05,va=uM(),fM=n=>(Date.now()-n)/36e5,{opening:ym}=window;function dM(n){let t=cM(n?.data);return n?.at&&t.elapse(fM(n.at)),t}var pM=va.loadLocal(),yi=dM(pM),mM=!1;function gM(){let n=ym.time();for(let t of Lm)yi.place(t.id,Nm(t,n))}gM();function d5(){try{let n=new URL(import.meta.url);return lM(new URL(`../assets/water.mp3${n.search}`,n))}catch(n){return console.warn("reef-tank: no sound",n),null}}var p5=d5();function m5(n){let t=new URL(import.meta.url);return new URL(`../assets/${n}${t.search}`,t).href}var Gf=document.getElementById("name"),rr=null;function _M(n){rr=n&&{...n,until:performance.now()+l5*1e3},rr&&(Gf.textContent=rr.sciName)}function g5([n,t]){let{innerWidth:e,innerHeight:i}=window;return n>-Hf&&n<e+Hf&&t>-Hf&&t<i+Hf}function _5(n){rr&&n>rr.until&&(rr=null);let t=rr&&Jc.toScreen(rr.anchor),e=!!t&&g5(t);if(Gf.classList.toggle("on",e),!e)return;let i=Gf.offsetWidth/2+12,s=Math.min(Math.max(t[0],i),window.innerWidth-i),r=Math.max(t[1],44);Gf.style.transform=`translate(${s}px, ${r}px) translate(-50%, -100%)`}var Jc=await Mv(document.getElementById("tank"),()=>yi,{name:_M,feed(n){mM=!0;let t=yi.feed(n);return t&&va.save(yi.save()),t}},m5);va.connectCloud().then(n=>{n&&n.at>(pM?.at??0)+h5&&!mM&&(yi=dM(n),_M(null))});var vm=u5;function x5(n){Jc.setTime(ym.time()),gM(),vm-=n,vm<=0&&ym.close()}var Sm=performance.now(),xm=0;function xM(n){requestAnimationFrame(xM);let t=(n-Sm)/1e3,e=Math.min(t,f5);if(Sm=n,!document.hidden){vm>0?x5(e):yi.step(e);for(let i of yi.drainEvents())i.type==="meal"&&Jc.feederTurns();Jc.frame(e,t),_5(n),document.body.classList.add("live"),xm+=e,xm>c5&&(xm=0,va.save(yi.save()))}}var Vf=null;document.addEventListener("visibilitychange",()=>{Sm=performance.now(),document.hidden?(Vf=Date.now(),va.save(yi.save())):Vf!==null&&(yi.elapse(fM(Vf)),Vf=null)});window.addEventListener("pagehide",()=>va.save(yi.save()));requestAnimationFrame(xM);window.ready=!0;new URLSearchParams(window.location.search).has("debug")&&(window.reef={scene:Jc,sound:p5,get life(){return yi}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
