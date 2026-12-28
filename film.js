/* The background: a dark cherry set on analogue film. Uneven exposure, a lens that loses light at the corners, very fine grain.
   Pass 1 draws the soft light small, pass 2 colours it at full size. Without WebGL2 the plain colour --bg stays. LEVEL is the strength Amina chose (1 = 100%). */
(()=>{const LEVEL=2,root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)');
const cv=document.createElement('canvas');cv.id='film';cv.setAttribute('aria-hidden','true');
const g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});if(!g)return;document.body.prepend(cv);
const HEAD=`#version 300 es
precision highp float;uniform vec2 R;uniform float T,S;in vec2 uv;out vec4 o;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}`;
const LIGHT=HEAD+`
vec2 h2(vec2 p){float a=h1(p)*6.2832;return vec2(cos(a),sin(a));}
float n(vec2 p){vec2 i=floor(p),f=p-i,w=f*f*f*(f*(f*6.-15.)+10.);
 return 1.4*mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),w.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+1.),f-1.),w.x),w.y);}
void main(){float A=R.x/R.y,s=T*.010;vec2 u=(uv-.5)*vec2(A,1.);u.y-=S;
 vec2 e=u-vec2(A*.13+.05*sin(s*1.3),.09+.03*cos(s));e.x/=max(A*.72,.62);
 float ex=exp(-dot(e,e)*2.7),v=.205+.120*ex+.115*n(u*vec2(.85,1.1)+vec2(s,3.1-s*.6))+.055*n(u*2.1+vec2(9.-s,s));
 vec2 c=u/vec2(max(A,.62),1.);float vg=dot(c,c);v*=1.-.80*vg*smoothstep(.05,.5,vg);
 float leak=exp(-pow(length((u-vec2(-A*.55,.42))*vec2(1.,.6)),2.)*5.);
 o=vec4(v+leak*.13+.02,.45*ex+leak*.9-.15,0.,1.);}`;
const TONE=HEAD+`uniform sampler2D F;uniform float K,D;
vec3 ramp(float v){const vec3 a=vec3(.052,.004,.010),b=vec3(.1725,.0157,.0314),c=vec3(.292,.031,.053),d=vec3(.430,.060,.082);
 return v<.3?mix(a,b,v/.3):v<.6?mix(b,c,(v-.3)/.3):mix(c,d,min((v-.6)/.4,1.));}
float G(vec2 q,float s){return h1(floor(q)+s)+h1(floor(q+.5)+s+71.)-1.;}
void main(){vec2 f=texture(F,uv).xy;float v=max(.3+(f.x-.3)*K,.02);v=v>.55?.55+.30*(1.-exp(-(v-.55)/.30)):v;
 vec3 c=ramp(v);float w=clamp(f.y,-1.,1.)*min(K,1.6)*smoothstep(.0,.5,v);c+=w>0.?w*vec3(.024,.005,.003):-w*vec3(-.010,-.001,.010);
 float t=T*.55,k=fract(t),i=floor(t);vec2 q=gl_FragCoord.xy/max(D*.62,1.),px=floor(gl_FragCoord.xy);
 float gr=(G(q,mod(i,64.)*17.3)*(1.-k)+G(q,mod(i+1.,64.)*17.3)*k)/sqrt(k*k+(1.-k)*(1.-k));
 c+=gr*.019*K*(.45+1.1*smoothstep(.08,.5,v))*vec3(1.,.42,.44);
 c+=(h1(px)+h1(px+37.)-1.)/255.;o=vec4(max(c,0.),1.);}`;
let P1,P2,tex,fb,on=0,W=0,H=0,lw,lh,D,T=40,last=0,S=0;
const make=f=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,`#version 300 es
in vec2 a;out vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}
 g.bindAttribLocation(p,0,'a');g.linkProgram(p);const u={};for(const k of'RTSKD')u[k]=g.getUniformLocation(p,k);return{p,u,ok:g.getProgramParameter(p,g.LINK_STATUS)}};
function start(){g.getExtension('EXT_color_buffer_float');g.getExtension('EXT_color_buffer_half_float');P1=make(LIGHT);P2=make(TONE);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 tex=g.createTexture();fb=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,tex);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
 size();on=P1.ok&&P2.ok&&g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;root.classList.toggle('film',!!on);draw()}
function size(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;const s=Math.min(.75,900/Math.max(W,H));lw=Math.round(W*s);lh=Math.round(H*s);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,lw,lh,0,g.RGBA,g.HALF_FLOAT,null);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tex,0)}
function pass(p,to,w,h){g.bindFramebuffer(g.FRAMEBUFFER,to);g.viewport(0,0,w,h);g.useProgram(p.p);const u=p.u;g.uniform2f(u.R,W,H);g.uniform1f(u.T,T);g.uniform1f(u.S,S);g.uniform1f(u.K,LEVEL);g.uniform1f(u.D,D);g.drawArrays(g.TRIANGLES,0,3)}
function draw(){if(on){pass(P1,fb,lw,lh);pass(P2,null,cv.width,cv.height)}}
/* 24 pictures a second are enough for light this slow; with reduced motion it is one still picture */
function tick(now){requestAnimationFrame(tick);if(!on||calm.matches||now-last<40)return;const dt=Math.min((now-last)/1000,.1);last=now;T+=dt;
 S+=(Math.min(scrollY/innerHeight,6)*.018-S)*Math.min(1,dt*2.2);draw()}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=0;root.classList.remove('film')});cv.addEventListener('webglcontextrestored',start);
addEventListener('resize',()=>{if(on&&(cv.clientWidth!==W||cv.clientHeight!==H)){size();draw()}});calm.addEventListener('change',draw);
start();requestAnimationFrame(tick)})();
