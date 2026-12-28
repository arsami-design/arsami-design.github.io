/* The cursor: a small white glowing mouse arrow with a trail of stardust, drawn on its own thin layer */
(()=>{if(!matchMedia('(pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const c=document.createElement('canvas'),x=c.getContext('2d'),root=document.documentElement;c.id='cursor';c.setAttribute('aria-hidden','true');document.body.append(c);root.classList.add('own');
const INK=['#fffaf2','#ff5a66','#8fbcff','#ffd0d4'],R=Math.random;let W,H,d,mx=0,my=0,lx=0,ly=0,big=0,over=false,seen=false,bits=[],last=0,press=0,idle=true;
const size=()=>{d=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d};size();addEventListener('resize',size);
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(!seen){lx=mx;ly=my;seen=true}over=!!e.target.closest?.('a,button,summary');const home=document.querySelector('dialog[open]')||document.body;if(c.parentNode!==home)home.append(c);if(idle){idle=false;last=performance.now();requestAnimationFrame(draw)}},{passive:true});
document.addEventListener('pointerleave',()=>{seen=false});addEventListener('pointerdown',()=>press=1);
/* rounded arrow; its tip is at 0,0, exactly where a click lands */
const arrow=new Path2D('M1.2 1.9 L1.2 19.2 Q1.2 21.4 2.9 20 L6.9 16.4 L9.7 22.6 Q10.3 23.8 11.5 23.3 L13 22.6 Q14.2 22 13.7 20.8 L10.9 14.8 L16.2 14.3 Q18.4 14 16.8 12.5 L3.2 .7 Q1.2 -.8 1.2 1.9 Z');
function draw(now){const dt=Math.min(.05,(now-last)/1000),t=now/1000;last=now;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
 big+=((over?1:0)-big)*(1-Math.exp(-dt*12));press*=Math.exp(-dt*7);
 const go=Math.hypot(mx-lx,my-ly);if(go>5){const n=Math.min(8,Math.floor(go/5));for(let i=0;i<n&&bits.length<170;i++){const f=(i+R())/n;bits.push({x:lx+(mx-lx)*f+5+(R()-.5)*12,y:ly+(my-ly)*f+9+(R()-.5)*12,u:(R()-.5)*16,v:6+R()*16,s:.6+R()*1.9,l:1,q:.75+R()*.5,a:R()*6.3,c:INK[R()*4|0]})}lx=mx;ly=my}
 bits=bits.filter(b=>(b.l-=dt*b.q)>0);for(const b of bits){b.x+=b.u*dt;b.y+=b.v*dt;x.fillStyle=b.c;x.globalAlpha=Math.min(1,b.l*1.6)*(.55+.45*Math.sin(t*9+b.a*5));x.beginPath();x.arc(b.x,b.y,b.s,0,7);x.fill()}x.globalAlpha=1;
 if(seen){const z=1.12+big*.18-press*.16,glow=.8+.2*Math.sin(t*2.6);x.save();x.translate(mx,my);
  const g=x.createRadialGradient(8,12,0,8,12,34+big*10);g.addColorStop(0,`rgba(255,214,220,${.34*glow+big*.12})`);g.addColorStop(.45,`rgba(255,120,135,${.13*glow})`);g.addColorStop(1,'rgba(255,120,135,0)');x.fillStyle=g;x.fillRect(-40,-36,96,96);
  x.scale(z,z);x.lineWidth=2.4;x.lineJoin='round';x.strokeStyle='rgba(44,4,8,.75)';x.stroke(arrow);x.shadowColor='#fff';x.shadowBlur=(9+big*7)*glow*d;x.fillStyle='#fff';x.fill(arrow);x.restore()}
 if(seen||bits.length)requestAnimationFrame(draw);else idle=true}
})();
