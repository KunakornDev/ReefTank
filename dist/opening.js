var Ee=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),H=Object.freeze({flow:.22}),Ae=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var pe=e=>e*Math.PI/180,L={target:[.38,3.3,0],from:[.5,4.6]},me={target:[.45,3.05,0],from:[1.6,4.3]},w=Object.freeze({wide:_({narrowest:1,size:[2e3,908],...me,distance:12,slope:S(38)}),square:_({narrowest:4/5,size:[1598,1600],...L,distance:10.8,slope:S(44)}),card:_({narrowest:5/8,size:[1120,1800],...L,distance:12.36,slope:S(44)*.72/(1120/1800)}),tall:_({narrowest:0,size:[900,2140],...L,distance:17.8,slope:S(44)*.5/(900/2140)})});function S(e){return Math.tan(pe(e)/2)}function _({narrowest:e,size:o,from:r,distance:n,target:t,slope:s}){let f=[...r,n];return Object.freeze({narrowest:e,size:o,aspect:o[0]/o[1],position:f,target:t,slope:s})}function P(e){return Object.keys(w).find(o=>e>=w[o].narrowest)}function X(e,o=P(e)){let{position:r,target:n,slope:t,aspect:s}=w[o];return{position:r,target:n,slope:e>s?t*s/e:t}}var $=`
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
`;var x={time:3,ripple:.49,strongest:1.2,softest:.4},j={wide:[9.83,16.77],square:[8.86,15.09],card:[8.98,16.03],tall:[14.29,21.79]},V={frames:8,columns:8,rows:3,seconds:.46,species:{clown:{first:0,width:1.25,height:.8},gramma:{first:8,width:1.25,height:.8},firefish:{first:16,width:1.25,height:.8}}};var W=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),F=Object.freeze({height:.03,rate:.9});function q({from:e,way:o,ease:r},n){let t=Math.exp(-n/r),s=F.rate*n+e[0]*4;return{x:e[0]+o*(1-t),y:e[1]+F.height*Math.sin(s),z:e[2],vx:o/r*t,vy:F.height*F.rate*Math.cos(s),heading:Math.sign(o)}}var le=2,de=.5,we=`#version 300 es
  uniform vec2 uCrop; // share of the photograph that the screen shows
  out vec2 vAt;       // place in the photograph, from its top left corner

  void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0;
    vAt = 0.5 + vec2(0.5, -0.5) * corner * uCrop;
    gl_Position = vec4(corner, 0.0, 1.0);
  }
`,ve=`#version 300 es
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
`,ge=`#version 300 es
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
`,Te=`#version 300 es
  precision mediump float;
  uniform sampler2D uFish;
  uniform float uBlend, uOpacity;
  in vec2 vNow, vNext;
  out vec4 outColor;

  void main() {
    outColor = mix(texture(uFish, vNow), texture(uFish, vNext), uBlend) * uOpacity;
  }
`,N=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],K=(e,o)=>e.map((r,n)=>r-o[n]),O=(e,o)=>e.map(r=>r*o),Y=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],J=e=>O(e,1/Math.hypot(...e));function Q(e,o,r){let n=e.createProgram();for(let[s,f]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,r]]){let g=e.createShader(s);e.shaderSource(g,f),e.compileShader(g),e.attachShader(n,g)}e.linkProgram(n);let t={};for(let s=0;s<e.getProgramParameter(n,e.ACTIVE_UNIFORMS);s++){let{name:f}=e.getActiveUniform(n,s);t[f]=e.getUniformLocation(n,f)}return{program:n,uniforms:t}}async function D(e,o="none"){let r=await fetch(e);if(!r.ok)throw new Error(`${e}: ${r.status}`);return createImageBitmap(await r.blob(),{premultiplyAlpha:o})}function U(e,o,r){e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r.close()}var v=Object.freeze({photo:0,maps:1,fish:2});function xe(e,{base:o,startedAt:r,screen:n}){let t=e.getContext("webgl2",{antialias:!1,depth:!1});if(!t)throw new Error("no WebGL 2 here");let{search:s}=new URL(import.meta.url),f=i=>new URL(`assets/${i}.webp${s}`,o),g=Q(t,we,ve),Z=Q(t,ge,Te);t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let l=null,p=null,I=1/0,E=!1,k=()=>(performance.timeOrigin+performance.now()-r)/1e3,d=()=>n.width/n.height;async function ee(){let i=P(d());if(i===l)return;let c=await Promise.all([D(f(`tank-${i}`)),D(f(`maps-${i}`))]);if(E||i!==P(d()))return;U(t,v.photo,c[0]),U(t,v.maps,c[1]);let{position:m,target:a}=w[i],h=J(K(a,m)),u=J(Y(h,[0,1,0]));p={position:m,forward:h,right:u,up:Y(u,h)},l=i}function te(i,c){let{program:m,uniforms:a}=g,{slope:h,aspect:u}=w[l];t.useProgram(m),t.uniform1i(a.uPhoto,v.photo),t.uniform1i(a.uMaps,v.maps),t.uniform2f(a.uCrop,c*d()/(h*u),c/h),t.uniform2f(a.uDepths,...j[l]),t.uniform3f(a.uEye,...p.position),t.uniform3f(a.uForward,...p.forward),t.uniform3f(a.uRight,...O(p.right,h*u)),t.uniform3f(a.uUp,...O(p.up,h)),t.uniform1f(a.uTime,i),t.uniform1f(a.uFlow,H.flow),t.disable(t.BLEND),t.drawArrays(t.TRIANGLES,0,3)}function oe(i,c){let{program:m,uniforms:a}=Z,{frames:h,columns:u,rows:re,seconds:ne,species:ie}=V;t.useProgram(m),t.uniform1i(a.uFish,v.fish),t.uniform2f(a.uSheet,u,re),t.uniform1f(a.uOpacity,Math.min((i-I)/de,1)),t.enable(t.BLEND),W.forEach((y,ae)=>{let{x:se,y:ce,z:he,heading:ue}=q(y,i),M=ie[y.species],b=K([se,ce,he],p.position),A=N(b,p.forward)*c,G=y.length*M.width;t.uniform4f(a.uPlace,N(b,p.right)/(A*d()),N(b,p.up)/A,G/2/(A*d()),G*M.height/2/A);let T=(i/ne+ae*.37)*h,R=fe=>M.first+Math.floor(fe)%h;t.uniform4f(a.uFrames,R(T)%u,Math.floor(R(T)/u),R(T+1)%u,Math.floor(R(T+1)/u)),t.uniform1f(a.uBlend,T%1),t.uniform1f(a.uHeading,ue),t.drawArrays(t.TRIANGLE_STRIP,0,4)})}function C(){if(E||(requestAnimationFrame(C),!l))return;let{slope:i}=X(d(),l),c=k();te(c,i),c>I&&oe(c,i)}function z(i){n=i;let c=Math.min(n.pixelRatio,le);e.width=Math.round(n.width*c),e.height=Math.round(n.height*c),t.viewport(0,0,e.width,e.height),ee().catch(m=>console.warn("reef-tank: no opening picture",m))}return z(n),D(f("fish"),"premultiply").then(i=>{E||(U(t,v.fish,i),I=k())},i=>console.warn("reef-tank: no fish in the opening picture",i)),requestAnimationFrame(C),{resize:z,stop(){E=!0}}}if(typeof document>"u"){let e=null;self.onmessage=({data:{canvas:o,...r}})=>{e?e.resize(r.screen):e=xe(o,r)}}export{xe as openPicture};
