import * as C from './core.js?v=10';import {TAB,SEM,SEM_LONG,STAGE,TILES,SETS,LOOKS,L,UI} from './lines.js?v=10';import {BUDDIES,ORDER} from './buddies.js?v=10';import {UNITS} from './data.js?v=10';import {LONG,WCHECK} from './long.js?v=10';import * as Y from './sync.js?v=10';
const bank=C.makeBank(UNITS),TOPIC=Object.fromEntries(bank.topics.map(t=>[t.id,t])),$=s=>document.querySelector(s),app=$('#app'),modal=$('#modal');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SU='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻',SD='₀₁₂₃₄₅₆₇₈₉',rich=s=>esc(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g,x=>`<sup>${[...x].map(c=>'0123456789+−'[SU.indexOf(c)]).join('')}</sup>`).replace(/[₀-₉]+/g,x=>`<sub>${[...x].map(c=>SD.indexOf(c)).join('')}</sub>`); // 字型沒有小字的上標下標，改用排版做
// 測試用：?day=3 代表假裝過了 3 天，?mem=1 不寫入存檔
const qs=new URLSearchParams(location.search),shift=Math.max(0,Math.min(900,parseInt(qs.get('day'))||0)),MEM=qs.has('mem')||!!Y.VIEW,ALL=qs.has('all')&&MEM; // ?mem=1&all=1 給家長看全部角色與怪物
const ISLES={'':'修理工坊',math:'齒輪鐘塔',lang:'浮空書庫',social:'古城港市',nature:'溫室觀星台'}; // 四座島，夥伴加入就開
const NEAR={mage:'數學',raven:'國英',stone:'史地公',alien:'自然'};
let pv=null,t0=Date.now(),storageOk=true,lost=false,screen='home',last=null,res=null,hint=false,tile=0,tset=0,lastSay={},grade=0,curTab='math',land=0,baseMode='tile',guest='',heard=false,lkind='math',lg=null;
const today=()=>C.safeDay(S,C.dayOf()+shift);
function load(){let t=null;try{t=localStorage.getItem(C.KEY)}catch{storageOk=false}
 if(!t)return null;try{const s=C.clean(JSON.parse(t),bank);if(s)return s}catch{}try{localStorage.setItem(C.KEY+'.broken',t)}catch{}return null}
function save(){if(MEM)return;try{localStorage.setItem(C.KEY,JSON.stringify(S));storageOk=true;Y.touch()}catch{if(storageOk)toast(UI.noSave);storageOk=false}}
let S=load()||C.fresh();
if(ALL){S.trips=1;S.look=3;S.blocks=600;S.open=bank.topics.map(t=>t.id);S.met=ORDER.slice(1);bank.ids.forEach((id,i)=>S.points[id]={step:[2,4,6][(i/20|0)%3],best:[2,4,6][(i/20|0)%3],due:1e5,miss:0,used:[1,0,0]})}
if(!MEM)addEventListener('storage',e=>{if(e.key===C.KEY&&e.newValue){const s=load();if(s){S=s;last=null;closeModal();go('home')}}});
const B=()=>BUDDIES[S.buddy]||BUDDIES.cuo;
const say=k=>{const a=B()[k]||L[k];let x;do x=a[Math.floor(Math.random()*a.length)];while(a.length>1&&x===lastSay[k]);lastSay[k]=x;return x};
const faceOf=(b,n,cls='',k=S.look)=>`<div class="bot bot${n} ${cls}" style="background-image:url(img/${b==='cuo'?'bot'+(k?k+1:''):'buddy-'+b}.webp)" role="img" aria-label="${BUDDIES[b].name}"></div>`,face=n=>faceOf(S.buddy,n);
const talk=(n,text)=>`<div class="talk">${face(n)}${S.quiet?'':`<p class="bubble"><span>${esc(text)}</span></p>`}</div>`;
const monBg=(id,stage)=>`background-image:url(img/${TOPIC[id].sheet}.webp);background-position:${Math.max(0,stage-2)*50}% ${TOPIC[id].row*33.3333}%`;
const mon=(id,stage,cls='')=>`<div class="mon ${cls} ${stage?'':'shadow'}" style="${monBg(id,stage)}" role="img" aria-label="${stage?TOPIC[id].mon:'還沒遇見的怪物'}"></div>`;
const stageOf=id=>C.monster(S,TOPIC[id]).stage,tico=t=>`<i class="ico t${C.TABS.indexOf(t)}" aria-hidden="true"></i>`,gIn=t=>!grade||Math.floor(t.sem/10)===grade+6;
const btn=(act,text,cls='',arg='')=>`<button class="btn ${cls}" data-act="${act}" data-arg="${arg}"><span>${esc(text)}</span></button>`;
const ico=(n,act,label)=>`<button class="ico i${n}" data-act="${act}" aria-label="${label}"></button>`;
const pic=n=>`<i class="ico i${n}" aria-hidden="true"></i>`;
const teach=(k,text)=>S.seen[k]?'':`<p class="teach"><span>${esc(text)}</span></p>`;
const learned=k=>{if(!S.seen[k]){S.seen[k]=true;save()}};
function toast(t){const e=$('#toast');e.innerHTML=`<span>${esc(t)}</span>`;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',2600)}
const sceneNow=()=>{const k=screen==='quiz'&&S.trip&&S.trip.kind!=='main'?C.isleOf(S.trip.tab):screen==='base'?S.landScene[land]:S.scene;return C.isleOpen(S,k)?k:''};
function go(s){screen=s;if(s==='home')Y.idle();app.className=s;app.innerHTML=({home,quiz,result,album,base,tabs,units,buddies,longs,long,parent,family}[s])();document.body.dataset.scene=sceneNow();scrollTo(0,0)}
// 目標夥伴：還差幾隻
const role=b=>BUDDIES[b].title.split('，')[0],lack=b=>Math.max(0,C.BUDDY[b].n-C.caught(S,bank,C.BUDDY[b].tabs)),waiting=()=>ORDER.filter(b=>b!=='cuo'&&!S.met.includes(b)&&!C.buddyOpen(S,bank,b));
const goalLine=()=>S.goal&&lack(S.goal)?`<p class="tag goal"><span>目標：${NEAR[S.goal]}再收 ${lack(S.goal)} 隻，${role(S.goal)}加入</span></p>`:(x=>x?`<p class="tag goal"><span>${[,'再記住','再記牢','還差'][x.stage]} ${x.n} 個觀念，${x.t.mon}就${UPS[x.stage+1]}</span></p>`:'')(C.nearest(S,bank));
// 升級的短儀式：點一下就跳過
const UPS=['','','收服','進化','變終極體'];
function fx(cls,html,ms,done){const e=$('#fx');clearTimeout(fx.t);e.className=cls;e.innerHTML=html;e.hidden=false;fx.end=()=>{clearTimeout(fx.t);fx.end=null;e.hidden=true;e.innerHTML='';done?.()};fx.t=setTimeout(()=>fx.end?.(),ms)}
const sparks=()=>[...Array(10)].map((_,i)=>`<b class="spark" style="--x:${Math.round(Math.cos(i*.628)*42)}vmin;--y:${Math.round(Math.sin(i*.628)*42)}vmin"></b>`).join('');
function levelUp(id,was,up){sound(up===2?'caught':'evolved',.45);fx('up',`<div class="two">${mon(id,was,up===2?'shadow from':'from')}${mon(id,up,'to')}${sparks()}</div><p class="bubble big"><span>${up===2?'收服！':up===3?'進化！':'終極體！'}${TOPIC[id].mon}</span></p><i class="flash"></i>`,[0,0,1700,2100,2600][up])}
// 音效：瀏覽器當場發聲，不用下載檔案。數字是 [第幾秒, 音高]
const TUNE={right:[[0,659],[.08,988]],wrong:[[0,330],[.13,294]],caught:[[0,523],[.09,659],[.18,784],[.3,1047]],evolved:[[0,392],[.1,523],[.2,659],[.3,784],[.42,1047],[.42,1319]],join:[[0,523],[.16,784],[.32,659],[.48,1047],[.48,784]]};let au=null;
function sound(k,at=0){if(S.mute)return;try{au??=new (window.AudioContext||window.webkitAudioContext)();au.resume?.();for(const [s,f] of TUNE[k])for(const [m,v] of [[1,.1],[2,.03]]){const t=au.currentTime+at+s+.02,o=au.createOscillator(),g=au.createGain();o.type=m===1?'triangle':'sine';o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.45);o.connect(g);g.connect(au.destination);o.start(t);o.stop(t+.5)}}catch{}}
function home(){const d=today(),n=C.daysThisWeek(S,d),main=C.canTrip(S,d),sub=C.subsLeft(S,d)>0,newbie=S.trips===0,away=S.lastDay&&d-S.lastDay>=4;
 const line=newbie?L.first[0]:!main&&!sub?say('rest'):away?say('back'):say('home'),bt=C.bountyTab(S,bank,d),ready=ORDER.length-1>S.met.length&&ORDER.find(b=>b!=='cuo'&&!S.met.includes(b)&&C.buddyOpen(S,bank,b));
 return `<img class="logo" src="img/logo.webp" alt="魯哥科目變厲害">
 ${newbie?'<div class="stats"></div>':`<div class="stats"><p class="tag"><span>修復度 ${C.repair(S,bank,d)}%</span></p><p class="tag cells" aria-label="本週 ${n} 天，目標 4 天"><span>本週</span>${[0,1,2,3].map(i=>`<i class="ico i7 ${i<n?'':'off'}"></i>`).join('')}</p></div>${goalLine()}`}
 <div class="stageArea">${S.quiet&&!newbie?'':`<p class="bubble big"><span>${esc(line)}</span></p>`}${face(newbie?3:!main&&!sub?6:1)}</div>
 <div class="dock">${main?btn('trip',S.trip?UI.resume:UI.go,'primary'):''}
 <button class="btn ${main?'':'primary'}" data-act="tabs"><span>${UI.pick}</span>${newbie||!sub?'':`<small class="sub">${UI.bounty}：${TAB[bt]}</small>`}</button>
 ${newbie?`<button class="link" data-act="load">${UI.load}</button>`:`<div class="row four">${[['i2','album',UI.album],['i3','base',UI.base],['t9','buddies',UI.buddy],['i4','settings',UI.settings]].map(([i,a,t])=>`<button class="nav" data-act="${a}"><i class="ico ${i}" aria-hidden="true"></i><span>${t}</span>${a==='buddies'&&ready?'<b class="dot" aria-label="有新夥伴"></b>':''}</button>`).join('')}</div>`}</div>`}
const gradeBar=()=>`<div class="seg" role="group" aria-label="年級">${['全部','國一','國二','國三'].map((x,i)=>`<button class="segb ${grade===i?'on':''}" data-act="grade" data-arg="${i}" aria-pressed="${grade===i}">${x}</button>`).join('')}</div>`;
function tabs(){const d=today(),bt=C.bountyTab(S,bank,d);
 return `<header>${ico(6,'home','回主畫面')}<h1>選科目</h1><p class="tag"><span>自選還有 ${C.subsLeft(S,d)} 趟</span></p></header>${teach('tabs',UI.teachTabs)}${gradeBar()}
 <div class="tabs">${C.TABS.map(k=>{const ts=bank.topics.filter(t=>t.tab===k&&gIn(t)),got=ts.filter(t=>stageOf(t.id)>=2).length,due=C.dueIn(S,bank,d,k);
 return `<button class="tabc" data-act="units" data-arg="${k}" ${ts.length?'':'disabled'}>${tico(k)}<strong>${TAB[k]}</strong><small>${ts.length?`收服 ${got}`:'沒有單元'}</small>${k===bt&&C.subsLeft(S,d)?'<i class="ico t10 badge" role="img" aria-label="今日懸賞"></i>':''}${due&&ts.length?`<small class="due">${due} 題到期</small>`:''}</button>`}).join('')}</div>
 ${C.subsLeft(S,d)?`<section class="panel"><p class="center">${UI.bounty}：${TAB[bt]}。${UI.bountyNote}</p></section>`:`<section class="panel"><p class="center">${UI.subNone}</p></section>`}${lbtn('math')}${lbtn('write')}`}
function units(){const d=today(),all=bank.topics.filter(t=>t.tab===curTab),ts=all.filter(gIn),sub=C.subsLeft(S,d),any=C.openTopics(S,bank,d,curTab).length;
 return `<header>${ico(6,'tabs','回選科目')}<h1>${TAB[curTab]}</h1><p class="tag"><span>自選還有 ${sub} 趟</span></p></header>${gradeBar()}
 ${any&&sub?btn('sub',UI.practiceTab,'primary','tab:'+curTab):any?btn('free',UI.free,'','tab:'+curTab):''}${curTab==='math'?lbtn('math'):curTab==='chinese'?lbtn('write'):''}${any&&C.tooFar(S,bank,d,curTab)?`<section class="panel"><p class="small">${UI.ahead}</p></section>`:''}
 <div class="list">${ts.length?ts.map(t=>{const m=C.monster(S,t),o=C.isOpen(S,t,d);return `<button class="unit" data-act="mon" data-arg="${t.id}">${mon(t.id,m.stage)}<span><strong>${esc(t.name)}</strong><small>${SEM[t.sem]}・${o?STAGE[m.stage]:'還沒打開'}</small></span>${o?`<i class="pips" aria-label="記住 ${m.pips.filter(x=>x>=2).length}／${m.pips.length}">${m.pips.map(x=>`<b class="p${x}"></b>`).join('')}</i>`:'<i class="ico t11" aria-hidden="true"></i>'}</button>`}).join(''):`<section class="panel"><p class="center">這科這個年級沒有單元</p></section>`}</div>`}
// 手寫題：先寫在紙上，再一步一步對照，最後自己檢查。電腦不打分數
const lcount=k=>{const a=LONG.filter(x=>x.kind===k);return `${a.filter(x=>S.long[x.id]).length}／${a.length}`},lbtn=k=>btn('longs',`${UI[k+'Long']}（${lcount(k)}）`,'',k);
function longs(){const ts=LONG.filter(x=>x.kind===lkind&&gIn(x));return `<header>${ico(6,'tabs','回選科目')}<h1>${UI[lkind+'Long']}</h1><p class="tag"><span>寫過 ${lcount(lkind)}</span></p></header>${gradeBar()}
 <section class="panel"><p class="small">${UI[lkind+'Note']}</p></section>
 <div class="list">${ts.map(x=>{const d=S.long[x.id];return `<button class="unit" data-act="long" data-arg="${x.id}"><i class="ico t${lkind==='math'?2:0}" aria-hidden="true"></i><span><strong>${esc(x.name)}</strong><small>${SEM[x.sem]}・${d?`寫過 ${d.n} 次，自評 ${d.best}／${x.kind==='math'?3:4}`:'還沒寫過'}</small></span></button>`}).join('')}</div>`}
function long(){const x=LONG.find(x=>x.id===lg.id),m=x.kind==='math',ck=m?x.ck:WCHECK,end=m?x.steps.length:3,open=lg.shown>=end,box=(h,a)=>`<section class="panel"><h2>${h}</h2>${a.map((t,i)=>`<p class="step">${i+1}. ${rich(t)}</p>`).join('')}</section>`;
 return `<header>${ico(6,'longs','回題目清單')}<h1>${m?'手寫大題':'寫作'}</h1><p class="tag"><span>${SEM[x.sem]}</span></p></header>
 <section class="panel"><h2>${esc(x.name)}</h2><p class="q">${rich(x.q)}</p></section>${teach('long',UI.teachLong)}
 ${m?(lg.shown?box('對照步驟',x.steps.slice(0,lg.shown)):''):[['先想三件事',x.think],['可以這樣排四段',x.plan],['開頭的例子，別照抄',[x.open]]].slice(0,lg.shown).map(b=>box(...b)).join('')}
 ${open?`<section class="panel dark"><p><b>${m?'容易漏掉':'小心'}</b></p><p>${rich(x.trap)}</p></section><section class="panel"><h2>${m?'看著你的紙，做到的才點':'寫完再檢查，做到的才點'}</h2><p class="small">${m?UI.mathSelf:UI.writeSelf}</p></section>
 <div class="opts">${ck.map((t,i)=>`<button class="btn opt ${lg.ck.has(i)?'good':''}" data-act="lck" data-arg="${i}" aria-pressed="${lg.ck.has(i)}"><span>${esc(t)}</span></button>`).join('')}</div>${btn('ldone',`寫完了，記下來（${lg.ck.size}／${ck.length}）`,'primary')}`
 :btn('lnext',m?(lg.shown?'看下一步':'寫好了，看第一步'):['給我想法','給我大綱','給我開頭，也看檢查表'][lg.shown],'primary')}`}
const scenes=()=>`<section class="panel"><h2>${UI.scene}</h2><div class="isles">${Object.keys(ISLES).map(k=>{const o=C.isleOpen(S,k);return `<button class="isle ${S.scene===k?'on':''}" data-act="scene" data-arg="${k}" aria-pressed="${S.scene===k}" ${o?'':'disabled'}><i style="background-image:url(img/${k?'isle-'+k:'scene'}.webp)"></i><small>${o?ISLES[k]:NEAR[C.ISLE[k]]+'夥伴加入後開'}</small></button>`}).join('')}</div></section>`;
function buddies(){return `<header>${ico(6,'home','回主畫面')}<h1>夥伴</h1></header>${scenes()}<div class="list">${ORDER.map(b=>{const x=BUDDIES[b],o=C.buddyOpen(S,bank,b),q=C.BUDDY[b];
 return `<section class="panel bud">${faceOf(b,S.buddy===b?4:1,o?'':'shadow')}<div><h2>${o?x.name:'？？？'}</h2><p class="small">${o?x.title:`${q.tabs.map(t=>TAB[t]).join('、')}，合計收服 ${Math.min(q.n,C.caught(S,bank,q.tabs))}／${q.n}`}</p>${o?`<p class="small">${x.why}</p>`:''}</div>${o?S.buddy===b?'<p class="center now">現在由他陪你</p>':btn('buddy','換他上場','',b):S.goal===b?`<p class="center now">${UI.goalNow}</p>`:S.trips?btn('goal',UI.goalSet,'',b):''}</section>`}).join('')}</div>`}
const pips=(id,lit)=>{const m=C.monster(S,TOPIC[id]);return `<i class="pips" role="img" aria-label="記住 ${m.pips.filter(x=>x>=2).length}／${m.pips.length}">${m.pips.map((x,i)=>`<b class="p${x} ${TOPIC[id].points[i]===lit?'lit':''}"></b>`).join('')}</i>`};
function quiz(){const t=S.trip,it=t.items[t.i-(last?1:0)],p=bank.points[it.pid],q=p.variants[it.v],nm=x=>x.replaceAll('阿錯',B().name),stub=(S.points[it.pid]?.miss||0)>=3,showHint=hint||(stub&&!last);
 const st=stageOf(p.topic),done=t.items.slice(0,t.i).filter(x=>x.mode!=='retry').length;
 const mood=last?(last.ok?(q.type==='catch'?3:4):5):q.type==='catch'?2:it.mode==='retry'?5:1;
 const line=last?(last.up?say(['','','caught','evolved','final'][last.up]):say(last.ok?'right':'wrong')):it.mode==='retry'?say('retry'):say(q.type==='catch'?'catch':'ask');
 return `<header>${ico(5,'pause','暫停')}<p class="tag"><span>${it.mode==='retry'?'再戰一次':`${Math.min(last&&it.mode!=='retry'?done:done+1,t.planned)}／${t.planned}`}</span></p><p class="tag"><span>${t.kind==='free'?'練習・':''}${TAB[p.tab]}</span></p></header>
 <div class="duel">${talk(mood,line)}<div class="foe">${mon(p.topic,Math.max(st,0))}${pips(p.topic,last?.ups.length?it.pid:'')}</div></div>
 <section class="panel"><h2>${esc(p.name)}${p.tab==='english'&&!q.listen&&'speechSynthesis'in window?ico(10,'speak','唸題目'):''}</h2><p class="q" ${p.tab==='english'&&q.type!=='catch'?'lang="en"':''}>${rich(nm(q.q))}</p>${q.listen?`<div class="listen">${btn('speak',UI.play)}${last||heard?`<p class="script" lang="en">${esc(q.listen)}</p>`:`<button class="link" data-act="script">${UI.showText}</button>`}</div>`:''}${showHint?`<p class="hint">提示：${rich(p.hint)}</p>`:''}</section>
 ${last?'':q.listen&&!S.seen.listen?teach('listen',UI.teachListen):q.type==='catch'&&S.seen.pick?teach('catch',UI.teachCatch.replace('阿錯',B().name)):teach('pick',UI.teachPick)}
 <div class="opts">${it.order.map((o,i)=>`<button class="btn opt ${last?(i===last.correct?'good':i===last.choice?'bad':'dim'):''}" ${last?'disabled':''} data-act="pick" data-arg="${i}"><span>${last&&i===last.correct?'<b class="sr">正確答案：</b>':last&&i===last.choice?'<b class="sr">你選的：</b>':''}${rich(q.options[o])}</span></button>`).join('')}</div>
 ${last?`<section class="panel dark why"><p><b>${last.ok?'為什麼對':'看這裡'}</b>${last.gain?`<em>方塊 ＋${last.gain}</em>`:''}</p><p>${rich(nm(q.why))}</p>${!last.ok&&q.steps?`<p><b>${UI.steps}</b></p><ol class="steps">${q.steps.map(x=>`<li>${rich(nm(x))}</li>`).join('')}</ol>`:''}<button class="link" data-act="flag">${S.flags.includes(it.pid+'#'+it.v)?UI.flagged:UI.flag}</button></section>${btn('next',C.tripDone(S)?UI.finish:UI.next,'primary after')}`
 :it.mode==='retry'||showHint?'':`<button class="link" data-act="hint">${UI.hint}</button>`}`}
function result(){const r=res,tops=[...new Set(r.pids.map(id=>bank.points[id].topic))],d=today(),free=r.kind==='free',sub=C.subsLeft(S,d);
 return `<div class="stageArea">${S.quiet?'':`<p class="bubble big"><span>${esc(say(r.week?'week':'done'))}</span></p>`}${face(r.week?4:6)}</div>
 <section class="panel"><h2>這趟遇到的怪物</h2><div class="met">${tops.map(id=>{const st=stageOf(id),u=Math.max(0,...(r.up||[]).filter(x=>bank.points[x[0]].topic===id).map(x=>x[1]));return `<div class="mk ${u?'new':''}">${mon(id,st)}<small>${u?['','','這趟收服！','這趟進化！','變終極體！'][u]:st===4?'終極體':`差 ${C.need(S,TOPIC[id])} 個${['收服','收服','進化','終極'][st]}`}</small></div>`}).join('')}</div><p class="center">答對 ${r.right}／${r.total}${free?'':`，方塊 ＋${r.gain}`}</p>${(x=>x.length?`<p class="center got">${x.map(i=>`<i class="tile" style="${tileBg(i)}"></i>`).join('')}<span>解鎖新方塊：${x.map(i=>TILES[i]).join('、')}</span></p>`:'')(C.newTiles(S,bank,r.up||[]))}<p class="center">${free?'這趟是自由練習，不算進度。':r.bounty?'懸賞完成，方塊加倍了。':UI.tomorrow}</p></section>
 ${S.seen.install?'':`<section class="panel dark"><p>${UI.install}</p></section>`}
 <div class="dock">${r.kind==='main'&&sub?btn('tabs',UI.pick,'primary')+btn('base',`去蓋基地（方塊 ${S.blocks}）`):btn('base',`去蓋基地（方塊 ${S.blocks}）`,'primary')}${btn('home',UI.home)}</div>`}
function album(){const d=today();return `<header>${ico(6,'home','回主畫面')}<h1>圖鑑</h1><p class="tag"><span>已收服 ${C.caught(S,bank)} 隻</span></p></header>${Object.keys(SEM).map(k=>{const ts=bank.topics.filter(t=>t.sem==k),open=ts.filter(t=>C.isOpen(S,t,d)),got=ts.filter(t=>stageOf(t.id)>=2).length;
 return `<section class="chap"><h2 class="chaph"><span>${SEM_LONG[k]}</span>${open.length?`<small>${got===ts.length?'全收服！':`收服 ${got}`}</small>`:''}</h2>${open.length?`<div class="grid">${open.map(t=>{const m=C.monster(S,t);return `<button class="card" data-act="mon" data-arg="${t.id}">${mon(t.id,m.stage)}<strong>${m.stage?t.mon:'？？？'}</strong><small>${TAB[t.tab]}・${STAGE[m.stage]}</small></button>`}).join('')}</div>`:`<div class="fog"><i class="ico t11" aria-hidden="true"></i><p>這一區還沒探索</p></div>`}</section>`}).join('')}`}
function monCard(id){const t=TOPIC[id],m=C.monster(S,t),d=today(),o=C.isOpen(S,t,d),sub=C.subsLeft(S,d),lore=(t.lore||[]).map((x,i)=>m.stage>=i+2?`<p class="lore">${rich(x.replaceAll('阿錯',B().name))}</p>`:'').join('');learned('album');
 openModal(`${mon(id,m.stage,'bigmon')}<h2>${m.stage?t.mon:'還沒遇見'}</h2><p class="center">${TAB[t.tab]}・${esc(t.name)}・${STAGE[m.stage]}</p>${o?`<ul>${t.points.map((pid,i)=>`<li><span>${m.pips[i]?esc(bank.points[pid].name):'？？？'}</span><em>${['未知','遇見','記住','記牢','忘不掉'][m.pips[i]]}</em></li>`).join('')}</ul>${lore}<p class="small">記住 2 個收服，記牢 ${m.pips.length-1} 個進化，${m.pips.length} 個都忘不掉就是終極體。</p>
 ${sub?btn('sub',UI.practice,'primary','unit:'+id):`<p class="small">${UI.subNone}</p>`}${btn('free',UI.free,'','unit:'+id)}<p class="small">${UI.freeNote}</p>`:`<p class="center">${UI.notYet}</p>${btn('openunit',UI.openIt,'primary',id)}`}${btn('close','關閉')}`)}
function base(){const can=i=>C.tileOpen(S,bank,i),isle=Object.keys(C.ISLE)[tset-1],ids=TILES.map((_,i)=>i).filter(i=>tset?i>=8+tset*8&&i<16+tset*8:i<16),shut=ids.find(i=>!can(i));if(tile>=0&&!can(tile))tile=0;if(land>S.lands.length)land=0;const l=C.landOf(S,land),cost=C.LAND_COST[S.lands.length],mine=bank.topics.filter(t=>stageOf(t.id)>=2),homes=new Set([S,...S.lands].flatMap(x=>x.deco));
 return `<header>${ico(6,'home','回主畫面')}<h1>基地</h1><p class="tag"><span>方塊 ${S.blocks}</span></p></header>${baseMode==='tile'?S.seen.place?'':teach('place',UI.teachPlace):S.seen.settle?'':teach('settle',UI.teachSettle)}
 ${S.lands.length?`<div class="seg" role="group" aria-label="換一塊地">${[S,...S.lands].map((_,i)=>`<button class="segb ${land===i?'on':''}" data-act="land" data-arg="${i}" aria-pressed="${land===i}">第 ${i+1} 塊地</button>`).join('')}</div>`:''}
 <div class="world">${l.base.map((b,i)=>`<button class="cell" data-act="place" data-arg="${i}" aria-label="第 ${Math.floor(i/8)+1} 排第 ${i%8+1} 格，${b<0?'空的':TILES[b]}${l.deco[i]?'，住著'+TOPIC[l.deco[i]].mon:''}" style="${b<0?'':tileBg(b)}">${l.deco[i]?`<i class="mon" style="${monBg(l.deco[i],stageOf(l.deco[i]))}"></i>`:''}</button>`).join('')}</div>
 <section class="panel"><div class="seg in" role="group" aria-label="要放什麼">${[['tile','方塊'],['mon','怪物']].map(([k,x])=>`<button class="segb ${baseMode===k?'on':''}" data-act="bmode" data-arg="${k}" aria-pressed="${baseMode===k}">${x}</button>`).join('')}</div>
 ${baseMode==='tile'?`<div class="sets" role="group" aria-label="哪一套方塊">${SETS.map(([n,p],i)=>`<button class="set ${tset===i?'on':''}" data-act="tset" data-arg="${i}" aria-pressed="${tset===i}"><i class="tile" style="${tileBg(p)}"></i><small>${n}</small></button>`).join('')}</div><div class="palette">${ids.map(i=>`<button class="swatch ${tile===i?'on':''}" ${can(i)?'':'disabled'} data-act="tile" data-arg="${i}" aria-label="${TILES[i]}${can(i)?'':'，還沒解鎖'}" aria-pressed="${tile===i}" style="${tileBg(i)}">${can(i)?'':pic(11)}</button>`).join('')}</div>
 <p class="center">${tile<0?'拆除中：點方塊拿回來':`手上是：${TILES[tile]}`}</p>${shut===undefined?'':`<p class="center small">${tset?`再讓 1 隻${C.BUDDY[C.ISLE[isle]].tabs.map(t=>TAB[t]).join('、')}怪物進化`:'再收服 1 隻怪物'}，就解鎖「${TILES[shut]}」</p>`}`:`<div class="guests">${mine.map(t=>`<button class="guest ${guest===t.id?'on':''} ${homes.has(t.id)?'home':''}" data-act="guest" data-arg="${t.id}" aria-pressed="${guest===t.id}" aria-label="${t.mon}${homes.has(t.id)?'，已經住在基地':''}">${mon(t.id,stageOf(t.id))}</button>`).join('')||'<p class="center">收服怪物之後，牠們就能住進來。</p>'}</div>${mine.length?`<p class="center">${guest?`請 ${TOPIC[guest].mon} 住哪裡？點一格方塊。`:'先點一隻怪物。'}</p>`:''}`}</section>
 ${baseMode==='tile'?btn('tile',tile<0?'回到放方塊':'拆除','',tile<0?0:-1):''}${cost?`<button class="btn" data-act="buy" ${S.blocks<cost?'disabled':''}><span>${UI.newLand}（${cost} 方塊）</span></button>`:''}${S.met.length?btn('landscene',`${UI.landScene}（${ISLES[S.landScene[land]]}）`):''}`}
const tileBg=i=>`background-image:url(img/tiles${['','2','3'][i>>4]}.webp);background-position:${(i%4)*33.3333}% ${Math.floor(i%16/4)*33.3333}%`;
function settings(){if(!MEM&&Y.state().on)Y.run().then(()=>{const e=$('#syncNote');if(e)e.textContent=syncNote()});openModal(`<h2>設定</h2>${btn('mute',S.mute?UI.muteOn:UI.muteOff)}${btn('quiet',S.quiet?UI.quietOn:UI.quietOff)}${btn('how',UI.how)}${MEM?'':syncRow()}${btn('save',UI.save)}${btn('load',UI.load)}${btn('share',UI.share)}${btn('parent',UI.parent)}${btn('teach',UI.again)}<button class="link" data-act="askreset">${UI.reset}</button>${btn('close','關閉','primary')}`)}
// 自動備份：目前狀況、接上、救回
const clock=t=>{const x=new Date(t),d=C.dayOf(t)-C.dayOf();return `${d===0?'今天':d===-1?'昨天':md(C.dayOf(t))} ${String(x.getHours()).padStart(2,'0')}:${String(x.getMinutes()).padStart(2,'0')}`};
const syncNote=()=>{const y=Y.state();return !y.on?UI.syncOff:y.bad===401?UI.syncBad:`${y.ok?'自動備份：已經存好':y.bad?'自動備份：現在連不上，有網路會自己再傳':'自動備份：等一下就傳'}${y.at?`（上次 ${clock(y.at)}）`:''}。${UI.syncSee}`};
const syncRow=()=>`<p class="small" id="syncNote">${syncNote()}</p>${Y.state().on?btn('olds',UI.olds):btn('link',UI.link)}`;
async function oldBox(){openModal(`<h2>${UI.olds}</h2><p>讀取中…</p>${btn('close','關閉','primary')}`);let l;try{l=await Y.olds()}catch{l=null}if(modal.hidden||!modal.querySelector('h2')?.textContent.includes(UI.olds))return;
 openModal(`<h2>${UI.olds}</h2>${!l?`<p>${UI.noNet}</p>`:l.length?`<p>${UI.oldNote}</p>${l.slice(0,6).map(x=>btn('askold',`${clock(x.at)}，${x.trips} 趟`,'',x.at)).join('')}`:`<p>${UI.oldNone}</p>`}${btn('close','關閉','primary')}`)}
// 家人的頁面：打開連結就看，不會動到孩子的進度，也不會動到這支手機自己的紀錄
let fam={wait:true};
async function famLoad(){try{const r=await Y.look(),s=r.data&&C.clean(r.data,bank);fam={at:r.at,s};if(s)S=s}catch(e){fam={...fam,wait:false,err:e.code===401?UI.famBad:UI.noNet}}if(screen==='family'){const y=scrollY;go('family');scrollTo(0,y)}}
function family(){const top=`<header><h1>${UI.famTitle}</h1></header>`,re=btn('famload',UI.famLoad,'primary');
 if(!fam.s)return `${top}<section class="panel"><p class="center">${fam.err||(fam.wait?'讀取中…':UI.famNone)}</p></section>${fam.wait?'':re}`;
 const P=fam.s,d=C.safeDay(P,today()),h=P.hist[d],n=h?Object.values(h.t).reduce((a,x)=>[a[0]+x[0],a[1]+x[1]],[0,0]):[0,0],last=Math.max(0,...Object.keys(P.hist).map(Number)),st=bank.topics.map(t=>C.monster(P,t).stage),c=k=>st.filter(x=>x>=k).length;
 return `${top}${fam.err?`<section class="panel dark"><p class="center">${fam.err}下面是剛才讀到的。</p></section>`:''}
 <section class="panel"><h2>今天</h2><p>${n[1]?`做了 ${n[1]} 題，答對 ${n[0]} 題，大約 ${Math.max(1,Math.round(h.s/60))} 分鐘。`:`今天還沒練。${last?`上次練是 ${md(last)}。`:''}`}</p><p class="small">最後一次備份：${clock(fam.at)}。${UI.famNote}</p></section>
 <section class="panel"><h2>累積</h2><ul class="rep"><li><b>趟數</b><span>${P.trips} 趟</span></li><li><b>怪物</b><span>收服 ${c(2)} 隻<small>其中進化 ${c(3)} 隻，全部 ${st.length} 隻</small></span></li><li><b>修復</b><span>${C.repair(P,bank,d)}%<small>${UI.famRepair}</small></span></li></ul></section>
 ${parentCards(P,d)}${re}${btn('pcopy',UI.parentCopy)}`}
function pause(){openModal(`<h2>暫停</h2><p class="center">進度已經存好了。</p>${btn('close',UI.cont,'primary')}${btn('how',UI.how)}${btn('askhome',UI.home)}`)}
const how=()=>openModal(`<h2>${UI.how}</h2><ol>${UI.howto.map(x=>`<li>${x}</li>`).join('')}</ol>${btn('close','知道了','primary')}`);
function loadBox(){openModal(`<h2>${UI.load}</h2><p>貼上之前複製的那一串。這台裝置目前的紀錄會被換掉。</p><textarea id="code" rows="4" aria-label="存檔碼"></textarea>${btn('doload','換成這份紀錄','primary')}${btn('close','取消')}`)}
// 家長頁：看這支手機的，或貼上孩子的存檔碼來看。只看不改
const md=d=>{const x=new Date(d*864e5);return `${x.getUTCMonth()+1}/${x.getUTCDate()}`},rate=x=>x.n?x.n<5?'題數還太少':`答對 ${Math.round(100*x.ok/x.n)}%`:'這個月還沒練';
function parent(){const P=pv||S;
 return `<header>${ico(6,'home','回主畫面')}<h1>${UI.parent}</h1></header>${pv?`<section class="panel dark"><p class="center">現在看的是貼進來的紀錄</p></section>`:''}
 ${parentCards(P,C.safeDay(P,today()))}
 ${btn('pcopy',UI.parentCopy,'primary')}${pv?btn('pback',UI.parentBack):btn('pload',UI.parentLoad)}`}
function parentCards(P,d){const r=C.report(P,bank,d),mon1=(C.weekOf(d)-1)*7-3;
 return `<section class="panel"><h2>這兩週哪天有來</h2><div class="days">${['一','二','三','四','五','六','日'].map(x=>`<small>${x}</small>`).join('')}${[...Array(14)].map((_,i)=>{const k=mon1+i,on=r.came.has(k);return `<span class="${k>d?'later':''}" aria-label="${md(k)}${k>d?'':on?'有來':'沒來'}"><i class="ico i7 ${on?'':'off'}"></i><small>${md(k)}</small></span>`}).join('')}</div>
 <p>這週按了 ${C.daysThisWeek(P,d)} 天「出發」，目標是 4 天。${r.min?`有來的日子，平均一天 ${r.min} 分鐘。`:''}</p></section>
 <section class="panel"><h2>各科，最近 30 天</h2>${r.since===null?'<p>還沒有紀錄，下次開始練就會記。</p>':`<ul class="rep">${r.tabs.map(x=>`<li><b>${TAB[x.tab]}</b><span>${rate(x)}<small>${x.n?`${x.ok}／${x.n} 題`:''}${x.n&&x.due?'，':''}${x.due?`該複習 ${x.due} 題`:''}</small></span></li>`).join('')}</ul><p class="small">${UI.parentNote}從 ${md(r.since)} 開始記，看過提示 ${r.hints} 次。</p>`}</section>
 <section class="panel"><h2>最常卡住的地方</h2>${r.weak.length?`<ul class="rep">${r.weak.map(w=>{const p=bank.points[w.pid];return `<li><b>${TAB[p.tab]}</b><span>${esc(p.name)}<small>${esc(TOPIC[p.topic].name)}，${w.n} 次錯 ${w.bad} 次</small></span></li>`}).join('')}</ul><p class="small">${UI.parentTip}</p>`:'<p>目前沒有一直錯的。</p>'}</section>`}
const parentText=()=>{const P=pv||S,d=C.safeDay(P,today()),r=C.report(P,bank,d),w=r.weak.map(w=>`${TAB[bank.points[w.pid].tab]}「${bank.points[w.pid].name}」`);
 return `複習紀錄 ${md(d)}\n這週來了 ${C.daysThisWeek(P,d)} 天，收服 ${C.caught(P,bank)} 隻怪物\n最近 30 天第一次作答：\n${r.tabs.filter(x=>x.n).map(x=>`${TAB[x.tab]} ${rate(x)}（${x.ok}／${x.n} 題）`).join('\n')||'還沒有紀錄'}${w.length?`\n最常卡住：${w.join('、')}`:''}`};
// 第一趟打完、或有夥伴加入後，問下一位想先等誰
function askGoal(){const c=waiting();if(!modal.hidden||S.goal||S.seen.goal||!S.trips||!c.length)return;if(c.length===1){S.goal=c[0];return save()}
 openModal(`<h2>${S.met.length?'下一位':'第二位'}夥伴想先等誰？</h2><div class="picks">${c.map(b=>`<button class="pick" data-act="goal" data-arg="${b}">${faceOf(b,1)}<strong>${role(b)}</strong><small>${NEAR[b]}收服 ${C.BUDDY[b].n} 隻</small></button>`).join('')}</div><p class="small">${UI.goalNote}</p>${btn('nogoal',UI.goalSkip)}`)}
let back=null;
function openModal(h){if(modal.hidden)back=document.activeElement;modal.innerHTML=`<div class="panel sheet" role="dialog" aria-modal="true">${h}</div>`;modal.hidden=false;app.inert=true;modal.querySelector('button,textarea')?.focus()}
function closeModal(){modal.hidden=true;modal.innerHTML='';app.inert=false;back?.isConnected&&back.focus();back=null}
async function copy(t){try{await navigator.clipboard.writeText(t);toast(UI.copied)}catch{openModal(`<h2>長按複製</h2><textarea rows="6" readonly>${esc(t)}</textarea>${btn('close','關閉','primary')}`)}}
const shareText=()=>{const c=C.caught(S,bank);return `阿錯修復度 ${C.repair(S,bank,today())}%，收服 ${c} 隻怪物，這週來了 ${C.daysThisWeek(S,today())} 天。${S.flags.length?`\n覺得怪怪的題目：${S.flags.join('、')}`:''}`};
const begin=opt=>{const d=today();if(!C.startTrip(S,bank,d,Math.random,opt))return false;closeModal();last=null;hint=heard=false;t0=Date.now();save();C.tripDone(S)?acts.next():go('quiz');return true};
let want=null; // 有一趟沒打完時，先問要接著打還是換掉
const choose=(kind,arg)=>{const [k,v]=arg.split(':'),opt={kind,[k]:v};learned('tabs');if(S.trip){want=opt;return openModal(`<h2>${UI.unfinished}</h2><p class="center">已經答過的都記好了。</p>${btn('trip',UI.keepOld,'primary')}${btn('swap',UI.dropOld)}${btn('close','取消')}`)}if(begin(opt))return;if(kind==='sub'&&begin({...opt,kind:'free'}))toast(UI.toFree);else toast('這裡現在沒有題目可以出')};
function newBuddy(){const b=ORDER.find(b=>b!=='cuo'&&!S.met.includes(b)&&C.buddyOpen(S,bank,b));if(!b)return;S.met.push(b);if(S.goal===b)S.goal='';if(!S.goal)delete S.seen.goal;save();const k=Object.keys(C.ISLE).find(k=>C.ISLE[k]===b);sound('join',.3);
 fx('join',`<i class="isleBg" style="background-image:url(img/isle-${k}.webp)"></i><div class="two">${faceOf(b,1,'from')}${faceOf(b,4,'to')}</div><p class="bubble big"><span>${BUDDIES[b].name}來了！${ISLES[k]}開放</span></p>`,3400,()=>openModal(`${faceOf(b,1,'bigmon')}<h2>${BUDDIES[b].name}想加入</h2><p class="center">${BUDDIES[b].join}</p><p class="center">新的島也開了：${ISLES[Object.keys(C.ISLE).find(k=>C.ISLE[k]===b)]}</p>${btn('move','換他上場，去他的島','primary',b)}${btn('close','先不要')}`));return true}
// 修復度跨過門檻：舊外觀換成新外觀，只播一次
function newLook(){const n=C.lookOf(S,bank,today()),old=S.look;if(n<=old)return;S.look=n;save();sound('join',.3);
 fx('up',`<div class="two">${faceOf('cuo',1,'from',old)}${faceOf('cuo',4,'to')}${sparks()}</div><p class="bubble big"><span>${LOOKS[n][0]}！</span></p><i class="flash"></i>`,2600,()=>{go(screen);openModal(`${faceOf('cuo',1,'bigmon')}<h2>${LOOKS[n][0]}</h2><p class="center">${LOOKS[n][1]}</p><p class="center small">修復度到 ${C.LOOK[n-1]}% 了，這是你修好的。</p>${btn('close',UI.cont,'primary')}`)});return true}
const acts={
 trip(){if(!begin())go('home')},swap(){S.trip=null;const o=want;save();if(!begin(o)&&begin({...o,kind:'free'}))toast(UI.toFree)},
 sub(a){choose('sub',a)},free(a){choose('free',a)},
 tabs(){closeModal();if(screen==='result')learned('install');go('tabs')},units(a){curTab=a;learned('tabs');go('units')},grade(a){grade=+a;go(screen)},
 openunit(a){if(!S.open.includes(a))S.open.push(a);save();const y=scrollY;go(screen);scrollTo(0,y);monCard(a)},
 longs(a){if(a)lkind=a;learned('tabs');go('longs')},long(a){lg={id:a,shown:0,ck:new Set()};go('long')},
 lnext(){const y=scrollY;lg.shown++;learned('long');go('long');scrollTo(0,y);app.querySelector('[data-act=lnext],[data-act=lck]')?.focus({preventScroll:true})},
 lck(a){const y=scrollY;lg.ck.has(+a)?lg.ck.delete(+a):lg.ck.add(+a);go('long');scrollTo(0,y);app.querySelector(`[data-act=lck][data-arg="${a}"]`)?.focus({preventScroll:true})},
 ldone(){const g=C.logLong(S,lg.id,lg.ck.size,today());save();go('longs');toast(g?`記下來了，方塊 ＋${g}`:'記下來了')},
 buddies(){go('buddies');newBuddy()},buddy(a){S.buddy=a;save();closeModal();go(screen==='buddies'?'buddies':'home');toast(`${B().name}上場`)},
 goal(a){S.goal=a;learned('goal');save();closeModal();go(screen==='buddies'?'buddies':screen);toast(`目標：${role(a)}`)},nogoal(){learned('goal');closeModal()},
 move(a){S.scene=Object.keys(C.ISLE).find(k=>C.ISLE[k]===a);acts.buddy(a)},scene(a){if(!C.isleOpen(S,a))return;const y=scrollY;S.scene=a;save();go('buddies');scrollTo(0,y);toast(`搬到${ISLES[a]}`)},
 landscene(){const ks=Object.keys(ISLES).filter(k=>C.isleOpen(S,k)),y=scrollY;S.landScene[land]=ks[(ks.indexOf(S.landScene[land])+1)%ks.length];save();go('base');scrollTo(0,y)},
 parent(){closeModal();go('parent')},pcopy(){copy(parentText())},pback(){pv=null;go('parent')},
 pload(){openModal(`<h2>${UI.pasteTitle}</h2><p>${UI.pasteNote}</p><textarea id="code" rows="4" aria-label="存檔碼"></textarea>${btn('psee',UI.see,'primary')}${btn('close','取消')}`)},
 psee(){const s=C.importCode($('#code').value,bank);if(!s)return toast('這串存檔碼不完整，請重新複製一次。');pv=s;closeModal();go('parent')},
 land(a){land=+a;go('base')},bmode(a){baseMode=a;go('base')},guest(a){const e=$('.guests'),x=e?.scrollLeft||0,y=scrollY;guest=a;go('base');scrollTo(0,y);if($('.guests'))$('.guests').scrollLeft=x},
 buy(){if(C.buyLand(S)){land=S.lands.length;save();go('base');toast('新的地開好了')}},
 script(){heard=true;if(voice())hint=true;learned('listen');go('quiz')},
 pick(a){if(last||!S.trip)return;const it=S.trip.items[S.trip.i],ty=bank.points[it.pid].variants[it.v].type;last={...C.answer(S,bank,+a,{hint,day:today(),sec:(Date.now()-t0)/1e3}),choice:+a};learned('pick');if(bank.points[it.pid].variants[it.v].listen)learned('listen');if(ty==='catch')learned('catch');save();go('quiz');last.up?levelUp(bank.points[it.pid].topic,last.was,last.up):sound(last.ok?'right':'wrong');const n=$('[data-act=next]');n?.focus({preventScroll:true});n?.scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},
 next(){last=null;hint=heard=false;t0=Date.now();globalThis.speechSynthesis?.cancel();if(C.tripDone(S)){res=C.finishTrip(S,today());save();go('result');newBuddy()||newLook()||askGoal()}else go('quiz')},
 hint(){hint=true;go('quiz');toast(UI.hintNote)},
 flag(){const it=S.trip?.items[S.trip.i-1];if(!it)return;const k=it.pid+'#'+it.v;if(!S.flags.includes(k))S.flags.push(k);save();$('[data-act=flag]').textContent=UI.flagged},
 speak(){const it=S.trip.items[S.trip.i-(last?1:0)],q=bank.points[it.pid].variants[it.v];if(!('speechSynthesis'in window)||(q.listen&&!voice())){if(q.listen&&!last){heard=true;go('quiz')}return toast(UI.noVoice)}
  speechSynthesis.cancel();const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),parts=q.listen?q.listen.split(/(?=\b[AB]: )/):[q.q.replace(/_+/g,' blank ').replace(/[\u3400-\u9fff「」：，。？！…]+/g,' ')];
  for(const x of parts){const u=new SpeechSynthesisUtterance(x.replace(/^[AB]: /,'')),b=/^B: /.test(x);u.lang='en-US';u.rate=.88;u.pitch=b?.8:1.15;if(vs.length)u.voice=vs[b?vs.length-1:0];speechSynthesis.speak(u)}},
 home(){closeModal();pv=null;if(screen==='result')learned('install');last=null;hint=false;go('home')},
 askhome(){openModal(`<h2>回主畫面？</h2><p class="center">打到一半的進度會留著，等等可以接著打。</p>${btn('home',UI.home,'primary')}${btn('close',UI.cont)}`)},
 album(){go('album')},base(){if(screen==='result')learned('install');land=0;baseMode='tile';go('base')},settings,pause,how,load:loadBox,close:closeModal,mon:monCard,
 tile(a){const y=scrollY;tile=+a;go('base');scrollTo(0,y)},tset(a){const y=scrollY;tset=+a;go('base');scrollTo(0,y);app.querySelector(`.set[data-arg="${a}"]`)?.focus({preventScroll:true})},
 place(a){const y=scrollY,l=C.landOf(S,land),gx=$('.guests')?.scrollLeft||0,redo=()=>{save();go('base');scrollTo(0,y);if($('.guests'))$('.guests').scrollLeft=gx;app.querySelector(`.cell[data-arg="${a}"]`)?.focus({preventScroll:true})};
  if(baseMode==='mon'){if(C.settle(S,bank,+a,guest,land)){learned('settle');return redo()}return toast(guest?'要放在有方塊的格子上':'先點一隻怪物')}
  if(C.place(S,bank,+a,l.base[+a]===tile?-1:tile,land)){if(tile>=0)learned('place');redo()}else if(tile>=0&&S.blocks<1)toast('方塊用完了，再打一趟就有')},
 mute(){S.mute=!S.mute;save();sound('right');settings()},quiet(){S.quiet=!S.quiet;save();go(screen);settings()},
 teach(){for(const k of ['pick','catch','place','install','tabs','settle','listen','long'])delete S.seen[k];save();closeModal();toast('下次會再教一遍')},
 famload(){toast('讀取中…');famLoad()},olds(){oldBox()},
 askold(a){openModal(`<h2>換回這一份？</h2><p>會換成 ${clock(+a)} 的進度。現在這份也會留著，之後還能再換回來。</p>${btn('getold','換回這一份','primary',a)}${btn('close','不要')}`)},
 async getold(a){closeModal();toast('讀取中…');let s=null;try{s=C.clean((await Y.old(+a)).data,bank)}catch{}if(!s)return toast(UI.noNet);if(!await Y.run())return toast(UI.noNet);S=s;last=null;save();Y.run({keep:true});go('home');toast('進度救回來了')},
 link(){openModal(`<h2>${UI.link}</h2><p>${UI.linkNote}</p><textarea id="code" rows="3" aria-label="連結"></textarea>${btn('dolink',UI.link,'primary')}${btn('close','取消')}`)},
 dolink(){if(!Y.join($('#code').value))toast(UI.linkBad)},
 save(){copy(C.exportCode(S))},share(){copy(shareText())},
 doload(){const s=C.importCode($('#code').value,bank);if(!s)return toast(UI.badCode);S=s;last=null;save();closeModal();go('home');toast('紀錄接回來了')},
 askreset(){openModal(`<h2>確定全部重來？</h2><p>怪物、方塊、基地都會清掉${Y.state().on?'。後悔的話，可以到設定按「救回之前的進度」':'，救不回來。建議先複製存檔碼'}。</p>${btn('save',UI.save,'primary')}${btn('reset','清掉重來')}${btn('close','不要')}`)},
 async reset(){if(Y.state().on)await Y.run();S=C.fresh();last=null;save();Y.run({keep:true});closeModal();go('home')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)acts[b.dataset.act](b.dataset.arg)});
$('#fx').addEventListener('click',()=>fx.end?.());
document.addEventListener('keydown',e=>{if(fx.end){e.preventDefault();return fx.end()}if(e.key==='Escape'||(e.key==='p'&&e.target.tagName!=='TEXTAREA')){if(!modal.hidden)closeModal();else if(screen==='quiz')pause();else if(screen!=='home'&&!Y.VIEW)acts.home()}
 if(e.key==='Tab'&&!modal.hidden){const f=[...modal.querySelectorAll('button,textarea')];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
addEventListener('visibilitychange',()=>{if(document.hidden)globalThis.speechSynthesis?.cancel();else if(!MEM&&!last&&modal.hidden){const s=load();if(s&&screen==='home'){S=s;go('home')}}});
const voice=()=>'speechSynthesis'in window&&speechSynthesis.getVoices().some(v=>/^en/i.test(v.lang));globalThis.speechSynthesis?.getVoices();
if(Y.VIEW){document.title=UI.famTitle;go('family');famLoad();document.addEventListener('visibilitychange',()=>{if(!document.hidden)famLoad()})}
else{go('home');if(!MEM)Y.start({get:()=>S,empty:C.isNew,merge:(a,b)=>C.merge(a,b,bank),calm:()=>screen==='home'&&modal.hidden,set:x=>{const s=C.clean(x,bank);if(!s)return false;S=s;last=null;try{localStorage.setItem(C.KEY,JSON.stringify(S))}catch{}go('home');return true}})}
if(!storageOk)toast(UI.noSave);navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
// 閒下來才把其他怪物圖抓進快取，斷網也看得到
addEventListener('load',()=>setTimeout(async()=>{if(navigator.connection?.saveData||Y.VIEW)return;for(const n of ['tiles','tiles2','tiles3','icons2','bot2','bot3','bot4',...new Set(bank.topics.map(t=>t.sheet)),...ORDER.slice(1).map(b=>'buddy-'+b),...Object.keys(C.ISLE).map(k=>'isle-'+k)])await new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=`img/${n}.webp`})},1500));
