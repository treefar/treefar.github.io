import * as C from './core.js';import {SUBJECT,MON,STAGE,TILES,L,UI} from './lines.js';import {SUBJECTS} from './data.js';
const bank=C.makeBank(SUBJECTS),$=s=>document.querySelector(s),app=$('#app'),modal=$('#modal');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// 測試用：?day=3 代表假裝過了 3 天，?mem=1 不寫入存檔
const qs=new URLSearchParams(location.search),shift=Math.max(0,Math.min(900,parseInt(qs.get('day'))||0)),MEM=qs.has('mem');
let storageOk=true,lost=false,screen='home',last=null,res=null,hint=false,tile=0,lastSay={};
const today=()=>C.safeDay(S,C.dayOf()+shift);
function load(){let t=null;try{t=localStorage.getItem(C.KEY)}catch{storageOk=false}
 if(!t)return null;try{const s=C.clean(JSON.parse(t),bank);if(s)return s}catch{}try{localStorage.setItem(C.KEY+'.broken',t)}catch{}return null}
function save(){if(MEM)return;try{localStorage.setItem(C.KEY,JSON.stringify(S));storageOk=true}catch{if(storageOk)toast(UI.noSave);storageOk=false}}
let S=load()||C.fresh();
if(!MEM)addEventListener('storage',e=>{if(e.key===C.KEY&&e.newValue){const s=load();if(s){S=s;last=null;closeModal();go('home')}}});
const say=k=>{const a=L[k];let x;do x=a[Math.floor(Math.random()*a.length)];while(a.length>1&&x===lastSay[k]);lastSay[k]=x;return x};
const face=n=>`<div class="bot bot${n}" role="img" aria-label="阿錯"></div>`;
const talk=(n,text)=>`<div class="talk">${face(n)}${S.quiet?'':`<p class="bubble"><span>${esc(text)}</span></p>`}</div>`;
const mon=(id,stage,cls='')=>{const sub=id.slice(0,-2),row=+id.slice(-1)-1,col=Math.max(0,stage-2);return `<div class="mon ${cls} ${stage?'':'shadow'}" style="background-image:url(img/${sub}.webp);background-position:${col*50}% ${row*33.3333}%" role="img" aria-label="${stage?MON[id]:'還沒遇見的怪物'}"></div>`};
const btn=(act,text,cls='',arg='')=>`<button class="btn ${cls}" data-act="${act}" data-arg="${arg}"><span>${esc(text)}</span></button>`;
const ico=(n,act,label)=>`<button class="ico i${n}" data-act="${act}" aria-label="${label}"></button>`;
const pic=n=>`<i class="ico i${n}" aria-hidden="true"></i>`;
const teach=(k,text)=>S.seen[k]?'':`<p class="teach"><span>${esc(text)}</span></p>`;
const learned=k=>{if(!S.seen[k]){S.seen[k]=true;save()}};
function toast(t){const e=$('#toast');e.innerHTML=`<span>${esc(t)}</span>`;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',2600)}
function go(s){screen=s;app.className=s;app.innerHTML=({home,quiz,result,album,base}[s])();scrollTo(0,0)}
function home(){const d=today(),n=C.daysThisWeek(S,d),can=C.canTrip(S,d),newbie=S.trips===0,away=S.lastDay&&d-S.lastDay>=4;
 const line=newbie?L.first[0]:!can?say('rest'):away?say('back'):say('home');
 return `<img class="logo" src="img/logo.webp" alt="阿錯修復計畫">
 ${newbie?'<div class="stats"></div>':`<div class="stats"><p class="tag"><span>修復度 ${C.repair(S,bank)}%</span></p><p class="tag cells" aria-label="本週 ${n} 天，目標 4 天"><span>本週</span>${[0,1,2,3].map(i=>`<i class="ico i7 ${i<n?'':'off'}"></i>`).join('')}</p></div>`}
 <div class="stageArea">${S.quiet&&!newbie?'':`<p class="bubble big"><span>${esc(line)}</span></p>`}${face(newbie?3:!can?6:1)}</div>
 <div class="dock">${can?btn('trip',S.trip?UI.resume:S.tripsToday.day===d&&S.tripsToday.n?UI.more:UI.go,'primary'):btn('base','去蓋基地','primary')}
 ${newbie?`<button class="link" data-act="load">${UI.load}</button>`:`<div class="row">${[[2,'album',UI.album],[3,'base',UI.base],[4,'settings',UI.settings]].map(([i,a,t])=>`<button class="nav" data-act="${a}">${pic(i)}<span>${t}</span></button>`).join('')}</div>`}</div>`}
function quiz(){const t=S.trip,it=t.items[t.i-(last?1:0)],p=bank.points[it.pid],q=p.variants[it.v],stub=(S.points[it.pid]?.miss||0)>=3,showHint=hint||(stub&&!last);
 const st=C.monster(S,bank.topics.find(x=>x.id===p.topic)).stage,done=t.items.slice(0,t.i).filter(x=>x.mode!=='retry').length;
 const mood=last?(last.ok?(q.type==='catch'?3:4):5):q.type==='catch'?2:it.mode==='retry'?5:1;
 const line=last?(last.ups.length&&last.ups.at(-1)!=='met'?say(last.ups.at(-1)):say(last.ok?'right':'wrong')):it.mode==='retry'?say('retry'):say(q.type==='catch'?'catch':'ask');
 return `<header>${ico(5,'pause','暫停')}<p class="tag"><span>${it.mode==='retry'?'再戰一次':`${Math.min(last&&it.mode!=='retry'?done:done+1,t.planned)}／${t.planned}`}</span></p><p class="tag"><span>${SUBJECT[p.subject]}</span></p></header>
 <div class="duel">${talk(mood,line)}${mon(p.topic,Math.max(st,0),last?.ok?'hop':'')}</div>
 <section class="panel"><h2>${esc(p.name)}${p.subject==='english'&&'speechSynthesis'in window?ico(10,'speak','唸題目'):''}</h2><p class="q" ${p.subject==='english'&&q.type!=='catch'?'lang="en"':''}>${esc(q.q)}</p>${showHint?`<p class="hint">提示：${esc(p.hint)}</p>`:''}</section>
 ${last?'':q.type==='catch'&&S.seen.pick?teach('catch',UI.teachCatch):teach('pick',UI.teachPick)}
 <div class="opts">${it.order.map((o,i)=>`<button class="btn opt ${last?(i===last.correct?'good':i===last.choice?'bad':'dim'):''}" ${last?'disabled':''} data-act="pick" data-arg="${i}"><span>${last&&i===last.correct?'<b class="sr">正確答案：</b>':last&&i===last.choice?'<b class="sr">你選的：</b>':''}${esc(q.options[o])}</span></button>`).join('')}</div>
 ${last?`<section class="panel dark why"><p><b>${last.ok?'為什麼對':'看這裡'}</b>${last.gain?`<em>方塊 ＋${last.gain}</em>`:''}</p><p>${esc(q.why)}</p><button class="link" data-act="flag">${S.flags.includes(it.pid+'#'+it.v)?UI.flagged:UI.flag}</button></section>${btn('next',C.tripDone(S)?UI.finish:UI.next,'primary after')}`
 :it.mode==='retry'||showHint?'':`<button class="link" data-act="hint">${UI.hint}</button>`}`}
function result(){const r=res,tops=[...new Set(r.pids.map(id=>bank.points[id].topic))];
 return `<div class="stageArea">${S.quiet?'':`<p class="bubble big"><span>${esc(say(r.week?'week':'done'))}</span></p>`}${face(r.week?4:6)}</div>
 <section class="panel"><h2>今天遇到的怪物</h2><div class="met">${tops.map(id=>mon(id,C.monster(S,bank.topics.find(t=>t.id===id)).stage)).join('')}</div><p class="center">答對 ${r.right}／${r.total}，方塊 ＋${r.gain}</p><p class="center">${UI.tomorrow}</p></section>
 ${S.seen.install?'':`<section class="panel dark"><p>${UI.install}</p></section>`}
 <div class="dock">${btn('base',`去蓋基地（方塊 ${S.blocks}）`,'primary')}${btn('home',UI.home)}</div>`}
function album(){return `<header>${ico(6,'home','回主畫面')}<h1>圖鑑</h1></header><div class="grid">${bank.topics.map(t=>{const m=C.monster(S,t);return `<button class="card" data-act="mon" data-arg="${t.id}">${mon(t.id,m.stage)}<strong>${m.stage?MON[t.id]:'？？？'}</strong><small>${SUBJECT[t.subject]}・${STAGE[m.stage]}</small></button>`}).join('')}</div>`}
function monCard(id){const t=bank.topics.find(x=>x.id===id),m=C.monster(S,t);learned('album');
 openModal(`${mon(id,m.stage,'bigmon')}<h2>${m.stage?MON[id]:'還沒遇見'}</h2><p class="center">${STAGE[m.stage]}</p><ul>${t.points.map((pid,i)=>`<li><span>${m.pips[i]?esc(bank.points[pid].name):'？？？'}</span><em>${['未知','遇見','記住','記牢','忘不掉'][m.pips[i]]}</em></li>`).join('')}</ul><p class="small">記住 2 個收服，記牢 4 個進化，5 個都忘不掉就是終極體。</p>${btn('close','關閉')}`)}
function base(){const open=C.tilesOpen(S,bank);if(tile>=open)tile=0;
 return `<header>${ico(6,'home','回主畫面')}<h1>基地</h1><p class="tag"><span>方塊 ${S.blocks}</span></p></header>${S.seen.place?'':teach('place',UI.teachPlace)}
 <div class="world">${S.base.map((b,i)=>`<button class="cell" data-act="place" data-arg="${i}" aria-label="第 ${Math.floor(i/8)+1} 排第 ${i%8+1} 格，${b<0?'空的':TILES[b]}" style="${b<0?'':tileBg(b)}"></button>`).join('')}</div>
 <section class="panel"><div class="palette">${TILES.map((n,i)=>`<button class="swatch ${tile===i?'on':''}" ${i<open?'':'disabled'} data-act="tile" data-arg="${i}" aria-label="${n}${i<open?'':'，還沒解鎖'}" aria-pressed="${tile===i}" style="${tileBg(i)}">${i<open?'':pic(11)}</button>`).join('')}</div>
 <p class="center">${tile<0?'拆除中：點方塊拿回來':`手上是：${TILES[tile]}`}${open<16?'。收服怪物會解鎖新方塊':''}</p></section>${btn('tile',tile<0?'回到放方塊':'拆除','',tile<0?0:-1)}`}
const tileBg=i=>`background-image:url(img/tiles.webp);background-position:${(i%4)*33.3333}% ${Math.floor(i/4)*33.3333}%`;
function settings(){openModal(`<h2>設定</h2>${btn('quiet',S.quiet?UI.quietOn:UI.quietOff)}${btn('how',UI.how)}${btn('save',UI.save)}${btn('load',UI.load)}${btn('share',UI.share)}${btn('teach',UI.again)}<button class="link" data-act="askreset">${UI.reset}</button>${btn('close','關閉','primary')}`)}
function pause(){openModal(`<h2>暫停</h2><p class="center">進度已經存好了。</p>${btn('close',UI.cont,'primary')}${btn('how',UI.how)}${btn('askhome',UI.home)}`)}
const how=()=>openModal(`<h2>${UI.how}</h2><ol>${UI.howto.map(x=>`<li>${x}</li>`).join('')}</ol>${btn('close','知道了','primary')}`);
function loadBox(){openModal(`<h2>${UI.load}</h2><p>貼上之前複製的那一串。這台裝置目前的紀錄會被換掉。</p><textarea id="code" rows="4" aria-label="存檔碼"></textarea>${btn('doload','換成這份紀錄','primary')}${btn('close','取消')}`)}
let back=null;
function openModal(h){if(modal.hidden)back=document.activeElement;modal.innerHTML=`<div class="panel sheet" role="dialog" aria-modal="true">${h}</div>`;modal.hidden=false;app.inert=true;modal.querySelector('button,textarea')?.focus()}
function closeModal(){modal.hidden=true;modal.innerHTML='';app.inert=false;back?.isConnected&&back.focus();back=null}
async function copy(t){try{await navigator.clipboard.writeText(t);toast(UI.copied)}catch{openModal(`<h2>長按複製</h2><textarea rows="6" readonly>${esc(t)}</textarea>${btn('close','關閉','primary')}`)}}
const shareText=()=>{const c=bank.topics.filter(t=>C.monster(S,t).stage>=2).length;return `阿錯修復度 ${C.repair(S,bank)}%，收服 ${c} 隻怪物，這週來了 ${C.daysThisWeek(S,today())} 天。${S.flags.length?`\n覺得怪怪的題目：${S.flags.join('、')}`:''}`};
const acts={
 trip(){const d=today();if(!C.startTrip(S,bank,d))return go('home');last=null;hint=false;save();C.tripDone(S)?acts.next():go('quiz')},
 pick(a){if(last||!S.trip)return;const it=S.trip.items[S.trip.i],ty=bank.points[it.pid].variants[it.v].type;last={...C.answer(S,bank,+a,{hint,day:today()}),choice:+a};learned('pick');if(ty==='catch')learned('catch');save();go('quiz');const n=$('[data-act=next]');n?.focus({preventScroll:true});n?.scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},
 next(){last=null;hint=false;if(C.tripDone(S)){res=C.finishTrip(S,today());save();go('result')}else go('quiz')},
 hint(){hint=true;go('quiz');toast(UI.hintNote)},
 flag(){const it=S.trip?.items[S.trip.i-1];if(!it)return;const k=it.pid+'#'+it.v;if(!S.flags.includes(k))S.flags.push(k);save();$('[data-act=flag]').textContent=UI.flagged},
 speak(){const it=S.trip.items[S.trip.i-(last?1:0)],u=new SpeechSynthesisUtterance(bank.points[it.pid].variants[it.v].q.replace(/_+/g,' blank ').replace(/[\u3400-\u9fff「」：，。？！…]+/g,' '));u.lang='en-US';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)},
 home(){closeModal();if(screen==='result')learned('install');last=null;hint=false;go('home')},
 askhome(){openModal(`<h2>回主畫面？</h2><p class="center">打到一半的進度會留著，等等可以接著打。</p>${btn('home',UI.home,'primary')}${btn('close',UI.cont)}`)},
 album(){go('album')},base(){if(screen==='result')learned('install');go('base')},settings,pause,how,load:loadBox,close:closeModal,mon:monCard,
 tile(a){tile=+a;go('base')},
 place(a){const y=scrollY;if(C.place(S,bank,+a,S.base[+a]===tile?-1:tile)){if(tile>=0)learned('place');save();go('base');scrollTo(0,y);app.querySelector(`.cell[data-arg="${a}"]`)?.focus({preventScroll:true})}else if(tile>=0&&S.blocks<1)toast('方塊用完了，明天再賺')},
 quiet(){S.quiet=!S.quiet;save();go(screen);settings()},
 teach(){for(const k of ['pick','catch','place','install'])delete S.seen[k];save();closeModal();toast('下次會再教一遍')},
 save(){copy(C.exportCode(S))},share(){copy(shareText())},
 doload(){const s=C.importCode($('#code').value,bank);if(!s)return toast(UI.badCode);S=s;last=null;save();closeModal();go('home');toast('紀錄接回來了')},
 askreset(){openModal(`<h2>確定全部重來？</h2><p>怪物、方塊、基地都會清掉，救不回來。建議先複製存檔碼。</p>${btn('save',UI.save,'primary')}${btn('reset','清掉重來')}${btn('close','不要')}`)},
 reset(){S=C.fresh();last=null;save();closeModal();go('home')}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled)acts[b.dataset.act](b.dataset.arg)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'||(e.key==='p'&&e.target.tagName!=='TEXTAREA')){if(!modal.hidden)closeModal();else if(screen==='quiz')pause();else if(screen!=='home')acts.home()}
 if(e.key==='Tab'&&!modal.hidden){const f=[...modal.querySelectorAll('button,textarea')];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
addEventListener('visibilitychange',()=>{if(document.hidden)globalThis.speechSynthesis?.cancel();else if(!MEM&&!last&&modal.hidden){const s=load();if(s&&screen==='home'){S=s;go('home')}}});
go('home');if(!storageOk)toast(UI.noSave);for(const n of ['math','english','science','humanities','tiles'])new Image().src=`img/${n}.webp`;navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
