function e(e){return[1,3,5].map(t=>{let n=parseInt(e.slice(t,t+2),16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4})}function t(e,t){let n=e.createProgram();if(!n)return null;for(let[r,i]of[[e.VERTEX_SHADER,`#version 300 es
in vec2 at; out vec2 uv; void main() { uv = at * .5 + .5; gl_Position = vec4(at, 0, 1); }`],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(r);if(!t)return null;e.shaderSource(t,i),e.compileShader(t),e.attachShader(n,t)}return e.bindAttribLocation(n,0,`at`),e.linkProgram(n),n}function n(e,n){let i=e.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`low-power`});if(!i)return!1;let a=t(i,`#version 300 es
precision highp float; in vec2 uv; out vec4 color;
uniform vec3 a, b, c, d; uniform float t, aspect, flow;
float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return 2. * mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z) - 1.; }
vec4 warp(vec2 p, float scale, float z, float reach) { float x = noise(vec3(p * scale, z)), y = noise(vec3(p * scale + 5.2, z + 1.7)); return vec4(p + vec2(x, y) * reach * flow, x, y); }
void main() {
  vec2 p = (uv - .5) * vec2(aspect, 1.); float s = t * .075;
  float spin = noise(vec3(p.x * .8 + s * .4, p.y * .8 - s * .25, 0.)) * 3.2 * flow;
  p = mat2(cos(spin), -sin(spin), sin(spin), cos(spin)) * p;
  p.x += sin(p.y * 5. + s * 2.) * .02; p.y += sin(p.x * 7.5 + s * 2.) * .04;
  vec4 one = warp(p, 1.9, s * .5, .5), two = warp(one.xy, 1.5, s * .3, .5);
  float u = smoothstep(-.85, .85, noise(vec3(two.xy * 1.8, s * .3)) * 1.3 + one.z * .2);
  vec2 o = (uv - .5) * vec2(aspect, 1.) + vec2(one.z, one.w) * .34 * flow;
  vec2 sun = vec2(-.62 + .34 * sin(s * 1.3), -.3 + .24 * cos(s * .9)), sky = vec2(.6 + .3 * cos(s * .8), .3 + .22 * sin(s * 1.1));
  float warm = exp(-dot(o - sun, o - sun) * 3.1), cool = exp(-dot(o - sky, o - sky) * 1.7);
  vec3 q = mix(a, b, u); q = mix(q, c, cool * (.3 + .6 * u)); q = mix(q, d, warm * u * .88); q *= .52 + .62 * u;
  color = vec4(sqrt(q * 4.), 1.); // dark colors need more steps than 8 bits give them
}`),o=t(i,`#version 300 es
precision highp float; in vec2 uv; out vec4 color;
uniform sampler2D folds, water; uniform float split, limit; uniform vec2 cell;
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))) - .5; }
vec3 pick(vec2 at) { vec3 q = texture(folds, at).rgb; return q * q / 4.; }
void main() {
  float l = texture(water, uv - vec2(cell.x, 0)).r, r = texture(water, uv + vec2(cell.x, 0)).r, o = texture(water, uv - vec2(0, cell.y)).r, n = texture(water, uv + vec2(0, cell.y)).r;
  vec2 bend = vec2(r - l, n - o) * .7; bend /= 1. + length(bend) * 26.; // never more than about 4 % of the page
  vec3 q = vec3(pick(uv + bend * (1. + split)).r, pick(uv + bend).g, pick(uv + bend * (1. - split)).b);
  q *= 1. + clamp(dot(bend, vec2(-.7, .7)) * 16., -.34, .6); // the light comes from the top left
  float bright = dot(q, vec3(.2126, .7152, .0722)); q *= min(1., limit / max(bright, 1e-5)); // text keeps its contrast
  vec3 s = mix(q * 12.92, 1.055 * pow(q, vec3(1. / 2.4)) - .055, step(.0031308, q));
  color = vec4(s + grain(gl_FragCoord.xy) / 255., 1.);
}`);if(!a||!o)return!1;let s=i.getExtension(`KHR_parallel_shader_compile`),c=()=>{s&&![a,o].every(e=>i.getProgramParameter(e,s.COMPLETION_STATUS_KHR))?requestAnimationFrame(c):[a,o].every(e=>i.getProgramParameter(e,i.LINK_STATUS))&&n(r(i,e,a,o))};return window.setTimeout(c,250),!0}function r(t,n,r,i){t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let a=()=>{let e=t.createTexture();return t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),e},o=a(),s=a(),c=t.createFramebuffer(),l=Object.fromEntries([`a`,`b`,`c`,`d`,`t`,`aspect`,`flow`].map(e=>[e,t.getUniformLocation(r,e)]));t.useProgram(r),t.uniform1f(l.flow,.72),t.useProgram(i),t.uniform1i(t.getUniformLocation(i,`folds`),0),t.uniform1i(t.getUniformLocation(i,`water`),1),t.uniform2f(t.getUniformLocation(i,`cell`),1/96,1/60),t.uniform1f(t.getUniformLocation(i,`split`),.35),t.uniform1f(t.getUniformLocation(i,`limit`),.05);let u=1,d=new Float32Array(5760),f=new Float32Array(5760),p=!0,m=new Uint8Array(5760).fill(128),h=()=>{if(p)return;let e=0;for(let t=1;t<59;t+=1)for(let n=1,r=t*96+1;n<95;n+=1,r+=1){let t=(d[r]*2-f[r]+.22*(d[r-1]+d[r+1]+d[r-96]+d[r+96]-4*d[r]))*.965;f[r]=t,e=Math.max(e,Math.abs(t))}[d,f]=[f,d],e<.004&&(d.fill(0),f.fill(0),p=!0);for(let e=0;e<m.length;e+=1)m[e]=Math.max(0,Math.min(255,128+d[e]*110))};return{resize(e,r){n.width=Math.max(1,Math.round(e)),n.height=Math.max(1,Math.round(r)),u=Math.max(1,Math.round(320*n.height/n.width)),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,o),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,320,u,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,c),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,o,0)},touch(e,t,n){let r=e*96,i=(1-t)*60;p=!1;for(let e=Math.max(1,Math.floor(i-8));e<Math.min(59,i+9);e+=1)for(let t=Math.max(1,Math.floor(r-8));t<Math.min(95,r+9);t+=1)d[e*96+t]-=Math.min(n,1)*.36*Math.exp(-((t-r)**2+(e-i)**2)/10.24)},moving:()=>!p,draw(a,d){h(),t.useProgram(r),t.bindFramebuffer(t.FRAMEBUFFER,c),t.viewport(0,0,320,u),t.uniform3fv(l.a,e(a.shadow)),t.uniform3fv(l.b,e(a.cloth)),t.uniform3fv(l.c,e(a.firstLight)),t.uniform3fv(l.d,e(a.secondLight)),t.uniform1f(l.t,d),t.uniform1f(l.aspect,n.width/n.height),t.drawArrays(t.TRIANGLES,0,3),t.useProgram(i),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,s),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R8,96,60,0,t.RED,t.UNSIGNED_BYTE,m),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,o),t.drawArrays(t.TRIANGLES,0,3)},dispose(){t.getExtension(`WEBGL_lose_context`)?.loseContext()}}}export{n as createRenderer};