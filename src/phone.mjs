// Drives only the one MOBAFire tab opened for this job. Other tabs are never read or printed.
export const wait=ms=>new Promise(r=>setTimeout(r,ms));
export const CH=/just a moment|un instant|security verif|v[ée]rification de s/i;
export async function withTab(fn){
  const l=await (await fetch('http://127.0.0.1:9333/json/list',{signal:AbortSignal.timeout(8000)})).json();
  const t=l.find(t=>/^https:\/\/www\.mobafire\.com/.test(t.url));if(!t)throw Error('my tab is gone');
  const ws=new WebSocket(t.webSocketDebuggerUrl.replace(/ws:\/\/[^/]+/,'ws://127.0.0.1:9333'));await new Promise((r,j)=>{ws.onopen=r;ws.onerror=()=>j(Error('ws'));setTimeout(()=>j(Error('ws timeout')),8000)});
  let id=0;const p=new Map();ws.onmessage=m=>{const d=JSON.parse(m.data);if(p.has(d.id)){p.get(d.id)(d);p.delete(d.id)}};
  const send=(method,params={})=>new Promise(r=>{const k=++id;p.set(k,r);setTimeout(()=>{if(p.delete(k))r({})},9000);ws.send(JSON.stringify({id:k,method,params}))});
  const ev=async e=>(await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true})).result?.result?.value;
  const ready=async()=>{for(let i=0;i<20;i++){const s=await ev('[document.readyState,document.title,document.body?document.body.innerText.length:0].join("|")');if(s&&!CH.test(s)&&/^(interactive|complete)/.test(s)&&+s.split('|').pop()>1500)return s;await wait(800)}return 'NOT READY '+await ev('document.title')};
  const go=async u=>{await send('Page.navigate',{url:u});await wait(1200);return ready()};
  try{return await fn({go,ev,ready})}finally{ws.close()}
}
