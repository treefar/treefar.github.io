// 純邏輯：排程、存檔、獎勵。不碰畫面，方便測試。
export const GAPS=[1,3,7,16,35,75];            // 每過一關，隔幾天再見
export const TIER={met:1,caught:2,evolved:4,final:6};
export const REWARD={met:1,caught:5,evolved:10,final:20,trip:2,week:8,start:10,long:5};
export const TABS=['chinese','english','math','biology','physics','earth','history','geography','civics'];
export const MAIN_SIZE=10, SUB_SIZE=6, SUB_MAX=2, NEW_MAX=6, SUB_NEW=2, AHEAD=15, LAND_COST=[60,120,200];
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
// 各學期內容哪天起自動併入每日出發；在那之前可以自己點開。最後一個月不再出新的
export const SEM_DAY={71:0,72:0,81:0,82:D(2027,6,1),91:D(2027,12,1),92:D(2028,3,1)}, NO_NEW=D(2028,4,15);
// 夥伴：這幾科合計收服幾隻就加入
export const BUDDY={cuo:null,mage:{tabs:['math'],n:1},raven:{tabs:['chinese','english'],n:2},stone:{tabs:['history','geography','civics'],n:3},alien:{tabs:['biology','physics','earth'],n:3}};
// 四座島：夥伴加入，他的島就開
export const ISLE={math:'mage',lang:'raven',social:'stone',nature:'alien'};
export const isleOf=tab=>Object.keys(ISLE).find(k=>BUDDY[ISLE[k]].tabs.includes(tab))||'';
export const isleOpen=(s,k)=>!k||s.met.includes(ISLE[k]);
export const WEEK_GOAL=4, GRID_W=8, GRID_H=8, BASE_TILES=16, SET_TILES=8, TILE_COUNT=BASE_TILES+4*SET_TILES, FREE_TILES=4, LOOK=[25,50,75];
export const KEY='cuobot.save.v1';
// 凌晨四點才算換日，熬夜寫的算前一天
export const dayOf=(t=Date.now())=>{const d=new Date(t-4*3600e3);return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
export const weekOf=day=>Math.floor((day+3)/7); // 週一開始
export const fresh=()=>({v:1,points:{},blocks:REWARD.start,base:Array(GRID_W*GRID_H).fill(-1),days:[],weeksPaid:[],trip:null,tripsToday:{day:0,n:0},lastDay:0,trips:0,quiet:false,mute:false,seen:{},flags:[],long:{},open:[],buddy:'cuo',met:[],subs:{day:0,n:0},news:{day:0,n:0},bounty:{day:0,tab:''},deco:Array(GRID_W*GRID_H).fill(''),lands:[],hist:{},goal:'',scene:'',landScene:['','','',''],look:0});
const int=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi;
export function clean(raw,bank){ // 壞掉的欄位當沒有，遊戲照樣打得開
  const s=fresh(); if(!raw||typeof raw!=='object'||raw.v!==1)return null;
  for(const [id,p] of Object.entries(raw.points||{})) if(bank.points[id]&&p&&int(p.step,0,6)&&int(p.best,0,7)&&int(p.due,0,1e6))
    s.points[id]={step:p.step,best:p.best,due:p.due,miss:int(p.miss,0,999)?p.miss:0,used:[0,1,2].map(i=>int(p.used?.[i],0,1e6)?p.used[i]:0),...(int(p.n,1,1e5)&&int(p.bad,0,p.n)?{n:p.n,bad:p.bad}:{})};
  if(int(raw.blocks,0,1e6))s.blocks=raw.blocks;if(int(raw.look,0,LOOK.length))s.look=raw.look;
  const ids=new Set(bank.topics.map(t=>t.id)),used=new Set(),tiles=a=>Array.isArray(a)&&a.length===s.base.length?a.map(x=>int(x,-1,TILE_COUNT-1)?x:-1):null;
  const decos=(a,b)=>b.map((t,i)=>{const d=Array.isArray(a)?a[i]:'';if(t<0||!ids.has(d)||used.has(d))return '';used.add(d);return d});
  s.base=tiles(raw.base)||s.base;s.deco=decos(raw.deco,s.base);
  if(Array.isArray(raw.lands))s.lands=raw.lands.slice(0,LAND_COST.length).map(l=>{const b=tiles(l?.base)||fresh().base;return {base:b,deco:decos(l?.deco,b)}});
  if(Array.isArray(raw.open))s.open=[...new Set(raw.open.filter(x=>ids.has(x)))];
  if(Array.isArray(raw.met))s.met=[...new Set(raw.met.filter(x=>BUDDY[x]))];
  if(BUDDY[raw.goal]&&!s.met.includes(raw.goal))s.goal=raw.goal;
  const sc=k=>ISLE[k]&&isleOpen(s,k)?k:'';s.scene=sc(raw.scene);s.landScene=[0,1,2,3].map(i=>sc(raw.landScene?.[i]));
  for(const [d,h] of Object.entries(raw.hist||{}))if(/^\d{1,6}$/.test(d)&&h&&typeof h==='object'){const t={};for(const k of TABS)if(int(h.t?.[k]?.[1],1,9999)&&int(h.t[k][0],0,h.t[k][1]))t[k]=[h.t[k][0],h.t[k][1]];s.hist[d]={t,h:int(h.h,0,9999)?h.h:0,s:int(h.s,0,86400)?h.s:0}}
  if(raw.buddy in BUDDY&&buddyOpen(s,bank,raw.buddy))s.buddy=raw.buddy;
  for(const k of ['subs','news'])if(int(raw[k]?.day,0,1e6)&&int(raw[k]?.n,0,99))s[k]={day:raw[k].day,n:raw[k].n};
  if(int(raw.bounty?.day,0,1e6)&&TABS.includes(raw.bounty.tab))s.bounty={day:raw.bounty.day,tab:raw.bounty.tab};
  for(const k of ['days','weeksPaid'])if(Array.isArray(raw[k]))s[k]=[...new Set(raw[k].filter(x=>int(x,0,1e6)))].sort((a,b)=>a-b);
  if(int(raw.tripsToday?.day,0,1e6)&&int(raw.tripsToday?.n,0,99))s.tripsToday={day:raw.tripsToday.day,n:raw.tripsToday.n};
  if(int(raw.lastDay,0,1e6))s.lastDay=raw.lastDay; if(int(raw.trips,0,1e6))s.trips=raw.trips;
  s.quiet=raw.quiet===true;s.mute=raw.mute===true; if(raw.seen&&typeof raw.seen==='object')for(const k of Object.keys(raw.seen))if(raw.seen[k]===true)s.seen[k]=true;
  if(Array.isArray(raw.flags))s.flags=raw.flags.filter(f=>typeof f==='string'&&/^[a-z]+-\d{1,2}-\d#[0-2]$/.test(f)).slice(0,200);
  const t=raw.trip; if(t&&Array.isArray(t.items)&&t.items.length&&int(t.i,0,t.items.length)&&t.items.every(it=>bank.points[it?.pid]&&int(it.v,0,2)&&Array.isArray(it.order)&&[...it.order].sort().join()==='0,1,2,3'))
    s.trip={items:t.items.map(it=>({pid:it.pid,v:it.v,order:it.order,mode:['srs','practice','retry'].includes(it.mode)?it.mode:'practice'})),i:t.i,log:Array.isArray(t.log)?t.log.filter(l=>bank.points[l?.pid]&&typeof l.ok==='boolean'):[],gain:int(t.gain,0,1e5)?t.gain:0,day:int(t.day,0,1e6)?t.day:0,kind:['main','sub','free'].includes(t.kind)?t.kind:'main',tab:TABS.includes(t.tab)?t.tab:'',unit:ids.has(t.unit)?t.unit:'',planned:int(t.planned,1,20)?t.planned:t.items.length};
  for(const [id,x] of Object.entries(raw.long||{}))if(/^l[mw]-\d{1,2}$/.test(id)&&int(x?.n,1,9999)&&int(x.best,0,4))s.long[id]={n:x.n,best:x.best,day:int(x.day,0,1e6)?x.day:0};
  return s;
}
// 手寫題是自己評的，所以方塊只看有沒有寫完，每題第一次給，不看分數
export function logLong(s,id,score,day){const old=s.long[id];s.long[id]={n:(old?.n||0)+1,best:Math.max(old?.best||0,score),day};if(old)return 0;s.blocks+=REWARD.long;return REWARD.long}
// 每題難度 1 簡單、2 普通、3 難（content/level.json）
export const lv=q=>q.lv||2;
export function makeBank(units){
  const points={},topics=[];
  for(const u of units){topics.push({...u,points:u.points.map(p=>p.id)});for(const p of u.points)points[p.id]={...p,topic:u.id,tab:u.tab,low:Math.min(...p.variants.map(lv))}}
  topics.sort((a,b)=>a.sem-b.sem); // 清單一律照學期排
  return {points,topics,ids:Object.keys(points)};
}
const started=(s,t)=>t.points.filter(id=>s.points[id]).length;
export const isOpen=(s,t,day)=>day>=SEM_DAY[t.sem]||s.open.includes(t.id)||started(s,t)>0;
export const openTopics=(s,bank,day,tab)=>bank.topics.filter(t=>(!tab||t.tab===tab)&&isOpen(s,t,day));
const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function interleave(ids,bank,r,last=''){ // 相鄰盡量不同科
  const g={};for(const id of shuffle(ids,r))(g[bank.points[id].tab]??=[]).push(id);
  const out=[];while(out.length<ids.length){const ks=Object.keys(g).filter(k=>g[k].length);const c=ks.filter(k=>k!==last);const k=(c.length?c:ks).sort((a,b)=>g[b].length-g[a].length)[0];out.push(g[k].pop());last=k}return out;
}
// 同一個知識點三題怎麼挑：第一次見、或上次答錯，出最簡單的；還沒收服前先避開難題；其餘挑最久沒出的，一樣久就先簡單
const pickVariant=(p,r,vs)=>{const u=p?.used||[0,0,0],low=Math.min(...vs.map(lv));let c=[0,1,2];
  if(!p||p.miss>0)c=c.filter(i=>lv(vs[i])===low);else if(p.step<2){const e=c.filter(i=>lv(vs[i])<3);if(e.length>1)c=e}
  const m=Math.min(...c.map(i=>u[i]));c=c.filter(i=>u[i]===m);const l=Math.min(...c.map(i=>lv(vs[i])));c=c.filter(i=>lv(vs[i])===l);return c[Math.floor(r()*c.length)]};
// 一趟的順序由淺入深：同樣難度，學過的排在新的前面
const ramp=(s,bank,items,r)=>{const g={};for(const x of items){const k=lv(bank.points[x[0]].variants[x[1]])*2+(s.points[x[0]]?0:1);(g[k]??=[]).push(x)}
  const out=[];for(const k of Object.keys(g).sort((a,b)=>a-b)){const a=g[k];for(const id of interleave(a.map(x=>x[0]),bank,r,out.length?bank.points[out.at(-1)[0]].tab:''))out.push(a.splice(a.findIndex(x=>x[0]===id),1)[0])}return out};
// 第一趟：先兩題一般題暖身，第三題讓阿錯講錯（有抓錯題才用）
const firstVariant=(p,n)=>{const want=n===2&&p.variants.some(x=>x.type==='catch')?'catch':'pick',c=[0,1,2].filter(i=>p.variants[i].type===want).sort((a,b)=>lv(p.variants[a])-lv(p.variants[b]));return c[0]??0};
// 新知識點：每次從「開始得最少的科」拿，同一科一個單元出完才換下一個
function newOrder(s,bank,day,max,scope){
  const q=TABS.map(tab=>{const ts=openTopics(s,bank,day,tab);const all=ts.flatMap(t=>t.points),use=scope?ts.filter(scope):ts;
    const left=[...use].sort((a,b)=>(started(s,b)>0)-(started(s,a)>0)||a.sem-b.sem).flatMap(t=>t.points.filter(id=>!s.points[id]).sort((a,b)=>bank.points[a].low-bank.points[b].low)); // 同一單元先教有簡單題的
    return {tab,n:all.filter(id=>s.points[id]).length,all:all.length,left}}).filter(x=>x.left.length);
  // 有目標夥伴時，每趟先留最多兩個新的給他那幾科，同一單元湊滿兩個才換下一個（收服要兩個）
  const aim=!scope&&BUDDY[s.goal],ts=aim?openTopics(s,bank,day).filter(t=>aim.tabs.includes(t.tab)):[],out=[];
  if(aim&&ts.filter(t=>started(s,t)>=2).length<=aim.n){const pick=ts.filter(t=>started(s,t)<2&&!tooFar(s,bank,day,t.tab)).sort((a,b)=>started(s,b)-started(s,a)||a.sem-b.sem);
    for(const t of pick){const c=q.find(x=>x.tab===t.tab);for(const id of c?c.left.filter(id=>t.points.includes(id)).slice(0,2-started(s,t)):[])if(out.length<Math.min(2,max)){out.push(id);c.left.splice(c.left.indexOf(id),1);c.n++}}}
  while(out.length<max){const c=q.filter(x=>x.left.length).sort((a,b)=>a.n/a.all-b.n/b.all)[0];if(!c)break;out.push(c.left.shift());c.n++}return out}
const used=(c,day)=>c.day===day?c.n:0;
export const canMain=(s,day)=>used(s.tripsToday,day)<1;
export const subsLeft=(s,day)=>Math.max(0,SUB_MAX-used(s.subs,day));
const newsLeft=(s,day)=>day>=NO_NEW?0:Math.max(0,(Object.keys(s.points).length<12?9:NEW_MAX)-used(s.news,day));
// 照每週來 4 天算，要在下一批內容開放前把現有的碰完，每趟該出幾個新的（2 或 3）
const pace=(s,bank,day)=>{const end=Math.min(...Object.values(SEM_DAY).filter(d=>d>day),NO_NEW),left=openTopics(s,bank,day).reduce((a,t)=>a+t.points.length-started(s,t),0);return Math.min(3,Math.max(2,Math.ceil(left/Math.max(1,(end-day)*WEEK_GOAL/7))))};
// 某科衝太前面：比各科中位數多出很多，就先等等其他科
export function tooFar(s,bank,day,tab){const n=TABS.filter(t=>openTopics(s,bank,day,t).length).map(t=>[t,bank.topics.filter(x=>x.tab===t).reduce((a,x)=>a+started(s,x),0)]);
  const v=n.map(x=>x[1]).sort((a,b)=>a-b),mid=v[Math.floor(v.length/2)]||0;return (n.find(x=>x[0]===tab)?.[1]||0)-mid>=AHEAD}
export function bountyTab(s,bank,day){ // 今日懸賞：最久沒碰的科，一天只定一次
  if(s.bounty.day===day&&s.bounty.tab)return s.bounty.tab;
  const c=TABS.map((tab,i)=>{const ts=openTopics(s,bank,day,tab),ps=ts.flatMap(t=>t.points);return {tab,n:ts.length,last:Math.max(0,...ps.map(id=>s.points[id]?Math.max(...s.points[id].used):0)),got:ts.filter(t=>monster(s,t).stage>=2).length/(ts.length||1),r:(i+day)%TABS.length}}).filter(x=>x.n);
  c.sort((a,b)=>a.last-b.last||a.got-b.got||a.r-b.r);s.bounty={day,tab:c[0].tab};return c[0].tab}
export const dueIn=(s,bank,day,tab)=>Object.entries(s.points).filter(([id,p])=>p.due<=day&&bank.points[id].tab===tab).length;
export const canTrip=(s,day)=>!!s.trip||canMain(s,day);
// kind：main 每日出發（混科）、sub 自選（算進度）、free 純練習（不算進度、沒方塊、不限次）
export function startTrip(s,bank,day,r=Math.random,{kind='main',tab='',unit=''}={}){
  if(s.trip)return s.trip;
  const mk=(items,x={})=>{if(!items.length)return null;s.trip={items:items.map(([pid,v,mode])=>({pid,v,order:shuffle([0,1,2,3],r),mode})),i:0,log:[],gain:0,day,kind,tab:tab||(unit?bank.topics.find(t=>t.id===unit).tab:''),unit,planned:items.length,...x};return s.trip};
  const pv=id=>pickVariant(s.points[id],r,bank.points[id].variants),oldest=(a,b)=>Math.max(...s.points[a].used)-Math.max(...s.points[b].used);
  if(kind!=='main'){
    if(kind==='sub'&&!subsLeft(s,day))return null;
    const scope=t=>unit?t.id===unit:t.tab===tab,ts=openTopics(s,bank,day).filter(scope),ids=ts.flatMap(t=>t.points),subj=ts[0]?.tab;
    if(kind==='free'){const all=shuffle(ids.flatMap(id=>[0,1,2].map(v=>[id,v,'practice'])),r),out=[];
      for(let pass=0;pass<3&&out.length<10;pass++)for(const q of all)if(out.length<10&&!out.includes(q)&&out.filter(o=>o[0]===q[0]).length<=pass)out.push(q);return mk(ramp(s,bank,out,r))}
    const due=ids.filter(id=>s.points[id]?.due<=day).sort((a,b)=>s.points[a].due-s.points[b].due).slice(0,SUB_SIZE);
    const news=!subj||tooFar(s,bank,day,subj)?[]:newOrder(s,bank,day,Math.min(SUB_NEW,newsLeft(s,day),SUB_SIZE-due.length),scope);
    const rest=ids.filter(id=>s.points[id]&&!due.includes(id)).sort(oldest),out=[...due.map(id=>[id,pv(id),'srs']),...news.map(id=>[id,pv(id),'srs'])];
    for(const id of rest)if(out.length<SUB_SIZE)out.push([id,pv(id),'practice']);
    for(const [id,v] of news.flatMap(id=>[0,1,2].map(v=>[id,v])).sort((a,b)=>lv(bank.points[a[0]].variants[a[1]])-lv(bank.points[b[0]].variants[b[1]])))if(out.length<SUB_SIZE&&!out.some(o=>o[0]===id&&o[1]===v))out.push([id,v,'practice']); // 新單元題數不夠，就拿同一點的另外兩題練手感
    return mk(ramp(s,bank,out,r))}
  if(!canMain(s,day))return null;
  const first=s.days.length===0, gap=s.lastDay?day-s.lastDay:0, back=gap>=4&&!first;
  const due=()=>Object.entries(s.points).filter(([,p])=>p.due<=day);
  if(gap>14)due().sort((a,b)=>b[1].step-a[1].step).forEach(([,p],i)=>{p.due=day+(i<5?0:1+(i-5)%10)});
  const size=first||back?5:MAIN_SIZE;let srs=[];
  if(first&&!Object.keys(s.points).length)srs=newOrder(s,bank,day,size);
  else{
    const d=due().sort((a,b)=>back?b[1].step-a[1].step:day>=NO_NEW?a[1].step-b[1].step||b[1].miss-a[1].miss:(a[1].step>=4)-(b[1].step>=4)||a[1].due-b[1].due) /* 還沒記牢的先排 */.map(x=>x[0]);
    const want=back?0:Math.max(pace(s,bank,day),size-d.length); // 新的每趟都留位子，不然三年內容碰不完
    const news=newOrder(s,bank,day,Math.min(want,newsLeft(s,day)));srs=d.slice(0,size-news.length).concat(news)}
  const have=new Set(srs),fill=Object.keys(s.points).filter(id=>!have.has(id)).sort(oldest).slice(0,Math.max(0,size-srs.length));
  const modes=new Map([...srs.map(x=>[x,'srs']),...fill.map(x=>[x,'practice'])]);
  if(first&&!fill.length)return mk(srs.sort((a,b)=>bank.points[a].low-bank.points[b].low).map((pid,n)=>[pid,firstVariant(bank.points[pid],n),modes.get(pid)]));
  return mk(ramp(s,bank,[...modes.keys()].map(pid=>[pid,pv(pid),modes.get(pid)]),r));
}
// 答錯的觀念趟尾再考一次：換同一個知識點的另一題，不能比原本難；真的沒有才出原題
const again=(s,t,it,vs,r)=>{const u=s.points[it.pid]?.used||[0,0,0];let c=[0,1,2].filter(i=>lv(vs[i])<=lv(vs[it.v])&&!t.items.some(x=>x.pid===it.pid&&x.v===i));
  if(!c.length)return {pid:it.pid,v:it.v,order:shuffle(it.order,r),mode:'retry'};
  const m=Math.min(...c.map(i=>u[i]));c=c.filter(i=>u[i]===m);return {pid:it.pid,v:c[Math.floor(r()*c.length)],order:shuffle(it.order,r),mode:'retry'}};
// 每天的作答紀錄，給家長頁用：各科第一次作答的對錯、看提示幾次、花幾秒。留 400 天
function note(s,day,tab,ok,mode,hint,sec){const h=s.hist[day]??={t:{},h:0,s:0};h.s=Math.min(86400,h.s+Math.max(0,Math.min(90,Math.round(sec)||0)));
  if(mode!=='retry'){const a=h.t[tab]??=[0,0];a[1]++;if(ok)a[0]++;if(hint)h.h++}
  for(const d of Object.keys(s.hist))if(d<day-400)delete s.hist[d]}
export function answer(s,bank,choice,{hint=false,day,r=Math.random,sec=0}){
  const t=s.trip,it=t.items[t.i],q=bank.points[it.pid].variants[it.v],ok=it.order[choice]===q.a;
  const old=s.points[it.pid],vs=bank.points[it.pid].variants;note(s,day,bank.points[it.pid].tab,ok,it.mode,hint,sec);
  if(t.kind==='free'){ // 純練習：不建立、不加分，只有答錯會讓已經學過的提早回來
    if(old&&!ok)old.due=Math.min(old.due,day+1);if(!ok&&it.mode!=='retry')t.items.push(again(s,t,it,vs,r));
    t.log.push({pid:it.pid,ok,mode:it.mode});t.i++;return {ok,correct:it.order.indexOf(q.a),q,ups:[],gain:0,mode:it.mode}}
  const p=old||{step:0,best:0,due:day+1,miss:0,used:[0,0,0]};p.used=[...p.used];p.used[it.v]=day;if(!old)s.news={day,n:used(s.news,day)+1};
  if(it.mode!=='retry'){p.n=(p.n||0)+1;p.bad=(p.bad||0)+(ok?0:1)}
  const tp=bank.topics.find(x=>x.id===bank.points[it.pid].topic),was=monster(s,tp).stage;const before=p.best,stubborn=p.miss>=3;
  if(it.mode==='retry'){if(ok){p.best=Math.max(p.best,1);p.step=Math.max(p.step,1)}}
  else if(it.mode==='practice'){if(!ok)p.due=Math.min(p.due,day+1)} // 還沒到期：答對不加階，答錯明天再考
  else if(ok){p.miss=0;
    if(hint&&!stubborn){p.best=Math.max(p.best,1);p.step=Math.max(p.step,1);p.due=day+1}
    else{p.step=Math.min(6,p.step+1);p.best=Math.max(p.best,p.step);p.due=day+GAPS[p.step-1]}
  }else{p.miss++;p.step=p.step>=4?p.step-2:Math.min(p.step,1);p.due=day+1} // 已經記牢的只退兩階
  s.points[it.pid]=p;
  if(!ok&&it.mode!=='retry')t.items.push(again(s,t,it,vs,r));
  let gain=0;const ups=[];for(const [k,n] of Object.entries(TIER))if(before<n&&p.best>=n){gain+=REWARD[k];ups.push(k)}
  if(t.kind==='sub'&&t.tab===s.bounty.tab&&s.bounty.day===day)gain*=2;
  const now=monster(s,tp).stage,up=now>was&&now>=2?now:0; // 怪物真的升級才算：2 收服、3 進化、4 終極
  s.blocks+=gain;t.gain+=gain;t.log.push({pid:it.pid,ok,mode:it.mode,...(up?{up}:{})});t.i++;
  return {ok,correct:it.order.indexOf(q.a),q,ups,up,was,gain,mode:it.mode};
}
export const tripDone=s=>!!s.trip&&s.trip.i>=s.trip.items.length;
export function finishTrip(s,day){
  if(!tripDone(s))return null;const t=s.trip,main=t.kind==='main',bounty=t.kind==='sub'&&t.tab===s.bounty.tab&&s.bounty.day===day;let week=0,end=t.kind==='free'?0:REWARD.trip*(bounty?2:1);
  if(main){if(!s.days.includes(day))s.days.push(day);const w=weekOf(day);
    if(daysThisWeek(s,day)>=WEEK_GOAL&&!s.weeksPaid.includes(w)){s.weeksPaid.push(w);week=REWARD.week}
    s.tripsToday={day,n:used(s.tripsToday,day)+1}}
  else if(t.kind==='sub')s.subs={day,n:used(s.subs,day)+1};
  s.blocks+=end+week;s.trips++;if(t.kind!=='free')s.lastDay=day;s.trip=null;
  const done=t.log.filter(l=>l.mode!=='retry');
  return {kind:t.kind,tab:t.tab,unit:t.unit,bounty,gain:t.gain+end+week,week,right:done.filter(l=>l.ok).length,total:done.length,pids:[...new Set(t.log.map(l=>l.pid))],up:t.log.filter(l=>int(l.up,2,4)).map(l=>[l.pid,l.up])};
}
export const daysThisWeek=(s,day)=>s.days.filter(d=>weekOf(d)===weekOf(day)).length;
export const safeDay=(s,day)=>Math.max(day,s.lastDay||0); // 手機時間被往回調也不會亂
// 家長頁的數字：最近 30 天各科第一次作答、今天該複習幾題、一直錯的知識點
export function report(s,bank,day,span=30){
  const ds=Object.keys(s.hist).map(Number).filter(d=>d<=day).sort((a,b)=>a-b),near=ds.filter(d=>d>day-span),two=ds.filter(d=>d>day-14);
  const tabs=TABS.map(tab=>{const a=near.reduce((a,d)=>{const x=s.hist[d].t[tab];return x?[a[0]+x[0],a[1]+x[1]]:a},[0,0]);return {tab,ok:a[0],n:a[1],due:dueIn(s,bank,day,tab)}});
  const weak=Object.entries(s.points).filter(([,p])=>p.bad>0&&p.step<4&&(p.miss>0||p.bad>1)).sort(([,a],[,b])=>(b.miss>0)-(a.miss>0)||b.bad-a.bad||b.bad/b.n-a.bad/a.n).slice(0,5).map(([pid,p])=>({pid,n:p.n,bad:p.bad}));
  return {since:ds[0]??null,tabs,weak,came:new Set([...ds,...s.days]),min:two.length?Math.round(two.reduce((a,d)=>a+s.hist[d].s,0)/two.length/60):0,hints:near.reduce((a,d)=>a+s.hist[d].h,0)}}
// 怪物型態：0 沒遇見、1 遇見、2 收服、3 進化、4 終極
export function monster(s,topic){const b=topic.points.map(id=>s.points[id]?.best||0),n=k=>b.filter(x=>x>=k).length;
  const stage=n(6)===b.length?4:n(4)>=b.length-1?3:n(2)>=2?2:n(1)>=1?1:0;return {stage,pips:b.map(x=>x>=6?4:x>=4?3:x>=2?2:x>=1?1:0)}}
// 離下一階段還差幾個知識點
export const need=(s,topic)=>{const {stage,pips}=monster(s,topic),n=k=>pips.filter(x=>x>=k).length;return [2-n(2),2-n(2),pips.length-1-n(3),pips.length-n(4),0][stage]};
export const nearest=(s,bank)=>bank.topics.map(t=>({t,stage:monster(s,t).stage,n:need(s,t)})).filter(x=>x.stage>0&&x.stage<4).sort((a,b)=>a.n-b.n||a.stage-b.stage)[0]||null;
// 修復度的分母只算已開放的範圍
export const repair=(s,bank,day)=>{const ids=openTopics(s,bank,day).flatMap(t=>t.points);return Math.ceil(100*ids.reduce((a,id)=>a+Math.min(s.points[id]?.best||0,4),0)/(ids.length*4))};
export const caught=(s,bank,tabs)=>bank.topics.filter(t=>(!tabs||tabs.includes(t.tab))&&monster(s,t).stage>=2).length;
export const buddyOpen=(s,bank,b)=>!BUDDY[b]||caught(s,bank,BUDDY[b].tabs)>=BUDDY[b].n;
// 阿錯的外觀：修復度跨過 25、50、75 各換一次。新學期開放會讓修復度變低，換過的不倒退
export const lookOf=(s,bank,day)=>{const r=repair(s,bank,day);return Math.max(s.look,LOOK.filter(x=>r>=x).length)};
// 前 16 種方塊看收服幾隻；後面每座島 8 種，看那座島的科目進化幾隻
export const tilesOpen=(s,bank)=>Math.min(BASE_TILES,FREE_TILES+caught(s,bank));
export const evolved=(s,bank,k)=>bank.topics.filter(t=>isleOf(t.tab)===k&&monster(s,t).stage>=3).length;
const setOf=i=>Object.keys(ISLE)[Math.floor((i-BASE_TILES)/SET_TILES)];
export const tileOpen=(s,bank,i)=>i<BASE_TILES?i<tilesOpen(s,bank):(i-BASE_TILES)%SET_TILES<evolved(s,bank,setOf(i));
// 這趟新解鎖哪些方塊；up 是 finishTrip 給的升級清單
export function newTiles(s,bank,up){const out=[],add=(from,had,now,max)=>{for(let i=had;i<Math.min(now,max);i++)out.push(from+i)},n=(st,k)=>up.filter(([pid,x])=>x===st&&(!k||isleOf(bank.points[pid].tab)===k)).length;
  const c=FREE_TILES+caught(s,bank);add(0,c-n(2),c,BASE_TILES);
  Object.keys(ISLE).forEach((k,i)=>{const e=evolved(s,bank,k);add(BASE_TILES+i*SET_TILES,e-n(3,k),e,SET_TILES)});return out}
export const landOf=(s,n)=>n?s.lands[n-1]:s;
export function buyLand(s){const c=LAND_COST[s.lands.length];if(!c||s.blocks<c)return false;s.blocks-=c;const f=fresh();s.lands.push({base:f.base,deco:f.deco});return true}
export function place(s,bank,cell,tile,n=0){ // 放一塊花一塊，拆掉全額還
  const l=landOf(s,n);if(!l||!int(cell,0,l.base.length-1)||!int(tile,-1,TILE_COUNT-1)||tile>=0&&!tileOpen(s,bank,tile)||l.base[cell]===tile)return false;
  const cost=(tile>=0?1:0)-(l.base[cell]>=0?1:0);if(s.blocks<cost)return false;s.blocks-=cost;l.base[cell]=tile;if(tile<0)l.deco[cell]='';return true}
export function settle(s,bank,cell,id,n=0){ // 收服的怪物站到有方塊的格子上，每隻只有一個家；再點一次收回
  const l=landOf(s,n),t=bank.topics.find(x=>x.id===id);if(!l||!int(cell,0,l.base.length-1))return false;
  if(l.deco[cell]&&(!id||l.deco[cell]===id)){l.deco[cell]='';return true}
  if(!t||monster(s,t).stage<2||l.base[cell]<0)return false;
  for(const x of [s,...s.lands])x.deco=x.deco.map(d=>d===id?'':d);l.deco[cell]=id;return true}
const sum=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;return h.toString(36)};
export function merge(a,b,bank){a=clean(a,bank)||fresh();b=clean(b,bank)||fresh();const [x,y]=b.trips>a.trips?[b,a]:[a,b],s=structuredClone(x),w=p=>[p.n||0,p.best,p.due],more=(p,q)=>{const i=w(p),j=w(q),k=i.findIndex((v,n)=>v!==j[n]);return k>=0&&i[k]>j[k]},sum=h=>Object.values(h.t).reduce((n,v)=>n+v[1],0);
  for(const [id,q] of Object.entries(y.points)){const p=s.points[id],g=!p||more(q,p)?q:p;s.points[id]={...g,best:Math.max(p?.best||0,q.best)}}
  for(const [d,h] of Object.entries(y.hist))if(!s.hist[d]||sum(h)>sum(s.hist[d]))s.hist[d]=h;
  for(const k of ['days','weeksPaid','open','met','flags'])s[k]=[...new Set([...s[k],...y[k]])];
  for(const k of ['tripsToday','subs','news'])if(y[k].day>s[k].day||y[k].day===s[k].day&&y[k].n>s[k].n)s[k]=y[k];
  for(const [id,q] of Object.entries(y.long))if(!s.long[id]||q.n>s.long[id].n)s.long[id]={...q,best:Math.max(q.best,s.long[id]?.best||0)};
  s.seen={...y.seen,...s.seen};s.look=Math.max(s.look,y.look);s.lastDay=Math.max(s.lastDay,y.lastDay);return clean(s,bank)}
export const isNew=s=>!s.trips&&!s.trip&&!Object.keys(s.points).length&&!Object.keys(s.long).length;
export function exportCode(s){const b=btoa(unescape(encodeURIComponent(JSON.stringify(s))));return 'CUO1.'+sum(b)+'.'+b}
export function importCode(code,bank){try{const [h,c,b]=code.replace(/\s/g,'').split('.');if(h!=='CUO1'||sum(b)!==c)return null;return clean(JSON.parse(decodeURIComponent(escape(atob(b)))),bank)}catch{return null}}
