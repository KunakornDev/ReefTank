var _t=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),H=Object.freeze({flow:.22}),Mt=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var lt=t=>t*Math.PI/180,L={target:[.38,3.3,0],from:[.5,4.6]},mt={target:[.45,3.05,0],from:[1.6,4.3]},w=Object.freeze({wide:P({narrowest:1,size:[2e3,908],...mt,distance:12,slope:S(38)}),square:P({narrowest:4/5,size:[1598,1600],...L,distance:10.8,slope:S(44)}),card:P({narrowest:5/8,size:[1120,1800],...L,distance:12.36,slope:S(44)*.72/(1120/1800)}),tall:P({narrowest:0,size:[900,2140],...L,distance:17.8,slope:S(44)*.5/(900/2140)})});function S(t){return Math.tan(lt(t)/2)}function P({narrowest:t,size:o,from:r,distance:n,target:e,slope:a}){let f=[...r,n];return Object.freeze({narrowest:t,size:o,aspect:o[0]/o[1],position:f,target:e,slope:a})}function _(t){return Object.keys(w).find(o=>t>=w[o].narrowest)}function X(t,o=_(t)){let{position:r,target:n,slope:e,aspect:a}=w[o];return{position:r,target:n,slope:t>a?e*a/t:e}}var $=`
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
`,B=`
  // The slow push and pull of the current. Neighbours feel almost the same
  // value, so soft things sway together instead of each on its own.
  vec3 current(vec3 p, float t) {
    float a = sin(t * 0.31 + p.x * 0.9 + p.z * 0.6);
    float b = sin(t * 0.23 - p.z * 1.1 + p.x * 0.4 + 1.7);
    float c = sin(t * 0.47 + p.y * 0.8 + p.x * 0.3 + 4.1);
    return vec3(a + 0.35 * c, 0.25 * b * c, b + 0.35 * a) * uFlow;
  }
`;var x={time:3,ripple:.49,strongest:1.2,softest:.4},j={wide:[9.83,16.77],square:[8.86,15.09],card:[8.98,16.03],tall:[14.29,21.79]},V={frames:8,columns:8,rows:3,seconds:.46,species:{clown:{first:0,width:1.25,height:.8},gramma:{first:8,width:1.25,height:.8},firefish:{first:16,width:1.25,height:.8}}};var W=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),M=Object.freeze({height:.03,rate:.9});function q({from:t,way:o,ease:r},n){let e=Math.exp(-n/r),a=M.rate*n+t[0]*4;return{x:t[0]+o*(1-e),y:t[1]+M.height*Math.sin(a),z:t[2],vx:o/r*e,vy:M.height*M.rate*Math.cos(a),heading:Math.sign(o)}}var dt=2,wt=1.5,vt=.2,gt=.5,Tt=.5,xt=`#version 300 es
  uniform vec2 uCrop; // share of the photograph that the screen shows
  out vec2 vAt;       // place in the photograph, from its top left corner

  void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0;
    vAt = 0.5 + vec2(0.5, -0.5) * corner * uCrop;
    gl_Position = vec4(corner, 0.0, 1.0);
  }
`,Et=`#version 300 es
  precision highp float;

  uniform sampler2D uPhoto;
  uniform sampler2D uMaps;  // three grey pictures, one above the other: see below
  uniform vec2 uDepths;     // the distances that black and white stand for in the first
  uniform vec3 uEye, uForward, uRight, uUp;
  uniform float uTime, uFlow;

  in vec2 vAt;
  out vec4 outColor;

  ${$}
  ${B}

  float readMap(float row, vec2 at) {
    return texture(uMaps, vec2(at.x, (clamp(at.y, 0.002, 0.998) + row) / 3.0)).r;
  }
  float depthAt(vec2 at) { return mix(uDepths.x, uDepths.y, readMap(0.0, at)); }
  float lampAt(vec2 at) { return readMap(1.0, at); }     // how much of its light is the lamp's
  float softnessAt(vec2 at) { return readMap(2.0, at); } // how far it gives way to the water

  vec3 pointAt(vec2 at, float depth) {
    return uEye + (uForward + uRight * (at.x * 2.0 - 1.0) + uUp * (1.0 - at.y * 2.0)) * depth;
  }

  // The photograph's film: bright light is held back softly before it turns white
  // (three.js's neutral tone mapping). To relight a colour, that is undone and done again.
  vec3 toLight(vec3 color) {
    vec3 light = pow(color, vec3(2.2));
    float peak = max(max(light.r, light.g), light.b);
    return peak < 0.76 ? light : light / peak * (0.52 + 0.0576 / max(1.0 - peak, 0.004));
  }
  vec3 toColor(vec3 light) {
    float peak = max(max(light.r, light.g), light.b);
    if (peak > 0.76) light *= (1.0 - 0.0576 / (peak - 0.52)) / peak;
    return pow(light, vec3(1.0 / 2.2));
  }

  void main() {
    float depth = depthAt(vAt);
    vec3 here = pointAt(vAt, depth);
    vec3 lean = current(here, uTime) - current(here, ${x.time.toFixed(2)});
    lean *= softnessAt(vAt) * ${x.softest.toFixed(3)};
    vec2 shift = vec2(dot(lean, uRight) / dot(uRight, uRight), -dot(lean, uUp) / dot(uUp, uUp));
    vec2 at = vAt - 0.5 * shift / depth;

    vec3 lit = pointAt(at, depthAt(at));
    float ripple = caustics(lit.xz + lit.y * 0.25, uTime * 0.55);
    float brighter = 1.0 + lampAt(at) * ${x.strongest.toFixed(3)} * (ripple - ${x.ripple.toFixed(3)});
    outColor = vec4(toColor(toLight(texture(uPhoto, at).rgb) * max(brighter, 0.0)), 1.0);
  }
`,At=`#version 300 es
  uniform vec4 uPlace; // on the screen: the middle and half the size
  uniform vec4 uFrames; // in the sheet: column and row of this frame and of the next
  uniform vec2 uSheet; // columns and rows of the sheet
  uniform float uHeading;
  out vec2 vNow, vNext;

  void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
    gl_Position = vec4(uPlace.xy + (corner * 2.0 - 1.0) * uPlace.zw, 0.0, 1.0);
    vec2 inFrame = vec2(uHeading > 0.0 ? corner.x : 1.0 - corner.x, 1.0 - corner.y);
    vNow = (uFrames.xy + inFrame) / uSheet;
    vNext = (uFrames.zw + inFrame) / uSheet;
  }
`,Rt=`#version 300 es
  precision mediump float;
  uniform sampler2D uFish;
  uniform float uBlend, uOpacity;
  in vec2 vNow, vNext;
  out vec4 outColor;

  void main() {
    outColor = mix(texture(uFish, vNow), texture(uFish, vNext), uBlend) * uOpacity;
  }
`,N=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],K=(t,o)=>t.map((r,n)=>r-o[n]),O=(t,o)=>t.map(r=>r*o),Y=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],J=t=>O(t,1/Math.hypot(...t));function Q(t,o,r){let n=t.createProgram();for(let[a,f]of[[t.VERTEX_SHADER,o],[t.FRAGMENT_SHADER,r]]){let g=t.createShader(a);t.shaderSource(g,f),t.compileShader(g),t.attachShader(n,g)}t.linkProgram(n);let e={};for(let a=0;a<t.getProgramParameter(n,t.ACTIVE_UNIFORMS);a++){let{name:f}=t.getActiveUniform(n,a);e[f]=t.getUniformLocation(n,f)}return{program:n,uniforms:e}}async function U(t,o="none"){let r=await fetch(t);if(!r.ok)throw new Error(`${t}: ${r.status}`);return createImageBitmap(await r.blob(),{premultiplyAlpha:o})}function D(t,o,r){t.activeTexture(t.TEXTURE0+o),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),r.close()}var v=Object.freeze({photo:0,maps:1,fish:2});function St(t){let o=t(),r=1/60,n=0;return()=>{let e=t(),a=e-o;return o=e,n=a>gt?0:n+Math.max(0,a-r*wt),n=Math.max(0,n-a*vt),r+=(Math.min(a,r*2)-r)*.1,e-n}}function Pt(t,{base:o,startedAt:r,screen:n}){let e=t.getContext("webgl2",{antialias:!1,depth:!1});if(!e)throw new Error("no WebGL 2 here");let{search:a}=new URL(import.meta.url),f=i=>new URL(`assets/${i}.webp${a}`,o),g=Q(e,xt,Et),Z=Q(e,At,Rt);e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let m=null,p=null,F=1/0,E=!1,k=()=>(performance.timeOrigin+performance.now()-r)/1e3,tt=St(k),d=()=>n.width/n.height;async function et(){let i=_(d());if(i===m)return;let c=await Promise.all([U(f(`tank-${i}`)),U(f(`maps-${i}`))]);if(E||i!==_(d()))return;D(e,v.photo,c[0]),D(e,v.maps,c[1]);let{position:l,target:s}=w[i],h=J(K(s,l)),u=J(Y(h,[0,1,0]));p={position:l,forward:h,right:u,up:Y(u,h)},m=i}function ot(i,c){let{program:l,uniforms:s}=g,{slope:h,aspect:u}=w[m];e.useProgram(l),e.uniform1i(s.uPhoto,v.photo),e.uniform1i(s.uMaps,v.maps),e.uniform2f(s.uCrop,c*d()/(h*u),c/h),e.uniform2f(s.uDepths,...j[m]),e.uniform3f(s.uEye,...p.position),e.uniform3f(s.uForward,...p.forward),e.uniform3f(s.uRight,...O(p.right,h*u)),e.uniform3f(s.uUp,...O(p.up,h)),e.uniform1f(s.uTime,i),e.uniform1f(s.uFlow,H.flow),e.disable(e.BLEND),e.drawArrays(e.TRIANGLES,0,3)}function rt(i,c){let{program:l,uniforms:s}=Z,{frames:h,columns:u,rows:nt,seconds:it,species:at}=V;e.useProgram(l),e.uniform1i(s.uFish,v.fish),e.uniform2f(s.uSheet,u,nt),e.uniform1f(s.uOpacity,Math.min((i-F)/Tt,1)),e.enable(e.BLEND),W.forEach((I,st)=>{let{x:ct,y:ht,z:ut,heading:ft}=q(I,i),y=at[I.species],b=K([ct,ht,ut],p.position),A=N(b,p.forward)*c,G=I.length*y.width;e.uniform4f(s.uPlace,N(b,p.right)/(A*d()),N(b,p.up)/A,G/2/(A*d()),G*y.height/2/A);let T=(i/it+st*.37)*h,R=pt=>y.first+Math.floor(pt)%h;e.uniform4f(s.uFrames,R(T)%u,Math.floor(R(T)/u),R(T+1)%u,Math.floor(R(T+1)/u)),e.uniform1f(s.uBlend,T%1),e.uniform1f(s.uHeading,ft),e.drawArrays(e.TRIANGLE_STRIP,0,4)})}function C(){if(E)return;requestAnimationFrame(C);let i=tt();if(!m)return;let{slope:c}=X(d(),m);ot(i,c),i>F&&rt(i,c)}function z(i){n=i;let c=Math.min(n.pixelRatio,dt);t.width=Math.round(n.width*c),t.height=Math.round(n.height*c),e.viewport(0,0,t.width,t.height),et().catch(l=>console.warn("reef-tank: no opening picture",l))}return z(n),U(f("fish"),"premultiply").then(i=>{E||(D(e,v.fish,i),F=k())},i=>console.warn("reef-tank: no fish in the opening picture",i)),requestAnimationFrame(C),{resize:z,stop(){E=!0}}}if(typeof document>"u"){let t=null;self.onmessage=({data:{canvas:o,...r}})=>{t?t.resize(r.screen):t=Pt(o,r)}}export{Pt as openPicture};
