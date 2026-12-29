import * as THREE from 'three';
/* Everything on the page is one cloud of very fine particles, lit like a solid form. Each shape is a list of places; the graphics card moves the sparkles between them. */
const cv=document.getElementById('object'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
const gl=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:false});gl.setClearColor(0,0);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,60);cam.position.z=13;
const V=2*Math.tan(cam.fov*Math.PI/360)*13,sq=Math.sqrt,mx=Math.max,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},mix=(a,b,t)=>a+(b-a)*t;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
/* ---------- shapes ---------- */
const S={
/* a pen nib: collar, shoulders, breather hole and slit, leaning towards its point */
nib:{W:4.4,D:.9,cw:440,ch:440,draw(x,W,H){x.translate(W/2,H/2);x.rotate(.42);x.fillStyle='#000';
 x.beginPath();x.roundRect(-64,-205,128,62,14);x.fill();
 x.beginPath();x.moveTo(-62,-124);x.lineTo(62,-124);x.bezierCurveTo(74,-70,112,-30,112,16);x.bezierCurveTo(112,72,36,130,0,206);x.bezierCurveTo(-36,130,-112,72,-112,16);x.bezierCurveTo(-112,-30,-74,-70,-62,-124);x.fill();
 x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,0,25,0,7);x.fill();x.fillRect(-5,0,10,215)}},
camera:{H:2.6,D:1,f:t=>t>.86?[-.62,0,0,.62]:[-1.85,0,0,1.85]},
/* a clapperboard; its arm is moved by the shader, see clap */
clapper:{W:4.4,D:.8,cw:440,ch:440,draw(x,W,H){x.translate(W/2,H/2+22);x.fillStyle='#000';
 const bar=(X,Y,w,h,lean)=>{x.save();x.beginPath();x.roundRect(X,Y,w,h,9);x.clip();for(let q=-1;q<7;q++){const a=X+q*78+(lean>0?8:26);x.beginPath();x.moveTo(a,Y+h);x.lineTo(a+lean*34,Y);x.lineTo(a+lean*34+50,Y);x.lineTo(a+50,Y+h);x.fill()}x.restore()};
 x.save();x.translate(-182,-66);x.rotate(-.36);bar(0,-50,372,50,-1);x.restore();
 bar(-182,-56,364,48,1);x.beginPath();x.roundRect(-182,6,364,176,16);x.fill();
 x.globalCompositeOperation='destination-out';x.fillRect(-152,66,304,9);x.fillRect(-152,122,304,9);x.fillRect(-50,66,9,60);x.fillRect(50,66,9,60)}},
heart:{H:3.2,D:1.5,f:t=>{if(t<.62){const o=1.78*Math.pow(Math.sin(t/.62*1.5708),.86);return[-o,0,0,o]}const k=(t-.62)/.38,h=.89*sq(mx(0,1-k*k));return[-.89-h,-mx(0,.89-h),mx(0,.89-h),.89+h]}},
site:{H:2.8,D:.4,f:t=>t>.8||t<.07?[-2.1,0,0,2.1]:[-2.1,-1.98,1.98,2.1]},
chat:{H:2.9,D:.7,f:t=>{if(t<.24){const k=t/.24;return[-1.25,-1.25,-1.25,-1.25+.75*k]}const k=(t-.24)/.76,e=mx(0,Math.abs(k-.5)*2-.5)/.5,o=1.95-.5*(1-sq(mx(0,1-e*e)));return[-o,0,0,o]}},
flower:{},
cursor:{D:.5,W:3,draw:(x,w,h)=>{const p=[[.2,.04],[.2,.8],[.38,.64],[.5,.93],[.63,.875],[.51,.59],[.76,.57]];x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0]*w,q[1]*h):x.moveTo(q[0]*w,q[1]*h));x.fill()},cw:600,ch:660},
spark:{D:.8,W:3.6,draw:(x,w,h)=>{x.beginPath();x.moveTo(w/2,0);for(const[a,b]of[[w,h/2],[w/2,h],[0,h/2],[w/2,0]])x.quadraticCurveTo(w/2,h/2,a,b);x.fill()},cw:600,ch:600},
ribbon:{}};
const masks={},ROUND={nib:.5,camera:.26,clapper:.16,heart:.8,site:.12,chat:.42,cursor:.3,spark:.42};
/* a filled outline plus, for every point, how far it is from the edge: that gives soft rounded forms */
function mask(name){if(masks[name])return masks[name];const s=S[name];let W,H,at,u;
 if(s.draw){W=s.cw;H=s.ch;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});s.draw(x,W,H);const d=x.getImageData(0,0,W,H).data;u=s.W/W;at=(i,j)=>d[(j*W+i)*4+3]>120}
 else{u=.012;W=Math.ceil(4.4/u);H=Math.ceil(s.H/u)+4;at=(i,j)=>{const t=1-(j-1.5)/(H-4);if(t<0||t>1)return false;const b=s.f(t),x=(i-W/2)*u;return x>=b[0]&&x<=b[1]||x>=b[2]&&x<=b[3]}}
 const d=new Float32Array(W*H),inside=[],edge=[];for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++)if(at(i,j)){d[j*W+i]=1e6;inside.push(j*W+i)}
 for(const p of inside)d[p]=Math.min(d[p],d[p-1]+1,d[p-W]+1,d[p-W-1]+1.414,d[p-W+1]+1.414);for(let q=inside.length-1;q>=0;q--){const p=inside[q];d[p]=Math.min(d[p],d[p+1]+1,d[p+W]+1,d[p+W+1]+1.414,d[p+W-1]+1.414);if(d[p]<1.5)edge.push(p)}
 return masks[name]={inside,edge,d,W,H,u}}
/* one point: x y z brightness, then the direction its surface faces */
function detail(name){const r=rnd(),a=rnd()*6.283,ca=Math.cos(a),sa=Math.sin(a),D=S[name].D/2;
 if(name==='camera'){if(r<.55){const f=rnd()*3.4-.13,R=.73+Math.cos(f)*.12;return[ca*R,sa*R-.16,D+Math.sin(f)*.26,1.15,ca*Math.cos(f),sa*Math.cos(f),Math.sin(f)]}const q=sq(rnd()),R=.53*q,h=sq(1-q*q*.8);return[ca*R,sa*R-.16,D-.1+.25*h,1,ca*q*.9,sa*q*.9,h]}
 if(name==='chat'){const q=sq(rnd()),h=sq(1-q*q);return[(Math.floor(rnd()*3)-1)*.74+ca*q*.2,.36+sa*q*.2,D+.05+h*.2,1.5,ca*q,sa*q,h]}
 const B=r<.5?[.35,1.7,-.78,.6]:r<.72?[-1.65,-.15,.32,.6]:r<.82?[-1.65,-.45,.02,.1]:r<.92?[-1.65,-.6,-.2,-.12]:[-1.65,-1,-.74,-.5],X=rnd(),Y=rnd(),n=(X-.5)*.9,m=(Y-.5)*.9;return[mix(B[0],B[1],X),mix(B[2],B[3],Y),.1,r<.5?.95:1.15,n,m,sq(1-n*n*.8-m*m*.8)]}
/* a rose: petals placed one after another around the centre, upright inside and open outside */
const petals=[];{const N=38;for(let i=0;i<N;i++){const t=i/(N-1),len=.42+1.3*t**.85,a0=.05+.75*t,a1=.12+1.5*t**.75,ro=[.015+.1*t],zz=[.32*(1-t)-.25*t];for(let k=0;k<24;k++){const v=(k+.5)/24,a=a0+(a1-a0)*v+(t>.3?.55*t*v**5:0);ro.push(ro[k]+Math.sin(a)*len/24);zz.push(zz[k]+Math.cos(a)*len/24)}petals.push({t,len,ro,zz,turn:i*2.39996+(rnd()-.5)*.25,wide:(.3+.62*t)*(.92+rnd()*.16),wave:rnd()*6.28,area:len*(.3+.62*t)})}}
const total=petals.reduce((a,p)=>a+p.area,0);
function petal(p,u,v){const f=v*(1-.05*Math.exp(-u*u*18)*v**4-.1*u*u*v**3)*24,k=Math.min(23,f|0),m=f-k,ro=mix(p.ro[k],p.ro[k+1],m),z=mix(p.zz[k],p.zz[k+1],m),s=u*p.wide*Math.pow(v,.55)*sq(mx(0,1-.62*v**5)),a=p.turn+s/(ro+.22),q=ro+.05*u*u*v*p.t;
 return[Math.cos(a)*q,Math.sin(a)*q,z+(.05*Math.sin(u*5+p.wave)+.1*u*u)*v*v*p.t]}
const pick=()=>{let x=rnd()*total,i=0;while(i<petals.length-1&&(x-=petals[i].area)>0)i++;return petals[i]};
const G0=260,top_=new Float32Array(G0*G0).fill(-9),cell=(x,y)=>cl((y+2.1)/4.2*G0|0,0,G0-1)*G0+cl((x+2.1)/4.2*G0|0,0,G0-1);
function bloom(){if(!bloom.ready){bloom.ready=1;for(let i=0;i<420000;i++){const o=petal(pick(),rnd()*2-1,sq(rnd())),c=cell(o[0],o[1]);if(o[2]>top_[c])top_[c]=o[2]}}
 for(;;){const p=pick(),edge=rnd()<.1,side=rnd()<.62;let u=rnd()*2-1,v=Math.pow(rnd(),.6);if(edge){if(side)v=1-rnd()**2*.09;else u=(u<0?-1:1)*(1-rnd()**2*.1)}
  const o=petal(p,u,v);if(o[2]<top_[cell(o[0],o[1])]-.085)continue;/* hidden under another petal */
  const e=.012,a=petal(p,u+(u>0?-e:e),v),b=petal(p,u,v-e),A=[a[0]-o[0],a[1]-o[1],a[2]-o[2]],B=[b[0]-o[0],b[1]-o[1],b[2]-o[2]];let nx=A[1]*B[2]-A[2]*B[1],ny=A[2]*B[0]-A[0]*B[2],nz=A[0]*B[1]-A[1]*B[0];const l=(Math.hypot(nx,ny,nz)||1)*(nz<0?-1:1);
  /* the same sparkle's place on the whole petal, used once the petal lifts and shows what was covered */
  const U=rnd()*2-1,rim=rnd()<.16,W=rim?1-rnd()**2*.07:sq(rnd()),T=petal(p,U,W),c=petal(p,U+(U>0?-e:e),W),d=petal(p,U,W-e),C=[c[0]-T[0],c[1]-T[1],c[2]-T[2]],E=[d[0]-T[0],d[1]-T[1],d[2]-T[2]];let mx_=C[1]*E[2]-C[2]*E[1],my=C[2]*E[0]-C[0]*E[2],mz=C[0]*E[1]-C[1]*E[0];const h=(Math.hypot(mx_,my,mz)||1)*(mz<0?-1:1);
  return[o[0],o[1],o[2]-.35,(edge?.95:.1+.82*v**2.1)*(1-.12*p.t),nx/l,ny/l,nz/l,T[0],T[1],T[2]-.35,rim?1.05:.3+.6*W*W,mx_/h,my/h,mz/h,p.turn,p.t,p.wave/6.28,p.len]}}
function places(name,n){const P=new Float32Array(n*4),N=new Float32Array(n*3),L=new Float32Array(n*7),X=name==='flower'?new Float32Array(n*11):null;seed=7+name.length*991;
 for(let i=0;i<n;i++){let o;
  if(name==='ribbon'){const u=rnd(),st=Math.floor(rnd()*4),v=rnd()+rnd()-1,x=(u-.5)*2,fold=u*8+st*.9+v*1.6,wd=.2+.34*Math.sin(u*5+st*1.3)**2;o=[x*6.2,Math.sin(u*7+st*.35)*.62+(st-1.5)*.2+v*wd,Math.cos(u*6+st)*.8,1-Math.abs(v)*.55,.2*Math.cos(fold),Math.cos(fold),Math.sin(fold)*.8+.35]}
  else if(name==='flower')o=bloom();
  else if(rnd()<({camera:.36,chat:.13,site:.4}[name]||0))o=detail(name);
  else{const m=mask(name),D=S[name].D/2,R=ROUND[name],Rz=Math.min(R*(name==='heart'?.95:1),D),wall=D>Rz+.05&&rnd()<.13,g=wall?m.edge:m.inside;let p,x,y,front;
   do{p=g[rnd()*g.length|0];front=rnd()<.8;x=(p%m.W-m.W/2+rnd())*m.u;y=(m.H/2-(p/m.W|0)-rnd())*m.u}while(name==='camera'&&front&&!wall&&Math.hypot(x,y+.16)<.6);
   const e=3,q=(p%m.W)>e&&(p%m.W)<m.W-e&&p>m.W*e&&p<m.W*(m.H-e);let gx=q?m.d[p-e]-m.d[p+e]:0,gy=q?m.d[p+e*m.W]-m.d[p-e*m.W]:0;const gl=Math.hypot(gx,gy)||1;gx/=gl;gy/=gl;
   const k=1-Math.min(1,(m.d[p]-.5+rnd()*.5)*m.u/R),h=sq(Math.max(0,1-k*k));
   o=wall?[x,y,(rnd()*2-1)*(D-Rz),1,gx,gy,0]:[x,y,(front?1:-1)*(D-Rz+Rz*h),name==='camera'||name==='chat'?.8:1,gx*k,gy*k,(front?1:-1)*h]}
  if(name!=='ribbon'&&rnd()<.055){/* a few leave the surface, so the form dissolves into air */const f=-Math.log(rnd()+1e-3)*(name==='flower'?.13:.2);o[0]+=o[4]*f+(rnd()-.5)*f;o[1]+=o[5]*f+(rnd()-.3)*f;o[2]+=o[6]*f;o[3]*=.6}
  if(X)X.set(o.slice(7),i*11);L.set(o.slice(0,7),i*7)}
 /* order by height, so the shape turns and pours level by level */
 const far=name==='flower',ax=name==='ribbon'?0:1,B=2048,c=new Uint32Array(B+1),id=i=>cl(far?Math.hypot(L[i*7],L[i*7+1])/2.6:(L[i*7+ax]+6.5)/13,0,.9999)*B|0;for(let i=0;i<n;i++)c[id(i)+1]++;for(let i=0;i<B;i++)c[i+1]+=c[i];const F=X&&{FP:new Float32Array(n*4),FN:new Float32Array(n*3),FI:new Float32Array(n*4)};for(let i=0;i<n;i++){const j=c[id(i)]++;if(F){F.FP.set(X.subarray(i*11,i*11+4),j*4);F.FN.set(X.subarray(i*11+4,i*11+7),j*3);F.FI.set(X.subarray(i*11+7,i*11+11),j*4)}P.set(L.subarray(i*7,i*7+4),j*4);N.set(L.subarray(i*7+4,i*7+7),j*3)}
 return{P,N,F}}
/* ---------- palettes: body, second body colour, highlight, shadow ---------- */
const LOOK={1:['#ff3644','#8fbcff','#fff1d6','#8c1420'],4:['#ff5a9f','#62a8ff','#fff0dc','#a3305e'],5:['#a80f2c','#e2387c','#7a0820','#8a1a4c'],3:['#b00d3c','#3c56c4','#8a0630','#5a2a86']},LIGHT=[3,5];
const order=['flower','nib','camera','clapper','heart','site','chat','ribbon','cursor','cursor','flower'],M=46;
const uni={dot1:{value:1},k:{value:0},t:{value:0},dpr:{value:1},PA:{value:new THREE.Vector4},PB:{value:new THREE.Vector4},ra:{value:new THREE.Vector2},view:{value:new THREE.Vector2},ptr:{value:new THREE.Vector3(0,0,0)},lag:{value:new Array(M).fill(0)},intro:{value:0},scr:{value:0},spread:{value:1.15},c0:{value:new THREE.Color},c1:{value:new THREE.Color},c2:{value:new THREE.Color},c3:{value:new THREE.Color},light:{value:0},fl:{value:new THREE.Vector2},spin:{value:0},open:{value:0},way:{value:3},clap:{value:new THREE.Vector4},dim:{value:1}};
const mat=new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendEquation:THREE.AddEquation,
vertexShader:`attribute vec4 A,B,r;attribute vec3 e,NA,NB,FN;attribute vec4 FP,FI;/* FP, FN: place on the whole petal; FI: petal direction, inner to outer, chance, length *//* e: drifting field or shape, size, type (0 particle, 1 flash, 2 soft glow) */
uniform float dot1,k,t,dpr,lag[${M}],intro,scr,spread,dim;uniform vec4 PA,PB;uniform vec2 ra,view;uniform vec3 ptr,c0,c1,c2,c3;uniform float light,spin,open,way;vec3 drift=vec3(0.);uniform vec2 fl;uniform vec4 clap;varying vec3 col;varying vec2 look;
void shut(inout vec3 p,inout vec3 n){vec2 h=vec2(-1.82,.44),d=p.xy-h;if(d.y*.936-d.x*.352>-.05){float c=cos(clap.z),s=sin(clap.z);mat2 m=mat2(c,-s,s,c);p.xy=h+m*d;n.xy=m*n.xy;}}
/* the flower turns around its own centre and leans back a little */
vec3 turnFlower(vec3 p){float c=cos(spin),s=sin(spin);p.xy=mat2(c,s,-s,c)*p.xy;return vec3(p.x,p.y*.86+p.z*.51,p.z*.86-p.y*.51);}
vec3 turnAbout(vec3 p,vec3 a,float g){float c=cos(g),s=sin(g);return p*c+cross(a,p)*s+a*dot(a,p)*(1.-c);}
/* each petal bends outwards from its base, lets go, and tumbles away on its own; outer petals leave first */
float petals(inout vec3 p,inout vec3 n,inout float br){float o=FI.y,c=FI.z,s=clamp(open*1.75-(1.-o)*.62-c*.13,0.,1.),lift=smoothstep(0.,.42,s),go=smoothstep(.2,1.,s),show=smoothstep(0.,.3,s);
 p=mix(p,FP.xyz,show);n=normalize(mix(n,FN,show)+1e-4);br=mix(br,FP.w,show);
 vec3 R=vec3(cos(FI.x),sin(FI.x),0.),T=vec3(-R.y,R.x,0.),base=R*.1*o+vec3(0.,0.,-.03-.57*o);
 if(way>2.5){s=clamp(open*1.45-(1.-o)*.35-c*.05,0.,1.);lift=smoothstep(0.,.6,s);go=smoothstep(.15,1.,s);}
 else if(way>.5&&way<1.5){s=clamp(open*2.15-(1.-o)*.75-c*.4,0.,1.);lift=smoothstep(0.,.3,s);go=smoothstep(.12,1.,s);}
 float a=lift*(way>2.5?1.42-1.12*o:way>.5&&way<1.5?mix(.8,.45,o):mix(1.15,.4,o))+.035*sin(t*.9+FI.x*1.7)*(.4+o);p=base+turnAbout(p-base,T,a);n=turnAbout(n,T,a);
 float m=.08+1.12*o+a;vec3 mid=base+(R*sin(m)+vec3(0.,0.,cos(m)))*FI.w*.5,ax=normalize(T+vec3(c-.5,fract(c*7.)-.5,fract(c*13.)-.5)*1.5);
 if(way>2.5){/* big bloom: every petal lies open in wide rings, then turns to stardust */
  float d=go*go;p+=go*R*(.15+1.15*o);p*=1.+.55*go;p+=d*d*(r.xyz-.5)*vec3(2.6,2.6,3.);return s;}
 float g=go*(way>.5&&way<1.5?1.4+2.2*fract(c*5.3):2.2+3.4*fract(c*5.3))+go*.25*sin(t*.8+c*20.);p=mid+turnAbout(p-mid,ax,g);n=turnAbout(n,ax,g);
 if(way>1.5){/* whirl: petals circle upwards in a widening funnel */
  float h=fract(c*3.7+o*2.3),th=FI.x+go*6.5+t*.25,wide=.9+2.*h;p-=mid*go;drift=go*vec3(cos(th)*wide,mix(-1.7,1.9,h),sin(th)*wide);return s;}
 if(way>.5){/* falling: petals let go one by one and sway down like leaves */
  p+=go*R*.3;drift=vec3(sin(go*7.+c*20.)*.6*go+(fract(c*11.3)-.62)*4.2*go,-pow(go,1.5)*(1.7+2.6*fract(c*3.7)),go*1.2*fract(c*9.1));return s;}
 p+=go*(R*(.9+1.7*fract(c*3.7))+vec3(0.,0.,.4+2.4*fract(c*9.1)));return s;}
float es(float v){v=clamp(v,0.,1.);return v*v*v*(v*(v*6.-15.)+10.);}
void main(){float q=r.w,puff=0.,tint=(r.x-.5)*1.4;vec3 w,nn=vec3(0.,.3,.95);float b;
 if(e.x>.5){/* sparkles that live across the whole page */
  /* a thin silk scarf of light that changes sides while the page moves */
  float s=fract(r.x+t*.005),v=r.y+r.z-1.,fold=s*9.+scr*1.2+v*2.2+t*.15;w=vec3((s-.5)*1.15*view.x,(sin(s*4.6+scr*1.15)*.27+(s-.5)*.3*cos(scr*.9)+v*(.05+.13*pow(sin(s*4.+scr*.8+1.),2.)))*view.y,-.7);
  nn=normalize(vec3(.2,cos(fold),.4+sin(fold)));b=.62*(1.-abs(v)*.7);
  if(e.z>1.5){w.x=(r.x-.5)*view.x*1.05;w.y=(fract(r.y+scr*(.05+.15*r.z))-.5)*view.y*1.05;}
  w.xy+=(1.-es(intro*1.3))*vec2(0.,-1.)*r.z;b*=es(intro*1.6-.4);
 }else{
  float d=q*.5+r.x*.5,kk=es(k*1.95-d*.95),puff=sin(3.14159*kk);
  float bo=es(intro*1.7-q*.5-r.y*.2);float ba=A.w,bb=B.w,off=0.;vec3 pa=A.xyz,pb=B.xyz,na=NA,nb=NB;if(fl.x>.5){off=petals(pa,na,ba);pa=turnFlower(pa)+drift;na=turnFlower(na);}if(fl.y>.5){off=petals(pb,nb,bb);pb=turnFlower(pb)+drift;nb=turnFlower(nb);}if(clap.x>.5)shut(pa,na);if(clap.y>.5)shut(pb,nb);vec3 p=mix(pa,pb,kk);nn=mix(na,nb,kk);
  float fly=0.;if(clap.w>0.&&r.z>.6&&abs(p.y-.4)<.62){float g=clap.w*(.8+.5*r.x);fly=(1.-exp(-g*9.))*pow(max(0.,1.-g),1.4);float up=step(.38,r.y)*2.-1.;p+=fly*vec3((p.x*.35+(r.x-.5)*1.5)*(.5+r.z),up*(.25+2.1*pow(fract(r.y*7.3),1.6)),(fract(r.x*13.7)-.3)*2.2);nn=mix(nn,vec3(-.3,.5,.8),min(1.,fly*3.));}
  float a=kk*6.28318+lag[int(min(${M-1}.,q*${M}.))];mat2 m1=mat2(cos(a),-sin(a),sin(a),cos(a)),m3=mat2(.985,.17,-.17,.985);
  p.xz=m1*p.xz;nn.xz=m1*nn.xz;
  float ry=mix(ra.x,ra.y,kk);mat2 m2=mat2(cos(ry),-sin(ry),sin(ry),cos(ry));p.xz=m2*p.xz;nn.xz=m2*nn.xz;p.yz=m3*p.yz;nn.yz=m3*nn.yz;if(off>0.&&nn.z<0.)nn=-nn;
  w=p*mix(PA.z,PB.z,kk);w.xy+=mix(PA.xy,PB.xy,kk);if(off>0.&&view.x>view.y)w.x-=view.x*(way<.5?.2:way<1.5?.06:way<2.5?.13:.2)*smoothstep(.2,1.,off)*(fl.x>.5?1.-kk:kk);
  float ph=r.y*6.28;vec2 flow=vec2(sin(w.y*1.3+t*.5+ph*.35),cos(w.x*.9-t*.4+ph*.35));
  w.xy+=puff*spread*(flow*(.18+.75*r.z*r.z)+vec2(0.,.35*sin(kk*6.28)));w.z+=puff*(r.x-.5)*2.;
  w+=(1.-bo)*vec3((r.x-.5)*5.,(r.y-.5)*4.+1.,r.z*3.);
  w.xy+=.006*vec2(sin(t*(.6+r.x)+ph*9.),cos(t*(.5+r.z)+ph*7.));
  
  /* the mouse parts the sparkles in a tiny circle; R is its size */
  if(ptr.z>.5){const float R=.21;vec2 dd=w.xy-ptr.xy;float f=max(0.,1.-dot(dd,dd)/(.6*R*R));w.xy+=normalize(dd+1e-4)*f*f*(.12+.5*r.z)*R;w.z+=f*f*r.x*R;}
  {vec2 lc=(w.xy-mix(PA.xy,PB.xy,kk))/(mix(PA.z,PB.z,kk)*3.6);tint=lc.x*.95-lc.y*.75;}
  b=mix(ba,bb,kk)*(1.-.35*puff)*bo*dim*(1.+.9*fly);}
 vec4 mv=modelViewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mv;
 /* light: a soft lamp from the upper left, a bright rim, and a slow band of light passing over */
 nn=normalize(nn+1e-4);vec3 lamp=normalize(vec3(-.5,.72,.62));float dif=max(0.,dot(nn,lamp)),sp=pow(max(0.,dot(reflect(-lamp,nn),vec3(0.,0.,1.))),14.),rim=pow(1.-abs(nn.z),2.6),x=(w.x*.8+w.y*.6)/view.x,band=exp(-pow((x-mix(-1.3,1.3,fract(t*.085)))*7.,2.)),front=smoothstep(-.25,.2,nn.z);
 float lit=(.2+.6*dif+.55*sp+.3*rim+.3*band*front)*mix(.3,1.,front);lit=mix(lit,.62,puff*.6)*b;
 float tw=.5+.5*sin(t*(.8+r.x*2.2)+r.y*90.),flash=pow(tw,26.)*step(.55,r.z);
 vec3 body=mix(c0,c1,smoothstep(-.4,.4,tint+(r.z-.5)*.7));
 col=mix(mix(c3,body,smoothstep(.05,.5,lit)),c2,light>.5?smoothstep(.85,1.4,lit):.75*smoothstep(1.,1.9,lit));float s=e.y,al;
 if(e.z<.5){if(light>.5){al=clamp(.55+lit,0.,1.)*mix(.25,1.,front)*step(.02,b);col=mix(col,vec3(1.),flash*.7);}else{al=clamp(.3+lit*1.2,0.,.97)*step(.01,b);col*=clamp(.34+lit*1.15,0.,1.35)*(.78+.5*r.x)*(e.y>2.5?1.45:1.);col+=c2*flash*.9;}s*=1.+flash*.9;}
 else if(e.z<1.5){al=pow(tw,9.)*clamp(b*1.4,0.,1.);col=mix(c2,vec3(1.),.6);}
 else{al=(e.x>.5?.04:.024)*clamp(b*1.5,0.,1.);col=light>.5?body:mix(body,c2,.3);}
 if(e.x<.5){s*=dot1;if(e.z>1.5)al*=dot1*dot1;}/* finer sparkles for the small arrow, so its outline stays clear */
 look=vec2(e.z,al);gl_PointSize=s*dpr*13./-mv.z;}`,
fragmentShader:`uniform float light;varying vec3 col;varying vec2 look;
void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u);if(d>1.)discard;float a;
 if(look.x<.5){a=smoothstep(1.,.45,d)*look.y;gl_FragColor=vec4(col*a,a*.86);}
 else if(look.x<1.5){float ray=exp(-abs(u.x)*30.)*pow(1.-abs(u.y),3.)+exp(-abs(u.y)*30.)*pow(1.-abs(u.x),3.);a=(ray*.8+exp(-d*d*120.)+.12*pow(1.-d,3.))*look.y;gl_FragColor=vec4(col*a,light>.5?min(a,1.):0.);}
 else{a=pow(1.-d*d,2.)*look.y;gl_FragColor=vec4(col*a,light>.5?a:0.);}}`});
let look=1,mesh,n=0,cur=-1;const data={},get=s=>data[s]||(data[s]=places(s,n)),rgb=(u,c)=>{const h=parseInt(c.slice(1),16);u.value.setRGB((h>>16)/255,(h>>8&255)/255,(h&255)/255,THREE.LinearSRGBColorSpace)};
function setLook(v){look=v;document.documentElement.dataset.look=v;LOOK[v].forEach((c,i)=>rgb(uni['c'+i],c));uni.light.value=LIGHT.includes(v)?1:0;gl.setClearColor(getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(),0)}
function build(){n=innerWidth<760?40000:84000;seed=99;const r=new Float32Array(n*4),e=new Float32Array(n*3);
 for(let i=0;i<n;i++){r.set([rnd(),rnd(),rnd(),i/n],i*4);const o=rnd(),amb=rnd()<.13,type=o<.0045?1:o<(amb?.0085:.013)?2:0;e.set([amb?1:0,type===1?13+21*rnd()**2:type===2?(amb?10+26*rnd():40+22*rnd()):(rnd()<.045?2.6+1.5*rnd():1.15+1.15*rnd()**2),type],i*3)}
 const G=new THREE.BufferGeometry(),add=(k,a,s)=>G.setAttribute(k,new THREE.BufferAttribute(a,s));add('position',new Float32Array(n*3),3);add('r',r,4);add('e',e,3);add('A',new Float32Array(n*4),4);add('B',new Float32Array(n*4),4);add('NA',new Float32Array(n*3),3);add('NB',new Float32Array(n*3),3);
 mesh=new THREE.Points(G,mat);mesh.frustumCulled=false;scene.add(mesh);{const F=get('flower').F;add('FP',F.FP,4);add('FN',F.FN,3);add('FI',F.FI,4)}get('nib');/* the other shapes are prepared one by one, without holding up the page */const rest=Object.keys(S).filter(s=>!data[s]),next=()=>{const s=rest.shift();if(s){get(s);setTimeout(next,60)}};setTimeout(next,400)}
/* ---------- page ---------- */
const $=s=>document.querySelector(s),hero=$('.hero');let sharp=2,slow=0,W=1,H=1,small,steps=[],anchors=[],at=0;
function measure(){W=innerWidth;H=cv.clientHeight;small=W<760;const dpr=Math.min(devicePixelRatio,sharp);/* the address bar of a phone sliding away must not restart the picture */if(cv.width!==Math.floor(W*dpr)||cv.height!==Math.floor(H*dpr)){gl.setPixelRatio(dpr);gl.setSize(W,H,false)}uni.dpr.value=dpr;cam.aspect=W/H;cam.updateProjectionMatrix();uni.view.value.set(V*W/H,V);
 const vh=innerHeight,y=scrollY,R=e=>e.getBoundingClientRect(),low=small;steps=[...document.querySelectorAll('.step')];
 /* on a phone .track is where the words are held by the browser itself (site.css); they are in place .6 of a screen after its start */const rest=e=>{if(low)return y+R(e.querySelector('.track')).top+e.querySelector('.hold').offsetHeight*.6;const a=R(e.querySelector('b')),b=R(e.querySelector('p'));return y+(a.top+b.bottom)/2-vh/2};
 if(document.body.dataset.view)return;const w=R($('#about')),c=R($('#contact'));
 list=[...document.querySelectorAll('#prices li')];rows=list.map(e=>{const b=R(e.firstElementChild);return y+(b.top+b.bottom)/2});listRight=R($('#prices')).right;
 anchors=[0,...steps.map(rest),y+(w.top+w.bottom)/2-vh/2,rows[0]-vh*.42,rows[rows.length-1]-vh*.55,y+(c.height>vh*1.1?c.top:c.bottom-vh)];for(let i=1;i<anchors.length;i++)anchors[i]=mx(anchors[i],anchors[i-1]+1)}
function fade(){if(!anchors.length||document.body.dataset.view)return;const y=scrollY,vh=innerHeight;hero.style.opacity=1-cl(y/(vh*.42)-.12);steps.forEach((e,i)=>{const d=(y-anchors[i+1])/vh;/* on a phone the words hold still under the shape and swap in place */const end=i===steps.length-1&&d>0;/* the last one scrolls away, so About never slides over it */e.style.opacity=small?1-cl((Math.abs(d)-(end?.2:.36))/(end?.2:.1)):1-cl((Math.abs(d)-(d>0?.3:.4))/.2)})}
/* the mouse on the services list: one mouse, which steps down from service to service with the scroll and lights up the one it points at */
let list=[],rows=[],listRight=0,step=0,lit=-1;
function mouse(dt){if(!rows.length||document.body.dataset.view)return;const y=scrollY,vh=innerHeight,p=cl((y-anchors[8])/(anchors[9]-anchors[8]))*(rows.length-1),f=Math.floor(p),want=f+ease((p-f-.2)/.6);step=calm?Math.round(p):step+(want-step)*(1-Math.exp(-dt*9));
 const on=y>anchors[8]-vh*.22&&y<anchors[9]+vh*.25?Math.round(step):-1;if(on!==lit){lit=on;list.forEach((e,i)=>e.classList.toggle('on',i===on));$('#prices').classList.toggle('live',on>=0)}}
function mouseSpot(){if(!rows.length)return[0,0,1,0];const w=V*W/H,f=Math.min(rows.length-2,Math.floor(step)),py=cl((mix(rows[f],rows[f+1],step-f)-scrollY)/innerHeight,.12,.9),size=.6*(small?Math.min(w*.27,V*.14)/1.68:Math.min(V*.36/3.3,w*.2/1.68)),px=small?.7:Math.min(.8,(listRight+26)/W);
 return[(px-.5)*w+.86*size,(.5-py)*V-1.44*size,size,-.22]}
function stage(y){let i=0;while(i<anchors.length-2&&y>anchors[i+1])i++;return i+cl((y-anchors[i])/(anchors[i+1]-anchors[i]))}
/* where each shape stands: x, y, size, turn. The shapes always stand on the right, the words on the left */
function spot(i){const w=V*W/H,s=order[i];
 if(s==='flower')return i?small?[0,V*.25+mx(0,scrollY-(document.body.dataset.view?0:anchors[anchors.length-1]||0))/innerHeight*V/* on a phone the last flower rolls away with the page, so the form stays easy to read */,Math.min(w*.62,V*.36)/3.5,-.2]:[w*.28,V*.1,Math.min(V*.72,w*.36)/3.5,-.3]:small?[0,V*.17,Math.min(w*.86,V*.46)/3.5,-.15]:[w*.302,V*.02,Math.min(V*.84,w*.385)/3.5,-.3];
 if(s==='ribbon')return[0,small?-V*.2:-V*.22,w/11,0];
 if(s==='cursor')return mouseSpot();
 if(small)return[w*.05*(i>7?2:1),V*.14,Math.min(w/5.2,V*.44/3.7)*(i>7?.62:1),-.42];
 return[w*.235,0,Math.min(V/5.2,w/9.4),-.5]}
let clapAt=0;
let turn=0,px=0,py=0,sx=0,lastX=null,kick=0,last=0,born=0;const lag=Array.from({length:M},()=>({a:0,v:0}));
addEventListener('pointermove',e=>{px=e.clientX/W*2-1;py=1-e.clientY/H*2;if(lastX!==null)kick+=(e.clientX-lastX)/W*7;lastX=e.clientX},{passive:true});
function frame(now){requestAnimationFrame(frame);if(document.hidden)return;const gap=(now-last)/1000||.016,dt=Math.min(.05,gap),t=now/1000;last=now;if(!born)born=t;/* on a slower computer, draw a little less sharply instead of stuttering */if(t-born>4&&gap<.2){slow=slow*.97+(gap>.042?.03:0);if(slow>.6&&sharp>1.25){sharp-=.25;slow=0;measure()}}fade();
 const page=!!document.body.dataset.view,ask=document.body.dataset.view==='project',goal=ask?10:page?7:stage(scrollY);/* portfolio and services keep only the ribbon of sparkles */at=calm||page?goal:at+(goal-at)*(1-Math.exp(-(gap>.2?gap:dt)*4.5));const i=Math.min(order.length-2,Math.floor(at)),k=i===8?0:i?cl((at-i-.12)/.76):cl((at-.52)/.44);mouse(dt);sx+=(px-sx)*(1-Math.exp(-dt*4));
 const sa=order[i],sb=order[i+1];
 if(cur!==sa+sb){cur=sa+sb;for(const[a,s]of[['A',sa],['B',sb]]){const g=mesh.geometry.attributes,d=get(s);g[a].array.set(d.P);g['N'+a].array.set(d.N);g[a].needsUpdate=g['N'+a].needsUpdate=true}}
 const a=spot(i),b=spot(i+1),sway=calm?0:Math.sin(t*.6)*.07+sx*.22;uni.PA.value.set(a[0],a[1],a[2],0);uni.PB.value.set(b[0],b[1],b[2],0);uni.ra.value.set(a[3]+sway,b[3]+sway);
 kick*=Math.exp(-dt*5);if(!calm)lag.forEach((l,m)=>{const g=(order[i]==='flower'&&k<.5||order[i+1]==='flower'&&k>=.5)?.12:1,push=kick*g*(m/M-.35)*.5,f=m?lag[m-1].a:0;l.v+=((push-l.a)*60+(f-l.a)*26)*dt;l.v*=Math.exp(-dt*5);l.a+=l.v*dt;uni.lag.value[m]=l.a});
 uni.fl.value.set(order[i]==='flower'?1:0,order[i+1]==='flower'?1:0);turn+=((scrollY/H)*3.6-turn)*(1-Math.exp(-dt*5));uni.spin.value=calm?0:turn+t*.1;uni.open.value=calm?0:i===0?cl((at-.03)/.75):i===9?1-cl((at-9.3)/.66):0;
 /* the clapperboard: once it has formed, the arm snaps shut, throws sparkles, and slowly opens again */
 {const near=Math.abs(at-3);if(near>.35)clapAt=0;else if(near<.1&&!clapAt&&!calm)clapAt=t;const c=clapAt?t-clapAt-.45:-1,shut=c<0?0:c<.3?-.22*Math.sin(c/.3*3.1416):c<.42?((c-.3)/.12)**2:c<1.15?1-.07*Math.exp(-(c-.42)*9)*Math.abs(Math.sin((c-.42)*22)):1-ease((c-1.15)/1.5);
  uni.clap.value.set(sa==='clapper'?1:0,sb==='clapper'?1:0,shut*.375,c>.42&&c<2.6?(c-.42)/2.18:0)}
 {const c=n=>order[n]==='cursor'?(small?.55:.66):1;uni.dot1.value=mix(c(i),c(i+1),k)}uni.k.value=k;uni.t.value=calm?1:t;uni.intro.value=calm?1:cl((t-born)/2.1);uni.scr.value=calm?0:scrollY/innerHeight;uni.dim.value=page&&!ask?(document.body.dataset.view==='services'?.26:.42):order[i]==='ribbon'&&k<.5||order[i+1]==='ribbon'&&k>=.5?.8:order[i]==='cursor'&&k<.5||order[i+1]==='cursor'&&k>=.5?(uni.light.value>.5?1:small?.56:.64):1;
 uni.ptr.value.set(px*V*W/H/2,py*V/2,fine&&lastX!==null&&!calm?1:0);gl.render(scene,cam)}
document.body.classList.add('gl');setLook(1);build();measure();
addEventListener('resize',measure);document.fonts.ready.then(measure);new ResizeObserver(measure).observe(document.body);at=anchors.length?stage(scrollY):7;requestAnimationFrame(frame);
