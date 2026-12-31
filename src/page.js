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
/* ---- one particle system, five behaviours ---- */
const fx=(()=>{const c=$('#amb canvas'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');let W,H,mode='runeterra',P=[],raf=0,last=0;
 const N=()=>innerWidth<800?16:30,R=(a,b)=>a+Math.random()*(b-a);
 const col={runeterra:['#d3b574','#5fb8c9'],aphelios:['#cfe2ff','#b78af0'],vayne:['#1c1030','#2a1540'],ziggs:['#ffb35c','#ff6a2b'],viego:['#4fe3b4','#1f8f76'],hwei:['#ffa25c','#5fd3d6','#c495f2','#f2cf63']};
 const mk=(any)=>{const k=col[mode],p={x:R(0,W),y:any?R(0,H):mode==='vayne'?R(0,H*.8):H+20,s:R(.5,1),a:R(0,6.3),c:k[Math.random()*k.length|0],l:any?R(0,1):0};
  if(mode==='vayne'&&!any)p.x=-30;return p};
 const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};
 const draw=(p,dt)=>{const s=p.s;x.fillStyle=x.strokeStyle=p.c;p.a+=dt;p.l=Math.min(1,p.l+dt*.7);
  if(mode==='vayne'){p.x+=dt*70*s;p.y+=Math.sin(p.a*2)*.35;const w=13*s,f=Math.sin(p.a*11)*w*.5;x.globalAlpha=.8*p.l;x.beginPath();x.moveTo(p.x,p.y);x.quadraticCurveTo(p.x-w*.6,p.y-w*.5-f,p.x-w*1.5,p.y-f);x.quadraticCurveTo(p.x-w*.7,p.y+w*.1,p.x,p.y+w*.45);x.quadraticCurveTo(p.x+w*.7,p.y+w*.1,p.x+w*1.5,p.y-f);x.quadraticCurveTo(p.x+w*.6,p.y-w*.5-f,p.x,p.y);x.fill();return p.x<W+40}
  if(mode==='viego'){p.y-=dt*14*s;p.x+=Math.sin(p.a*.5)*.4;const r=110*s,g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,p.c);g.addColorStop(1,'transparent');x.globalAlpha=.075*p.l;x.fillStyle=g;x.fillRect(p.x-r,p.y-r,r*2,r*2);return p.y>-r}
  if(mode==='hwei'){p.y-=dt*20*s;x.globalAlpha=.34*p.l;x.lineWidth=5*s;x.lineCap='round';const b=26*s;x.beginPath();x.moveTo(p.x,p.y);x.bezierCurveTo(p.x+b,p.y-b*Math.sin(p.a),p.x+b*1.4,p.y+b*Math.cos(p.a),p.x+b*2.4,p.y-b*.4);x.stroke();return p.y>-60}
  if(mode==='ziggs'){p.y-=dt*85*s;p.x+=Math.sin(p.a*3)*1.1;x.globalAlpha=(.45+.45*Math.sin(p.a*7))*p.l;x.beginPath();x.arc(p.x,p.y,2.1*s,0,7);x.fill();return p.y>-10}
  p.y-=dt*(mode==='aphelios'?16:11)*s;p.x+=Math.sin(p.a*.6)*.2;x.globalAlpha=(.18+.32*Math.abs(Math.sin(p.a)))*p.l;x.beginPath();x.arc(p.x,p.y,(mode==='aphelios'?1.9:1.5)*s,0,7);x.fill();return p.y>-10};
 const frame=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;x.clearRect(0,0,W,H);P=P.map(p=>draw(p,dt)?p:mk());x.globalAlpha=1;raf=still.matches?0:requestAnimationFrame(frame)};
 const go=()=>{cancelAnimationFrame(raf);if(!document.hidden)raf=requestAnimationFrame(frame)};
 const fill=()=>{P=Array.from({length:mode==='vayne'?N()/3|0:mode==='viego'?N()/2|0:mode==='hwei'?N()/2|0:N()},()=>mk(true));go()};
 size();addEventListener('resize',()=>{size();fill()});document.addEventListener('visibilitychange',go);still.addEventListener('change',go);
 return{mode(m){if(!col[m])m='runeterra';if(m!==mode||!P.length){mode=m;fill()}}}})();
/* ---- ledger ---- */
const B=[['Bot',['Aphelios','Aphelios','Vayne','Vayne','Ziggs','Ziggs']],['Jungle',Array(6).fill('Viego')],['Mid',['Ziggs','Ziggs','Ziggs','Hwei','Hwei','Hwei']],['Bot',['Aphelios','Aphelios','Vayne','Vayne','Ziggs','Ziggs']],['Jungle',Array(6).fill('Viego')],['Mid',['Ziggs','Ziggs','Ziggs','Hwei','Hwei','Hwei']],['Bot',['Aphelios','Aphelios','Vayne','Vayne','Ziggs','Ziggs']]];
const POOL={Bot:['Aphelios','Vayne','Ziggs'],Jungle:['Viego'],Mid:['Ziggs','Hwei']},CR=['Won','≤5 deaths','CS goal','Even at 15','Again?'],FULL=['Won the game','Five deaths or fewer','Hit the CS goal','Even or ahead at 15 minutes','Wanted to play the role again'];
const COL={Bot:'#9fc6ff',Jungle:'#4fe3b4',Mid:'#ff9d45'},KEY='forty-two-games';
const fresh=()=>B.map(([r,c])=>c.map(n=>({c:n,p:[0,0,0,0,0],d:0})));
let S=fresh();try{const o=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(o)&&o.length===7&&o.every(b=>b.length===6&&b.every(g=>g.p?.length===5)))S=o}catch{}
let saved=true;const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));saved=true}catch{saved=false}};
const sum=g=>g.p.reduce((a,b)=>a+b,0),games=f=>S.flatMap((b,i)=>b.map(g=>({...g,r:B[i][0]}))).filter(g=>g.d&&f(g)),avg=a=>a.length?a.reduce((s,g)=>s+sum(g),0)/a.length:null;
const box=$('#blocks');
function build(){box.innerHTML='';const first=S.findIndex(b=>b.some(g=>!g.d));B.forEach(([r,c],i)=>{const d=document.createElement('details');d.open=i===Math.max(first,0);
 d.innerHTML=`<summary>Block ${i+1}: ${r}<small></small></summary>`;
 S[i].forEach((g,j)=>{const e=document.createElement('div');e.className='game';e.innerHTML=`<span class="ic c-${g.c.toLowerCase()}" aria-hidden="true"></span><select aria-label="Block ${i+1}, game ${j+1} champion">${POOL[r].map(n=>`<option${n===g.c?' selected':''}>${n}</option>`).join('')}</select><div class="pts">${CR.map((t,k)=>`<button type="button" data-k="${k}" aria-pressed="${!!g.p[k]}" title="${FULL[k]}">${t}</button>`).join('')}<button type="button" class="done" aria-pressed="${!!g.d}" title="Count this game, even with no points">Played</button></div>`;
  $('select',e).onchange=v=>{g.c=v.target.value;$('.ic',e).className='ic c-'+g.c.toLowerCase();save();render()};
  $$('button',e).forEach(b=>b.onclick=()=>{if(b.classList.contains('done')){g.d=g.d?0:1;if(!g.d)g.p=[0,0,0,0,0]}else{const k=+b.dataset.k;g.p[k]=g.p[k]?0:1;g.d=1}
   $$('button',e).forEach(q=>q.setAttribute('aria-pressed',q.classList.contains('done')?!!g.d:!!g.p[q.dataset.k]));save();render()});
  d.append(e)});box.append(d)})}
const ROWS=[['Bot','Bot',g=>g.r==='Bot'],['Jungle','Jungle',g=>g.r==='Jungle'],['Mid','Mid',g=>g.r==='Mid']];
const CH=[['Aphelios','Bot',g=>g.c==='Aphelios'],['Vayne','Bot',g=>g.c==='Vayne'],['Ziggs bot','Bot',g=>g.c==='Ziggs'&&g.r==='Bot'],['Viego','Jungle',g=>g.c==='Viego'],['Ziggs mid','Mid',g=>g.c==='Ziggs'&&g.r==='Mid'],['Hwei','Mid',g=>g.c==='Hwei']];
const bar=([n,r,f])=>{const a=games(f),v=avg(a);return `<div class="vb" style="--c:${COL[r]}"><p><span>${n}</span><span>${v===null?'no games yet':v.toFixed(1)+' / 5, '+a.length+(a.length===1?' game':' games')}</span></p><div class="bar"><i style="width:${(v||0)*20}%"></i></div></div>`};
function verdict(){const n=games(()=>1).length,st=ROWS.map(([l,,f])=>{const a=games(f);return{l,n:a.length,v:avg(a),again:a.length?a.filter(g=>g.p[4]).length/a.length:0}}).filter(s=>s.n);
 if(!n)return'Mark your first game and the averages start filling in.';
 if(st.length<3||st.some(s=>s.n<6))return`${n} of 42 games played. You get a first real reading once every role has six games.`;
 st.sort((a,b)=>b.v-a.v);const[a,b]=st,end=n>=42?'':' Keep going, it can still change.';
 if(a.v-b.v<.4){const w=a.again>=b.again?a:b;return a.again===b.again?`${a.l} and ${b.l} are too close to call. Pick the one you look forward to.${end}`:`${a.l} and ${b.l} are close. You wanted ${w.l.toLowerCase()} again more often, so it leads.${end}`}
 return`${a.l} leads by ${(a.v-b.v).toFixed(1)} points a game.${end}`}
function render(){$('#roles').innerHTML=ROWS.map(bar).join('');$('#champs').innerHTML=CH.map(bar).join('');$('#say').textContent=verdict()+(saved?'':' This browser is blocking storage, so copy your scores before closing.');
 $$('#blocks details').forEach((d,i)=>{const p=S[i].filter(g=>g.d);$('small',d).textContent=p.length?`${p.length} of 6, ${p.reduce((s,g)=>s+sum(g),0)} points`:'not started'});
 $$('.path .node').forEach((n,i)=>n.style.setProperty('--p',S[i].filter(g=>g.d).length/6*100))}
$('#copy').onclick=async e=>{const b=e.currentTarget,t=['My 42-game test so far',...ROWS.concat(CH).map(([n,,f])=>{const a=games(f);return a.length?`${n}: ${avg(a).toFixed(1)}/5 over ${a.length} game${a.length===1?"":"s"}, won ${a.filter(g=>g.p[0]).length}`:null}).filter(Boolean),'',...S.flatMap((bl,i)=>bl.map((g,j)=>g.d?`Block ${i+1} game ${j+1}, ${B[i][0]}, ${g.c}: ${FULL.filter((_,k)=>g.p[k]).join('; ')||'no points'}`:null)).filter(Boolean)].join('\n');
 let ok=true;try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}
 b.textContent=ok?'Copied':'Copy failed';setTimeout(()=>b.textContent='Copy my scores',1800)};
$('#reset').onclick=()=>{if(confirm('Clear all your scores? This cannot be undone.')){S=fresh();save();build();render()}};
build();render();pick();
