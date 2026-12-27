var te=(e)=>e<=0.04045?e/12.92:Math.pow((e+0.055)/1.055,2.4),ae=(e)=>e<=0.0031308?e*12.92:1.055*Math.pow(e,0.4166666666666667)-0.055,Ie=(e,a,t)=>{let o=0.4122214708*e+0.5363325363*a+0.0514459929*t,r=0.2119034982*e+0.6806995451*a+0.1073969566*t,n=0.0883024619*e+0.2817188376*a+0.6299787005*t,i=Math.cbrt(o),s=Math.cbrt(r),h=Math.cbrt(n);return[0.2104542553*i+0.793617785*s-0.0040720468*h,1.9779984951*i-2.428592205*s+0.4505937099*h,0.0259040371*i+0.7827717662*s-0.808675766*h]},xe=(e,a,t)=>{let o=e+0.3963377774*a+0.2158037573*t,r=e-0.1055613458*a-0.0638541728*t,n=e-0.0894841775*a-1.291485548*t,i=o*o*o,s=r*r*r,h=n*n*n;return[4.0767416621*i-3.3077115913*s+0.2309699292*h,-1.2684380046*i+2.6097574011*s-0.3413193965*h,-0.0041960863*i-0.7034186147*s+1.707614701*h]},X=(e)=>{let[a,t,o]=Ie(te(e[0]),te(e[1]),te(e[2]));return{L:a,C:Math.sqrt(t*t+o*o),H:Math.atan2(o,t)}},q=({L:e,C:a,H:t})=>{let o=a*Math.cos(t),r=a*Math.sin(t),[n,i,s]=xe(e,o,r),h=(u)=>Math.max(0,Math.min(1,u));return[h(ae(n)),h(ae(i)),h(ae(s))]},pe=({L:e,C:a,H:t})=>xe(e,a*Math.cos(t),a*Math.sin(t)).every((r)=>r>=-0.0001&&r<=1.0001),B=(e)=>{let a=parseInt(e.replace("#",""),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]},De=(e,a,t)=>{let o=a-e;if(o>Math.PI)o-=2*Math.PI;if(o<-Math.PI)o+=2*Math.PI;return e+o*t},Le=(e,a,t)=>{let r=e.C<0.0001?a.H:e.H,n=a.C<0.0001?e.H:a.H;return{L:e.L+(a.L-e.L)*t,C:e.C+(a.C-e.C)*t,H:De(r,n,t)}};function se(e,a){if(e.length===0)return[];if(e.length===1){let r=q(e[0]);return Array.from({length:a},()=>r)}let t=[],o=e.length;for(let r=0;r<a;r++){let i=r/(a-1)*(o-1),s=Math.min(o-2,Math.floor(i)),h=i-s;t.push(q(Le(e[s],e[s+1],h)))}return t}var re=(e)=>Math.max(0,Math.min(1,e));function Ve(e){return e.split("/")[0].trim().split(/[\s,]+/).filter(Boolean)}function F(e,a=1){if(e===void 0||e==="none")return 0;let t=parseFloat(e);if(!Number.isFinite(t))return NaN;return e.endsWith("%")?t/100*a:t}function me(e){if(e===void 0||e==="none")return 0;let a=parseFloat(e);if(e.endsWith("rad"))return a*180/Math.PI;if(e.endsWith("grad"))return a*0.9;if(e.endsWith("turn"))return a*360;return a}function ke(e,a,t){let o=(i)=>(i+e/30)%12,r=a*Math.min(t,1-t),n=(i)=>t-r*Math.max(-1,Math.min(o(i)-3,9-o(i),1));return[n(0),n(8),n(4)]}function Ne(e){let a=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(e);if(a){let i=a[1];if(i.length<=4)i=[...i].map((s)=>s+s).join("");return B(i.slice(0,6))}let t=/^([a-z]+)\((.*)\)$/i.exec(e);if(!t)return null;let o=t[1].toLowerCase(),r=Ve(t[2]),n=null;if(o==="rgb"||o==="rgba")n=[F(r[0],255)/255,F(r[1],255)/255,F(r[2],255)/255];else if(o==="hsl"||o==="hsla")n=ke((me(r[0])%360+360)%360,re(F(r[1],100)/100),re(F(r[2],100)/100));else if(o==="oklch")n=q({L:F(r[0]),C:F(r[1],0.4),H:me(r[2])*Math.PI/180});else if(o==="oklab"){let i=F(r[0]),s=F(r[1],0.4),h=F(r[2],0.4);n=q({L:i,C:Math.hypot(s,h),H:Math.atan2(h,s)})}if(!n||n.some((i)=>!Number.isFinite(i)))return null;return n.map(re)}var C;function Oe(e){if(typeof document>"u")return null;if(C===void 0){let r=document.createElement("canvas");r.width=r.height=1;try{C=r.getContext("2d",{willReadFrequently:!0})}catch{C=null}}if(!C)return null;if(C.fillStyle="#010203",C.fillStyle=e,C.fillStyle==="#010203"&&e.toLowerCase()!=="#010203")return null;C.clearRect(0,0,1,1),C.fillRect(0,0,1,1);let[a,t,o]=C.getImageData(0,0,1,1).data;return[a/255,t/255,o/255]}function ne(e,a,t=0){let o=e.trim();if(!o||t>8)return null;let r=/^var\(\s*(--[\w-]+)\s*(?:,\s*([\s\S]*))?\)$/.exec(o);if(r){if(typeof document>"u")return null;let n=getComputedStyle(a??document.documentElement).getPropertyValue(r[1]).trim();if(n)return ne(n,a,t+1);return r[2]?ne(r[2],a,t+1):null}return Ne(o)??Oe(o)}var oe={red:"#FF3D7F",orange:"#FF7A1A",yellow:"#FFD600",green:"#C2FF3D",mint:"#00FFA8",teal:"#00E5D6",cyan:"#1FC8FF",blue:"#2E70FF",indigo:"#7B4FFF",purple:"#D33CFF",pink:"#FF3DC0",brown:"#D8A87B"};var Je=Object.fromEntries(Object.entries(oe).map(([e,a])=>[e,X(B(a))]));function He(e,a){let t=(n)=>n[0][0]*(n[1][1]*n[2][2]-n[1][2]*n[2][1])-n[0][1]*(n[1][0]*n[2][2]-n[1][2]*n[2][0])+n[0][2]*(n[1][0]*n[2][1]-n[1][1]*n[2][0]),o=t(e);if(Math.abs(o)<0.000000001)return null;let r=(n)=>e.map((i,s)=>i.map((h,u)=>u===n?a[s]:h));return[t(r(0))/o,t(r(1))/o,t(r(2))/o]}function ie(e){let a=e.length,t=0.5,o=e.map((f,d)=>d/(a-1)),r=o.map((f)=>Math.cos(2*Math.PI*0.5*f)),n=o.map((f)=>Math.sin(2*Math.PI*0.5*f)),i=r.reduce((f,d)=>f+d,0),s=n.reduce((f,d)=>f+d,0),h=r.reduce((f,d)=>f+d*d,0),u=n.reduce((f,d)=>f+d*d,0),p=r.reduce((f,d,P)=>f+d*n[P],0),g=[[a,i,s],[i,h,p],[s,p,u]],v=(f)=>{let d=e.map((_)=>_[f]),P=d.reduce((_,D)=>_+D,0),E=d.reduce((_,D,H)=>_+D*r[H],0),I=d.reduce((_,D,H)=>_+D*n[H],0),R=He(g,[P,E,I]);if(!R)return{a:P/a,b:0,d:0};let[M,x,y]=R,O=Math.sqrt(x*x+y*y),V=(Math.atan2(-y,x)/(2*Math.PI)+1)%1;return{a:M,b:O,d:V}},T=v(0),b=v(1),S=v(2);return{a:[T.a,b.a,S.a],b:[T.b,b.b,S.b],c:[0.5,0.5,0.5],d:[T.d,b.d,S.d]}}var We=(e,a)=>{let t=se([X(B(e)),X(B(a))],17);return t[0]=B(e),t[t.length-1]=B(a),ie(t)};function N(e){if(e.length===0)return We(oe.indigo,oe.cyan);if(e.length===1)return{a:B(e[0]),b:[0,0,0],c:[1,1,1],d:[0,0,0]};let a=e.map((o)=>X(B(o))),t=se(a,17);return ie(t)}var Y={spectrum:{a:[0.74,0.72,0.76],b:[0.5,0.52,0.48],c:[1,1,1],d:[0.92,0.25,0.58]},prism:N(["#00C0E8","#6155F5","#CB30E0"]),berry:N(["#FF2D55","#CB30E0"]),lagoon:N(["#0088FF","#00C0E8","#34C759"]),citrus:N(["#34C759","#FFCC00","#FF8D28"]),azure:N(["#00C0E8","#0088FF","#6155F5"]),ember:N(["#FFCC00","#FF8D28","#FF2D55"])},Ge=0.65,ge=30*Math.PI/180;function ve(e){let a=Math.min(1,Math.max(Ge,e.L)),t={...e,L:a,C:e.L>0?e.C*Math.max(1,a/e.L):e.C};if(pe(t))return t;let o=0,r=t.C;for(let n=0;n<16;n++){let i=(o+r)/2;if(pe({...t,C:i}))o=i;else r=i}return{...t,C:o}}function Xe(e,a){let t=Array.isArray(e)?e:[e],o=[];for(let n of t){let i=ne(n,a);if(i)o.push(i);else if(typeof document<"u")console.warn(`[glimm] "${n}" isn't a colour glimm can read; leaving it out of the palette`)}if(!o.length)return null;let r=o.map((n)=>ve(X(n)));if(r.length===1){let[n]=r;r=n.C<0.02?[n,n]:[-ge,0,ge].map((i)=>ve({...n,H:n.H+i}))}return ie(se(r,17))}function Te(e,a){if(!e)return Y.spectrum;if(typeof e==="string"&&Object.prototype.hasOwnProperty.call(Y,e))return Y[e];if(typeof e==="string"||Array.isArray(e))return Xe(e,a)??Y.spectrum;return e}var ze=`
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`,je=`
precision mediump float;
uniform vec2 uRes;
uniform float uFeather; // device px faded at the canvas edges, 0 = off
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
uniform float uBandTight;
uniform float uPosStart;
uniform float uPosEnd;
uniform float uHueShift;
uniform vec2  uDirV;     // the band's travel, a unit vector in device px (y up)
uniform vec2  uPerpV;    // across the travel, a unit vector in device px (y up)
uniform vec2  uAxisRange;  // min projection of the canvas on uDirV, and its length
uniform vec2  uCrossRange; // the same across it
uniform float uVertical;   // 1 when the travel is mostly up or down (for the hue only)
uniform float uWaveAmount;   // 0..2, multiplies edge wave displacement
uniform float uRippleAmount; // 0..2, multiplies vertical ripple intensity
uniform float uWaveSpeed;    // 0..3, multiplies all time-based motion
uniform float uBrightness;   // 0..1.5, scales the band's RGB before composite
uniform float uSwellAmount;  // 0..1, depth/iridescence intensity. 0 = flat band.
uniform float uCurve;        // how far the band's ends trail its middle, in travel-axis UV
uniform float uSpan;         // 0..1, share of the cross axis the band covers, centred
uniform float uCenter;       // where the curve and span centre on the cross axis, in UV
uniform vec3 uPalA;
uniform vec3 uPalB;
uniform vec3 uPalC;
uniform vec3 uPalD;

#define PI 3.14159265359

vec3 pal(in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d) {
  return a + b * cos(2.0 * PI * (c * t + d));
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  // Along the travel (0 where the band enters, 1 where it leaves) and across
  // it. Any direction, so a band can run from a corner as well as an edge.
  float axis  = (dot(gl_FragCoord.xy, uDirV) - uAxisRange.x) / uAxisRange.y;
  float cross = (dot(gl_FragCoord.xy, uPerpV) - uCrossRange.x) / uCrossRange.y;
  // The colours run along the screen's own axes, as they always have
  float hueAxis = mix(uv.x, uv.y, uVertical);

  float pos = uPosStart + uProgress * (uPosEnd - uPosStart);

  float tw = uTime * uWaveSpeed;

  // One shallow bend keeps the silhouette organic without reading as a
  // wave. It moves less than 0.5% of the viewport and drifts slowly enough
  // to feel shaped rather than animated; richer motion stays inside the
  // foil texture below instead of distorting the band's sides.
  float waveX = sin(cross * 4.2 + tw * 0.08 + 0.3) * 0.004;
  waveX *= uWaveAmount;

  // Curve: the ends trail the middle on a parabola, reaching uCurve at the
  // edges of the span. Span: the band covers only the middle of the cross
  // axis and fades out towards its ends.
  float c = (cross - uCenter) / max(0.5 * uSpan, 0.001);
  float cc = clamp(c, -1.0, 1.0);
  float lag = uCurve * cc * cc;
  float spanMask = uSpan >= 1.0 ? 1.0 : 1.0 - smoothstep(0.45, 1.0, abs(c));

  float d = (axis - pos) - waveX + lag;
  // Measured square to the band, not along its run: a curved band's slanted
  // ends would otherwise come out thinner than its middle, which then reads
  // as a bump of colour
  float bend = 2.0 * uCurve * cc / max(0.5 * uSpan, 0.001) * step(abs(c), 1.0) * uAxisRange.y / uCrossRange.y;
  d /= sqrt(1.0 + bend * bend);
  float band = exp(-d * d * uBandTight);

  // Analytic slope of the band's pseudo-elevation map along the travel
  // axis only. We deliberately ignore the cross-axis chain-rule term
  // (∂waveX/∂cross) — letting the high-frequency edge wobble leak into
  // the normal made iridescence shimmer at the wave's frequency, which
  // read as "too wavy". Keeping the cross slope at zero gives a clean
  // left→right hue sweep that matches the iOS name-drop feel.
  float dhDaxis = -2.0 * d * uBandTight * band;
  vec2 slope = dhDaxis * uDirV;

  // Synthesised surface normal. The 0.18 gain controls perceived
  // height — higher = steeper flanks, more dramatic iridescent shift.
  vec3 N = normalize(vec3(-slope.x * 0.18, slope.y * 0.18, 1.0));

  // Keep a short, faint wake behind the crest, in the travel direction.
  // The old saturating trail tinted the entire revealed page until fade-out.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind)
              * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;

  float midpointFocus = 4.0 * uProgress * (1.0 - uProgress);
  float halo = exp(-d * d * 2.5) * 0.05 * midpointFocus;
  float intensity = max(band, trail) * spanMask;
  intensity = clamp(intensity + halo * (1.0 - band), 0.0, 1.0);

  // Keep the crest continuous to the viewport edges. A vertical fade here
  // exposes the hard snapshot boundary at the top and bottom of a wipe.
  float vfade = 1.0;

  // Hue rotates with the synthesised normal — the trick that reads as
  // iOS-name-drop iridescence — but on a deliberately gentle scale so
  // the foil shift looks calm, not strobing.
  // Ripple changes the foil texture, not the edge geometry. Keeping those
  // responsibilities separate lets the band stay calm while its colour
  // still feels alive.
  float ripple = sin(cross * 12.0 + hueAxis * 3.0 + tw * 0.40)
               * 0.015 * uRippleAmount;
  float t = N.x * 0.12 + N.y * 0.08
          + hueAxis * 0.90 + cross * 0.16
          + ripple + uHueShift + uTime * 0.04;
  // Low-pass the cosine palette across neighbouring samples. This keeps
  // adjacent hues flowing into one another instead of forming hard colour
  // lanes when the surface normal changes around the crest.
  vec3 col = pal(t, uPalA, uPalB, uPalC, uPalD) * 0.50
           + pal(t - 0.18, uPalA, uPalB, uPalC, uPalD) * 0.25
           + pal(t + 0.18, uPalA, uPalB, uPalC, uPalD) * 0.25;
  col *= uBrightness;

  // Fixed key light + camera looking down +z. View-independent because
  // there's no real camera; this gives a stable highlight that travels
  // across the crest as the band moves, instead of one that wobbles with
  // viewport size.
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 L = normalize(vec3(0.35, 0.55, 0.9));
  vec3 H = normalize(L + V);
  float NdotH = clamp(dot(N, H), 0.0, 1.0);
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - NdotV, 3.0);
  float spec    = pow(NdotH, 80.0);

  // Edge fade: as the band's traversal progress nears 0 or 1 (entering or
  // exiting the screen) the band reads at 20% alpha; at midpoint it's at
  // 100%. Softens the band's appearance/disappearance so it doesn't pop
  // into existence at full strength.
  float entryFade = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));

  // Body — palette colour where the band has presence. Premultiplied.
  float bodyA = intensity * vfade * uAlpha * entryFade;
  vec3  bodyPM = col * bodyA;

  // Highlights are emissive — they add light without occluding the page,
  // gated to the band's body so they only fire on the crest, not the wake.
  float highMask = band * spanMask * vfade * uAlpha * entryFade * uSwellAmount;
  vec3  highEmit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * highMask;
  float highA    = (fresnel * 0.4 + spec * 0.9) * highMask;

  // Fade to nothing at the canvas edges, so a sweep inside a container has

  // no hard border. Off (0) when the canvas fills the viewport.

  vec2 edgeDist = min(gl_FragCoord.xy, uRes - gl_FragCoord.xy);

  float edgeFade = uFeather > 0.0 ? smoothstep(0.0, uFeather, min(edgeDist.x, edgeDist.y)) : 1.0;

  gl_FragColor = vec4(bodyPM + highEmit, min(bodyA + highA, 1.0)) * edgeFade;
}
`;function le(e,a=[0.5,0.5],t=1,o=1){switch(e){case"ltr":return[1,0];case"rtl":return[-1,0];case"ttb":return[0,1];case"btt":return[0,-1]}let r=(0.5-a[0])*t,n=(0.5-a[1])*o,i=Math.hypot(r,n);return i<0.000001?[1,0]:[r/i,n/i]}function ue(e,a,t){let o=[[0,0],[a,0],[0,t],[a,t]],r=[-e[1],e[0]];if(r[0]<-0.000000001||Math.abs(r[0])<=0.000000001&&r[1]<0)r=[-r[0],-r[1]];let n=o.map(([s,h])=>s*e[0]+h*e[1]),i=o.map(([s,h])=>s*r[0]+h*r[1]);return{dir:[e[0],e[1]],perp:r,axisMin:Math.min(...n),L:Math.max(0.000001,Math.max(...n)-Math.min(...n)),crossMin:Math.min(...i),A:Math.max(0.000001,Math.max(...i)-Math.min(...i)),angle:Math.atan2(e[0],-e[1])*180/Math.PI}}var we=(e)=>Math.max(0.2,Math.sqrt(4.6/Math.max(0.1,e)));function be(e,a,t){return{start:-(t?we(e):0.2),end:1+we(e)+Math.max(0,a)}}function Pe(e={}){if(typeof window>"u")return null;let a=e.canvas??document.createElement("canvas"),t=a.getContext("webgl",{alpha:!0,antialias:!1,premultipliedAlpha:!0});if(!t)return null;let o=(c,A)=>{let m=t.createShader(c);if(!m)return null;if(t.shaderSource(m,A),t.compileShader(m),!t.getShaderParameter(m,t.COMPILE_STATUS))return console.error("[glimm] shader compile error:",t.getShaderInfoLog(m)),t.deleteShader(m),null;return m},r=o(t.VERTEX_SHADER,ze);if(!r)return null;let n=o(t.FRAGMENT_SHADER,je);if(!n)return t.deleteShader(r),null;let i=t.createProgram();if(!i)return t.deleteShader(r),t.deleteShader(n),null;if(t.attachShader(i,r),t.attachShader(i,n),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))return console.error("[glimm] shader link error:",t.getProgramInfoLog(i)),t.deleteProgram(i),t.deleteShader(r),t.deleteShader(n),null;t.useProgram(i);let s=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);let h=t.getAttribLocation(i,"a");t.enableVertexAttribArray(h),t.vertexAttribPointer(h,2,t.FLOAT,!1,0,0);let u=(c)=>t.getUniformLocation(i,c),p=u("uRes"),g=u("uFeather"),v=u("uTime"),T=u("uProgress"),b=u("uAlpha"),S=u("uBandTight"),f=u("uPosStart"),d=u("uPosEnd"),P=u("uHueShift"),E=u("uDirV"),I=u("uPerpV"),R=u("uAxisRange"),M=u("uCrossRange"),x=u("uVertical"),y=u("uWaveAmount"),O=u("uRippleAmount"),V=u("uWaveSpeed"),_=u("uBrightness"),D=u("uSwellAmount"),H=u("uCurve"),Ee=u("uSpan"),Re=u("uCenter"),Me=u("uPalA"),Fe=u("uPalB"),Ce=u("uPalC"),_e=u("uPalD");t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let w=(c,A,m)=>Math.max(A,Math.min(m,c)),l={progress:0,alpha:0,palette:e.palette??Te(void 0),bandTight:w(e.bandTight??14,0.1,200),direction:e.direction??"ltr",origin:e.origin??[0.5,0.5],waveAmount:w(e.waveAmount??0,0,2),rippleAmount:w(e.rippleAmount??1,0,2),waveSpeed:w(e.waveSpeed??1,0,3),brightness:w(e.brightness??1,0,1.5),swellAmount:w(e.swellAmount??0.55,0,1),curve:e.curve??0,span:w(e.span??1,0.05,1),center:e.center??0.5},Ue=Math.random()*0.4,Q=e.feather??"auto",J=0,ee=!1,ce=()=>{let c=Math.min(window.devicePixelRatio||1,2),A=a.getBoundingClientRect(),m=A.width>=window.innerWidth-1&&A.height>=window.innerHeight-1;if(ee=!m,Q==="auto")J=m?0:Math.min(24,0.15*Math.min(A.width,A.height))*c;else J=Math.max(0,Q)*c},he=()=>{ce();let c=Math.min(window.devicePixelRatio||1,2),A=a.getBoundingClientRect(),m=Math.max(1,Math.round(A.width*c)),k=Math.max(1,Math.round(A.height*c));if(a.width!==m||a.height!==k)a.width=m,a.height=k,t.viewport(0,0,m,k)};he();let de=new ResizeObserver(he);de.observe(a);let Be=performance.now(),L=0,z=!1,fe=()=>{if(L=0,z||l.alpha===0)return;let c=(performance.now()-Be)/1000,A=be(l.bandTight,l.curve,ee),{width:m,height:k}=a,j=le(l.direction,l.origin,m,k),U=ue([j[0],-j[1]],m,k);t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.uniform2f(p,a.width,a.height),t.uniform1f(g,J),t.uniform1f(v,c),t.uniform1f(T,l.progress),t.uniform1f(b,l.alpha),t.uniform1f(S,l.bandTight),t.uniform1f(f,A.start),t.uniform1f(d,A.end),t.uniform2f(E,U.dir[0],U.dir[1]),t.uniform2f(I,U.perp[0],U.perp[1]),t.uniform2f(R,U.axisMin,U.L),t.uniform2f(M,U.crossMin,U.A),t.uniform1f(x,Math.abs(j[1])>Math.abs(j[0])?1:0),t.uniform1f(y,l.waveAmount),t.uniform1f(O,l.rippleAmount),t.uniform1f(V,l.waveSpeed),t.uniform1f(_,l.brightness),t.uniform1f(D,l.swellAmount),t.uniform1f(H,l.curve),t.uniform1f(Ee,l.span),t.uniform1f(Re,l.center),t.uniform1f(P,Ue),t.uniform3f(Me,l.palette.a[0],l.palette.a[1],l.palette.a[2]),t.uniform3f(Fe,l.palette.b[0],l.palette.b[1],l.palette.b[2]),t.uniform3f(Ce,l.palette.c[0],l.palette.c[1],l.palette.c[2]),t.uniform3f(_e,l.palette.d[0],l.palette.d[1],l.palette.d[2]),t.drawArrays(t.TRIANGLE_STRIP,0,4),L=requestAnimationFrame(fe)};return{canvas:a,setProgress:(c)=>{l.progress=w(c,0,1)},setAlpha:(c)=>{if(z)return;if(l.alpha=w(c,0,1.5),l.alpha>0){if(!L)L=requestAnimationFrame(fe)}else cancelAnimationFrame(L),L=0,t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT)},setPalette:(c)=>{l.palette=c},setBandTight:(c)=>{l.bandTight=w(c,0.1,200)},setDirection:(c)=>{l.direction=c},setOrigin:(c)=>{l.origin=[c[0],c[1]]},setWaveAmount:(c)=>{l.waveAmount=w(c,0,2)},setRippleAmount:(c)=>{l.rippleAmount=w(c,0,2)},setWaveSpeed:(c)=>{l.waveSpeed=w(c,0,3)},setBrightness:(c)=>{l.brightness=w(c,0,1.5)},setSwellAmount:(c)=>{l.swellAmount=w(c,0,1)},setCenter:(c)=>{l.center=c},setCurve:(c)=>{l.curve=c},setSpan:(c)=>{l.span=w(c,0.05,1)},setFeather:(c)=>{Q=c,ce()},getProgress:()=>l.progress,getTravel:()=>({direction:l.direction,origin:l.origin,curve:l.curve,span:l.span,center:l.center,...be(l.bandTight,l.curve,ee)}),getAlpha:()=>l.alpha,destroy:()=>{if(z)return;z=!0,cancelAnimationFrame(L),de.disconnect(),t.deleteProgram(i),t.deleteBuffer(s),t.deleteShader(r),t.deleteShader(n)}}}function G(e,a,t,o){let r=(s)=>3*(1-s)*(1-s)*s*e+3*(1-s)*s*s*t+s*s*s,n=(s)=>3*(1-s)*(1-s)*s*a+3*(1-s)*s*s*o+s*s*s,i=(s)=>3*(1-4*s+3*s*s)*e+3*(2*s-3*s*s)*t+3*s*s;return(s)=>{if(s<=0)return 0;if(s>=1)return 1;let h=s;for(let u=0;u<8;u++){let p=r(h)-s;if(Math.abs(p)<0.000001)break;let g=i(h);if(Math.abs(g)<0.000001)break;h-=p/g}return n(h)}}var Ae={linear:(e)=>e,easeOutQuart:(e)=>1-Math.pow(1-e,4),easeOutCubic:(e)=>1-Math.pow(1-e,3),easeInCubic:(e)=>e*e*e,easeInOutCubic:(e)=>e<0.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,easeOutExpo:(e)=>e===1?1:1-Math.pow(2,-10*e),easeInOutQuint:(e)=>e<0.5?16*e*e*e*e*e:1-Math.pow(-2*e+2,5)/2,snap:G(1,0,0.35,0.95),ease:G(0.25,0.1,0.25,1),back:G(0.175,0.885,0.32,1.1)},Ye=(e)=>{if(!e)return Ae.easeOutQuart;if(typeof e==="function")return e;return Ae[e]},qe=(e)=>1-Math.pow(1-e,4),Ke=(e)=>e<0.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;function ye(e,a={}){let t=W(a.sweepMs,1100,0),o=W(a.outroMs,220,0),r=W(a.midpoint,0.56,0,1),n=Ye(a.easing??"ease")??qe,i=W(a.peakAlpha,1,0,1.5);if(a.palette)e.setPalette(Te(a.palette));if(a.bandTight!==void 0)e.setBandTight(a.bandTight);if(a.direction)e.setDirection(a.direction);if(a.origin)e.setOrigin?.(a.origin);if(a.waveAmount!==void 0)e.setWaveAmount(a.waveAmount);if(a.rippleAmount!==void 0)e.setRippleAmount(a.rippleAmount);if(a.waveSpeed!==void 0)e.setWaveSpeed(a.waveSpeed);if(a.brightness!==void 0)e.setBrightness(a.brightness);if(a.swellAmount!==void 0)e.setSwellAmount(a.swellAmount);let s=!1,h=0,u,p,g,v,T=new Promise((d)=>{v=d}),b=new Promise((d)=>{p=d}),S=new Promise((d)=>{g=d}),f=(d,P)=>new Promise((E,I)=>{u=E;let R=performance.now(),M=()=>{if(s){E();return}try{let x=d===0?1:Math.min(1,(performance.now()-R)/d);if(P(x),s||x===1)E();else h=requestAnimationFrame(M)}catch(x){I(x)}};h=requestAnimationFrame(M)});return(async()=>{let d=e.getProgress(),P=d>=0.999?0:Math.max(0,Math.min(1,d));e.setAlpha(i),e.setProgress(P);let E=1-P,I=Math.max(80,t*E),R=!1,M=Promise.resolve(),x=()=>{R=!0,M=Promise.resolve().then(()=>{if(!s)return a.onMidpoint?.()}).then(()=>{}),M.then(p,(y)=>{console.error("[glimm] midpoint callback failed:",y),p()})};if(await f(I,(y)=>{let O=W(n(y),y,0,1),V=P+E*O;if(e.setProgress(V),!R&&V>=r)x()}),s)return;if(!R)x();if(await Promise.race([M.catch(()=>{}),T]),s)return;if(await f(o,(y)=>e.setAlpha(i*(1-Ke(y)))),s)return;e.setProgress(0),a.onComplete?.(),g()})().catch((d)=>{if(console.error("[glimm] sweep callback failed:",d),!s)e.setAlpha(0),e.setProgress(0)}).finally(()=>{p(),g()}),{midpoint:b,done:S,cancel:()=>{s=!0,cancelAnimationFrame(h),u?.(),v(),p(),g()}}}function W(e,a,t,o=1/0){return Number.isFinite(e)?Math.max(t,Math.min(o,e)):a}var Ze={a:[0.88,0.88,0.87],b:[0.1,0.1,0.11],c:[0.9,0.9,0.9],d:[0.05,0.05,0.06]},$e=Array.from({length:25},(e,a)=>a/24),Z=document.documentElement,K;function Se(e,a){let t=le(e.direction,e.origin,innerWidth,innerHeight),{dir:o,perp:r,axisMin:n,L:i,crossMin:s,A:h}=ue(t,innerWidth,innerHeight),u=e.start+(e.end-e.start)*a-0.05,p=(v,T)=>{let[b,S]=[n+v*i,s+T*h];return`${o[0]*b+r[0]*S}px ${o[1]*b+r[1]*S}px`};return`polygon(${[...$e.map((v)=>p(u-e.curve*(v*2-1)**2,v)),p(u+3,1),p(u+3,0)].join(", ")})`}function Qe(){document.addEventListener("click",({target:e,clientX:a,clientY:t})=>{if(e===Z)document.elementFromPoint(a,t)?.closest("a, button")?.click()},{once:!0})}function at(e,a){K?.();let t=document.createElement("canvas");t.className="sweep",t.setAttribute("aria-hidden","true"),document.body.append(t);let o=e.getBoundingClientRect(),r=Pe({canvas:t,palette:Ze,direction:"origin",origin:[(o.x+o.width/2)/innerWidth,(o.y+o.height/2)/innerHeight],curve:0.12,bandTight:24,brightness:1.1,swellAmount:0.2,feather:0}),n=r?.getTravel?.();if(!(r&&n)){t.remove(),a();return}Z.dataset.change="theme";let i=document.startViewTransition(a),s=new AbortController,h,u=()=>{if(K!==u)return;K=void 0,s.abort(),h?.(),i.skipTransition(),r.destroy(),t.remove(),delete Z.dataset.change};K=u,addEventListener("pointerdown",Qe,{capture:!0,signal:s.signal});for(let g of["wheel","scroll","keydown","pointerdown"])addEventListener(g,u,{capture:!0,passive:!0,signal:s.signal});let p=async()=>{await i.ready;let g=Z.animate({clipPath:[Se(n,0),Se(n,1)]},{duration:1000,fill:"both",pseudoElement:"::view-transition-old(root)"});g.pause();let v=0,T=ye({...r,setAlpha:()=>{return},setProgress(b){r.setAlpha(1.1/(0.2+3.2*b*(1-b))),r.setProgress(b),g.currentTime=v*1000,v=b}},{direction:"origin",sweepMs:1100,outroMs:0,easing:G(0.33,0.3,0.55,0.95)});h=T.cancel,await T.done};i.finished.catch(()=>{return}),p().then(u,u)}export{at as sweep};
