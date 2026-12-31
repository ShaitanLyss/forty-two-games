const root=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
/* ---- theme follows scroll ---- */
const zones=$$('[data-theme-zone]'),layers=$$('#amb i'),links=$$('#rail nav a'),rail=$('#rail');
let cur=null;
function apply(z){if(z===cur)return;cur=z;const t=z.dataset.themeZone,r=z.dataset.role||'';root.dataset.theme=t;root.dataset.role=r;
 layers.forEach(l=>l.classList.toggle('on',l.dataset.l===t));$('.now').textContent=z.dataset.name||'';$('.sub').textContent=z.dataset.sub||'';
 links.forEach(a=>{const on=a.hash==='#'+z.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
 rail.classList.toggle('on',!z.classList.contains('hero'));fx.mode(t)}
const pick=()=>{const m=innerHeight*.5;const z=zones.find(z=>{const b=z.getBoundingClientRect();return b.top<=m&&b.bottom>m});if(z)apply(z)};
let tick=0;addEventListener('scroll',()=>{if(!tick){tick=1;requestAnimationFrame(()=>{tick=0;pick()})}},{passive:true});addEventListener('resize',pick);
/* ---- one particle system, a behaviour per champion ---- */
const fx=(()=>{const c=$('#amb canvas'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');let W,H,mode='runeterra',P=[],raf=0,last=0;
 const N=()=>innerWidth<800?16:30,R=(a,b)=>a+Math.random()*(b-a);
 const col={runeterra:['#d3b574','#5fb8c9'],aphelios:['#cfe2ff','#b78af0'],vayne:['#1c1030','#2a1540'],ziggs:['#ffb35c','#ff6a2b'],viego:['#4fe3b4','#1f8f76'],kindred:['#f2f4ff','#8d7dff'],nidalee:['#b4dc62','#f0a860'],sylas:['#ec8a68','#86c8f5'],azir:['#f3c94f','#e0a23a'],hwei:['#ffa25c','#5fd3d6','#c495f2','#f2cf63']};
 const mk=(any)=>{const k=col[mode],p={x:R(0,W),y:any?R(0,H):mode==='vayne'?R(0,H*.8):H+20,s:R(.5,1),a:R(0,6.3),c:k[Math.random()*k.length|0],l:any?R(0,1):0};
  if(mode==='vayne'&&!any)p.x=-30;return p};
 const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};
 const draw=(p,dt)=>{const s=p.s;x.fillStyle=x.strokeStyle=p.c;p.a+=dt;p.l=Math.min(1,p.l+dt*.7);
  if(mode==='vayne'){p.x+=dt*70*s;p.y+=Math.sin(p.a*2)*.35;const w=13*s,f=Math.sin(p.a*11)*w*.5;x.globalAlpha=.8*p.l;x.beginPath();x.moveTo(p.x,p.y);x.quadraticCurveTo(p.x-w*.6,p.y-w*.5-f,p.x-w*1.5,p.y-f);x.quadraticCurveTo(p.x-w*.7,p.y+w*.1,p.x,p.y+w*.45);x.quadraticCurveTo(p.x+w*.7,p.y+w*.1,p.x+w*1.5,p.y-f);x.quadraticCurveTo(p.x+w*.6,p.y-w*.5-f,p.x,p.y);x.fill();return p.x<W+40}
  if(mode==='viego'){p.y-=dt*14*s;p.x+=Math.sin(p.a*.5)*.4;const r=110*s,g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,p.c);g.addColorStop(1,'transparent');x.globalAlpha=.075*p.l;x.fillStyle=g;x.fillRect(p.x-r,p.y-r,r*2,r*2);return p.y>-r}
  if(mode==='hwei'){p.y-=dt*20*s;x.globalAlpha=.34*p.l;x.lineWidth=5*s;x.lineCap='round';const b=26*s;x.beginPath();x.moveTo(p.x,p.y);x.bezierCurveTo(p.x+b,p.y-b*Math.sin(p.a),p.x+b*1.4,p.y+b*Math.cos(p.a),p.x+b*2.4,p.y-b*.4);x.stroke();return p.y>-60}
  if(mode==='ziggs'){p.y-=dt*85*s;p.x+=Math.sin(p.a*3)*1.1;x.globalAlpha=(.45+.45*Math.sin(p.a*7))*p.l;x.beginPath();x.arc(p.x,p.y,2.1*s,0,7);x.fill();return p.y>-10}
  p.y-=dt*(mode==='aphelios'?16:11)*s;p.x+=mode==='azir'?dt*46*s:Math.sin(p.a*.6)*.2;if(p.x>W+20)p.x=-10;x.globalAlpha=(.18+.32*Math.abs(Math.sin(p.a)))*p.l;x.beginPath();x.arc(p.x,p.y,(mode==='aphelios'?1.9:1.5)*s,0,7);x.fill();return p.y>-10};
 const frame=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;x.clearRect(0,0,W,H);P=P.map(p=>draw(p,dt)?p:mk());x.globalAlpha=1;raf=still.matches?0:requestAnimationFrame(frame)};
 const go=()=>{cancelAnimationFrame(raf);if(!document.hidden)raf=requestAnimationFrame(frame)};
 const fill=()=>{P=Array.from({length:mode==='vayne'?N()/3|0:mode==='viego'?N()/2|0:mode==='hwei'?N()/2|0:N()},()=>mk(true));go()};
 size();addEventListener('resize',()=>{size();fill()});document.addEventListener('visibilitychange',go);still.addEventListener('change',go);
 return{mode(m){if(!col[m])m='runeterra';if(m!==mode||!P.length){mode=m;fill()}}}})();
pick();
