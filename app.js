// 換頁、工具列、計時、抽籤、計分
{
const S=$('#stage'),O=$('#over'),B=$('#bar'),C=$('#clock'),D=new Proxy({},{get:(_,n)=>LES[n]?lesson(n):undefined});let les=0,i=0,off,open='';
const icon={};
function bar(){const L=D[les];B.innerHTML=les?`<button data-b="home">首頁</button><button data-b="menu">活動</button><button data-b="time">計時</button><button data-b="pick">抽籤</button><button data-b="score">計分</button><button data-b="note">老師提示</button><span class="ti">${i+1}／${L.length}　${L[i].t}${L[i].m?`　約 ${L[i].m} 分`:''}</span><button data-b="full">全螢幕</button><button data-b="prev" ${i?'':'disabled'}>上一頁</button><button class="nx" data-b="next" ${i<L.length-1?'':'disabled'}>下一頁</button>`:`<button data-b="time">計時</button><button data-b="pick">抽籤</button><button data-b="score">計分</button><span class="ti">可以用手指、滑鼠、簡報筆或鍵盤方向鍵操作</span><button data-b="full">全螢幕</button>`;$$('button',B).forEach(b=>b.classList.toggle('on',b.dataset.b===open))}
function show(){off?.();off=null;close();const el=S.cloneNode(false);el.innerHTML='';$('#stage').replaceWith(el);
  theme(les);if(!les)home(el);
  else off=D[les][i].d(el);bar()}
window.go=go;function go(l,k){les=l;i=k;const h=l?`#l${l}-${k+1}`:'#home';if(location.hash!==h)history.replaceState(null,'',h);show()}
const step=n=>{if(les&&D[les][i+n])go(les,i+n)};
const close=()=>{open='';O.innerHTML='';$$('button',B).forEach(b=>b.classList.remove('on'))};
// 計時
let T=0,tid,run=false;const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const beep=()=>{try{const a=new (window.AudioContext||webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.setValueAtTime(.25,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.3);o.connect(g).connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+.3)})}catch{}};
let end=0;const tick=()=>{T=Math.max(0,Math.round((end-Date.now())/1000));C.textContent=T?fmt(T):'時間到';if(!T){run=false;clearInterval(tid);C.classList.add('end');beep()}if(open==='time')tool('time',1)};
window.clock=s=>{clearInterval(tid);T=s;end=Date.now()+s*1000;run=true;C.hidden=false;C.classList.remove('end');C.textContent=fmt(s);tid=setInterval(tick,250)};
const pause=()=>{if(run){clearInterval(tid);run=false}else if(T){end=Date.now()+T*1000;run=true;tid=setInterval(tick,250)}};
let picking;
window.tool=(k,keep)=>{if(open===k&&!keep)return close();open=k;const L=D[les],m=les&&L[i].m;
  const P={time:()=>`<div class="pop" style="left:3rem;width:62rem"><h3>倒數計時</h3><p class="big">${fmt(T)}</p><div class="row">${[1,2,3,5,10].map(x=>`<button class="bt" data-s="${x*60}">${x} 分</button>`).join('')}${m&&![1,2,3,5,10].includes(m)?`<button class="bt" data-s="${m*60}">本頁 ${m} 分</button>`:''}</div><div class="row"><button class="bt g" data-p>${run?'暫停':'繼續'}</button><button class="bt" data-add>加 1 分</button><button class="bt" data-hide>收起</button></div></div>`,
   pick:()=>`<div class="pop" style="left:14rem;width:56rem"><h3>抽籤</h3><p class="big" id="pk">${st.last||'？'}</p><p style="text-align:center">號碼 1 到 <b>${st.max}</b>，已抽 ${st.drawn.length} 人，抽過不重複</p><div class="row"><button class="bt" data-mx="-1">人數 －</button><button class="bt" data-mx="1">人數 ＋</button><button class="bt" data-re>重新開始</button></div><div class="row"><button class="bt g" data-go style="min-width:30rem">抽一位</button></div></div>`,
   score:()=>`<div class="pop" style="left:50%;transform:translateX(-50%)"><h3>小組計分</h3><div class="tm" style="grid-template-columns:repeat(${Math.min(4,st.n)},1fr)">${Array.from({length:st.n},(_,j)=>`<div>第 ${j+1} 組<b>${st.teams[j]||0}</b><div class="row"><button class="bt" data-dn="${j}" aria-label="第 ${j+1} 組減 100 分">－</button><button class="bt" data-up="${j}" aria-label="第 ${j+1} 組加 100 分">＋</button></div></div>`).join('')}</div><div class="row"><button class="bt" data-n="-1">少一組</button><button class="bt" data-n="1">多一組</button><button class="bt" data-z>分數歸零</button><button class="bt g" data-hide>收起</button></div></div>`,
   note:()=>`<div class="pop note" style="left:52rem"><h3>老師提示</h3><ul style="padding-left:1.2em">${L[i].n.map(x=>`<li>${x}</li>`).join('')}</ul><button class="bt g" data-hide>收起</button></div>`,
   menu:()=>`<div class="pop" style="left:3rem"><div class="menu" style="${L.length>18?'width:148rem;grid-template-columns:1fr 1fr 1fr':''}">${(L.length>18?[0,1,2]:[0,1]).map((c,_,cs)=>`<div>${L.map((x,k)=>[x,k]).filter(([,k])=>Math.floor(k/Math.ceil(L.length/cs.length))===c).map(([x,k])=>`<button class="bt ${k===i?'g':''}" data-j="${les},${k}">${k+1}　${x.t}${x.m?`<small>${x.m} 分</small>`:''}</button>`).join('')}</div>`).join('')}</div><div class="row"><button class="bt" data-full>${st.full?'改成一節課精華':'改成全部活動'}</button><button class="bt" data-wipe>清除上一班的紀錄</button></div></div>`};
  O.innerHTML=P[k]();$$('button',B).forEach(b=>b.classList.toggle('on',b.dataset.b===k))};
O.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('hide'in d)return close();if(d.s){clock(+d.s);return close()}if('p'in d){pause();return tool('time',1)}if('add'in d){T+=60;if(run)end+=6e4;else clock(T);return tool('time',1)}
  if(d.mx){st.max=Math.max(2,Math.min(60,st.max+ +d.mx));st.drawn=st.drawn.filter(x=>x<=st.max);save();return tool('pick',1)}if('re'in d){st.drawn=[];st.last='';save();return tool('pick',1)}
  if('go'in d){if(picking)return;let p=Array.from({length:st.max},(_,x)=>x+1).filter(x=>!st.drawn.includes(x));if(!p.length){st.drawn=[];p=Array.from({length:st.max},(_,x)=>x+1)}const w=p[Math.floor(Math.random()*p.length)];let n=0;picking=setInterval(()=>{const q=$('#pk');if(!q||++n>14){clearInterval(picking);picking=0;st.drawn.push(w);st.last=w;save();if(open==='pick')tool('pick',1)}else q.textContent=p[Math.floor(Math.random()*p.length)]},70);return}
  if(d.up){st.teams[d.up]=(st.teams[d.up]||0)+100}else if(d.dn)st.teams[d.dn]=Math.max(0,(st.teams[d.dn]||0)-100);else if(d.n)st.n=Math.max(2,Math.min(8,st.n+ +d.n));else if('z'in d)st.teams=st.teams.map(()=>0);
  else if(d.j){const [l,k]=d.j.split(',').map(Number);return go(l,k)}
  else if('full'in d){st.full=st.full?0:1;save();return go(les,0)}else if('wipe'in d){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='再按一次，清除分數、票數與抽籤';return}Object.assign(st,{teams:[0,0,0,0,0,0,0,0],used:[],seen:{},fav:{},votes:{},drawn:[],last:'',g:0,cur9:[],net9:[],g9:0});save();return show()}
  save();tool('score',1);};
const full=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()?.catch(()=>{})}catch{}};
B.onclick=e=>{const k=e.target.closest('button')?.dataset.b;if(!k)return;if(k==='next')step(1);else if(k==='prev')step(-1);else if(k==='home')go(0,0);else if(k==='full')full();else tool(k)};
C.onclick=()=>{if(C.classList.contains('end'))C.hidden=true;else tool('time')};
addEventListener('pointerdown',e=>{if(open&&!e.target.closest('.pop,#bar,#clock'))close()});
addEventListener('keydown',e=>{if(/INPUT/.test(e.target.tagName)&&e.target.type!=='range')return;if(e.key==='Escape')return close();if(['ArrowRight','PageDown'].includes(e.key)&&e.target.type!=='range'){e.preventDefault();step(1)}else if(['ArrowLeft','PageUp'].includes(e.key)&&e.target.type!=='range'){e.preventDefault();step(-1)}});
addEventListener('contextmenu',e=>e.preventDefault());addEventListener('dragstart',e=>e.preventDefault());
const m=/^#l(\d+)-(\d+)$/.exec(location.hash);m&&D[m[1]]?.[m[2]-1]?go(+m[1],m[2]-1):go(0,0);
addEventListener('hashchange',()=>{const m=/^#l(\d+)-(\d+)$/.exec(location.hash);if(m&&D[m[1]]?.[m[2]-1])go(+m[1],m[2]-1);else go(0,0)});
}
