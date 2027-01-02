// 自動備份：存檔有變就傳到後台，換手機打開同一個連結會自己接回來。沒有連結的人照舊只存在手機裡。
// 網址 #k=… 是孩子的（可讀可寫），#v=… 是家人的（只能看）。井字號後面的字不會傳給網站主機。
const API=globalThis.CUO_API||'https://cuobot-backup.treefar.workers.dev',META='cuobot.sync.v1';
const pick=t=>(String(t||'').match(/#(?:k=(k[\w-]{43})|v=(v[\w-]{43}))$/)||[]).slice(1);
const [hk,hv]=pick(location.hash);
export const VIEW=hv||'';
const ask=(path,key,o={})=>fetch(API+path,{cache:'no-store',...o,signal:o.keepalive?undefined:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+key,...(o.body?{'Content-Type':'application/json'}:{})}});
const body=async r=>{if(!r.ok)throw Object.assign(new Error('備份 '+r.status),{code:r.status});return r.json()};
export const look=()=>ask('/now',VIEW).then(body);
let m={k:'',rev:0,dirty:true,at:0},app=null,timer=0,seq=0,ready=false,busy=null,wait=0;
const read=()=>{try{const x=JSON.parse(localStorage.getItem(META));if(/^k[\w-]{43}$/.test(x?.k))m={k:x.k,rev:x.rev|0,dirty:x.dirty!==false,at:+x.at||0}}catch{}};
const keep=()=>{try{localStorage.setItem(META,JSON.stringify(m))}catch{}};
export const state=()=>({on:!!m.k,ok:ready&&!m.dirty,at:m.at,bad:state.bad||0});
// app：{get 目前存檔, set 換成這份, merge 合併兩份, empty 是不是全新, calm 現在換掉會不會打斷他}
export function start(a){app=a;read();if(hk&&hk!==m.k){m={k:hk,rev:0,dirty:true,at:0};keep()}if(!m.k)return;
 const again=()=>{ready=false;run()};addEventListener('online',again);document.addEventListener('visibilitychange',()=>document.hidden?leave():again());addEventListener('pagehide',leave);run()}
export function join(link){const [k]=pick(String(link).trim());if(!k)return false;if(location.hash==='#k='+k)location.reload();else location.hash='k='+k;return true}
export function touch(){if(!m.k)return;seq++;if(!m.dirty){m.dirty=true;keep()}if(!timer)timer=setTimeout(()=>{timer=0;run()},12000)}
// 畫面關掉前把還沒傳的送出去。瀏覽器規定這種只能送 64 KB，太大就等下次打開再傳
function leave(){if(!ready||!m.dirty||busy)return;const b=JSON.stringify({base:m.rev,data:app.get()});if(b.length>6e4)return void run();const n=seq;ask('/now',m.k,{method:'PUT',body:b,keepalive:true}).then(body).then(r=>done(r,n)).catch(()=>{ready=false})}
function done(r,n){m.rev=r.rev;m.at=r.at;m.dirty=seq!==n;keep();if(m.dirty)touch()}
async function pull(){const r=await ask('/now',m.k).then(body),mine=app.get();
 if(r.rev!==m.rev){ // 後台有別台傳的新進度
  if(r.data&&!app.calm())return false;
  const x=r.data&&(app.empty(mine)||!m.dirty?r.data:app.merge(mine,r.data));const same=r.data&&(app.empty(mine)||!m.dirty);
  if(x&&!app.set(x))throw new Error('後台的紀錄讀不懂');m.rev=r.rev;m.at=r.at;m.dirty=!same;keep()}
 state.bad=0;return ready=true}
export function run(extra){if(!m.k)return Promise.resolve(false);if(busy)return busy.then(()=>extra?run(extra):m.dirty?false:true);
 return busy=(async()=>{await null;try{if(!ready&&!await pull())return false;
  if(m.dirty||extra){const n=seq;let r=await ask('/now',m.k,{method:'PUT',body:JSON.stringify({base:m.rev,data:app.get(),...extra})});
   if(r.status===409){ready=false;if(!await pull())return false;if(!m.dirty)return true;r=await ask('/now',m.k,{method:'PUT',body:JSON.stringify({base:m.rev,data:app.get()})})}
   done(await body(r),n)}wait=0;state.bad=0;return true}
  catch(e){state.bad=e.code||1;if(e.code!==401){wait=Math.min(wait*2||3e4,6e5);clearTimeout(timer);timer=setTimeout(()=>{timer=0;run()},wait)}return false}
  finally{busy=null}})()}
export const idle=()=>{if(m.k&&!ready)run()}; // 回主畫面時補做剛才怕打斷而沒做的
export const olds=()=>ask('/old',m.k).then(body),old=at=>ask('/old/'+at,m.k).then(body);
// iPhone 加到主畫面會另開一個空的存檔，所以讓主畫面記住帶鑰匙的網址
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
if(!VIEW)read();if(VIEW||ios&&(hk||m.k))document.querySelector('link[rel=manifest]')?.remove();
if(ios&&!VIEW&&!hk&&m.k)history.replaceState(null,'',location.pathname+location.search+'#k='+m.k);
addEventListener('hashchange',()=>location.reload());
