// 純邏輯：排程、存檔、獎勵。不碰畫面，方便測試。
export const GAPS=[1,3,7,16,35,75];            // 每過一關，隔幾天再見
export const TIER={met:1,caught:2,evolved:4,final:6};
export const REWARD={met:1,caught:5,evolved:10,final:20,trip:2,week:8,start:10};
export const WEEK_GOAL=4, GRID_W=8, GRID_H=8, TILE_COUNT=16, FREE_TILES=4;
export const KEY='cuobot.save.v1';
// 凌晨四點才算換日，熬夜寫的算前一天
export const dayOf=(t=Date.now())=>{const d=new Date(t-4*3600e3);return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
export const weekOf=day=>Math.floor((day+3)/7); // 週一開始
export const fresh=()=>({v:1,points:{},blocks:REWARD.start,base:Array(GRID_W*GRID_H).fill(-1),days:[],weeksPaid:[],trip:null,tripsToday:{day:0,n:0},lastDay:0,trips:0,quiet:false,seen:{},flags:[]});
const int=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
export function clean(raw,bank){ // 壞掉的欄位當沒有，遊戲照樣打得開
  const s=fresh(); if(!raw||typeof raw!=='object'||raw.v!==1)return null;
  for(const [id,p] of Object.entries(raw.points||{})) if(bank.points[id]&&p&&int(p.step,0,6)&&int(p.best,0,7)&&int(p.due,0,1e6))
    s.points[id]={step:p.step,best:p.best,due:p.due,miss:int(p.miss,0,999)?p.miss:0,used:[0,1,2].map(i=>int(p.used?.[i],0,1e6)?p.used[i]:0)};
  if(int(raw.blocks,0,1e6))s.blocks=raw.blocks;
  if(Array.isArray(raw.base)&&raw.base.length===s.base.length)s.base=raw.base.map(x=>int(x,-1,TILE_COUNT-1)?x:-1);
  for(const k of ['days','weeksPaid'])if(Array.isArray(raw[k]))s[k]=[...new Set(raw[k].filter(x=>int(x,0,1e6)))].sort((a,b)=>a-b);
  if(int(raw.tripsToday?.day,0,1e6)&&int(raw.tripsToday?.n,0,99))s.tripsToday={day:raw.tripsToday.day,n:raw.tripsToday.n};
  if(int(raw.lastDay,0,1e6))s.lastDay=raw.lastDay; if(int(raw.trips,0,1e6))s.trips=raw.trips;
  s.quiet=raw.quiet===true; if(raw.seen&&typeof raw.seen==='object')for(const k of Object.keys(raw.seen))if(raw.seen[k]===true)s.seen[k]=true;
  if(Array.isArray(raw.flags))s.flags=raw.flags.filter(f=>typeof f==='string'&&/^[a-z]+-\d-\d#[0-2]$/.test(f)).slice(0,200);
  const t=raw.trip; if(t&&Array.isArray(t.items)&&t.items.length&&int(t.i,0,t.items.length)&&t.items.every(it=>bank.points[it?.pid]&&int(it.v,0,2)&&Array.isArray(it.order)&&[...it.order].sort().join()==='0,1,2,3'))
    s.trip={items:t.items.map(it=>({pid:it.pid,v:it.v,order:it.order,mode:['srs','practice','retry'].includes(it.mode)?it.mode:'practice'})),i:t.i,log:Array.isArray(t.log)?t.log.filter(l=>bank.points[l?.pid]&&typeof l.ok==='boolean'):[],gain:int(t.gain,0,1e5)?t.gain:0,day:int(t.day,0,1e6)?t.day:0,planned:int(t.planned,1,20)?t.planned:t.items.length};
  return s;
}
export function makeBank(subjects){
  const points={},topics=[];
  for(const s of subjects)for(const t of s.topics){topics.push({id:t.id,subject:s.subject,points:t.points.map(p=>p.id)});for(const p of t.points)points[p.id]={...p,topic:t.id,subject:s.subject}}
  return {points,topics,ids:Object.keys(points)};
}
const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function interleave(ids,bank,r){ // 相鄰盡量不同科
  const g={};for(const id of shuffle(ids,r))(g[bank.points[id].subject]??=[]).push(id);
  const out=[];let last='';while(out.length<ids.length){const ks=Object.keys(g).filter(k=>g[k].length);const c=ks.filter(k=>k!==last);const k=(c.length?c:ks).sort((a,b)=>g[b].length-g[a].length)[0];out.push(g[k].pop());last=k}return out;
}
const pickVariant=(p,r)=>{const u=p?.used||[0,0,0],m=Math.min(...u),c=[0,1,2].filter(i=>u[i]===m);return c[Math.floor(r()*c.length)]};
// 第一趟：先兩題一般題暖身，第三題讓阿錯講錯（有抓錯題才用）
const firstVariant=(p,n)=>Math.max(0,p.variants.findIndex(q=>q.type===(n===2&&p.variants.some(x=>x.type==='catch')?'catch':'pick')));
// 新知識點的順序：各科各單元輪流，由單元第一個往後
function newOrder(s,bank){const out=[];for(let k=0;k<5;k++)for(let t=0;t<4;t++)for(const sub of [...new Set(bank.topics.map(x=>x.subject))]){const tp=bank.topics.filter(x=>x.subject===sub)[t];const id=tp?.points[k];if(id&&!s.points[id])out.push(id)}return out}
export const canTrip=(s,day)=>!!s.trip||s.tripsToday.day!==day||s.tripsToday.n<2;
export function startTrip(s,bank,day,r=Math.random){
  if(s.trip)return s.trip; if(!canTrip(s,day))return null;
  const first=s.trips===0, extra=s.tripsToday.day===day&&s.tripsToday.n>0, gap=s.lastDay?day-s.lastDay:0;
  const due=()=>Object.entries(s.points).filter(([,p])=>p.due<=day);
  if(gap>14&&!extra)due().sort((a,b)=>b[1].step-a[1].step).forEach(([,p],i)=>{p.due=day+(i<5?0:1+(i-5)%10)});
  const back=gap>=4&&!extra&&!first;
  let srs=[],fill=[]; const news=newOrder(s,bank);
  const size=first||back?5:extra?4:8;
  if(extra||first)srs=news.slice(0,size);
  else{
    const d=due().sort((a,b)=>back?b[1].step-a[1].step:a[1].due-b[1].due).map(x=>x[0]);
    const quota=back?5:6; srs=d.slice(0,quota);
    if(!back){const n=Math.min(4,Math.max(2,size-srs.length));srs=srs.concat(news.slice(0,n)); if(srs.length<size)srs=srs.concat(d.slice(quota,quota+size-srs.length))}
  }
  if(srs.length<size){const have=new Set(srs);fill=Object.keys(s.points).filter(id=>!have.has(id)).sort((a,b)=>Math.max(...s.points[a].used)-Math.max(...s.points[b].used)).slice(0,size-srs.length)}
  const modes=new Map([...srs.map(x=>[x,'srs']),...fill.map(x=>[x,'practice'])]);
  const order=first?srs:interleave([...modes.keys()],bank,r);
  s.trip={items:order.map((pid,n)=>({pid,v:first?firstVariant(bank.points[pid],n):pickVariant(s.points[pid],r),order:shuffle([0,1,2,3],r),mode:modes.get(pid)})),i:0,log:[],gain:0,day,planned:order.length};
  return s.trip;
}
export function answer(s,bank,choice,{hint=false,day,r=Math.random}){
  const t=s.trip,it=t.items[t.i],q=bank.points[it.pid].variants[it.v],ok=it.order[choice]===q.a;
  const old=s.points[it.pid],p=old||{step:0,best:0,due:day+1,miss:0,used:[0,0,0]};p.used=[...p.used];p.used[it.v]=day;
  const before=p.best,stubborn=p.miss>=3;
  if(it.mode==='retry'){if(ok){p.best=Math.max(p.best,1);p.step=Math.max(p.step,1)}}
  else if(it.mode==='practice'){/* 還沒到期，只練手感 */}
  else if(ok){p.miss=0;
    if(hint&&!stubborn){p.best=Math.max(p.best,1);p.step=Math.max(p.step,1);p.due=day+1}
    else{p.step=Math.min(6,p.step+1);p.best=Math.max(p.best,p.step);p.due=day+GAPS[p.step-1]}
  }else{p.miss++;p.step=Math.min(p.step,1);p.due=day+1}
  s.points[it.pid]=p;
  if(!ok&&it.mode!=='retry')t.items.push({pid:it.pid,v:it.v,order:shuffle(it.order,r),mode:'retry'});
  let gain=0;const ups=[];for(const [k,n] of Object.entries(TIER))if(before<n&&p.best>=n){gain+=REWARD[k];ups.push(k)}
  s.blocks+=gain;t.gain+=gain;t.log.push({pid:it.pid,ok,mode:it.mode});t.i++;
  return {ok,correct:it.order.indexOf(q.a),q,ups,gain,mode:it.mode};
}
export const tripDone=s=>!!s.trip&&s.trip.i>=s.trip.items.length;
export function finishTrip(s,day){
  if(!tripDone(s))return null;const t=s.trip;s.blocks+=REWARD.trip;let week=0;
  if(!s.days.includes(day))s.days.push(day);const w=weekOf(day);
  if(daysThisWeek(s,day)>=WEEK_GOAL&&!s.weeksPaid.includes(w)){s.weeksPaid.push(w);s.blocks+=REWARD.week;week=REWARD.week}
  s.tripsToday=s.tripsToday.day===day?{day,n:s.tripsToday.n+1}:{day,n:1};s.trips++;s.lastDay=day;s.trip=null;
  const main=t.log.filter(l=>l.mode!=='retry');
  return {gain:t.gain+REWARD.trip+week,week,right:main.filter(l=>l.ok).length,total:main.length,pids:[...new Set(t.log.map(l=>l.pid))],tomorrow:Object.values(s.points).filter(p=>p.due<=day+1).length};
}
export const daysThisWeek=(s,day)=>s.days.filter(d=>weekOf(d)===weekOf(day)).length;
export const safeDay=(s,day)=>Math.max(day,s.lastDay||0); // 手機時間被往回調也不會亂
// 怪物型態：0 沒遇見、1 遇見、2 收服、3 進化、4 終極
export function monster(s,topic){const b=topic.points.map(id=>s.points[id]?.best||0),n=k=>b.filter(x=>x>=k).length;
  const stage=n(6)===5?4:n(4)>=4?3:n(2)>=2?2:n(1)>=1?1:0;return {stage,pips:b.map(x=>x>=6?4:x>=4?3:x>=2?2:x>=1?1:0)}}
export const repair=(s,bank)=>Math.round(100*bank.ids.reduce((a,id)=>a+Math.min(s.points[id]?.best||0,4),0)/(bank.ids.length*4));
export const tilesOpen=(s,bank)=>Math.min(TILE_COUNT,FREE_TILES+bank.topics.filter(t=>monster(s,t).stage>=2).length);
export function place(s,bank,cell,tile){ // 放一塊花一塊，拆掉全額還
  if(!int(cell,0,s.base.length-1)||!int(tile,-1,tilesOpen(s,bank)-1)||s.base[cell]===tile)return false;
  const cost=(tile>=0?1:0)-(s.base[cell]>=0?1:0);if(s.blocks<cost)return false;s.blocks-=cost;s.base[cell]=tile;return true}
const sum=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;return h.toString(36)};
export function exportCode(s){const b=btoa(unescape(encodeURIComponent(JSON.stringify(s))));return 'CUO1.'+sum(b)+'.'+b}
export function importCode(code,bank){try{const [h,c,b]=code.replace(/\s/g,'').split('.');if(h!=='CUO1'||sum(b)!==c)return null;return clean(JSON.parse(decodeURIComponent(escape(atob(b)))),bank)}catch{return null}}
