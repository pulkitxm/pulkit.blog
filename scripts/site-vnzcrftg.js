import{e,t}from"./site-1g38jfd9.js";var D=`#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,I=`#version 300 es
precision highp float;
uniform sampler2D before, after;
uniform vec4 place, window, soft;
uniform vec2 shown, pan;
uniform float tall, ratio, pitch, turned, time;
out vec4 color;

float hash(vec2 cell) {
  uvec2 seed = uvec2(ivec2(floor(cell))) * uvec2(1597334673u, 3812015801u);
  uint mixed = (seed.x ^ seed.y) * 1597334673u;
  mixed ^= mixed >> 15;
  mixed *= 2246822519u;
  return float(mixed >> 8) / 16777216.0;
}

float cloud(vec2 at) {
  vec2 cell = floor(at), part = fract(at);
  part = part * part * (3.0 - 2.0 * part);
  return mix(
    mix(hash(cell), hash(cell + vec2(1, 0)), part.x),
    mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), part.x),
    part.y
  );
}

void main() {
  vec2 at = vec2(gl_FragCoord.x, tall - gl_FragCoord.y) / ratio;
  vec2 middle = (floor(at / pitch) + 0.5) * pitch;
  vec2 spot = (middle - place.xy) / place.zw;
  color = vec4(0.0);
  if (min(spot.x, spot.y) < 0.0 || max(spot.x, spot.y) > 1.0) return;
  if (middle.x < window.x || middle.y < window.y || middle.x > window.z || middle.y > window.w) return;
  vec2 near = clamp((middle - window.xy) / soft.xy, 0.0, 1.0);
  vec2 far = clamp((window.zw - middle) / soft.zw, 0.0, 1.0);
  float inner = min(near.x, far.x) * min(near.y, far.y);
  float seed = hash(middle / pitch + 0.5);
  float drift = cloud(middle / 90.0 + time * 0.12) * 0.6 + cloud(middle / 34.0 - time * 0.1) * 0.4;
  float ripe = clamp(inner * 1.75 - 0.5 * (1.0 - inner) * drift - 0.06 * seed, 0.0, 1.0);
  float turn = clamp(turned * 2.0 - (spot.x * 0.55 + seed * 0.2 + drift * 0.25), 0.0, 1.0);
  float shut = smoothstep(0.0, 0.42, turn) * (1.0 - smoothstep(0.58, 1.0, turn));
  ripe *= mix(1.0, 0.3, shut);
  bool old = turn < 0.5;
  ripe *= smoothstep(0.0, 1.0, (old ? shown.x : shown.y) * 2.4 - seed * 0.5 - drift * 0.6 - 0.1);
  vec2 shift = vec2(0.0, old ? pan.x : pan.y);
  vec2 fine = (at - place.xy) / place.zw + shift;
  spot += shift;
  float level = log2(pitch * float(textureSize(before, 0).x) / place.z) - 0.3;
  vec3 mean = old ? textureLod(before, spot, level).rgb : textureLod(after, spot, level).rgb;
  vec3 sharp = old ? texture(before, fine).rgb : texture(after, fine).rgb;
  float light = max(mean.r, max(mean.g, mean.b));
  float whole = smoothstep(0.55, 0.95, ripe);
  float radius = mix((0.1 + 0.4 * sqrt(light)) * smoothstep(0.0, 0.5, ripe), 0.76, whole);
  float edge = 1.0 / (pitch * ratio);
  float inside = clamp((radius - length(fract(at / pitch) - 0.5)) / edge + 0.5, 0.0, 1.0);
  inside *= step(0.004, ripe);
  color = vec4(min(mix(mean * 1.12, sharp, whole), 1.0) * inside, inside);
}`,X=["before","after","place","window","soft","tall","ratio","pitch","shown","pan","turned","time"];function G(n){let r=n.createProgram();for(let[s,f]of[[n.VERTEX_SHADER,D],[n.FRAGMENT_SHADER,I]]){let i=n.createShader(s);if(i)n.shaderSource(i,f),n.compileShader(i),n.attachShader(r,i)}return n.linkProgram(r),r}function C(n,r){if(!n.getProgramParameter(r,n.LINK_STATUS))throw Error(n.getProgramInfoLog(r)??"The picture shader did not link");n.useProgram(r);let s=Object.fromEntries(X.map((f)=>[f,n.getUniformLocation(r,f)]));return n.uniform1i(s.before??null,0),n.uniform1i(s.after??null,1),s}function d(n){let r=n.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0});if(!r)return;n.addEventListener("webglcontextlost",()=>{document.documentElement.classList.add("no-dots")});let s=r.getExtension("KHR_parallel_shader_compile"),f=G(r);r.bindVertexArray(r.createVertexArray());let i,m=new Map,v=new Map,b=new Map,_=(a,o)=>{r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,a),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,o),r.generateMipmap(r.TEXTURE_2D)},P=async(a)=>{m.set(a,void 0);let o=new Image;o.src=a,await o.decode();let p=r.createTexture();_(p,o),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),m.set(a,p)},L=({picture:a,shown:o},p)=>{if(!m.get(a))return 0;let T=document.documentElement.classList.contains("carried"),l=e||T||o===0?1:t((v.get(a)??0)+p/1700);return v.set(a,l),l*o};return{ready:(a)=>i!==void 0&&m.get(a)!==void 0,film(a,o){b.set(a,{video:o,seen:0})},show(a,o,p,T){let{before:u,after:l,turned:S}=a??{};for(let c of[u,l])if(c&&!m.has(c.picture))P(c.picture).catch(()=>{return});if(!i){if(s&&!r.getProgramParameter(f,s.COMPLETION_STATUS_KHR))return!0;i=C(r,f)}let A=u===l?p/2:p,E=[u,l].map((c)=>c?L(c,A):0),h=b.get(l?.picture??""),x=m.get(l?.picture??"");if(h&&x&&h.video.readyState>1&&h.video.currentTime!==h.seen)h.seen=h.video.currentTime,_(x,h.video);let w=m.get(u?.picture??"")??x,g=Math.min(2,devicePixelRatio||1),{clientWidth:U,clientHeight:M}=n,[R,y]=[Math.round(U*g),Math.round(M*g)];if(n.width!==R||n.height!==y)[n.width,n.height]=[R,y];if(r.clear(r.COLOR_BUFFER_BIT),!(u&&l&&w&&o)||Math.max(...E)===0)return[u,l].some((c)=>c&&c.shown>0);return r.viewport(0,0,n.width,n.height),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,w),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,x??w),r.uniform4f(i.place??null,...o.place),r.uniform4f(i.window??null,...o.window),r.uniform4f(i.soft??null,...o.soft),r.uniform1f(i.tall??null,n.height),r.uniform1f(i.ratio??null,g),r.uniform1f(i.pitch??null,o.pitch),r.uniform2f(i.shown??null,E[0]??0,E[1]??0),r.uniform2f(i.pan??null,u.pan,l.pan),r.uniform1f(i.turned??null,S??1),r.uniform1f(i.time??null,e?0:T/1000),r.drawArrays(r.TRIANGLES,0,3),!(e&&w&&x)}}}
export{d};
