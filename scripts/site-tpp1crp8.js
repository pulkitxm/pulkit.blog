import{e,t}from"./site-1g38jfd9.js";var D=`#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`,M=`#version 300 es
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
}`,I=["before","after","place","window","soft","tall","ratio","pitch","shown","pan","turned","time"];function X(o){let r=o.createProgram();for(let[h,a]of[[o.VERTEX_SHADER,D],[o.FRAGMENT_SHADER,M]]){let l=o.createShader(h);if(l)o.shaderSource(l,a),o.compileShader(l),o.attachShader(r,l)}if(o.linkProgram(r),!o.getProgramParameter(r,o.LINK_STATUS))throw Error(o.getProgramInfoLog(r)??"The picture shader did not link");return r}function d(o){let r=o.getContext("webgl2",{antialias:!1,premultipliedAlpha:!0});if(!r)return;o.addEventListener("webglcontextlost",()=>{document.documentElement.classList.add("no-dots")});let h=X(r);r.useProgram(h),r.bindVertexArray(r.createVertexArray());let a=Object.fromEntries(I.map((n)=>[n,r.getUniformLocation(h,n)]));r.uniform1i(a.before??null,0),r.uniform1i(a.after??null,1);let l=new Map,E=new Map,v=new Map,b=(n,i)=>{r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,n),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,i),r.generateMipmap(r.TEXTURE_2D)},y=async(n)=>{l.set(n,void 0);let i=new Image;i.src=n,await i.decode();let s=r.createTexture();b(s,i),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),l.set(n,s)},P=({picture:n,shown:i},s)=>{if(!l.has(n))y(n).catch(()=>{return});if(!l.get(n))return 0;let w=document.documentElement.classList.contains("carried"),c=e||w||i===0?1:t((E.get(n)??0)+s/1700);return E.set(n,c),c*i};return{ready:(n)=>l.get(n)!==void 0,film(n,i){v.set(n,{video:i,seen:0})},show(n,i,s,w){let{before:u,after:c,turned:L}=n??{},S=u===c?s/2:s,T=[u,c].map((p)=>p?P(p,S):0),m=v.get(c?.picture??""),f=l.get(c?.picture??"");if(m&&f&&m.video.readyState>1&&m.video.currentTime!==m.seen)m.seen=m.video.currentTime,b(f,m.video);let x=l.get(u?.picture??"")??f,g=Math.min(2,devicePixelRatio||1),{clientWidth:A,clientHeight:U}=o,[_,R]=[Math.round(A*g),Math.round(U*g)];if(o.width!==_||o.height!==R)[o.width,o.height]=[_,R];if(r.clear(r.COLOR_BUFFER_BIT),!(u&&c&&x&&i)||Math.max(...T)===0)return[u,c].some((p)=>p&&p.shown>0);return r.viewport(0,0,o.width,o.height),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,x),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,f??x),r.uniform4f(a.place??null,...i.place),r.uniform4f(a.window??null,...i.window),r.uniform4f(a.soft??null,...i.soft),r.uniform1f(a.tall??null,o.height),r.uniform1f(a.ratio??null,g),r.uniform1f(a.pitch??null,i.pitch),r.uniform2f(a.shown??null,T[0]??0,T[1]??0),r.uniform2f(a.pan??null,u.pan,c.pan),r.uniform1f(a.turned??null,L??1),r.uniform1f(a.time??null,e?0:w/1000),r.drawArrays(r.TRIANGLES,0,3),!(e&&x&&f)}}}
export{d};
