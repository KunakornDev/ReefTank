var Q=Object.freeze({halfWidth:2.5,halfDepth:2.1,height:5.6,waterLevel:5.25,glassThickness:.08}),Z=Object.freeze({flow:.22,stillness:.18,dance:1.745}),ke=Object.freeze({tankMinutesPerSecond:1,step:1/30,mealTimes:[8.5,13,18]});var Ae=e=>e*Math.PI/180,U={target:[.38,3.3,0],from:[.5,4.6]},Ie={target:[.45,3.05,0],from:[1.6,4.3]},g=Object.freeze({wide:L({narrowest:1,size:[2e3,908],...Ie,distance:12,slope:I(38)}),square:L({narrowest:4/5,size:[1598,1600],...U,distance:10.8,slope:I(44)}),card:L({narrowest:5/8,size:[1120,1800],...U,distance:12.36,slope:I(44)*.72/(1120/1800)}),tall:L({narrowest:0,size:[900,2140],...U,distance:17.8,slope:I(44)*.5/(900/2140)})});function I(e){return Math.tan(Ae(e)/2)}function L({narrowest:e,size:o,from:n,distance:r,target:t,slope:a}){let i=[...n,r];return Object.freeze({narrowest:e,size:o,aspect:o[0]/o[1],position:i,target:t,slope:a})}function R(e){return Object.keys(g).find(o=>e>=g[o].narrowest)}function ee(e,o=R(e)){let{position:n,target:r,slope:t,aspect:a}=g[o];return{position:n,target:r,slope:e>a?t*a/e:t}}var w=1.333,{halfWidth:O,halfDepth:Le,waterLevel:D,glassThickness:z}=Q,C=Object.freeze([S("front",[0,0,1],Le+z,["left","right","top"]),S("left",[-1,0,0],O+z,["front","top"]),S("right",[1,0,0],O+z,["front","top"]),S("top",[0,1,0],D,["front","left","right"])]);function S(e,o,n,r){return Object.freeze({name:e,normal:o,at:n,mirrors:r})}var te=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2];function Re(e,o,n){let r=n/Math.hypot(n,e+o)/w,t=o*r/Math.sqrt(1-r*r);for(let a=0;a<2;a++){let i=n-t,p=Math.hypot(i,e),T=Math.hypot(t,o),u=w*t/T-i/p;t-=u/(e*e/p**3+w*o*o/T**3)}return n-t}function oe(e,o,n){if(!n)return[...e];let{normal:r,at:t}=n,a=te(r,o)-t,i=t-te(r,e);if(a<=0||i<=0)return[...e];let p=o.map((v,x)=>v-r[x]*a),T=e.map((v,x)=>v+r[x]*i-p[x]),u=Math.hypot(...T),f=i/w,E=u>1e-6?Re(a,i,u)*(1+f/a)/u:0;return p.map((v,x)=>v+T[x]*E-r[x]*f)}var je=`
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
    float shallow = depth / ${w};
    float slant = reach / length(vec2(reach, height + depth)) / ${w};
    float rest = depth * slant / sqrt(1.0 - slant * slant);
    for (int i = 0; i < 2; i++) {
      float along = reach - rest;
      float air = length(vec2(along, height));
      float water = length(vec2(rest, depth));
      rest -= (${w} * rest / water - along / air)
        / (height * height / (air * air * air) + ${w} * depth * depth / (water * water * water));
    }
    float x = reach - rest;
    return vec4(
      foot + aside * (x * (1.0 + shallow / height) / reach) - uFace.xyz * shallow,
      length(vec2(rest, depth))
    );
  }
`,re=`
  vec3 truePlace(vec3 seen, vec3 eye) {
    const float FRONT = ${C[0].at.toFixed(3)};
    if (seen.z > FRONT || eye.z <= FRONT) return seen;
    vec3 ray = normalize(seen - eye);
    vec3 door = eye + ray * ((FRONT - eye.z) / ray.z);
    vec2 slant = ray.xy / ${w};
    float depth = (FRONT - seen.z) * ${w};
    vec3 place = door + vec3(slant / sqrt(1.0 - dot(slant, slant)), -1.0) * depth;
    // What seems to lie beyond a pane or the surface is a mirror image.
    place.x = abs(place.x) > ${O.toFixed(2)} ? sign(place.x) * ${(2*O).toFixed(2)} - place.x : place.x;
    place.y = place.y > ${D.toFixed(2)} ? ${(2*D).toFixed(2)} - place.y : place.y;
    return place;
  }
`;var ne=`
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
`,ae=`
  // The way back through the curve: a good guess, set right by one step of Newton's method.
  vec3 filmUncurve(vec3 y) {
    vec3 x = ((((7.8749 * y - 20.621) * y + 21.3107) * y - 10.894) * y + 3.3711) * y - 0.0789;
    x = clamp(x, 0.02, 0.98);
    vec3 slope = ((((93.0 * x - 200.7) * x + 127.84) * x - 20.604) * x + 0.8596) * x + 0.1191;
    return x - (filmCurve(x) - pow(y, vec3(1.0 / 0.5718))) / max(slope, 0.05);
  }

  vec3 relit(vec3 color, float brighter) {
    vec3 y = pow(max(TO_WIDE * pow(color, vec3(2.2)), 0.0), vec3(1.0 / 2.2));
    y = inverse(FILM_OUT) * y;
    y = clamp(mix(vec3(dot(y, FILM_LUMA)), y, 1.0 / 1.0415), 0.0, 1.0);
    vec3 used = filmUncurve(y) + log2(max(brighter, 0.02)) * FILM_CONTRAST / FILM_SPAN;
    return pow(filmPrint(used), vec3(1.0 / 2.2));
  }
`;var se=`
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
`,ce=`
  // The slow push and pull of the current. Neighbours feel almost the same
  // value, so soft things sway together instead of each on its own.
  vec3 current(vec3 p, float t) {
    float a = sin(t * 0.31 + p.x * 0.9 + p.z * 0.6);
    float b = sin(t * 0.23 - p.z * 1.1 + p.x * 0.4 + 1.7);
    float c = sin(t * 0.47 + p.y * 0.8 + p.x * 0.3 + 4.1);
    return vec3(a + 0.35 * c, 0.25 * b * c, b + 0.35 * a) * uFlow;
  }
`;var _={time:3,ripple:.47,strongest:1.8,softest:.4},ie={wide:[9.5,17.28],square:[8.42,15.17],card:[8.88,16.09],tall:[14.19,21.79]},he={frames:8,columns:8,rows:3,seconds:.46,species:{clown:{first:0,width:1.25,height:.8},gramma:{first:8,width:1.25,height:.8},firefish:{first:16,width:1.25,height:.8}}};var fe=Object.freeze([{id:"clown-female",species:"clown",length:.8,from:[1.8,2.66,.25],way:-.62,ease:5},{id:"clown-male",species:"clown",length:.59,from:[-.05,2.42,.6],way:.6,ease:4.2},{id:"gramma",species:"gramma",length:.6,from:[-.85,1.6,.6],way:.75,ease:5.5},{id:"firefish",species:"firefish",length:.63,from:[1,1,1.1],way:-.65,ease:6}]),P=Object.freeze({height:.03,rate:.9});function ue({from:e,way:o,ease:n},r){let t=Math.exp(-r/n),a=P.rate*r+e[0]*4;return{x:e[0]+o*(1-t),y:e[1]+P.height*Math.sin(a),z:e[2],vx:o/n*t,vy:P.height*P.rate*Math.cos(a),heading:Math.sign(o)}}var Se=2,Oe=1.5,Pe=.2,Ne=.5,be=.5,Ue=`#version 300 es
  uniform vec2 uCrop; // share of the photograph that the screen shows
  out vec2 vAt;       // place in the photograph, from its top left corner

  void main() {
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0;
    vAt = 0.5 + vec2(0.5, -0.5) * corner * uCrop;
    gl_Position = vec4(corner, 0.0, 1.0);
  }
`,ze=`#version 300 es
  precision highp float;

  uniform sampler2D uPhoto;
  uniform sampler2D uMaps;  // three grey pictures, one above the other: see below
  uniform vec2 uDepths;     // the distances that black and white stand for in the first
  uniform vec3 uEye, uForward, uRight, uUp;
  uniform float uTime, uFlow;

  in vec2 vAt;
  out vec4 outColor;

  ${se}
  ${ce}
  ${re}
  ${ne}
  ${ae}

  float readMap(float row, vec2 at) {
    return texture(uMaps, vec2(at.x, (clamp(at.y, 0.002, 0.998) + row) / 3.0)).r;
  }
  float depthAt(vec2 at) { return mix(uDepths.x, uDepths.y, readMap(0.0, at)); }
  float lampAt(vec2 at) { return readMap(1.0, at); }     // how much of its light is the lamp's
  float softnessAt(vec2 at) { return readMap(2.0, at); } // how far it gives way to the water

  // The place in the tank that is seen at a point of the photograph.
  vec3 placeAt(vec2 at, float depth) {
    vec3 seen = uEye + (uForward + uRight * (at.x * 2.0 - 1.0) + uUp * (1.0 - at.y * 2.0)) * depth;
    return truePlace(seen, uEye);
  }

  void main() {
    float depth = depthAt(vAt);
    vec3 here = placeAt(vAt, depth);
    vec3 lean = current(here, uTime) - current(here, ${_.time.toFixed(2)});
    lean *= softnessAt(vAt) * ${_.softest.toFixed(3)};
    vec2 shift = vec2(dot(lean, uRight) / dot(uRight, uRight), -dot(lean, uUp) / dot(uUp, uUp));
    vec2 at = vAt - 0.5 * shift / depth;

    vec3 lit = placeAt(at, depthAt(at));
    float ripple = caustics(lit.xz + lit.y * 0.25, uTime * 0.55);
    float brighter = 1.0 + lampAt(at) * ${_.strongest.toFixed(3)} * (ripple - ${_.ripple.toFixed(3)});
    outColor = vec4(relit(texture(uPhoto, at).rgb, brighter), 1.0);
  }
`,De=`#version 300 es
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
`,Ce=`#version 300 es
  precision mediump float;
  uniform sampler2D uFish;
  uniform float uBlend, uOpacity;
  in vec2 vNow, vNext;
  out vec4 outColor;

  void main() {
    outColor = mix(texture(uFish, vNow), texture(uFish, vNext), uBlend) * uOpacity;
  }
`,G=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],$=(e,o)=>e.map((n,r)=>n-o[r]),H=(e,o)=>e.map(n=>n*o),le=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],pe=e=>H(e,1/Math.hypot(...e));function me(e,o,n){let r=e.createProgram();for(let[a,i]of[[e.VERTEX_SHADER,o],[e.FRAGMENT_SHADER,n]]){let p=e.createShader(a);e.shaderSource(p,i),e.compileShader(p),e.attachShader(r,p)}e.linkProgram(r);let t={};for(let a=0;a<e.getProgramParameter(r,e.ACTIVE_UNIFORMS);a++){let{name:i}=e.getActiveUniform(r,a);t[i]=e.getUniformLocation(r,i)}return{program:r,uniforms:t}}async function k(e,o="none"){let n=await fetch(e);if(!n.ok)throw new Error(`${e}: ${n.status}`);return createImageBitmap(await n.blob(),{premultiplyAlpha:o})}function W(e,o,n){e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n.close()}var F=Object.freeze({photo:0,maps:1,fish:2});function Ge(e){let o=e(),n=1/60,r=0;return()=>{let t=e(),a=t-o;return o=t,r=a>Ne?0:r+Math.max(0,a-n*Oe),r=Math.max(0,r-a*Pe),n+=(Math.min(a,n*2)-n)*.1,t-r}}function $e(e,{base:o,startedAt:n,screen:r}){let t=e.getContext("webgl2",{antialias:!1,depth:!1});if(!t)throw new Error("no WebGL 2 here");let{search:a}=new URL(import.meta.url),i=s=>new URL(`assets/${s}.webp${a}`,o),p=me(t,Ue,ze),T=me(t,De,Ce);t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let u=null,f=null,E=1/0,v=!1,x=()=>(performance.timeOrigin+performance.now()-n)/1e3,de=Ge(x),y=()=>r.width/r.height;async function ve(){let s=R(y());if(s===u)return;let h=await Promise.all([k(i(`tank-${s}`)),k(i(`maps-${s}`))]);if(v||s!==R(y()))return;W(t,F.photo,h[0]),W(t,F.maps,h[1]);let{position:l,target:c}=g[s],m=pe($(c,l)),d=pe(le(m,[0,1,0]));f={position:l,forward:m,right:d,up:le(d,m)},u=s}function xe(s,h){let{program:l,uniforms:c}=p,{slope:m,aspect:d}=g[u];t.useProgram(l),t.uniform1i(c.uPhoto,F.photo),t.uniform1i(c.uMaps,F.maps),t.uniform2f(c.uCrop,h*y()/(m*d),h/m),t.uniform2f(c.uDepths,...ie[u]),t.uniform3f(c.uEye,...f.position),t.uniform3f(c.uForward,...f.forward),t.uniform3f(c.uRight,...H(f.right,m*d)),t.uniform3f(c.uUp,...H(f.up,m)),t.uniform1f(c.uTime,s),t.uniform1f(c.uFlow,Z.flow),t.disable(t.BLEND),t.drawArrays(t.TRIANGLES,0,3)}function X(s,h){let l=$(oe(s,f.position,C[0]),f.position),c=G(l,f.forward)*h;return[G(l,f.right)/(c*y()),G(l,f.up)/c]}function we(s,h){let{program:l,uniforms:c}=T,{frames:m,columns:d,rows:Te,seconds:ge,species:Fe}=he;t.useProgram(l),t.uniform1i(c.uFish,F.fish),t.uniform2f(c.uSheet,d,Te),t.uniform1f(c.uOpacity,Math.min((s-E)/be,1)),t.enable(t.BLEND),fe.forEach((N,Ee)=>{let{x:q,y:V,z:K,heading:ye}=ue(N,s),b=Fe[N.species],Y=N.length*b.width/2,J=X([q,V,K],h),Me=X([q+Y,V+Y*b.height,K],h);t.uniform4f(c.uPlace,...J,...$(Me,J));let M=(s/ge+Ee*.37)*m,A=_e=>b.first+Math.floor(_e)%m;t.uniform4f(c.uFrames,A(M)%d,Math.floor(A(M)/d),A(M+1)%d,Math.floor(A(M+1)/d)),t.uniform1f(c.uBlend,M%1),t.uniform1f(c.uHeading,ye),t.drawArrays(t.TRIANGLE_STRIP,0,4)})}function j(){if(v)return;requestAnimationFrame(j);let s=de();if(!u)return;let{slope:h}=ee(y(),u);xe(s,h),s>E&&we(s,h)}function B(s){r=s;let h=Math.min(r.pixelRatio,Se);e.width=Math.round(r.width*h),e.height=Math.round(r.height*h),t.viewport(0,0,e.width,e.height),ve().catch(l=>console.warn("reef-tank: no opening picture",l))}return B(r),k(i("fish"),"premultiply").then(s=>{v||(W(t,F.fish,s),E=x())},s=>console.warn("reef-tank: no fish in the opening picture",s)),requestAnimationFrame(j),{resize:B,stop(){v=!0}}}if(typeof document>"u"){let e=null;self.onmessage=({data:{canvas:o,...n}})=>{e?e.resize(n.screen):e=$e(o,n)}}export{$e as openPicture};
