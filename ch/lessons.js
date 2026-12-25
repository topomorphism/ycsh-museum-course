/* ch/gods.js */
// 天團降臨：六個畫面。畫面資料放在檔頭常數。
{
const CSS_HREF='ch/all.css';
if(!document.querySelector(`link[href="${CSS_HREF}"]`))document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="${CSS_HREF}">`);

// ── 圖示（自畫線條） ──
const svg=p=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON={
 fan:svg('<path d="M50 8C22 12 12 36 20 54c6 12 20 16 30 16s24-4 30-16C88 36 78 12 50 8z"/><path d="M50 70V14M50 62L26 34M50 62l24-28M50 66L22 52M50 66l28-14M50 70v24"/>'),
 gourd:svg('<circle cx="50" cy="31" r="15"/><circle cx="50" cy="68" r="25"/><path d="M50 16V7c4-3 9-2 11 2M39 45h22"/>'),
 drum:svg('<g transform="rotate(35 50 50)"><rect x="35" y="10" width="24" height="80" rx="9"/><path d="M35 22h24M35 78h24"/></g><path d="M71 56l18 34M80 52l12 36M70 56l5-4M81 52l5-2"/>'),
 sword:svg('<path d="M50 4l8 12v46H42V16zM50 16v44M28 64h44M50 64v22"/><circle cx="50" cy="91" r="5"/>'),
 lotus:svg('<path d="M50 12c14 14 14 32 0 46-14-14-14-32 0-46zM50 58C28 58 14 46 12 28c20 0 34 10 38 30zm0 0c22 0 36-12 38-30-20 0-34 10-38 30zM50 58v36M30 80c8-8 14-6 20 2"/>'),
 basket:svg('<path d="M18 52h64L72 88H28zM24 66h52M28 77h44M22 52C22 2 78 2 78 52"/><circle cx="37" cy="42" r="9"/><circle cx="53" cy="36" r="10"/><circle cx="66" cy="44" r="8"/>'),
 flute:svg('<g transform="rotate(-30 50 50)"><rect x="4" y="43" width="92" height="14" rx="7"/><path d="M20 50h.1M40 50h.1M52 50h.1M64 50h.1M76 50h.1M30 43v14"/></g>'),
 clapper:svg('<path d="M24 16l16-4 16 70-16 4zM46 12l16 4-16 70"/><path d="M55 17l23 6-16 66-10-3"/><path d="M32 22c10-14 26-14 36-2"/>'),
 heart:svg('<path d="M50 86C18 64 10 46 14 32c5-18 28-18 36 0 8-18 31-18 36 0 4 14-4 32-36 54z"/>'),
 bolt:svg('<path d="M58 6L22 56h24l-6 38 38-54H54z"/>'),
 bulb:svg('<path d="M36 66c0-10-14-16-14-32a28 28 0 0156 0c0 16-14 22-14 32zM38 78h24M42 90h16"/>'),
 moon:svg('<path d="M62 10a42 42 0 1028 60A34 34 0 0162 10z"/><path d="M68 18h16L68 36h16"/>'),
 shield:svg('<path d="M50 6l36 12v28c0 24-16 40-36 48-20-8-36-24-36-48V18z"/><path d="M34 50l12 12 22-24"/>'),
 ear:svg('<path d="M30 40c0-42 52-36 48 0-2 16-16 20-18 34-3 20-28 20-30 4M44 40c0-18 22-18 20 0-2 10-14 8-16 18"/>'),
 smile:svg('<circle cx="50" cy="50" r="42"/><path d="M28 58c10 22 34 22 44 0zM34 36h.1M66 36h.1"/>'),
 clock:svg('<circle cx="50" cy="54" r="36"/><path d="M50 32v22l16 10M18 20l14-12M82 20L68 8"/>'),
 rice:svg('<path d="M10 52h80c0 22-18 34-40 34S10 74 10 52zM36 86v8h28v-8M22 52c2-26 54-26 56 0M62 26L90 6"/>'),
 battery:svg('<rect x="10" y="28" width="72" height="46" rx="8"/><path d="M90 42v18M24 40v22M40 40v22M56 40v22M70 40v22"/>')
};
const unghost=()=>$$('.ghost').forEach(g=>g.remove());
const bad=e=>{if(!e)return;e.classList.remove('shake');e.offsetWidth;e.classList.add('shake')};
const later=()=>{const t=[];return{add:(f,ms)=>t.push(setTimeout(f,ms)),clear:()=>{t.forEach(clearTimeout);t.length=0}}};
function fit(el){const go=()=>$$('img[data-box]',el).forEach(im=>{const [a,b,c,d]=im.dataset.box.split(',').map(Number),W=im.parentNode.clientWidth,H=im.parentNode.clientHeight,nw=im.naturalWidth,nh=im.naturalHeight;if(!nw)return;const f=Math.min(W/((b-a)*nw),H/((d-c)*nh)),w=nw*f,h=nh*f;Object.assign(im.style,{width:w+'px',height:h+'px',left:W/2-(a+b)/2*w+'px',top:H/2-(c+d)/2*h+'px'})});$$('img[data-box]',el).forEach(im=>im.addEventListener('load',go,{once:true}));go();return go}
// 拖曳＋點選配對的共用寫法：key 放到 slot
function pair(el,{key,hit,btn}){let sel=null;const mark=()=>$$('[data-drag]',el).forEach(c=>c.classList.toggle('sel',c.dataset.drag===sel));
 dragger(el,{drop(k,to){sel=null;mark();if(to!=null)hit(k,to)},tap(b){const d=b.dataset;
  if(d.drag!=null){sel=sel===d.drag?null:d.drag;mark();return}
  if(d.drop!=null&&sel!=null){const k=sel;sel=null;mark();hit(k,d.drop);return}
  btn?.(b,!!sel)}});
 return()=>{sel=null}}

// ── 1 天團各有幾位 ──
const TEAMS=[
 {k:'he',n:2,pre:'和合',ans:'二',box:'□',suf:'仙',img:'hehe_1',why:'傳說寒山和拾得是好朋友，合起來代表和睦、同心。'},
 {k:'san',n:3,pre:'福祿壽',ans:'三',box:'□',suf:'星',img:'box_d1',why:'福氣、官位俸祿、長壽，三個願望一次到位。'},
 {k:'fo',n:7,pre:'過去',ans:'七',box:'□',suf:'佛',img:'bowl_1',why:'釋迦牟尼和他之前的六位佛，代表佛法一代接一代。'},
 {k:'xian',n:8,pre:'',ans:'八',box:'□',suf:'仙',img:'arm_in',why:'八個出身不同的人都成了仙，名單到明代才漸漸固定。'},
 {k:'luo',n:18,pre:'',ans:'十八',box:'□□',suf:'羅漢',img:'vase_1',why:'留在人間守護佛法。原本是 16 位，後來變成 18 位。'},
 {k:'yuan',n:25,pre:'',ans:'廿五',box:'□□□',suf:'圓通',img:'wu_01',why:'《楞嚴經》裡的 25 位，各自分享自己開悟的方法。'}];
const s1={t:'天團各有幾位？',m:3,n:['先請全班猜每一團有幾位，再請學生上台把人數牌拖過去。','也可以先點人數牌，再點團體。','全部答對後，卡片會翻面。請學生念出「為什麼在一起」。'],
d(el){const done=new Set(),T=later(),order=shuf(TEAMS),nums=shuf(TEAMS.map(t=>t.n));
 el.innerHTML=`${H('天團各有幾位？','這六個天團各有幾位？把人數牌拖到團體上。')}<div class="gd-teams">${order.map(t=>`<div class="gd-team" data-drop="${t.k}"><div class="gd-in"><div class="gd-face"><img src="${pic(t.img)}" alt="${t.pre}${t.suf}的文物圖"><h2 class="gd-name">${t.pre}<b>${t.box}</b>${t.suf}</h2></div><div class="gd-face gd-bk"><h2>${t.pre}<b>${t.ans}</b>${t.suf}</h2><p>${t.why}</p></div></div></div>`).join('')}</div><div class="gd-bar"><div class="gd-nums">${nums.map(n=>`<button class="gd-num" data-drag="${n}">${n}<small>位</small></button>`).join('')}</div><p class="gd-say" aria-live="polite"></p></div>`;
 const say=$('.gd-say',el);
 pair(el,{hit(n,k){const t=TEAMS.find(x=>x.k===k),c=$(`[data-drop="${k}"]`,el);if(done.has(k))return;
  if(t.n!==+n){bad(c);say.textContent=`✗ 不是 ${n} 位。${+n>t.n?'少':'多'}一點試試看。`;return}
  done.add(k);$('.gd-name',c).innerHTML=`${t.pre}<b>${t.ans}</b>${t.suf}`;c.classList.add('gd-hit');c.querySelector('.gd-face').insertAdjacentHTML('beforeend',`<i class="gd-tick">✓ ${t.n} 位</i>`);$(`[data-drag="${n}"]`,el)?.remove();say.textContent=`✓ 答對了！${t.pre}${t.ans}${t.suf}`;
  if(done.size===6){say.textContent='✓ 全部答對！看看他們為什麼在一起。';$$('.gd-team',el).forEach((c,i)=>T.add(()=>c.classList.add('gd-flip'),900+i*350))}}});
 return()=>{T.clear();unghost()}}};

// ── 2 時間軸 ──
const ERAS=['唐','宋','元','明','清'];
// m：該朝代的成員；d：人數（用圓點表示）；t：一句話
const LINE=[
 {name:'八仙',rows:[
  {m:[],t:'今天的八仙，這時還沒成團。'},
  {m:['漢鍾離','呂洞賓','李鐵拐','曹國舅','劉海蟾','徐神翁'],c:'還沒固定',t:'南宋一張道教傳承圖上的仙人，還不是固定的八仙。'},
  {m:['漢鍾離','呂洞賓','李鐵拐','曹國舅','張果老','藍采和','韓湘子','徐神翁','張四郎'],c:'常換人',t:'元雜劇換來換去：有的戲上徐神翁，有的上張四郎。'},
  {m:['漢鍾離','呂洞賓','李鐵拐','曹國舅','張果老','藍采和','韓湘子','何仙姑'],t:'小說《東遊記》的名單，就是今天這八位。'},
  {m:['漢鍾離','呂洞賓','李鐵拐','曹國舅','張果老','藍采和','韓湘子','何仙姑'],t:'班底大致固定，工藝品上常見。'}]},
 {name:'羅漢',rows:[
  {d:16,t:'玄奘翻譯的《法住記》只有 16 位。'},{d:18,t:'有一種說法：晚唐、五代起多了兩位。'},{d:18,t:'18 位的組合繼續流傳。'},{d:18,t:'後來加入的兩位是誰，各家說法不同。'},{d:18,t:'乾隆時的膽瓶上，畫的是 18 位。'}]},
 {name:'和合二仙',rows:[
  {m:['寒山','拾得'],t:'有一種說法：兩位是唐代的奇人好友。'},{m:['寒山','拾得'],t:'兩人的故事往後流傳。'},{m:['寒山','拾得'],t:'這時還沒有「和聖、合聖」的封號。'},{m:['寒山','拾得'],t:'這時還沒有「和聖、合聖」的封號。'},{m:['寒山 和聖','拾得 合聖'],t:'1733 年（雍正 11 年），朝廷正式封號。'}]},
 {name:'福祿壽三星',rows:[
  {m:[],t:'福、祿、壽原本和星星崇拜有關。'},{m:[],t:'三星哪一年「合體」？查不到。'},{m:[],t:'三星哪一年「合體」？查不到。'},{m:['福星','祿星','壽星'],t:'剔紅方盒上，三星一起看太極圖。組合成熟了。'},{m:['福星','祿星','壽星'],t:'三星繼續一起出場。'}]}
];
const s2={t:'天團出道時間軸',m:4,n:['從唐代往清代拖，請學生喊出「誰加入了、誰不見了」。','重點：八仙到明代才大致固定；羅漢從 16 位變 18 位。','和合二仙在 1733 年受封。三星組合到明代成熟。'],
d(el){let k=0,x0=null;
 el.innerHTML=`${H('天團出道時間軸','拖動下面的圓鈕，或左右滑動，看成員怎麼變。')}<div class="gd-line">${LINE.map(g=>`<section class="gd-lr"><h2>${g.name}<small></small></h2><div class="gd-mem"></div><p></p></section>`).join('')}</div><div class="gd-axis"><button class="bt gd-go" data-s="-1" aria-label="上一個朝代">◀</button><div class="f1"><input type="range" min="0" max="4" step="1" value="0" aria-label="朝代"><div class="gd-eras">${ERAS.map((e,i)=>`<button data-i="${i}">${e}</button>`).join('')}</div></div><button class="bt gd-go" data-s="1" aria-label="下一個朝代">▶</button></div>`;
 const R=$('input',el);
 const paint=(n,first)=>{n=Math.max(0,Math.min(4,n));if(n===k&&!first)return;const old=first?null:k;k=n;R.value=k;
  $$('.gd-eras button',el).forEach((b,i)=>{b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k)});
  $$('[data-s]',el).forEach(b=>b.disabled=+b.dataset.s<0?!k:k===4);
  $$('.gd-lr',el).forEach((s,j)=>{const g=LINE[j],r=g.rows[k],o=old==null?null:g.rows[old],mem=$('.gd-mem',s);$('p',s).textContent=r.t;
   if(r.d){$('small',s).textContent=`${r.d} 位`;mem.innerHTML=Array.from({length:r.d},(_,i)=>`<i class="gd-dot${o&&i>=o.d||(!o&&i>15)?' gd-new':''}${i>15?' gd-ex':''}">${i+1}</i>`).join('')}
   else{$('small',s).textContent=r.c||(r.m.length?`${r.m.length} 位`:'');const gone=o?.m?.filter(x=>!r.m.some(y=>y.startsWith(x.slice(0,2))))||[];
    mem.innerHTML=(r.m.length?r.m.map(x=>`<span class="gd-mb${o&&!o.m.some(y=>y.startsWith(x.slice(0,2)))?' gd-new':''}">${o&&!o.m.some(y=>y.startsWith(x.slice(0,2)))?'＋':''}${x}</span>`).join(''):`<span class="gd-mb gd-none">${j===3?(k?'還不能確定是否成團':'各拜各的星'):'還沒成團'}</span>`)+gone.map(x=>`<span class="gd-mb gd-out">－<s>${x}</s></span>`).join('')}})};
 R.oninput=()=>paint(+R.value);
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i)paint(+b.dataset.i);else if(b.dataset.s)paint(k+ +b.dataset.s)};
 const area=$('.gd-line',el);
 area.onpointerdown=e=>{x0=e.clientX;try{area.setPointerCapture(e.pointerId)}catch{}};
 area.onpointerup=e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>60)paint(k+(dx<0?1:-1))};
 area.onpointercancel=()=>x0=null;
 paint(0,true)}};

// ── 3 替八仙找回法器 ──
// emb：顧繡掛屏上實際拿的東西（與傳統法器不同時填寫）
const XIAN=[
 {k:'zhong',name:'漢鍾離',box:'.19,.81,.02,.97',item:'扇子',ic:'fan',say:'袒著肚子，搖著扇子，是團裡最放鬆的人。',hint:'他常袒胸露肚，很怕熱的樣子。',emb:'橢圓扇子，扇頂有一撮長毛，不像常見的大芭蕉扇'},
 {k:'li',name:'李鐵拐',box:'.19,.81,.03,.97',item:'葫蘆',ic:'gourd',say:'拄著拐杖，外表邋遢，本事很大。',hint:'他拄拐杖，葫蘆裡裝著藥。',emb:'紅色小葫蘆，身後還有一根紅拐杖'},
 {k:'zhang',name:'張果老',box:'.19,.81,.02,.99',item:'漁鼓',ic:'drum',say:'年紀很大的老頑童，傳說他倒著騎驢。',hint:'他是長鬍子老人，敲的是一根長筒樂器。',emb:'漁鼓和兩根打拍子的簡板，沒有畫驢子'},
 {k:'lv',name:'呂洞賓',box:'.16,.84,.02,.97',item:'寶劍',ic:'sword',say:'讀書人出身，帥氣又有俠氣。',hint:'他像書生，背上常有一把利器。',emb:'手拿拂塵、背著寶劍（只露出劍柄和紅穗）'},
 {k:'hexg',name:'何仙姑',box:'.21,.82,.02,.97',item:'荷花',ic:'lotus',say:'八仙裡常見的唯一女生，清新優雅。',hint:'她是女生，手上常拿一種水裡的花。',emb:'蓮蓬（荷花結的果實），不是盛開的花'},
 {k:'lan',name:'藍采和',box:'.08,.78,.02,.97',item:'花籃',ic:'basket',say:'愛唱歌，自由自在，不管別人怎麼看。',hint:'他身上帶著一籃花草。',emb:'背上揹著花籃，手裡還拈著一朵花'},
 {k:'han',name:'韓湘子',box:'.15,.81,.01,.98',item:'笛子',ic:'flute',say:'很有音樂才華的年輕人。',hint:'他會吹一種長長的樂器。',emb:'他雙手橫拿笛子在吹'},
 {k:'cao',name:'曹國舅',box:'.17,.83,.02,.97',item:'玉板',ic:'clapper',say:'皇親國戚出身，穿著官服很正式。',hint:'他穿官服，手上是打節拍的板子。',emb:'上端相連的兩片長拍板'}];
const s3={t:'替八仙找回法器',m:6,n:['請學生先看圖找線索：年紀、性別、衣服、手上的東西。','配完之後按「暗八仙模式」：只看法器，猜是哪一位。','只畫法器、不畫人，叫做「暗八仙」，常當吉祥圖案。'],
d(el){let dark=false,done=new Set(),names=shuf(XIAN),tools=shuf(XIAN),people=shuf(XIAN),refit;
 const draw=()=>{el.innerHTML=`<div class="gd-head"><div><h1>${dark?'暗八仙：這是誰的？':'替八仙找回法器'}</h1><p class="sub">${dark?'人物藏起來了。把名字拖到法器上。':'把法器拖給對的神仙。圖是院藏〈明顧繡八仙慶壽掛屏〉，不是本次展品。'}</p></div><button class="bt ${dark?'l':'g'}" data-mode>${dark?'回到找法器':'暗八仙模式'}</button></div><div class="gd-eight">${people.map(p=>`<div class="gd-fig" data-drop="${p.k}">${dark&&!done.has(p.k)?`<div class="gd-hide">${ICON[p.ic]}<b>${p.item}</b></div>`:`<img data-box="${p.box}" src="${pic('gu_'+p.k)}" alt="顧繡八仙人物">`}${done.has(p.k)?`<div class="gd-got ok">${ICON[p.ic]}<b>✓ ${p.name}</b></div>`:''}</div>`).join('')}</div><p class="gd-say" aria-live="polite">${done.size===8?'✓ 八仙到齊！':''}</p><div class="gd-tools">${(dark?names:tools).map(t=>done.has(t.k)?'<span></span>':`<button class="gd-tool${dark?' gd-nm':''}" data-drag="${t.k}">${dark?'':ICON[t.ic]}<b>${dark?t.name:t.item}</b></button>`).join('')}</div>`;refit=fit(el)};
 pair(el,{hit(k,to){if(done.has(to)||done.has(k))return;const a=XIAN.find(x=>x.k===k),p=XIAN.find(x=>x.k===to),note=p.emb?`　這幅繡的是：${p.emb}。`:'';
  if(k!==to){bad($(`[data-drop="${to}"]`,el));bad($(`[data-drag="${k}"]`,el));$('.gd-say',el).textContent=dark?`✗ 不是${a.name}。提示：${p.hint}${note}`:`✗ ${a.item}不是他的。提示：${p.hint}${note}`;return}
  done.add(k);draw();$('.gd-say',el).textContent=done.size===8?'✓ 八仙到齊！':`✓ ${p.name}：${p.say}`+(p.emb&&!dark?`　這幅繡的是：${p.emb}。`:'')},
  btn(b){if('mode'in b.dataset){dark=!dark;done=new Set();draw()}}});
 draw();const rs=()=>refit();addEventListener('resize',rs);return()=>{removeEventListener('resize',rs);unghost()}}};

// ── 4 看不見的那一面 ──
const DETAIL=[['arm_d1','坐在大葫蘆上的人，可能是李鐵拐（看葫蘆猜的）。'],['arm_d2','站在荷葉上的女子，樣子像何仙姑。'],['arm_d3','騎驢拿長筒的人，可能是張果老。'],['arm_d4','有人騎在龍身上纏鬥！是哪一位？還不確定。']];
const s4={t:'看不見的那一面',m:4,n:['先示範寫字姿勢：手腕墊在臂擱上，朝上的是壽星那面。','翻面前讓學生猜：扣在下面那面，可能刻什麼？翻過去後可點 1～4 看細節。','打開放大鏡，請學生上台找一找：海浪、龍、八仙在哪裡？'],
d(el){let back=false,lens=false,px=.5,py=.5,down=false;
 el.innerHTML=`<div class="grow"><div class="gd-stage"><div class="gd-card"><div class="gd-a"><img data-box=".37,.65,.07,.96" src="${pic('arm_out')}" alt="象牙臂擱外側，雕有壽星"></div><div class="gd-b"><img data-box=".37,.65,.1,.94" src="${pic('arm_in')}" alt="象牙臂擱內側，雕有八仙大戰東海龍王"></div></div><div class="gd-zoom" hidden></div><div class="gd-lens" hidden></div></div><div class="col gd-side">${H('看不見的那一面','清代〈雕象牙八仙渡海臂擱〉。臂擱是寫字時墊手臂的文具。')}<div class="card gd-q"></div><button class="bt g" data-a="f">翻過去看看</button><button class="bt" data-a="l" aria-pressed="false">打開放大鏡</button><div class="gd-det" hidden>${DETAIL.map(([f],i)=>`<button data-d="${i}" aria-label="細節 ${i+1}"><img src="${pic(f)}" alt="臂擱細節 ${i+1}"><b>${i+1}</b></button>`).join('')}</div></div></div>`;
 const stage=$('.gd-stage',el),card=$('.gd-card',el),L=$('.gd-lens',el),Z=$('.gd-zoom',el),det=$('.gd-det',el);let zi=null;
 const zoom=i=>{zi=i;Z.hidden=i==null;if(i!=null){lens=false;Z.innerHTML=`<img src="${pic(DETAIL[i][0])}" alt="臂擱細節"><p>${DETAIL[i][1]}<small>點一下收起</small></p>`}$$('[data-d]',det).forEach((b,j)=>b.classList.toggle('on',j===i))};
 const text=()=>{$('.gd-q',el).innerHTML=back?'<h2>藏在裡面的是<br>八仙大戰東海龍王！</h2><p>寫字時這一面朝下，看不到。工匠還是刻得很深，有些地方鏤空。</p>':'<h2>寫字時，<br>哪一面看不到？</h2><p>現在看到的是外側，下面刻著壽星和一頭鹿。</p>';$('[data-a="f"]',el).textContent=back?'翻回壽星那面':'翻過去看看';det.hidden=!back};
 const glass=()=>{L.hidden=!lens;const b=$('[data-a="l"]',el);b.textContent=lens?'收起放大鏡':'打開放大鏡';b.setAttribute('aria-pressed',lens);b.classList.toggle('on',lens);if(!lens)return;
  const im=$(back?'.gd-b img':'.gd-a img',el),W=stage.clientWidth,Hh=stage.clientHeight,w=im.offsetWidth,h=im.offsetHeight,ox=im.offsetLeft,oy=im.offsetTop;
  const x=px*W,y=py*Hh,r=L.offsetWidth/2,z=3,bd=L.clientLeft;
  L.style.left=x-r+'px';L.style.top=y-r+'px';L.style.backgroundImage=`url("${im.src}")`;L.style.backgroundSize=`${w*z}px ${h*z}px`;L.style.backgroundPosition=`${r-bd-(x-ox)*z}px ${r-bd-(y-oy)*z}px`};
 const move=e=>{const r=stage.getBoundingClientRect();px=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));py=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));glass()};
 stage.onpointerdown=e=>{if(!lens)return;down=true;try{stage.setPointerCapture(e.pointerId)}catch{}move(e)};
 stage.onpointermove=e=>{if(lens&&down)move(e)};
 stage.onpointerup=stage.onpointercancel=()=>down=false;
 el.onclick=e=>{if(e.target.closest('.gd-zoom')){zoom(null);return glass()}const d=e.target.closest('[data-d]');if(d){zoom(zi===+d.dataset.d?null:+d.dataset.d);return glass()}
  const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;zoom(null);if(a==='f'){back=!back;card.classList.toggle('gd-turn',back);text()}else{lens=!lens;px=.5;py=.5}glass()};
 text();const refit=fit(el),rs=()=>{refit();glass()};$$('.gd-card img',el).forEach(i=>i.addEventListener('load',()=>glass(),{once:true}));addEventListener('resize',rs);return()=>removeEventListener('resize',rs)}};

// ── 5 神仙換材料 ──
const STUFF=[
 {k:'paint',mat:'毛筆彩繪',img:'wu_01',title:'廿五圓通佛像冊',how:'用毛筆勾出細線，再一層層上色。'},
 {k:'lac',mat:'雕漆',img:'box_1',title:'剔紅方盒',how:'一層一層刷上紅漆，夠厚了才下刀雕。'},
 {k:'ivory',mat:'象牙',img:'arm_d3',title:'八仙渡海臂擱',how:'高浮雕加鏤空，在小小空間刻出前後層次。'},
 {k:'bamboo',mat:'竹根',img:'hehe_1',title:'和合二仙',how:'圓雕：順著竹根的形狀，前後左右都雕。'},
 {k:'china',mat:'瓷器',img:'vase_1',title:'十八羅漢膽瓶',how:'在瓷器上畫彩圖再燒。洋彩學西洋畫法，有明暗立體感。'},
 {k:'jade',mat:'玉',img:'bowl_1',title:'七佛供碗',how:'玉很硬，要用磨的，加上磨料慢慢琢出來。'}];
const s5={t:'神仙換材料',m:5,n:['先請學生用眼睛猜質地：亮亮的？有紋路？一層一層？','配對後追問：同樣是神仙，換材料以後感覺差在哪裡？','最後舉手投票：老師每數一票，按一下該作品的「＋1 票」。'],
d(el){const done=new Set(),votes={},items=shuf(STUFF),mats=shuf(STUFF);let voting=false;
 el.innerHTML=`${H('神仙換材料','這件神仙是用什麼做的？把材料拖到作品上。')}<div class="gd-six">${items.map(x=>`<figure class="gd-obj" data-drop="${x.k}"><img src="${pic(x.img)}" alt="${x.title}"><figcaption><b>${x.title}</b><span></span></figcaption></figure>`).join('')}</div><div class="gd-bar"><div class="gd-mats">${mats.map(x=>`<button class="chip gd-mat" data-drag="${x.k}">${x.mat}</button>`).join('')}</div><p class="gd-say" aria-live="polite"></p></div>`;
 const say=$('.gd-say',el);
 const lead=()=>{const max=Math.max(0,...Object.values(votes));$$('.gd-obj',el).forEach(f=>{const v=votes[f.dataset.drop]||0,top=max>0&&v===max;f.classList.toggle('gd-top',top);$('.gd-v',f).textContent=`${top?'★ ':''}${v} 票`})};
 const startVote=()=>{voting=true;$('.gd-six',el).classList.add('gd-voting');$('.sub',el).textContent='全班投票：哪一種材料最難刻畫出表情？';$('h1',el).textContent='你覺得哪個最難？';
  $('.gd-bar',el).innerHTML='<p class="gd-say">舉手投票，老師按「＋1 票」。★ 是目前最多票。</p>';
  $$('.gd-obj',el).forEach(f=>f.insertAdjacentHTML('beforeend',`<div class="gd-vote"><button data-v="-1" aria-label="減一票">－</button><b class="gd-v">0 票</b><button data-v="1">＋1 票</button></div>`))};
 pair(el,{hit(k,to){if(done.has(to))return;const a=STUFF.find(x=>x.k===k),f=$(`[data-drop="${to}"]`,el);if(!a||done.has(k))return;
  if(k!==to){bad(f);say.textContent=`✗ 這件不是${a.mat}。再看看表面的質感。`;return}
  done.add(k);f.classList.add('gd-done');$('figcaption',f).innerHTML=`<b class="gd-tag">✓ ${a.mat}</b><span>${a.how}</span>`;$(`[data-drag="${k}"]`,el)?.remove();say.textContent=`✓ 答對了！${a.title}是${a.mat}。`;
  if(done.size===6){say.textContent='✓ 全部配對完成！';$('.gd-mats',el).innerHTML='<button class="bt g" data-go>全班投票</button>'}},
  btn(b){if('go'in b.dataset&&!voting)startVote();else if(b.dataset.v){const k=b.closest('.gd-obj').dataset.drop;votes[k]=Math.max(0,(votes[k]||0)+ +b.dataset.v);lead()}}});
 return unghost}};

// ── 6 班級天團出道 ──
const TASKS=[['守護考試','讓大家考試不緊張、看清楚題目。'],['守護營養午餐','讓午餐好吃、不浪費。'],['守護睡眠','讓大家早點睡、睡得好。'],['守護手機電量','讓手機不要在重要時刻沒電。'],['守護班級友情','讓吵架的人可以和好。'],['守護打掃時間','讓大家一起動手，教室亮晶晶。'],['守護體育課','讓大家玩得開心又不受傷。'],['守護早自習','讓大家醒過來、靜下心。']];
const STICK=[['heart','溫柔'],['bolt','反應快'],['bulb','點子王'],['shield','勇敢'],['ear','會傾聽'],['smile','很幽默'],['clock','超守時'],['moon','好好睡'],['rice','吃飽飽'],['battery','電力滿'],['fan','扇子'],['gourd','葫蘆'],['sword','寶劍'],['lotus','荷花'],['flute','笛子'],['basket','花籃']];
const WORDS=[['守護','超級','深夜','元氣','快樂','無敵'],['飯香','好眠','學霸','滿電','麻吉','閃亮'],['五仙','天團','五人組','星君','護衛隊','神隊友']];
const s6={t:'班級天團出道',m:8,n:['分組抽任務卡。每組討論：五位成員各要什麼本事或法器？','按「開始 5 分鐘」倒數。輪流上台把貼紙拖進五個位置。','按「出道！」後，請組員說出每一位負責什麼。'],
d(el){const T=later();let task=null,left=[],slot=[null,null,null,null,null],w=[0,0,0];
 el.innerHTML=`${H('班級天團出道','抽任務、選五位成員、取團名，然後出道！')}<div class="grow gd-make"><div class="col gd-left"><div class="gd-task" aria-live="polite"><b>任務卡</b><p>按下面抽一張</p></div><button class="bt" data-a="draw">抽任務卡</button><button class="bt l" data-a="time">開始 5 分鐘</button><button class="bt g gd-debut" data-a="debut">出道！</button></div><div class="col gd-mid"><div class="gd-slots">${slot.map((_,i)=>`<button class="gd-slot" data-drop="${i}"></button>`).join('')}</div><div class="gd-words">${w.map((_,i)=>`<button class="bt" data-w="${i}"></button>`).join('')}</div><p class="gd-say" aria-live="polite">點團名的字可以換。點已放好的位置可以拿掉。</p></div><div class="gd-stick">${STICK.map(([k,n],i)=>`<button class="gd-st" data-drag="${i}">${ICON[k]}<b>${n}</b></button>`).join('')}</div></div>`;
 const say=$('.gd-say',el),name=()=>WORDS.map((a,i)=>a[w[i]]).join('');
 const paint=()=>{say.textContent='點團名的字可以換。點已放好的位置可以拿掉。';$$('.gd-slot',el).forEach((b,i)=>{const s=slot[i];b.classList.toggle('gd-full',s!=null);b.innerHTML=s==null?`<span>＋</span><b>第 ${i+1} 位</b>`:`${ICON[STICK[s][0]]}<b>${STICK[s][1]}</b>`});$$('[data-w]',el).forEach((b,i)=>b.innerHTML=`${WORDS[i][w[i]]}<small>換字 ▼</small>`)};
 const debut=()=>{const n=slot.filter(x=>x==null).length;if(n){say.textContent=`✗ 還差 ${n} 位成員。`;bad($('.gd-slots',el));return}
  el.insertAdjacentHTML('beforeend',`<div class="gd-show"><div class="gd-burst"></div><p>${task?task[0]+'　':''}新天團出道</p><h2>${name()}</h2><div class="gd-cast">${slot.map((s,i)=>`<div style="animation-delay:${.5+i*.35}s">${ICON[STICK[s][0]]}<b>${STICK[s][1]}</b></div>`).join('')}</div><button class="bt g" data-a="close">回去修改</button></div>`);
  T.add(()=>$('.gd-show',el)?.classList.add('gd-end'),3000)};
 pair(el,{hit(s,to){slot[+to]=+s;paint()},
  btn(b,selected){const d=b.dataset;
   if(d.drop!=null){slot[+d.drop]=null;paint()}
   else if(d.w){w[+d.w]=(w[+d.w]+1)%WORDS[+d.w].length;paint()}
   else if(d.a==='draw'){if(!left.length)left=shuf(TASKS);task=left.pop();$('.gd-task',el).innerHTML=`<b>${task[0]}</b><p>${task[1]}</p>`}
   else if(d.a==='time'){window.clock?.(300)}
   else if(d.a==='debut')debut();
   else if(d.a==='close'){T.clear();$('.gd-show',el)?.remove()}}});
 paint();return()=>{T.clear();unghost()}}};

window.GODS=[s1,s2,s3,s4,s5,s6];
}

;
/* ch/cab.js */
// 翠玉白菜單元，window.CAB。圖片用 pic()，樣式前綴 cb-
(()=>{
const CAB_N=4;                       // 各角度圖 cab_01… 的張數
const CAB_SMOOTH=false;              // true：角度夠密，可以直接跟手轉；false：淡入淡出
const IMG=(n,alt,x='')=>`<img src="${pic(n)}" alt="${alt}" draggable="false" ${x}>`;
const two=i=>String(i+1).padStart(2,'0');
const ANGLE=['正面','側面','背面','另一側'];

/* ── 1 轉一圈 ── */
const HAND=`M62 236 C54 205 40 188 24 168 C12 153 8 140 16 134 C27 127 40 142 56 160 C58 150 52 96 50 62 C49 45 70 43 73 60 L84 122 L85 34 C85 16 108 16 109 34 L112 120 L124 42 C127 25 148 28 147 46 L141 130 L160 76 C166 60 185 68 181 85 C172 122 170 150 164 184 C158 214 150 224 146 236 Z`;
// 1 公分 = 20 單位；直尺 30 公分 = 600，白菜 374，手掌約 18 公分 = 360；底線在 y=610
const RULER=()=>`<svg class="cb-size" viewBox="0 0 670 620" role="img" aria-label="大小比較示意：翠玉白菜長 18.7 公分，旁邊是 30 公分的尺和大人的手掌">
<rect x="6" y="2" width="66" height="616" rx="6" fill="#ffd15c"/>${Array.from({length:31},(_,i)=>`<path d="M72 ${610-i*20}h-${i%5?14:26}" stroke="#26121a" stroke-width="3"/>${i%5?'':`<text x="11" y="${i===30?28:i?619-i*20:610}" font-size="28" font-weight="700" fill="#26121a">${i}</text>`}`).join('')}
<path d="M72 610H665" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M72 236H340" stroke="#fff" stroke-width="4" stroke-dasharray="12 9"/><text x="220" y="212" font-size="42" font-weight="900" fill="#fff" text-anchor="middle">白菜 18.7 公分</text>
<g transform="translate(220 428) scale(1.3)"><path d="M-60 140 C-95 90 -90 20 -70 -40 C-90 -90 -50 -150 -20 -125 C-10 -165 45 -160 45 -120 C85 -135 100 -80 72 -45 C98 10 92 95 55 140 Z" fill="#dcead9" stroke="#fff" stroke-width="4"/><path d="M-72 -40 C-90 -90 -50 -150 -20 -125 C-10 -165 45 -160 45 -120 C85 -135 100 -80 72 -45 C40 -20 20 -55 5 -35 C-15 -5 -45 -60 -72 -40Z" fill="#3f9a5c"/><path d="M-25 140 C-35 70 -35 10 -45 -40M15 140 C12 60 25 0 45 -50" fill="none" stroke="#7fae8a" stroke-width="5"/></g>
<g transform="translate(358 223) scale(1.64)"><path d="${HAND}" fill="#f0c6a6" stroke="#fff" stroke-width="3"/></g></svg>`;

const spin={t:'轉一圈看白菜',m:4,n:['請一位學生用手指慢慢左右拖，全班找：哪一面綠色最多？','問：它比你的手掌大還是小？先猜，再看右邊的比較圖。','手掌和尺是示意圖，實物長 18.7、寬 9.1、厚 5.07 公分。'],
d(el){let i=0,x0=null,acc=0,used=new Set([0]),top=0,iv=0;
  el.innerHTML=`${H('轉一圈看白菜','手指按住圖片，左右拖動')}<div class="grow"><div class="cb-spin col"><div class="cb-turn" role="slider" aria-label="左右拖動轉動白菜" aria-valuemin="1" aria-valuemax="${CAB_N}" tabindex="0">${IMG('cab_'+two(0),'翠玉白菜','class="cb-a on"')}${IMG('cab_'+two(0),'','class="cb-a"')}<span class="cb-hint">◀ 拖我轉一轉 ▶</span></div>
  <div class="cb-thumbs">${Array.from({length:CAB_N},(_,k)=>`<button data-k="${k}" aria-label="${ANGLE[k]}">${IMG('cab_'+two(k),'')}<span>${ANGLE[k]}</span></button>`).join('')}</div></div>
  <div class="col cb-side">${RULER()}<p class="cb-note">示意圖：手掌大小每個人不同</p><p class="say" id="cbs"></p><button class="bt g" data-auto>自動轉</button></div></div>`;
  const pre=Array.from({length:CAB_N},(_,k)=>{const im=new Image;im.src=pic('cab_'+two(k));return im});
  const turn=$('.cb-turn',el),ims=$$('.cb-a',el),th=$$('.cb-thumbs button',el);
  const set=k=>{k=(k%CAB_N+CAB_N)%CAB_N;if(k!==i){i=k;if(CAB_SMOOTH)ims[top].src=pre[i].src;else{top^=1;ims[top].src=pre[i].src;ims.forEach((m,j)=>m.classList.toggle('on',j===top))}}used.add(i);th.forEach((b,j)=>b.classList.toggle('on',j===i));turn.setAttribute('aria-valuenow',i+1);$('#cbs',el).textContent=used.size>=CAB_N?'轉完一圈了！每一面都不一樣。':`現在是${ANGLE[i]}　看過 ${used.size}／${CAB_N} 面`};
  const stop=()=>{clearInterval(iv);iv=0;$('[data-auto]',el).textContent='自動轉'};
  turn.onpointerdown=e=>{if(!e.isPrimary)return;stop();x0=e.clientX;acc=0;try{turn.setPointerCapture(e.pointerId)}catch{}};
  turn.onpointermove=e=>{if(x0==null)return;const w=turn.clientWidth/(CAB_N*1.3);acc+=e.clientX-x0;x0=e.clientX;while(Math.abs(acc)>=w){const s=Math.sign(acc);acc-=s*w;set(i+s);$('.cb-hint',el).hidden=true}};
  turn.onpointerup=turn.onpointercancel=()=>x0=null;
  turn.onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s){e.preventDefault();e.stopPropagation();set(i+s)}};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k!=null){stop();set(+b.dataset.k)}else if(iv)stop();else{b.textContent='停下來';iv=setInterval(()=>set(i+1),900)}};
  set(0);return stop}};

/* ── 2 昆蟲 ── */
const BUG_IMG='cab_main';
const BUGS=[ // x y 為圖寬高百分比，r 以圖寬計
  {t:'螽斯（蟈蟈）',n:'身體比較大，停在菜葉上，長長的觸角貼著葉子。',x:68,y:22,r:9,z:'cab_bug'},
  {t:'蝗蟲',n:'個子比較小，藏在螽斯旁邊，要仔細看才找得到。',x:43,y:15,r:8,z:'cab_bug2'}];
const bugs={t:'昆蟲躲在哪裡？',m:4,n:['請學生上台，用手指當手電筒慢慢照。葉子上有兩隻昆蟲。','看到了就在原地點一下。全班可以喊「熱、冷」幫忙。','兩隻都找到後問：工匠為什麼要刻昆蟲？先讓學生猜，沒有標準答案。'],
d(el){const f=new Set;let lit=false,down=null,last=null,raf=0;
  el.innerHTML=`${H('昆蟲躲在哪裡？','燈關了！手指按住拖動當手電筒，看到昆蟲就點一下')}<div class="grow"><div class="cb-darkbox"><div class="cb-photo">${IMG(BUG_IMG,'翠玉白菜上半部')}<div class="cb-marks"></div></div><div class="cb-shade torch"></div><span class="cb-hint">按住拖動手電筒</span></div><div class="col cb-found"></div></div><div class="row"><button class="bt" data-a="light">開燈</button><button class="bt l" data-a="hint">給個提示</button><button class="bt l" data-a="re">重新玩</button></div>`;
  const box=$('.cb-darkbox',el),ph=$('.cb-photo',el),im=$('img',ph),sh=$('.cb-shade',el),tip=$('.cb-hint',el);
  let pos={x:41,y:36};                  // 光的中心（圖片百分比）
  const at=(x,y)=>{sh.style.setProperty('--x',x+'px');sh.style.setProperty('--y',y+'px')};
  const place=()=>at(ph.offsetLeft+pos.x/100*ph.offsetWidth,ph.offsetTop+pos.y/100*ph.offsetHeight);
  // 放大裁切：圖鋪滿面板，對準白菜上半部
  const fit=()=>{const w=box.clientWidth,h=box.clientHeight,r=(im.naturalWidth||736)/(im.naturalHeight||982),W=Math.max(w,h*r),Hh=W/r,cl=(v,a)=>Math.max(a,Math.min(0,v));
    Object.assign(ph.style,{width:W+'px',height:Hh+'px',left:cl(w/2-.54*W,w-W)+'px',top:cl(-.07*Hh,h-Hh)+'px'});if(!touched)place()};
  let touched=false;const stop=()=>{touched=true;cancelAnimationFrame(raf);tip.hidden=true};
  im.onload=fit;fit();const ro=new ResizeObserver(fit);ro.observe(box);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const wander=t=>{pos={x:41+5*Math.sin(t/900),y:36+3*Math.sin(t/640)};place();raf=requestAnimationFrame(wander)};raf=requestAnimationFrame(wander)}
  const torch=e=>{stop();const b=box.getBoundingClientRect();at(e.clientX-b.left,e.clientY-b.top)};
  const draw=(msg)=>{$('.cb-marks',el).innerHTML=[...f].map(i=>{const s=BUGS[i];return `<span style="left:${s.x}%;top:${s.y}%;width:${s.r*2}%"><b>${i+1}</b></span>`}).join('');
    $('.cb-found',el).innerHTML=`<div class="cb-close">${last!=null?IMG(BUGS[last].z,BUGS[last].t+'特寫'):'<p>特寫<br>找到才看得到</p>'}</div>`+BUGS.map((s,i)=>`<div class="card cb-bug ${f.has(i)?'y':''}">${f.has(i)?`<b>✓ ${s.t}</b><p>${s.n}</p>`:`<b>？ 第 ${i+1} 隻</b>`}</div>`).join('')+`<p class="say">${msg||''}</p>`;
    sh.classList.toggle('off',lit||f.size===BUGS.length);$('[data-a=light]',el).textContent=lit?'關燈':'開燈'};
  box.onpointerdown=e=>{if(!e.isPrimary)return;down={x:e.clientX,y:e.clientY};torch(e);try{box.setPointerCapture(e.pointerId)}catch{}};
  box.onpointermove=e=>{if(down||e.pointerType==='mouse'&&touched)torch(e)};
  box.onpointercancel=()=>down=null;
  box.onpointerup=e=>{const d=down;down=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>24)return;const b=ph.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    const i=BUGS.findIndex(s=>Math.hypot(x-s.x/100*b.width,y-s.y/100*b.height)<s.r/100*b.width);
    if(i<0)return draw('這裡沒有，再找找。');const had=f.has(i);f.add(i);last=i;draw(had?'這隻找過了。':f.size===BUGS.length?'兩隻都找到了！':'找到一隻！還有一隻。')};
  el.onclick=e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(a==='light'){stop();lit=!lit;draw()}else if(a==='re'){f.clear();last=null;lit=false;draw()}else if(a==='hint'){const i=BUGS.findIndex((_,i)=>!f.has(i));if(i<0)return;stop();pos={x:BUGS[i].x,y:BUGS[i].y};place();draw('提示：光停在附近了，點點看。')}};
  draw();return()=>{cancelAnimationFrame(raf);ro.disconnect()}}};

/* ── 3 你是玉匠 ── */
const VB=[900,700];
// 石頭：外形、色帶方向 g（白→綠的起點與終點）、裂紋、棉絮、黑點
const STONES=[
 {o:'M180 90 C300 30 520 60 640 110 C760 160 820 270 780 390 C760 520 660 640 500 650 C360 670 200 620 140 500 C80 390 90 170 180 90Z',g:[450,560,450,190],
  cr:[[[190,300],[250,330],[285,390],[345,410]],[[640,190],[590,250],[600,320],[555,380]],[[430,620],[450,560],[500,530]]],cot:[[300,470,60,30],[610,470,45,26],[420,250,35,20]],dot:[[240,450],[255,465],[620,560]]},
 {o:'M120 250 C150 130 300 90 430 120 C540 60 720 90 800 210 C860 330 790 480 670 520 C580 640 380 660 270 590 C130 540 90 370 120 250Z',g:[660,350,250,350],
  cr:[[[470,130],[440,220],[470,300],[430,370]],[[150,420],[230,400],[300,440]],[[650,500],[660,420],[730,370]]],cot:[[560,260,55,35],[660,200,40,22],[330,520,50,24]],dot:[[520,470],[540,485],[200,260]]},
 {o:'M330 50 C450 20 590 90 640 200 C720 300 740 460 660 560 C600 670 420 690 320 630 C200 570 170 450 210 340 C230 230 230 90 330 50Z',g:[560,160,330,560],
  cr:[[[250,300],[330,320],[360,380],[440,390]],[[560,140],[520,210],[540,280]],[[600,520],[520,500],[490,450]]],cot:[[520,330,50,30],[320,210,40,22],[420,580,55,24]],dot:[[610,330],[622,348],[290,470]]}];
const gval=(S,x,y)=>{const[a,b,c,d]=S.g,u=c-a,v=d-b,t=((x-a)*u+(y-b)*v)/(u*u+v*v);return Math.max(0,Math.min(1,(t-.3)/.4))}; // 0 白 1 綠
// 造形（座標以中心為 0）：o 外輪廓，v 內部線條，z 想要的顏色 [x,y,半徑,1綠/0白]
const SHAPES=[
 {t:'白菜',o:'M-70 180 C-115 110 -110 20 -85 -50 C-115 -110 -70 -190 -25 -155 C-10 -210 55 -200 55 -150 C105 -170 125 -100 88 -55 C120 20 115 115 68 180Z',v:'M-30 180 C-38 90 -35 0 -60 -90 M15 180 C10 90 25 -10 55 -105 M-35 30 C-55 0 -80 0 -92 -30 M20 20 C45 -10 70 -5 90 -30 M0 -40 C-5 -80 -20 -110 -15 -140',z:[[-40,-120,34,1],[35,-125,34,1],[0,-85,30,1],[-25,130,36,0],[30,130,36,0],[0,75,34,0]]},
 {t:'鯉魚躍龍門',o:'M-20 -190 C50 -170 95 -100 90 -30 C90 30 55 70 20 100 C70 100 120 130 150 180 L-150 180 C-130 120 -90 100 -45 110 C-55 85 -35 70 -15 65 C-75 30 -90 -40 -70 -100 C-60 -145 -45 -175 -20 -190Z',v:'M-20 -135 C-45 -110 -50 -70 -40 -50 M-40 -40 C0 -60 40 -40 55 0 M-30 10 C0 -5 30 10 40 35 M-120 160 C-90 130 -60 130 -35 160 C-10 130 25 130 55 160 C75 135 100 135 120 160',z:[[0,-135,34,0],[10,-70,40,0],[0,0,38,0],[-70,150,28,1],[0,150,30,1],[75,150,28,1]]},
 {t:'蓮花與青蛙',o:'M-160 110 C-170 60 -110 40 -70 55 C-110 0 -105 -60 -90 -90 C-55 -80 -35 -50 -28 -25 C-30 -90 -10 -135 10 -160 C35 -130 50 -80 45 -25 C55 -55 80 -80 110 -88 C125 -50 120 10 80 55 C130 40 175 70 165 110 C130 190 -120 190 -160 110Z',v:'M-28 -25 C-30 20 -10 45 10 55 M45 -25 C45 20 30 45 10 55 M-70 55 C-30 80 45 80 80 55 M-140 115 C-80 140 -40 135 0 110 C40 135 100 140 145 115 M0 110 L0 165',z:[[10,-90,30,0],[-55,-20,28,0],[75,-20,28,0],[-90,130,32,1],[0,145,30,1],[90,130,32,1]]},
 {t:'企鵝',o:'M0 -190 C55 -190 75 -150 72 -115 C115 -60 120 40 95 110 C85 145 70 160 55 165 L85 185 L15 185 L0 170 L-15 185 L-85 185 L-55 165 C-90 140 -120 70 -110 -10 C-105 -70 -85 -95 -68 -115 C-72 -160 -50 -190 0 -190Z',v:'M-5 -125 C-40 -100 -20 -70 -20 -50 C-40 20 -40 110 0 160 M5 -125 C40 -105 25 -75 30 -50 C65 0 75 80 45 150 M-60 -60 C-95 0 -100 60 -80 100 M10 -130 L45 -118',z:[[-65,-30,32,1],[-70,55,34,1],[-35,-150,26,1],[30,0,36,0],[30,75,40,0],[25,-60,24,0]]},
 {t:'雪山松樹',o:'M0 -195 L60 -110 L30 -112 L100 -20 L60 -25 L135 85 L75 75 L150 150 L35 145 L35 185 L-35 185 L-35 145 L-150 150 L-75 75 L-135 85 L-60 -25 L-100 -20 L-30 -112 L-60 -110Z',v:'M-60 -110 C-30 -80 30 -80 60 -110 M-100 -20 C-50 15 50 15 100 -20 M-135 85 C-70 120 70 120 135 85 M0 -130 L0 180',z:[[0,-135,28,0],[-25,-60,28,0],[30,-60,28,0],[-60,115,30,1],[55,115,30,1],[0,55,32,1]]},
 {t:'冰淇淋',o:'M0 -190 C50 -195 75 -155 68 -125 C115 -125 130 -70 100 -42 C125 -20 115 25 80 22 L0 190 L-80 22 C-115 25 -125 -20 -100 -42 C-130 -70 -115 -125 -68 -125 C-75 -155 -50 -195 0 -190Z',v:'M-68 -125 C-30 -100 30 -100 68 -125 M-100 -42 C-60 -15 -30 -45 0 -30 C30 -45 60 -15 100 -42 M-60 62 L30 130 M-30 22 L50 90 M60 62 L-30 130 M30 22 L-50 90',z:[[0,-145,34,1],[-55,-75,36,1],[55,-75,36,1],[0,-75,36,1],[-20,75,28,0],[20,75,28,0],[0,130,20,0]]},
 {t:'小船',o:'M-175 0 C-120 30 -60 30 -40 20 L-40 -60 C-10 -60 -5 -90 -5 -175 C70 -120 95 -60 100 20 C130 20 160 5 180 -15 C165 85 100 130 0 135 C-100 135 -165 85 -175 0Z',v:'M-140 45 C-60 80 70 80 145 40 M-40 20 C0 35 60 35 100 20 M-5 -175 L5 20 M-100 100 C-40 120 40 120 100 100',z:[[25,-90,30,0],[55,-30,30,0],[-100,70,30,1],[0,95,34,1],[100,70,30,1]]}];
const rot=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[x*c-y*s,x*s+y*c]};
const segD=(px,py,[ax,ay],[bx,by])=>{const u=bx-ax,v=by-ay,t=Math.max(0,Math.min(1,((px-ax)*u+(py-ay)*v)/(u*u+v*v||1)));return Math.hypot(px-ax-t*u,py-ay-t*v)};
const sampler=(()=>{const c={};return d=>{if(c[d])return c[d];const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const n=p.getTotalLength(),out=[];for(let l=0;l<n;l+=7){const q=p.getPointAtLength(l);out.push([q.x,q.y])}return c[d]=out}})();
function judge(k,T){const S=STONES[k],H_=SHAPES[T.s],ctx=document.createElement('canvas').getContext('2d'),sp=new Path2D(S.o),hp=new Path2D(H_.o),a=T.a*Math.PI/180;
  const toStone=(x,y)=>{const[u,v]=rot(x*T.z,y*T.z,a);return[u+T.x,v+T.y]},toShape=(x,y)=>{const[u,v]=rot(x-T.x,y-T.y,-a);return[u/T.z,v/T.z]};
  let stone=0,used=0,out=0,all=0;
  for(let x=0;x<VB[0];x+=9)for(let y=0;y<VB[1];y+=9){if(ctx.isPointInPath(sp,x,y))stone++}
  for(let x=-200;x<=200;x+=8)for(let y=-200;y<=200;y+=8){if(!ctx.isPointInPath(hp,x,y))continue;all++;const[u,v]=toStone(x,y);ctx.isPointInPath(sp,u,v)?used++:out++}
  if(out/all>.06)return{out:Math.round(out/all*100)};
  const area=used*64*T.z*T.z,use=Math.min(1,area/(stone*81));
  let ok=0,n=0;for(const[zx,zy,r,want] of H_.z)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){if(i*i+j*j>5)continue;const[u,v]=toStone(zx+i*r/2.4,zy+j*r/2.4),g=gval(S,u,v);ok+=want?g:1-g;n++}
  const lines=[...sampler(H_.o),...H_.v.split('M').filter(Boolean).flatMap(d=>sampler('M'+d))];
  let inside=0,hid=0;for(const c of S.cr)for(let i=1;i<c.length;i++)for(let t=0;t<1;t+=.1){const x=c[i-1][0]+(c[i][0]-c[i-1][0])*t,y=c[i-1][1]+(c[i][1]-c[i-1][1])*t;if(!ctx.isPointInPath(sp,x,y))continue;const[u,v]=toShape(x,y);if(ctx.isPointInPath(hp,u,v)){inside++;let m=1e9;for(const q of lines)m=Math.min(m,Math.hypot(q[0]-u,q[1]-v));if(m*T.z<26)hid++}}
  const star=(v,lo,hi)=>Math.max(1,Math.min(5,Math.round(1+4*(v-lo)/(hi-lo))));
  const color=star(ok/n,.45,.9),crack=inside<4?5:star(hid/inside,.1,.75),waste=star(use,.1,.5);
  return{color,crack,waste,total:Math.round((color*2+crack+waste)/4),use:Math.round(use*100),inside}}
const STARS=n=>`<span class="cb-st" aria-label="${n} 顆星">${'★'.repeat(n)}<i>${'☆'.repeat(5-n)}</i></span>`;
const say=r=>{const low=Math.min(r.color,r.crack,r.waste);if(r.total>=5||low>=4)return'太厲害了！顏色、裂紋、用料都顧到了。';if(r.color===low)return'顏色跑錯位置了。轉一轉、移一移，讓綠的長在該綠的地方。';if(r.crack===low)return'裂紋露在外面了。想辦法讓它躲進線條裡。';return'切掉的玉太多了。把作品放大一點。'};
function stoneSVG(k){const S=STONES[k],[a,b,c,d]=S.g;const line=p=>'M'+p.map(q=>q.join(' ')).join('L');
  return `<defs><linearGradient id="cbg${k}" gradientUnits="userSpaceOnUse" x1="${a}" y1="${b}" x2="${c}" y2="${d}"><stop offset="0" stop-color="#f4f1e4"/><stop offset=".3" stop-color="#eaefdc"/><stop offset=".45" stop-color="#b9d8ae"/><stop offset=".6" stop-color="#62a967"/><stop offset=".8" stop-color="#2f7d47"/><stop offset="1" stop-color="#1f5f37"/></linearGradient>
  <radialGradient id="cbs${k}" cx=".35" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1c2b1c" stop-opacity=".42"/></radialGradient>
  <clipPath id="cbc${k}"><path d="${S.o}"/></clipPath><filter id="cbb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="cbm" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="${k+11}"/><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .36  0 0 0 0 .2  2.2 0 0 0 -1.05"/></filter>
  <filter id="cbn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .018" numOctaves="4" seed="${k+3}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .95  1.3 0 0 0 -.58"/></filter></defs>
  <path d="${S.o}" fill="url(#cbg${k})"/><g clip-path="url(#cbc${k})"><rect width="900" height="700" filter="url(#cbm)" opacity=".55"/><rect width="900" height="700" filter="url(#cbn)"/>
  ${S.cot.map(([x,y,rx,ry])=>`<g filter="url(#cbb)" fill="#fbfaf2" opacity=".8"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse cx="${x+rx*.7}" cy="${y-ry*.6}" rx="${rx*.5}" ry="${ry*.6}"/></g>`).join('')}
  ${S.dot.map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${8+i*2}" ry="${5+i}" fill="#3b3a22" opacity=".65"/>`).join('')}
  <path d="M120 180 L260 90 L330 60 M700 540 L780 420" stroke="#fff" stroke-width="3" opacity=".3" fill="none"/></g>
  <path d="${S.o}" fill="url(#cbs${k})" stroke="#e9e4cf" stroke-width="3"/>
  <g clip-path="url(#cbc${k})" fill="none" stroke-linecap="round" stroke-linejoin="round">${S.cr.map(p=>`<path d="${line(p)}" stroke="#fff" stroke-width="3" opacity=".7" transform="translate(4 4)"/><path d="${line(p)}" stroke="#6a4a24" stroke-width="5"/><path d="M${p[1].join(' ')}l26 -18M${p[2].join(' ')}l-22 14" stroke="#6a4a24" stroke-width="2.5"/>`).join('')}</g>`}
const mini=s=>`<svg viewBox="-195 -210 390 410"><path d="${s.o}" fill="#dcead9" stroke="#2f7d47" stroke-width="10"/><path d="${s.v}" fill="none" stroke="#2f7d47" stroke-width="10"/></svg>`;
const carve={t:'你是玉匠',m:7,n:['一次請一位「玉匠」上台：選造形、拖到石頭上、轉一轉，再按「雕下去」。','評分看三件事：顏色有沒有用對、裂紋有沒有藏進線條、浪費多少玉。星星只是遊戲，不是標準答案。','最後按「看工匠的答案」，說明什麼是巧色。'],
d(el){let k=0,T={s:0,x:450,y:350,z:1.25,a:0},res=null,ans=false,g=null,hist=[];const pts=new Map;
  el.innerHTML=`${H('你是玉匠','選一個造形，拖到石頭上。轉一轉、放大縮小，讓顏色剛剛好')}<div class="grow cb-carve"><div class="cb-shapes">${SHAPES.map((s,i)=>`<button data-s="${i}">${mini(s)}<span>${s.t}</span></button>`).join('')}</div>
  <div class="cb-bench col"><svg class="cb-stone" viewBox="70 20 760 660" role="img" aria-label="一塊半白半綠、有裂紋和雜質的玉石"></svg><div class="row cb-tools"><button class="bt" data-a="small">縮小</button><button class="bt" data-a="big">放大</button><button class="bt" data-a="ccw">↺ 左轉</button><button class="bt" data-a="cw">↻ 右轉</button></div></div>
  <div class="col cb-panel"><div class="cb-res col"></div><button class="bt g" data-a="go">雕下去！</button><button class="bt" data-a="ans">看工匠的答案</button><button class="bt l" data-a="stone">換一塊石頭</button></div></div>`;
  const svg=$('.cb-stone',el),res_=$('.cb-res',el);
  const shape=()=>{$('#cbsh',svg).setAttribute('transform',`translate(${T.x} ${T.y}) rotate(${T.a}) scale(${T.z})`)};
  const panel=()=>{res_.innerHTML=!res?'<p>裂紋、白棉、黑點<br>藏得好嗎？</p><p>哪裡是綠色？<br>哪裡是白色？</p>':res.out!=null?`<p class="cb-warn">✗ 超出石頭了！</p><p>有 ${res.out}% 在石頭外面，那裡沒有玉可以雕。移進去或縮小。</p>`:`<p class="cb-total">${STARS(res.total)}</p><p class="cb-com">${say(res)}</p><ul>${[['顏色用對',res.color],['裂紋藏好',res.crack],['玉不浪費',res.waste]].map(([t,v])=>`<li><span>${t}</span>${STARS(v)}</li>`).join('')}</ul><p>用掉 ${res.use}% 的玉</p>`};
  const carved=()=>res&&res.out==null;
  const draw=()=>{const s=SHAPES[T.s];svg.innerHTML=stoneSVG(k)+`<g id="cbsh">${carved()?`<path d="M-2000 -2000H2000V2000H-2000Z ${s.o}" fill="#0b1412" fill-opacity=".8" fill-rule="evenodd"/>`:''}<path d="${s.o}" fill="#fff" fill-opacity="${carved()?0:.1}" stroke="#26121a" stroke-width="13" vector-effect="non-scaling-stroke"/><path d="${s.o}" fill="none" stroke="#ffd15c" stroke-width="7"/><path d="${s.v}" fill="none" stroke="#26121a" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="${s.v}" fill="none" stroke="#fff2c0" stroke-width="3" stroke-linecap="round" ${carved()?'':'stroke-dasharray="12 8"'}/></g>`;shape();
    $$('[data-s]',el).forEach(b=>b.classList.toggle('on',+b.dataset.s===T.s));panel()};
  const clampT=()=>{T.x=Math.max(60,Math.min(840,T.x));T.y=Math.max(40,Math.min(660,T.y));T.z=Math.max(.6,Math.min(1.9,T.z))};
  const edit=()=>{clampT();if(res){res=null;draw()}else shape()};
  const P=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return[p.x,p.y]};
  const base=()=>{const v=[...pts.values()];if(!v.length){g=null;return}const c=v.length>1?[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]:v[0];g={c,T:{...T},d:v.length>1?Math.hypot(v[1][0]-v[0][0],v[1][1]-v[0][1]):0,a:v.length>1?Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0]):0}};
  svg.onpointerdown=e=>{if(pts.size>1)return;const p=P(e);if(!pts.size&&Math.hypot(p[0]-T.x,p[1]-T.y)>230*T.z){T.x=p[0];T.y=p[1];edit()}pts.set(e.pointerId,p);try{svg.setPointerCapture(e.pointerId)}catch{}base()};
  svg.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,P(e));const v=[...pts.values()];const c=v.length>1?[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]:v[0];
    if(Math.hypot(c[0]-g.c[0],c[1]-g.c[1])<3&&v.length<2)return;T.x=g.T.x+c[0]-g.c[0];T.y=g.T.y+c[1]-g.c[1];
    if(v.length>1&&g.d){T.z=g.T.z*Math.hypot(v[1][0]-v[0][0],v[1][1]-v[0][1])/g.d;T.a=g.T.a+(Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0])-g.a)*180/Math.PI}edit()};
  svg.onpointerup=svg.onpointercancel=e=>{pts.delete(e.pointerId);base()};
  el.onclick=e=>{if(e.target.closest('.cb-answer')){$('.cb-answer',el).remove();return}const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.s!=null){T.s=+d.s;res=null;draw()}else if(d.a==='small'){T.z-=.1;edit()}else if(d.a==='big'){T.z+=.1;edit()}else if(d.a==='cw'){T.a+=15;edit()}else if(d.a==='ccw'){T.a-=15;edit()}
    else if(d.a==='go'){res=judge(k,T);draw()}else if(d.a==='stone'){k=(k+1)%STONES.length;Object.assign(T,{x:450,y:350,z:1.25,a:0});res=null;draw()}
    else if(d.a==='ans')el.insertAdjacentHTML('beforeend',`<div class="cb-answer">${IMG('cab_main','清代翠玉白菜')}<div class="col"><p class="sub">清代工匠的答案</p><h2>一棵白菜</h2><p class="cb-big">綠色 → 菜葉<br>白色 → 菜梗<br>白色部分的裂痕和雜質 →<br>新鮮多汁的菜梗</p><p>順著石頭原本的顏色來設計，叫做「<b>巧色</b>」。</p><div class="row"><button class="bt g">回工作台</button></div></div></div>`)};
  draw()}};

/* ── 4 事實還是傳說 ── */
const CARDS=[ // f:1 事實；0 傳說或推測
 {s:'翠玉白菜比 30 公分的尺還短。',f:1,w:'它長 18.7 公分、寬 9.1 公分、厚 5.07 公分。'},
 {s:'白色部分的裂痕和雜質，被巧妙變成新鮮多汁的菜梗。',f:1,w:'缺點反而成了作品的一部分。'},
 {s:'菜葉上停著兩隻昆蟲。',f:1,w:'一隻是螽斯（蟈蟈），一隻是蝗蟲。'},
 {s:'兩隻昆蟲代表「多子多孫」。',f:0,w:'這是很常聽到的「一種說法」，是後人解讀它的寓意。',mark:'？ 一種說法'},
 {s:'它原本種在琺瑯花盆裡，當作盆景。',f:1,w:'本來是一盆「盆景」，不是現在這樣單獨擺著。'},
 {s:'它曾經放在紫禁城的永和宮。',f:1,w:'永和宮是清代光緒皇帝瑾妃住的地方。'},
 {s:'翠玉白菜是瑾妃的嫁妝。',f:0,w:'這只是「一種說法」。因為它放在瑾妃住的永和宮，所以有人這樣推測。',mark:'？ 推測'},
 {s:'「故宮三寶」是故宮訂出來的正式稱號。',f:0,w:'翠玉白菜、毛公鼎、肉形石常被合稱三寶，但這是民間的叫法。',mark:'✗ 民間俗稱'}];
const truth={t:'事實還是傳說？',m:4,n:['唸出卡片，全班舉手表決。老師往左拖＝事實，往右拖＝傳說或推測。','嫁妝那一張是重點：放在哪裡是紀錄，「是嫁妝」是推測。','追問：你怎麼知道一件事是不是真的？'],
d(el){let i=0,pick=null,score=0,x0=null,dx=0;
  const go=()=>{if(i>=CARDS.length){el.innerHTML=`${H('事實還是傳說？','全部看完了')}<div class="col f1 ctr"><p class="word">全班答對 ${score}／${CARDS.length}</p><p class="cb-big" style="text-align:center">聽到故事，先問：這是紀錄，還是推測？</p><button class="bt g" data-a="re">再玩一次</button></div>`;return}
    const c=CARDS[i],ok=pick===c.f;el.innerHTML=`${H('事實還是傳說？',`第 ${i+1}／${CARDS.length} 張　${pick==null?'全班舉手，再往左或往右拖卡片':'看看解釋'}`)}<div class="grow cb-tf"><button class="cb-side-b ${pick!=null&&c.f?'right':''}" data-p="1" ${pick!=null?'disabled':''}>◀<b>事實</b>${pick!=null&&c.f?'<span>✓ 答案</span>':''}</button>
    <div class="cb-stage"><div class="cb-card ${pick==null?'':'flip'}"><p class="cb-claim">${c.s}</p>${pick==null?'':`<p class="cb-mark ${c.f?'t':'u'}">${c.mark||'✓ 事實'}</p><p class="cb-why">${c.w}</p><p class="cb-you">${ok?'✓ 你們答對了！':'✗ 這次被騙到了'}</p>`}</div></div>
    <button class="cb-side-b ${pick!=null&&!c.f?'right':''}" data-p="0" ${pick!=null?'disabled':''}>▶<b>傳說<br>或推測</b>${pick!=null&&!c.f?'<span>✓ 答案</span>':''}</button></div><div class="row"><button class="bt l" data-a="p" ${i?'':'disabled'}>上一張</button><button class="bt g" data-a="n" ${pick==null?'disabled':''}>${i+1<CARDS.length?'下一張':'看結果'}</button></div>`;
    const card=$('.cb-card',el);
    card.onpointerdown=e=>{if(pick!=null||!e.isPrimary)return;x0=e.clientX;dx=0;try{card.setPointerCapture(e.pointerId)}catch{}card.classList.add('drag')};
    card.onpointermove=e=>{if(x0==null)return;dx=e.clientX-x0;card.style.transform=`translateX(${dx}px) rotate(${dx/card.clientWidth*8}deg)`;const t=card.clientWidth*.18;$$('.cb-side-b',el).forEach(b=>b.classList.toggle('aim',b.dataset.p==='1'?dx<-t:dx>t))};
    card.onpointerup=()=>{if(x0==null)return;x0=null;const t=card.clientWidth*.18;if(Math.abs(dx)>t)choose(dx<0?1:0);else{card.classList.remove('drag');card.style.transform=''}};
    card.onpointercancel=()=>{x0=null;card.classList.remove('drag');card.style.transform='';$$('.cb-side-b',el).forEach(b=>b.classList.remove('aim'))}};
  const seen={};const choose=p=>{pick=p;if(!seen[i]){seen[i]=1;if(p===CARDS[i].f)score++}go()};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.p!=null)choose(+d.p);else{if(d.a==='n'){i++;pick=null}else if(d.a==='p'){i--;pick=null}else{i=0;score=0;pick=null;for(const k in seen)delete seen[k]}go()}};go()}};

/* ── 5 三棵白菜 ── */
const THREE=[{i:'cab_b',t:'另一件翠玉白菜',d:'整棵偏綠。高 13.4 公分，菜梗上有一隻螳螂。'},{i:'cab_main',t:'翠玉白菜（人氣文物）',d:'綠葉白梗。長 18.7 公分，葉上有螽斯和蝗蟲。'},{i:'cab_c',t:'白菜花插',d:'高 10.7 公分。菜心挖空，可以插花。'}];
const SAME='共同點：都是清代的玉器，都雕成白菜。';
const DIFF='差別：大小、顏色、用途不同。偏綠那件雕的是螳螂。';
const three={t:'三棵白菜，你選哪一棵？',m:4,n:['先不說名稱，讓學生猜哪一件是人氣最高的文物。點圖右上角「放大」看細節。','投票「最喜歡哪一件」，請一兩位說理由。喜歡哪件沒有標準答案。','最後給大家看原花盆照片：翠玉白菜原本是盆景。'],
d(el){let step=0,guess=null;const v=[0,0,0];
  const go=()=>{const titles=['哪一棵是超人氣文物？先猜','你最喜歡哪一棵？舉手投票','揭曉：哪裡一樣？哪裡不一樣？'];
    if(step===3){el.innerHTML=`${H('原本是盆景','翠玉白菜原本不是單獨擺著的')}<div class="grow cb-pots"><div class="cb-potpic">${IMG('cab_pot','翠玉白菜種在原本的琺瑯花盆裡')}</div><div class="col"><p class="cb-big">白菜<br>紅色座子<br>琺瑯花盆</p><p>原本是一盆「盆景」。</p><p>想一想：種在花盆裡，和單獨展出，感覺有什麼不同？</p><button class="bt l" data-a="back">回三棵白菜</button></div></div>`;return}
    const m=Math.max(...v);el.innerHTML=`${H('三棵白菜，你選哪一棵？',titles[step])}<div class="cb-three">${THREE.map((x,i)=>`<div class="cb-cab ${step===2&&i===1?'star':''}"><button class="cb-pic" data-z="${i}" aria-label="放大第 ${i+1} 件">${IMG(x.i,'第 '+(i+1)+' 件白菜')}<span>放大</span></button>
      ${step===0?`<button class="bt ${guess===i?(i===1?'ok':'no'):''}" data-g="${i}">${guess===i?(i===1?'✓ 猜對了！':'✗ 不是這棵'):`猜第 ${i+1} 棵`}</button>`:step===1?`<div class="cb-vote"><button class="bt" data-m="${i}" aria-label="第 ${i+1} 棵減一票">－</button><b>${v[i]}</b><button class="bt" data-p="${i}" aria-label="第 ${i+1} 棵加一票">＋</button></div>`:`<div class="card cb-desc"><b>${x.t}</b><p>${x.d}</p>${m&&v[i]===m?'<p class="cb-top">★ 班上最愛</p>':''}</div>`}</div>`).join('')}</div>
      ${step===2?`<p class="cb-same">${SAME}<br>${DIFF}</p>`:''}<div class="row">${step?'<button class="bt l" data-a="back">上一步</button>':''}<button class="bt g" data-a="next">${['下一步：投票','揭曉','看它原本的樣子'][step]}</button></div>`};
  el.onclick=e=>{if(e.target.closest('.cb-zoom')){$('.cb-zoom',el).remove();return}const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.z!=null){el.insertAdjacentHTML('beforeend',`<button class="cb-zoom" aria-label="關閉">${IMG(THREE[d.z].i,'放大圖')}<span>點一下關閉</span></button>`);return}
    if(d.g!=null)guess=+d.g;else if(d.p!=null)v[d.p]++;else if(d.m!=null)v[d.m]=Math.max(0,v[d.m]-1);else if(d.a==='next')step++;else if(d.a==='back')step=step===3?2:step-1;go()};go()}};

window.CAB=[spin,bugs,carve,truth,three];
window.CAB_judge=judge; // 測試用
})();

;
/* ch/l7.js */
// 第 7 節　天團降臨＋翠玉白菜（文字資料在 items.js，互動在 gods.js、cab.js）
{const x=a=>Object.assign(a,{x:1}),G=GODS,K=CAB;
LES[7]={wall:'#14504a',deep:'#0a322e',home:'cab_main',homePos:'50% 28%',cover:{h:'天團降臨<br>＋翠玉白菜',p:'神仙怎麼組團？一顆白菜為什麼這麼紅？',img:'cab_main',pos:'50% 30%',alt:'翠玉白菜',n:['開場問：你知道哪些「天團」？神仙也有天團。','按右下角「下一頁」開始，也可以用簡報筆。']},
items:ITEMS,quiz:QUIZ,acts:[G[0],G[1],G[2],G[3],x(G[4]),x(G[5]),K[0],K[1],K[2],K[3],x(K[4])]}}

;
/* ch/d1.js */
// 第 1 節資料：進館　怎麼看文物（7 件都是院藏或館外延伸；出處見 notes/d1.md）
window.D1={
items:[
{t:'魁星點斗盆景',d:'清・珊瑚、玉石、珠寶・主體高 34.5 公分',pos:'50% 18%',ext:'院藏延伸',src:'國立故宮博物院 故雜001375',im:[{f:'en_kuixing',w:692,h:1300,c:'清 珊瑚魁星點斗盆景',s:[
 {x:51,y:13,t:'紅珊瑚魁星',n:'用紅珊瑚雕成，一手高高舉起。'},{x:73,y:9,t:'北斗星',n:'用珠寶串成星座的樣子。'},{x:58,y:56,t:'鰲魚',n:'魁星站在綠色鰲魚的頭上。'},{x:50,y:69,t:'浪花',n:'藍色的花片堆成一層層波浪。'},{x:50,y:87,t:'壽字',n:'五隻蝙蝠圍著壽字，叫「五福捧壽」。'}]}],
 x:[['找出最紅、最綠、最白的三個部分，猜猜各是什麼材料。','魁星的手和腳，各在做什麼動作？'],['如果考試前要許願，你會設計什麼守護神？','一件作品用這麼多種材料，最難的地方會是哪裡？'],['「魁」字拆開是「鬼」和「斗」，所以常畫成鬼神踢斗的樣子。','站在鰲魚頭上，就是「獨占鰲頭」，意思是考第一名。']]},
{t:'鎏金仙鶴',d:'清・鎏金（表面鍍金）・高 26.0 公分',pos:'45% 30%',ext:'院藏延伸',src:'國立故宮博物院 故雜002502',im:[{f:'en_crane',w:750,h:1000,c:'清 鎏金仙鶴',s:[
 {x:37,y:18.5,t:'微張的嘴',n:'長嘴彎彎，像正要叫一聲。'},{x:58,y:43,t:'張開的翅膀',n:'翅膀微微張開，好像快要飛。'},{x:46,y:46,t:'一片片羽毛',n:'身上刻出整齊的羽紋。'},{x:59,y:66,t:'細長的腳',n:'兩隻腳站得穩穩的。'},{x:55,y:85,t:'四如意足方座',n:'底座的四隻腳像如意的形狀。'}]}],
 x:[['身體哪裡在「動」？哪裡很「穩」？','金色的表面，哪裡最亮、哪裡最暗？'],['如果把它做成白色玉石，感覺會有什麼不同？','送長輩生日禮物，為什麼會想到鶴？'],['鎏金是一種鍍金的方法，讓金屬表面看起來像純金。','古人認為鶴很長壽，常拿來祝壽。']]},
{t:'甪端香薰',d:'清・銅胎畫琺瑯・高 17.5 公分',pos:'50% 25%',ext:'院藏延伸',src:'國立故宮博物院 故琺000675',im:[{f:'en_luduan',w:676,h:1060,c:'清 銅胎畫琺瑯甪端',s:[
 {x:66,y:4,t:'一支角',n:'甪端頭上只有一支角。'},{x:42,y:23,t:'張開的嘴',n:'焚香時，煙可以從嘴巴飄出來。'},{x:50,y:39,t:'金色捲毛',n:'剛好蓋住頭和身體的接縫。'},{x:27,y:60,t:'胸前圖案',n:'紅色的桃形裝飾，很醒目。'},{x:64,y:62,t:'捲雲紋',n:'身體兩側畫著捲捲的雲紋。'},{x:52,y:93,t:'白色腳掌',n:'四隻腳分得很開，爪子清楚。'}]}],
 x:[['數一數：它身上有幾種顏色？','頭和身體在哪裡分開？想想看怎麼打開。'],['為什麼香爐要做成一隻神獸？','「甪」念ㄌㄨˋ。它和「角」差在哪裡？'],['傳說甪端懂各國語言，賢明的君主在位時才出現。','頭是蓋子，身體是容器，裡面可以放香。']]},
{t:'虎爺',d:'臺灣民間信仰・嘉義朴子配天宮',pos:'62% 15%',ext:'外館延伸',src:'Ahao823／CC BY-SA 4.0（維基共享資源）',im:[{f:'en_huye',w:900,h:763,c:'嘉義朴子配天宮的虎爺',s:[
 {x:17,y:64,t:'王字',n:'額頭寫著「王」，像在說牠是百獸之王。'},{x:61,y:18,t:'尖牙',n:'嘴邊露出尖牙，看起來卻像在笑。'},{x:67,y:37,t:'虎紋衣',n:'衣服繡滿黑色條紋，還鑲了一圈白毛。'},{x:86,y:43,t:'銅鈴',n:'衣服開口裡，看得到金色的鈴鐺。'},{x:74,y:86,t:'紅底金字',n:'寫著「鎮殿山軍尊神」。山軍是對老虎的尊稱。'}]}],
 x:[['牠是兇的還是可愛的？說出兩個理由。','黑色條紋有哪幾種畫法？'],['如果你要請一位動物守護神，你選誰？','為什麼虎爺常常放在神桌下面？'],['虎爺是神明的坐騎，也是臺灣常見的兒童守護神。','有些廟把虎爺供在桌上，例如嘉義的新港奉天宮和朴子配天宮。']]},
{t:'瑞麅',d:'清 郎世寧・絹本・216.2×144.6 公分',pos:'40% 55%',ext:'院藏延伸',src:'國立故宮博物院 故畫003730',im:[{f:'en_pao',w:887,h:1300,c:'清 郎世寧畫瑞麅 軸',s:[
 {x:33,y:46,t:'白色的麅',n:'全身雪白，眼睛帶紅色。'},{x:44,y:73,t:'抬起的前腳',n:'正往前走，姿勢很輕巧。'},{x:75,y:14,t:'大樹',n:'彎曲的枝葉伸到畫面上方。'},{x:70,y:75,t:'靈芝',n:'樹下的靈芝是吉祥的記號。'},{x:17,y:21,t:'乾隆題字',n:'寫下白麅的來歷和祝壽的詩。'}]}],
 x:[['哪裡畫得像照片？哪裡像傳統國畫？','白麅在畫面裡佔多大的位置？'],['畫家為什麼把背景畫得比較淡、比較安靜？','如果送長輩一幅祝壽畫，你會畫什麼？'],['乾隆十六年（1751），蒙古貴族獻上一隻白色的麅。','那年正好是皇太后六十大壽，皇帝認為是好兆頭。']]},
{t:'怪魚',d:'清・紙本設色・《海怪圖記》冊',pos:'45% 55%',ext:'院藏延伸',src:'國立故宮博物院《海怪圖記》冊（怪魚二十一）',im:[{f:'en_fish',w:520,h:804,c:'海怪圖記　怪魚二十一',s:[
 {x:20,y:52,t:'鳥一樣的頭',n:'尖尖的頭，兩隻小眼睛。'},{x:38,y:32,t:'大大的鰭',n:'上下各一片，像翅膀張開。'},{x:58,y:50,t:'圓形開口',n:'裡面畫了一團東西，沒有文字說明。'},{x:77,y:60,t:'扇形的鰭',n:'一根根線條，像扇子。'},{x:74,y:85,t:'蛇一樣的尾巴',n:'彎彎的，邊緣有小刺。'}]}],
 x:[['牠像哪幾種動物拼在一起？','背景畫了海水嗎？這樣畫有什麼效果？'],['沒看過的生物，只聽別人描述，你畫得出來嗎？','請幫牠取一個名字，說出理由。'],['《海怪圖記》有 32 幅圖，作者是誰還不知道。','研究認為，不少圖像參考了歐洲的博物書。']]},
{t:'玉仙鶴',d:'清・玉・高 18.9 公分',pos:'45% 35%',ext:'院藏延伸',src:'國立故宮博物院',im:[{f:'en_jadecrane',w:664,h:1000,c:'清 玉仙鶴',s:[
 {x:51,y:16,t:'仰起的嘴',n:'頭抬高，嘴朝右上方。'},{x:58,y:47,t:'背上的桃子',n:'桃子是祝壽常見的圖案。'},{x:52,y:60,t:'羽毛線條',n:'用淺淺的線刻出翅膀。'},{x:47,y:81,t:'靈芝',n:'腳邊長著靈芝，象徵吉祥。'},{x:66,y:89,t:'岩石座',n:'底下雕成高低的石頭。'}]}],
 x:[['它和鎏金仙鶴，姿勢哪裡不一樣？','整件幾乎只有一種顏色，靠什麼分出層次？'],['玉石那麼硬，細細的腳要怎麼留下來？','你喜歡金的鶴還是玉的鶴？為什麼？'],['鶴、桃、靈芝放在一起，都是祝人長壽如意。','玉器是用砂慢慢磨出來的，所以說「琢磨」。']]}],
quiz:[
{p:100,q:'故宮南院在哪一個縣市？',o:['嘉義縣太保市','臺南市安平區','雲林縣虎尾鎮'],a:0,e:'南院在嘉義縣太保市。'},
{p:100,q:'展場裡的文物，看的時候要怎麼做？',o:['用手輕輕摸一摸','開閃光燈拍清楚','不碰展櫃，靜靜看'],a:2,e:'不觸摸、不閃光，是保護文物。'},
{p:100,q:'《瑞麅》畫裡的麅是什麼顏色？',o:['黑色','白色','紅色'],a:1,e:'白色很少見，被當成好兆頭。'},
{p:100,q:'說明牌上的「清」，回答的是哪個問題？',o:['什麼時候做的','誰做的','有多大'],a:0,e:'朝代告訴我們年代。'},
{p:100,q:'甪端頭上有幾支角？',o:['兩支','沒有角','一支'],a:2,e:'一支角是甪端的特徵。'},
{p:200,q:'建築的「墨韻樓」代表哪一種筆墨？',o:['飛白','濃墨','渲染'],a:1,e:'墨韻樓厚重不透光，是濃墨。'},
{p:200,q:'「飛白館」為什麼用很多玻璃？',o:['讓大廳有穿透的光線','讓文物曬得到太陽','讓屋頂可以打開'],a:0,e:'虛量體放大廳，光線可以穿透。'},
{p:200,q:'魁星站在鰲魚頭上，有什麼意思？',o:['出海平安','五穀豐收','考第一名'],a:2,e:'「獨占鰲頭」就是得第一。'},
{p:200,q:'讓絲絹和紙上的顏色褪掉的主要原因是？',o:['聲音太吵','光照太強太久','參觀的人太高'],a:1,e:'光的傷害會累積，而且救不回來。'},
{p:200,q:'甪端香薰的香煙，可以從哪裡出來？',o:['嘴巴','腳掌','尾巴'],a:0,e:'身體放香，煙從嘴巴飄出。'},
{p:300,q:'《瑞麅》是哪一位畫家畫的？',o:['吳彬','蘇軾','郎世寧'],a:2,e:'郎世寧是清宮的義大利畫家。'},
{p:300,q:'故宮南院在哪一年開館？',o:['2008 年','2015 年','2021 年'],a:1,e:'2015 年 12 月 28 日開館。'},
{p:300,q:'「鎏金」是指什麼？',o:['在金屬表面鍍上金','整件用黃金打造','用金線繡在布上'],a:0,e:'鎏金只有表面是金。'},
{p:300,q:'下面哪一件是畫在紙上的？',o:['鎏金仙鶴','虎爺','怪魚'],a:2,e:'怪魚出自《海怪圖記》圖冊。'},
{p:300,q:'跨著湖走向主館的景觀橋叫什麼？',o:['至善橋','至美橋','飛白橋'],a:1,e:'至美橋的造型取自草書筆勢。'}],
pics:{hero:'en_hero'},facts:{}};

;
/* ch/l1.js */
// 第 1 節　進館：怎麼看文物
{const D=window.D1;
const svg=(p,vb='0 0 100 100',c='')=>`<svg viewBox="${vb}" class="${c}" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const later=()=>{let t=[],iv=[],raf=0;return{add:(f,ms)=>t.push(setTimeout(f,ms)),every:(f,ms)=>{const i=setInterval(f,ms);iv.push(i);return i},frame:f=>{raf=requestAnimationFrame(f)},clear:()=>{t.forEach(clearTimeout);iv.forEach(clearInterval);cancelAnimationFrame(raf);t=[];iv=[]}}};
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const bad=e=>{if(!e)return;e.classList.remove('shake');e.offsetWidth;e.classList.add('shake')};
const fitp=(n,w,h,inner='',cls='')=>`<div class="l1-fit ${cls}"><div style="--ar:${w/h}"><img src="${pic(n)}" alt="">${inner}</div></div>`;

// ── 1 南院長這樣：三筆墨法＋一筆草書 ──
const STROKES=[
 {k:'濃墨',part:'墨韻樓',txt:'展廳和庫房。不透光，保護文物。',path:[[143,345],[260,345],[401,362],[541,342],[650,320]],clip:'307,148 336,161 295,207 319,248 424,258 629,258 670,371 530,407 377,454 237,475 155,465 102,412 161,266'},
 {k:'飛白',part:'飛白館',txt:'大廳和餐飲。玻璃透光。',path:[[272,163],[366,184],[483,166],[588,158],[653,190],[675,252],[690,330]],clip:'251,161 295,143 424,161 541,141 612,138 670,178 696,248 709,313 673,372 645,280 623,254 588,237 518,231 342,231 300,205'},
 {k:'渲染',part:'中央走道',txt:'走道穿進中庭，串起兩邊。',path:[[772,345],[712,330],[640,285],[565,245],[448,239],[342,231]],clip:'313,212 448,222 588,228 647,260 705,266 774,289 764,392 673,384 641,270 424,260 321,250'},
 {k:'草書',part:'至美橋',txt:'橋的造型像草書一筆。',path:[[1186,548],[1116,489],[1045,436],[963,389],[870,348],[785,304]],clip:'770,284 881,320 975,384 1034,419 1110,460 1200,540 1200,560 1122,560 1052,494 952,435 846,382 770,365'}];
const A1={t:'南院長這樣',m:5,n:['先問：如果用毛筆「蓋房子」，你會怎麼畫？','請學生上台，用手指沿著虛線刷。刷完一筆，那一部分的照片就會出現。','重點：建築的概念是濃墨、飛白、渲染三種筆法；至美橋的造型來自草書。'],d(el){const L=later();let done=[],cur=0,hit=new Set,last=null,busy=false;
 const pts=STROKES.map(s=>{const o=[];for(let i=1;i<s.path.length;i++){const [a,b]=[s.path[i-1],s.path[i]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/34);for(let j=0;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}o.push(s.path.at(-1));return o});
 el.innerHTML=`${H('南院長這樣','建築師姚仁喜用書法的筆法蓋房子。拿起粗毛筆，沿虛線刷下去！')}<div class="grow"><div class="col f1" style="gap:1.4rem"><div class="l1-paper" data-clip><img class="l1-ghost" src="${pic('en_hero')}" alt="空中看故宮南院"><canvas width="1200" height="560"></canvas><svg class="l1-rv" viewBox="0 0 1200 560"><defs>${STROKES.map((s,i)=>`<clipPath id="l1c${i}"><polygon points="${s.clip}"/></clipPath>`).join('')}</defs>${STROKES.map((s,i)=>`<image href="${pic('en_hero')}" width="1200" height="560" clip-path="url(#l1c${i})" data-p="${i}"/>`).join('')}<image class="l1-all" href="${pic('en_hero')}" width="1200" height="560"/><path class="l1-guide" fill="none"/><circle class="l1-start" r="20"/></svg></div>
 <div class="row" style="flex-wrap:nowrap"><button class="bt g" data-a="auto">幫我刷這一筆</button><button class="bt l" data-a="re">重刷一次</button><p class="say l1-say" style="flex:1"></p></div></div><div class="l1-side"></div></div>`;
 const cv=$('canvas',el),c=cv.getContext('2d'),guide=$('.l1-guide',el),dot=$('.l1-start',el),side=$('.l1-side',el),say=$('.l1-say',el),paper=$('.l1-paper',el);
 const plan=i=>{const g=k=>done.includes(k)?' on':cur===k?' cur':'';return `<svg class="l1-plan" viewBox="0 0 300 170" aria-label="建築示意"><text x="4" y="16">示意圖</text><path class="p0${g(0)}" d="M20 130C40 60 100 30 160 62C185 76 196 96 214 108C160 100 90 108 20 130Z"/><path class="p1${g(1)}" d="M122 52C170 62 210 40 282 30C270 72 252 108 222 132C196 112 170 74 122 52Z"/><path class="p2${g(2)}" d="M170 166C178 138 182 116 180 94C180 80 188 66 204 56"/><path class="p3${g(3)}" d="M6 44C60 46 110 84 120 122C126 146 148 152 168 146"/></svg>`};
 const draw=()=>{side.innerHTML=STROKES.map((s,i)=>`<div class="l1-st ${done.includes(i)?'on':cur===i?'cur':''}"><b>${s.k}<small>${done.includes(i)?'✓ ':''}${done.includes(i)||cur===i?s.part:'？'}</small></b>${done.includes(i)?`<p>${s.txt}</p>`:''}</div>`).join('')+plan();
  const s=STROKES[cur];guide.setAttribute('d',s?'M'+s.path.map(p=>p.join(' ')).join('L'):'');dot.style.display=s?'':'none';if(s){dot.setAttribute('cx',s.path[0][0]);dot.setAttribute('cy',s.path[0][1])}
  say.textContent=s?`第 ${cur+1} 筆：${s.k}　${Math.round(hit.size/pts[cur].length*100)}%`:'四筆完成！三種墨法，加一筆草書橋。';paper.classList.toggle('fin',!s);$('[data-a=auto]',el).disabled=!s};
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const ink=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,k=cur;c.lineCap='round';
  const line=(o,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0]+nx*o,a[1]+ny*o);c.lineTo(b[0]+nx*o,b[1]+ny*o);c.stroke()};
  if(k===0){line(0,52,'rgba(10,12,16,.95)');for(let i=0;i<5;i++)line(rnd(-30,30),rnd(3,7),'rgba(10,12,16,.8)')}
  else if(k===1){for(let i=-30;i<=30;i+=5)if(Math.random()>.22)line(i,rnd(1.5,3.8),`rgba(20,22,28,${rnd(.55,.95)})`)}
  else if(k===2){for(let i=0;i<d;i+=9){const x=a[0]+dx*i/d+rnd(-8,8),y=a[1]+dy*i/d+rnd(-8,8),r=rnd(30,54),g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'rgba(40,60,80,.14)');g.addColorStop(1,'rgba(40,60,80,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}}
  else{const w=Math.max(8,34-d*.5);line(0,w,'rgba(14,16,24,.95)');line(w*.75,2.5,'rgba(14,16,24,.7)')}};
 const at=(p,q)=>{if(cur>=4||busy)return;const a=q||p;ink(a,p);const n=Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/20)+1;for(let i=0;i<=n;i++){const x=a[0]+(p[0]-a[0])*i/n,y=a[1]+(p[1]-a[1])*i/n;pts[cur].forEach((t,j)=>{if(Math.hypot(t[0]-x,t[1]-y)<58)hit.add(j)})}
  const r=hit.size/pts[cur].length;say.textContent=`第 ${cur+1} 筆：${STROKES[cur].k}　${Math.round(r*100)}%`;if(r>=.85)finish()};
 const finish=()=>{const k=cur;busy=true;done.push(k);$(`[data-p="${k}"]`,el).classList.add('show');L.add(()=>{cur=k+1;hit=new Set;busy=false;last=null;draw()},calm()?0:700);draw()};
 const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1200,(e.clientY-r.top)/r.height*560]};
 const down=e=>{if(!e.isPrimary)return;try{paper.setPointerCapture(e.pointerId)}catch{}last=xy(e);at(last)};
 paper.onpointerdown=down;paper.onpointermove=e=>{if(!last||!e.isPrimary)return;const p=xy(e);at(p,last);if(last)last=p};paper.onpointerup=paper.onpointercancel=()=>last=null;
 const auto=()=>{if(cur>=4||busy)return;const P=pts[cur],k=cur;if(calm()){for(let i=1;i<P.length&&cur===k&&!busy;i++)at(P[i],P[i-1]);return}let i=1;L.every(()=>{if(cur!==k||busy||i>=P.length)return;at(P[i],P[i-1]);i++},45)};
 el.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a==='auto'){L.clear();if(busy){busy=false;cur++;hit=new Set}draw();auto()}else if(a==='re'){L.clear();done=[];cur=0;hit=new Set;busy=false;last=null;c.clearRect(0,0,1200,560);$$('[data-p]',el).forEach(x=>x.classList.remove('show'));draw()}};
 draw();return L.clear}};

// ── 2 樓層尋寶 ──
const ICO={
 line:'<path d="M8 50h84M22 50V30M50 50v22M76 50V30"/><circle cx="22" cy="24" r="6"/><circle cx="50" cy="78" r="6"/><circle cx="76" cy="24" r="6"/>',
 cabbage:'<path d="M50 92C30 88 28 60 34 40c-14-8-8-28 8-24 2-14 20-12 20 0 16-6 22 14 8 22 8 22 2 50-20 54zM50 88V46M50 66l-12-14M50 60l12-14"/>',
 seat:'<circle cx="50" cy="22" r="12"/><path d="M50 34c-18 4-22 22-20 34h40c2-12-2-30-20-34zM16 78c10-12 58-12 68 0-8 14-60 14-68 0zM34 68l-6 10M66 68l6 10"/><circle cx="50" cy="22" r="20" stroke-dasharray="3 9"/>',
 vase:'<path d="M42 8h16M44 8c2 18 0 22-8 30-18 18-12 46 4 54h20c16-8 22-36 4-54-8-8-10-12-8-30M30 58c14 8 26-8 40 0"/>',
 ding:'<path d="M20 30h60M24 30c-2 26 8 40 26 40s28-14 26-40M30 30V14h8v16M62 30V14h8v16M32 62l-6 30M68 62l6 30M50 70v22M32 44h36"/>',
 tea:'<path d="M14 44h56c0 26-10 40-28 40S14 70 14 44zM70 50c22-4 22 24-6 22M8 92h70M30 30c-8-8 8-12 0-22M48 30c-8-8 8-12 0-22"/>',
 brush:'<path d="M82 8L46 52M40 48l14 12M38 52c-16 4-12 24-28 34 20 4 40-4 42-20M16 94c20-8 44 8 68-4"/>',
 peak:'<path d="M4 82L36 24l14 24 14-30 32 64zM28 40l8 8 8-8M56 36l8 8 8-8M4 92h92"/>',
 home:'<path d="M10 46L50 12l40 34M20 40v50h60V40M42 90V62h16v28"/>'};
const CARDS=[['S301','line','三千多年的亞洲藝術，排成一條互動年表。'],['S302','cabbage','白菜上趴著蟲，神仙在隔壁組團。'],['S303','seat','佛陀的樣子，在亞洲各地長得不一樣。'],['S201','vase','明代官窯燒出來的瓷器。'],['S201','ding','兩千多年前，東周時代的青銅器。'],['S202','tea','看亞洲人怎麼泡茶、喝茶。'],['S204','brush','拿起毛筆寫寫看，還能學拓碑。'],['S101','peak','翻過雪山，看高原上的佛像和藝術。'],['嘉義','home','諸羅什麼時候改名？來看家鄉的故事。']];
const FL=[['3F',[['S301','導覽大廳'],['S302','天團降臨・翠玉白菜'],['S303','佛陀形影']]],['2F',[['S201','瓷器與青銅器'],['S202','東亞茶文化'],['S204','揮翰學書']]],['1F',[['S101','穿越喜瑪拉雅'],['嘉義','嘉義文史廳']]]];
const A2={t:'樓層尋寶',m:5,n:['各組輪流抽線索卡，一組放一張。可以用手指拖，也可以先點卡片、再點展廳。','提醒：編號第一碼就是樓層，S201 在 2 樓。','全部放完，按「畫出路線」。建議從 3 樓往下走。展覽會換檔，出發前看官網。'],d(el){const L=later();let deck,i,score,miss,placed,sel;
 const reset=()=>{deck=shuf(CARDS.map((_,k)=>k));i=0;score=0;miss=0;placed={};sel=false;build()};
 const build=()=>{el.innerHTML=`${H('樓層尋寶','抽一張線索卡，送到正確的展廳。第一次就對得 100 分。')}<div class="grow"><div class="l1-house"><svg class="l1-roof" viewBox="0 0 1000 60" preserveAspectRatio="none"><path d="M10 56Q260 4 520 30T990 8" fill="none" stroke="#ffffff99" stroke-width="7" stroke-linecap="round"/></svg>${FL.map(([f,R])=>`<div class="l1-floor"><b>${f}</b>${R.map(([r,n])=>`<button class="l1-room" data-drop="${r}"><strong>${r==='嘉義'?'文史廳':r}</strong><span>${n}</span><i></i></button>`).join('')}</div>`).join('')}<svg class="l1-route"></svg></div><div class="l1-hand"></div></div>`;draw();
  dragger(el,{drop(k,to){if(to)put(to)},tap(b){if(b.dataset.drag!=null){sel=!sel;$('.l1-card',el)?.classList.toggle('sel',sel)}else if(b.dataset.drop&&sel)put(b.dataset.drop);else if(b.dataset.drop){$('.l1-msg',el).textContent='先點右邊的卡片，再點展廳。'}else if(b.dataset.a==='route')route();else if(b.dataset.a==='re'){L.clear();reset()}}})};
 const draw=(msg='')=>{const k=deck[i],h=$('.l1-hand',el);h.innerHTML=k!=null?`<p class="l1-score">得分 <b>${score}</b>　剩 ${deck.length-i} 張</p><div class="l1-card ${sel?'sel':''}" data-drag="${k}" tabindex="0">${svg(ICO[CARDS[k][1]])}<p>${CARDS[k][2]}</p><small>拖我到展廳</small></div><p class="say l1-msg">${msg}</p>`:`<p class="l1-score">得分 <b>${score}</b>／900</p><div class="l1-result"><h2>${miss?`找到了！答錯 ${miss} 次`:'全部一次就對！'}</h2><p class="l1-msg">${msg}</p></div><button class="bt g" data-a="route">畫出路線</button><button class="bt l" data-a="re">再玩一次</button>`};
 const put=to=>{const k=deck[i];if(k==null)return;const room=$(`[data-drop="${to}"]`,el);if(CARDS[k][0]===to){const first=!(placed[k]);score+=first?100:50;$('i',room).insertAdjacentHTML('beforeend',svg(ICO[CARDS[k][1]]));room.classList.add('got');i++;sel=false;draw(`✓ 答對了！${to==='嘉義'?'文史廳在 1 樓':to+' 在 '+to[1]+' 樓'}`)}else{placed[k]=1;miss++;bad(room);$('.l1-msg',el).textContent='✗ 不是這一廳，再看看展廳名稱。'}};
 const route=()=>{const h=$('.l1-house',el),s=$('.l1-route',el),b=h.getBoundingClientRect();const order=['S301','S302','S303','S204','S202','S201','S101','嘉義'];const P=order.map(r=>{const q=$(`[data-drop="${r}"]`,h).getBoundingClientRect();return[q.left-b.left+b.width*.035,q.top-b.top+q.height*.76]});
  s.setAttribute('viewBox',`0 0 ${b.width} ${b.height}`);s.innerHTML=`<path d="M${P.map(p=>p.join(' ')).join('L')}" pathLength="1"/>${P.map((p,n)=>`<g style="animation-delay:${calm()?0:n*.35}s"><circle cx="${p[0]}" cy="${p[1]}" r="${b.width*.024}"/><text x="${p[0]}" y="${p[1]}" font-size="${b.width*.028}">${n+1}</text></g>`).join('')}`;$('.l1-msg',el).textContent='從 3 樓往下走最順：3F → 2F → 1F。'};
 reset();return()=>{L.clear();$$('.ghost').forEach(g=>g.remove())}}};

// ── 3 20 秒記憶 ──
const MEM=[
 {n:'魁星點斗盆景',img:'en_kuixing',w:692,h:1300,q:[
  {k:'顏色',q:'踩在腳下的大魚，是什麼顏色？',o:['紅色','綠色','白色'],a:1,at:[58,57]},
  {k:'數量',q:'盆子正面，有幾隻蝙蝠圍著壽字？',o:['3 隻','5 隻','8 隻'],a:1,at:[50,87]},
  {k:'姿勢',q:'魁星是怎麼站的？',o:['坐著','單腳站立','兩腳併攏'],a:1,at:[50,48]},
  {k:'有沒有',q:'畫面裡有沒有一隻小鳥？',o:['有','沒有'],a:1,at:null}]},
 {n:'獅子（一對）',img:'en_lion',w:1100,h:825,q:[
  {k:'顏色',q:'獅子身體主要是什麼顏色？',o:['藍色','紅色','綠色'],a:0,at:[22,60]},
  {k:'數量',q:'每隻大獅子脖子上，掛幾顆鈴鐺？',o:['1 顆','3 顆','6 顆'],a:1,at:[13,56]},
  {k:'姿勢',q:'兩隻獅子的嘴巴是？',o:['都閉著','一開一閉','都張開'],a:2,at:[20,37]},
  {k:'有沒有',q:'右邊那隻的腳下有什麼？',o:['彩球','小獅子','什麼都沒有'],a:0,at:[82,82]}]},
 {n:'虎爺',img:'en_huye',w:900,h:763,q:[
  {k:'顏色',q:'兩尊虎爺的臉是什麼顏色？',o:['金色','紅色','白色'],a:0,at:[61,15]},
  {k:'數量',q:'照片裡有幾尊虎爺？',o:['1 尊','2 尊','3 尊'],a:1,at:[18,70]},
  {k:'位置',q:'坐得比較高的虎爺在哪一邊？',o:['左邊','右邊','一樣高'],a:1,at:[61,30]},
  {k:'有沒有',q:'左邊虎爺的額頭上有沒有寫字？',o:['有','沒有'],a:0,at:[17,64]}]},
 {n:'瑞麅',img:'en_pao',w:887,h:1300,q:[
  {k:'顏色',q:'麅的身體是什麼顏色？',o:['褐色','白色','黑色'],a:1,at:[50,58]},
  {k:'數量',q:'麅抬起了幾隻腳？',o:['1 隻','2 隻','沒有抬腳'],a:0,at:[43,72]},
  {k:'姿勢',q:'麅的頭朝哪一邊？',o:['左邊','右邊','正對我們'],a:0,at:[33,46]},
  {k:'有沒有',q:'畫面裡有沒有大樹？',o:['有','沒有'],a:0,at:[75,15]}]}];
const A3={t:'20 秒記憶',m:5,n:['先選一件。按「開始看」之後，有 20 秒。提醒大家：不能拍照，只能用眼睛。','四題讓全班舉手決定，再按「放回圖片」對答案。','點右邊的題目，圖上會圈出答案的位置。問：剛剛你漏看了什麼？'],d(el){const L=later();let m=null,ph='pick',ans={},left=20,focus=null;
 const stop=()=>L.clear();
 const draw=()=>{const M=m!=null&&MEM[m];
  if(ph==='pick')el.innerHTML=`${H('20 秒記憶','看 20 秒，圖片就消失。你記得多少？')}<div class="l1-four">${MEM.map((x,i)=>`<button class="bt" data-m="${i}">${svg('<path d="M6 50C24 18 76 18 94 50C76 82 24 82 6 50z"/><circle cx="50" cy="50" r="14"/>')}<b>${x.n}</b><span>點我挑戰</span></button>`).join('')}</div>`;
  else if(ph==='ready')el.innerHTML=`${H(M.n,'準備好了嗎？眼睛睜大！')}<div class="col f1 ctr"><p class="word">👀</p><button class="bt g l1-go" data-a="look">開始看（20 秒）</button><button class="bt l" data-a="pick">換一件</button></div>`.replace('<p class="word">👀</p>',`<div class="l1-eye">${svg('<path d="M6 50C24 18 76 18 94 50C76 82 24 82 6 50z"/><circle cx="50" cy="50" r="14"/>')}</div>`);
  else if(ph==='look')el.innerHTML=`<div class="grow">${fitp(M.img,M.w,M.h)}<div class="l1-clock"><h1>${M.n}</h1><div class="l1-ring" style="--p:${left/20}"><b>${left}</b></div><button class="bt g" data-a="quiz">記好了</button></div></div>`;
  else if(ph==='quiz')el.innerHTML=`${H(`剛剛的${M.n}……`,'四題都選好，再把圖放回來。')}<div class="l1-qs">${M.q.map((q,i)=>`<div class="l1-q"><small>${q.k}</small><h2>${q.q}</h2><div class="row">${q.o.map((o,k)=>`<button class="bt ${ans[i]===k?'g':''}" data-q="${i}" data-k="${k}">${ans[i]===k?'● ':''}${o}</button>`).join('')}</div></div>`).join('')}</div><div class="row"><button class="bt g" data-a="check" ${Object.keys(ans).length<4?'disabled':''}>放回圖片，對答案</button></div>`;
  else{const n=M.q.filter((q,i)=>ans[i]===q.a).length;el.innerHTML=`<div class="grow">${fitp(M.img,M.w,M.h,focus!=null&&M.q[focus].at?`<i class="l1-ring2" style="left:${M.q[focus].at[0]}%;top:${M.q[focus].at[1]}%"></i>`:'')}<div class="l1-ans"><h1>你記住了 ${n}／4</h1>${M.q.map((q,i)=>`<button class="${ans[i]===q.a?'ok':'no'} ${focus===i?'on':''}" data-f="${i}"><b>${ans[i]===q.a?'✓':'✗'}</b><span>${q.q}<em>${q.o[q.a]}${ans[i]===q.a?'':`（剛剛選 ${q.o[ans[i]]}）`}</em></span></button>`).join('')}<div class="row"><button class="bt g" data-a="pick">再挑戰一件</button></div></div></div>`}};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.m!=null){m=+d.m;ph='ready';ans={};focus=null}else if(d.a==='look'){stop();ph='look';left=20;draw();L.every(()=>{left--;if(left<=0){stop();ph='quiz';draw();return}const r=$('.l1-ring',el);if(r){r.style.setProperty('--p',left/20);r.firstChild.textContent=left}},1000);return}
  else if(d.a==='quiz'){stop();ph='quiz'}else if(d.q!=null)ans[d.q]=+d.k;else if(d.a==='check'){ph='result';focus=null}else if(d.f!=null)focus=+d.f;else if(d.a==='pick'){stop();ph='pick';ans={}}draw()};
 draw();return stop}};

// ── 4 看文物五步 ──
const STEPS=[
 {k:'材質',find:'先找證據：點一下圖上的「金屬捲毛」。',spot:[[50,39,17]],q:'這件是用什麼做的？',o:['整塊玉雕成','銅胎，外面畫琺瑯','木頭塗上油漆'],a:1,say:'清代的銅胎畫琺瑯'},
 {k:'造形',find:'哪裡一看就知道不是普通動物？點點看頭頂。',spot:[[66,5,11]],q:'牠是哪一種神獸？',o:['兩支角的麒麟','沒有角的獅子','一支角的甪端'],a:2,say:'獨角的神獸甪端'},
 {k:'紋飾',find:'身體兩側畫了什麼花紋？點出一處捲捲的圖案。',spot:[[64,63,13],[5,55,9]],q:'這種花紋比較像什麼？',o:['捲捲的雲','直直的竹子','方格子'],a:0,say:'身上畫著捲雲紋'},
 {k:'用途',find:'如果肚子裡點香，煙會從哪裡出來？',spot:[[42,24,15]],q:'所以它是拿來做什麼的？',o:['裝米的罐子','焚香的香薰','喝水的杯子'],a:1,say:'肚子能焚香，煙從嘴裡飄出'},
 {k:'故事',find:'傳說牠很有智慧。點一下牠的眼睛。',spot:[[58,13,9],[38,10,8]],q:'關於甪端，傳說是哪一個？',o:['愛吃竹子，所以很胖','懂各國語言，賢君在位時出現','住在屋頂上負責吞火'],a:1,say:'傳說牠懂各國語言，只在賢君時出現'}];
const A4={t:'看文物五步',m:8,n:['像偵探一樣：先在圖上找證據，才能下判斷。','每一步請不同的人上台點，其他人當陪審團。','最後全班一起念完整介紹。問：換成別的文物，這五步哪一步最難？'],d(el){let n,found,msg;
 const reset=()=>{n=0;found=false;msg='';draw()};
 const draw=()=>{const s=STEPS[n];el.innerHTML=`${H('看文物五步','偵探辦案：材質 → 造形 → 紋飾 → 用途 → 故事')}<div class="grow"><div class="l1-ev">${fitp('en_luduan',676,1060,STEPS.slice(0,n+(found?1:0)).map((x,i)=>`<i class="l1-mark" style="left:${x.spot[0][0]}%;top:${x.spot[0][1]}%">${i+1}</i>`).join(''))}</div><div class="l1-det"><div class="l1-steps">${STEPS.map((x,i)=>`<div class="${i<n?'on':i===n?'cur':''}">${i<n?'✓':i===n?i+1:svg('<rect x="22" y="44" width="56" height="44" rx="8"/><path d="M34 44V30a16 16 0 0132 0v14"/>')}<span>${x.k}</span></div>`).join('')}</div>
 ${s?`<div class="card l1-case"><h2>第 ${n+1} 步　${s.k}</h2><p>${found?'✓ 找到證據了！'+s.q:s.find}</p>${found?`<div class="col" style="gap:1.2rem">${s.o.map((o,k)=>`<button class="bt" data-k="${k}">${o}</button>`).join('')}</div>`:'<p class="l1-hint">請點左邊的圖片</p>'}<p class="say">${msg}</p></div>`:`<div class="card l1-case"><h2>破案！完整介紹</h2><p class="l1-sent">這是<mark>${STEPS[0].say}</mark>，<br>做成<mark>${STEPS[1].say}</mark>，<br><mark>${STEPS[2].say}</mark>，<br><mark>${STEPS[3].say}</mark>，<br><mark>${STEPS[4].say}</mark>。</p><button class="bt g" data-a="re">再辦一次</button></div>`}</div></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(b){if(b.dataset.a)return reset();const k=+b.dataset.k;if(k===STEPS[n].a){n++;found=false;msg='';draw()}else{b.classList.add('no');b.textContent='✗ '+STEPS[n].o[k];$('.say',el).textContent='再看看證據。';bad(b)}return}
  const box=e.target.closest('.l1-fit>div');if(!box||found||!STEPS[n])return;const r=box.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
  if(STEPS[n].spot.some(([a,c,q])=>Math.hypot(x-a,(y-c)*1060/676)<q*1.1)){found=true;msg='';draw()}else{const m=document.createElement('i');m.className='l1-miss';m.textContent='✗';m.style.left=x+'%';m.style.top=y+'%';box.append(m);setTimeout(()=>m.remove(),700);$('.say',el).textContent='這裡不是喔，再找找。'}};
 reset()}};

// ── 5 說明牌解碼 ──
const FIELDS=[['品名','清郎世寧畫瑞麅　軸','這是什麼東西？','名稱常常直接告訴你：朝代、作者、畫什麼、什麼形式。「軸」是掛起來看的畫。'],['年代','乾隆十六年（1751）','什麼時候做的？','知道年代，就能想像那時的人怎麼生活。'],['作者','郎世寧','誰做的？','很多器物沒有留下工匠名字，畫作比較常有。'],['材質','絹','用什麼做的？','絹是絲織品，怕光，所以展場常常暗暗的。'],['尺寸','216.2 × 144.6 公分','有多大？','比一扇門還高！照片看不出大小，要靠尺寸。'],['文物編號','故畫003730','它的身分證號碼是什麼？','用編號到故宮典藏資料庫，就能查到這一件。']];
const PL=[
 {img:'en_crane',miss:'品名',v:'鎏金仙鶴',f:[['品名',''],['年代','清'],['尺寸','高 26.0 公分'],['編號','故雜002502']]},
 {img:'box_1',miss:'年代',v:'明（16–17世紀）',f:[['品名','剔紅山水人物方盒'],['年代',''],['尺寸','高 12.4 公分'],['編號','故漆000338']]},
 {img:'wu_01',miss:'作者',v:'吳彬',f:[['品名','畫楞嚴廿五圓通佛像 冊'],['作者',''],['年代','明'],['編號','故畫003569']]},
 {img:'cab_main',miss:'材質',v:'翠玉',f:[['品名','翠玉白菜'],['年代','清'],['材質',''],['編號','故玉002103']]},
 {img:'vase_1',miss:'尺寸',v:'高 23.0 公分',f:[['品名','洋彩開光十八羅漢膽瓶'],['年代','清乾隆'],['尺寸',''],['編號','故瓷017952']]}];
const A5={t:'說明牌解碼',m:5,n:['先點大說明牌的每一欄，問學生：這一欄在回答什麼問題？','挑戰：五張說明牌各缺一欄，把正確的紙條拖回去。有一張紙條是多的。','提醒：看展先看作品，再看說明牌。'],d(el){const L=later();let ph=0,seen=new Set,cur=null,done=new Set,sel=null,wrong=0;
 const chips=shuf([...PL.map(p=>p.v),'非常漂亮']);
 const draw=(msg='')=>{if(!ph)el.innerHTML=`${H('說明牌解碼','說明牌每一欄，都在回答一個問題。點點看！')}<div class="grow"><div class="l1-zpic">${fitp('en_pao',887,1300)}</div><div class="l1-plate">${FIELDS.map((f,i)=>`<button class="${cur===i?'on':''}" data-i="${i}"><small>${f[0]}</small><b>${f[1]}</b><em>${seen.has(i)?'✓':'？'}</em></button>`).join('')}</div><div class="l1-explain">${cur==null?`<p class="l1-hint">點左邊任何一欄</p>`:`<div class="card"><small>${FIELDS[cur][0]}回答</small><h2>${FIELDS[cur][2]}</h2><p>${FIELDS[cur][3]}</p></div>`}<p class="say">解開 ${seen.size}／6 欄</p><button class="bt g" data-a="go">${seen.size<6?'直接挑戰':'太好了，開始挑戰！'}</button></div></div>`;
  else el.innerHTML=`${H('補上缺的那一欄',done.size<5?'把下面的紙條拖到「？」上。':'五張說明牌都修好了！')}<div class="l1-pls">${PL.map((p,i)=>`<div class="l1-pc ${done.has(i)?'done':''}"><img src="${pic(p.img)}" alt="">${p.f.map(([k,v])=>v?`<div><small>${k}</small><b>${v}</b></div>`:done.has(i)?`<div class="ok"><small>${k}　✓</small><b>${p.v}</b></div>`:`<button class="l1-blank" data-drop="${i}"><small>${k}</small><b>？</b></button>`).join('')}</div>`).join('')}</div><p class="say">${msg}</p><div class="tray" style="min-height:11rem">${done.size<5?chips.filter(c=>!PL.some((p,i)=>done.has(i)&&p.v===c)).map(c=>`<button class="chip ${sel===c?'sel':''}" data-drag="${c}">${c}</button>`).join(''):`<h2>${wrong?`完成！答錯 ${wrong} 次`:'完美，一次都沒錯！'}</h2><button class="bt g" data-a="re">再玩一次</button><button class="bt l" data-a="back">回大說明牌</button>`}</div>`};
 const put=(v,i)=>{if(PL[i].v===v){done.add(+i);sel=null;draw(`✓ 「${v}」是${PL[i].miss}`)}else{wrong++;sel=null;draw(v==='非常漂亮'?'✗ 「非常漂亮」是感想，不是說明牌的欄位。':`✗ 這格缺的是「${PL[i].miss}」，再想想。`);bad($(`[data-drop="${i}"]`,el))}};
 dragger(el,{drop(v,to){if(to!=null)put(v,to)},tap(b){const d=b.dataset;if(d.drag!=null){sel=sel===d.drag?null:d.drag;$$('.chip',el).forEach(c=>c.classList.toggle('sel',c.dataset.drag===sel))}else if(d.drop!=null){if(sel)put(sel,d.drop);else $('.say',el).textContent='先點下面的紙條，再點「？」。'}else if(d.i!=null){cur=+d.i;seen.add(cur);draw()}else if(d.a==='go'){ph=1;draw()}else if(d.a==='re'){done=new Set;sel=null;wrong=0;draw()}else if(d.a==='back'){ph=0;draw()}}});
 draw();return()=>{L.clear();$$('.ghost').forEach(g=>g.remove())}}};

// ── 6 朝代排排站 ──
const ERA=[['新石器','約 1 萬～4 千年前'],['商周','約前1600～前256'],['漢唐','前202～907'],['宋','960～1279'],['元明','1271～1644'],['清','1644～1911']];
const TL=[
 {n:'玉琮（示意）',e:0,y:'新石器時代　良渚文化',h:'外面方、裡面圓的玉器，比文字記載的朝代還早。',w:'埃及人蓋起吉薩的大金字塔。'},
 {n:'嬰祖丁鼎',img:'ext_ding',e:1,y:'商晚期到西周早期',h:'三隻腳的青銅大鼎，高 85.5 公分。',w:'埃及有位很有名的法老：拉美西斯二世。'},
 {n:'曹全碑 拓本',img:'en_caoquan',e:2,y:'東漢（185 年立碑）',h:'隸書。這塊碑是東漢立的。',w:'地中海周圍是羅馬帝國的天下。'},
 {n:'九成宮醴泉銘',img:'en_jiucheng',e:2,y:'唐（632 年）',h:'歐陽詢的楷書，唐太宗的時代。',w:'穆罕默德在這一年過世，伊斯蘭教快速傳開。'},
 {n:'黃州寒食帖',img:'hanshi',e:3,y:'宋（蘇軾）',h:'作者是蘇軾，也就是蘇東坡。',w:'幾十年前，諾曼人剛征服英格蘭（1066 年）。'},
 {n:'剔紅方盒',img:'box_1',e:4,y:'明（16–17世紀）',h:'一層層上紅漆再雕刻，明代的作品。',w:'歐洲進入大航海時代，船隊繞了地球一圈。'},
 {n:'十八羅漢膽瓶',img:'vase_1',e:5,y:'清乾隆十年（1745）',h:'乾隆皇帝時做的彩色瓷瓶。',w:'德國音樂家巴哈還在作曲。'},
 {n:'瑞麅圖',img:'en_pao',e:5,y:'清乾隆十六年（1751）',h:'郎世寧是清代宮廷的畫家。',w:'法國《百科全書》第一冊出版。'}];
const cong=svg('<path d="M26 18h48v68H26z" fill="#9fb59a" stroke="#4d6650"/><ellipse cx="50" cy="18" rx="17" ry="7" fill="#33463a" stroke="#4d6650"/><path d="M26 36h48M26 46h48M26 62h48M26 72h48" stroke="#4d6650" stroke-width="3"/><circle cx="35" cy="41" r="2.5"/><circle cx="45" cy="41" r="2.5"/><circle cx="35" cy="67" r="2.5"/><circle cx="45" cy="67" r="2.5"/><path d="M50 18v68" stroke="#4d6650" stroke-width="3"/>');
const thumb=c=>c.img?`<img src="${pic(c.img)}" alt="">`:cong;
const A6={t:'朝代排排站',m:8,n:['八件輪流放。放錯會出現提示，不扣分。','每放對一件，念一次「同一時間，世界上……」。','收尾：哪兩件距離最遠？大約差幾年？（玉琮和瑞麅差四千年左右。）'],d(el){let done,sel,order,info,wrong;
 const reset=()=>{done=new Set;sel=null;info=null;wrong=0;order=shuf(TL.map((_,i)=>i));draw()};
 const draw=(msg)=>{el.innerHTML=`${H('朝代排排站','把文物拖到時間線上。越左邊越古老。')}<div class="l1-tl">${ERA.map(([n,y],e)=>`<button class="l1-era" data-drop="${e}"><h2>${n}</h2><small>${y}</small><span>${TL.map((c,i)=>c.e===e&&done.has(i)?`<i data-see="${i}" class="${info===i?'on':''}">${thumb(c)}<em>${c.n}</em></i>`:'').join('')}</span></button>`).join('')}</div>
 <div class="l1-world">${msg?`<p>${msg}</p>`:info!=null?`<p><b>✓ ${TL[info].n}</b>　${TL[info].y}</p><p>同一個時代，世界上：<mark>${TL[info].w}</mark></p>`:'<p>放對了，這裡會告訴你同一時間世界上發生什麼事。</p>'}</div>
 <div class="l1-deck">${done.size<8?order.filter(i=>!done.has(i)).map(i=>`<button class="l1-tc ${sel===i?'sel':''}" data-drag="${i}">${thumb(TL[i])}<span>${TL[i].n}</span></button>`).join(''):`<h2>八件都排好了！${wrong?`放錯 ${wrong} 次`:'一次都沒錯！'}</h2><button class="bt g" data-a="re">再排一次</button>`}</div>`};
 const put=(i,e)=>{i=+i;if(done.has(i))return;if(TL[i].e===+e){done.add(i);info=i;sel=null;draw()}else{wrong++;sel=null;draw(`✗ 再想想。提示：${TL[i].h}`);bad($(`[data-drop="${e}"]`,el))}};
 dragger(el,{drop(i,to){if(to!=null)put(i,to)},tap(b){const d=b.dataset;if(d.drag!=null){sel=sel===+d.drag?null:+d.drag;$$('.l1-tc',el).forEach(c=>c.classList.toggle('sel',+c.dataset.drag===sel))}else if(d.drop!=null){if(sel!=null)put(sel,d.drop);else{const c=TL.map((c,i)=>i).filter(i=>done.has(i)&&TL[i].e===+d.drop);if(c.length){info=c[(c.indexOf(info)+1)%c.length];draw()}}}else if(d.a==='re')reset()}});
 reset();return()=>$$('.ghost').forEach(g=>g.remove())}};

// ── 7 文物醫生（加選） ──
const art=(body,sick)=>`<svg viewBox="0 0 400 300" class="l1-pt" aria-label="示意圖">${body}<g class="sick">${sick}</g><text x="392" y="292" text-anchor="end">示意圖</text></svg>`;
const DOC=[
 {n:'絲絹花鳥畫',s:'褪色',at:[268,150],cause:['被蟲咬掉了','光照太強、太久','放得太冷'],a:1,rx:[['用彩色筆把顏色補回去','新顏料會傷害原作，而且很難去掉。'],['調暗燈光，展一陣子就收起來休息','光的傷害救不回來，只能減少再受傷。'],['打更亮的燈，看得清楚','越亮，顏色掉得越快。']],r:1,
  art:art('<rect x="70" y="14" width="260" height="262" rx="6" fill="#d9c49a"/><rect x="92" y="34" width="216" height="222" fill="#efe1bd"/><path d="M110 236C160 190 170 150 240 118M170 178C150 160 140 140 142 122M205 140C225 160 252 168 282 166" stroke="#6b4a2b" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#c8452f"><circle cx="142" cy="112" r="17"/><circle cx="122" cy="132" r="12"/><circle cx="240" cy="108" r="15"/></g><g fill="#3f7d52"><ellipse cx="170" cy="196" rx="22" ry="10" transform="rotate(30 170 196)"/><ellipse cx="128" cy="210" rx="24" ry="11" transform="rotate(-30 128 210)"/></g><path d="M196 76q22-24 46-4q-20 4-24 18q-8-12-22-14zM236 74l18-8-10 16z" fill="#2f5f9e"/>','<path d="M200 36H306V254H214C190 200 250 170 200 130S216 70 200 36z" fill="#efe6cf" opacity=".86"/>')},
 {n:'青銅鼎',s:'生鏽',at:[152,150],cause:['空氣太潮濕','燈光太暗','太多人看它'],a:0,rx:[['用水和刷子用力刷乾淨','水讓它鏽得更快，刷子會刮掉表面。'],['用砂紙磨到發亮','磨掉的是原來的表面和紋飾。'],['放進乾燥的展櫃，請修復師處理','控制濕度，鏽才不會一直長。']],r:2,
  art:art('<g fill="#6f7f63" stroke="#38452f" stroke-width="6" stroke-linejoin="round"><path d="M118 94V52h28v42M254 94V52h28v42"/><path d="M132 190l-14 88h30l14-78M268 190l14 88h-30l-14-78M188 210v68h24v-68"/><path d="M100 94h200c4 76-34 126-100 126S96 170 100 94z"/><rect x="92" y="88" width="216" height="22" rx="7"/></g><path d="M112 134h176" stroke="#b8c2a4" stroke-width="6"/><path d="M130 122c22-14 22 30 44 12M270 122c-22-14-22 30-44 12M200 114v40" stroke="#b8c2a4" stroke-width="5" fill="none"/>','<g fill="#4fc7ab"><path d="M128 138q26-18 40 4q22 6 8 24q-4 22-30 12q-30 4-22-18q-10-14 4-22z"/><circle cx="250" cy="180" r="14"/><circle cx="268" cy="168" r="9"/><circle cx="228" cy="100" r="11"/><circle cx="130" cy="240" r="10"/></g><g fill="#d5f5ea"><circle cx="146" cy="152" r="5"/><circle cx="254" cy="177" r="4"/></g>')},
 {n:'線裝古書',s:'蟲蛀',at:[258,128],cause:['紙是蛀蟲愛吃的食物','太常翻開','放在陰涼的地方'],a:0,rx:[['噴家裡的殺蟲劑','藥劑會弄髒紙張，留下傷害。'],['攤開在大太陽下曬一整天','強光和高溫會讓紙變黃變脆。'],['用低氧或冷凍方式除蟲，之後定期檢查','博物館常用不傷文物的方法除蟲。']],r:2,
  art:art('<g stroke="#5a3d22" stroke-width="4" stroke-linejoin="round"><path d="M92 40h220v228H92z" fill="#e9dcb8"/><path d="M76 26h220v228H76z" fill="#2f4f6f"/><path d="M108 26v228" stroke="#e9dcb8"/><path d="M76 66h32M76 110h32M76 160h32M76 212h32" stroke="#e9dcb8"/></g><rect x="134" y="46" width="42" height="130" fill="#f3ead0"/><path d="M155 62v96M145 76h20M145 108h20M145 140h20" stroke="#3a2a18" stroke-width="5"/>','<g fill="#e9dcb8" stroke="#1a2b3d" stroke-width="3"><path d="M244 108q14-14 24 2q20 2 10 20q4 20-18 14q-20 10-20-10q-12-14 4-26z"/><circle cx="222" cy="196" r="10"/><circle cx="240" cy="214" r="7"/><circle cx="212" cy="218" r="5"/><path d="M296 176q-26 10-8 26q-14 18 8 24z"/></g><g transform="translate(252 160) rotate(30)" fill="#c9b48a" stroke="#4a3520" stroke-width="2"><ellipse rx="20" ry="8"/><path d="M-20 0l-14-8M-20 0l-14 8M20-2l12-10M20 2l12 8"/></g>')},
 {n:'木雕神像',s:'裂開',at:[206,150],cause:['濕度忽高忽低，木頭一脹一縮','看的人太安靜','燈光是黃色的'],a:0,rx:[['用強力膠黏起來','強力膠很難清掉，以後無法再修。'],['讓溫度和濕度穩定，請修復師處理','環境穩定，裂縫才不會越來越大。'],['用吹風機吹乾','快速變乾會讓木頭裂得更厲害。']],r:1,
  art:art('<g stroke="#4a2c14" stroke-width="6" stroke-linejoin="round"><path d="M108 268h184v-28H108z" fill="#5a3520"/><path d="M130 240c-8-66 14-100 40-112h60c26 12 48 46 40 112z" fill="#b8743a"/><circle cx="200" cy="92" r="52" fill="#d09052"/><path d="M148 74c2-56 102-56 104 0c-30-18-74-18-104 0z" fill="#8a2f22"/></g><path d="M176 92q8-8 16 0M208 92q8-8 16 0M184 116q16 12 32 0" stroke="#4a2c14" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M160 200q40 22 80 0M168 140l32 40 32-40" stroke="#f1c27a" stroke-width="6" fill="none"/>','<path d="M212 46l-12 30 10 22-8 30 14 26-18 34 8 26-10 26" stroke="#1d0f05" stroke-width="8" fill="none" stroke-linejoin="round"/>')},
 {n:'紙本山水畫',s:'發霉',at:[150,205],cause:['太乾燥','又濕又不通風','被風吹太久'],a:1,rx:[['用濕抹布擦乾淨','水會讓紙破掉，黴菌還會擴散。'],['裝進塑膠袋密封起來','濕氣被關住，黴菌長得更快。'],['先隔離、除濕，再請修復師清理','隔離可以避免傳給其他文物。']],r:2,
  art:art('<rect x="100" y="8" width="200" height="276" fill="#c9b792"/><rect x="118" y="34" width="164" height="224" fill="#f4ecd8"/><path d="M122 180l46-76 26 38 24-56 60 98" stroke="#3d4a46" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M122 214q40-14 80 0t78 0M140 236q40-10 70 0" stroke="#7b8f94" stroke-width="5" fill="none"/><circle cx="248" cy="66" r="14" fill="#c8452f"/><rect x="90" y="280" width="220" height="12" rx="6" fill="#5a3520"/>','<g fill="#5f6b3c" opacity=".85"><circle cx="146" cy="202" r="20"/><circle cx="170" cy="222" r="12"/><circle cx="134" cy="234" r="9"/><circle cx="238" cy="132" r="11"/><circle cx="254" cy="146" r="6"/><circle cx="160" cy="62" r="8"/></g><g fill="#c9d0a8"><circle cx="142" cy="198" r="7"/><circle cx="168" cy="220" r="4"/></g>')}];
const A7={t:'文物醫生',m:6,x:1,n:['分組當醫生：找病灶、判斷病因、開處方。','開錯處方會說明後果，請學生先猜會發生什麼事。','重點：文物保護最重要的是「預防」，控制光線、溫濕度和蟲害。圖是示意。'],d(el){const L=later();let p=0,step=0,msg='',out=new Set,err=0,tried=new Set;
 const open=i=>{p=i;step=out.has(i)?3:0;msg='';tried=new Set;draw()};
 const draw=()=>{const c=DOC[p],all=out.size===5;el.innerHTML=`${H('文物醫生','五位病人在候診。找病灶 → 查病因 → 開處方。')}<div class="l1-wait">${DOC.map((x,i)=>`<button class="bt ${i===p?'g':'l'}" data-p="${i}">${out.has(i)?'✓ ':''}${x.n}<small>${x.s}</small></button>`).join('')}</div><div class="grow"><div class="l1-bed ${step>=3?'healed':''}">${c.art}<div class="l1-hp"><span>健康度</span><i><b style="width:${[20,45,70,100][step]}%"></b></i></div></div><div class="card l1-chart">${
  step===0?`<h2>① 找病灶</h2><p>病人說：「我覺得我<mark>${c.s}</mark>了。」</p><p>醫生，請點出圖上生病的地方。</p>`:
  step===1?`<h2>② 查病因</h2><p>為什麼會${c.s}？</p>${c.cause.map((o,k)=>`<button class="bt ${tried.has(k)?'no':''}" data-c="${k}">${tried.has(k)?'✗ ':''}${o}</button>`).join('')}`:
  step===2?`<h2>③ 開處方</h2>${c.rx.map((o,k)=>`<button class="bt ${tried.has(k)?'no':''}" data-r="${k}">${tried.has(k)?'✗ ':''}${o[0]}</button>`).join('')}`:
  `<div class="l1-stamp">出院</div><h2>${c.n}　出院了！</h2><p>${c.rx[c.r][1]}</p>${all?`<p><mark>五位全部出院！${err?`誤診 ${err} 次。`:'零誤診，神醫！'}</mark></p><button class="bt g" data-a="re">重新看診</button>`:`<button class="bt g" data-a="next">下一位病人</button>`}`}<p class="say">${msg}</p></div></div>`};
 el.onclick=e=>{const b=e.target.closest('button'),c=DOC[p];if(b){const d=b.dataset;if(d.p!=null)return open(+d.p);if(d.a==='next')return open([1,2,3,4,5].map(k=>(p+k)%5).find(k=>!out.has(k)));if(d.a==='re'){out=new Set;err=0;return open(0)}
    if(d.c!=null){if(+d.c===c.a){step=2;tried=new Set;msg='✓ 病因找到了！'}else{tried.add(+d.c);err++;msg='✗ 不是這個原因。'}}else if(d.r!=null){if(+d.r===c.r){step=3;out.add(p);msg=''}else{tried.add(+d.r);err++;msg='✗ '+c.rx[+d.r][1]}}return draw()}
  const s=e.target.closest('.l1-pt');if(!s||step)return;const q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const z=q.matrixTransform(s.getScreenCTM().inverse());if(Math.hypot(z.x-c.at[0],z.y-c.at[1])<75){step=1;msg=`✓ 就是這裡，${c.s}了。`;draw()}else{$('.say',el).textContent='✗ 這裡很健康，換個地方。';bad(s)}};
 draw();return L.clear}};

// ── 8 說一句就好（加選） ──
const LINES=['我看到＿＿，所以我覺得它＿＿。','這件最特別的地方是＿＿，因為＿＿。','如果我能問它一個問題，我想問＿＿。','它讓我想到＿＿，因為它們都＿＿。','我想幫它取名叫「＿＿」，理由是＿＿。','如果它會說話，它會說：「＿＿」。','請看它的＿＿，這裡很＿＿。'];
const A8={t:'說一句就好',m:5,x:1,n:['抽籤決定誰來說。只要說一句，不怕錯。','倒數 30 秒。說得出「看到什麼」就很棒。','聽的人可以回一句：「我也看到……」。'],d(el){const L=later();let it=null,ln=null,left=30,run=false,spin=false,said=0;
 const items=D.items;
 const draw=()=>{const x=it!=null&&items[it];el.innerHTML=`${H('說一句就好','抽一件、抽一句，30 秒說給大家聽。')}<div class="grow"><div class="l1-slot">${x?`<img src="${pic(x.im[0].f)}" alt="${x.t}"><h2>${spin?'……':x.t}</h2>`:`<p class="l1-q1">？</p>`}</div><div class="col f1" style="justify-content:center;gap:2.4rem"><div class="card l1-line">${ln==null?'按「抽一下」開始':LINES[ln].replace('，','，<br>').replace(/＿＿/g,'<u></u>')}</div><div class="row" style="flex-wrap:nowrap"><div class="l1-ring" style="--p:${left/30}"><b>${left}</b></div><div class="col" style="gap:1.4rem"><button class="bt g" data-a="roll">抽一下</button><button class="bt" data-a="time" ${it==null||spin||run?'disabled':''}>開始 30 秒</button><button class="bt l" data-a="line" ${ln==null||spin?'disabled':''}>只換句型</button></div></div><p class="say">${left===0?'時間到！掌聲鼓勵！':said?`今天已經有 ${said} 次發表`:''}</p></div></div>`};
 const stop=()=>{L.clear();run=false;spin=false};
 el.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;if(a==='roll'){stop();left=30;const next=()=>{let k;do k=Math.floor(Math.random()*items.length);while(k===it);it=k;ln=Math.floor(Math.random()*LINES.length)};if(calm()){next();return draw()}spin=true;let n=0;const id=L.every(()=>{next();if(++n>10){clearInterval(id);spin=false}draw()},90)}
  else if(a==='line'){ln=(ln+1)%LINES.length;draw()}else if(a==='time'){stop();run=true;left=30;draw();const id=L.every(()=>{left--;if(left<=0){clearInterval(id);run=false;said++;draw();return}const r=$('.l1-ring',el);r.style.setProperty('--p',left/30);r.firstChild.textContent=left},1000)}};
 draw();return stop}};

LES[1]={wall:'#1c3f63',deep:'#0d2239',home:'en_hero',homePos:'65% 50%',
cover:{h:'進館<br>怎麼看文物',p:'同樣看一件寶物，為什麼有人看得出一大堆故事？',img:'en_hero',pos:'68% 50%',alt:'空中看故宮南院',n:['開場問：你上次去博物館，記得哪一件東西？','按右下角「下一頁」開始，也可以用簡報筆。']},
items:D.items,quiz:D.quiz,acts:[A1,A2,A3,A4,A5,A6,A7,A8]};
}

;
/* ch/d2.js */
// 第 2 節　穿越喜瑪拉雅（南院 S101，115/10/8～116/4/6）
// 來源、授權、存疑處見 notes/d2.md
window.D2={
items:[
{t:'綠度母',d:'12 世紀・西藏唐卡・高 122 公分',pos:'50% 32%',src:'華特斯藝術博物館 F.112（CC0）・福特夫婦收藏',
im:[
{f:'hm_tara',w:839,h:1300,c:'〈綠度母〉全圖，約 1160～1180 年代',s:[
{x:50,y:32,t:'綠色的臉',n:'皮膚是深綠色，這就是綠度母。'},
{x:30,y:70,t:'放下的腳',n:'右腳伸下來，像隨時要起身救人。'},
{x:63,y:39,t:'拿花的手',n:'左手舉起，拿著花莖。'},
{x:9,y:37,t:'兩側小度母',n:'左右各四位，合起來救八種災難。'},
{x:50,y:9,t:'最上排',n:'最上面一排坐著佛。'},
{x:60,y:92,t:'最下排',n:'下面一排有好幾隻手的神。'}]},
{f:'hm_tara_c',w:578,h:990,c:'中央：度母、脅侍和蓮花座'},
{f:'hm_tara_r',w:676,h:990,c:'右側：小度母和脅侍'},
{f:'hm_tara_t',w:744,h:990,c:'右上角：佛龕一格一格，像山洞'},
{f:'hm_tara_b',w:950,h:708,c:'下排：好幾隻手，拿著劍和弓'}],
x:[['找找看，畫面裡有幾個「小房間」？','中間最大的那位，一腳盤著，一腳放下。'],['為什麼中間的人畫得特別大？','如果只能放下一隻腳，你覺得她想做什麼？'],['度母被看成觀音慈悲的化身。','媒體叫它「西藏唐卡的蒙娜麗莎」。']]},

{t:'吉爾吉特佛陀',d:'7 世紀・黃銅・高 29 公分',pos:'50% 45%',src:'國立故宮博物院 購銅000227',
im:[
{f:'hm_kash_seat',w:736,h:862,c:'黃銅佛坐像，7 世紀',s:[
{x:48,y:25,t:'肉髻',n:'頭頂鼓起一塊，上面是一圈圈螺髮。'},
{x:48,y:33,t:'亮亮的眼睛',n:'眼睛嵌了銀，看起來特別有神。'},
{x:47,y:51,t:'說法手印',n:'兩手放在胸前，表示正在講道理。'},
{x:58,y:56,t:'細密衣紋',n:'衣服很貼身，摺線一條一條。'},
{x:33,y:86,t:'獅子座',n:'底座有獅子撐著。'},
{x:28,y:97,t:'銘文',n:'底座刻了字，寫下是誰供養的。'}]},
{f:'hm_kash_base',w:1190,h:610,c:'底座：獅子、供養人和刻字',s:[
{x:27,y:45,t:'獅子',n:'左右各一隻，回頭看著你。'},
{x:57,y:80,t:'小獅頭',n:'正中間還藏著一顆小獅頭。'},
{x:6,y:65,t:'供養人',n:'出錢造像的人，跪在旁邊。'},
{x:19,y:91,t:'刻字',n:'這行字幫學者查出年代。'}]}],
x:[['佛的手放在哪裡？','底座上除了獅子，還有誰？'],['為什麼出錢的人要把自己做上去？','一行刻字，可以告訴後人什麼？'],['它來自古代的勃律，以吉爾吉特一帶為中心。','刻字記下：一位司庫的兒子和家人一起供養。']]},

{t:'南天王',d:'15 世紀・銅鎏金・高 67.8 公分',pos:'50% 18%',src:'國立故宮博物院 購銅000112',
im:[
{f:'hm_nantian',w:590,h:984,c:'青銅鎏金南天王立像，15 世紀',s:[
{x:42,y:10,t:'寶冠',n:'高高的冠上鑲滿小石頭。'},
{x:44,y:20,t:'圓睜大眼',n:'天王是守護者，眼睛瞪得很大。'},
{x:46,y:39,t:'鑲嵌寶石',n:'盔甲上嵌著青金石和綠松石。'},
{x:65,y:43,t:'手中寶物',n:'手裡握著一顆圓圓的寶物。'},
{x:82,y:35,t:'飛起的飄帶',n:'薄銅片打出飄帶，像被風吹起。'},
{x:58,y:78,t:'戰靴',n:'穿著靴子站得穩穩的。'}]},
{f:'hm_nantian_d',w:738,h:745,c:'近看：臉和盔甲',s:[
{x:43,y:31,t:'金色的臉',n:'表面鍍了金。'},
{x:37,y:66,t:'圓形花飾',n:'綠色和藍色的石頭圍成一圈。'},
{x:49,y:75,t:'藍色石塊',n:'胸口中間是一大塊藍色石頭。'}]}],
x:[['他身上有哪些顏色？','他的表情像生氣，還是像小孩？'],['守護神為什麼要穿盔甲？','缺掉的地方，你猜原本有什麼？'],['故宮認為這是西藏製作的作品。','尼泊爾工匠的手藝，加上明初宮廷的味道。']]},

{t:'杜爾迦降魔牛',d:'9～10 世紀・北印度石雕・高 76 公分',pos:'50% 35%',ext:'外館延伸',src:'克利夫蘭美術館 1982.45（CC0）',
im:[
{f:'hm_durga',w:843,h:1147,c:'杜爾迦砍殺水牛魔（展場展出的是故宮另一件孟加拉造像）',s:[
{x:44,y:29,t:'平靜的臉',n:'打得很激烈，她的臉卻很鎮定。'},
{x:50,y:11,t:'背光',n:'頭後面的石板，像一圈光。'},
{x:56,y:51,t:'用力的雙手',n:'兩手往下壓住惡魔。'},
{x:72,y:58,t:'現形的惡魔',n:'水牛魔被逼出人的樣子。'},
{x:46,y:83,t:'沒有頭的牛',n:'牛頭已被砍下，只剩身體。'}]}],
x:[['找出女神、人形惡魔和水牛。','她的臉和她的動作，哪裡不一樣？'],['雕刻家為什麼停在這一秒？','下一秒會發生什麼事？'],['水牛魔大鬧天地，杜爾迦出手收服他。','她砍下牛頭，惡魔從脖子裡現形，再被打敗。']]},

{t:'曼荼羅',d:'約 1375 年・西藏中部・布上彩繪',pos:'50% 50%',ext:'外館延伸',src:'克利夫蘭美術館 1993.4（CC0）',
im:[
{f:'hm_mandala',w:1019,h:1168,c:'無我佛母二十三尊曼荼羅（從上往下看的宮殿）',s:[
{x:50,y:49,t:'中央主尊',n:'藍色、跳舞的無我佛母住在中心。'},
{x:50,y:32,t:'宮殿大門',n:'四邊各一扇門，形狀像丁字。'},
{x:38,y:45,t:'方形宮牆',n:'宮殿分成不同顏色的區塊。'},
{x:18,y:47,t:'圓圈護欄',n:'一圈圈花紋，把宮殿圍起來。'},
{x:7,y:52,t:'八大寒林',n:'外圈畫墳場，提醒人別怕死亡。'}]}],
x:[['從最外面往中心走，經過幾層？','圓形裡有方形，方形裡又有圓形。'],['把它立起來看，它像地圖還是像房子？','如果你設計自己的壇城，中心放什麼？'],['曼荼羅是佛住的宮殿平面圖。','修行的人在心裡從門走進去，一步步到中央。']]},

{t:'阿彌陀佛唐卡',d:'13 世紀・西藏唐卡・80×54 公分',pos:'50% 25%',ext:'院藏延伸',src:'國立故宮博物院 購畫000129',
im:[
{f:'hm_amitabha',w:638,h:941,c:'西藏十三世紀阿彌陀佛唐卡',s:[
{x:51,y:20,t:'戴寶冠',n:'這尊佛戴著冠、掛著首飾。'},
{x:51,y:55,t:'禪定手印',n:'兩手疊在腿上，表示專心靜坐。'},
{x:13,y:43,t:'兩旁脅侍',n:'左右各站一位菩薩，一白一黃。'},
{x:93,y:74,t:'孔雀',n:'蓮花座兩邊藏著孔雀。'},
{x:51,y:89,t:'下排五尊',n:'五尊五種顏色，都有好幾隻手。'}]}],
x:[['畫面左右幾乎對稱，找找不一樣的地方。','數一數下排有幾種顏色。'],['為什麼中間的佛畫這麼大？','捲起來帶著走的畫，有什麼好處？'],['阿彌陀佛也叫無量壽佛、無量光佛。','唐卡畫在布上，可以捲起來帶著走。']]},

{t:'喀什米爾佛立像',d:'8～9 世紀・黃銅・高 23.7 公分',pos:'50% 35%',src:'國立故宮博物院 贈銅000057',
im:[
{f:'hm_kash_stand',w:654,h:984,c:'黃銅佛立像，8～9 世紀',s:[
{x:49,y:22,t:'髮髻寶珠',n:'頭頂的肉髻上有一顆寶珠。'},
{x:49,y:30,t:'銀眼',n:'眼睛嵌銀，嘴唇嵌紅銅。'},
{x:66,y:37,t:'舉起的手',n:'一手舉起，捏著衣角。'},
{x:39,y:56,t:'垂下的手',n:'一手垂下張開，表示給予。'},
{x:49,y:49,t:'薄薄的衣服',n:'衣服貼著身體，像濕了一樣。'},
{x:52,y:83,t:'木頭蓮座',n:'這個木座是後來才配的。'}]}],
x:[['兩隻手各在做什麼？','衣服很薄，你從哪裡看出他有穿衣服？'],['這麼小的佛像，適合放在哪裡？','小佛像怎麼翻山越嶺？'],['喀什米爾是當時很重要的佛教中心。','工匠用銀和紅銅，讓臉活起來。']]}
],

quiz:[
{p:100,q:'〈綠度母〉的皮膚主要是什麼顏色？',o:['綠色','藍色','白色'],a:0,e:'名字就告訴你了，她是綠色的度母。'},
{p:100,q:'唐卡是什麼？',o:['刻在石頭上的佛像','可以捲起來的布上佛畫','燒出來的陶瓷佛像'],a:1,e:'唐卡畫在布上，捲起來就能帶著走。'},
{p:100,q:'曼荼羅又叫什麼？',o:['佛塔','經幡','壇城'],a:2,e:'曼荼羅就是壇城，是佛住的宮殿圖。'},
{p:100,q:'杜爾迦打敗的是哪一種惡魔？',o:['水牛魔','大蛇魔','獅子魔'],a:0,e:'故事裡的惡魔化身成一頭水牛。'},
{p:100,q:'吉爾吉特佛陀的底座上，有什麼動物？',o:['大象','獅子','孔雀'],a:1,e:'左右各一隻獅子，中間還有一顆小獅頭。'},
{p:200,q:'故宮南天王盔甲上，嵌了哪兩種石頭？',o:['紅寶石和鑽石','翡翠和瑪瑙','青金石和綠松石'],a:2,e:'藍的是青金石，藍綠的是綠松石。'},
{p:200,q:'工匠阿尼哥是哪裡人？',o:['尼泊爾','喀什米爾','蒙古'],a:0,e:'他是尼泊爾加德滿都谷地的紐瓦爾人。'},
{p:200,q:'這次特展的作品，年代大約是？',o:['1 到 5 世紀','6 到 19 世紀','全部是清代'],a:1,e:'展品跨越一千多年。'},
{p:200,q:'畫唐卡的佛像時，「開眼」通常在什麼時候？',o:['打底之前','起稿的時候','快完成的時候'],a:2,e:'眼睛留到最後畫，像讓佛像醒過來。'},
{p:200,q:'下面哪一個不是度母救護的「八難」？',o:['地震','獅子','盜賊'],a:0,e:'八難是獅、象、火、蛇、賊、牢獄、水、鬼。'},
{p:300,q:'阿尼哥在元大都主持建造了哪一座建築？',o:['布達拉宮','妙應寺白塔','天壇'],a:1,e:'北京的妙應寺白塔在 1279 年完成。'},
{p:300,q:'西藏佛教中斷後又興起，這段時期叫什麼？',o:['前弘期','中興期','後弘期'],a:2,e:'約從 10 世紀末起，稱為後弘期。'},
{p:300,q:'西藏的曼荼羅，下方通常代表哪個方向？',o:['東方','西方','北方'],a:0,e:'東方畫在下面，和我們看地圖不一樣。'},
{p:300,q:'五方配色裡，西方蓮花部是什麼顏色？',o:['黃色','紅色','綠色'],a:1,e:'西方是紅色，代表的佛是阿彌陀佛。'},
{p:300,q:'吉爾吉特佛陀的兩手在胸前，表示什麼？',o:['睡覺休息','拍手歡迎','說法講道'],a:2,e:'這叫說法印，也叫轉法輪印。'}
],

pics:{
tara:{f:'hm_tara',w:839,h:1300,
 // 八個小度母位置（左右各四，row 由上到下）。k=能從圖上認出的災難；null 表示看不清楚，不要硬配。
 fears:[
 {side:'L',row:1,x:9.5,y:23,k:null,unsure:true},
 {side:'L',row:2,x:9.5,y:36,k:null,unsure:true},
 {side:'L',row:3,x:9.5,y:50,k:null,unsure:true},
 {side:'L',row:4,x:9.5,y:64,k:null,unsure:true},
 {side:'R',row:1,x:90,y:23,k:null,unsure:true},
 {side:'R',row:2,x:90,y:36,k:null,unsure:true},
 {side:'R',row:3,x:90,y:50,k:'蛇',unsure:true,clue:{x:92,y:55,n:'龕下方有一條黑色像蛇的東西（推測）'}},
 {side:'R',row:4,x:90,y:63.5,k:null,unsure:true}],
 eight:[ // 華特斯館方說明的象徵，和位置無關
 {k:'獅子',m:'驕傲'},{k:'大象',m:'愚痴'},{k:'火',m:'瞋恨'},{k:'蛇',m:'嫉妒'},
 {k:'盜賊',m:'錯誤的想法'},{k:'牢獄',m:'貪心小氣'},{k:'水',m:'欲望'},{k:'鬼',m:'懷疑'}]},

compare:{
 note:'四尊年代、材質、佛名不完全相同，只比整體感覺。特徵是「看這四尊」，不代表該風格每一件都一樣。',
 seated:[
 {st:'喀什米爾',f:'hm_kash_seat',w:736,h:862,who:'佛坐像・7 世紀・黃銅',see:['衣紋一條一條很密','眼睛嵌銀','底座有獅子'],src:'故宮 購銅000227'},
 {st:'東北印度帕拉',f:'hm_pala',w:752,h:973,who:'釋迦牟尼與供養人・10～11 世紀・石雕',see:['深色石頭磨得很亮','背後有寶座和華麗光圈','左下有跪拜的人'],src:'華特斯 25.263（CC0）',ext:'外館延伸'},
 {st:'尼泊爾紐瓦爾',f:'hm_nepal_seat',w:748,h:973,who:'寶生佛・10～11 世紀・銅鎏金',see:['全身鍍金','衣服薄到幾乎沒有摺痕','身體圓潤柔和'],src:'華特斯 54.3092（CC0）',ext:'外館延伸'},
 {st:'西藏',f:'hm_tibet',w:769,h:973,who:'戴冠佛・11～12 世紀・銅',see:['戴高高的寶冠','大耳環垂到肩上','斜披的衣邊像一串珠子'],src:'華特斯 54.3082（CC0）',ext:'外館延伸'}],
 standing:[
 {st:'喀什米爾',f:'hm_kash_stand',w:654,h:984,who:'佛立像・8～9 世紀・黃銅',see:['肉髻有寶珠','衣紋一道道'],src:'故宮 贈銅000057'},
 {st:'尼泊爾紐瓦爾',f:'hm_nepal_stand',w:629,h:973,who:'釋迦牟尼・10 世紀・銅',see:['衣服光滑貼身','身體微微扭動'],src:'華特斯 F.192（CC0）'}]},

mandala:{f:'hm_mandala',w:1019,h:1168,
 layers:[{x:7,y:52,t:'寒林（墳場）圈'},{x:13,y:46,t:'彩色火焰圈'},{x:18,y:47,t:'圓形護欄'},{x:38,y:45,t:'方形宮殿'},{x:50,y:49,t:'中央主尊'}],
 gates:[{x:50,y:32},{x:69,y:49},{x:50,y:66},{x:31,y:49}],
 // 這張圖宮殿四區的顏色（目視）：中央藍，下（東）白，左（南）黃橙，上（西）紅，右（北）綠
 quads:[{dir:'東',pos:'下',color:'白',x:44,y:60},{dir:'南',pos:'左',color:'黃',x:38,y:45},{dir:'西',pos:'上',color:'紅',x:56,y:38},{dir:'北',pos:'右',color:'綠',x:63,y:53}]},

five:[ // 與《龍藏經》五部金翅鳥相同；不同經典的白、藍可能互換
 {dir:'中央',color:'白',hex:'#f4f0e6',bu:'佛部',sym:'法輪',buddha:'大日如來'},
 {dir:'東',color:'藍',hex:'#1f4e9b',bu:'金剛部',sym:'金剛杵',buddha:'阿閦佛'},
 {dir:'南',color:'黃',hex:'#e2b42c',bu:'寶部',sym:'寶珠',buddha:'寶生佛'},
 {dir:'西',color:'紅',hex:'#b8342a',bu:'蓮花部',sym:'蓮花',buddha:'阿彌陀佛'},
 {dir:'北',color:'綠',hex:'#2f7d4f',bu:'事業部',sym:'劍',buddha:'不空成就佛'}],

jinchi:{f:'jinchi',w:1140,h:320,pts:[
 {x:10.5,y:45,t:'黃・南',sym:'寶珠'},{x:30.5,y:45,t:'藍・東',sym:'金剛杵'},{x:50,y:45,t:'白・中央',sym:'法輪'},{x:69.5,y:45,t:'紅・西',sym:'蓮花'},{x:89,y:45,t:'綠・北',sym:'劍'}]},

durga:{f:'hm_durga',w:843,h:1147,pts:[{x:44,y:29,t:'杜爾迦'},{x:72,y:58,t:'水牛魔現形'},{x:46,y:83,t:'水牛身體'}]},

thangka:[
 {t:'繃布',n:'把棉布拉緊在木框上。'},
 {t:'打底',n:'塗上膠和白土，再磨到光滑。'},
 {t:'起稿',n:'先打格線，照比例畫出佛像。'},
 {t:'上色',n:'用礦物等顏料一層層塗。'},
 {t:'勾線描金',n:'細筆勾輪廓，再加金色。'},
 {t:'開眼',n:'最後畫眼睛。'},
 {t:'裝裱',n:'縫上織錦邊，就能捲起來。'}]
},

facts:{
exhibit:{name:'穿越喜瑪拉雅：從恆河到雪域的藝術行旅',room:'南院 S101',date:'115/10/8～116/4/6',count:'160 件（有媒體寫 165 件）',period:'6～19 世紀',
 units:['南亞的各方競秀','雪域的劫後再興','藝術的典範移轉','地緣新局的多元紛呈'],
 lenders:'魯賓喜瑪拉雅藝術博物館借展 42 件，另有華特斯、大都會、國立歷史博物館與私人收藏。'},
regions:[
 {n:'喀什米爾',where:'印度西北的山谷，影響到吉爾吉特一帶',f:['承接犍陀羅與笈多風格','衣紋、肌肉清楚','常用銀和紅銅鑲眼睛、嘴唇']},
 {n:'東北印度帕拉',where:'今印度比哈爾、孟加拉一帶',f:['身體柔軟','頭冠、背光、寶座很華麗','石雕和銅像都精細']},
 {n:'尼泊爾紐瓦爾',where:'加德滿都谷地',f:['銅鎏金、鑲寶石','繪畫常用濃紅色和捲草紋','工匠常受邀到西藏']},
 {n:'西藏',where:'喜瑪拉雅北邊的高原',f:['向印度、喀什米爾、尼泊爾學習','慢慢融合成自己的樣子','唐卡和祖師像很重要']}],
revival:[
 '9 世紀，西藏發生滅佛，寺院受到很大破壞。',
 '之後大約一百多年，常被叫做「黑暗時期」。',
 '10 世紀末到 11 世紀初，佛教重新傳入，稱為後弘期。',
 '老師傅和經典從喀什米爾、加德滿都谷地和印度來。',
 '印度高僧阿底峽 1042 年到西藏，1054 年在西藏過世。'],
aniko:[
 '阿尼哥（1244～1306）是尼泊爾的紐瓦爾工匠。',
 '1261 年，他大約 17 歲，帶工匠到西藏蓋黃金塔。',
 '之後八思巴把他送到忽必烈的宮廷。',
 '他在元朝管理工匠，主持設計北京妙應寺白塔。',
 '白塔在 1279 年完成，現在還看得到。'],
mandala:[
 '曼荼羅是從上往下看的佛宮殿平面圖。',
 '五方配五色、五部、五佛，是密教的分類方法。',
 '《龍藏經》的五部金翅鳥，就是照這套顏色畫的。',
 '不同經典配色會不同，例如中央和東方的白、藍互換。',
 '西藏曼荼羅通常把東方畫在下面。'],
durga:[
 '杜爾迦是印度教的戰鬥女神，是濕婆妻子帕爾瓦蒂的一個化身。',
 '水牛魔 Mahishasura 大鬧天地。',
 '杜爾迦砍下牛頭，惡魔從牛脖子現形。',
 '她用濕婆的三叉戟制住他，再用劍打敗他。',
 '她是印度教的神，不是佛教的。'],
tara:[
 '度母是觀音慈悲的化身，能救人脫離災難。',
 '這幅畫約 1160～1180 年代，高 122、寬 80 公分。',
 '背面題字和噶當派、熱振寺有關。',
 '研究認為上方小人物裡有阿底峽，傳說中度母是他的本尊。']
}
};

;
/* ch/l2.js */
// 第 2 節　穿越喜瑪拉雅
{const D=window.D2;const P=D.pics||{};
const NS='http://www.w3.org/2000/svg';
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const timers=()=>{const t=[],r=[];return{add:(f,ms)=>t.push(setTimeout(f,ms)),raf:f=>r.push(requestAnimationFrame(f)),clear:()=>{t.forEach(clearTimeout);r.forEach(cancelAnimationFrame);t.length=r.length=0}}};
const bad=e=>{if(!e)return;e.classList.remove('shake');void e.getBoundingClientRect();e.classList.add('shake')};
const unghost=()=>$$('.ghost').forEach(g=>g.remove());
let AC;
const tone=(freqs,len=.5,gap=.12,vol=.14)=>{try{AC=AC||new(window.AudioContext||webkitAudioContext)();AC.resume();freqs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*gap;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+len)})}catch{}};
const hush=()=>{try{AC?.suspend()}catch{}};
const svgPt=(svg,e)=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return[p.x,p.y]};
// 點選＋拖曳
function pair(el,{hit,btn}){let sel=null;const mark=()=>$$('[data-drag]',el).forEach(c=>c.classList.toggle('sel',c.dataset.drag===sel));
 dragger(el,{drop(k,to){sel=null;mark();if(to!=null)hit(k,to)},tap(b){const d=b.dataset;
  if(d.drag!=null){sel=sel===d.drag?null:d.drag;mark();return}
  if(d.drop!=null&&sel!=null){const k=sel;hit(k,d.drop);sel=$(`[data-drag="${k}"]`,el)&&!$(`[data-drag="${k}"]`,el).disabled?k:null;mark();return}
  btn?.(b)}})}

/* ───────── 1 山上的十字路口 ───────── */
// 佛像小圖（示意）：依地方換顏色、身形、背光
function buddha({skin,robe,halo,seat,line='#4a2410',tilt=0,fold=0,flame=0,crown=0,silver=0}){
 let s=`<circle cx="0" cy="-52" r="46" fill="${halo}"/><ellipse cx="0" cy="-86" rx="27" ry="27" fill="${halo}" stroke="${line}" stroke-width="2"/>`;
 if(flame)s+=Array.from({length:11},(_,i)=>{const a=Math.PI*(1+i/10),x=Math.cos(a)*46,y=-52+Math.sin(a)*46;return`<path d="M${x-7} ${y+4}Q${x*1.12} ${y-18} ${x+7} ${y+4}Z" fill="#f2a93b" stroke="${line}" stroke-width="1.5"/>`}).join('');
 s+=`<path d="M-46 6h92l-8 20h-76z" fill="${seat}" stroke="${line}" stroke-width="2.5"/><path d="${Array.from({length:6},(_,i)=>`M${-42+i*14} 6q7 -13 14 0`).join('')}" fill="${seat}" stroke="${line}" stroke-width="2"/>`;
 s+=`<g transform="rotate(${tilt})"><path d="M-40 2Q-40 -16 -14 -16h28Q40 -16 40 2Q20 12 0 6Q-20 12 -40 2Z" fill="${robe}" stroke="${line}" stroke-width="2.5"/><path d="M-20 -16Q-26 -56 -13 -62h26Q26 -56 20 -16Z" fill="${robe}" stroke="${line}" stroke-width="2.5"/>`;
 if(fold)s+=`<path d="M-15 -52Q0 -36 15 -52M-17 -40Q0 -22 17 -40M-18 -28Q0 -10 18 -28" fill="none" stroke="${line}" stroke-width="1.8"/>`;
 else s+=`<path d="M-13 -62Q2 -38 20 -30" fill="none" stroke="#f7d560" stroke-width="3"/>`;
 s+=`<circle cx="0" cy="-12" r="7" fill="${skin}" stroke="${line}" stroke-width="2"/><path d="M19 -30q14 14 12 34" fill="none" stroke="${skin}" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-78" rx="16" ry="18" fill="${skin}" stroke="${line}" stroke-width="2.5"/><circle cx="0" cy="-97" r="7" fill="#33211c"/><path d="M-16 -84Q0 -100 16 -84Q0 -92 -16 -84Z" fill="#33211c"/>`;
 if(crown)s+=`<path d="M-17 -88l3 -17 7 10 7 -15 7 15 7 -10 3 17Q0 -96 -17 -88Z" fill="#f7c948" stroke="${line}" stroke-width="2"/><circle cx="0" cy="-96" r="2.6" fill="#c0392b"/>`;
 s+=`<path d="M-10 -79q4 3 8 0M2 -79q4 3 8 0M-4 -68q4 3 8 0" fill="none" stroke="${silver?'#fff':line}" stroke-width="${silver?3:1.8}" stroke-linecap="round"/></g>`;
 return s}
const STOPS=[
 {k:'kash',n:'喀什米爾',at:[175,195],lab:[0,50],style:'山谷裡的老師傅',t:'衣紋一道一道很清楚，眼睛常鑲上銀。',img:'hm_kash_seat',pos:'50% 40%',b:{skin:'#b98542',robe:'#a5702f',halo:'#e7d3a1',seat:'#8a5a24',fold:1,silver:1}},
 {k:'pala',n:'東北印度',at:[500,520],lab:[0,48],style:'帕拉風格',t:'身體柔軟，頭冠、背光和寶座很華麗。',img:'hm_pala',pos:'50% 30%',b:{skin:'#8d8d86',robe:'#6f7069',halo:'#cfc6b4',seat:'#57574f',tilt:-7,crown:1}},
 {k:'nepal',n:'尼泊爾加德滿都',at:[560,405],lab:[118,14],style:'紐瓦爾工匠',t:'銅像鍍上金、鑲寶石，手藝出名。',img:'hm_nepal_seat',pos:'50% 40%',b:{skin:'#f0b429',robe:'#e09a1a',halo:'#a8261c',seat:'#c9821b',crown:1,tilt:-3}},
 {k:'tibet',n:'西藏',at:[735,238],lab:[-52,-30],style:'雪域高原',t:'向印度、尼泊爾學，再變成自己的樣子。',img:'hm_tibet',pos:'50% 25%',b:{skin:'#f2c04a',robe:'#9b2226',halo:'#1f6f78',seat:'#c9821b',flame:1}},
 {k:'bj',n:'北京清宮',at:[1000,108],lab:[-6,56],style:'宮廷作坊',t:'元代尼泊爾工匠阿尼哥在這裡蓋了白塔。清宮再融合西藏圖像。',b:{skin:'#ffd76a',robe:'#e8a91d',halo:'#1d3f8f',seat:'#e8a91d',crown:1,flame:1}}];
const icon=(b,cls='')=>`<svg class="${cls}" viewBox="-62 -126 124 158" aria-hidden="true">${buddha(b)}</svg>`;
const ROUTE='M175 195C190 300 300 430 500 520C540 480 565 450 560 405C600 350 650 250 735 238C820 225 900 130 1000 108';
function mapSvg(){
 const peak=(x,y,w,h)=>`<path d="M${x-w} ${y}L${x} ${y-h}L${x+w*.15} ${y}Z" fill="#b9a58c"/><path d="M${x} ${y-h}L${x+w} ${y}L${x+w*.15} ${y}Z" fill="#6f5a4a"/><path d="M${x} ${y-h}L${x-w*.34} ${y-h*.64}L${x-w*.12} ${y-h*.7}L${x+w*.04} ${y-h*.58}L${x+w*.16} ${y-h*.72}L${x+w*.34} ${y-h*.66}Z" fill="#fff"/>`;
 const M=[[250,205,44,62],[305,235,52,80],[280,268,40,52],[370,275,56,90],[345,312,40,50],[430,312,60,104],[410,352,42,52],[495,330,56,96],[555,338,62,116],[625,342,58,100],[690,350,66,128],[650,378,40,56],[760,366,60,104],[735,394,40,52],[825,390,56,90],[885,398,48,70],[935,415,40,54]];
 const rows=M.sort((a,b)=>a[1]-b[1]).map(p=>peak(...p)).join('');
 return `<svg class="l2-map" viewBox="0 0 1100 620" preserveAspectRatio="xMidYMid meet" aria-label="喜瑪拉雅周邊示意地圖">
 <defs><linearGradient id="l2land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d7b3"/><stop offset=".55" stop-color="#d9c08e"/><stop offset="1" stop-color="#9dbb78"/></linearGradient></defs>
 <rect width="1100" height="620" rx="26" fill="url(#l2land)"/>
 <path d="M1100 190C1040 230 1060 330 1010 400C990 470 1050 560 1030 620H1100Z" fill="#7fb3c8"/>
 <path d="M230 150C340 100 560 110 800 160C900 200 940 280 860 320C700 300 560 290 440 270C330 240 260 200 230 150Z" fill="#cfae7a" opacity=".75"/>
 <path d="M120 300C230 420 330 470 470 480S690 540 760 620M470 480C560 500 640 470 720 500" fill="none" stroke="#6ea8c4" stroke-width="9" stroke-linecap="round" opacity=".8"/>
 <g>${rows}</g>
 <text x="775" y="455" class="l2-geo">喜瑪拉雅山脈</text><text x="560" y="160" class="l2-geo">青藏高原</text><text x="270" y="565" class="l2-geo">印度平原</text>
 <path d="${ROUTE}" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" opacity=".85"/>
 <path id="l2road" d="${ROUTE}" fill="none" stroke="#8a3b22" stroke-width="7" stroke-dasharray="3 16" stroke-linecap="round"/>
 <path id="l2done" d="${ROUTE}" fill="none" stroke="#c0392b" stroke-width="10" stroke-linecap="round"/>
 ${STOPS.map((s,i)=>`<g class="l2-stop" data-i="${i}" transform="translate(${s.at})"><circle r="17"/><text y="7" class="l2-no">${i+1}</text><text x="${s.lab[0]}" y="${s.lab[1]}" class="l2-name">${s.n}</text></g>`).join('')}
 <g id="l2cv"></g><text x="1080" y="604" class="l2-hint">示意圖，非實際比例</text></svg>`}
const YAK=b=>`<circle class="l2-grab" r="82" cy="-42" fill="#fff" opacity=".01"/><g transform="translate(0,-8)">
 <ellipse cy="14" rx="56" ry="9" fill="#0004"/>
 <path d="M-30 -4v16M-12 -2v16M20 -2v16M36 -4v16" stroke="#2e1d16" stroke-width="10" stroke-linecap="round"/>
 <path d="M-46 -20Q-44 -48 0 -46Q42 -48 46 -20Q48 4 22 6H-24Q-48 4 -46 -20Z" fill="#4a2f22" stroke="#24150e" stroke-width="3"/>
 <path d="M-40 0l7 10 7-9 8 10 8-10 8 10 8-10 8 10 8-10 8 9 7-10" fill="none" stroke="#4a2f22" stroke-width="5"/>
 <path d="M40 -36Q66 -44 68 -22Q70 -6 54 -8Q40 -8 40 -36Z" fill="#5b3a2a" stroke="#24150e" stroke-width="3"/>
 <path d="M48 -38q-8 -20 8 -22M60 -38q18 -10 8 -24" fill="none" stroke="#efe3c8" stroke-width="5" stroke-linecap="round"/><circle cx="59" cy="-24" r="3" fill="#fff"/>
 <path d="M-46 -26q-18 4 -12 26" fill="none" stroke="#4a2f22" stroke-width="10" stroke-linecap="round"/>
 <path d="M-26 -46h46l5 18h-56z" fill="#b8322a" stroke="#ffd15c" stroke-width="3"/>
 <g transform="translate(-3,-60) scale(.55)">${buddha(b)}</g></g>`;
const a1={t:'山上的十字路口',m:6,n:['請一位學生上台，按住氂牛，沿著紅色山路往前拖。','每到一站停一下，問：這尊佛哪裡變了？','地圖和佛像小圖都是示意。走完後問：佛像是被「照抄」，還是被「翻譯」？'],
d(el){const T=timers();let len=0,at=0,drag=false,auto=false;
 el.innerHTML=`${H('山上的十字路口','按住氂牛，沿著紅色山路拖。把佛像一站一站送出去。')}<div class="grow"><div class="l2-mapbox">${mapSvg()}</div><div class="l2-side"><div class="card l2-st" aria-live="polite"></div><div class="l2-stamps">${STOPS.map((s,i)=>`<i data-s="${i}">${i+1}</i>`).join('')}</div><button class="bt g" data-next>走到下一站</button></div></div>`;
 const svg=$('.l2-map',el),road=$('#l2road',el),done=$('#l2done',el),cv=$('#l2cv',el),card=$('.l2-st',el),next=$('[data-next]',el),L=road.getTotalLength();
 const marks=STOPS.map(s=>{let bi=0,bd=1e9;for(let l=0;l<=L;l+=2){const p=road.getPointAtLength(l),d=Math.hypot(p.x-s.at[0],p.y-s.at[1]);if(d<bd){bd=d;bi=l}}return bi});marks[4]=L;
 done.style.strokeDasharray=L;
 const place=()=>{const p=road.getPointAtLength(len),q=road.getPointAtLength(Math.min(L,len+4)),r=road.getPointAtLength(Math.max(0,len-4)),flip=q.x<r.x?-1:1;cv.setAttribute('transform',`translate(${p.x},${p.y})`);cv.firstElementChild?.setAttribute('transform',`scale(${flip},1)`);done.style.strokeDashoffset=L-len};
 const paint=()=>{cv.innerHTML=`<g>${YAK(STOPS[at].b)}</g>`;place()};
 const show=()=>{const s=STOPS[at];card.innerHTML=`<p class="l2-k">第 ${at+1} 站・${s.style}</p><h2>${s.n}</h2>${s.img?`<img class="l2-bud" src="${pic(s.img)}" alt="${s.n}風格的佛像" style="object-position:${s.pos}">`:icon(s.b,'l2-bud')}<small>${s.img?'照片是這個風格的佛像':'示意圖'}</small><p>${s.t}</p>`;
  $$('.l2-stamps i',el).forEach((b,i)=>b.classList.toggle('on',i<=at));$$('.l2-stop',el).forEach((g,i)=>g.classList.toggle('on',i<=at));next.textContent=at===4?'看看走了多遠':'走到下一站'};
 const arrive=i=>{at=i;len=marks[i];drag=false;auto=false;paint();show();tone([523,784],.4,.1);card.classList.remove('l2-pop');void card.offsetWidth;card.classList.add('l2-pop');if(i===4)T.add(finish,calm()?200:1800)};
 const set=l=>{len=Math.max(marks[at],Math.min(marks[at+1]??L,l));place();if(at<4&&len>=marks[at+1]-12)arrive(at+1)};
 const finish=()=>{if($('.l2-end',el))return;$('.l2-mapbox',el).insertAdjacentHTML('beforeend',`<div class="l2-end"><h2>✓ 一尊佛走了好遠！</h2><p class="l2-km">約 <b>4,900</b> 公里</p><p class="l2-sm">五站直線相連的估計值；真正的山路更長。大約是臺灣南北長度的 12 倍。</p><div class="l2-row">${STOPS.map(s=>`<figure>${icon(s.b)}<figcaption>${s.n}</figcaption></figure>`).join('')}</div><p>同一尊佛，每到一個地方就換一種模樣。</p><button class="bt g" data-again>再走一次</button></div>`)};
 svg.onpointerdown=e=>{if(at>=4||auto)return;const [x,y]=svgPt(svg,e),p=road.getPointAtLength(len);if(Math.hypot(x-p.x,y-p.y+40)<130){drag=true;try{svg.setPointerCapture(e.pointerId)}catch{}}};
 svg.onpointermove=e=>{if(!drag)return;const [x,y]=svgPt(svg,e);let best=len,bd=1e9;const lo=Math.max(marks[at],len-90),hi=Math.min(marks[at+1],len+90);for(let l=lo;l<=hi;l+=3){const p=road.getPointAtLength(l),d=Math.hypot(p.x-x,p.y-y);if(d<bd){bd=d;best=l}}if(hi>=marks[at+1]-3){const p=road.getPointAtLength(marks[at+1]);if(Math.hypot(p.x-x,p.y-y)<45)best=marks[at+1]}set(best)};
 svg.onpointerup=svg.onpointercancel=()=>drag=false;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if('again'in b.dataset){$('.l2-end',el).remove();T.clear();len=0;at=0;paint();show();return}
  if(!('next'in b.dataset)||auto)return;if(at===4)return finish();auto=true;const to=marks[at+1],from=len,t0=performance.now(),dur=calm()?1:1400;
  const step=now=>{if(!auto)return;const k=Math.min(1,(now-t0)/dur);set(from+(to-from)*k);if(k<1&&auto)T.raf(step)};T.raf(step)};
 paint();show();return()=>{auto=false;T.clear();hush()}}};

/* ───────── 2 同一尊佛，四種臉 ───────── */
const CMP=P.compare,LENS=[['all','全身'],['face','臉'],['hand','手'],['cloth','衣服'],['base','底座']];
// 每張圖的鏡頭：中心 x%、y%、框寬（占圖寬%）
const CROP={hm_kash_seat:{face:[48,33,26],hand:[48,52,30],cloth:[50,64,46],base:[46,85,66]},
 hm_pala:{face:[50,27,28],hand:[44,60,46],cloth:[50,45,42],base:[50,81,72]},
 hm_nepal_seat:{face:[51,26,28],hand:[40,65,44],cloth:[52,48,44],base:[51,84,74]},
 hm_tibet:{face:[50,24,36],hand:[42,76,44],cloth:[60,50,42],base:[50,84,80]},
 hm_kash_stand:{face:[49,29,26],hand:[52,46,48],cloth:[50,49,36],base:[50,82,46]},
 hm_nepal_stand:{face:[52,18,28],hand:[47,39,48],cloth:[51,57,44],base:[50,80,56]}};
const crop=(x,cls='')=>`<div class="l2-crop ${cls}" data-clip data-f="${x.f}"><img src="${pic(x.f)}" alt="${x.who}"></div>`;
function lens(root,k){$$('.l2-crop',root).forEach(box=>{const im=$('img',box),go=()=>{const W=box.clientWidth,Hh=box.clientHeight,nw=im.naturalWidth,nh=im.naturalHeight;if(!nw||!W)return;const c=CROP[box.dataset.f]?.[k];let sc,l,t;
   if(!c){sc=Math.min(W/nw,Hh/nh);l=(W-nw*sc)/2;t=(Hh-nh*sc)/2}else{sc=W/(nw*c[2]/100);l=W/2-nw*sc*c[0]/100;t=Hh/2-nh*sc*c[1]/100;l=nw*sc>W?Math.min(0,Math.max(W-nw*sc,l)):(W-nw*sc)/2;t=nh*sc>Hh?Math.min(0,Math.max(Hh-nh*sc,t)):(Hh-nh*sc)/2}
   Object.assign(im.style,{width:nw*sc+'px',height:nh*sc+'px',left:l+'px',top:t+'px',opacity:1})};im.complete&&im.naturalWidth?go():im.addEventListener('load',go,{once:true})})}
const TIP={all:'先看整尊：誰的裝飾最多？',face:'比眼睛、頭頂和頭上的裝飾。',hand:'手放在哪裡？手指怎麼彎？',cloth:'衣服的摺線多不多？貼不貼身？',base:'底下坐著什麼？有沒有動物、花瓣或刻字？'};
const a2={t:'同一尊佛，四種臉',m:7,n:['按鈕會讓四張圖一起放大同一個部位。每換一次，請學生說一個不一樣的地方。','四尊的佛名、材質、年代不同，只比整體感覺。特徵是看這四尊，不代表該風格每件都一樣。','神祕佛像：先讓學生說理由，再按風格。'],
d(el){let k='all',mode=0,reveal=false,mi=0,score=0,done=false;
 const M=[{x:CMP.standing[0],a:0,why:'衣紋一道一道，眼睛嵌銀，是喀什米爾的特色。'},{x:CMP.standing[1],a:2,why:'衣服光滑貼身、身體微微扭動，接近尼泊爾紐瓦爾風格。'}];
 const bar=()=>`<div class="l2-lens">${LENS.map(([v,n])=>`<button class="bt${v===k?' g':''}" data-lens="${v}" aria-pressed="${v===k}">${n}</button>`).join('')}</div>`;
 const draw=()=>{if(!mode)el.innerHTML=`${H('同一尊佛，四種臉','四個地方做的佛。切換鏡頭，找找哪裡不一樣。')}<div class="l2-four">${CMP.seated.map((x,i)=>`<figure>${crop(x)}<figcaption><b>${x.st}</b>${reveal?`<ul>${x.see.map(v=>`<li>${v}</li>`).join('')}</ul>`:`<small>${x.who}</small>`}${x.ext?`<em>${x.ext}</em>`:''}</figcaption></figure>`).join('')}</div><p class="say l2-say" aria-live="polite">${TIP[k]}</p><div class="row">${bar()}<button class="bt l" data-a="see">${reveal?'收起特徵':'顯示特徵'}</button><button class="bt g" data-a="myst">挑戰神祕佛像</button></div>`;
  else{const m=M[mi];el.innerHTML=`${H(`神祕佛像 ${mi+1}／2`,'它來自哪一種風格？用鏡頭找證據，再點下面的風格。')}<div class="l2-myst"><div class="l2-mbig">${crop(m.x,'big')}${bar()}</div><div class="l2-mopt">${CMP.seated.map((x,i)=>`<button data-st="${i}">${crop(x)}<b>${x.st}</b></button>`).join('')}</div></div><p class="say l2-say" aria-live="polite"></p><div class="row"><button class="bt l" data-a="back">回四尊比較</button><span class="l2-next"></span></div>`;done=false}
  lens(el,k)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.lens){k=d.lens;$$('[data-lens]',el).forEach(x=>{x.classList.toggle('g',x.dataset.lens===k);x.setAttribute('aria-pressed',x.dataset.lens===k)});lens(el,k);if(!mode)$('.l2-say',el).textContent=TIP[k]+(k==='base'?'（西藏這尊沒有看到大底座。）':'')}
  else if(d.a==='see'){reveal=!reveal;draw()}else if(d.a==='myst'){mode=1;mi=0;score=0;k='all';draw()}else if(d.a==='back'){mode=0;k='all';draw()}
  else if(d.a==='nx'){if(mi<1){mi++;k='all';draw()}else{mode=0;reveal=true;k='all';draw();$('.l2-say',el).textContent=`✓ 鑑定完成，第一次就答對 ${score} 尊。同一尊佛，到了不同地方就有不同的臉。`}}
  else if(d.st!=null&&!done){const m=M[mi],say=$('.l2-say',el);if(+d.st!==m.a){b.classList.add('no');b.dataset.miss=1;$('b',b).textContent+=' ✗';say.textContent='✗ 再放大看看衣服和眼睛。';tone([180],.25);return}
   if(!$('[data-miss]',el))score++;done=true;b.classList.add('ok');$('b',b).textContent+=' ✓';tone([523,784],.4,.1);say.textContent=`✓ ${m.why}（${m.x.who}）`;$('.l2-next',el).innerHTML=`<button class="bt g" data-a="nx">${mi<1?'下一尊':'看結果'}</button>`}};
 const rs=()=>lens(el,k);addEventListener('resize',rs);draw();return()=>{removeEventListener('resize',rs);hush()}}};

/* ───────── 3 綠度母救八難 ───────── */
const TARA=P.tara;
const sv=p=>`<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const FEAR={
 '獅子':sv('<g class="an-roar"><circle cx="50" cy="50" r="38" fill="#c9821b"/><circle cx="50" cy="52" r="25" fill="#f6c76a"/><path d="M38 44h.1M62 44h.1" stroke-width="9"/><path d="M44 54h12l-6 7zM38 66q12 14 24 0"/></g>'),
 '大象':sv('<g class="an-nod"><path d="M26 36C4 22 2 66 28 62M74 36c22-14 24 30-2 26" fill="#8f98a8"/><path d="M26 40c0-32 48-32 48 0v14c0 12-12 12-14 16-4 8 0 22 14 16-4 16-30 14-30-6V68c-6-4-18-4-18-14z" fill="#aab3c2"/><path d="M38 44h.1M62 44h.1" stroke-width="8"/></g>'),
 '火':sv('<g class="an-flame"><path d="M50 6C62 28 82 38 80 62a30 30 0 01-60 0C19 46 34 40 36 24c10 8 12 18 12 24C58 36 56 20 50 6z" fill="#f2771c"/><path d="M50 52c14 14 14 34 0 34s-14-20 0-34z" fill="#ffd15c"/></g>'),
 '蛇':sv('<g class="an-slide"><path d="M16 82c30 14 62-4 40-18S20 50 40 38s40-2 34-18" stroke="#3f9b52" stroke-width="13"/><circle cx="72" cy="18" r="11" fill="#3f9b52"/><path d="M82 14l12-6M82 14l13 3" stroke="#e0433a" stroke-width="4"/></g>'),
 '盜賊':sv('<g class="an-peek"><circle cx="50" cy="42" r="28" fill="#e9b98a"/><path d="M20 36h60v14H20z" fill="#2b2b35"/><path d="M38 43h.1M62 43h.1" stroke="#fff" stroke-width="7"/><path d="M22 94c4-30 52-30 56 0z" fill="#4a4f66"/><path d="M76 70l16-30" stroke-width="7"/></g>'),
 '牢獄':sv('<rect x="14" y="14" width="72" height="72" rx="6" fill="#6b5a4a"/><circle cx="50" cy="44" r="11" fill="#e9b98a"/><path d="M34 84c2-30 30-30 32 0" fill="#e9b98a"/><g class="an-bars" stroke="#d9dde3" stroke-width="7"><path d="M28 14v72M50 14v72M72 14v72"/></g>'),
 '水':sv('<g class="an-wave" stroke="#3b93d6" stroke-width="9"><path d="M4 36q12-14 23 0t23 0 23 0 23 0"/><path d="M4 58q12-14 23 0t23 0 23 0 23 0"/><path d="M4 80q12-14 23 0t23 0 23 0 23 0"/></g>'),
 '鬼':sv('<g class="an-float"><path d="M22 88V44c0-48 56-48 56 0v44l-10-10-9 10-9-10-9 10-9-10z" fill="#dfe6ff"/><path d="M38 42h.1M62 42h.1" stroke="#3a2a55" stroke-width="10"/><ellipse cx="50" cy="60" rx="7" ry="9" fill="#3a2a55"/></g>')};
const a3={t:'綠度母救八難',m:7,n:['請學生上台，按住畫面拖放大鏡。兩邊的小房間裡各有四尊小度母。','哪一尊救哪一難，畫上看不清楚，所以出現順序是抽卡。只有「蛇」有線索，仍是推測。','問：如果你畫第九難，會是什麼？'],
d(el){const T=timers(),spots=TARA.fears,found=new Map();let down=false,px=50,py=45;
 const snake=spots.findIndex(s=>s.k==='蛇'),rest=shuf(TARA.eight.filter(x=>x.k!=='蛇')),give=spots.map((s,i)=>i===snake?TARA.eight.find(x=>x.k==='蛇'):rest.shift());
 el.innerHTML=`<div class="l2-tr"><div class="l2-tpic" data-clip><img src="${pic(TARA.f)}" alt="綠度母唐卡"><div class="l2-marks"></div><div class="l2-glass"></div></div><div class="col l2-tside">${H('綠度母救八難','按住畫拖放大鏡，找出兩側的 8 尊小度母。')}<div class="l2-now card" aria-live="polite"><p>綠度母能救人脫離八種災難。<br>這些災難，也比喻心裡的八個煩惱。</p></div><div class="l2-eight">${TARA.eight.map(x=>`<button data-k="${x.k}" disabled><span>？</span><b>　</b></button>`).join('')}</div><div class="row"><p class="l2-cnt">找到 <b>0</b>／8</p><button class="bt l" data-a="hint">提示</button><button class="bt l" data-a="again">重來</button></div></div></div>`;
 const box=$('.l2-tpic',el),img=$('img',box),G=$('.l2-glass',box),marks=$('.l2-marks',box),now=$('.l2-now',el);
 const glass=()=>{const W=box.clientWidth,Hh=box.clientHeight,r=G.offsetWidth/2,x=px/100*W,y=py/100*Hh,z=2.6,b=G.clientLeft;G.style.left=x-r+'px';G.style.top=y-r+'px';G.style.backgroundImage=`url("${img.src}")`;G.style.backgroundSize=`${W*z}px ${Hh*z}px`;G.style.backgroundPosition=`${r-b-x*z}px ${r-b-y*z}px`};
 const play=(x,i)=>{now.innerHTML=`<div class="l2-ic">${FEAR[x.k]}</div><div><h2>${x.k}難</h2><p>比喻心裡的<b>${x.m}</b></p>${i===snake?'<small>這一尊下方有像蛇的黑色形狀（推測）</small>':''}</div>`;now.classList.remove('l2-pop');void now.offsetWidth;now.classList.add('l2-pop')};
 const check=()=>{const W=box.clientWidth,Hh=box.clientHeight;spots.forEach((s,i)=>{if(found.has(i)||Math.hypot((s.x-px)/100*W,(s.y-py)/100*Hh)>W*.075)return;const x=give[i];found.set(i,x);
   marks.insertAdjacentHTML('beforeend',`<i style="left:${s.x}%;top:${s.y}%">✓<b>${x.k}</b></i>`);const b=$(`.l2-eight [data-k="${x.k}"]`,el);b.disabled=false;b.classList.add('ok');b.innerHTML=`<span>${FEAR[x.k]}</span><b>✓ ${x.m}</b>`;$('.l2-cnt b',el).textContent=found.size;play(x,i);tone([523+found.size*60,784+found.size*80],.45,.1);
   if(found.size===8)T.add(()=>{now.innerHTML='<div><h2>✓ 八難全部過關！</h2><p>度母被看成觀音慈悲的化身。她一腳放下，像隨時要起身救人。</p></div>';tone([523,659,784,1047],.8,.16)},2200)})};
 const move=e=>{const r=box.getBoundingClientRect();px=Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100));py=Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100));glass();check()};
 box.onpointerdown=e=>{down=true;try{box.setPointerCapture(e.pointerId)}catch{}move(e)};box.onpointermove=e=>{if(down)move(e)};box.onpointerup=box.onpointercancel=()=>down=false;
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){const i=[...found].find(([,x])=>x.k===b.dataset.k)?.[0];if(i!=null)play(found.get(i),i)}
  else if(b.dataset.a==='hint'){const i=spots.findIndex((_,i)=>!found.has(i));if(i<0)return;const s=spots[i];marks.insertAdjacentHTML('beforeend',`<em style="left:${s.x}%;top:${s.y}%"></em>`);const m=marks.lastElementChild;T.add(()=>m.remove(),2200)}
  else if(b.dataset.a==='again'){T.clear();found.clear();marks.innerHTML='';px=50;py=45;glass();$$('.l2-eight button',el).forEach((b,i)=>{b.disabled=true;b.classList.remove('ok');b.dataset.k=TARA.eight[i].k;b.innerHTML='<span>？</span><b>　</b>'});$('.l2-cnt b',el).textContent=0;now.innerHTML='<p>再找一次！</p>'}};
 const size=()=>{const p=box.parentNode,Hh=p.clientHeight;box.style.height=Hh+'px';box.style.width=Hh*TARA.w/TARA.h+'px';glass()};
 size();img.addEventListener('load',glass,{once:true});addEventListener('resize',size);return()=>{T.clear();removeEventListener('resize',size);hush()}}};

/* ───────── 4 蓋一座曼荼羅 ───────── */
const COL={w:['白','#f4f1e8'],b:['藍','#2456b8'],y:['黃','#f2bd27'],r:['紅','#c5322b'],g:['綠','#1f8a55']};
// 東在下方（從東門進去）
const DIRS=[{k:'c',n:'中央',c:'w',bu:'大日如來',sym:'法輪'},{k:'e',n:'東',c:'b',bu:'阿閦佛',sym:'金剛杵'},{k:'s',n:'南',c:'y',bu:'寶生佛',sym:'寶珠'},{k:'w',n:'西',c:'r',bu:'阿彌陀佛',sym:'蓮花'},{k:'n',n:'北',c:'g',bu:'不空成就佛',sym:'劍'}];
const LAYERS=[
 {k:'fire',n:'火焰圈',ord:'最外圈',say:'火焰像一道防護牆，燒掉煩惱和無知。'},
 {k:'lotus',n:'蓮花圈',ord:'第二層',say:'蓮花代表清淨。走過這圈，就進到乾淨的世界。'},
 {k:'walls',n:'宮牆四門',ord:'第三層',say:'方形的宮殿，四面各開一扇門。'},
 {k:'five',n:'五方五色',ord:'第四層',say:'五個方位、五種顏色，各有一尊佛。'},
 {k:'lord',n:'中央主尊',ord:'最中心',say:'最後請主尊入座。曼荼羅完成！'}];
const petals=(n,r,len,w,fill,stroke)=>Array.from({length:n},(_,i)=>`<path transform="rotate(${i*360/n})" d="M0 ${-r-len}Q${w} ${-r-len*.55} ${w*.8} ${-r}L${-w*.8} ${-r}Q${-w} ${-r-len*.55} 0 ${-r-len}Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`).join('');
const gate=a=>`<g transform="rotate(${a})"><path d="M-30 -164h60v-18h16v-12h-92v12h16z" fill="#e3a62b" stroke="#5a1c0e" stroke-width="3"/><path d="M-22 -164v12h44v-12z" fill="#fbe9c4"/><path d="M-16 -200q16 -14 32 0l-6 6h-20z" fill="#e3a62b" stroke="#5a1c0e" stroke-width="2.5"/></g>`;
const lotusSeat=`<circle r="33" fill="#c5322b" stroke="#ffd15c" stroke-width="3"/>${petals(8,20,13,8,'#f7a8b8','#8a1f3d')}<circle r="22" fill="#fbe9c4"/><g transform="translate(0,14) scale(.3)">${buddha(STOPS[3].b)}</g>`;
function art(k,paint={}){
 if(k==='fire')return`<circle r="292" fill="#7a1f14"/>${petals(48,262,30,13,'#f28a1c','#ffd15c')}<circle r="262" fill="#2b1712"/>`;
 if(k==='lotus')return`<circle r="262" fill="#173a5e"/>${petals(32,226,32,17,'#f2a3b3','#fff')}<circle r="226" fill="#0f2b47" stroke="#ffd15c" stroke-width="4"/>`;
 if(k==='walls')return`<rect x="-156" y="-156" width="312" height="312" fill="#fbe9c4" stroke="#8a2a16" stroke-width="12"/><rect x="-140" y="-140" width="280" height="280" fill="none" stroke="#e3a62b" stroke-width="6"/>${[0,90,180,270].map(gate).join('')}`;
 if(k==='five'){const F=c=>paint[c]?COL[paint[c]][1]:'#e9e2d0',tri={e:'M0 0L-128 128H128Z',s:'M0 0L-128 -128V128Z',w:'M0 0L-128 -128H128Z',n:'M0 0L128 -128V128Z'},pos={e:[0,88],s:[-88,0],w:[0,-88],n:[88,0],c:[0,0]};
  return [...DIRS.slice(1),DIRS[0]].map(d=>{const [x,y]=pos[d.k],t=paint[d.k],ink=t==='b'||t==='r'||t==='g'?'#fff':'#2b1712';return`<g class="l2-reg" data-drop="${d.k}">${d.k==='c'?`<circle r="52" fill="${F('c')}" stroke="#8a2a16" stroke-width="4"/>`:`<path d="${tri[d.k]}" fill="${F(d.k)}" stroke="#8a2a16" stroke-width="4"/>`}<text x="${x}" y="${y+(d.k==='c'?11:t?2:11)}" class="l2-dir" fill="${ink}">${d.n}</text>${t&&d.k!=='c'?`<text x="${x}" y="${y+26}" class="l2-bn" fill="${ink}">${d.sym}</text>`:''}</g>`}).join('')}
 if(k==='lord')return lotusSeat;return''}
const chipArt={fire:`<circle r="30" fill="none" stroke="#f28a1c" stroke-width="7"/>${petals(12,30,13,6,'#f28a1c','#ffd15c')}`,lotus:`${petals(10,14,28,11,'#f2a3b3','#8a1f3d')}<circle r="14" fill="#ffd15c"/>`,walls:'<rect x="-30" y="-30" width="60" height="60" fill="#fbe9c4" stroke="#8a2a16" stroke-width="6"/><path d="M-11 -44h22v14h-22zM-11 30h22v14h-22zM-44 -11h14v22h-14zM30 -11h14v22h-14z" fill="#e3a62b" stroke="#5a1c0e" stroke-width="2"/>',five:'<path d="M0 0L-40 40H40Z" fill="#2456b8"/><path d="M0 0L-40 -40V40Z" fill="#f2bd27"/><path d="M0 0L-40 -40H40Z" fill="#c5322b"/><path d="M0 0L40 -40V40Z" fill="#1f8a55"/><circle r="15" fill="#fff" stroke="#8a2a16" stroke-width="3"/>',lord:`<g transform="translate(0,28) scale(.56)">${buddha(STOPS[3].b)}</g>`};
const a4={t:'蓋一座曼荼羅',m:9,n:['曼荼羅（壇城）是佛住的宮殿平面圖。由外往內蓋。','五方上色時，先讓學生猜，再看右邊的表。注意：東在下面。不同經典配色可能不同。','蓋好後按「立起宮殿」，用手指左右滑，繞一圈看。'],
d(el){const T=timers();let step=0,color=null,view=0,rot=-20,x0=null,r0=0;const paint={};const order=shuf(LAYERS);
 el.innerHTML=`<div class="l2-mz"><div class="l2-board" data-clip></div><div class="col l2-mside">${H('蓋一座曼荼羅','')}<div class="l2-panel"></div><p class="say l2-say" aria-live="polite"></p></div></div>`;
 const board=$('.l2-board',el),pan=$('.l2-panel',el),say=$('.l2-say',el),sub=t=>say.textContent=t;
 const flat=()=>`<svg class="l2-mandala" viewBox="-300 -300 600 600">${step?'':'<circle r="290" fill="#ffffff10" stroke="#ffffff66" stroke-width="4" stroke-dasharray="10 14"/><text y="10" class="l2-empty">把第一層拖到這裡</text>'}${LAYERS.slice(0,Math.max(step,step===3?4:0)).map(l=>`<g class="l2-ly" data-l="${l.k}">${art(l.k,paint)}</g>`).join('')}</svg>`;
 const draw=()=>{board.innerHTML=flat();board.dataset.drop='board';
  if(step===3){const left=DIRS.filter(d=>!paint[d.k]);
   pan.innerHTML=`<p class="l2-q">第四層：先點顏色，再點方位。</p><div class="l2-pal">${Object.entries(COL).map(([k,[n,c]])=>`<button class="l2-ink${color===k?' sel':''}" data-drag="${k}" style="--c:${c}" ${Object.values(paint).includes(k)?'disabled':''}><i></i>${n}</button>`).join('')}</div><table class="l2-tb"><tr><th>方位</th><th>佛</th><th>法器</th><th>顏色</th></tr>${DIRS.map(d=>`<tr><td>${d.n}</td><td>${d.bu}</td><td>${d.sym}</td><td>${paint[d.k]?'✓ '+COL[d.c][0]:'？'}</td></tr>`).join('')}</table><button class="bt" data-hint>給我提示</button>`}
  else if(step<5)pan.innerHTML=`<p class="l2-q">${LAYERS[step].ord}要放什麼？<br>拖到左邊的壇城上。</p><div class="l2-parts">${order.filter(l=>LAYERS.indexOf(l)>=step&&l.k!=='five').map(l=>`<button class="l2-part" data-drag="${l.k}"><svg viewBox="-46 -46 92 92">${chipArt[l.k]}</svg>${l.n}</button>`).join('')}</div>`;
  else pan.innerHTML=`<p class="l2-q">由外到內：<br>火焰圈 → 蓮花圈 → 宮牆四門 → 五方 → 主尊</p><button class="bt g" data-up>立起宮殿</button><button class="bt" data-real>看古代的曼荼羅</button><button class="bt l" data-reset>重蓋一次</button>`;
  if(step===5)delete board.dataset.drop};
 const solid=()=>{const col=k=>COL[DIRS.find(d=>d.k===k).c][1];
  const wall=(k,a)=>`<div class="l2-wall" style="--r:${a}deg;--c:${col(k)}"><i></i><i></i><b>${DIRS.find(d=>d.k===k).n}門</b><b class="bk">${DIRS.find(d=>d.k===k).n}門</b></div>`;
  board.innerHTML=`<div class="l2-3d"><div class="l2-world"><div class="l2-floor"><svg viewBox="-300 -300 600 600">${LAYERS.slice(0,4).map(l=>art(l.k,paint)).join('')}</svg></div>${wall('e',0)}${wall('s',90)}${wall('w',180)}${wall('n',270)}${[0,1,2].map(i=>`<div class="l2-roof r${i}"></div>`).join('')}${[0,90].map(a=>`<div class="l2-lord" style="--r:${a}deg"><svg viewBox="-62 -126 124 158">${buddha(STOPS[3].b)}</svg></div>`).join('')}</div></div><div class="l2-mini"><svg viewBox="-300 -300 600 600">${LAYERS.map(l=>art(l.k,paint)).join('')}</svg><p>俯視圖</p></div><p class="l2-tip">左右滑動，繞宮殿走一圈　（示意）</p>`;
  turn()};
 const turn=()=>{const w=$('.l2-world',board);if(w)w.style.transform=`scale3d(1.2,1.2,1.2) rotateX(62deg) rotateZ(${rot}deg)`;const m=$('.l2-mini svg',board);if(m)m.style.transform=`rotate(${rot}deg)`};
 board.onpointerdown=e=>{if(!view)return;x0=e.clientX;r0=rot;try{board.setPointerCapture(e.pointerId)}catch{}};
 board.onpointermove=e=>{if(x0==null)return;rot=r0+(e.clientX-x0)/innerWidth*220;turn()};
 board.onpointerup=board.onpointercancel=()=>x0=null;
 const tryColor=(k,to)=>{if(!COL[k]||paint[to])return;const d=DIRS.find(x=>x.k===to);if(!d)return;
  if(d.c!==k){bad($(`.l2-reg[data-drop="${to}"]`,board));sub(`✗ ${d.n}不是${COL[k][0]}色。想想：${d.bu}住在這裡。`);tone([180],.25);return}
  paint[to]=k;color=null;tone([660,880],.3,.08);if(Object.keys(paint).length===5){step=4;draw();sub('✓ 五方都對了！'+LAYERS[3].say)}else{draw();sub(`✓ ${d.n}是${COL[k][0]}色：${d.bu}，手上的象徵是${d.sym}。`)}};
 pair(el,{hit(k,to){
   if(step===3){if(to!=='board')tryColor(k,to);return}
   if(step>=5)return;const l=LAYERS[step];
   if(k!==l.k){bad(board);tone([180],.25);sub(`✗ 還不能放「${LAYERS.find(x=>x.k===k)?.n}」。${l.ord}要先放別的。`);return}
   step++;draw();tone([440+step*110,660+step*110],.35);sub(`✓ ${l.say}`);$(`.l2-ly[data-l="${k}"]`,board)?.classList.add('l2-grow')},
  btn(b){const d=b.dataset;
   if('up'in d){view=view?0:1;if(view){solid();b.textContent='看俯視圖';sub('平面圖立起來，就是一座宮殿。');tone([392,523,659,784],.7,.14)}else{draw();sub('這是從正上方看的樣子。')}}
   else if('real'in d){view=0;const u=$('[data-up]',el);u.textContent='立起宮殿';board.innerHTML=`<img class="l2-real" src="${pic(P.mandala.f)}" alt="無我佛母曼荼羅">`;sub('外館延伸：約 1375 年西藏曼荼羅。宮殿中央是藍、下面是白，和剛才剛好對調。')}
   else if('reset'in d){step=0;view=0;for(const k in paint)delete paint[k];draw();sub('')}
   else if('hint'in d){const n=DIRS.find(x=>!paint[x.k]);if(n)sub(`提示：${n.n}是${COL[n.c][0]}色。`)}}});
 draw();return()=>{T.clear();unghost();hush()}}};

/* ───────── 6 畫一張唐卡（加選） ───────── */
const TH=[
 {k:'st',n:'繃布',how:'抓住四個角的圓點，往外拉緊。',say:'布拉得平，畫起來才不會歪。'},
 {k:'rub',n:'打底磨平',how:'塗了膠和白堊，用手指來回磨平。',say:'乾了以後用光滑的石頭磨，布面變得又平又亮。'},
 {k:'line',n:'打定位線',how:'從發亮的點，拖到另一端的點，彈出一條線。',say:'佛像的比例有規定，先打線才畫得準。'},
 {k:'fill',n:'上色',how:'點一種顏料，再點畫上同名稱的地方。',say:'青金石磨成藍，孔雀石磨成綠，硃砂磨成紅。'},
 {k:'gold',n:'描金',how:'手指沿著金色虛點滑，把金粉描上去。',say:'細筆沾金粉，畫出光芒和衣紋。'},
 {k:'eye',n:'開眼',how:'全班安靜。按住下面的按鈕，直到畫上眼睛。',say:'眼睛留到最後畫，象徵佛像有了生命。'},
 {k:'mount',n:'裝裱',how:'把邊框和天地桿拖到畫上。',say:'縫上織錦、裝上木桿，就能捲起來帶著走。'}];
const PAINT={sky:['青金石藍','#1f4e9d'],ground:['孔雀石綠','#2f8c62'],robe:['硃砂紅','#c23b22'],skin:['雌黃','#f4c23f']};
const DOTS=[...Array.from({length:14},(_,i)=>{const a=Math.PI*(.86+i/13*1.28);return[200+Math.cos(a)*112,238+Math.sin(a)*112]}),[168,232],[182,252],[200,268],[218,282],[238,288],[150,336],[176,346],[200,350],[224,346],[250,336]];
function thangka(S){
 const c=(k,f)=>S.col[k]?PAINT[k][1]:f,draw=S.step>=2;
 const lab=(k,x,y)=>S.step===3&&!S.col[k]?`<text x="${x}" y="${y}" class="l2-plab">${PAINT[k][0].slice(-1)}</text>`:'';
 let s=`<rect x="0" y="0" width="400" height="520" fill="${S.step>=1?'#f2ead8':'#d8c7a2'}"/>`;
 if(!draw)return s;
 s+=S.lines.map(l=>`<path d="M${l[0]}L${l[1]}" stroke="#a8321f" stroke-width="1.6" opacity="${S.step>=3?.18:.8}"/>`).join('');
 if(S.lines.length<4&&S.step===2)return s;
 const P_=(k,d,f='#fdf8ea')=>`<path class="l2-area" data-c="${k}" d="${d}" fill="${c(k,S.step<3?'none':f)}" stroke="#4a2410" stroke-width="2.5"/>`;
 s+=P_('sky','M16 16H384V370H16Z')+P_('ground','M16 370Q110 330 200 372T384 362V504H16Z');
 s+=`<circle cx="200" cy="238" r="112" fill="${S.step>=3?'#e9a13b':'none'}" stroke="#4a2410" stroke-width="2.5"/><circle cx="200" cy="168" r="60" fill="${S.step>=3?'#3f7f6a':'none'}" stroke="#4a2410" stroke-width="2.5"/>`;
 s+=`<path d="M86 396h228l-20 54H106z" fill="${S.step>=3?'#d9a130':'none'}" stroke="#4a2410" stroke-width="2.5"/><path d="${Array.from({length:8},(_,i)=>`M${92+i*27} 398q13 -30 27 0`).join('')}" fill="${S.step>=3?'#f3b7c2':'none'}" stroke="#4a2410" stroke-width="2"/>`;
 s+=P_('robe','M108 368Q112 340 150 336Q152 250 176 222H224Q248 250 250 336Q288 340 292 368Q250 398 200 386Q150 398 108 368Z');
 s+=P_('skin','M200 108C230 108 238 138 236 166C232 196 216 210 214 218H186C184 210 168 196 164 166C162 138 170 108 200 108ZM182 312a18 14 0 1036 0a18 14 0 10-36 0Z',S.step<3?'none':'#fdf8ea');
 s+=`<path d="M164 160q-12 4 -6 30M236 160q12 4 6 30" fill="none" stroke="#4a2410" stroke-width="3"/><path d="M166 140Q170 96 200 94Q230 96 234 140Q216 122 200 126Q184 122 166 140Z" fill="${S.step>=3?'#23252f':'none'}" stroke="#4a2410" stroke-width="2.5"/><circle cx="200" cy="92" r="13" fill="${S.step>=3?'#23252f':'none'}" stroke="#4a2410" stroke-width="2.5"/>`;
 s+=`<path d="M177 184q8 3 0 0M194 184q6 6 12 0" fill="none" stroke="#4a2410" stroke-width="2.5" stroke-linecap="round"/><path d="M188 195q12 7 24 0" fill="none" stroke="#a8321f" stroke-width="3" stroke-linecap="round"/>`;
 s+=lab('sky',60,70)+lab('ground',70,480)+lab('robe',200,300)+lab('skin',200,148);
 if(S.step>=4)s+=DOTS.map((p,i)=>S.got.has(i)?`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#ffd84d" stroke="#8a5a00" stroke-width="1.5"/>`:S.step===4?`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="#fff" stroke="#b8860b" stroke-width="2.5" stroke-dasharray="3 3"/>`:'').join('');
 if(S.step>=5&&S.got.size>=DOTS.length-2){s+=`<path d="M200 126M88 238a112 112 0 01224 0M168 232Q200 280 250 290M150 336Q200 362 250 336" fill="none" stroke="#ffd84d" stroke-width="4"/>`}
 if(S.step>=5)s+=S.eye?`<g class="l2-eyes">${[182,218].map(x=>`<path d="M${x-11} 164q11 -10 22 0q-11 8 -22 0z" fill="#fff" stroke="#23150e" stroke-width="2"/><circle cx="${x}" cy="163" r="3.6" fill="#141014"/><path d="M${x-14} 152q14 -10 28 0" fill="none" stroke="#23150e" stroke-width="2.5"/>`).join('')}</g>`:`<path d="M171 164q11 4 22 0M207 164q11 4 22 0" fill="none" stroke="#4a2410" stroke-width="1.5" stroke-dasharray="3 3"/>`;
 return s}
const a6={x:1,t:'畫一張唐卡',m:6,n:['七個步驟，可以一人做一步，輪流上台。','上色時說：很多顏料是礦石磨的，很貴，所以畫佛也是一種供養。','開眼前請全班安靜。問：為什麼眼睛留到最後？'],
d(el){const T=timers();let S,ink=null,hold=null,down=false,from=null;
 const init=()=>{S={step:0,col:{},lines:[],got:new Set(),eye:false,pull:[0,0,0,0],rub:new Set(),mount:new Set()}};init();
 el.innerHTML=`<div class="l2-th"><div class="col l2-thl">${H('畫一張唐卡','')}<ol class="l2-steps">${TH.map(t=>`<li>${t.n}</li>`).join('')}</ol></div><div class="l2-easel" data-clip></div><div class="col l2-thr"><h2 class="l2-thn"></h2><p class="l2-how"></p><div class="l2-ctl"></div><p class="say l2-say" aria-live="polite"></p></div></div>`;
 const E=$('.l2-easel',el),ctl=$('.l2-ctl',el),say=$('.l2-say',el);
 const LINES=[[[200,30],[200,490]],[[30,238],[370,238]],[[30,30],[370,490]],[[370,30],[30,490]]];
 const CORN=[[50,60],[350,60],[350,460],[50,460]],PEG=[[14,18],[386,18],[386,502],[14,502]];
 const cloth=()=>{const p=CORN.map(([x,y],i)=>[x+(PEG[i][0]-x)*S.pull[i],y+(PEG[i][1]-y)*S.pull[i]]),mid=(a,b,ox,oy,k)=>`Q${(a[0]+b[0])/2+ox*k} ${(a[1]+b[1])/2+oy*k} ${b[0]} ${b[1]}`,sag=(i,j)=>1-(S.pull[i]+S.pull[j])/2;
  return`<rect x="0" y="0" width="400" height="520" fill="#7a4f2a"/><rect x="24" y="28" width="352" height="464" fill="#2b1a12"/>${p.map((c,i)=>`<path d="M${c}L${PEG[i]}" stroke="#e8d9b5" stroke-width="4"/><circle cx="${PEG[i][0]}" cy="${PEG[i][1]}" r="9" fill="#ffd15c"/>`).join('')}<path d="M${p[0]}${mid(p[0],p[1],0,60,sag(0,1))}${mid(p[1],p[2],-60,0,sag(1,2))}${mid(p[2],p[3],0,-60,sag(2,3))}${mid(p[3],p[0],60,0,sag(3,0))}Z" fill="#dccca6"/>${[0,1,2,3,4,5].map(i=>{const o=1-S.pull.reduce((a,b)=>a+b)/4;return`<path d="M${90+i*40} ${130+i*50}q30 ${24*o} 60 0t60 0" fill="none" stroke="#a8936a" stroke-width="3" opacity="${o}"/>`}).join('')}${p.map((c,i)=>S.pull[i]<1?`<circle class="l2-hd" cx="${c[0]}" cy="${c[1]}" r="24"/>`:`<text x="${c[0]+(c[0]<200?22:-22)}" y="${c[1]+(c[1]<200?36:-20)}" class="l2-ok">✓</text>`).join('')}`};
 const bumps=()=>{let s='';for(let j=0;j<8;j++)for(let i=0;i<6;i++){const n=j*6+i;if(S.rub.has(n))continue;const x=34+i*66+(n*37%17),y=34+j*64+(n*53%19);s+=`<ellipse cx="${x}" cy="${y}" rx="${30+n%3*5}" ry="${24+n%4*4}" fill="${n%2?'#c4ab7b':'#cfb98c'}" opacity=".85"/><circle cx="${x+8}" cy="${y-6}" r="4" fill="#9c8357"/>`}return s};
 const mounted=()=>{const h=k=>S.mount.has(k);return`<svg viewBox="0 0 500 720" class="l2-svg"><g class="l2-scroll">${h('brocade')?'<path d="M22 40H478V680H22Z" fill="#8c1c2c" stroke="#ffd15c" stroke-width="5"/>'+Array.from({length:14},(_,i)=>`<g fill="none" stroke="#e8b64a" stroke-width="2.5"><circle cx="36" cy="${66+i*45}" r="9"/><circle cx="464" cy="${66+i*45}" r="9"/></g>`).join('')+'<rect x="40" y="62" width="420" height="596" fill="#e8b64a"/>':''}<g transform="translate(50,100)">${thangka(S)}</g>${h('top')?'<rect x="6" y="22" width="488" height="26" rx="13" fill="#5a3418"/><path d="M90 24L250 0L410 24" fill="none" stroke="#e8d9b5" stroke-width="5"/>':''}${h('bot')?'<rect x="26" y="668" width="448" height="34" rx="17" fill="#5a3418"/><circle cx="24" cy="685" r="20" fill="#e8b64a"/><circle cx="476" cy="685" r="20" fill="#e8b64a"/>':''}</g></svg>`};
 const art_=()=>{if(S.step===6||S.step===7){E.innerHTML=mounted();E.dataset.drop='easel';return}delete E.dataset.drop;
  E.innerHTML=`<svg viewBox="0 0 400 520" class="l2-svg">${S.step===0?cloth():S.step===1?`<rect width="400" height="520" fill="#f2ead8"/>${bumps()}`:thangka(S)}${S.step===2&&S.lines.length<4?LINES[S.lines.length].map((p,i)=>`<circle class="l2-pt${i?'':' go'}" cx="${p[0]}" cy="${p[1]}" r="18"/>`).join('')+'<path id="l2str" stroke="#c0392b" stroke-width="5"/>':''}</svg>`};
 const ui=()=>{const t=TH[S.step];$$('.l2-steps li',el).forEach((li,i)=>{li.className=i<S.step?'done':i===S.step?'now':''});
  $('.l2-thn',el).textContent=t?`${S.step+1}　${t.n}`:'✓ 唐卡完成！';$('.l2-how',el).textContent=t?t.how:'你走完了畫師的七個步驟。真正畫一張，常常要好幾個月。';
  if(!t)ctl.innerHTML='<button class="bt g" data-a="again">再畫一張</button>';
  else if(t.k==='fill')ctl.innerHTML=`<div class="l2-inks">${Object.entries(PAINT).map(([k,[n,c]])=>`<button class="l2-ink2${ink===k?' sel':''}" data-ink="${k}" style="--c:${c}" ${S.col[k]?'disabled':''}><i></i>${n}${S.col[k]?' ✓':''}</button>`).join('')}</div><p class="l2-small">畫上的小字：藍、綠、紅、黃（雌黃是黃色）</p>`;
  else if(t.k==='eye')ctl.innerHTML='<button class="bt g l2-hold" data-hold><i></i><span>按住，開眼</span></button>';
  else if(t.k==='mount')ctl.innerHTML=`<div class="l2-inks">${[['brocade','織錦邊框'],['top','天桿'],['bot','地桿']].filter(([k])=>!S.mount.has(k)).map(([k,n])=>`<button class="chip" data-drag="${k}">${n}</button>`).join('')}</div>`;
  else ctl.innerHTML='<div class="meter"><i style="width:0"></i></div>';
  art_()};
 const meter=v=>{const m=$('.meter i',ctl);if(m)m.style.width=v*100+'%'};
 const nextStep=()=>{const t=TH[S.step];say.textContent='✓ '+t.say;tone([523,659,784],.4,.1);S.busy=true;down=false;from=null;art_();T.add(()=>{S.busy=false;S.step++;ink=null;ui();if(S.step===7)tone([523,659,784,1047],.9,.18)},t.k==='eye'?2600:900)};
 const svgEl=()=>$('svg',E);
 const move=e=>{if(!down||S.busy)return;const [x,y]=svgPt(svgEl(),e);
  if(S.step===0&&from!=null){const c=CORN[from],p=PEG[from],dx=p[0]-c[0],dy=p[1]-c[1];S.pull[from]=Math.max(0,Math.min(1,((x-c[0])*dx+(y-c[1])*dy)/(dx*dx+dy*dy)));if(S.pull[from]>.85){S.pull[from]=1;from=null;tone([700],.2)}art_();meter(S.pull.reduce((a,b)=>a+b)/4);if(S.pull.every(v=>v===1)){art_();nextStep()}}
  else if(S.step===1){let ch=false;for(let j=0;j<8;j++)for(let i=0;i<6;i++){const n=j*6+i,bx=34+i*66+(n*37%17),by=34+j*64+(n*53%19);if(!S.rub.has(n)&&Math.hypot(x-bx,y-by)<55){S.rub.add(n);ch=true}}if(ch){art_();meter(S.rub.size/48);if(S.rub.size>=44){for(let n=0;n<48;n++)S.rub.add(n);nextStep()}}}
  else if(S.step===2&&from){$('#l2str',E)?.setAttribute('d',`M${from}L${x} ${y}`)}
  else if(S.step===4){let ch=false;DOTS.forEach((p,i)=>{if(!S.got.has(i)&&Math.hypot(x-p[0],y-p[1])<24){S.got.add(i);ch=true}});if(ch){art_();meter(S.got.size/DOTS.length);if(S.got.size>=DOTS.length-2){DOTS.forEach((_,i)=>S.got.add(i));nextStep()}}}};
 E.onpointerdown=e=>{if(S.busy||S.step>5||S.step===3)return;down=true;try{E.setPointerCapture(e.pointerId)}catch{}const [x,y]=svgPt(svgEl(),e);
  if(S.step===0){const p=CORN.map(([cx,cy],i)=>Math.hypot(x-cx-(PEG[i][0]-cx)*S.pull[i],y-cy-(PEG[i][1]-cy)*S.pull[i]));const i=p.indexOf(Math.min(...p));from=p[i]<70&&S.pull[i]<1?i:null}
  else if(S.step===2){const [a]=LINES[S.lines.length];from=Math.hypot(x-a[0],y-a[1])<60?a:null}
  else move(e)};
 E.onpointermove=move;
 E.onpointerup=E.onpointercancel=e=>{if(!down)return;down=false;if(S.step===2&&from&&!S.busy&&e.type==='pointerup'){const [x,y]=svgPt(svgEl(),e),b=LINES[S.lines.length][1];$('#l2str',E)?.setAttribute('d','');
   if(Math.hypot(x-b[0],y-b[1])<60){S.lines.push(LINES[S.lines.length]);tone([300],.2);meter(S.lines.length/4);if(S.lines.length===4){S.got=new Set();nextStep()}else art_()}else say.textContent='✗ 要拉到另一個圓點上。'}from=null};
 E.onclick=e=>{if(S.step!==3||S.busy)return;const a=e.target.closest('[data-c]');if(!a)return;const k=a.dataset.c;if(!ink){say.textContent='先點一種顏料。';return}if(k!==ink){say.textContent=`✗ 這一塊要用${PAINT[k][0]}。`;tone([180],.25);return}S.col[k]=1;ink=null;tone([660],.2);if(Object.keys(S.col).length===4){art_();nextStep()}else ui()};
 const stopHold=()=>{clearInterval(hold);hold=null;const b=$('[data-hold]',ctl);if(b&&!S.eye){$('i',b).style.width='0';$('span',b).textContent='按住，開眼';el.querySelector('.l2-th').classList.remove('l2-hush')}};
 ctl.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-hold]');if(!b||S.busy||hold)return;try{b.setPointerCapture(e.pointerId)}catch{}let n=0;$('.l2-th',el).classList.add('l2-hush');tone([196],2.2,0,.08);
  hold=setInterval(()=>{n++;$('i',b).style.width=Math.min(100,n*4)+'%';$('span',b).textContent=n<12?'屏住呼吸…':'快好了…';if(n>=25){clearInterval(hold);hold=null;S.eye=true;art_();tone([523,784,1047,1568],1.6,.25);E.insertAdjacentHTML('beforeend','<i class="l2-ray"></i>');$('span',b).textContent='✓ 開眼了';nextStep();T.add(()=>$('.l2-th',el)?.classList.remove('l2-hush'),2500)}},90)});
 ctl.addEventListener('pointerup',stopHold);ctl.addEventListener('pointercancel',stopHold);
 pair(el,{hit(k,to){if(to!=='easel'||S.step!==6||S.busy)return;S.mount.add(k);tone([520],.2);ui();if(S.mount.size===3)nextStep()},btn(b){const d=b.dataset;if(d.ink){ink=d.ink;$$('[data-ink]',ctl).forEach(x=>x.classList.toggle('sel',x.dataset.ink===ink))}else if(d.a==='again'){T.clear();init();say.textContent='';ui()}}});
 ui();return()=>{T.clear();clearInterval(hold);unghost();hush()}}};

/* ───────── 7 五隻金翅鳥（加選） ───────── */
const BIRD=[{n:'珍寶',c:'黃',d:'南',h:'寶珠',x:'2.6%'},{n:'金剛',c:'藍',d:'東',h:'金剛杵',x:'26%'},{n:'佛陀',c:'白',d:'中央',h:'法輪',x:'50%'},{n:'蓮花',c:'紅',d:'西',h:'蓮花',x:'74%'},{n:'事業',c:'綠',d:'北',h:'劍',x:'97.4%'}];
const bird=(i,cls='')=>`<span class="l2-bird ${cls}" style="background-position:${BIRD[i].x} 40%" role="img" aria-label="${BIRD[i].c}色金翅鳥"></span>`;
function makeQs(){const o=shuf([0,1,2,3,4]),q=[];
 q.push({q:`哪一隻在「${BIRD[o[0]].d}」方？`,pics:1,a:o[0]},{q:`哪一隻手上拿著「${BIRD[o[1]].h}」？`,pics:1,a:o[1]});
 q.push({q:'這隻鳥守哪一方？',bird:o[2],o:['東','南','西','北','中央'],a:BIRD[o[2]].d},{q:'這隻鳥是哪一部？',bird:o[3],o:BIRD.map(b=>b.n),a:BIRD[o[3]].n},{q:'這隻鳥拿什麼？',bird:o[4],o:BIRD.map(b=>b.h),a:BIRD[o[4]].h});
 const p=shuf([0,1,2,3,4]);q.push({q:`「${BIRD[p[0]].d}」方的顏色是？`,o:BIRD.map(b=>b.c),a:BIRD[p[0]].c},{q:`「${BIRD[p[1]].n}」金翅鳥在哪一方？`,o:['東','南','西','北','中央'],a:BIRD[p[1]].d},{q:'金翅鳥嘴裡咬著的死對頭是誰？',o:['獅子','蛇','大象','老虎'],a:'蛇'});
 return shuf(q)}
const a7={x:1,t:'五隻金翅鳥',m:4,n:['先給 30 秒看清楚五隻鳥的顏色和手上的東西，再開始。','可以分兩隊輪流搶答。連續答對有加分。','配色依院藏清代《龍藏經》的五部金翅鳥；別的經典可能不同。'],
d(el){const T=timers();let qs,i,score,combo,tick=null,left=0;
 const study=()=>{clearInterval(tick);el.innerHTML=`${H('五隻金翅鳥','院藏《龍藏經》的護法鳥。先記住顏色、方位和手上的東西。')}<div class="l2-jc"><img src="${pic('jinchi')}" alt="龍藏經五部金翅鳥"></div><div class="l2-five">${BIRD.map(b=>`<div><b>${b.n}部</b><span>${b.c}・${b.d}</span><span>拿${b.h}</span></div>`).join('')}</div><div class="row"><button class="bt g" data-a="go">蓋住答案，開始快問快答</button></div>`};
 const start=()=>{qs=makeQs();i=0;score=0;combo=0;ask()};
 const ask=()=>{clearInterval(tick);if(i>=qs.length)return end();const q=qs[i];left=150;
  el.innerHTML=`<div class="l2-qh"><h1>第 ${i+1}／${qs.length} 題</h1><p class="l2-score">得分 <b>${score}</b>${combo>1?`　連對 ${combo}`:''}</p></div><div class="meter"><i style="width:100%"></i></div><p class="l2-qt">${q.q}</p>${q.pics?`<div class="l2-birds">${[0,1,2,3,4].map(k=>`<button data-pick="${k}">${bird(k)}<em></em></button>`).join('')}</div>`:`<div class="l2-ans">${q.bird!=null?bird(q.bird,'big'):''}<div class="l2-opts">${q.o.map(o=>`<button class="bt" data-pick="${o}">${o}</button>`).join('')}</div></div>`}<p class="say l2-say" aria-live="polite"></p><div class="row l2-nx"></div>`;
  tick=setInterval(()=>{left--;const m=$('.meter i',el);if(m)m.style.width=left/1.5+'%';if(left<=0)answer(null)},100)};
 const answer=v=>{clearInterval(tick);const q=qs[i],ok=v!=null&&String(v)===String(q.a),secs=left;
  $$('[data-pick]',el).forEach(b=>{b.disabled=true;const right=b.dataset.pick===String(q.a);if(right){b.classList.add('ok');(($('em',b)||b)).insertAdjacentText('beforeend',' ✓')}else if(b.dataset.pick===String(v)){b.classList.add('no');($('em',b)||b).insertAdjacentText('beforeend',' ✗')}});
  if(ok){combo++;score+=100+Math.round(secs/3)+(combo>1?20*(combo-1):0);tone([660,990],.3,.09)}else{combo=0;tone([180],.3)}
  $('.l2-score b',el).textContent=score;$('.l2-say',el).textContent=v==null?'✗ 時間到！':ok?'✓ 答對了！':'✗ 再記一下。';$('.l2-nx',el).innerHTML=`<button class="bt g" data-a="next">${i<qs.length-1?'下一題':'看成績'}</button>`};
 const end=()=>{el.innerHTML=`${H(`快問快答完成：${score} 分`,'五部金翅鳥依密教五部排列，每一隻都踩著、咬著大蛇。蛇是金翅鳥的宿敵。')}<div class="l2-jc"><img src="${pic('jinchi')}" alt="龍藏經五部金翅鳥"></div><div class="l2-five">${BIRD.map(b=>`<div><b>${b.n}部</b><span>${b.c}・${b.d}</span><span>拿${b.h}</span></div>`).join('')}</div><div class="row"><button class="bt g" data-a="go">再玩一次</button><button class="bt l" data-a="back">回去看圖</button></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.a==='go')start();else if(d.a==='back')study();else if(d.a==='next'){i++;ask()}else if(d.pick!=null)answer(d.pick)};
 study();return()=>{clearInterval(tick);T.clear();hush()}}};

/* ───────── 5 最緊張的一刻 ───────── */
// 漫畫貼紙（自畫，示意）
const INK='#3a1c10';
const trident=`<path d="M0 70V-56M-22 -74Q-24 -46 0 -46Q24 -46 22 -74M0 -46V-84" fill="none" stroke="#6b4a1e" stroke-width="7" stroke-linecap="round"/>`;
function goddess(pose){
 const arm=(x,y,cx,cy,item='')=>`<path d="M${x<0?-14:14} -28Q${cx} ${cy} ${x} ${y}" fill="none" stroke="#e8a55a" stroke-width="9" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="7" fill="#e8a55a" stroke="${INK}" stroke-width="2"/>${item?`<g transform="translate(${x},${y})">${item}</g>`:''}`;
 const sword='<path d="M0 6L6 -40L12 -40L8 8Z" fill="#cfd6dd" stroke="#3a1c10" stroke-width="2"/>',wheel='<circle cy="-14" r="14" fill="none" stroke="#e3a62b" stroke-width="5"/>',shield='<circle r="17" fill="#8a2a16" stroke="#ffd15c" stroke-width="4"/>',bow='<path d="M0 -28Q26 0 0 28Z" fill="none" stroke="#6b4a1e" stroke-width="5"/>';
 let a='';
 if(pose==='ride')a=arm(-58,-58,-40,-20,sword)+arm(58,-58,40,-20,wheel)+arm(-56,4,-46,-32,shield)+arm(56,4,46,-32,bow);
 else if(pose==='strike')a=arm(-54,-66,-34,-30,sword)+arm(54,-60,40,-40,wheel)+arm(-52,0,-46,-34,shield)+`<g transform="translate(36,6) rotate(146) scale(.95)">${trident}</g>`+arm(30,0,48,-30);
 else a=arm(-46,-64,-52,-30,'<path d="M0 -4q-14 -22 0 -26q14 4 0 26" fill="#f2a3b3" stroke="#8a1f3d" stroke-width="2"/>')+arm(52,-48,48,-20,wheel)+arm(-44,12,-44,-22)+`<g transform="translate(52,0) scale(.8)">${trident}</g>`+arm(50,4,40,-6);
 return a+`<path d="M-18 -34Q0 -44 18 -34L14 4H-14Z" fill="#c5322b" stroke="${INK}" stroke-width="3"/><path d="M-18 4Q-36 34 -30 58L-4 50L0 24L8 50L34 58Q36 30 18 4Z" fill="#e3a62b" stroke="${INK}" stroke-width="3"/><circle cy="-56" r="18" fill="#e8a55a" stroke="${INK}" stroke-width="3"/><path d="M-18 -64l4 -24 8 12 6 -18 6 18 8 -12 4 24Q0 -74 -18 -64Z" fill="#ffd15c" stroke="${INK}" stroke-width="2.5"/><path d="M-10 -58q4 -3 8 0M2 -58q4 -3 8 0M-5 -46q5 ${pose==='calm'?5:-1} 10 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`}
const bhead=`<path d="M-24 -6Q-24 -30 0 -30Q24 -30 24 -6L14 28Q0 40 -14 28Z" fill="#5a5560" stroke="${INK}" stroke-width="3"/><path d="M-20 -20Q-58 -22 -52 -54Q-40 -32 -16 -30M20 -20Q58 -22 52 -54Q40 -32 16 -30" fill="#efe3c8" stroke="${INK}" stroke-width="3"/><ellipse cy="22" rx="14" ry="10" fill="#b79aa0" stroke="${INK}" stroke-width="2"/><circle cx="-10" cy="-8" r="4" fill="#fff"/><circle cx="10" cy="-8" r="4" fill="#fff"/>`;
const bbody=`<path d="M-24 22v34M-2 28v30M40 28v30M62 22v34" stroke="#3d3942" stroke-width="14" stroke-linecap="round"/><ellipse cx="22" cy="6" rx="56" ry="32" fill="#5a5560" stroke="${INK}" stroke-width="3"/><path d="M76 -4q24 4 14 34" fill="none" stroke="#3d3942" stroke-width="8" stroke-linecap="round"/>`;
const demon=`<path d="M-18 30Q-22 -6 0 -8Q22 -6 18 30Z" fill="#7a8f3a" stroke="${INK}" stroke-width="3"/><circle cy="-24" r="17" fill="#8fa646" stroke="${INK}" stroke-width="3"/><path d="M-14 -36l-6 -14 14 8M14 -36l6 -14 -14 8" fill="#1f1a14" stroke="${INK}" stroke-width="2"/><path d="M-10 -28l8 4M10 -28l-8 4M-7 -14q7 -6 14 0" stroke="${INK}" stroke-width="3" fill="none"/>`;
const ST={
 g_ride:['女神衝上前',goddess('ride')],g_strike:['女神刺下三叉戟',goddess('strike')],g_calm:['女神收起武器',goddess('calm')],
 b_charge:['魔牛衝過來',`<g transform="translate(-10,0)">${bbody}<g transform="translate(-40,-4) rotate(18)">${bhead}</g></g><path d="M80 30h26M84 46h30M80 60h22" stroke="#8a7a66" stroke-width="5" stroke-linecap="round"/>`],
 b_cut:['牛頭被砍落',`<g transform="translate(0,-8)">${bbody}<ellipse cx="-30" cy="-6" rx="10" ry="17" fill="#8a2a16" stroke="${INK}" stroke-width="3"/><g transform="translate(-72,42) rotate(-40) scale(.8)">${bhead}</g></g>`],
 b_down:['魔牛倒下',`<g transform="translate(0,20) rotate(180)">${bbody}</g><g transform="translate(-62,32) rotate(-95) scale(.75)">${bhead}</g>`],
 d_hide:['惡魔躲在牛身裡',`<g transform="scale(.8)">${bbody}<g transform="translate(-44,-2)">${bhead}</g></g><circle cx="20" cy="4" r="22" fill="#fff" opacity=".9"/><g transform="translate(20,6) scale(.48)">${demon}</g>`],
 d_out:['惡魔從牛身鑽出',`<g transform="translate(0,14) scale(.85)">${bbody}</g><g transform="translate(-28,-22) rotate(-16)">${demon}</g><path d="M-62 -40l-14 -10M-50 -68l-4 -16M8 -60l12 -12" stroke="#f28a1c" stroke-width="5" stroke-linecap="round"/>`],
 d_done:['惡魔認輸了',`<g transform="translate(0,6)">${demon}<path d="M-18 8L0 -2L18 8" fill="none" stroke="#8fa646" stroke-width="9" stroke-linecap="round"/></g>`],
 lion:['獅子撲上去',`<path d="M-30 20v30M-8 26v26M22 26v26M42 18v32" stroke="#b9781f" stroke-width="12" stroke-linecap="round"/><ellipse cx="10" cy="8" rx="44" ry="24" fill="#e0a030" stroke="${INK}" stroke-width="3"/><path d="M50 0q30 -6 24 -36" fill="none" stroke="#b9781f" stroke-width="7" stroke-linecap="round"/><circle cx="-34" cy="-8" r="32" fill="#a85a18" stroke="${INK}" stroke-width="3"/><circle cx="-36" cy="-6" r="20" fill="#f0bc55" stroke="${INK}" stroke-width="2.5"/><path d="M-46 -10h.1M-30 -10h.1" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-46 4q8 12 20 0" fill="#8a2a16" stroke="${INK}" stroke-width="2.5"/>`],
 bang:['碰！',`<path d="M0 -62L14 -26L52 -42L34 -8L68 6L30 16L42 54L8 30L-12 62L-18 28L-56 40L-34 8L-66 -14L-28 -18L-34 -52L-10 -28Z" fill="#ffd15c" stroke="#c5322b" stroke-width="5"/><text y="13" text-anchor="middle" font-size="38" font-weight="900" fill="#8a1f14">碰！</text>`]};
const BOX={g_ride:'-80 -104 160 170',g_strike:'-80 -110 160 190',g_calm:'-72 -106 154 176',b_charge:'-90 -66 210 140',b_cut:'-108 -48 216 120',b_down:'-92 -40 196 116',d_hide:'-70 -46 160 100',d_out:'-80 -92 190 160',d_done:'-44 -56 88 104',lion:'-70 -46 150 106',bang:'-70 -66 140 132'};
const PANELS=[{n:'前一秒',set:['g_ride','b_charge','d_hide','lion','bang'],caps:['看招！','誰也打不贏我！','哼，我藏得很好。']},
 {n:'這一刻',set:['g_strike','b_cut','d_out','lion','bang'],caps:['就是現在！','糟了，被發現了！','碰！']},
 {n:'後一秒',set:['g_calm','b_down','d_done','lion','bang'],caps:['世界安全了。','我認輸了。','大家歡呼！']}];
const HOME={g:[300,170],b:[140,215],d:[150,180],l:[300,245],bang:[210,90]};
const home_=k=>HOME[k==='lion'?'l':k==='bang'?'bang':k[0]];
const a5={t:'最緊張的一刻',m:7,n:['故事：魔牛很難打敗，女神杜爾迦出馬。牛身裡的惡魔現身時，她用三叉戟刺下去。','分三組各排一格，再請大家投票：雕刻家會選哪一格？','暴力畫面點到為止。重點是「一尊像只能停在一秒，你選哪一秒？」'],
d(el){const T=timers();let p=0,sel=null,px=0,py=0,hands=new Set(),arms=0;const S=PANELS.map(()=>({st:{},cap:''}));
 const panel=(i,cls='')=>`<svg viewBox="0 0 420 300" class="${cls}" preserveAspectRatio="xMidYMid meet"><rect width="420" height="300" fill="${['#cfe3ee','#f7d9a8','#e3ead0'][i]}"/><path d="M0 250Q110 232 210 252T420 244V300H0Z" fill="${['#9dbb78','#c98a4f','#9dbb78'][i]}"/>${Object.entries(S[i].st).sort((a,b)=>order(a[0])-order(b[0])).map(([k,[x,y]])=>`<g class="l2-sk" data-k="${k}" transform="translate(${x},${y})">${ST[k][1]}</g>`).join('')}${S[i].cap?`<g><rect x="10" y="8" width="${S[i].cap.length*27+34}" height="48" rx="22" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="27" y="41" font-size="27" font-weight="700" fill="${INK}">${S[i].cap}</text></g>`:''}</svg>`;
 const order=k=>['b_down','b_charge','b_cut','d_hide','d_out','d_done','g_ride','g_strike','g_calm','lion','bang'].indexOf(k);
 const ready=i=>{const k=Object.keys(S[i].st);return k.some(x=>x[0]==='g')&&k.some(x=>x[0]==='b'&&x!=='bang'||x[0]==='d')};
 const make=()=>{const P_=PANELS[p];el.innerHTML=`${H('最緊張的一刻','做三格漫畫。把貼紙拖進畫面（點一下也可以），每格要有女神和對手。')}<div class="l2-du"><div class="col l2-strips">${PANELS.map((q,i)=>`<button class="l2-strip${i===p?' on':''}" data-p="${i}">${panel(i)}<b>${q.n}${ready(i)?' ✓':''}</b></button>`).join('')}</div><div class="l2-stage" data-drop="stage">${panel(p,'l2-canvas')}<b class="l2-tag">${P_.n}</b></div><div class="col l2-tray"><div class="l2-stks">${P_.set.map(k=>`<button class="l2-stk${S[p].st[k]?' used':''}" data-drag="${k}" aria-label="${ST[k][0]}"><svg viewBox="${BOX[k]}">${ST[k][1]}</svg><span>${ST[k][0]}</span></button>`).join('')}</div><div class="l2-caps">${P_.caps.map(c=>`<button class="bt${S[p].cap===c?' g':''}" data-cap="${c}">${c}</button>`).join('')}</div></div></div><div class="row"><button class="bt l" data-a="clear">清掉這一格</button><button class="bt g" data-a="done" ${[0,1,2].every(ready)?'':'disabled'}>漫畫完成，看雕刻家選哪一格</button><button class="bt l" data-a="skip">直接看文物</button></div>`};
 el.addEventListener('pointerup',e=>{px=e.clientX;py=e.clientY;},true);
 const guess=()=>{el.innerHTML=`${H('雕刻家只能停住一秒','一尊銅像不會動。你覺得文物停在哪一格？')}<div class="l2-three">${PANELS.map((q,i)=>`<button data-g="${i}">${panel(i)}<b>${q.n}</b></button>`).join('')}</div><p class="say l2-say" aria-live="polite">全班舉手表決，再點一格。</p>`};
 const DU=P.durga,HANDS=[[51,57],[71,56]];
 const reveal=()=>{hands=new Set();el.innerHTML=`<div class="l2-rv"><div class="l2-dpic" data-clip><div class="l2-dbox"><img src="${pic(DU.f)}" alt="杜爾迦砍殺水牛魔石雕">${HANDS.map(([x,y],i)=>`<button class="l2-hand" data-h="${i}" style="left:${x}%;top:${y}%" aria-label="第 ${i+1} 隻手"></button>`).join('')}<div class="l2-tags"></div></div></div><div class="col l2-rside">${H('真正的文物','外館延伸：9～10 世紀北印度石雕。展場展出的是故宮另一件孟加拉造像。')}<div class="card l2-ans2"></div><p class="l2-q">任務一：女神現在看得清楚的手有幾隻？<br>在圖上一隻一隻點出來。</p><p class="say l2-say" aria-live="polite">已經找到 0 隻手</p><div class="l2-find">${DU.pts.map((p,i)=>`<button class="bt" data-pt="${i}">找一找：${p.t}</button>`).join('')}</div><div class="row"><button class="bt l" data-a="back">回漫畫</button></div></div></div>`;
  $('.l2-ans2',el).innerHTML='<h2>停在「這一刻」</h2><p>牛頭已經砍下，惡魔剛從牛身現形，女神正用力制住他。下一秒的勝負，留給你想像。</p>'};
 const revealBtn=b=>{const d=b.dataset;if(d.h!=null){hands.add(d.h);b.classList.add('on');b.textContent=hands.size;tone([520+hands.size*140],.25);$('.l2-say',el).textContent=hands.size<2?`已經找到 ${hands.size} 隻手`:'✓ 兩隻手都在壓制惡魔。石雕有殘缺，原本可能不只兩隻。傳說中眾神給她武器，所以常見很多隻手。'}
  else if(d.pt!=null){const p=DU.pts[d.pt];$('.l2-tags',el).innerHTML=`<i style="left:${p.x}%;top:${p.y+9}%">${p.t}</i>`;b.classList.add('on');tone([660],.2)}
  else if(d.g!=null){const ok=+d.g===1;$('.l2-say',el).textContent=ok?'✓ 你和雕刻家選了同一格！':'✗ 這件石雕選的不是這格。';b.classList.add(ok?'ok':'no');$('b',b).textContent=PANELS[d.g].n+(ok?' ✓':' ✗');T.add(reveal,ok?1400:1800)}};
 pair(el,{hit(k,to){if(to!=='stage'||!ST[k])return;const svg=$('.l2-canvas',el),r=svg.getBoundingClientRect();let pos=home_(k);
    if(px>r.left&&px<r.right&&py>r.top&&py<r.bottom){const [x,y]=svgPt(svg,{clientX:px,clientY:py});const c=$(`[data-drag="${k}"]`,el).getBoundingClientRect();if(!(px>c.left&&px<c.right&&py>c.top&&py<c.bottom)){const at=[Math.max(60,Math.min(360,x)),Math.max(70,Math.min(250,y))];if(at.every(Number.isFinite))pos=at}}
    const tapAt=Math.abs(px-(r.left+r.width/2))<1;S[p].st[k]=tapAt?home_(k):pos;tone([520],.15);make()},
  btn(b){const d=b.dataset;
   if(d.p!=null){p=+d.p;make()}else if(d.cap){S[p].cap=S[p].cap===d.cap?'':d.cap;make()}else if(d.a==='clear'){S[p]={st:{},cap:''};make()}else if(d.a==='done')guess();else if(d.a==='skip'){reveal()}else if(d.a==='back')make();else revealBtn(b)}});
 let mv=null;
 el.addEventListener('pointerdown',e=>{const g=e.target.closest('.l2-canvas .l2-sk');if(!g)return;mv=g;try{el.setPointerCapture(e.pointerId)}catch{}});
 el.addEventListener('pointermove',e=>{if(!mv)return;const [x,y]=svgPt(mv.ownerSVGElement,e),at=[Math.max(50,Math.min(370,x)),Math.max(60,Math.min(260,y))];S[p].st[mv.dataset.k]=at;mv.setAttribute('transform',`translate(${at})`)});
 const up=()=>{if(mv){mv=null;make()}};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 make();return()=>{T.clear();unghost();hush()}}};

LES[2]={wall:'#7a2f1c',deep:'#3d140b',home:'hm_tara',homePos:'50% 30%',cover:{h:'穿越<br>喜瑪拉雅',p:'一座很高的山，擋得住一尊佛嗎？',img:'hm_tara',pos:'50% 35%',alt:'綠度母唐卡',n:['開場問：你覺得喜瑪拉雅山是一道牆，還是一條路？','展覽展出 6 到 19 世紀的作品。按右下角「下一頁」開始。']},
items:D.items,quiz:D.quiz,acts:[a1,a2,a3,a4,a5,a6,a7]}}

;
/* ch/d3.js */
// 第 3 節 明官窯瓷器：內容資料
window.D3={
 "items": [
  {
   "t": "雞缸杯",
   "d": "明 成化・鬥彩瓷・高3.7、口徑8.2公分",
   "pos": "30% 50%",
   "th": "mg_ji_sq",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故瓷005190",
   "im": [
    {
     "f": "mg_ji_c",
     "w": 1100,
     "h": 660,
     "c": "公雞、母雞帶著小雞",
     "s": [
      {
       "x": 22,
       "y": 63,
       "t": "公雞",
       "n": "紅冠高高，尾巴是深色長羽毛。"
      },
      {
       "x": 49,
       "y": 66,
       "t": "母雞",
       "n": "低著頭，像在幫小雞找蟲吃。"
      },
      {
       "x": 40,
       "y": 82,
       "t": "小雞",
       "n": "只填嫩黃色，線條又淡又輕。"
      },
      {
       "x": 75,
       "y": 47,
       "t": "紅花",
       "n": "花和石頭，讓杯子像一座小花園。"
      },
      {
       "x": 50,
       "y": 31,
       "t": "青線",
       "n": "口沿畫三道青線。"
      }
     ]
    },
    {
     "f": "mg_ji_hen",
     "w": 900,
     "h": 805,
     "c": "母雞和小雞特寫",
     "s": [
      {
       "x": 48,
       "y": 35,
       "t": "母雞",
       "n": "羽毛分好幾層上色。"
      },
      {
       "x": 25,
       "y": 12,
       "t": "小雞",
       "n": "一家人圍在媽媽身邊。"
      }
     ]
    },
    {
     "f": "mg_ji_cock",
     "w": 1100,
     "h": 974,
     "c": "公雞特寫"
    },
    {
     "f": "mg_ji_2_c",
     "w": 1100,
     "h": 658,
     "c": "轉一個角度看"
    },
    {
     "f": "mg_ji_mark",
     "w": 900,
     "h": 877,
     "c": "底款：大明成化年製"
    },
    {
     "f": "mg_ji_box",
     "w": 1186,
     "h": 884,
     "c": "清宮收藏用的盒子，裝著一對雞缸杯"
    }
   ],
   "x": [
    [
     "杯子很小，口徑只有8公分左右。",
     "找一找：公雞、母雞、小雞在哪裡。"
    ],
    [
     "為什麼皇帝的杯子要畫一家子雞？",
     "這麼薄的小杯子，你敢拿來喝水嗎？"
    ],
    [
     "有一種說法：成化皇帝為了討萬貴妃歡心而燒。這是傳說。",
     "2014年，香港拍賣一只雞缸杯，賣了2億8千萬港元。那不是故宮這一只。"
    ]
   ]
  },
  {
   "t": "人物紋扁壺",
   "d": "明 永樂・青花瓷・高29.7公分",
   "pos": "50% 55%",
   "th": "mg_yr_c",
   "ext": "新聞預告展出",
   "src": "國立故宮博物院 故瓷012549",
   "im": [
    {
     "f": "mg_yr_c",
     "w": 859,
     "h": 1100,
     "c": "邊跳邊演奏",
     "s": [
      {
       "x": 32,
       "y": 21,
       "t": "如意耳",
       "n": "兩個耳朵彎彎的，像如意。"
      },
      {
       "x": 49,
       "y": 12,
       "t": "蕉葉紋",
       "n": "細細的脖子畫一圈蕉葉。"
      },
      {
       "x": 37,
       "y": 45,
       "t": "遠山",
       "n": "遠山的畫法像水墨畫。"
      },
      {
       "x": 15,
       "y": 59,
       "t": "吹笛",
       "n": "這個人正在吹笛子。"
      },
      {
       "x": 46,
       "y": 62,
       "t": "跳舞",
       "n": "甩著長袖，抬腳跳舞。"
      },
      {
       "x": 82,
       "y": 57,
       "t": "手鼓",
       "n": "他拿著手鼓打拍子。"
      }
     ]
    },
    {
     "f": "mg_yr_2_c",
     "w": 803,
     "h": 1100,
     "c": "斜看扁扁的壺身"
    },
    {
     "f": "mg_yr_3_c",
     "w": 684,
     "h": 1100,
     "c": "側面看，壺身很扁"
    },
    {
     "f": "mg_yr_dance",
     "w": 1100,
     "h": 1000,
     "c": "跳舞的人（放大）"
    }
   ],
   "x": [
    [
     "壺上的人在做什麼？",
     "數一數，這一面有幾個人？"
    ],
    [
     "他們的穿著像哪裡的人？"
    ],
    [
     "扁壺的造型學自中東，畫法卻是中國的水墨風。",
     "新聞說，這種壺全世界只知道兩件，故宮有一件。"
    ]
   ]
  },
  {
   "t": "青花龍紋盤",
   "d": "明 宣德・青花瓷・口徑19.3公分",
   "pos": "50% 50%",
   "th": "mg_xd_top_c",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故瓷009700",
   "im": [
    {
     "f": "mg_xd_top_c",
     "w": 1100,
     "h": 1070,
     "c": "盤子裡面",
     "s": [
      {
       "x": 46,
       "y": 34,
       "t": "龍頭",
       "n": "盤心的龍昂著頭大步走。"
      },
      {
       "x": 14,
       "y": 50,
       "t": "盤邊龍",
       "n": "盤壁還有兩條龍。"
      },
      {
       "x": 76,
       "y": 50,
       "t": "雙圈",
       "n": "青色圓圈把畫面分成兩層。"
      },
      {
       "x": 31,
       "y": 18.5,
       "t": "牡丹",
       "n": "龍在花葉中穿來穿去。"
      }
     ]
    },
    {
     "f": "mg_xd_c",
     "w": 1100,
     "h": 470,
     "c": "側面：外壁也畫龍"
    },
    {
     "f": "mg_xd_mark",
     "w": 900,
     "h": 809,
     "c": "底款：大明宣德年製"
    }
   ],
   "x": [
    [
     "數一數，你看到幾條龍？",
     "藍色很濃，有些地方帶深色斑點。"
    ],
    [
     "在圓盤上畫龍，身體要怎麼彎？"
    ],
    [
     "底部寫著六個字，外面加兩圈。",
     "看到年號，就知道是哪位皇帝在位時做的。"
    ]
   ]
  },
  {
   "t": "寶石紅僧帽壺",
   "d": "明 宣德・紅釉瓷・通高19.2公分",
   "pos": "50% 45%",
   "th": "mg_red",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故瓷017764",
   "im": [
    {
     "f": "mg_red",
     "w": 718,
     "h": 981,
     "c": "口像僧人的帽子",
     "s": [
      {
       "x": 58,
       "y": 25,
       "t": "僧帽口",
       "n": "口緣一折一折，像僧人的帽子。"
      },
      {
       "x": 15,
       "y": 31,
       "t": "尖嘴",
       "n": "倒水的嘴又尖又長。"
      },
      {
       "x": 48,
       "y": 64,
       "t": "紅釉",
       "n": "整件是深深的紅色。"
      },
      {
       "x": 89,
       "y": 43,
       "t": "白邊",
       "n": "邊邊角角露出一道白邊。"
      }
     ]
    }
   ],
   "x": [
    [
     "為什麼邊邊是白色的？",
     "紅色厚的地方和薄的地方，有什麼不同？"
    ],
    [
     "這個壺的形狀像什麼帽子？"
    ],
    [
     "壺底後來被刻上乾隆皇帝寫的詩。",
     "紅釉靠銅發色，很難燒得漂亮。"
    ]
   ]
  },
  {
   "t": "嬌黃釉盤",
   "d": "明 弘治・黃釉瓷・口徑21.7公分",
   "pos": "50% 50%",
   "th": "mg_hz_c",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故瓷002902",
   "im": [
    {
     "f": "mg_hz_c",
     "w": 1100,
     "h": 508,
     "c": "整個都是黃色",
     "s": [
      {
       "x": 50,
       "y": 30,
       "t": "內壁",
       "n": "裡外都上黃釉，沒有圖案。"
      },
      {
       "x": 30,
       "y": 55,
       "t": "口沿",
       "n": "口沿薄而細緻。"
      },
      {
       "x": 65,
       "y": 68,
       "t": "嬌黃",
       "n": "顏色乾淨明亮。"
      }
     ]
    },
    {
     "f": "mg_hz_mark",
     "w": 900,
     "h": 843,
     "c": "底款：大明弘治年製"
    }
   ],
   "x": [
    [
     "沒有花紋，只看顏色。",
     "盤底是什麼顏色？"
    ],
    [
     "只用一個顏色，為什麼也很珍貴？"
    ],
    [
     "黃色是官家的色彩，明代中期曾禁止民間使用。",
     "弘治朝的黃釉最明淨，叫作「嬌黃」。"
    ]
   ]
  },
  {
   "t": "天馬五彩罐",
   "d": "明 嘉靖・五彩瓷・高15.6公分",
   "pos": "50% 55%",
   "th": "mg_jj_c",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故瓷005398",
   "im": [
    {
     "f": "mg_jj_c",
     "w": 1004,
     "h": 1100,
     "c": "紅色天馬在雲和浪之間",
     "s": [
      {
       "x": 45,
       "y": 72,
       "t": "天馬",
       "n": "罐身一圈畫了四匹天馬。"
      },
      {
       "x": 50,
       "y": 11,
       "t": "蓋子",
       "n": "蓋面畫六朵花。"
      },
      {
       "x": 50,
       "y": 39,
       "t": "纏枝花",
       "n": "肩膀上是連成一圈的花。"
      },
      {
       "x": 33,
       "y": 83,
       "t": "波浪",
       "n": "綠色浪花在馬腳下翻。"
      },
      {
       "x": 62,
       "y": 49,
       "t": "紅線",
       "n": "紅線把圖案分成一層一層。"
      }
     ]
    },
    {
     "f": "mg_jj_mark",
     "w": 749,
     "h": 900,
     "c": "底款：大明嘉靖年製"
    }
   ],
   "x": [
    [
     "找找看天馬。牠有翅膀嗎？",
     "這個罐子用了哪幾種顏色？"
    ],
    [
     "看不到的另外幾匹馬，可能在做什麼？"
    ],
    [
     "五彩是紅、綠、黃等顏色一起上場。",
     "罐底用青花寫上嘉靖年號。"
    ]
   ]
  },
  {
   "t": "萬曆五彩龍罐",
   "d": "明 萬曆・五彩瓷・附蓋小罐",
   "pos": "50% 55%",
   "th": "mg_wl_c",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故瓷005953",
   "im": [
    {
     "f": "mg_wl_c",
     "w": 993,
     "h": 1100,
     "c": "小小一罐，畫得滿滿",
     "s": [
      {
       "x": 46,
       "y": 60,
       "t": "紅龍",
       "n": "菱形框裡有一條雲龍。"
      },
      {
       "x": 51,
       "y": 7,
       "t": "花苞鈕",
       "n": "蓋子頂上像一個蓮花苞。"
      },
      {
       "x": 46,
       "y": 22,
       "t": "蓋上的龍",
       "n": "蓋面畫兩條龍搶珠。"
      },
      {
       "x": 48,
       "y": 89,
       "t": "蓮瓣",
       "n": "底下一圈像花瓣。"
      }
     ]
    },
    {
     "f": "mg_wl_mark",
     "w": 745,
     "h": 900,
     "c": "底款：大明萬曆年製"
    }
   ],
   "x": [
    [
     "這麼多圖案，你第一眼看到什麼？"
    ],
    [
     "畫得滿滿的和空白多的，你喜歡哪一種？"
    ],
    [
     "故宮說它是萬曆時期很典型的作品。",
     "以前它被叫作「茶葉罐」。"
    ]
   ]
  }
 ],
 "quiz": [
  {
   "p": 100,
   "q": "明代專門幫皇帝燒瓷器的地方在哪裡？",
   "o": [
    "景德鎮",
    "北京城內",
    "臺南"
   ],
   "a": 0,
   "e": "御窯廠設在江西景德鎮。"
  },
  {
   "p": 100,
   "q": "雞缸杯上畫的是什麼？",
   "o": [
    "鴨子戲水",
    "公雞、母雞和小雞",
    "兩條龍"
   ],
   "a": 1,
   "e": "一家子雞，配上花和石頭。"
  },
  {
   "p": 100,
   "q": "青花瓷的藍色，來自哪一種原料？",
   "o": [
    "藍色花汁",
    "墨汁",
    "含鈷的顏料"
   ],
   "a": 2,
   "e": "鈷料高溫燒過就發出藍色。"
  },
  {
   "p": 100,
   "q": "雞缸杯底部的字是？",
   "o": [
    "大明成化年製",
    "大清乾隆年製",
    "大明萬曆年製"
   ],
   "a": 0,
   "e": "成化年間的官窯款。"
  },
  {
   "p": 100,
   "q": "這次新展的甜白高足碗，透光時碗底會出現什麼？",
   "o": [
    "鳳凰",
    "犀牛",
    "金魚"
   ],
   "a": 1,
   "e": "新聞預告展品。犀牛當時是進宮的珍稀動物。"
  },
  {
   "p": 200,
   "q": "青花的花紋，是畫在釉的哪裡？",
   "o": [
    "釉的上面",
    "瓶子裡面",
    "釉的下面"
   ],
   "a": 2,
   "e": "先畫再罩透明釉，叫釉下彩。"
  },
  {
   "p": 200,
   "q": "鬥彩要進窯燒幾次？",
   "o": [
    "兩次",
    "一次",
    "完全不用燒"
   ],
   "a": 0,
   "e": "先高溫燒青花，填彩後再低溫燒。"
  },
  {
   "p": 200,
   "q": "寶石紅的紅色，主要靠哪種金屬發色？",
   "o": [
    "鐵",
    "銅",
    "金"
   ],
   "a": 1,
   "e": "銅紅對溫度和窯內空氣很敏感。"
  },
  {
   "p": 200,
   "q": "御窯廠燒壞或落選的瓷器，常怎麼處理？",
   "o": [
    "便宜賣掉",
    "送給工匠帶回家",
    "打碎埋起來"
   ],
   "a": 2,
   "e": "怕流到民間。考古挖出後還能拼回。"
  },
  {
   "p": 200,
   "q": "甜白瓷是哪一朝有名的作品？",
   "o": [
    "永樂",
    "萬曆",
    "正德"
   ],
   "a": 0,
   "e": "永樂白瓷潔白溫潤，有「甜白」之稱。"
  },
  {
   "p": 300,
   "q": "燒青花瓷的窯溫大約幾度？",
   "o": [
    "100度",
    "1300度",
    "5000度"
   ],
   "a": 1,
   "e": "大約1300度。"
  },
  {
   "p": 300,
   "q": "永樂人物紋扁壺的造型，學自哪裡？",
   "o": [
    "中東",
    "日本",
    "歐洲"
   ],
   "a": 0,
   "e": "造型學自中東，紋飾是中國式樣。"
  },
  {
   "p": 300,
   "q": "本節甜白碗上的「永樂年製」是什麼字體？",
   "o": [
    "草書",
    "楷書",
    "篆書"
   ],
   "a": 2,
   "e": "碗心刻著四個篆字。"
  },
  {
   "p": 300,
   "q": "天馬五彩罐是哪一朝的作品？",
   "o": [
    "宣德",
    "嘉靖",
    "弘治"
   ],
   "a": 1,
   "e": "底款寫「大明嘉靖年製」。"
  },
  {
   "p": 300,
   "q": "鬥彩的圖案輪廓，先用什麼畫？",
   "o": [
    "金粉",
    "紅彩",
    "青花"
   ],
   "a": 2,
   "e": "青花畫輪廓，燒好後再填彩。"
  }
 ],
 "pics": {
  "marks": [
   {
    "f": "mg_yl_mark",
    "年號": "永樂",
    "reign": "永樂",
    "字": "永樂年製",
    "體": "篆書",
    "w": 900,
    "h": 755
   },
   {
    "f": "mg_xd_mark",
    "年號": "宣德",
    "reign": "宣德",
    "字": "大明宣德年製",
    "體": "楷書",
    "w": 900,
    "h": 809
   },
   {
    "f": "mg_ji_mark",
    "年號": "成化",
    "reign": "成化",
    "字": "大明成化年製",
    "體": "楷書",
    "w": 900,
    "h": 877
   },
   {
    "f": "mg_hz_mark",
    "年號": "弘治",
    "reign": "弘治",
    "字": "大明弘治年製",
    "體": "楷書",
    "w": 900,
    "h": 843
   },
   {
    "f": "mg_zd_mark",
    "年號": "正德",
    "reign": "正德",
    "字": "正德年製",
    "體": "楷書",
    "w": 874,
    "h": 900
   },
   {
    "f": "mg_jj_mark",
    "年號": "嘉靖",
    "reign": "嘉靖",
    "字": "大明嘉靖年製",
    "體": "楷書",
    "w": 749,
    "h": 900
   },
   {
    "f": "mg_wl_mark",
    "年號": "萬曆",
    "reign": "萬曆",
    "字": "大明萬曆年製",
    "體": "楷書",
    "w": 745,
    "h": 900
   },
   {
    "f": "mg_grape_mark",
    "年號": "成化",
    "reign": "成化",
    "字": "大明成化年製",
    "體": "楷書",
    "w": 849,
    "h": 900
   }
  ],
  "order": [
   {
    "f": "mg_yr_c",
    "年號": "永樂",
    "西元": "1403–1424"
   },
   {
    "f": "mg_xd_c",
    "年號": "宣德",
    "西元": "1426–1435"
   },
   {
    "f": "mg_ji_c",
    "年號": "成化",
    "西元": "1465–1487"
   },
   {
    "f": "mg_hz_c",
    "年號": "弘治",
    "西元": "1488–1505"
   },
   {
    "f": "mg_zd_c",
    "年號": "正德",
    "西元": "1506–1521"
   },
   {
    "f": "mg_jj_c",
    "年號": "嘉靖",
    "西元": "1522–1566"
   },
   {
    "f": "mg_wl_c",
    "年號": "萬曆",
    "西元": "1573–1619"
   }
  ],
  "ji": {
   "main": "mg_ji_c",
   "views": [
    "mg_ji_c",
    "mg_ji_2_c",
    "mg_ji_3_c",
    "mg_ji_flower"
   ],
   "full": [
    "mg_ji",
    "mg_ji_2",
    "mg_ji_3"
   ],
   "hen": "mg_ji_hen",
   "cock": "mg_ji_cock",
   "box": "mg_ji_box",
   "mark": "mg_ji_mark",
   "find": [
    {
     "t": "公雞",
     "f": "mg_ji_c",
     "x": 22,
     "y": 63,
     "r": 9
    },
    {
     "t": "母雞",
     "f": "mg_ji_c",
     "x": 49,
     "y": 66,
     "r": 9
    },
    {
     "t": "小雞",
     "f": "mg_ji_c",
     "x": 40,
     "y": 82,
     "r": 6
    },
    {
     "t": "紅花",
     "f": "mg_ji_c",
     "x": 75,
     "y": 47,
     "r": 9
    }
   ]
  },
  "extra": {
   "grape": {
    "f": "mg_grape_c",
    "t": "成化 鬥彩葡萄紋杯",
    "src": "故瓷013762"
   },
   "zd": {
    "f": "mg_zd_c",
    "t": "正德 黃地綠彩雲龍紋碗",
    "src": "故瓷008989"
   },
   "white": {
    "f": "mg_yl_white_c",
    "t": "永樂 甜白釉雙龍紋碗",
    "src": "故瓷002699"
   },
   "xdTop": "mg_xd_top_c"
  },
  "chicken": {
   "f": "mg_ji_c",
   "c": "成化鬥彩雞缸杯"
  },
  "cover": {
   "f": "mg_ji_sq",
   "c": "成化鬥彩雞缸杯",
   "pos": "50% 50%"
  },
  "home": "mg_ji_sq",
  "reigns": {
   "永樂": {
    "f": "mg_yr_c",
    "c": "青花人物紋如意耳扁壺"
   },
   "宣德": {
    "f": "mg_xd_top_c",
    "c": "青花穿蓮龍紋盤"
   },
   "成化": {
    "f": "mg_ji_c",
    "c": "鬥彩雞缸杯"
   },
   "弘治": {
    "f": "mg_hz_c",
    "c": "黃釉盤"
   },
   "正德": {
    "f": "mg_zd_c",
    "c": "黃地綠彩雲龍紋碗"
   },
   "嘉靖": {
    "f": "mg_jj_c",
    "c": "五彩天馬紋蓋罐"
   },
   "萬曆": {
    "f": "mg_wl_c",
    "c": "五彩雲龍紋蓋罐"
   }
  }
 },
 "facts": {
  "reigns": {
   "成化": {
    "s": "鬥彩很有名。杯子小巧，只有幾公分高。"
   },
   "弘治": {
    "s": "黃釉最明淨嬌嫩，叫「嬌黃」。"
   },
   "正德": {
    "w": "黃地綠彩龍紋",
    "s": "黃色的底配綠色的龍，對比鮮明。"
   },
   "嘉靖": {
    "w": "五彩瓷",
    "s": "紅、綠、黃一起上，天馬和花卉很熱鬧。"
   },
   "萬曆": {
    "y": [
     1573,
     1619
    ]
   }
  },
  "kiln": "明代皇帝在江西景德鎮設御窯廠。樣子常由宮裡設計，送去照著燒。",
  "qinghua": [
   "用含鈷的顏料，在瓷胎上畫圖。",
   "上一層透明釉。圖案在釉下面。",
   "進窯用大約1300度燒一次，藍色就出來了。"
  ],
  "doucai": [
   "先用青花畫輪廓。",
   "上透明釉，高溫約1300度燒第一次。",
   "在輪廓裡填紅、黃、綠等彩料。",
   "再用約700到800度低溫燒第二次。"
  ],
  "red": "寶石紅靠銅發色。溫度和窯裡的空氣差一點，顏色就跑掉，很難燒。",
  "era": {
   "永樂": "甜白潔白溫潤；青花有西亞風的新器形。",
   "宣德": "青花濃豔；寶石紅出名。",
   "成化": "鬥彩小巧精緻。",
   "弘治": "黃釉最明淨，叫「嬌黃」。",
   "正德": "黃地配綠龍，對比鮮明。",
   "嘉靖": "五彩熱鬧，紅、綠、黃一起上。",
   "萬曆": "五彩鮮豔，圖案畫得滿。"
  },
  "broken": "燒壞或落選的瓷器常被打碎掩埋，怕流到民間。現在考古挖出碎片，可以一片片拼回來。",
  "chicken": [
   "雞缸杯是成化官窯的鬥彩小杯。",
   "杯上是兩組雞群：公雞、母雞各帶三隻小雞。",
   "傳說：成化皇帝為討萬貴妃歡心而燒。",
   "2014年香港拍賣一只，2億8千萬港元。"
  ],
  "expo": "「絕代琉光：明官窯瓷器特展」，南院 S201，2027/01/12–2029/03/04。單元與完整展品清單未查到。"
 }
};

;
/* ch/l3.js */
// 第 3 節　明官窯瓷器：燒窯、彩繪、雞缸杯、底款、品管；加選：下訂單、紅釉
{
const D=window.D3||{},PICS=D.pics||{},FACTS=D.facts||{};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(lerp(v,y[i],clamp(t,0,1))).toString(16).padStart(2,'0')).join('')};
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const bin=()=>{const t=new Set,r=new Set;return{to(f,ms){const id=setTimeout(()=>{t.delete(id);f()},ms);t.add(id);return id},
 run(ms,step,done){const s=performance.now(),dur=reduce()?Math.min(ms,1200):ms;const f=n=>{const k=clamp((n-s)/dur,0,1);step(k);if(k<1){const id=requestAnimationFrame(f);r.add(id)}else done?.()};r.add(requestAnimationFrame(f))},
 clear(){t.forEach(clearTimeout);r.forEach(cancelAnimationFrame);t.clear();r.clear()}}};
let uid=0;

/* ───────── 花紋（自畫線條，座標 -50～50） ───────── */
const petal=(a,r0,r1,w)=>{const c=Math.cos(a),s=Math.sin(a),p=(r,o)=>`${(c*r-s*o).toFixed(1)} ${(s*r+c*o).toFixed(1)}`;return`M${p(r0,0)} C${p(r0+4,-w)} ${p(r1-9,-w)} ${p(r1,0)} C${p(r1-9,w)} ${p(r0+4,w)} ${p(r0,0)}Z`};
const PAT={
 lotus:{n:'纏枝蓮',d:[-90,-45,-135,0,180].map(a=>petal(a*Math.PI/180,6,30,13)).join('')+'M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M-4 9C-6 24 -22 36 -36 28C-48 20 -40 6 -30 12C-25 16 -29 22 -33 19 M4 9C6 26 20 40 36 32C48 24 42 10 32 15C27 18 30 25 35 22 M-18 30C-18 44 -4 46 0 38C-8 38 -12 34 -18 30Z M16 34C18 46 30 46 34 40C26 40 22 37 16 34Z'},
 dragon:{n:'龍',d:'M-40 26C-48 6 -30 -6 -12 6C4 17 26 20 32 2C37 -14 22 -24 8 -20 M-40 26C-30 16 -22 14 -12 17C6 29 40 30 44 4C48 -22 24 -38 2 -30 M8 -20C2 -18 -6 -20 -8 -28C-10 -38 0 -44 10 -40L20 -46L16 -36L30 -36L18 -30C16 -28 10 -28 2 -30 M10 -40L0 -48 M-4 -32h.5 M-8 -24C-18 -24 -22 -32 -34 -30 M-40 26L-47 36M-40 26L-38 40 M-20 10L-30 -2M-30 -2l-9 -1M-30 -2l-4 -9M-30 -2l4 -10 M20 16L18 32M18 32l-9 5M18 32l0 11M18 32l9 6 M36 -16L46 -26M46 -26l-1 -10M46 -26l4 -6M46 -26l4 6 M-24 14q5 -6 10 0 M-4 20q5 -6 10 0 M16 22q5 -6 10 -2 M34 12q2 -6 7 -8'},
 cloud:{n:'雲',d:'M-30 14C-46 14 -46 -8 -30 -8C-32 -24 -10 -30 -4 -18C2 -36 30 -32 28 -12C46 -14 48 14 30 14C14 14 14 -4 26 -2C32 0 30 8 25 6 M-30 14C-14 14 -14 -4 -26 -2C-32 0 -30 8 -25 6 M-4 -18C-14 -16 -14 -2 -4 -4C2 -6 0 -12 -5 -11 M30 14C10 16 4 26 -12 24C-24 22 -36 26 -46 36 M-30 14H30'},
 wave:{n:'波浪',d:[[-32,30],[0,30],[32,30],[-16,6],[16,6],[0,-18]].map(([x,y])=>[16,10,4].map(r=>`M${x-r} ${y}a${r} ${r} 0 0 1 ${r*2} 0`).join('')).join('')+'M-48 40Q-32 34 -16 40T16 40T48 40'}
};
const pat=(k,x,y,s,col,w=3.4,rot=0)=>`<path d="${PAT[k].d}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// 鬥彩：藍線下面的彩色
const dcFill=(k,x,y,s)=>{const P=PAT[k].d.split(/(?=M)/),f=(a,c)=>`<path d="${a.join('')}" fill="${c}"/>`;const body=k==='lotus'?f(P.slice(0,5),'#c8201e')+f(P.slice(5,6),'#f2b705')+f(P.slice(6),'#1f8f4e'):k==='dragon'?`<path d="${PAT[k].d}" fill="none" stroke="#e0503a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`:f(P,k==='cloud'?'#f2b705':'#1f8f4e');return`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`};
const patIcon=k=>`<svg viewBox="-52 -52 104 104" aria-hidden="true">${pat(k,0,0,1,'currentColor',4)}</svg>`;

/* ───────── 器形（側面，200×260） ───────── */
const SHAPE={
 meiping:{n:'梅瓶',d:'M82 22H118L116 40C118 52 170 58 170 102C170 150 134 190 138 244H62C66 190 30 150 30 102C30 58 82 52 84 40Z',mouth:[100,22,18],foot:[100,244,38],pc:[100,132],ps:1.15,band:[70,212]},
 yuhu:{n:'玉壺春瓶',d:'M68 18C84 28 88 46 86 74C84 110 36 138 36 184C36 214 54 230 70 236L68 246H132L130 236C146 230 164 214 164 184C164 138 116 110 114 74C112 46 116 28 132 18Z',mouth:[100,18,32],foot:[100,246,32],pc:[100,184],ps:1.05,band:[108,222]},
 bowl:{n:'碗',d:'M14 92H186C184 156 154 196 130 204L128 224H72L70 204C46 196 16 156 14 92Z',mouth:[100,92,86],foot:[100,224,28],pc:[100,144],ps:1,band:[108,184]},
 cup:{n:'高足杯',d:'M34 40H166C166 92 144 122 116 128C110 160 114 200 134 240H66C86 200 90 160 84 128C56 122 34 92 34 40Z',mouth:[100,40,66],foot:[100,240,34],pc:[100,82],ps:.82,band:[54,112]},
 pot:{n:'執壺',d:'M80 30H120L116 62C154 80 170 118 164 158C160 196 140 220 130 228L134 244H66L70 228C60 220 40 196 36 158C30 118 46 80 84 62Z',mouth:[100,30,20],foot:[100,244,34],pc:[100,150],ps:1.05,band:[92,210],extra:'M160 140C184 132 182 80 196 54L188 50C172 70 172 116 154 124Z M82 48C38 32 14 88 40 134L48 124C30 92 48 54 80 64Z'},
 plate:{n:'盤',d:'M100 40a90 90 0 1 0 .1 0Z',mouth:null,foot:null,pc:[100,130],ps:1.35,band:null}
};
// o：body 胎色、paint 紋樣色、pattern、op 釉光、veil 生釉遮蓋、blur 暈、slump 變形、tilt 歪口
function vessel(sh,o={}){const S=SHAPE[sh],id='l3v'+(++uid),body=o.body||'#f3f6f4',pc=o.paint||'#1d3f91',k=o.slump||0;
 let deco='';if(o.pattern){const [x,y]=S.pc,s=S.ps;if(sh==='plate'){deco=(o.dc?dcFill(o.pattern,x,y,s*.8):'')+pat(o.pattern,x,y,s*.8,pc,3.2)+`<g fill="none" stroke="${pc}" stroke-width="2"><circle cx="100" cy="130" r="83"/><circle cx="100" cy="130" r="64"/><circle cx="100" cy="130" r="60"/></g>`+[0,45,90,135,180,225,270,315].map(a=>pat('cloud',100+73*Math.cos(a*Math.PI/180),130+73*Math.sin(a*Math.PI/180),.17,pc,6,a+90)).join('')}
  else{deco=(o.dc?dcFill(o.pattern,x,y,s*.8):'')+pat(o.pattern,x,y,s*.8,pc,3.4);const [a,b]=S.band;deco+=`<g fill="none" stroke="${pc}" stroke-width="2.4"><path d="M0 ${a-4}H200M0 ${a}H200M0 ${b}H200M0 ${b+4}H200"/></g>`;for(let i=20;i<200;i+=26)deco+=pat('wave',i,b+19,.27,pc,6)}}
 const gl=o.op??1,tf=k?`translate(100 250) skewX(${-k*9}) scale(${1+k*.18} ${1-k*.22}) translate(-100 -250)`:'';
 const m=S.mouth,mouth=m?`<g transform="rotate(${o.tilt||0} ${m[0]} ${m[1]}) translate(${(o.tilt||0)*.5} 0)"><ellipse cx="${m[0]}" cy="${m[1]}" rx="${m[2]}" ry="${Math.max(5,m[2]*.13)}" fill="${mix(body,'#77848a',.35)}" stroke="#55646c" stroke-width="1.6"/></g>`:'';
 return`<g transform="${tf}"><defs><clipPath id="${id}"><path d="${S.d}"/></clipPath><radialGradient id="${id}g" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b2030" stop-opacity=".38"/></radialGradient>${o.blur?`<filter id="${id}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${o.blur}"/></filter>`:''}</defs>
 ${S.extra?`<path d="${S.extra}" fill="${body}" stroke="#55646c" stroke-width="1.6"/>`:''}<path d="${S.d}" fill="${body}" stroke="#55646c" stroke-width="1.8"/>
 <g clip-path="url(#${id})"><g ${o.blur?`filter="url(#${id}b)"`:''}>${deco}</g><path d="${S.d}" fill="#e6e0d2" opacity="${o.veil||0}"/><path d="${S.d}" fill="url(#${id}g)"/>
 <path d="M${sh==='plate'?'42 110C48 80 68 62 96 56':'58 92C46 120 58 170 76 214'}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${gl*.75}"/><path d="M${sh==='plate'?'150 184l-10 9':'70 72l4 10'}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${gl*.7}"/></g>${mouth}</g>`}

/* ═════ 1 燒一窯看看 ═════ */
const judge=(T,h)=>{if(T<1150)return{k:'raw',n:'生燒',t:'釉沒有融化，表面粗粗白白的，青花被蓋住看不清楚。',ok:0};
 if(T<1260)return{k:'dull',n:'火候不足',t:'釉只融了一半。摸起來不滑，顏色灰灰暗暗。',ok:0};
 if(T>1370)return{k:'melt',n:'燒過頭了',t:'胎撐不住，瓶子塌歪了。青花也跟著流開。',ok:0};
 if(T>1340)return{k:'run',n:'有點過火',t:'亮是很亮，但是線條暈開了。',ok:0};
 if(h<16)return{k:'fast',n:'燒太趕',t:'溫度到了，時間不夠。釉面有氣泡，不夠勻。',ok:0};
 if(h>36)return{k:'long',n:'燒太久',t:'釉流得太多，花紋變得模糊，柴也燒掉一大堆。',ok:0};
 return{k:'ok',n:'成功出窯！',t:'釉亮、色藍、身形挺。灰黑的鈷料，變成漂亮的藍。',ok:1}};
function look(T,h,cool){// 依照經歷過的最高溫算外觀
 const melt=clamp((T-1100)/180,0,1),blue=clamp((T-1080)/200,0,1),over=clamp((T-1340)/100,0,1),lg=clamp((h-34)/12,0,1),sh=T>1260&&h<16;
 let paint=mix('#46403c','#1c3f96',blue);if(T<1260&&T>1100)paint=mix(paint,'#4d5668',.5);if(over)paint=mix(paint,'#0f1f4d',over);
 return{body:mix(mix('#c9b79b','#efe6d6',clamp((T-200)/700,0,1)),'#e9f1ef',melt),paint,veil:lerp(.62,0,clamp((T-1120)/150,0,1))+(sh?.18:0),op:melt*(sh?.4:1),blur:over*3.2+lg*1.8+(T>1340?.8:0),slump:over,pattern:'lotus'}}
const kilnSVG=(T,fire,v,steam)=>{const glow=clamp((T-400)/900,0,1),c=mix('#2a1510',glow>.75?'#ffd98a':'#d4531c',glow);
 let bricks='';for(let y=0;y<11;y++)for(let x=0;x<8;x++)bricks+=`<rect x="${x*66-(y%2)*33}" y="${y*46}" width="62" height="42" rx="5" fill="${(x*7+y*3)%4?'#8a4a32':'#7b402b'}"/>`;
 const fl=(x,s,d)=>`<path class="l3-fl" style="animation-delay:${d}s" d="M${x} 470c${-24*s} ${-6*s} ${-30*s} ${-40*s} ${-6*s} ${-70*s}c${2*s} ${22*s} ${14*s} ${20*s} ${14*s} ${4*s}c0 ${-24*s} ${10*s} ${-30*s} ${8*s} ${-48*s}c${24*s} ${26*s} ${38*s} ${64*s} ${22*s} ${92*s}c${-8*s} ${16*s} ${-26*s} ${26*s} ${-38*s} ${22*s}z" fill="#ff9a1f"/><path class="l3-fl" style="animation-delay:${d+.2}s" d="M${x} 470c${-12*s} ${-8*s} ${-8*s} ${-28*s} ${6*s} ${-40*s}c0 ${16*s} ${14*s} ${16*s} ${12*s} ${26*s}c-2 ${10*s} ${-10*s} ${16*s} ${-18*s} ${14*s}z" fill="#ffe27a"/>`;
 return`<svg viewBox="0 0 500 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="窯爐示意圖"><g>${bricks}</g><path d="M70 480V220C70 90 150 36 250 36S430 90 430 220V480Z" fill="#3a1c12" stroke="#c98a62" stroke-width="16"/><path d="M84 476V222C84 102 158 52 250 52S416 102 416 222V476Z" fill="${c}"/><rect x="150" y="410" width="200" height="22" rx="6" fill="#b9a58c"/><rect x="180" y="432" width="26" height="44" fill="#8d7a62"/><rect x="294" y="432" width="26" height="44" fill="#8d7a62"/>
 <g transform="translate(105 -1) scale(1.45 1.65)">${vessel('meiping',v)}</g>${fire?fl(105,1.2,0)+fl(375,1.2,.3)+fl(140,.7,.5)+fl(350,.7,.1):''}${steam?[180,250,320].map((x,i)=>`<path class="l3-st" style="animation-delay:${i*.4}s" d="M${x} 110q-20 -20 0 -40t0 -40" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`).join(''):''}</svg>`};
const curveXY=(T,h)=>{const W=600,H=230,X=t=>40+t*(W-60),Y=v=>H-24-(v/1450)*(H-44),len=.45+.55*(h-8)/40;
 return[[0,20],[.14,200],[.45,T*.75],[.62,T],[.76,T],[1,80]].map(([t,v])=>[X(t*len),Y(v),t,v])};
const curveSVG=(T,h,p)=>{const P=curveXY(T,h),Y=v=>206-(v/1450)*186;let dot='';if(p!=null){const i=P.findIndex((q,j)=>j&&q[2]>=p),a=P[i-1],b=P[i],f=(p-a[2])/(b[2]-a[2]);dot=`<circle cx="${lerp(a[0],b[0],f)}" cy="${lerp(a[1],b[1],f)}" r="12" fill="#ffd15c" stroke="#fff" stroke-width="3"/>`}
 return`<svg viewBox="0 0 600 236" aria-label="燒窯溫度曲線示意"><rect x="40" y="${Y(1340)}" width="540" height="${Y(1260)-Y(1340)}" fill="#ffd15c" opacity=".6"/><path d="M40 8V206H584" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><polyline points="${P.map(q=>q[0]+','+q[1]).join(' ')}" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>${dot}<g fill="#fff" font-size="26" font-weight="700"><text x="48" y="30">溫度（示意）</text><text x="578" y="232" text-anchor="end">時間</text></g></svg>`};
const A1={t:'燒一窯看看',m:8,n:['點火前先問：瓶子上的花是什麼顏色？燒完會變什麼顏色？','請兩三位學生上台各燒一窯，比較「紀錄本」裡的結果。','曲線和時間都是示意。真正的窯工沒有溫度計，靠看火色和試片判斷。'],d(el){const B=bin();let T=1000,h=24,busy=false,log=[],res=null;
 el.innerHTML=`${H('燒一窯看看','你是窯工。調好火候，點火！')}<div class="grow l3-k"><div class="l3-kiln"></div><div class="col l3-kside"><p class="l3-stage" aria-live="polite"></p><div class="l3-curve"></div><div class="l3-2"><label class="l3-r"><span>最高溫度 <b data-tv></b></span><input type="range" min="900" max="1450" step="10" data-s="T" aria-label="最高溫度"></label><label class="l3-r"><span>燒多久 <b data-hv></b></span><input type="range" min="8" max="48" step="2" data-s="h" aria-label="燒多久"></label></div><div class="row"><button class="bt g" data-go style="min-width:30rem">點火</button></div><div class="l3-log" aria-label="紀錄本"></div></div></div>`;
 const kiln=$('.l3-kiln',el),cur=$('.l3-curve',el),stg=$('.l3-stage',el),go=$('[data-go]',el),inp=$$('input',el);inp[0].value=T;inp[1].value=h;
 const raw=()=>look(20,24);
 const vals=()=>{$('[data-tv]',el).textContent=T+'°C';$('[data-hv]',el).textContent=h+' 小時'};
 const idle=()=>{res=null;kiln.innerHTML=kilnSVG(20,false,raw());cur.innerHTML=curveSVG(T,h);stg.textContent='生坯：花是灰黑色的，上面蓋著一層生釉。';stg.className='l3-stage';go.textContent='點火'};
 const logs=()=>{$('.l3-log',el).innerHTML=log.length?log.slice(-4).map(x=>`<div class="${x.ok?'y':''}"><b>${x.ok?'✓':'✗'} ${x.n}</b><span>${x.T}°C・${x.h} 時</span></div>`).join(''):'<p>紀錄本：黃色帶子是大約 1300°C。試試看會怎樣。</p>'};
 el.oninput=e=>{if(busy)return;const s=e.target.dataset.s;if(s==='T')T=+e.target.value;else h=+e.target.value;vals();if(res)idle();else cur.innerHTML=curveSVG(T,h)};
 go.onclick=()=>{if(busy)return;if(res){idle();return}busy=true;go.disabled=true;inp.forEach(i=>i.disabled=true);const P=curveXY(T,h);let last=0,peak=20;
  B.run(9000,k=>{const i=Math.max(1,P.findIndex((q,j)=>j&&q[2]>=k)),a=P[i-1],b=P[i],now=lerp(a[3],b[3],(k-a[2])/(b[2]-a[2]));peak=Math.max(peak,now);const t=performance.now();if(t-last<110&&k<1)return;last=t;
   const v=look(peak,h);kiln.innerHTML=kilnSVG(now,k<.76,v,k<.22);cur.innerHTML=curveSVG(T,h,k);
   stg.innerHTML=`<b>${Math.round(now/10)*10}°C</b>　${k<.22?'烘乾：水氣跑掉':k>.76?'冷卻：慢慢降溫，急了會裂':peak<900?'胎體慢慢變硬':peak<1200?'火越來越旺':'釉開始融化，像玻璃'}`},
  ()=>{res=judge(T,h);busy=false;go.disabled=false;inp.forEach(i=>i.disabled=false);go.textContent='再燒一窯';kiln.innerHTML=kilnSVG(20,false,look(T,h));
   stg.innerHTML=`<div><b>${res.ok?'✓':'✗'} ${res.n}</b><br>${res.t}${res.ok?'<br><em>畫的時候看不到這個藍，全靠經驗。</em>':''}</div>`;stg.className='l3-stage '+(res.ok?'ok':'bad');log.push({...res,T,h});logs()})};
 vals();idle();logs();return()=>B.clear()}};

/* ═════ 2 青花彩繪師 ═════ */
const A2={t:'青花彩繪師',m:7,n:['提醒：鈷料畫上去是灰黑色，進窯才會變藍。','先用「一圈」蓋印章當花邊，再用筆畫中間。','兩人一組輪流畫，畫完請他說：我畫了什麼、想送給誰。'],d(el){const B=bin(),S=1000;let sh='plate',mode='pen',w=14,sym=1,hist=[],fired=false,busy=false;
 const paint=document.createElement('canvas'),tint=document.createElement('canvas');paint.width=paint.height=tint.width=tint.height=S;const P=paint.getContext('2d'),Q=tint.getContext('2d');
 el.innerHTML=`<div class="grow l3-pt"><div class="col l3-tools"><h1>青花彩繪師</h1><p class="sub">用手指畫。顏色是灰黑的鈷料。</p><div class="l3-g2"><button class="bt" data-sh="plate">畫盤子</button><button class="bt" data-sh="bowl">畫碗</button></div><div class="l3-g2"><button class="bt" data-w="7">細筆</button><button class="bt" data-w="18">粗筆</button><button class="bt" data-w="wash">淡染</button><button class="bt" data-w="erase">擦掉</button></div><p class="l3-lb">花紋印章：點一下蓋在盤上</p><div class="l3-g4">${Object.entries(PAT).map(([k,p])=>`<button class="bt l3-stamp" data-w="p:${k}">${patIcon(k)}<span>${p.n}</span></button>`).join('')}</div></div><div class="l3-cv"><canvas width="${S}" height="${S}" aria-label="畫瓷器的畫布"></canvas></div><div class="col l3-tools l3-right"><button class="bt l" data-sym>一圈複製：關</button><button class="bt l" data-undo>上一步</button><button class="bt l" data-clear>全部重畫</button><button class="bt g" data-fire>進窯</button><p class="l3-note" aria-live="polite">提示：打開「一圈複製」，蓋一次就變成花邊。</p></div></div>`;
 const cv=$('.l3-cv canvas',el),X=cv.getContext('2d');

 const bowl=new Path2D('M30 270H970C960 560 820 740 660 780L650 860H350L340 780C180 740 40 560 30 270Z'),disc=new Path2D();disc.arc(500,500,485,0,7);
 const outline=()=>sh==='plate'?disc:bowl;
 let heat=0;
 function render(){X.clearRect(0,0,S,S);const path=outline();X.save();X.shadowColor='#0007';X.shadowBlur=30;X.shadowOffsetY=16;X.fillStyle=mix('#e4dccb','#eef5f4',heat);X.fill(path);X.restore();
  X.save();X.clip(path);
  Q.clearRect(0,0,S,S);Q.globalCompositeOperation='source-over';Q.drawImage(paint,0,0);Q.globalCompositeOperation='source-in';Q.fillStyle=mix('#3b3533','#173b97',heat);Q.fillRect(0,0,S,S);X.drawImage(tint,0,0);
  const g=X.createRadialGradient(380,320,60,500,500,560);g.addColorStop(0,`rgba(255,255,255,${.1+heat*.25})`);g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(10,40,70,.3)');X.fillStyle=g;X.fillRect(0,0,S,S);
  X.strokeStyle=mix('#8b8378','#3d5f9e',heat);X.lineWidth=5;
  if(sh==='plate'){for(const r of[455,440,325]){X.beginPath();X.arc(500,500,r,0,7);X.stroke()}}else{for(const y of[305,322,725,742]){X.beginPath();X.moveTo(0,y);X.lineTo(1000,y);X.stroke()}}
  if(heat>0){X.strokeStyle=`rgba(255,255,255,${heat*.75})`;X.lineCap='round';X.lineWidth=34;X.beginPath();if(sh==='plate')X.arc(500,500,390,3.6,4.5);else{X.moveTo(120,380);X.quadraticCurveTo(160,600,300,720)}X.stroke();X.lineWidth=20;X.beginPath();X.arc(sh==='plate'?500:520,sh==='plate'?500:470,sh==='plate'?390:300,.7,.95);X.stroke()}
  X.restore();X.strokeStyle='#7d8b92';X.lineWidth=4;X.stroke(path);
  if(sh==='bowl'){X.fillStyle=mix('#c4bcab','#c3d2d6',heat);X.beginPath();X.ellipse(500,270,470,44,0,0,7);X.fill();X.stroke()}}
 const copies=(x,y)=>{if(sym===1)return[[x,y,0]];if(sh==='plate'){const n=8,dx=x-500,dy=y-500;return Array.from({length:n},(_,i)=>{const a=i*Math.PI*2/n,c=Math.cos(a),s=Math.sin(a);return[500+dx*c-dy*s,500+dx*s+dy*c,a]})}return[-750,-500,-250,0,250,500,750].map(o=>[x+o,y,0]).filter(p=>p[0]>-60&&p[0]<1060)};
 const snap=()=>{hist.push(P.getImageData(0,0,S,S));if(hist.length>12)hist.shift()};
 function stamp(k,x,y){snap();for(const [px,py]of copies(x,y)){P.save();P.translate(px,py);if(sh==='plate'){const dx=px-500,dy=py-500;if(Math.hypot(dx,dy)>120)P.rotate(Math.atan2(dy,dx)+Math.PI/2)}const sc=sym===1?(Math.hypot(x-500,y-500)<150?3.4:2.2):1.7;P.scale(sc,sc);P.strokeStyle='#000';P.lineWidth=3.4;P.lineCap=P.lineJoin='round';P.stroke(new Path2D(PAT[k].d));P.restore()}render()}
 function line(a,b){P.save();P.lineCap='round';P.lineJoin='round';if(mode==='erase'){P.globalCompositeOperation='destination-out';P.lineWidth=70}else if(mode==='wash'){P.lineWidth=60;P.strokeStyle='rgba(0,0,0,.09)'}else{P.lineWidth=w;P.strokeStyle='#000'}
  const A=copies(...a),Bb=copies(...b);A.forEach((p,i)=>{const q=Bb[i];if(!q)return;P.beginPath();P.moveTo(p[0],p[1]);P.lineTo(q[0]+.01,q[1]+.01);P.stroke()});P.restore()}
 const ptr=new Map,pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*S/r.width,(e.clientY-r.top)*S/r.height]};
 cv.onpointerdown=e=>{if(fired||busy)return;const p=pos(e);if(mode.startsWith('p:')){stamp(mode.slice(2),...p);return}try{cv.setPointerCapture(e.pointerId)}catch{}snap();ptr.set(e.pointerId,p);line(p,p);render()};
 cv.onpointermove=e=>{const a=ptr.get(e.pointerId);if(!a)return;const b=pos(e);line(a,b);ptr.set(e.pointerId,b);render()};
 cv.onpointerup=cv.onpointercancel=e=>ptr.delete(e.pointerId);
 const ui=()=>{$$('[data-sh]',el).forEach(b=>b.classList.toggle('on',b.dataset.sh===sh));$$('[data-w]',el).forEach(b=>b.classList.toggle('on',b.dataset.w===(mode==='pen'?String(w):mode)));$('[data-sym]',el).textContent=`一圈複製：${sym>1?'開':'關'}`;$('[data-sym]',el).classList.toggle('on',sym>1);$('[data-fire]',el).textContent=fired?'再畫一件':'進窯'};
 const note=t=>$('.l3-note',el).innerHTML=t;
 el.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset;
  if(d.sh){sh=d.sh;hist=[];P.clearRect(0,0,S,S);fired=false;heat=0}else if(d.w){if(fired)return;if(/^\d/.test(d.w)){mode='pen';w=+d.w}else mode=d.w}else if('sym'in d)sym=sym>1?1:8;else if('undo'in d){if(!fired&&hist.length)P.putImageData(hist.pop(),0,0)}else if('clear'in d){P.clearRect(0,0,S,S);hist=[];fired=false;heat=0;note('重新來過。')}
  else if('fire'in d){if(fired){P.clearRect(0,0,S,S);hist=[];fired=false;heat=0;note('換一件新的素坯。')}else{busy=true;$('.l3-cv',el).classList.add('hot');note('窯火燒起來了⋯⋯');B.run(3200,k=>{heat=clamp((k-.25)/.75,0,1);render()},()=>{busy=false;fired=true;$('.l3-cv',el).classList.remove('hot');note('<b>出窯！</b>灰黑變成藍，外面多了一層亮亮的釉。<br>藍色的花在釉的下面，所以叫「釉下彩」，摸不掉。');ui()})}}
  ui();render()};
 ui();render();return()=>B.clear()}};

/* ═════ 3 雞缸杯要燒兩次 ═════ */
// 自己設計的線稿（不描文物）。c：建議顏色
const ell=(x,y,rx,ry,r=0)=>{const a=r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=rx*c,dy=rx*s;return`M${x-dx} ${y-dy}A${rx} ${ry} ${r} 1 1 ${x+dx} ${y+dy}A${rx} ${ry} ${r} 1 1 ${x-dx} ${y-dy}Z`};
const CUP='M50 90H950C948 330 860 520 700 570L690 630H310L300 570C140 520 52 330 50 90Z';
const ART=[
 // 公雞
 {c:'綠',d:'M222 330C170 310 120 250 138 170C160 215 190 232 214 240C190 200 196 156 222 134C222 190 250 222 276 246C274 214 288 190 312 184C296 232 300 280 290 322Z'},
 {c:'褐',d:'M222 330C240 270 290 300 330 296C356 270 366 232 372 206C384 176 424 176 432 206C440 250 436 300 428 340C414 420 340 440 290 426C244 412 220 374 222 330Z'},
 {c:'紅',d:'M372 190C366 170 380 160 388 172C386 146 410 146 408 168C418 148 438 158 424 184C408 172 388 176 372 190Z'},
 {c:'黃',d:'M432 206L472 214L432 228Z'},
 {c:'紅',d:'M428 232C446 238 448 266 434 268C422 268 422 248 428 232Z'},
 {c:'黃',d:'M262 346C300 326 366 332 386 356C360 392 300 396 262 346Z'},
 // 母雞
 {c:'黃',d:'M560 396C540 370 530 330 546 310C560 336 580 346 600 350C620 320 650 312 668 312C672 290 682 270 704 270C730 272 738 300 728 320C748 360 740 420 680 440C620 456 576 430 560 396Z'},
 {c:'紅',d:'M688 276C686 260 698 256 702 266C704 252 720 256 714 272C706 268 696 270 688 276Z'},
 {c:'褐',d:'M730 292L760 302L730 312Z'},
 {c:'褐',d:'M594 376C626 354 686 362 704 386C678 418 620 418 594 376Z'},
 // 小雞
 {c:'黃',d:ell(470,452,40,32)},{c:'黃',d:ell(502,416,24,22)},{c:'黃',d:ell(800,458,36,28)},{c:'黃',d:ell(774,426,22,20)},
 // 牡丹
 {c:'紅',d:'M822 236C790 236 778 204 800 192C782 168 810 144 832 160C840 132 882 136 884 164C912 154 932 188 908 204C926 230 894 252 874 234C866 258 830 256 822 236Z'},
 {c:'黃',d:ell(854,196,22,18)},
 {c:'綠',d:'M820 250C786 250 756 270 752 300C788 306 818 288 820 250Z'},
 {c:'綠',d:'M886 250C918 256 936 284 930 312C896 310 880 286 886 250Z'},
 // 石頭
 {c:'綠',d:'M112 470C104 420 134 390 166 404C172 374 214 382 212 414C246 420 248 456 232 476Z'}
];
const LINES=['M290 428L282 470M282 470l-20 8M282 470l4 14M282 470l20 6','M348 430L356 470M356 470l-20 8M356 470l4 14M356 470l20 6','M628 444L624 478M624 478l-16 7M624 478l18 6','M688 436L694 472M694 472l-14 8M694 472l18 4','M856 252C848 330 856 400 872 480','M100 490C300 470 500 500 700 488S880 478 900 490'];
const EYES='M414 204h.5 M712 296h.5 M508 412h.5 M768 422h.5';
const BEAK=['M526 414l16 6l-16 6','M752 424l-16 6l16 6'];
const COL={紅:['#b9564c','#c8201e'],黃:['#d9c06a','#f2b705'],綠:['#7d9c78','#1f8f4e'],褐:['#9c7a62','#8a4522']};
const TRACE=[...ART.map(a=>a.d),...LINES,...BEAK];
const A3={t:'雞缸杯要燒兩次',m:8,n:['分工：一人描線、一人填色，輪流上台。描太久可按「幫我描完」。','燒第一次前問：紅色、黃色為什麼不現在就畫？','比較時問：你的杯子和皇帝的杯子，哪裡像、哪裡不一樣？圖案是我們自己設計的。'],d(el){const B=bin();let stage=0,color='紅',fill={},heat=0,enam=0,done=new Set,pts=[],busy=false;
 const real=PICS.chicken||{f:'mg_chicken',c:'成化鬥彩雞缸杯'};
 el.innerHTML=`${H('雞缸杯要燒兩次','')}<div class="grow l3-cup"><div class="l3-cupbox"></div><div class="col l3-cside"></div></div>`;
 const sub=$('h1',el).parentNode,box=$('.l3-cupbox',el),side=$('.l3-cside',el);
 const steps=['描青花','第一次燒','填顏色','第二次燒','比一比'];
 const cup=(o={})=>{const blue=mix('#45403f','#1e449a',o.heat??heat),line=stage===0?null:blue;
  return`<svg viewBox="30 70 940 580" role="img" aria-label="我的雞缸杯"><path d="${CUP}" fill="${mix('#e7dfce','#f4f7f3',o.heat??heat)}" stroke="#6d7c84" stroke-width="5"/>
  ${ART.map((a,i)=>{const f=fill[i];return`<path data-r="${i}" d="${a.d}" fill="${f?mix(COL[f][0],COL[f][1],o.enam??enam):'transparent'}" stroke="${line||'#9aa3a6'}" stroke-width="${line?5.5:4}" ${line?'':'stroke-dasharray="9 11"'} stroke-linejoin="round"/>`}).join('')}
  ${[...LINES,...BEAK].map(d=>`<path d="${d}" fill="none" stroke="${line||'#9aa3a6'}" stroke-width="${line?5.5:4}" ${line?'':'stroke-dasharray="9 11"'} stroke-linecap="round" pointer-events="none"/>`).join('')}
  <path d="${EYES}" stroke="${line||'#9aa3a6'}" stroke-width="12" stroke-linecap="round" pointer-events="none"/>
  <g fill="none" stroke="${blue}" stroke-width="5" pointer-events="none"><path d="M54 116H946M55 132H945M222 524H778M236 540H764"/></g>
  ${stage===0?'<g class="l3-ink" fill="none" stroke="#3f3a39" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></g>':''}
  <path d="M110 180C120 330 180 450 280 520" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity="${(o.heat??heat)*.7}" pointer-events="none"/></svg>`};
 const bar=n=>`<ol class="l3-steps">${steps.map((s,i)=>`<li class="${i===n?'on':i<n?'y':''}">${i<n?'✓':i+1}　${s}</li>`).join('')}</ol>`;
 function draw(){box.innerHTML=cup();const tot=pts.length;
  if(stage===0){side.innerHTML=`${bar(0)}<p class="l3-tip">用手指沿著虛線描。描過的線會變成鈷料。</p><div class="meter"><i style="width:${done.size/tot*100}%"></i></div><p class="l3-tip" data-pc>${done.size} / ${tot} 條線</p><button class="bt l" data-a="auto">幫我描完</button><button class="bt g" data-a="fire1" ${done.size<tot?'disabled':''}>第一次燒（約 1300°C）</button>`;
   const g=$('.l3-ink',box);g.innerHTML=pts.map((p,i)=>done.has(i)?`<path d="${TRACE[i]}"/>`:'').join('')}
  else if(stage===2){const n=Object.keys(fill).length;side.innerHTML=`${bar(2)}<p class="l3-tip">先選顏色，再點圖案上的格子。</p><div class="l3-pal">${Object.keys(COL).map(c=>`<button class="bt ${c===color?'on':''}" data-c="${c}"><i style="background:${COL[c][1]}"></i>${c}</button>`).join('')}</div><p class="l3-tip">塗了 ${n} 格。還沒燒，顏色霧霧的。</p><button class="bt l" data-a="autofill">幫我塗完</button><button class="bt g" data-a="fire2" ${n<8?'disabled':''}>第二次燒（約 700～800°C）</button>${n<8?'<p class="l3-tip">至少塗 8 格才能進窯。</p>':''}`}
  else if(stage===4){box.innerHTML=`<div class="l3-cmp"><figure>${cup()}<figcaption>我的杯子</figcaption></figure><figure><img src="${pic(real.f)}" alt="${real.c}"><figcaption>${real.c}</figcaption></figure></div>`;side.innerHTML=''}
  side.hidden=stage===4;el.classList.toggle('l3-wide',stage===4);
  $('.l3-end',el)?.remove();if(stage===4)el.insertAdjacentHTML('beforeend',`<div class="l3-end"><p><b>鬥彩</b>：藍線畫在釉下，先高溫燒；彩色畫在釉上，再低溫燒。兩邊「拼」成一幅畫。<br>彩色怕高溫，一起燒顏色會燒壞。</p><button class="bt g" data-a="again">再做一個</button></div>`);
  sub.querySelector('.sub')?.remove();sub.insertAdjacentHTML('beforeend',`<p class="sub">${['第一步：在生坯上描出藍色輪廓。','第一次燒。','第二步：在燒好的釉面上填彩色。','第二次燒。','和皇帝的杯子比一比。'][stage]}</p>`);
  if(stage===0)setup()}
 function setup(){const svg=$('svg',box);if(!pts.length){pts=TRACE.map(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);svg.append(p);const L=p.getTotalLength(),n=Math.max(6,Math.round(L/22)),a=Array.from({length:n+1},(_,i)=>{const q=p.getPointAtLength(L*i/n);return{x:q.x,y:q.y,hit:0}});p.remove();return a});draw()}}
 const down=new Map;
 const at=e=>{const s=$('svg',box),m=s.getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m)};
 function rub(a,b){const g=$('.l3-ink',box),n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/10)+1;let ch=false;
  for(let j=0;j<=n;j++){const x=lerp(a.x,b.x,j/n),y=lerp(a.y,b.y,j/n);pts.forEach((P,i)=>{if(done.has(i))return;for(const q of P)if(!q.hit&&(q.x-x)**2+(q.y-y)**2<34*34){q.hit=1;ch=true;g.insertAdjacentHTML('beforeend',`<circle cx="${q.x}" cy="${q.y}" r="5" fill="#3f3a39" stroke="none"/>`)}
    if(P.filter(q=>q.hit).length>=P.length*.7){done.add(i);ch=true;g.insertAdjacentHTML('beforeend',`<path d="${TRACE[i]}"/>`)}})}
  if(ch){$('.meter i',side).style.width=done.size/pts.length*100+'%';$('[data-pc]',side).textContent=`${done.size} / ${pts.length} 條線`;if(done.size===pts.length)$('[data-a=fire1]',side).disabled=false}}
 box.onpointerdown=e=>{if(busy)return;if(stage===2){const r=e.target.closest('[data-r]');if(r){fill[r.dataset.r]=color;draw()}return}if(stage!==0)return;try{box.setPointerCapture(e.pointerId)}catch{}const p=at(e);down.set(e.pointerId,p);rub(p,p)};
 box.onpointermove=e=>{const a=down.get(e.pointerId);if(!a||stage!==0)return;const b=at(e);down.set(e.pointerId,b);rub(a,b)};
 box.onpointerup=box.onpointercancel=e=>down.delete(e.pointerId);
 function fire(n){busy=true;down.clear();stage=n;box.innerHTML=cup();box.classList.add('hot');side.innerHTML=`${bar(n)}<p class="l3-big" data-t></p><div class="meter"><i></i></div><p class="l3-tip">${n===1?'高溫把鈷料和透明釉燒在一起。':'低溫慢慢烤，把彩色黏在釉面上。'}</p>`;
  sub.querySelector('.sub').textContent=n===1?'第一次燒：高溫。':'第二次燒：低溫。';
  B.run(3600,k=>{const t=Math.round(lerp(20,n===1?1300:750,Math.min(1,k*1.25))/10)*10;$('[data-t]',side).textContent=t+'°C';$('.meter i',side).style.width=k*100+'%';const q=clamp((k-.4)/.6,0,1);if(n===1)heat=q;else enam=q;box.innerHTML=cup()},()=>{box.classList.remove('hot');busy=false;stage=n===1?2:4;draw()})}
 el.onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset;
  if(d.c){color=d.c;draw()}else if(d.a==='auto'){pts.forEach((_,i)=>done.add(i));draw()}else if(d.a==='fire1')fire(1);else if(d.a==='autofill'){ART.forEach((a,i)=>fill[i]=fill[i]||a.c);draw()}else if(d.a==='fire2')fire(3);else if(d.a==='again'){stage=0;fill={};heat=enam=0;done=new Set;pts.forEach(P=>P.forEach(q=>q.hit=0));draw()}};
 draw();return()=>B.clear()}};

/* ═════ 4 看底款猜年代 ═════ */
const REIGNS=[
 {k:'永樂',y:[1403,1424],w:'甜白瓷、青花',s:'白釉溫潤，像糖一樣，叫「甜白」。'},
 {k:'宣德',y:[1426,1435],w:'青花、寶石紅',s:'青花深藍濃豔，紅釉鮮亮，都很出名。'},
 {k:'成化',y:[1465,1487],w:'鬥彩雞缸杯',s:'杯子小巧、胎薄，顏色淡雅。'},
 {k:'弘治',y:[1488,1505],w:'嬌黃釉盤',s:'黃釉嬌嫩，像剛打開的蛋黃。'},
 {k:'正德',y:[1506,1521],w:'黃地綠龍等',s:'顏色搭配多，也常見外國文字的裝飾。'},
 {k:'嘉靖',y:[1522,1566],w:'祭器與大器',s:'皇帝信道教，吉祥和道教圖案很多。'},
 {k:'萬曆',y:[1573,1620],w:'五彩瓷',s:'紋飾滿滿、顏色熱鬧。'}].map(r=>({...r,...(FACTS.era?.[r.k]?{s:FACTS.era[r.k]}:{}),...(FACTS.reigns?.[r.k]||{})}));
const fakeMark=k=>`<svg viewBox="0 0 300 300" role="img" aria-label="${k}底款示意"><circle cx="150" cy="150" r="140" fill="#eef4f3"/><g fill="none" stroke="#1d3f91" stroke-width="4"><circle cx="150" cy="150" r="106"/><circle cx="150" cy="150" r="96"/></g><g fill="#1d3f91" font-size="46" font-weight="900" text-anchor="middle" style="font-family:var(--serif)">${['大明'+k[0],k[1]+'年製'].map((c,i)=>[...c].map((z,j)=>`<text x="${180-i*60}" y="${108+j*52}">${z}</text>`).join('')).join('')}</g><text x="150" y="278" font-size="22" text-anchor="middle" fill="#555">示意</text></svg>`;
const MARKS=()=>{const m=(PICS.marks||[]).map(x=>({...x,reign:(x.reign||x.r||x.t||'').replace(/^大明|年[製制造].*$/g,'').slice(0,2)})).filter(x=>REIGNS.some(r=>r.k===x.reign));return m.length?m:['宣德','成化','嘉靖','萬曆'].map(k=>({reign:k}))};
const A4={t:'看底款猜年代',m:5,n:['底款常寫「大明＋年號＋年製」，也有只寫四個字。請學生先找年號那兩個字。','讀法：由右到左、由上到下。','提醒：後代常常仿寫前朝的款，不能只看款就下定論。'],d(el){const pick5=()=>shuf(MARKS()).filter((m,j,a)=>a.findIndex(q=>q.reign===m.reign)===j).slice(0,5),list=pick5();let i=0,got=false,score=0,miss=new Set,msg='',z=false,show=null;
 function draw(){if(i>=list.length){el.innerHTML=`${H('看底款猜年代',`猜完了！一次就猜中 ${score} 件，共 ${list.length} 件。`)}<div class="l3-rgs">${REIGNS.map(r=>`<div><b>${r.k}</b><em>${r.y[0]}–${r.y[1]}</em><strong>${r.w}</strong><span>${r.s}</span></div>`).join('')}</div><div class="row"><button class="bt g" data-a="again">再玩一次</button></div>`;return}
  const m=list[i],r=REIGNS.find(x=>x.k===(show||(got?m.reign:null))),rp=r&&PICS.reigns?.[r.k];
  el.innerHTML=`${H('看底款猜年代',`第 ${i+1} 件／共 ${list.length} 件。這是哪個皇帝時代做的？`)}<div class="grow l3-mk"><button class="l3-mkpic ${z?'z':''}" data-a="zoom" data-clip aria-label="放大或縮小底款">${m.f?`<img src="${pic(m.f)}" alt="瓷器底款" style="object-position:${m.pos||'50% 50%'};transform-origin:${m.pos||'50% 50%'}">`:fakeMark(m.reign)}<span>${z?'點一下縮小':'點一下放大'}</span></button>
  <div class="col l3-mkr">${r?`<div class="card l3-rc">${rp?`<img src="${pic(rp.f)}" alt="${rp.c||r.w}">`:''}<div><h2>${got&&r.k===m.reign&&!show?'✓ ':''}${r.k}年間</h2><p>${r.y[0]}–${r.y[1]} 年</p><p><b>代表：${r.w}</b></p><p>${r.s}</p>${rp?.c?`<p class="l3-cap">圖：${rp.c}</p>`:''}</div></div>${got?`${m['字']?`<p class="l3-tip">底款寫的是「<b>${m['字']}</b>」（${m['體']}）</p>`:''}<button class="bt g" data-a="next">${i<list.length-1?'下一件':'看結果'}</button>`:''}`:`<p class="l3-tip">由右到左、由上到下讀。找出年號那兩個字。<br>六個字的款，年號在「大明」後面。</p><p class="say">${msg}</p>`}</div></div>
  <div class="l3-tl">${REIGNS.map(r=>`<button class="bt ${got&&r.k===m.reign?'ok':miss.has(r.k)?'no':''} ${show===r.k?'on':''}" data-r="${r.k}"><b>${r.k}${got&&r.k===m.reign?' ✓':miss.has(r.k)?' ✗':''}</b><small>${r.y[0]}–${r.y[1]}</small></button>`).join('')}</div>`}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.a==='zoom'){z=!z;b.classList.toggle('z',z);$('span',b).textContent=z?'點一下縮小':'點一下放大';return}
  if(d.a==='next'){i++;got=false;miss=new Set;msg='';z=false;show=null}else if(d.a==='again'){list.splice(0,list.length,...pick5());i=score=0;got=false;miss=new Set;msg='';show=null}
  else if(d.r){const ans=list[i].reign;if(got){show=d.r===ans?null:d.r}else if(d.r===ans){got=true;if(!miss.size)score++}else{miss.add(d.r);const a=REIGNS.findIndex(x=>x.k===ans),g=REIGNS.findIndex(x=>x.k===d.r);msg=`✗ 不是${d.r}。再往${a<g?'前（早一點）':'後（晚一點）'}找。`}}draw()};draw()}};

/* ═════ 5 御窯品管員 ═════ */
// 所有瓷器畫在 400×400
const BL='#1d3f91';
function dragonPlate(miss){const spine='M122 262C92 230 96 170 138 148C190 122 208 196 262 200C310 204 326 150 296 122C276 104 248 108 236 124';
 const foot=(x,y,dir,n)=>{let s='';const sp=36;for(let i=0;i<n;i++){const a=(dir+(i-(n-1)/2)*sp)*Math.PI/180,ex=x+Math.cos(a)*30,ey=y+Math.sin(a)*30,b=a+.75;s+=`M${x} ${y}Q${x+Math.cos(a)*24} ${y+Math.sin(a)*24} ${ex.toFixed(1)} ${ey.toFixed(1)}l${(Math.cos(b)*7).toFixed(1)} ${(Math.sin(b)*7).toFixed(1)}`}return`<path d="${s}" fill="none" stroke="${BL}" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="7" fill="${BL}"/>`};
 const legs=[[138,148,92,100,230],[190,160,210,102,285],[262,200,252,266,95],[118,234,100,300,120]];
 return`<circle cx="200" cy="200" r="186" fill="#eef4f3" stroke="#6d7c84" stroke-width="3"/><g fill="none" stroke="${BL}" stroke-width="4"><circle cx="200" cy="200" r="172"/><circle cx="200" cy="200" r="163"/></g>
 ${legs.map(([x,y,fx,fy])=>`<path d="M${x} ${y}Q${(x+fx)/2+14} ${(y+fy)/2} ${fx} ${fy}" fill="none" stroke="${BL}" stroke-width="12" stroke-linecap="round"/>`).join('')}
 <path d="${spine}" fill="none" stroke="${BL}" stroke-width="34" stroke-linecap="round"/><path d="${spine}" fill="none" stroke="#eef4f3" stroke-width="22" stroke-linecap="round"/><path d="${spine}" fill="none" stroke="${BL}" stroke-width="18" stroke-dasharray="3 9"/>
 <path d="M122 262C140 290 176 300 190 286M122 262C132 290 128 314 108 324" fill="none" stroke="${BL}" stroke-width="7" stroke-linecap="round"/>
 <g fill="#eef4f3" stroke="${BL}" stroke-width="5" stroke-linejoin="round"><path d="M250 112C232 96 204 98 192 112L168 108L186 124L170 138L200 136C214 152 244 148 252 132Z"/><path fill="none" d="M236 104C248 78 268 72 286 76M218 102C222 80 214 70 204 64M192 112C170 104 160 88 140 90M176 134C160 146 152 140 136 146"/></g><circle cx="224" cy="117" r="7" fill="${BL}"/>
 ${legs.map(([,,x,y,dir],i)=>foot(x,y,dir,miss&&i===2?4:5)).join('')}
 <path d="M80 170q6 -16 22 -10q6 -14 20 -4M300 270q6 -16 22 -10q6 -14 20 -4M200 330q6 -16 22 -10q6 -14 20 -4" fill="none" stroke="${BL}" stroke-width="4" stroke-linecap="round"/>`}
const jar=(sh,p,o={})=>`<g transform="translate(20 -8) scale(1.8 1.55)">${vessel(sh,{pattern:p,...o})}</g>`;
const PIECES=[
 {g:()=>`<g transform="translate(-8 -70.4) scale(2.08)">${vessel('plate',{pattern:'lotus'})}</g>`,ok:1},
 {g:()=>jar('yuhu','lotus',{tilt:17}),f:'歪口',why:'瓶口歪了，一高一低。',at:[200,30]},
 {g:()=>`<g transform="translate(0 0) scale(2 1.75) translate(0 -20)">${vessel('bowl',{pattern:'lotus'})}</g><path d="M262 130L254 156L268 176L250 200L260 226L246 244" fill="none" stroke="#4a3b30" stroke-width="4" stroke-linejoin="round"/><path d="M254 156l-14 8M250 200l16 8" stroke="#4a3b30" stroke-width="2.5"/>`,f:'裂紋',why:'從口沿裂下來。裂了就會漏。',at:[256,185]},
 {g:()=>dragonPlate(true),f:'龍少一爪',why:'皇帝用的龍要五爪。有一隻腳只畫了四爪。',at:[252,285]},
 {g:()=>dragonPlate(false),ok:1},
 {g:()=>jar('meiping','lotus',{blur:5}),f:'顏色暈開',why:'青花糊成一片，看不清線條。',at:[200,196]},
 {g:()=>`<g transform="scale(2 1.75) translate(0 -20)">${vessel('bowl',{pattern:'wave'})}</g>`,ok:1},
 {g:()=>`<g transform="translate(-8 -70.4) scale(2.08)">${vessel('plate',{pattern:'cloud'})}</g><g fill="#2b211c"><ellipse cx="258" cy="140" rx="9" ry="7"/><circle cx="276" cy="158" r="5"/><circle cx="244" cy="124" r="3.5"/></g>`,f:'黑點',why:'窯裡的灰渣掉在釉上，留下黑點。',at:[260,142]},
 {g:()=>jar('pot','lotus')+`<path d="M140 250C128 232 146 214 160 226C172 214 196 228 188 244C206 258 186 282 170 270C158 286 132 274 140 250Z" fill="#c9a57e" stroke="#7c5c3e" stroke-width="3"/><g fill="#8a6a48"><circle cx="156" cy="246" r="3"/><circle cx="172" cy="258" r="2.5"/><circle cx="166" cy="236" r="2"/></g>`,f:'縮釉',why:'有一塊沒有蓋到釉，露出粗粗的胎。',at:[166,250]},
 {g:()=>jar('meiping','cloud'),ok:1}];
const psvg=(p,extra='')=>`<svg viewBox="0 0 400 400" role="img" aria-label="送來檢查的瓷器（示意）">${p.g()}${extra}</svg>`;
function puzzle(el,B,back){const C=[318,286],R=270,O=[300,300],ang=[-95,-35,28,88,142,206];
 const pt=(a,r)=>[O[0]+Math.cos(a*Math.PI/180)*r,O[1]+Math.sin(a*Math.PI/180)*r];
 const jag=(a,i)=>{const e=pt(a,R),dx=e[0]-C[0],dy=e[1]-C[1],L=Math.hypot(dx,dy);return[.25,.45,.62,.82].map((t,j)=>{const o=(j%2?1:-1)*(12+((i*7+j*5)%11));return[C[0]+dx*t-dy/L*o,C[1]+dy*t+dx/L*o]}).concat([e])};
 const art=`<circle cx="300" cy="300" r="270" fill="#eef4f3"/><g fill="none" stroke="${BL}" stroke-width="6"><circle cx="300" cy="300" r="250"/><circle cx="300" cy="300" r="236"/><circle cx="300" cy="300" r="168"/></g>${pat('lotus',300,300,3,BL,3.2)}${[0,45,90,135,180,225,270,315].map(a=>pat('cloud',...pt(a,202),.6,BL,4.5,a+90)).join('')}<path d="M110 240C130 160 190 108 270 96" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".8"/>`;
 const homes=[[780,150],[1030,150],[1280,150],[780,450],[1030,450],[1280,450]],order=shuf([0,1,2,3,4,5]);
 const P=ang.map((a,i)=>{const b=ang[(i+1)%6]+(i===5?360:0),ja=jag(a,i),jb=jag(ang[(i+1)%6],(i+1)%6);const d=`M${C}L${ja.join('L')}A${R} ${R} 0 0 1 ${jb.at(-1)}L${jb.slice(0,-1).reverse().join('L')}Z`;
  const mid=pt((a+b)/2,R*.56),h=homes[order[i]];return{d,off:[h[0]-mid[0],h[1]-mid[1]],set:false}});
 el.innerHTML=`${H('拼回一個盤子','把 6 片碎瓷拖到左邊的盤子裡。')}<div class="grow l3-pz"><svg viewBox="0 0 1430 600" data-clip><circle cx="300" cy="300" r="270" fill="#ffffff14" stroke="#fff" stroke-width="3" stroke-dasharray="12 14"/><defs>${P.map((p,i)=>`<clipPath id="l3pz${i}"><path d="${p.d}"/></clipPath>`).join('')}</defs>${P.map((p,i)=>`<g data-p="${i}" transform="translate(${p.off})" style="cursor:grab"><g clip-path="url(#l3pz${i})">${art}</g><path d="${p.d}" fill="none" stroke="#8d7a66" stroke-width="4" stroke-linejoin="round"/></g>`).join('')}</svg></div><p class="say" aria-live="polite">拼好 0 / 6 片</p><div class="row"><button class="bt l" data-a="help">幫我放一片</button><button class="bt g" data-a="back">回說明</button></div>`;
 const svg=$('.l3-pz svg',el),say=$('.say',el);let cur=null;
 const at=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 const set=i=>{const g=$(`[data-p="${i}"]`,svg),p=P[i];p.set=true;p.off=[0,0];g.setAttribute('transform','');g.style.cursor='default';g.lastElementChild.style.stroke='#c9a45a';svg.insertBefore(g,svg.querySelector('[data-p]'));const n=P.filter(q=>q.set).length;say.textContent=n===6?'✓ 拼好了！考古學家就是這樣，一片一片對花紋、對弧度。':`✓ 對了！拼好 ${n} / 6 片`};
 svg.onpointerdown=e=>{const g=e.target.closest('[data-p]');if(!g||cur||P[g.dataset.p].set)return;const i=+g.dataset.p,p=at(e);cur={i,g,id:e.pointerId,dx:P[i].off[0]-p.x,dy:P[i].off[1]-p.y};svg.append(g);try{svg.setPointerCapture(e.pointerId)}catch{}};
 svg.onpointermove=e=>{if(!cur||e.pointerId!==cur.id)return;const p=at(e);P[cur.i].off=[p.x+cur.dx,p.y+cur.dy];cur.g.setAttribute('transform',`translate(${P[cur.i].off})`)};
 svg.onpointerup=svg.onpointercancel=e=>{if(!cur||e.pointerId!==cur.id)return;const i=cur.i;cur=null;if(Math.hypot(...P[i].off)<70)set(i)};
 el.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a==='back')back();else if(a==='help'){const i=P.findIndex(p=>!p.set);if(i>=0)set(i)}}}
const A5={t:'御窯品管員',m:8,n:['全班分兩邊喊「送」或「碎」，台上的學生做決定。點瓷器可以放大看。','看完成績先問：只有一點點瑕疵，打碎不是很可惜嗎？','拼盤子請一組上台，一人一片。瓷器圖都是示意。'],d(el){const B=bin(),LIM=15;let order,i,ans,left,tid,busy,zoom;
 const stop=()=>{clearInterval(tid);tid=0};
 const intro=()=>{stop();el.innerHTML=`${H('御窯品管員','皇帝的瓷器，一點毛病都不能有。')}<div class="grow ctr col l3-intro"><div class="l3-row">${[0,3,5].map(k=>psvg(PIECES[k===5?9:k===3?4:0])).join('')}</div><p class="l3-big">10 件瓷器，每件 ${LIM} 秒。<br>完美的<b>送進宮</b>，有瑕疵的<b>打碎</b>。</p><p class="l3-tip">要檢查：口歪不歪、有沒有裂、顏色糊不糊、龍爪數目、黑點、缺釉。</p><button class="bt g" data-a="start" style="min-width:40rem">開始上工</button></div>`};
 const start=()=>{order=shuf(PIECES);i=0;ans=[];show()};
 function show(){stop();busy=false;zoom=false;left=LIM;el.innerHTML=`${H('御窯品管員',`第 ${i+1} 件／共 10 件。點瓷器可以放大。`)}<div class="meter l3-tm"><i style="width:100%"></i></div><div class="grow l3-qc"><button class="bt l3-pass" data-a="pass">送進宮<small>完美無瑕</small></button><div class="l3-belt" data-clip><div class="l3-pc">${psvg(order[i])}</div><div class="l3-roll"></div></div><button class="bt l3-break" data-a="break">打碎<small>有瑕疵</small></button></div><p class="say" aria-live="polite">　</p><div class="row"><button class="bt l" data-a="pause">暫停</button></div>`;
  run()}
 const run=()=>{stop();tid=setInterval(()=>{left-=.1;const m=$('.l3-tm i',el);if(m)m.style.width=Math.max(0,left/LIM*100)+'%';if(left<=0)decide(null)},100)};
 function decide(c){if(busy)return;busy=true;stop();const p=order[i];ans.push({p,c,right:c!=null&&(c==='pass')===!!p.ok});const box=$('.l3-pc',el),say=$('.say',el);box.style.transform='';$$('.l3-qc button',el).forEach(b=>b.disabled=true);
  if(c==='break'){const clips=['0 0,55% 0,48% 40%,0 35%','55% 0,100% 0,100% 45%,48% 40%','0 35%,48% 40%,35% 100%,0 100%','48% 40%,100% 45%,100% 100%,70% 100%','48% 40%,70% 100%,35% 100%'],dirs=[[-30,-18,-25],[34,-14,30],[-36,38,-50],[38,40,45],[4,52,15]],h=box.innerHTML;
   box.innerHTML=clips.map((q,k)=>`<div class="l3-sh" style="clip-path:polygon(${q});--x:${dirs[k][0]}%;--y:${dirs[k][1]}%;--r:${dirs[k][2]}deg">${h.replace(/l3v(\d+)/g,'l3v$1s'+k)}</div>`).join('');say.textContent='匡啷！打碎了。'}
  else if(c==='pass'){box.classList.add('go');say.textContent='送進宮了。'}else say.textContent='時間到！來不及決定。';
  B.to(()=>{if(++i<10)show();else result()},c==='break'?1100:800)}
 function result(){stop();const n=ans.filter(a=>a.right).length;el.innerHTML=`${H(`答對 ${n} / 10 件`,n>=9?'火眼金睛！可以當督陶官了。':n>=6?'不錯，再仔細一點。':'皇帝要生氣了，再練一次。')}<div class="l3-res">${ans.map(a=>`<div class="${a.right?'y':'n'}">${psvg(a.p,a.p.ok?'':`<circle cx="${a.p.at[0]}" cy="${a.p.at[1]}" r="52" fill="none" stroke="#d02a20" stroke-width="10"/>`)}<b>${a.right?'✓':'✗'} ${a.p.ok?'完美，該送':a.p.f}</b><span>${a.p.ok?'沒有瑕疵。':a.p.why}</span></div>`).join('')}</div><div class="row"><button class="bt l" data-a="start">再檢查一次</button><button class="bt g" data-a="why">打碎之後呢？</button></div>`}
 function why(){stop();const f=PICS.shards;el.innerHTML=`${H('打碎之後呢？','碎片沒有消失。')}<div class="grow l3-why">${f?`<figure><img src="${pic(f.f)}" alt="${f.c}"><figcaption>${f.c}</figcaption></figure>`:''}<div class="col" style="justify-content:center">${(FACTS.why||['官窯瓷器是給宮廷用的。落選品不能流到外面。','所以常常打碎，集中埋在御窯廠裡。','幾百年後，考古學家在景德鎮挖出大量碎片。','他們洗淨、分類、對花紋，一片一片拼回原樣。']).map((s,k)=>`<p class="card">${k+1}　${s}</p>`).join('')}<button class="bt g" data-a="puzzle">換你當考古學家：拼盤子</button><button class="bt l" data-a="start">回輸送帶再檢查一次</button></div></div>`}
 el.addEventListener('click',onc);
 function onc(e){const b=e.target.closest('button,.l3-pc');if(!b||!el.querySelector)return;const a=b.dataset.a;
  if(b.classList.contains('l3-pc')){if(busy||!tid)return;zoom=!zoom;const r=b.getBoundingClientRect();b.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;b.style.transform=zoom?'scale(2.3)':'';return}
  if(a==='start')start();else if(a==='pass'||a==='break')decide(a);else if(a==='why')why();else if(a==='puzzle'){el.removeEventListener('click',onc);puzzle(el,B,()=>{el.onclick=null;el.addEventListener('click',onc);why()})}
  else if(a==='pause'){if(tid){stop();b.textContent='繼續';$('.l3-pc',el).style.visibility='hidden'}else if(!busy){b.textContent='暫停';$('.l3-pc',el).style.visibility='';run()}}}
 intro();return()=>{stop();B.clear()}}};

/* ═════ 6 皇帝下訂單（加選） ═════ */
const EMP=[['永樂','甜白瓷很出名'],['宣德','青花和寶石紅很出名'],['成化','小巧的鬥彩很出名'],['嘉靖','熱鬧的五彩很出名'],['萬曆','畫得滿滿的五彩很出名']];
const USE=['祭拜天地','宮裡辦宴會','賞給外國使者','自己喝茶','擺在書房插花','祝賀太后生日'];
const GLZ={青花:{body:'#eef4f3',paint:'#1d3f91'},甜白:{body:'#f8f6ee',paint:'#dcd7c8'},寶石紅:{body:'#9c1420',paint:'#f0d8cc'},嬌黃:{body:'#f2c230',paint:'#8a5a08'},祭藍:{body:'#16307a',paint:'#cfdcff'},鬥彩:{body:'#f4f6ef',paint:'#1e449a',dc:1}};
const A6={t:'皇帝下訂單',m:6,x:1,n:['一組抽一張訂單，討論 1 分鐘再選器形、顏色、花紋。','上台句型：「啟稟皇上，這是＿＿，因為您＿＿，所以我選＿＿。」','沒有標準答案，理由說得通就好。'],d(el){let o=null,pick={sh:'',c:'',p:''},made=false;
 const art=()=>{const g=GLZ[pick.c||'青花'];let s=vessel(pick.sh||'meiping',{body:pick.c?g.body:'#d9d0bd',dc:g.dc,paint:pick.c?g.paint:'#4a4442',pattern:pick.p&&pick.p!=='無'?pick.p:null,op:made?1:.3});
 return`<svg viewBox="0 0 200 260" role="img" aria-label="設計的瓷器（示意）">${s}</svg>`};
 function draw(){if(!o){el.innerHTML=`${H('皇帝下訂單','先抽聖旨：哪位皇帝？做什麼用？')}<div class="grow ctr col"><div class="l3-row"><div class="l3-card">皇帝<b>？</b></div><div class="l3-card">用途<b>？</b></div></div><button class="bt g" data-a="draw" style="min-width:40rem">接聖旨（抽卡）</button></div>`;return}
  if(made){el.innerHTML=`<div class="grow l3-show"><div class="l3-stg">${art()}</div><div class="col" style="justify-content:center"><h1>啟稟皇上</h1><p class="card l3-say">這是一件<b>${pick.c}${pick.p==='無'?'素面':PAT[pick.p].n+'紋'}${SHAPE[pick.sh].n}</b>。<br>給<b>${o.e[0]}皇帝</b>「<b>${o.u}</b>」用。<br>我選這個顏色，是因為＿＿＿。<br>我選這個花紋，是因為＿＿＿。</p><p class="l3-tip">${o.u==='祭拜天地'?'小知識：明代嘉靖年間訂下規矩，天壇用藍、地壇用黃、日壇用紅、月壇用白。':`小知識：${o.e[0]}年間，${o.e[1]}。`}</p><div class="row"><button class="bt l" data-a="edit">改一下</button><button class="bt g" data-a="draw">下一張訂單</button></div></div></div>`;return}
  const grp=(k,t,items)=>`<div><p class="l3-lb">${t}</p><div class="l3-opts">${items.map(([v,l])=>`<button class="bt ${pick[k]===v?'on':''}" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div></div>`;
  el.innerHTML=`${H('皇帝下訂單',`<b>${o.e[0]}皇帝</b>要一件瓷器「<b>${o.u}</b>」用。（小提示：他那一朝${o.e[1]}。）`)}<div class="grow l3-od"><div class="l3-stg">${art()}</div><div class="col f1">${grp('sh','器形',Object.entries(SHAPE).map(([k,v])=>[k,v.n]))}${grp('c','顏色',Object.keys(GLZ).map(k=>[k,k]))}${grp('p','花紋',[...Object.entries(PAT).map(([k,v])=>[k,v.n]),['無','不要花紋']])}<div class="row"><button class="bt g" data-a="make" ${pick.sh&&pick.c&&pick.p?'':'disabled'} style="min-width:36rem">燒好了，呈給皇上</button></div></div></div>`}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.a==='draw'){o={e:shuf(EMP)[0],u:shuf(USE)[0]};pick={sh:'',c:'',p:''};made=false}else if(d.a==='make')made=true;else if(d.a==='edit')made=false;else if(d.k)pick[d.k]=d.v;draw()};draw()}};

/* ═════ 7 紅色好難燒（加選） ═════ */
const A7={t:'紅色好難燒',m:4,x:1,n:['先猜：十次能成功幾次？','請學生每次只改一個旋鈕，看看結果有沒有變。','機率是遊戲設定的示意，不是歷史數字。重點是：銅紅很挑溫度和窯裡的空氣。'],d(el){const B=bin();let T=50,a=50,tries=[],busy=false;
 const res=()=>{const dT=Math.abs(T-64),da=Math.abs(a-70),good=Math.max(0,1-dT/22)*Math.max(0,1-da/26),r=Math.random();
  if(r<good*.27)return{n:'寶石紅',c:'#a80f1d',ok:1,t:'成功！紅得像寶石。'};
  if(T>78)return{n:'紅色跑光',c:'#e6e2d6',t:'溫度太高，銅跑掉了，只剩淡淡的白。'};
  if(T<45)return{n:'暗褐',c:'#6b4a3c',t:'溫度不夠，釉沒融好，顏色濁濁的。'};
  if(a<50)return{n:'變成綠斑',c:'#5d8062',t:'窯裡空氣太多，銅偏向綠色。'};
  if(a>87)return{n:'黑紅',c:'#3b1216',t:'煙太重，顏色發黑。'};
  return Math.random()<.5?{n:'豬肝色',c:'#6e2a2c',t:'差一點！紅得不夠亮。'}:{n:'紅白不勻',c:'#c27b74',t:'一邊紅一邊白。窯裡每個位置都不一樣。'}};
 const bowl=(c,op=1)=>`<svg viewBox="10 70 180 170" aria-hidden="true">${vessel('bowl',{body:c,op})}<path d="M14 92H186" stroke="#f3eee2" stroke-width="6" stroke-linecap="round"/></svg>`;
 el.innerHTML=`${H('紅色好難燒','只有十次機會。燒得出寶石紅嗎？（示意）')}<div class="grow l3-red"><div class="l3-rbig"></div><div class="col f1" style="justify-content:center"><label class="l3-r"><span>窯的溫度 <b data-tv></b></span><input type="range" min="0" max="100" data-s="T" aria-label="窯的溫度"></label><label class="l3-r"><span>窯裡的空氣 <b data-av></b></span><input type="range" min="0" max="100" data-s="a" aria-label="窯裡的空氣"></label><p class="say" aria-live="polite">　</p><div class="row"><button class="bt g" data-a="go" style="min-width:30rem">燒！</button><button class="bt l" data-a="re">重來十次</button></div></div></div><div class="l3-shelf"></div>`;
 const big=$('.l3-rbig',el),say=$('.say',el),go=$('[data-a=go]',el),inp=$$('input',el);inp[0].value=T;inp[1].value=a;
 const lab=()=>{$('[data-tv]',el).textContent=T<34?'偏低':T<56?'中低':T<74?'中高':'很高';$('[data-av]',el).textContent=a<35?'很通風':a<65?'有點悶':a<88?'悶著燒':'濃煙'};
 const shelf=()=>{$('.l3-shelf',el).innerHTML=Array.from({length:10},(_,k)=>{const t=tries[k];return`<div class="${t?.ok?'y':''}">${t?bowl(t.c)+`<b>${t.ok?'✓':'✗'} ${t.n}</b>`:`<i>${k+1}</i>`}</div>`}).join('');go.disabled=tries.length>=10};
 el.oninput=e=>{const s=e.target.dataset.s;if(s==='T')T=+e.target.value;else a=+e.target.value;lab()};
 el.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d||busy)return;if(d.a==='re'){tries=[];big.innerHTML=bowl('#cfc6b4',0);say.textContent='　';shelf();return}if(tries.length>=10)return;busy=true;go.disabled=true;const r=res();big.classList.add('hot');say.textContent='燒窯中⋯⋯';big.innerHTML=bowl('#cfc6b4',0);
  B.to(()=>{busy=false;big.classList.remove('hot');tries.push(r);big.innerHTML=bowl(r.c);const n=tries.filter(t=>t.ok).length;say.innerHTML=`${r.ok?'✓':'✗'} ${r.t}${tries.length===10?`<br>十次成功 <b>${n}</b> 次。難怪好的紅釉特別珍貴。`:''}`;shelf()},reduce()?300:1100)};
 big.innerHTML=bowl('#cfc6b4',0);lab();shelf();return()=>B.clear()}};

LES[3]={wall:'#1f3f86',deep:'#0e2150',home:PICS.home||PICS.cover?.f||D.items?.[0]?.im?.[0]?.f,homePos:'50% 45%',
 cover:{h:'皇帝的<br>瓷器工廠',p:'畫上去是灰黑色的，為什麼燒完變成藍色？',img:PICS.reigns?.['永樂']?.f||PICS.cover?.f,pos:'50% 50%',alt:'永樂青花扁壺',n:['開場問：如果你是皇帝，想要什麼顏色的碗？','按右下角「下一頁」開始。']},
 items:D.items,quiz:D.quiz,acts:[A1,A2,A3,A4,A5,A6,A7]};
}

;
/* ch/d4.js */
// 第 4 節資料：東周青銅器（出處見 notes/d4.md）
window.D4={
 "items": [
  {
   "t": "子犯龢鐘",
   "d": "春秋中期・青銅・最大件高 71.2 公分",
   "pos": "50% 45%",
   "th": "bz_zhong",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 購銅000090",
   "im": [
    {
     "f": "bz_zhong",
     "w": 657,
     "h": 986,
     "c": "其中最大的一件",
     "s": [
      {
       "x": 50,
       "y": 15,
       "t": "甬",
       "n": "鐘上面的長柄"
      },
      {
       "x": 47,
       "y": 30,
       "t": "掛鉤環",
       "n": "繩子從這裡穿過去掛起來"
      },
      {
       "x": 22,
       "y": 53,
       "t": "枚",
       "n": "一顆一顆凸起的乳丁"
      },
      {
       "x": 72,
       "y": 47,
       "t": "龍紋帶",
       "n": "S 形的雙頭龍"
      },
      {
       "x": 46,
       "y": 42,
       "t": "銘文",
       "n": "中間這一條刻著字"
      },
      {
       "x": 48,
       "y": 80,
       "t": "敲擊區",
       "n": "敲中間和旁邊，聲音不一樣"
      }
     ]
    },
    {
     "f": "bz_zhongset",
     "w": 1300,
     "h": 439,
     "c": "院藏子犯龢鐘中的 8 件，由大排到小（合成示意）",
     "s": []
    },
    {
     "f": "bz_zhong_ming",
     "w": 740,
     "h": 986,
     "c": "銘文近照：字刻在鐘面上",
     "s": []
    },
    {
     "f": "bz_zhong_wen",
     "w": 740,
     "h": 986,
     "c": "紋飾近照：凸起的枚和龍紋帶",
     "s": []
    },
    {
     "f": "bz_zhong_top",
     "w": 1088,
     "h": 815,
     "c": "從上面看：鐘口不是圓的",
     "s": []
    },
    {
     "f": "bz_zhong_in",
     "w": 1088,
     "h": 815,
     "c": "從下面看：像兩片瓦合起來",
     "s": []
    }
   ],
   "x": [
    [
     "一口鐘掛起來時，長柄朝上。",
     "鐘身左右兩邊有好多凸起的乳丁。"
    ],
    [
     "鐘有大有小，哪一個聲音比較低？",
     "為什麼鐘口不做成圓的？"
    ],
    [
     "子犯是晉文公重耳的舅舅。",
     "他陪重耳在外流亡十九年，後來幫他回國當國君。"
    ]
   ]
  },
  {
   "t": "嵌松石犧尊",
   "d": "戰國中期・青銅嵌金銀與綠松石・高 29 公分",
   "pos": "35% 45%",
   "th": "bz_xi",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故銅002382",
   "im": [
    {
     "f": "bz_xi",
     "w": 1195,
     "h": 708,
     "c": "一隻站著的動物，其實是裝酒的器具",
     "s": [
      {
       "x": 16,
       "y": 35,
       "t": "嘴巴",
       "n": "酒從嘴巴倒出來"
      },
      {
       "x": 26,
       "y": 29,
       "t": "金眼睛",
       "n": "圓圓的眼睛用黃金做"
      },
      {
       "x": 25,
       "y": 22,
       "t": "綠松石",
       "n": "頭上一點一點的藍綠色"
      },
      {
       "x": 35,
       "y": 36,
       "t": "金項圈",
       "n": "脖子上戴著一圈金"
      },
      {
       "x": 56,
       "y": 41,
       "t": "蓋子",
       "n": "背上可以打開，把酒倒進去"
      },
      {
       "x": 70,
       "y": 58,
       "t": "金銀絲",
       "n": "身上嵌著細細的斜雲紋"
      }
     ]
    },
    {
     "f": "bz_xi_lid",
     "w": 1195,
     "h": 896,
     "c": "打開背上的蓋子",
     "s": []
    },
    {
     "f": "bz_xi_side",
     "w": 1195,
     "h": 896,
     "c": "從側面看",
     "s": []
    },
    {
     "f": "bz_xi_front",
     "w": 709,
     "h": 986,
     "c": "從正面看",
     "s": []
    }
   ],
   "x": [
    [
     "找找看牠身上哪裡亮亮的。",
     "背上有一個可以打開的蓋子。"
    ],
    [
     "酒要從哪裡進去？從哪裡出來？",
     "如果讓你做一個動物容器，你選什麼動物？"
    ],
    [
     "犧尊就是做成動物樣子的酒器。",
     "工匠在青銅上刻出細溝，再把金銀和寶石嵌進去。"
    ]
   ]
  },
  {
   "t": "蟠虺紋鼎",
   "d": "春秋・青銅・高 28.3 公分",
   "pos": "50% 50%",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 中銅001687",
   "im": [
    {
     "f": "bz_ding",
     "w": 900,
     "h": 662,
     "c": "有蓋子的圓鼎",
     "s": [
      {
       "x": 25,
       "y": 22,
       "t": "立耳",
       "n": "兩邊豎起來的耳朵"
      },
      {
       "x": 51,
       "y": 20,
       "t": "蓋鈕",
       "n": "蓋子翻過來可以放穩"
      },
      {
       "x": 52,
       "y": 35,
       "t": "蟠虺紋",
       "n": "肚子上滿滿的小蛇紋"
      },
      {
       "x": 49,
       "y": 54,
       "t": "範線",
       "n": "模子合起來留下的線"
      },
      {
       "x": 49,
       "y": 63,
       "t": "獸頭",
       "n": "腳的上面做成動物臉"
      },
      {
       "x": 49,
       "y": 89,
       "t": "蹄足",
       "n": "三隻腳像動物的蹄"
      }
     ]
    },
    {
     "f": "bz_ding_wen",
     "w": 1007,
     "h": 270,
     "c": "紋飾近照：很多小蛇纏在一起",
     "s": []
    }
   ],
   "x": [
    [
     "鼎有三隻腳、兩個耳朵。",
     "肚子上有一圈細細密密的花紋。"
    ],
    [
     "三隻腳站得穩嗎？",
     "腳下面如果生火，鼎裡可以做什麼？"
    ],
    [
     "鼎原本是煮肉、盛肉的器具。",
     "後來鼎的數量變成身分的記號。"
    ]
   ]
  },
  {
   "t": "嵌紅銅壺",
   "d": "戰國・青銅嵌紅銅・高 43.5 公分",
   "pos": "50% 40%",
   "th": "bz_hu",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 故銅000014",
   "im": [
    {
     "f": "bz_hu",
     "w": 792,
     "h": 900,
     "c": "鳥獸紋壺",
     "s": [
      {
       "x": 50,
       "y": 16,
       "t": "壺口",
       "n": "裝酒或裝水從這裡進出"
      },
      {
       "x": 25,
       "y": 39,
       "t": "鋪首銜環",
       "n": "獸面咬著圓環，方便提"
      },
      {
       "x": 52,
       "y": 37,
       "t": "紅銅花紋",
       "n": "紅紅的地方是另一種金屬"
      },
      {
       "x": 50,
       "y": 66,
       "t": "分層花紋",
       "n": "一層一層排得很整齊"
      },
      {
       "x": 50,
       "y": 88,
       "t": "圈足",
       "n": "底下一圈，讓壺站穩"
      }
     ]
    },
    {
     "f": "bz_hu_side",
     "w": 792,
     "h": 900,
     "c": "從側面看提環",
     "s": []
    },
    {
     "f": "bz_hu_deer",
     "w": 1149,
     "h": 990,
     "c": "近照：用紅銅嵌出來的鹿",
     "s": []
    }
   ],
   "x": [
    [
     "壺身的花紋分成好幾層。",
     "最下面一層有很像真的鹿。"
    ],
    [
     "不用顏料，怎麼讓花紋有顏色？",
     "你找得到鳥和龍嗎？"
    ],
    [
     "七層花紋裡有鳳鳥、獨角龍和鹿。",
     "紅色的圖案是嵌進去的紅銅。"
    ]
   ]
  },
  {
   "t": "蟠虺紋敦",
   "d": "戰國・青銅・高 18.2 公分",
   "pos": "50% 50%",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 中銅001604",
   "im": [
    {
     "f": "bz_dui",
     "w": 900,
     "h": 667,
     "c": "蓋子和身體合起來像一顆球",
     "s": [
      {
       "x": 35,
       "y": 20,
       "t": "蓋上環鈕",
       "n": "蓋子翻過來就變成腳"
      },
      {
       "x": 50,
       "y": 47,
       "t": "合口",
       "n": "上下兩半從這裡分開"
      },
      {
       "x": 14,
       "y": 52,
       "t": "耳環",
       "n": "兩邊的圓環方便拿"
      },
      {
       "x": 33,
       "y": 86,
       "t": "環形足",
       "n": "用圓環當腳"
      },
      {
       "x": 45,
       "y": 33,
       "t": "細花紋",
       "n": "淺淺的蟠虺紋"
      }
     ]
    },
    {
     "f": "bz_dui_open",
     "w": 900,
     "h": 698,
     "c": "傾斜擺放，旁邊是掉下來的圈",
     "s": []
    }
   ],
   "x": [
    [
     "上半和下半長得很像。",
     "身上有好多個小圓環。"
    ],
    [
     "蓋子打開倒放，可以當什麼用？",
     "它像現在的哪一種餐具？"
    ],
    [
     "敦讀作「對」，是裝飯食的器具。",
     "蓋和身合起來，幾乎是一個球。"
    ]
   ]
  },
  {
   "t": "四山紋鏡",
   "d": "戰國・青銅・直徑 13.6 公分",
   "pos": "50% 50%",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 中銅000256",
   "im": [
    {
     "f": "bz_jing",
     "w": 880,
     "h": 905,
     "c": "鏡子的背面",
     "s": [
      {
       "x": 50,
       "y": 49,
       "t": "鏡鈕",
       "n": "穿繩子，方便拿"
      },
      {
       "x": 57,
       "y": 43,
       "t": "方框",
       "n": "中間是一個正方形"
      },
      {
       "x": 77,
       "y": 48,
       "t": "山字紋",
       "n": "四個像「山」字的圖案"
      },
      {
       "x": 73,
       "y": 26,
       "t": "葉子",
       "n": "愛心形狀的小葉子"
      },
      {
       "x": 29,
       "y": 31,
       "t": "底紋",
       "n": "細細的圖案一直重複"
      }
     ]
    },
    {
     "f": "bz_jing_long",
     "w": 884,
     "h": 900,
     "c": "另一面院藏銅鏡：龍紋複合鏡",
     "s": []
    }
   ],
   "x": [
    [
     "你看到幾個「山」字？",
     "底下的小花紋一直重複。"
    ],
    [
     "照臉的是哪一面？",
     "一樣的小圖案，一個一個刻比較快，還是蓋印比較快？"
    ],
    [
     "古人用磨亮的銅面照臉。",
     "博物館常展背面，因為花紋在背面。"
    ]
   ]
  },
  {
   "t": "越王州句劍",
   "d": "戰國早期・青銅・長 49.5 公分",
   "pos": "50% 30%",
   "th": "bz_jian_ming",
   "ext": "院藏延伸",
   "src": "國立故宮博物院 中銅000421",
   "im": [
    {
     "f": "bz_jian",
     "w": 458,
     "h": 1100,
     "c": "劍身又長又直",
     "s": [
      {
       "x": 50,
       "y": 9,
       "t": "劍尖",
       "n": "最前面收成尖尖的"
      },
      {
       "x": 50,
       "y": 40,
       "t": "劍脊",
       "n": "中間凸起一條，比較堅固"
      },
      {
       "x": 50,
       "y": 85,
       "t": "劍格",
       "n": "擋在手和劍刃中間"
      },
      {
       "x": 50,
       "y": 94,
       "t": "圓箍",
       "n": "握柄上的兩道圓圈"
      }
     ]
    },
    {
     "f": "bz_jian_ming",
     "w": 735,
     "h": 900,
     "c": "劍格上的銘文",
     "s": []
    },
    {
     "f": "bz_jian_ge",
     "w": 735,
     "h": 900,
     "c": "劍格另一面，圓點旁也有字",
     "s": []
    },
    {
     "f": "bz_jian_shou",
     "w": 1069,
     "h": 711,
     "c": "劍首：一圈一圈的同心圓",
     "s": []
    }
   ],
   "x": [
    [
     "劍格雖然小，上面卻有字。",
     "劍柄底部有一圈一圈的圓。"
    ],
    [
     "為什麼要把名字刻在劍上？",
     "兩千多年的劍，怎麼看出是誰的？"
    ],
    [
     "劍上寫著「越王州句」和「自作用劍」。",
     "意思是：越王州句做了自己用的劍。"
    ]
   ]
  }
 ],
 "quiz": [
  {
   "p": 100,
   "q": "東周分成哪兩個時期？",
   "o": [
    "夏朝和商朝",
    "春秋和戰國",
    "秦朝和漢朝"
   ],
   "a": 1,
   "e": "東周前半叫春秋，後半叫戰國。"
  },
  {
   "p": 100,
   "q": "剛鑄好的青銅器大多是什麼顏色？",
   "o": [
    "金黃色",
    "翠綠色",
    "黑色"
   ],
   "a": 0,
   "e": "綠色是後來長出的銅鏽。"
  },
  {
   "p": 100,
   "q": "鼎原本主要拿來做什麼？",
   "o": [
    "照臉",
    "裝水來洗手",
    "煮肉和盛肉"
   ],
   "a": 2,
   "e": "鼎是食器，後來也代表身分。"
  },
  {
   "p": 100,
   "q": "很多口鐘排成一組，叫做什麼？",
   "o": [
    "編鐘",
    "鬧鐘",
    "警鐘"
   ],
   "a": 0,
   "e": "大小不同的鐘排成組，可以演奏。"
  },
  {
   "p": 100,
   "q": "那件動物造形的犧尊是裝什麼的？",
   "o": [
    "米飯",
    "酒",
    "鹽"
   ],
   "a": 1,
   "e": "它是酒器。"
  },
  {
   "p": 200,
   "q": "文獻說天子用幾個鼎？",
   "o": [
    "五個",
    "七個",
    "九個"
   ],
   "a": 2,
   "e": "常說「天子九鼎八簋」，這是文獻的說法。"
  },
  {
   "p": 200,
   "q": "子犯龢鐘的子犯，是誰的舅舅？",
   "o": [
    "晉文公重耳",
    "秦始皇",
    "孔子"
   ],
   "a": 0,
   "e": "子犯陪重耳流亡，幫他回國。"
  },
  {
   "p": 200,
   "q": "子犯龢鐘敲不同位置，會怎樣？",
   "o": [
    "完全發不出任何聲音",
    "發出兩個不同的音",
    "兩處聲音一模一樣"
   ],
   "a": 1,
   "e": "一鐘雙音：正面和側面音高不同。"
  },
  {
   "p": 200,
   "q": "嵌紅銅壺上紅色的花紋是什麼？",
   "o": [
    "後來塗上的紅油漆",
    "嵌進去的紅銅",
    "黏上去的紅色玉石"
   ],
   "a": 1,
   "e": "用不同金屬做出顏色。"
  },
  {
   "p": 200,
   "q": "「禮壞樂崩」是在說什麼？",
   "o": [
    "演奏用的樂器全都摔壞了",
    "舉行典禮的房子倒掉了",
    "原本的禮樂規矩亂了"
   ],
   "a": 2,
   "e": "大家不再照原來的身分守規矩。"
  },
  {
   "p": 300,
   "q": "塊範法的「範」是什麼？",
   "o": [
    "鑄造用的模子",
    "器物上的一種花紋",
    "祭祀用的一種酒"
   ],
   "a": 0,
   "e": "把銅液倒進陶做的模子裡。"
  },
  {
   "p": 300,
   "q": "塊範法澆銅液之前，要先做什麼？",
   "o": [
    "打磨器物",
    "把陶範合起來",
    "上綠色顏料"
   ],
   "a": 1,
   "e": "外範和內範合好，中間的空隙就是器壁。"
  },
  {
   "p": 300,
   "q": "哪一種方法先用蠟做出形狀？",
   "o": [
    "嵌錯法",
    "印模法",
    "失蠟法"
   ],
   "a": 2,
   "e": "蠟受熱流掉，再把銅液倒進去。"
  },
  {
   "p": 300,
   "q": "越王州句劍的銘文在哪裡？",
   "o": [
    "劍格上",
    "劍尖上",
    "劍鞘上"
   ],
   "a": 0,
   "e": "劍格兩面都有字。"
  },
  {
   "p": 300,
   "q": "子犯龢鐘的鐘口是什麼形狀？",
   "o": [
    "像碗口一樣圓滾滾的正圓形",
    "像盒子一樣四四方方的正方形",
    "兩片瓦合起來的尖橢圓"
   ],
   "a": 2,
   "e": "這叫合瓦式。"
  }
 ],
 "pics": {
  "bellset": {
   "f": "bz_zhongset",
   "w": 1300,
   "h": 439,
   "c": "子犯龢鐘 8 件，依高度排列（合成示意）",
   "bells": [
    {
     "x": 8.3,
     "y": 60.6,
     "x0": 0.9,
     "y0": 11.3,
     "w": 14.9,
     "h": 79.5,
     "cm": 71.2,
     "f": "bz_bell1"
    },
    {
     "x": 23.8,
     "y": 62.2,
     "x0": 16.7,
     "y0": 15.4,
     "w": 14.3,
     "h": 75.4,
     "cm": 67.6,
     "f": "bz_bell2"
    },
    {
     "x": 38.8,
     "y": 62.6,
     "x0": 31.9,
     "y0": 16.4,
     "w": 13.8,
     "h": 74.4,
     "cm": 66.7,
     "f": "bz_bell3"
    },
    {
     "x": 53.1,
     "y": 64.9,
     "x0": 46.5,
     "y0": 22.4,
     "w": 13.2,
     "h": 68.5,
     "cm": 61.5,
     "f": "bz_bell4"
    },
    {
     "x": 65.4,
     "y": 72.1,
     "x0": 60.6,
     "y0": 41.3,
     "w": 9.5,
     "h": 49.7,
     "cm": 44.5,
     "f": "bz_bell6"
    },
    {
     "x": 75.6,
     "y": 72.2,
     "x0": 71.0,
     "y0": 41.7,
     "w": 9.3,
     "h": 49.1,
     "cm": 44.0,
     "f": "bz_bell5"
    },
    {
     "x": 85.4,
     "y": 73.1,
     "x0": 81.2,
     "y0": 44.0,
     "w": 8.4,
     "h": 46.9,
     "cm": 42.0,
     "f": "bz_bell7"
    },
    {
     "x": 94.8,
     "y": 73.3,
     "x0": 90.4,
     "y0": 44.8,
     "w": 8.7,
     "h": 46.0,
     "cm": 41.2,
     "f": "bz_bell8"
    }
   ]
  },
  "closeup": {
   "pan": {
    "f": "bz_ding_wen",
    "w": 1007,
    "h": 270,
    "c": "蟠虺紋：很多小蛇纏在一起"
   },
   "qian": {
    "f": "bz_hu_deer",
    "w": 1149,
    "h": 990,
    "c": "嵌紅銅的鹿"
   },
   "ming": {
    "f": "bz_zhong_ming",
    "w": 740,
    "h": 986,
    "c": "子犯龢鐘的銘文"
   },
   "jianming": {
    "f": "bz_jian_ming",
    "w": 735,
    "h": 900,
    "c": "劍格銘文"
   },
   "longwen": {
    "f": "bz_zhong_wen",
    "w": 740,
    "h": 986,
    "c": "鐘上的龍紋帶"
   },
   "songshi": {
    "f": "bz_xi_lid",
    "w": 1195,
    "h": 896,
    "c": "犧尊頭上的綠松石"
   }
  },
  "shapes": [
   {
    "f": "bz_bell1",
    "name": "鐘",
    "use": "樂器：敲出音樂"
   },
   {
    "f": "bz_xi",
    "name": "犧尊",
    "use": "酒器：裝酒倒酒"
   },
   {
    "f": "bz_ding",
    "name": "鼎",
    "use": "食器：煮肉盛肉"
   },
   {
    "f": "bz_hu",
    "name": "壺",
    "use": "酒器或水器"
   },
   {
    "f": "bz_dui",
    "name": "敦",
    "use": "食器：裝飯食"
   },
   {
    "f": "bz_jing",
    "name": "鏡",
    "use": "日用品：照臉"
   },
   {
    "f": "bz_jian",
    "name": "劍",
    "use": "兵器：防身打仗"
   }
  ],
  "cover": {
   "f": "bz_ding",
   "w": 900,
   "h": 662,
   "c": "蟠虺紋鼎",
   "alt": "有蓋的青銅鼎",
   "pos": "50% 45%"
  },
  "time": {
   "f": "bz_ding",
   "w": 900,
   "h": 662,
   "c": "蟠虺紋鼎",
   "alt": "蟠虺紋鼎",
   "clip": "polygon(24.2% 12.4%,23.0% 33.2%,23.9% 34.0%,23.2% 37.5%,23.2% 41.8%,24.8% 47.9%,28.6% 53.9%,28.3% 55.1%,28.9% 59.1%,28.4% 60.3%,29.1% 61.3%,28.7% 63.0%,30.1% 64.2%,30.4% 67.7%,30.1% 79.2%,29.4% 81.6%,27.4% 83.4%,27.7% 85.0%,29.6% 85.6%,36.0% 85.3%,37.0% 86.1%,37.0% 83.1%,34.8% 82.9%,35.3% 64.4%,35.9% 58.8%,44.3% 60.9%,44.2% 62.7%,44.7% 63.1%,44.3% 64.5%,44.8% 66.8%,45.7% 68.4%,46.2% 78.9%,45.7% 79.0%,45.7% 86.6%,44.0% 86.7%,44.1% 87.5%,44.8% 87.5%,44.1% 88.4%,44.3% 90.3%,48.0% 90.9%,53.4% 90.3%,53.4% 88.2%,52.7% 87.6%,53.4% 86.7%,52.6% 87.2%,51.4% 86.6%,51.7% 68.3%,52.9% 66.0%,53.2% 63.6%,52.8% 62.7%,53.2% 60.9%,61.4% 59.7%,61.6% 77.6%,61.1% 81.7%,60.8% 82.5%,60.2% 81.9%,60.2% 85.3%,68.4% 85.0%,68.7% 82.6%,66.4% 80.5%,66.0% 78.9%,66.6% 64.5%,67.6% 64.4%,68.0% 63.6%,67.6% 61.8%,68.3% 60.9%,67.9% 59.4%,68.6% 56.6%,68.4% 55.0%,72.7% 49.2%,74.6% 43.7%,74.9% 35.3%,75.8% 35.5%,76.1% 34.4%,75.8% 14.0%,73.1% 13.3%,73.2% 28.7%,72.8% 29.6%,71.6% 24.9%,66.8% 23.0%,66.9% 19.8%,65.6% 18.9%,65.9% 18.7%,66.3% 15.0%,65.4% 14.2%,64.0% 14.2%,63.1% 22.2%,54.0% 21.6%,53.9% 17.1%,53.2% 16.5%,50.6% 16.2%,49.8% 15.4%,49.2% 16.0%,48.9% 21.0%,36.8% 22.4%,36.7% 19.2%,36.0% 18.9%,36.4% 15.1%,35.1% 14.5%,34.9% 15.3%,34.1% 15.1%,33.6% 22.5%,28.6% 23.9%,27.4% 28.2%,25.9% 30.1%,25.6% 27.3%,26.4% 12.1%,25.3% 12.7%)"
  },
  "pattern": {
   "chi": {
    "f": "bz_ding_wen",
    "w": 1007,
    "h": 270,
    "c": "真的鼎：蟠虺紋，很多小蛇纏在一起",
    "pos": "50% 50%"
   },
   "yun": {
    "f": "bz_zhong_top",
    "w": 1088,
    "h": 815,
    "c": "子犯龢鐘頂部：一圈圈方形的捲紋",
    "pos": "50% 45%"
   },
   "any": {
    "f": "bz_zhong_wen",
    "w": 740,
    "h": 986,
    "c": "子犯龢鐘：一段一段的龍紋帶",
    "pos": "50% 40%"
   }
  },
  "uses": [
   {
    "f": "bz_bell1",
    "name": "鐘（子犯龢鐘）",
    "o": [
     "煮湯的鍋子",
     "敲出音樂的樂器",
     "裝酒的桶子"
    ],
    "a": 1,
    "why": "敲它會發出聲音，大小不同的鐘排成一組。",
    "z": [
     50,
     22,
     2
    ]
   },
   {
    "f": "bz_xi",
    "name": "犧尊",
    "o": [
     "裝酒的器具",
     "小朋友的玩具",
     "點燈的燈座"
    ],
    "a": 0,
    "why": "背上有蓋子可以倒酒進去，酒從嘴巴流出來。",
    "z": [
     55,
     42,
     2.6
    ]
   },
   {
    "f": "bz_ding",
    "name": "鼎",
    "o": [
     "裝水洗手",
     "收藏珠寶",
     "煮肉和盛肉"
    ],
    "a": 2,
    "why": "三隻腳架高，腳下可以生火。",
    "z": [
     50,
     75,
     2
    ]
   },
   {
    "f": "bz_hu",
    "name": "壺",
    "o": [
     "裝酒或水",
     "敲擊奏樂",
     "照臉整理頭髮"
    ],
    "a": 0,
    "why": "肚子大、口比較小，適合裝液體，兩邊的環方便提。",
    "z": [
     27,
     42,
     2.6
    ]
   },
   {
    "f": "bz_dui",
    "name": "敦（讀作「對」）",
    "o": [
     "裝首飾的盒子",
     "裝飯食的器具",
     "燒香的爐子"
    ],
    "a": 1,
    "why": "蓋和身各是半個球，蓋子倒放也能盛東西。",
    "z": [
     50,
     22,
     2
    ]
   },
   {
    "f": "bz_jing",
    "name": "銅鏡（背面）",
    "o": [
     "盛菜的盤子",
     "打仗的盾牌",
     "照臉的鏡子"
    ],
    "a": 2,
    "why": "另一面磨得很亮就能照人，中間的鈕可以穿繩子。",
    "z": [
     50,
     49,
     3
    ]
   },
   {
    "f": "bz_jian",
    "name": "劍",
    "o": [
     "防身打仗的兵器",
     "攪拌食物的棒子",
     "寫字的工具"
    ],
    "a": 0,
    "why": "有尖、有刃，手握的地方前面還有劍格。",
    "z": [
     50,
     87,
     2.6
    ]
   }
  ],
  "inscription": {
   "f": "bz_zhong_ming",
   "w": 740,
   "h": 986,
   "c": "子犯龢鐘的銘文",
   "name": "子犯龢鐘的銘文",
   "text": [
    "字刻在鐘面中間，要靠近才看得清楚。",
    "整套 8 件的銘文接起來，一共 132 字。",
    "內容說子犯幫晉文公回國、打勝仗、會合諸侯。"
   ],
   "src": "國立故宮博物院 子犯龢鐘（政府資料開放授權）"
  }
 },
 "facts": {
  "show": {
   "name": "東周迴響：春秋戰國青銅器特展",
   "date": "2027/01/12－2029/03/04",
   "place": "故宮南院"
  },
  "time": [
   {
    "n": "西周結束、東周開始",
    "y": -770
   },
   {
    "n": "春秋",
    "y": -770
   },
   {
    "n": "戰國（大約）",
    "y": -475
   },
   {
    "n": "周王室滅亡",
    "y": -256
   },
   {
    "n": "秦統一天下",
    "y": -221
   }
  ],
  "li": {
   "say": "周代用禮和樂分出身分。誰能用幾件禮器，都有規矩。",
   "note": "以下是文獻和後人整理的說法，出土情況不一定完全照這樣。",
   "ranks": [
    {
     "who": "天子",
     "ding": 9,
     "gui": 8
    },
    {
     "who": "諸侯",
     "ding": 7,
     "gui": 6
    },
    {
     "who": "卿大夫",
     "ding": 5,
     "gui": 4
    },
    {
     "who": "士",
     "ding": 3,
     "gui": 2
    }
   ],
   "broken": "到了東周，周王的力量變弱，很多人用超過自己身分的禮器。後人常用「禮壞樂崩」形容。"
  },
  "cast": [
   {
    "t": "做模",
    "n": "用泥土做出器物的樣子"
   },
   {
    "t": "翻外範",
    "n": "在模外面敷泥，分塊取下來"
   },
   {
    "t": "做內範",
    "n": "做一個小一圈的泥芯"
   },
   {
    "t": "合範",
    "n": "把泥塊組合起來，中間留空隙"
   },
   {
    "t": "澆銅液",
    "n": "把熔化的銅液倒進空隙"
   },
   {
    "t": "拆範",
    "n": "冷卻後敲掉泥範"
   },
   {
    "t": "打磨",
    "n": "磨掉多出來的銅和接縫"
   }
  ],
  "tech": [
   {
    "t": "失蠟法",
    "n": "先用蠟做形狀，外面包泥，蠟流掉後倒銅液。能做很細的鏤空。"
   },
   {
    "t": "嵌紅銅、錯金銀",
    "n": "把紅銅、金、銀或松石嵌進銅器，做出顏色。"
   },
   {
    "t": "印模花紋",
    "n": "用同一塊印版重複壓出花紋，又快又整齊。"
   }
  ],
  "color": "青銅是銅加上錫等金屬。剛鑄好多半是金黃色，綠色是後來的銅鏽。",
  "twotone": "子犯龢鐘敲正面和側面，會發出兩個音，相差大約三度。",
  "zifan": [
   "子犯就是狐偃，是重耳的舅舅。",
   "重耳在外流亡十九年，子犯一直陪著他。",
   "重耳回國當上國君，就是晉文公。",
   "晉國在城濮之戰打敗楚國。",
   "晉文公在踐土會盟諸侯，尊敬周王。",
   "子犯得到很好的銅料，鑄了這套鐘，希望子孫好好收藏。"
  ],
  "count": "故宮收藏 12 件：一套完整的 8 件，加上另一套的 4 件。8 件那一套共有銘文 132 字。",
  "zeng": "戰國早期的曾侯乙只是一位諸侯，墓裡卻放了九鼎八簋。"
 }
};

;
/* ch/l4.js */
// 第 4 節　東周青銅器
{const D=window.D4;
const rm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const svgPt=(s,e)=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return[p.x,p.y]};
const beat=(a)=>{const t=new Set;const f=(fn,ms)=>{const i=setTimeout(()=>{t.delete(i);fn()},ms);t.add(i);return i};f.off=()=>{t.forEach(clearTimeout);t.clear()};return f};

/* ── 單元紋（紋飾印刷機、刻花紋共用），畫在 100×100 ── */
const MOTIF={
 yun:{t:'雲雷紋',n:'一圈一圈往內捲。圓的像雲，方的像雷。',d:'M6 6H94V94H6ZM22 94V22H78V78H38V38H62V62H50'},
 chi:{t:'蟠螭紋',n:'小龍的身體扭來扭去，彼此勾在一起。',d:'M0 24C28 0 52 8 52 34S26 66 26 50S44 36 44 48M100 76C72 100 48 92 48 66S74 34 74 50S56 64 56 52M52 34C66 22 78 14 100 24M48 66C34 78 22 86 0 76M82 14l8-10M18 86l-8 10M70 24a3 3 0 1 0 .1 0M30 76a3 3 0 1 0 .1 0'},
 bei:{t:'貝紋',n:'一顆一顆的海貝。貝殼在古代很珍貴。',d:'M50 6C18 16 12 40 16 58C20 84 36 94 50 94S80 84 84 58C88 40 82 16 50 6ZM50 20V82M50 32l-10-4M50 45l-12-3M50 58l-12-1M50 70l-9 3M50 32l10-4M50 45l12-3M50 58l12-1M50 70l9 3'},
 qie:{t:'竊曲紋',n:'像橫躺的 S，中間常有一隻眼睛。',d:'M0 70H18C36 70 34 22 56 22H82V46H66M100 30H82M18 70V54H34M82 46C66 46 64 78 44 78H18M50 50m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0'}};
const mo=(k,x,y,s,c='currentColor',w=6)=>`<path transform="translate(${x-s/2} ${y-s/2}) scale(${s/100})" d="${MOTIF[k].d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* ── 鼎的外形（viewBox 800×560，地面 y=530）── */
const geo=(h,w)=>{const yb=410,yt=yb-h,cx=400;return{h,w,cx,yt,yb,
 body:`M${cx-w*.93} ${yt}H${cx+w*.93}C${cx+w*1.1} ${yt+h*.55} ${cx+w*.8} ${yb} ${cx} ${yb}C${cx-w*.8} ${yb} ${cx-w*1.1} ${yt+h*.55} ${cx-w*.93} ${yt}Z`,
 legs:[-1,1].map(s=>`M${cx+s*w*.7-24} ${yb-h*.18}H${cx+s*w*.7+24}L${cx+s*w*.72+15} 530H${cx+s*w*.72-15}Z`).join(''),
 back:`M${cx-18} ${yb-10}H${cx+18}L${cx+12} 505H${cx-12}Z`,
 ears:[-1,1].map(s=>{const x=cx+s*w*.62;return`M${x-30} ${yt-8}V${yt-70}Q${x-30} ${yt-80} ${x-20} ${yt-80}H${x+20}Q${x+30} ${yt-80} ${x+30} ${yt-70}V${yt-8}H${x+13}V${yt-60}H${x-13}V${yt-8}Z`}).join(''),
 rim:`M${cx-w*.98} ${yt-16}H${cx+w*.98}V${yt+6}H${cx-w*.98}Z`}};
const COL={clay:['#b9825a','#6d452a'],gold:['url(#l4au)','#6b4a0e'],rust:['url(#l4cu)','#1f3a30']};
const DEFS=`<defs><linearGradient id="l4au" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5f14"/><stop offset=".3" stop-color="#f7d777"/><stop offset=".42" stop-color="#fff0b0"/><stop offset=".7" stop-color="#d9a436"/><stop offset="1" stop-color="#7a520f"/></linearGradient><linearGradient id="l4cu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f5446"/><stop offset=".35" stop-color="#7fae90"/><stop offset=".7" stop-color="#4d7d66"/><stop offset="1" stop-color="#2b4a3f"/></linearGradient></defs>`;
const ding=(g,kind,deco='',extra='')=>{const [f,s]=COL[kind],a=`fill="${f}" stroke="${s}" stroke-width="4" stroke-linejoin="round"`;
 return`<path d="${g.back}" ${a} opacity=".75"/><path d="${g.ears}" ${a}/><path d="${g.legs}" ${a}/><path d="${g.body}" ${a}/><path d="${g.rim}" ${a}/><path d="M${g.cx-g.w*.94} ${g.yt+22}H${g.cx+g.w*.94}" stroke="${s}" stroke-width="4" fill="none"/><clipPath id="l4cl"><path d="${g.body}"/></clipPath><g clip-path="url(#l4cl)">${deco}</g>${extra}`};
const stamps=(list,c,w=6)=>list.map(p=>mo(p.k,p.x,p.y,62,c,w)).join('');

/* ══ 1 時光倒轉 ══ */
/* 蟠虺紋鼎（bz_ding）的去背遮罩：金色只上在器物身上 */
const MASK='data:image/png;base64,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';
const AGE=[[0,'今天，博物館裡','綠綠的、暗暗的。這是兩千多年後的樣子。'],[1,'埋在土裡很久很久','銅碰到土裡的水和空氣，表面慢慢生出綠色的鏽。'],[2,'剛埋下去','鏽才剛開始長。原本的金屬光澤一點一點暗下來。'],[3,'剛鑄好、剛磨亮','青銅原本是金黃色的！「青」銅是後人看到鏽色叫的名字。']];
const rewind={t:'時光倒轉',m:4,n:['先問：青銅器是什麼顏色？大多數學生會說綠色。','請一位學生慢慢把滑桿往左拉回古代，每到一站停下來讀。','金色是用電腦重新上色的示意，不是這件器物修復後的照片。'],
d(el){
 el.innerHTML=`${H('時光倒轉','拖動下面的滑桿，把兩千多年倒回去')}<div class="grow"><div class="l4-tm"><div class="l4-fit"><img src="${pic('bz_ding')}" alt="春秋時代的蟠虺紋鼎"><img class="l4-gold" src="${pic('bz_ding')}" alt="" style="-webkit-mask-image:url(${MASK});mask-image:url(${MASK})"></div><span class="l4-tag" hidden>示意：電腦上色</span><svg width="0" height="0" aria-hidden="true"><filter id="l4f" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".3 .6 .1 0 0 .3 .6 .1 0 0 .3 .6 .1 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues=".10 .60 .90 1 1"/><feFuncG type="table" tableValues=".06 .40 .68 .87 .97"/><feFuncB type="table" tableValues=".01 .08 .19 .43 .72"/></feComponentTransfer></filter></svg></div>
 <div class="col l4-side"><div class="card l4-age"></div><div class="col l4-ask"></div></div></div><div class="l4-sl"><b>剛鑄好</b><input type="range" min="0" max="100" value="100" aria-label="時間"><b>今天</b></div><p class="l4-cap">蟠虺紋鼎・春秋・國立故宮博物院（院藏延伸）</p>`;
 const r=$('input',el),gold=$('.l4-gold',el),card=$('.l4-age',el),ask=$('.l4-ask',el);let seen=false,ans=false;
 const set=()=>{const v=1-r.value/100,i=v<.12?0:v<.45?1:v<.85?2:3;gold.style.opacity=Math.min(1,v*1.06);$('.l4-tag',el).hidden=v<.1;card.innerHTML=`<h2>${AGE[i][1]}</h2><p>${AGE[i][2]}</p>`;if(i===3&&!seen){seen=true;draw()}};
 const draw=()=>{ask.innerHTML=seen?`<p class="say">想一想：古人開宴會，桌上是什麼顏色？</p><button class="bt g" data-a>${ans?'收起答案':'看答案'}</button>${ans?`<p class="l4-ans">一整排金黃色的鼎、酒器和編鐘。火光一照，閃閃發亮。古人把銅叫做「金」。</p>`:''}`:'<p class="say">往左拉到底，看看會發生什麼事。</p>'};
 r.oninput=set;ask.onclick=e=>{if(e.target.closest('[data-a]')){ans=!ans;draw()}};draw();set()}};

/* ══ 2 鑄一個鼎 ══ */
const STEPS=['捏泥模','刻花紋','翻外範','做內範','合範','倒銅汁','敲開'];
const cast={t:'鑄一個鼎',m:9,n:['每一步換一位學生上台。台下幫忙喊「再高一點」「慢一點」。','故意做壞一次也很好：比比看空隙太薄、倒太快會怎樣。','真正的步驟更多，這裡是塊範法的簡化版。'],
d(el){let step,h,w,marks,kind,off3,gap,fill,speed,bub,cold,hits,hold,raf,last,pours;const later=beat();
 const init=()=>{step=0;h=150;w=150;marks=[];kind='yun';off3=[0,0,0];gap=4;fill=0;speed=0;bub=0;cold=0;hits=0;hold=false;pours=0};
 el.innerHTML=`${H('鑄一個鼎','古代工匠的「塊範法」，換你當工匠')}<ol class="l4-steps"></ol><div class="grow"><div class="l4-work"></div><div class="col l4-pan"></div></div>`;
 const W=$('.l4-work',el),Pn=$('.l4-pan',el);
 const stop=()=>{cancelAnimationFrame(raf);raf=0;hold=false;later.off()};
 const head=()=>$('.l4-steps',el).innerHTML=STEPS.map((s,i)=>`<li class="${i<step?'done':i===step?'now':''}">${i<step?'✓':i+1}　${s}</li>`).join('');
 const panel=(t,p,more='')=>Pn.innerHTML=`<h2>${t}</h2><p>${p}</p>${more}`;
 const nextBt=(t='完成，下一步',dis=false)=>`<button class="bt g" data-next ${dis?'disabled':''}>${t}</button>`;
 const svg=(inner,label)=>W.innerHTML=`<svg viewBox="0 0 800 560" role="img" aria-label="${label}">${DEFS}${inner}</svg>`;
 /* 俯視的三塊外範 */
 const R=()=>60+w*.35,DIR=[90,210,330];
 const pie=(cx,cy,r0,r1,a0,a1)=>{const p=(r,a)=>`${cx+r*Math.cos(a*Math.PI/180)} ${cy+r*Math.sin(a*Math.PI/180)}`;return`M${p(r1,a0)}A${r1} ${r1} 0 0 1 ${p(r1,a1)}L${p(r0,a1)}A${r0} ${r0} 0 0 0 ${p(r0,a0)}Z`};
 const top=(core)=>{const r=R(),cy=270;return`<rect width="800" height="560" fill="#2a2219"/><text x="24" y="46" font-size="32" fill="#fff" opacity=".75">從正上方往下看</text><circle cx="400" cy="${cy}" r="${core?r-gap*.9:r}" fill="#b9825a" stroke="#6d452a" stroke-width="4"/>${core?`<text x="400" y="${cy+12}" font-size="38" font-weight="900" fill="#3b2414" text-anchor="middle">內範</text>`:`<g>${[0,1,2,3,4,5,6,7,8].map(i=>mo(marks[i%Math.max(1,marks.length)]?.k||kind,400+(r-30)*Math.cos(i*.698),cy+(r-30)*Math.sin(i*.698),34,'#6d452a',9)).join('')}</g><text x="400" y="${cy+12}" font-size="38" font-weight="900" fill="#3b2414" text-anchor="middle">泥模</text>`}${DIR.map((a,i)=>{const d=off3[i],x=Math.cos(a*Math.PI/180)*d,y=Math.sin(a*Math.PI/180)*d;return`<g class="l4-pc" data-i="${i}" transform="translate(${x} ${y})"><path d="${pie(400,cy,r,r+64,a-59,a+59)}" fill="#c99a6b" stroke="#5a3a22" stroke-width="5"/><text x="${400+Math.cos(a*Math.PI/180)*(r+32)}" y="${cy+Math.sin(a*Math.PI/180)*(r+32)+14}" font-size="40" font-weight="900" fill="#3b2414" text-anchor="middle">${i+1}</text></g>`}).join('')}`};
 /* 剖面（倒過來放，腳朝上） */
 const section=()=>{const g=geo(h,w),t=Math.max(6,gap),ci=`M${400-w*.93+t} ${g.yt}H${400+w*.93-t}C${400+w*1.1-t} ${g.yt+h*.55} ${400+w*.8-t*.6} ${g.yb-t} 400 ${g.yb-t}C${400-w*.8+t*.6} ${g.yb-t} ${400-w*1.1+t} ${g.yt+h*.55} ${400-w*.93+t} ${g.yt}Z`;
  return{g,ci}};
 const bad=()=>gap<14?'thin':gap>34?'thick':'good';
 function pourView(){const {g,ci}=section(),lv=g.yt+(530-g.yt)*fill;
  svg(`<rect width="800" height="560" fill="#2a2219"/><g transform="translate(0 ${g.yt+530}) scale(1 -1)"><rect x="${400-w-90}" y="${g.yt}" width="${2*w+180}" height="${530-g.yt}" fill="#c99a6b" stroke="#5a3a22" stroke-width="5"/><mask id="l4gap"><path d="${g.body}" fill="#fff"/><path d="${g.legs}" fill="#fff"/><path d="${ci}" fill="#000"/></mask><g mask="url(#l4gap)"><rect x="0" y="0" width="800" height="560" fill="#24170d"/><rect class="l4-metal" x="0" y="${g.yt}" width="800" height="${Math.max(0,lv-g.yt)}" fill="#ffb52e"/><g class="l4-bub"></g></g><path d="${g.body}" fill="none" stroke="#5a3a22" stroke-width="3"/><path d="${ci}" fill="#b9825a" stroke="#5a3a22" stroke-width="3"/></g><text x="400" y="${g.yt+530-g.yt-h*.45}" font-size="36" font-weight="900" fill="#3b2414" text-anchor="middle">內範</text><text x="400" y="40" font-size="30" fill="#fff" text-anchor="middle">切開來看：鼎是倒過來鑄的，銅汁從腳的地方灌進去</text><g class="l4-pot" transform="translate(${400+w*.72} ${g.yt-30})"></g>`,'倒銅汁剖面圖');potDraw()}
 function potDraw(){const q=$('.l4-pot',W);if(!q)return;q.innerHTML=`<g transform="rotate(${-10-speed*45})"><path d="M10 -70H110L96 -14H28Z" fill="#8c6242" stroke="#3b2414" stroke-width="5"/><ellipse cx="60" cy="-70" rx="50" ry="10" fill="#ffd15c"/></g>${speed>.05&&fill<1?`<path d="M14 -46Q-2 -34 0 40" stroke="#ffc23d" stroke-width="${6+speed*22}" fill="none" stroke-linecap="round"/>`:''}`}
 function pourLoop(t){const dt=Math.min(.05,(t-(last||t))/1000);last=t;
  speed=Math.max(0,Math.min(1,speed+(hold?.6:-1.3)*dt));
  if(fill<1){fill=Math.min(1,fill+speed*dt*.2);if(speed>.72){bub+=dt;if(Math.random()<.5)addBub()}if(speed<.04&&fill>.02){cold+=dt}}
  const g=geo(h,w),m=$('.l4-metal',W);if(!m)return;m.setAttribute('height',(530-g.yt)*fill);potDraw();
  const nd=$('.l4-needle',Pn);nd.style.bottom=speed*100+'%';$('.l4-fill i',Pn).style.width=fill*100+'%';
  $('.l4-pmsg',Pn).textContent=fill>=1?'滿了！停手。':speed>.72?'太快了！氣泡跑進去了':speed>.22?'很好，穩穩地倒':cold>2?'停太久，銅要凝固了！':hold?'慢慢加快':fill>0?'快繼續倒':'按住下面的按鈕';
  if(fill>=1){hold=false;speed=0;nd.style.bottom=0;potDraw();$('[data-pour]',Pn).hidden=true;$('[data-next]',Pn).hidden=false;raf=0;return}
  raf=requestAnimationFrame(pourLoop)}
 function addBub(){const q=$('.l4-bub',W);if(!q||q.children.length>40)return;const g=geo(h,w),s=Math.random()<.5?-1:1,y=g.yt+Math.random()*(g.yb-g.yt)*Math.min(1,fill*1.3),x=400+s*(w*.93-gap*.5)+(Math.random()-.5)*gap*.6;q.insertAdjacentHTML('beforeend',`<circle cx="${x}" cy="${y}" r="${5+Math.random()*7}" fill="#fff6d8" stroke="#8a5f14" stroke-width="2"/>`)}
 function result(){const g=geo(h,w),b=bad(),bb=bub>.35,cc=cold>2,defects=[];
  if(b==='thin')defects.push('空隙太薄，銅汁流不過去，破了洞。');if(b==='thick')defects.push('空隙太厚，又重又費銅，冷卻時裂了一道縫。');
  if(bb)defects.push('倒太快，表面有氣泡坑。');if(cc)defects.push('中間停太久，留下一道接不起來的痕跡。');
  const star=Math.max(1,3-defects.length),shape=h>185?'高高瘦瘦':w>175?'大肚量':h<125?'矮矮胖胖':'勻稱';
  let ex='';if(b==='thin')ex+=`<path d="M${400+w*.35} ${g.yt+h*.5}l30 -18l24 14l-8 28l-32 8l-20 -12Z" fill="#20180f" stroke="#6b4a0e" stroke-width="3"/>`;
  if(b==='thick')ex+=`<path d="M${400-w*.4} ${g.yt+10}l18 ${h*.2}l-14 ${h*.14}l20 ${h*.24}" fill="none" stroke="#3a2708" stroke-width="6"/>`;
  if(bb)ex+=[[-.6,.3],[-.2,.72],[.1,.4],[.55,.25],[.3,.8],[-.45,.62],[.7,.55]].map(([x,y],i)=>`<circle cx="${400+w*x}" cy="${g.yt+h*y}" r="${6+i%3*3}" fill="#5a3d0a"/>`).join('');
  if(cc)ex+=`<path d="M${400-w*.95} ${g.yt+h*.6}q${w*.5} -14 ${w} 0t${w*.9} 4" fill="none" stroke="#5a3d0a" stroke-width="5"/>`;
  const show=rust=>svg(`<rect width="800" height="560" fill="#14190d"/><ellipse cx="400" cy="532" rx="${w+80}" ry="16" fill="#0008"/>${ding(g,rust?'rust':'gold',stamps(marks,rust?'#1f3a30':'#7a520f'),ex)}`,'你鑄好的鼎');
  show(false);panel(`${'★'.repeat(star)}${'☆'.repeat(3-star)}　${defects.length?'鑄好了，有瑕疵':'完美的鼎！'}`,`你的鼎${shape}，蓋了 ${marks.length} 個花紋。`,`<ul>${(defects.length?defects:['空隙剛好、銅汁倒得穩。工匠長會誇你。']).map(x=>`<li>${x}</li>`).join('')}</ul><p class="l4-know">範敲碎就不能再用。所以每件青銅器幾乎都是獨一無二的。</p><div class="row"><button class="bt" data-rust>兩千年後</button><button class="bt g" data-again>再鑄一次</button></div>`);
  let r=false;$('[data-rust]',Pn).onclick=e=>{r=!r;e.target.textContent=r?'剛鑄好':'兩千年後';show(r)}}
 function go(){stop();head();const g=geo(h,w);
  if(step===0){const draw=()=>svg(`<rect width="800" height="560" fill="#2a2219"/><rect y="530" width="800" height="30" fill="#4a3624"/>${ding(geo(h,w),'clay')}<g class="l4-hd" data-h="h"><circle cx="400" cy="${410-h-46}" r="34"/><path d="M400 ${410-h-68}l-12 16h24ZM400 ${410-h-24}l-12-16h24Z"/></g><g class="l4-hd" data-h="w"><circle cx="${400+w+26}" cy="${410-h*.5}" r="34"/><path d="M${400+w+4} ${410-h*.5}l16-12v24ZM${400+w+48} ${410-h*.5}l-16-12v24Z"/></g>`,'泥做的鼎模型');
   draw();panel('先用泥捏出鼎','拖兩個金色圓鈕：上面的改高矮，旁邊的改肚子大小。',nextBt());
   let on=null;W.onpointerdown=e=>{on=e.target.closest('[data-h]')?.dataset.h;if(on)try{W.setPointerCapture(e.pointerId)}catch{}};W.onpointermove=e=>{if(!on)return;const [x,y]=svgPt($('svg',W),e);if(on==='h')h=Math.max(100,Math.min(230,410-y-46));else w=Math.max(105,Math.min(230,x-426));draw()};W.onpointerup=W.onpointercancel=()=>on=null}
  if(step===1){const draw=()=>svg(`<rect width="800" height="560" fill="#2a2219"/><rect y="530" width="800" height="30" fill="#4a3624"/><g class="l4-stampable">${ding(g,'clay',stamps(marks,'#5a3318',7))}</g>`,'在泥模上刻花紋');draw();
   const pn=()=>{panel('在泥模上刻花紋',`挑一種印章，點鼎的肚子蓋下去。已蓋 ${marks.length} 個。`,`<div class="l4-mo">${Object.entries(MOTIF).map(([k,m])=>`<button class="bt ${k===kind?'on':''}" data-mo="${k}"><svg viewBox="-8 -8 116 116">${mo(k,50,50,100)}</svg>${m.t}</button>`).join('')}</div><div class="row"><button class="bt l" data-undo ${marks.length?'':'disabled'}>擦掉一個</button>${nextBt('下一步',!marks.length)}</div>`)};pn();
   W.onpointerdown=e=>{const [x,y]=svgPt($('svg',W),e);if(y<g.yt+20||y>g.yb||Math.abs(x-400)>w*.98||marks.length>=14)return;marks.push({k:kind,x,y});draw();pn()};W.onpointermove=W.onpointerup=W.onpointercancel=null;W._pn=pn;W._draw=draw}
  if(step===2||step===4){const back=step===4;off3=back?[80,80,80]:[0,0,0];
   const count=()=>off3.filter(d=>back?d<1:d>60).length;
   const pn=()=>panel(back?'把三塊外範合起來':'拆下三塊外範',back?'把每一塊往中間推回去。中間是內範，兩者之間留著空隙。':'濕泥貼在泥模外面，花紋就印上去了。乾一點後，把三塊往外拖開。',`<p class="say">${back?'合好':'拆下'} ${count()}／3 塊</p>${count()===3?`<p class="l4-know">${back?'合緊、綁好，再用泥封起來。':'看到了嗎？外範裡面的花紋，和泥模是左右、凹凸相反的。'}</p>`:''}${nextBt('下一步',count()<3)}`);
   const draw=()=>svg(top(back),'三塊外範俯視圖');draw();pn();
   let d=null;W.onpointerdown=e=>{const q=e.target.closest('.l4-pc');if(!q)return;const i=+q.dataset.i;d={i,p:svgPt($('svg',W),e),o:off3[i],m:false};try{W.setPointerCapture(e.pointerId)}catch{}};
   W.onpointermove=e=>{if(!d)return;const p=svgPt($('svg',W),e),a=DIR[d.i]*Math.PI/180,v=(p[0]-d.p[0])*Math.cos(a)+(p[1]-d.p[1])*Math.sin(a);if(Math.abs(v)>8)d.m=true;off3[d.i]=Math.max(0,Math.min(85,d.o+v));draw()};
   W.onpointerup=W.onpointercancel=()=>{if(!d)return;const i=d.i;off3[i]=!d.m?(back?0:80):back?(off3[i]<45?0:80):(off3[i]>35?80:0);d=null;draw();pn()}}
  if(step===3){const draw=()=>{const {ci}=section();svg(`<rect width="800" height="560" fill="#2a2219"/><text x="400" y="50" font-size="32" fill="#fff" text-anchor="middle">切開來看：黑色就是等一下裝銅汁的空隙</text><path d="M${400-w-80} ${g.yt}H${400+w+80}V545H${400-w-80}Z" fill="#c99a6b" stroke="#5a3a22" stroke-width="5"/><path d="${g.body}" fill="#1c120a"/><path d="${g.legs}" fill="#1c120a"/><path d="${ci}" fill="#b9825a" stroke="#f5d9b0" stroke-width="3"/><text x="400" y="${g.yt+h*.5}" font-size="40" font-weight="900" fill="#3b2414" text-anchor="middle">內範</text>`,'內範與空隙剖面')};
   const msg=()=>({thin:'✗ 太薄：銅汁流不過去',good:'✓ 剛好',thick:'✗ 太厚：很重，又容易裂'}[bad()]);
   panel('削出內範','把內範削小一圈。外範和內範中間的空隙，就是鼎的厚度。',`<input type="range" min="6" max="60" value="${gap}" aria-label="削掉多少"><div class="row l4-ends"><span>削一點點</span><span>削很多</span></div><p class="say" id="l4g">${msg()}</p>${nextBt('就這樣')}`);draw();
   $('input',Pn).oninput=e=>{gap=+e.target.value;draw();$('#l4g',Pn).textContent=msg()};W.onpointerdown=W.onpointermove=W.onpointerup=null}
  if(step===5){fill=0;speed=0;bub=0;cold=0;pourView();panel('倒銅汁','按住不放，銅勺會越倒越快。放開就變慢。讓指針留在綠色區！',`<div class="l4-gauge"><div class="l4-bar"><i></i><b class="l4-needle"></b></div><div class="l4-lab"><span>太快</span><span>剛好</span><span>太慢</span></div></div><div class="l4-fill meter"><i style="width:0"></i></div><p class="say l4-pmsg">按住下面的按鈕</p><button class="bt g l4-pour" data-pour>按住倒銅汁</button>${nextBt('等它冷卻').replace('data-next','data-next hidden')}`);
   const b=$('[data-pour]',Pn),up=()=>hold=false;b.onpointerdown=e=>{hold=true;try{b.setPointerCapture(e.pointerId)}catch{}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=up;W.onpointerdown=W.onpointermove=W.onpointerup=null;last=0;raf=requestAnimationFrame(pourLoop)}
  if(step===6){hits=0;const draw=()=>{const r=R();svg(`<rect width="800" height="560" fill="#2a2219"/><rect y="530" width="800" height="30" fill="#4a3624"/><g class="l4-shown">${ding(g,'gold',stamps(marks,'#7a520f'))}</g>${[0,1,2,3].map(i=>{const right=i%2,low=i>1,mid=(g.yt-100+530)/2;return`<g class="l4-chunk ${hits>=5?'fall '+(right?'r':'l'):''}"><rect x="${right?400:400-w-80}" y="${low?mid:g.yt-100}" width="${w+80}" height="${mid-g.yt+100}" rx="10" fill="#c99a6b" stroke="#5a3a22" stroke-width="4"/></g>`}).join('')}${hits<5?['M400 120l-30 90l40 50l-20 70','M400 210l90 40l20 80','M370 210l-90 30l-30 70l-50 20','M390 330l30 90l-20 90','M490 250l90-40'].slice(0,hits).map(d=>`<path d="${d}" fill="none" stroke="#3b2414" stroke-width="8" stroke-linejoin="round"/>`).join(''):''}${hits<5?'<text x="400" y="320" font-size="54" font-weight="900" fill="#3b2414" text-anchor="middle" pointer-events="none">敲我！</text>':''}`,'敲開陶範')};
   draw();panel('敲開陶範','銅冷了。用力點泥範，把鼎敲出來！','<p class="say l4-hit">敲 0／5</p>');
   W.onpointerdown=()=>{if(hits>=5)return;hits++;draw();W.classList.remove('shake');void W.offsetWidth;W.classList.add('shake');const q=$('.l4-hit',Pn);if(q)q.textContent=hits<5?`敲 ${hits}／5`:'出來了！';if(hits===5)later(result,rm()?0:1100)};W.onpointermove=W.onpointerup=null}
 }
 Pn.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('next'in d){step++;go()}else if(d.mo){kind=d.mo;W._pn()}else if('undo'in d){marks.pop();W._draw();W._pn()}else if('again'in d){init();go()}};
 init();go();return stop}};

/* ══ 3 編鐘演奏會 ══ */
const NOTE=['Do','Re','Mi','Fa','Sol','La','Si','高 Do'],HZ=[261.6,293.7,329.6,349.2,392,440,493.9,523.3];
const SONGS={star:{t:'小星星',s:'0044554 3322110 4433221 4433221 0044554 3322110'},joy:{t:'歡樂頌',s:'22344322 0012211 22344322 0012100'}};
const chime={t:'編鐘演奏會',m:8,n:['先讓兩三位學生自由敲，聽聽大鐘和小鐘差在哪。','敲一敲鐘的旁邊：同一個鐘有另一個音。這是「一鐘雙音」。','「跟著敲」可以分組接力，一組一句。記得把電視音量打開。'],
d(el){let ac,out,mode='free',song='star',slow=true,pos=0,rec=null,tape=[],t0=0;const later=beat();
 const seq=()=>[...SONGS[song].s.replace(/ /g,'')].map(Number),ends=()=>{let n=0;return SONGS[song].s.split(' ').map(x=>n+=x.length)};
 const audio=()=>{if(!ac){try{ac=new(window.AudioContext||webkitAudioContext)();out=ac.createDynamicsCompressor();out.connect(ac.destination)}catch{return}}ac.state==='suspended'&&ac.resume()};
 /* 鐘聲：幾個不成整數倍的泛音，高的先消失 */
 const ring=(f,i)=>{audio();if(!ac)return;const t=ac.currentTime,L=2.2-i*.12;[[1,.42,L],[1.004,.16,L*.8],[2.32,.14,L*.45],[3.87,.09,L*.28],[5.43,.05,L*.16],[.5,.06,L*.7]].forEach(([r,a,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*r;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(a,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.05)})};
 const bell=i=>{const bw=15-i*1.05,bh=19-i*1.35,knob=[];for(let r=0;r<3;r++)for(const x of[22,34,66,78])knob.push(`<circle cx="${x}" cy="${36+r*17}" r="4.2"/>`);
  return`<div class="l4-bell" data-b="${i}" style="width:${bw}rem"><svg viewBox="0 0 100 140" preserveAspectRatio="none" style="height:${bh+9}rem"><path d="M40 24V8Q40 3 45 3H55Q60 3 60 8V24" fill="none" stroke="#b88a30" stroke-width="7"/><path class="bd" d="M18 24H82L96 136Q72 120 50 118Q28 120 4 136Z" fill="url(#l4au)" stroke="#5a3f0c" stroke-width="2.5"/><g fill="#8a6418">${knob.join('')}</g><path d="M14 90H86M42 28V86M58 28V86M22 28V86M78 28V86" stroke="#8a6418" stroke-width="1.6" fill="none"/>${mo('chi',50,103,28,'#7a520f',7)}</svg><button class="l4-fr" data-s="0" aria-label="${NOTE[i]}　敲正面" style="height:${bh+9}rem"><b>${NOTE[i]}</b></button><button class="l4-sd" data-s="1" aria-label="${NOTE[i]}　敲側面">側</button></div>`};
 el.innerHTML=`${H('編鐘演奏會','敲鐘的中間是一個音，敲下面的「側」是另一個音')}<div class="row l4-modes"><button class="bt" data-m="free">自由演奏</button><button class="bt" data-m="follow">跟著敲</button><span class="row l4-sub"></span><button class="bt" data-real>看真的編鐘</button></div><div class="l4-rack" data-clip><svg width="0" height="0">${DEFS}</svg><div class="l4-beam"></div><div class="l4-bells">${HZ.map((_,i)=>bell(i)).join('')}</div></div><p class="say" id="l4m"></p><div class="l4-over" hidden><h2>子犯龢鐘（院藏其中 8 件，合成示意）</h2><img src="${pic('bz_zhongset')}" alt="子犯龢鐘由大到小排列"><p>大鐘超過 70 公分高。每一件敲正面和側面，也是兩個不同的音。這些聲音是電腦合成的，不是真鐘的錄音。</p><button class="bt g" data-real>回去演奏</button></div>`;
 const msg=t=>$('#l4m',el).textContent=t,bells=$$('.l4-bell',el);
 const hit=(i,side)=>{ring(side?HZ[i]*1.189:HZ[i],i);const b=bells[i];b.classList.remove('sw','sw2');void b.offsetWidth;b.classList.add(side?'sw2':'sw')};
 const light=()=>{bells.forEach(b=>b.classList.remove('lit'));if(mode!=='follow')return;const s=seq();if(pos<s.length){bells[s[pos]].classList.add('lit');const e=ends(),k=e.findIndex(x=>pos<x);msg(`第 ${k+1}／${e.length} 句　敲亮起來的鐘${slow?'（不用趕）':''}`)}else msg('★ 整首敲完了！掌聲鼓勵！')};
 const sub=()=>{$$('[data-m]',el).forEach(b=>b.classList.toggle('on',b.dataset.m===mode));$('.l4-sub',el).innerHTML=mode==='free'?`<button class="bt l ${rec?'on':''}" data-a="rec">${rec?'■ 停止錄音':'● 錄音'}</button><button class="bt l" data-a="play" ${tape.length&&!rec?'':'disabled'}>▶ 重播</button>`:`${Object.entries(SONGS).map(([k,v])=>`<button class="bt l ${k===song?'on':''}" data-g="${k}">${v.t}</button>`).join('')}<button class="bt l" data-a="speed">示範速度：${slow?'慢':'快'}</button><button class="bt g" data-a="demo">先聽一次</button><button class="bt l" data-a="re">從頭敲</button>`};
 const demo=()=>{later.off();const s=seq(),e=ends(),step=slow?750:450;let t=200;s.forEach((n,i)=>{later(()=>{bells.forEach(b=>b.classList.remove('lit'));bells[n].classList.add('lit');hit(n,0);msg('示範中……')},t);t+=step*(e.includes(i+1)?1.8:1)});later(()=>{pos=0;light()},t)};
 el.onpointerdown=e=>{const z=e.target.closest('.l4-fr,.l4-sd');if(!z)return;const i=+z.parentNode.dataset.b,side=+z.dataset.s;hit(i,side);
  if(rec)tape.push([performance.now()-t0,i,side]);
  if(mode==='follow'){const s=seq();if(pos<s.length&&i===s[pos]&&!side){later.off();pos++;light()}}else msg(side?`側面：${NOTE[i]} 再高一點點的音`:`正面：${NOTE[i]}`)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('real'in b.dataset){later.off();const o=$('.l4-over',el);o.hidden=!o.hidden;return}
  if(b.matches('.l4-fr,.l4-sd')){if(e.detail===0)hit(+b.parentNode.dataset.b,+b.dataset.s);return}const d=b.dataset;later.off();
  if(d.m){mode=d.m;rec=null;pos=0;sub();light();if(mode==='free')msg('大鐘聲音低，小鐘聲音高。')}else if(d.g){song=d.g;pos=0;sub();light()}else if(d.a==='speed'){slow=!slow;sub();light()}else if(d.a==='demo')demo();else if(d.a==='re'){pos=0;light()}
  else if(d.a==='rec'){if(rec){rec=null;msg(tape.length?`錄到 ${tape.length} 下，按重播聽聽看。`:'沒有敲到鐘，再錄一次。')}else{tape=[];rec=1;t0=performance.now();msg('錄音中：敲吧！')}sub()}
  else if(d.a==='play'){const s=tape[0][0];tape.forEach(([t,i,side])=>later(()=>hit(i,side),t-s+100));later(()=>msg('播完了。'),tape.at(-1)[0]-s+600);msg('重播中……')}};
 sub();msg('大鐘聲音低，小鐘聲音高。敲敲看！');
 return()=>{later.off();ac?.close()}}};

/* ══ 4 你能用幾個鼎？ ══ */
const RANK=[{t:'天子',d:9,g:8,p:'天下的共主，周王本人'},{t:'諸侯',d:7,g:6,p:'分到一塊土地的國君'},{t:'卿大夫',d:5,g:4,p:'幫國君辦事的大官'},{t:'士',d:3,g:2,p:'最低一層的貴族'}];
const DI=`<svg viewBox="0 0 100 100"><path d="M20 30V12H32V30M68 30V12H80V30" fill="none" stroke="#e8bb4c" stroke-width="7"/><path d="M10 30H90Q92 74 50 76Q8 74 10 30Z" fill="#e8bb4c" stroke="#6b4a0e" stroke-width="3"/><path d="M22 66L18 96H30L36 74M78 66L82 96H70L64 74M44 75V90H56V75" fill="#c4932f"/><path d="M14 44H86" stroke="#6b4a0e" stroke-width="3"/></svg>`;
const GUI=`<svg viewBox="0 0 100 100"><path d="M22 34Q-2 34 8 56Q12 66 28 66M78 34Q102 34 92 56Q88 66 72 66" fill="none" stroke="#c4932f" stroke-width="7"/><path d="M16 24H84Q92 62 66 76H34Q8 62 16 24Z" fill="#e8bb4c" stroke="#6b4a0e" stroke-width="3"/><path d="M34 76L28 92H72L66 76Z" fill="#c4932f"/><path d="M14 38H86M20 58H80" stroke="#6b4a0e" stroke-width="3" fill="none"/></svg>`;
const rites={t:'你能用幾個鼎？',m:6,n:['抽到身分的學生上台「擺宴席」，台下幫忙數。','這套數目是古書的說法，各書不完全一樣，考古挖到的也有例外。','最後問：為什麼大家都想偷偷多放？現代有沒有類似的事？'],
d(el){let stage=0,r=-1,n={d:0,g:0},done=false,extra=0;const later=beat();
 const draw=()=>{
  if(r<0){el.innerHTML=`${H('你能用幾個鼎？','周代吃飯用幾個鼎，看你的身分')}<div class="grow col ctr"><div class="l4-card">？</div><button class="bt g" data-draw style="min-width:44rem">抽身分</button></div>`;return}
  const R=RANK[r],over=stage===0&&(n.d>R.d||n.g>R.g),row=(k,svg,c)=>Array.from({length:c},(_,i)=>`<button class="l4-on ${stage===0&&i>=R[k]?'over':''}" data-rm="${k}" aria-label="拿走一個" style="--s:${1-i*.035}">${svg}</button>`).join('');
  el.innerHTML=`${H(stage?'到了東周……':`你是「${R.t}」`,stage?'周王沒力氣了。你是諸侯，想更威風，偷偷多放幾個吧':`${R.p}。把鼎（煮肉、裝肉）和簋（裝飯）擺上宴會席`)}<div class="grow l4-feast"><div class="col l4-shelf"><button class="l4-src" data-drag="d" aria-label="放一個鼎">${DI}<b>鼎</b></button><button class="l4-src" data-drag="g" aria-label="放一個簋">${GUI}<b>簋（ㄍㄨㄟˇ）</b></button></div><div class="l4-mat ${over?'bad':''}" data-drop="mat"><div class="l4-line"><span>鼎 ${n.d}</span>${row('d',DI,n.d)}</div><div class="l4-line"><span>簋 ${n.g}</span>${row('g',GUI,n.g)}</div>${over?'<p class="l4-alarm">✗ 僭越！超過你的身分了</p>':''}</div><div class="col l4-side"></div></div>`;
  const s=$('.l4-side',el);
  if(!stage){s.innerHTML=done?`<div class="card"><h2>✓ 合乎禮數</h2><p>${R.t}：${R.d} 鼎配 ${R.g} 簋。</p><p class="l4-src2">鼎數是漢代何休注《公羊傳》的說法。簋的數目是常見的配法。出土實物不一定照這樣。</p></div><button class="bt g" data-east>時間快轉到東周 ▶</button><button class="bt l" data-again>換一個身分</button>`:`<p>拖到席上，或直接點一下。放錯了，點席上的器物拿走。</p><p class="say" id="l4r"></p><button class="bt g" data-check>開席！</button><button class="bt l" data-again>換一個身分</button>`}
  else{const total=(n.d-7)+(n.g-6);const talk=n.d>=9?['你用了天子的規格！','天下看起來有好多個「天子」。']:total>=3?['周王很生氣……','可是他沒有兵力管你。']:total>0?['好像沒人發現？','別國的國君也偷偷學起來了。']:['現在是諸侯的規矩：7 鼎 6 簋。','再放一個看看。'];
   s.innerHTML=`<div class="card"><h2>${talk[0]}</h2><p>${talk[1]}</p></div>${n.d>=9?`<div class="card l4-know2"><h2>禮壞樂崩</h2><p>戰國早期的曾侯乙只是一個諸侯，墓裡卻出土了九鼎八簋。</p><p>想一想：規定沒人遵守，代表什麼改變了？</p></div>`:''}<button class="bt l" data-again>重新抽身分</button>`}};
 const add=k=>{if(r<0||done&&!stage||!k)return;if(n[k]>=(k==='d'?10:9))return;n[k]++;draw()};
 dragger(el,{drop(k,t){if(t==='mat')add(k)},tap(b){const d=b.dataset;if(d.drag)add(d.drag);else if(d.rm&&!(done&&!stage)){if(stage&&n[d.rm]<=(d.rm==='d'?7:6))return;n[d.rm]--;draw()}else if('draw'in d){const c=$('.l4-card',el),f=Math.floor(Math.random()*4);b.disabled=true;let i=0;const roll=()=>{if(i++>(rm()?0:14)){r=f;n={d:0,g:0};done=false;return draw()}c.textContent=RANK[i%4].t;later(roll,60+i*8)};roll()}
   else if('check'in d){const R=RANK[r],q=$('#l4r',el);if(n.d===R.d&&n.g===R.g){done=true;draw()}else q.textContent=n.d>R.d||n.g>R.g?'✗ 太多了，這是僭越！':'✗ 還不夠，客人會笑你失禮。'}
   else if('east'in d){stage=1;r=1;n={d:7,g:6};draw()}else if('again'in d){later.off();stage=0;r=-1;done=false;n={d:0,g:0};draw()}}});
 draw();return later.off}};

/* ══ 5 紋飾印刷機 ══ */
const print={t:'紋飾印刷機',m:4,n:['一位學生蓋一格，輪流上台。挑戰：一條縫都沒有。','問：重複的花紋，一筆一筆刻比較快，還是做一塊印模比較快？'],
d(el){let k='chi',put=[],ghost=null;const N=6,U=130,X0=30,Y=215,W6=N*U;
 el.innerHTML=`${H('紋飾印刷機','東周工匠：刻一塊印模，重複蓋一整圈')}<div class="grow"><div class="col l4-press"><svg class="l4-vessel" viewBox="0 0 840 470" role="img" aria-label="器身上的花紋帶（示意）"></svg><p class="say"></p></div><div class="col l4-pan"></div></div>`;
 const s=$('.l4-vessel',el),say=t=>$('.say',el).textContent=t;
 const gaps=()=>{const xs=put.map(x=>x-U/2).sort((a,b)=>a-b);let at=X0,sum=0,over=0;for(const x of xs){if(x>at)sum+=x-at;else over+=Math.min(U,at-x);at=Math.max(at,x+U)}sum+=Math.max(0,X0+W6-at);return[Math.round(sum),Math.round(over)]};
 const tile=(x,o=1)=>`<g opacity="${o}"><rect x="${x-U/2}" y="${Y-U/2}" width="${U}" height="${U}" fill="#c58a2c" stroke="#5a3a0a" stroke-width="3"/>${mo(k,x,Y,U-8,'#3a2405',6)}</g>`;
 const draw=()=>{s.innerHTML=`${DEFS}<path d="M10 40H830Q850 215 770 370Q700 455 420 460Q140 455 70 370Q-10 215 10 40Z" fill="url(#l4au)" stroke="#5a3a0a" stroke-width="5"/><path d="M14 80H826M22 340H818" stroke="#6b4a0e" stroke-width="6" fill="none"/><rect x="${X0}" y="${Y-U/2}" width="${W6}" height="${U}" fill="#0002" stroke="#6b4a0e" stroke-width="3" stroke-dasharray="12 8"/>${put.map(x=>tile(x)).join('')}${ghost!=null?tile(ghost,.6):''}<text x="420" y="410" font-size="30" font-weight="700" fill="#3a2405" text-anchor="middle">示意圖</text>`};
 const pan=()=>{const P_=$('.l4-pan',el);if(put.length<N){P_.innerHTML=`<h2>選印模</h2><div class="l4-mo two">${Object.entries(MOTIF).map(([q,m])=>`<button class="bt ${q===k?'on':''}" data-mo="${q}" ${put.length?'disabled':''}><svg viewBox="-8 -8 116 116">${mo(q,50,50,100)}</svg>${m.t}</button>`).join('')}</div><p>${MOTIF[k].n}</p><p class="say">蓋了 ${put.length}／${N} 格</p><button class="bt l" data-undo ${put.length?'':'disabled'}>擦掉上一格</button>`;return}
  const [g,o]=gaps(),bad=g+o,star=bad<40?3:bad<120?2:1,c={f:'bz_ding_wen',c:'真的器物：蟠虺紋鼎的花紋（院藏延伸）',pos:'45% 45%'};
  P_.innerHTML=`<h2>${'★'.repeat(star)}${'☆'.repeat(3-star)}　${star===3?'接得真準！':star===2?'有一點縫':'縫很大，再練練'}</h2><figure class="l4-real"><img src="${pic(c.f)}" alt="${c.c}" style="object-position:${c.pos}"><figcaption>${c.c}</figcaption></figure><p class="l4-know">找找看：真的鼎上，花紋是不是一段一段重複？</p><div class="row"><button class="bt g" data-again>再印一次</button></div>`};
 const fx=e=>Math.max(X0+U/2,Math.min(X0+W6-U/2,svgPt(s,e)[0]));
 s.onpointerdown=e=>{if(put.length>=N||!e.isPrimary)return;ghost=fx(e);try{s.setPointerCapture(e.pointerId)}catch{}draw()};
 s.onpointermove=e=>{if(ghost==null)return;ghost=fx(e);draw()};
 s.onpointerup=e=>{if(ghost==null)return;put.push(fx(e));ghost=null;draw();pan();const [g,o]=gaps();say(put.length<N?'好！接著蓋下一格，邊邊要貼齊。':g+o<40?'一整圈接起來了！':'蓋完了。看看哪裡有縫、哪裡疊到。')};
 s.onpointercancel=()=>{ghost=null;draw()};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.mo)k=d.mo;else if('undo'in d)put.pop();else if('again'in d)put=[];else return;draw();pan();say('按住器身，左右移到位置，放開就蓋下去。')};
 draw();pan();say('按住器身，左右移到位置，放開就蓋下去。')}};

/* ══ 6 它是做什麼用的？ ══ z:放大位置 [x%,y%,倍數]；e:當證據的另一張照片 */
const USES=[
 {f:'bz_ding',name:'蟠虺紋鼎：煮肉、盛肉',o:['給寵物洗澡的澡盆','煮肉、盛肉的鍋子','藏零用錢的保險箱'],a:1,why:'三隻腳高高站著，底下可以生火。兩個耳朵方便抬。',z:[50,78,2]},
 {f:'bz_xi',name:'犧尊：裝酒的酒器',o:['裝酒、倒酒的酒器','小朋友的撲滿','擋住大門的門擋'],a:0,why:'背上的蓋子可以打開。酒從背上倒進去，從嘴巴倒出來。',e:'bz_xi_lid'},
 {f:'bz_jian',name:'越王州句劍：兵器',o:['燒烤用的大籤子','指揮樂隊的指揮棒','打仗、防身的劍'],a:2,why:'劍格上刻著字：「越王州句」、「自作用劍」。',e:'bz_jian_ming'},
 {f:'bz_jing',name:'銅鏡：照臉',o:['分披薩的大盤子','照臉的鏡子','丟著玩的飛盤'],a:1,why:'中間的鈕可以穿繩子拿著。另一面磨得亮亮的，就能照臉。',z:[50,49,2.6]},
 {f:'bz_bell1',name:'子犯龢鐘：樂器',o:['敲出音樂的鐘','倒過來用的大酒杯','打仗戴的安全帽'],a:0,why:'上面有環可以掛起來。掛成一排，就能敲出音樂。',z:[52,17,2.6]},
 {f:'bz_dui',name:'敦（ㄉㄨㄟˋ）：裝飯',o:['養倉鼠的籠子','祭祀時踢的球','裝飯的食器'],a:2,why:'蓋子翻過來，上面三個環就變成腳，可以當另一個碗。',z:[50,20,2]},
 {f:'bz_hu',name:'壺：裝酒或裝水',o:['插雨傘的桶子','裝酒或裝水的壺','超大的醬油瓶'],a:1,why:'口小肚子大，液體不容易灑。兩邊的圓環方便提。',z:[26,40,2.6]}];
const use={t:'它是做什麼用的？',m:5,n:['每件先別公布。唸三個選項，全班舉手，請一位說理由。','揭曉後看放大圖：證據在哪裡？形狀常常會告訴我們用途。','這些是故宮典藏的同類代表作（院藏延伸）。'],
d(el){let i=0,show=false,pick=-1,big=false;
 const fit=()=>{const box=$('.l4-look',el),p=$('.l4-pic',el),im=p&&$('img',p);if(!im||!im.naturalWidth)return;const s=Math.min(box.clientWidth/im.naturalWidth,box.clientHeight/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;Object.assign(p.style,{width:w+'px',height:h+'px',left:(box.clientWidth-w)/2+'px',top:(box.clientHeight-h)/2+'px'})};
 const zoom=()=>{const u=USES[i],p=$('.l4-pic',el),im=$('img',p),b=$('.l4-zb',el);
  if(u.e){const f=big?u.e:u.f;if(!im.src.endsWith(f+'.jpg')){im.onload=fit;im.src=pic(f)}}else{if(big){p.style.transformOrigin=`${u.z[0]}% ${u.z[1]}%`;p.style.transform=`scale(${u.z[2]})`}else p.style.transform=''}
  if(b)b.textContent=big?'看整件':'看證據'};
 const draw=()=>{const u=USES[i];big=false;
  el.innerHTML=`${H('它是做什麼用的？',`第 ${i+1}／${USES.length} 件　全班舉手猜一猜`)}<div class="grow"><div class="l4-look" data-clip><div class="l4-pic"><img src="${pic(u.f)}" alt="${show?u.name:'青銅器照片'}"></div>${show?'<button class="bt l4-zb" data-a="zoom">看證據</button>':''}</div><div class="col l4-opts">${u.o.map((o,k)=>`<button class="bt ${show&&k===u.a?'ok':show&&k===pick?'no':pick===k?'on':''}" data-k="${k}" ${show?'style="opacity:1"':''}>${show?(k===u.a?'✓ ':k===pick?'✗ ':''):''}${o}</button>`).join('')}${show?`<div class="card"><h2>${u.name}</h2><p>${u.why}</p></div>`:''}</div></div><div class="row">${show?'':'<button class="bt g" data-a="show">揭曉</button>'}${USES.map((_,k)=>`<button class="bt l ${k===i?'on':''}" data-j="${k}" aria-label="第 ${k+1} 件">${k+1}</button>`).join('')}<button class="bt" data-a="next">下一件 ▶</button></div>`;
  const im=$('.l4-pic img',el);im.onload=fit;fit();if(show){big=true;zoom()}};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.k!=null){if(show)return;pick=+d.k}else if(d.a==='show')show=true;else if(d.a==='zoom'){big=!big;zoom();return}else{i=d.j!=null?+d.j:(i+1)%USES.length;show=false;pick=-1}draw()};
 addEventListener('resize',fit);draw();return()=>removeEventListener('resize',fit)}};

/* ══ 7 讀懂銘文（加選） ══ 自畫的古文字，仿金文寫法（示意） */
const GL={王:'M22 14H78M30 42H70M50 14V76M14 74Q50 66 86 74Q50 98 14 74Z',
 子:'M50 14a15 15 0 1 0 .1 0M38 6l-8-6M50 12V0M62 6l8-6M14 48Q30 66 50 58T86 48M50 44V80Q50 96 70 94',
 鼎:'M28 20V4H38V20M62 20V4H72V20M18 20H82Q84 62 50 64Q16 62 18 20ZM38 30V52M62 30V52M38 41H62M28 56L16 96M72 56L84 96M50 64V88',
 日:'M50 14C74 14 84 30 84 50S72 86 50 86S16 72 16 50S28 14 50 14ZM42 50H58',
 月:'M38 8C74 14 88 40 78 64C70 82 52 92 30 92C52 76 60 60 58 42C57 28 50 16 38 8ZM70 36Q76 50 68 66',
 車:'M50 6V94M14 30H86M14 70H86M22 16a13 14 0 1 0 .1 0M22 54a13 16 0 1 0 .1 0M22 16V44M9 30H35M22 54V86M9 70H35M40 6H60M40 94H60',
 馬:'M70 8C48 4 30 16 28 34L14 52Q18 62 30 54L44 44M46 22a7 6 0 1 0 .1 0M66 8l16-4M70 18l18-2M70 30l18 2M68 10C74 36 66 52 48 60C40 68 46 78 62 74M48 60L32 92M62 74L56 96M62 74Q82 74 80 96M80 84l10-4M80 92l10-4',
 魚:'M50 4C22 24 24 56 42 74L26 96M50 4C78 24 76 56 58 74L74 96M42 74H58M36 30L50 42L64 30M34 46L50 58L66 46M50 4V18M40 16a2 2 0 1 0 .1 0M30 62l-12 8M70 62l12 8'};
const glyph=c=>`<svg viewBox="-6 -6 112 112" aria-hidden="true"><path d="${GL[c]}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const HINT={王:'一把大斧頭。拿斧頭的人最有權力。',子:'大大的頭、揮動的手，腳包在布裡的小寶寶。',鼎:'兩個耳朵、一個大肚子、幾隻腳。',日:'圓圓的太陽，中間一點。',月:'彎彎的月亮。',車:'從上面看：兩個輪子、一根車軸。',馬:'大眼睛、長鬃毛、有尾巴。',魚:'魚頭朝上，有鱗片和尾巴。'};
const INS=[{tab:'鐘上的字',f:'bz_zhong_ming',name:'子犯龢鐘',text:['子犯是晉文公重耳的舅舅，陪他流亡十九年。','8 件鐘合起來共有 132 個字。','大意：子犯得到好銅料，鑄了這套鐘，希望子孫好好收藏。']},{tab:'劍上的字',f:'bz_jian_ming',name:'越王州句劍',text:['字刻在小小的劍格上。','寫著「越王州句」、「自作用劍」。','意思是：越王州句做了自己用的劍。']}];
const SENT=[{g:['王','子','車','馬'],t:'王子的車和馬。'},{g:['日','月','王','鼎'],t:'過了好些日子、好幾個月，王的鼎鑄好了。',q:['王每天吃魚','王花了很多日子，鼎才做好','太陽和月亮住在鼎裡'],a:1},{g:['王','子','魚','鼎'],t:'王子煮魚的鼎。',q:['王子煮魚用的鼎','王子騎著魚','國王不喜歡吃魚'],a:0}];
SENT[0].q=['王子的車和馬','國王在睡覺','一條大魚'];SENT[0].a=0;
const scripts={t:'讀懂銘文',m:6,x:1,n:['先猜字：讓學生比手畫腳，再翻答案。','提醒：卡片是仿金文畫的示意；句子是上課用的練習句，不是真的銘文。','最後看真的銘文照片，找一找有沒有認得的字。'],
d(el){const keys=Object.keys(GL);let ins=0,pg=0,open=new Set,si=0,got=false,wrong=-1;
 const draw=()=>{const tabs=`<div class="row">${['① 猜字','② 讀句子','③ 看真的銘文'].map((t,i)=>`<button class="bt l ${i===pg?'on':''}" data-p="${i}">${t}</button>`).join('')}</div>`;let body;
  if(pg===0)body=`<div class="l4-glyphs">${keys.map(c=>`<button class="l4-gc ${open.has(c)?'y':''}" data-c="${c}">${glyph(c)}${open.has(c)?`<b>${c}</b><span>${HINT[c]}</span>`:'<span>這是什麼字？點我</span>'}</button>`).join('')}</div>`;
  else if(pg===1){const s=SENT[si];body=`<div class="l4-sent">${s.g.map(c=>`<div>${glyph(c)}${got?`<b>${c}</b>`:''}</div>`).join('')}</div><div class="row l4-so">${s.q.map((o,k)=>`<button class="bt ${got&&k===s.a?'ok':wrong===k?'no':''}" data-q="${k}">${got&&k===s.a?'✓ ':wrong===k?'✗ ':''}${o}</button>`).join('')}</div><p class="say">${got?`讀法：「${s.g.join('')}」`:'第 '+(si+1)+' 句（練習句）：是什麼意思？'}</p>${got&&si<SENT.length-1?'<div class="row"><button class="bt g" data-more>下一句 ▶</button></div>':''}`}
  else{const m=INS[ins];body=`<div class="grow"><div class="l4-ins"><img src="${pic(m.f)}" alt="${m.name}的銘文"></div><div class="col l4-side"><div class="row">${INS.map((x,i)=>`<button class="bt l ${i===ins?'on':''}" data-i="${i}">${x.tab}</button>`).join('')}</div><h2>${m.name}</h2>${m.text.map(t=>`<p>${t}</p>`).join('')}<p class="l4-src2">國立故宮博物院（院藏延伸）</p></div></div>`}
  el.innerHTML=`${H('讀懂銘文','銅器上鑄的字叫「銘文」。古時候的字，很像圖畫')}${tabs}<div class="grow col">${body}</div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.p!=null)pg=+d.p;else if(d.i!=null)ins=+d.i;else if(d.c){open.has(d.c)?open.delete(d.c):open.add(d.c)}else if(d.q!=null){if(got)return;+d.q===SENT[si].a?(got=true,wrong=-1):wrong=+d.q}else if('more'in d){si++;got=false;wrong=-1}draw()};
 draw()}};

/* ══ 8 合金配方（加選） ══ */
const MAKE=[{t:'鐘',lo:13,hi:17,r:'六分其金而錫居一',p:14},{t:'斧頭',lo:15.5,hi:19.5,r:'五分其金而錫居一',p:17},{t:'戈戟',lo:19,hi:22.5,r:'四分其金而錫居一',p:20},{t:'銅鏡',lo:30,hi:36,r:'金錫半（陽燧之齊）',p:33}];
const alloy={t:'青銅配方師',m:5,x:1,n:['讓各組先猜：做鏡子要多放錫還是少放錫？','比例是《考工記》的「六齊」。「金」指銅；算法學者有不同看法，實際器物還常加鉛。','重點：錫越多越硬、越白，但也越脆。'],
d(el){let m=0,v=0,res='';
 const mix=v=>{const s=[[0,[196,104,66]],[8,[205,134,62]],[15,[224,172,66]],[22,[232,198,104]],[33,[222,220,204]],[45,[206,210,212]]];let i=1;while(i<s.length-1&&v>s[i][0])i++;const[a,c]=s[i-1],[b,d]=s[i],t=Math.max(0,Math.min(1,(v-a)/(b-a)));return`rgb(${c.map((x,j)=>Math.round(x+(d[j]-x)*t))})`};
 const look=v=>v<5?'紅紅的，像純銅':v<13?'橘黃色':v<24?'漂亮的金黃色':'偏銀白色';
 const art=(k,c)=>k===0?`<path d="M70 40H130L160 190Q130 170 100 168Q70 170 40 190Z" fill="${c}"/><path d="M88 40V14H112V40" fill="none" stroke="${c}" stroke-width="10"/>`:k===1?`<path d="M80 20H120L128 120Q175 150 160 185Q100 165 40 185Q25 150 72 120Z" fill="${c}"/>`:k===2?`<path d="M30 70L150 45Q190 70 196 100Q150 82 112 90L108 190H88L90 94L30 100Z" fill="${c}"/>`:`<circle cx="100" cy="102" r="82" fill="${c}"/><circle cx="100" cy="102" r="60" fill="none" stroke="#0003" stroke-width="6"/><circle cx="100" cy="102" r="14" fill="#0003"/>`;
 el.innerHTML=`${H('青銅配方師','青銅＝銅＋錫。要放多少錫？不同東西，配方不一樣')}<div class="row l4-mk">${MAKE.map((x,i)=>`<button class="bt" data-m="${i}">做${x.t}</button>`).join('')}</div><div class="grow"><div class="l4-mold"></div><div class="col l4-pan"><h2 class="l4-pct"></h2><input type="range" min="0" max="45" value="0" aria-label="錫的比例"><div class="row l4-ends"><span>全部是銅</span><span>很多錫</span></div><div class="l4-stat"><span>硬度</span><div class="meter"><i></i></div><span>耐摔</span><div class="meter"><i></i></div></div><button class="bt g" data-go>開爐試做！</button><p class="say"></p></div></div>`;
 const up=()=>{$$('[data-m]',el).forEach((b,i)=>b.classList.toggle('on',i===m));const c=mix(v);$('.l4-mold',el).innerHTML=`<svg viewBox="0 0 200 210" class="${res}">${art(m,c)}${res==='brk'?'<path d="M96 10l-14 60l30 30l-24 46l16 60" fill="none" stroke="#14190d" stroke-width="6"/>':''}</svg><p>${look(v)}</p>`;$('.l4-pct',el).textContent=`100 份裡有 ${v} 份錫`;const i=$$('.l4-stat i',el);i[0].style.width=Math.min(100,12+v*2.6)+'%';i[1].style.width=Math.max(6,100-Math.max(0,v-8)*2.7)+'%'};
 const say=t=>$('.say',el).textContent=t;
 $('input',el).oninput=e=>{v=+e.target.value;res='';say('');up()};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,x=MAKE[m];if(d.m!=null){m=+d.m;res='';say(`目標：做出好用的${MAKE[m].t}。`)}else if('go'in d){if(v<x.lo){res='';say(v<x.lo-6?`✗ 太軟了！${x.t}一用就彎。多加一點錫。`:'✗ 差一點，再硬一點就好。')}else if(v>x.hi){res='brk';say(v>x.hi+6?`✗ 太脆了！${x.t}一敲就裂。錫少一點。`:'✗ 有點脆，裂了一道。錫少一點點。')}else{res='win';say(`✓ 成功！《考工記》的配方：${x.r}。`)}}up()};
 up();say('目標：做出好用的鐘。')}};

LES[4]={wall:'#3c4a2a',deep:'#1b2412',home:'bz_zhong',homePos:'50% 40%',
cover:{h:'青銅器<br>其實是金色的',p:'博物館裡綠綠的大鍋子，剛做好的時候長什麼樣子？',img:'bz_ding',pos:'50% 50%',alt:'蟠虺紋鼎',n:['開場問：青銅器是什麼顏色？先記下答案。','按右下角「下一頁」開始，也可以用簡報筆。']},
items:D.items,quiz:D.quiz,acts:[rewind,cast,chime,rites,print,use,scripts,alloy]}}

;
/* ch/d5.js */
// 第 5 節　東亞茶文化（內容組）。座標為百分比，原點在圖的左上角。
window.D5={
items:[
{t:'兔毫茶盞',d:'南宋・建窯黑釉・口徑 12.5、高 6.7 公分',pos:'50% 55%',th:'te_jian',ext:'院藏延伸',src:'國立故宮博物院　南贈瓷000004',
 im:[{f:'te_jian',w:1194,h:896,c:'建窯黑釉「進琖」款兔毫茶盞',s:[
  {x:51,y:44,t:'褐色口沿',n:'口緣的黑釉薄，露出鐵鏽般的褐色。'},
  {x:50,y:55,t:'兔毫紋',n:'一絲一絲的黃褐條紋，像兔子的毛。'},
  {x:74,y:47,t:'束口',n:'口沿下收一道凹槽，是建盞常見的樣子。'},
  {x:39,y:74,t:'釉滴',n:'燒的時候釉往下流，停在這裡。'},
  {x:51,y:78,t:'露胎',n:'底部沒上釉，看得到深色的胎土。'}]}],
 x:[['顏色這麼深的碗，為什麼會是名品？','找找看：像兔子毛的細紋在哪裡？'],['白色泡沫放進黑碗和白碗，哪個看得清楚？','如果你是比賽裁判，會選哪個碗？'],['碗底刻著「進琖」兩個字。','學者推測，這類碗可能是進貢給宮廷的。']]},
{t:'攆茶圖',d:'南宋・劉松年・絹本・44.2 × 61.9 公分',pos:'20% 60%',th:'te_nian_prep',ext:'院藏延伸',src:'國立故宮博物院　故畫000104',
 im:[{f:'te_nian',w:1165,h:831,c:'宋劉松年〈攆茶圖〉：左邊備茶，右邊寫字看畫',s:[
  {x:17,y:79,t:'茶磨',n:'坐著的人推著石磨，把茶磨成粉。'},
  {x:33,y:47,t:'注湯',n:'站著的人正在桌邊倒熱水備茶。'},
  {x:23,y:65,t:'風爐燒水',n:'爐上放著提把鍋，水正在燒。'},
  {x:38,y:46,t:'大水甕',n:'桌旁有蓋著蓋子的大甕。'},
  {x:89,y:55,t:'寫字僧人',n:'茶還在準備，這邊先揮毫。'}]}],
 x:[['先看左邊兩個人，各在忙什麼？','再看右邊三個人，在做什麼？'],['沒有電動磨豆機，磨茶要多久？','你覺得客人知道備茶很費工嗎？'],['「攆茶」就是用磨把茶磨成粉。','宋代人喝的是茶粉，不是撈掉茶葉的茶湯。']]},
{t:'文徵明品茶圖',d:'明・1531 年・紙本・88.3 × 25.2 公分',pos:'50% 75%',th:'te_wen_d',ext:'院藏延伸',src:'國立故宮博物院　故畫000521',
 im:[{f:'te_wen',w:303,h:981,c:'明文徵明〈品茶圖〉全圖',s:[
  {x:63,y:17,t:'題詩',n:'畫家寫下：穀雨剛過，正是做茶的好時候。'},
  {x:53,y:76,t:'草屋品茶',n:'兩位朋友在屋裡對坐。'},
  {x:28,y:92,t:'來客',n:'小橋上還有一個人正走過來。'}]},
  {f:'te_wen_d',w:620,h:983,c:'局部：草屋與茶寮',s:[
  {x:49,y:50,t:'主客對坐',n:'桌上擺著茶壺和茶杯。'},
  {x:66,y:58,t:'童子煮水',n:'旁邊的小屋專門用來燒水備茶。'},
  {x:20,y:87,t:'過橋客人',n:'穿紅衣的人正往茶屋走。'}]}],
 x:[['找找看：畫裡一共有幾個人？','哪一間屋子在煮水？'],['這裡的喝茶和宋代有什麼不一樣？','你想和誰在山裡喝茶？'],['朋友陸子傳來訪，兩人汲泉水煮茶。','文徵明把這件開心的事畫了下來。']]},
{t:'宜興琺瑯壺',d:'清・康熙・宜興紫砂胎畫琺瑯・通高 9.7 公分',pos:'50% 55%',th:'te_yixing',ext:'院藏延伸',src:'國立故宮博物院　故瓷016976',
 im:[{f:'te_yixing',w:1193,h:660,c:'清康熙宜興胎畫琺瑯四季花卉海棠式壺',s:[
  {x:49,y:70,t:'菊花',n:'四面各畫一季的花，這面是菊花。'},
  {x:63,y:77,t:'瓜稜壺身',n:'壺身分成一瓣一瓣。'},
  {x:49,y:40,t:'花瓣壺蓋',n:'蓋子邊緣像花瓣。'},
  {x:49,y:23,t:'壺鈕',n:'圓鈕上有個小氣孔。'},
  {x:21,y:40,t:'短壺嘴',n:'壺嘴短短的，出水口朝上。'}]}],
 x:[['紫砂壺通常素素的，這把哪裡不一樣？','找找看：有哪幾種顏色？'],['四季的花是牡丹、荷、菊、山茶，配哪一季？','你會拿這把壺泡茶，還是只欣賞？'],['壺胎來自江蘇宜興，彩繪在清宮裡完成。','底部寫著「康熙御製」四個字。']]},
{t:'三清茶碗',d:'清・乾隆・白瓷紅彩・口徑 11、高 5.5 公分',pos:'50% 50%',th:'te_sanqing',ext:'院藏延伸',src:'國立故宮博物院　故瓷017581',
 im:[{f:'te_sanqing',w:1193,h:896,c:'清乾隆描紅三清茶詩茶碗',s:[
  {x:54,y:64,t:'御製詩',n:'乾隆寫的〈三清茶〉詩，整圈寫在碗外。'},
  {x:51,y:49,t:'如意紋',n:'口沿一圈像雲朵的花邊。'},
  {x:51,y:83,t:'圈足',n:'碗底的小圓腳，讓碗站穩又好拿。'}]},
  {f:'te_sanqing_in',w:1193,h:896,c:'碗內：梅、松、佛手',s:[
  {x:53,y:42,t:'梅花',n:'三清之一。'},
  {x:59,y:55,t:'松',n:'代表松子仁。'},
  {x:48,y:62,t:'佛手',n:'一種像手指的香果。'}]}],
 x:[['碗外面寫滿了什麼？','碗裡面畫了哪三種植物？'],['如果讓你設計「三清」，會選哪三樣？','為什麼要把詩寫在碗上？'],['乾隆用雪水泡梅花、松子、佛手和龍井。','他把這種茶叫做「三清茶」。']]},
{t:'黑樂茶碗',d:'日本江戶時代・17 世紀・口徑 13.1、高 9.3 公分',pos:'50% 55%',th:'te_raku',ext:'院藏延伸',src:'國立故宮博物院　南購瓷000111',
 im:[{f:'te_raku',w:1193,h:896,c:'黑釉茶碗 銘「寒山」，樂家三代道入作',s:[
  {x:38,y:43,t:'流釉',n:'口沿附近有釉往下流的痕跡。'},
  {x:34,y:56,t:'手捏痕',n:'不用轆轤拉坯，用手捏出形狀。'},
  {x:62,y:62,t:'細點釉面',n:'黑釉上閃著許多小點。'},
  {x:51,y:83,t:'矮圈足',n:'腳很矮，碗身厚實。'}]}],
 x:[['這個碗圓不圓？光不光滑？','和建盞比，哪裡像、哪裡不像？'],['不整齊，也可以很美嗎？','雙手捧著它，會是什麼感覺？'],['樂家第一代長次郎，受千利休指導做茶碗。','這個碗是第三代道入做的，名叫「寒山」。']]},
{t:'朱泥工夫壺',d:'清末民初・宜興朱泥・高 9.8、口徑 3.7 公分',pos:'50% 60%',th:'te_gongfu',src:'國立故宮博物院　南普贈000010',
 im:[{f:'te_gongfu',w:1193,h:903,c:'工夫茶器組的宜興窯朱泥壺',s:[
  {x:51,y:68,t:'梨形壺身',n:'像一顆小梨子，高不到十公分。'},
  {x:33,y:60,t:'彎流',n:'壺嘴彎彎的。'},
  {x:68,y:57,t:'環把',n:'小小一圈，用手指勾著拿。'},
  {x:50,y:45,t:'高蓋',n:'蓋子像小帽子，蓋得很密合。'}]}],
 x:[['猜猜看，它裝得下幾杯水？','它的顏色是上釉的嗎？'],['壺這麼小，茶葉卻放很多，為什麼？','你家泡茶用多大的壺？'],['它和風爐、燒水壺、四個小杯是一組。','這是閩南、廣東一帶常見的工夫茶配備。']]}
],
quiz:[
{p:100,q:'宋代點茶，茶葉要先變成什麼？',o:['細粉','茶包','茶糖'],a:0,e:'先碾磨、過篩，變成細粉。'},
{p:100,q:'宋代人覺得哪種顏色的茶盞最適合？',o:['紅色','黑色','透明'],a:1,e:'《茶錄》說：茶色白，宜黑盞。'},
{p:100,q:'工夫茶的壺，大小通常是？',o:['像水桶','像熱水瓶','小小一把'],a:2,e:'展覽裡的朱泥壺高不到 10 公分。'},
{p:100,q:'下面哪一種是全發酵茶？',o:['紅茶','綠茶','包種茶'],a:0,e:'綠茶不發酵，包種茶部分發酵。'},
{p:100,q:'攆茶圖裡坐在矮凳上的人在做什麼？',o:['洗衣服','磨茶','睡午覺'],a:1,e:'他推著茶磨，把茶磨成粉。'},
{p:200,q:'宋代鬥茶，誰算輸？',o:['茶杯比較小的人','最後喝完的人','碗邊先露出水痕的人'],a:2,e:'水痕先出現的輸，撐得久的贏。'},
{p:200,q:'下令停做團茶、改進貢茶芽的是誰？',o:['朱元璋','乾隆','宋徽宗'],a:0,e:'明太祖朱元璋，1391 年。'},
{p:200,q:'唐代《茶經》的煮茶，水裡會加什麼？',o:['牛奶','鹽','冰塊'],a:1,e:'水第一次滾時，加鹽調味。'},
{p:200,q:'乾隆的「三清茶」有哪三樣清物？',o:['茉莉、桂花、玫瑰','紅棗、枸杞、薑','梅花、松子、佛手'],a:2,e:'碗裡就畫著梅、松、佛手。'},
{p:200,q:'日本「煎茶道」主要怎麼泡？',o:['用茶壺泡茶葉','用茶筅打茶粉','把茶餅丟進鍋煮'],a:0,e:'煎茶道用茶葉和茶壺；抹茶才用茶筅。'},
{p:300,q:'寫《茶經》的人是誰？',o:['蘇東坡','陸羽','千利休'],a:1,e:'唐代陸羽。'},
{p:300,q:'把日本「侘茶」推到高峰的茶人是誰？',o:['賣茶翁','榮西','千利休'],a:2,e:'千利休，被尊稱為茶聖。'},
{p:300,q:'黑樂茶碗是怎麼成形的？',o:['用手捏','用機器壓','用木頭挖'],a:0,e:'手捏成形，再放進小窯燒。'},
{p:300,q:'哪一種茶屬於「後發酵」？',o:['綠茶','黑茶','紅茶'],a:1,e:'黑茶做好後，靠微生物繼續發酵。'},
{p:300,q:'工夫茶「四寶」裡的孟臣罐是什麼？',o:['裝炭的桶','喝茶的杯','泡茶的小壺'],a:2,e:'孟臣罐是小壺，若琛甌是小杯。'}
],
pics:{
wenhui:{full:{img:'te_wenhui',w:649,h:984,c:'傳宋徽宗〈文會圖〉',spots:[{x:54,y:85,t:'備茶區'},{x:65,y:72,t:'宴會大桌'},{x:31,y:35,t:'大樹'},{x:85,y:11,t:'題詩'}]},
 table:{img:'te_wenhui_table',w:1193,h:557,c:'局部：文人圍著大桌'},
 img:'te_wenhui_prep',w:1300,h:622,c:'局部：僕人備茶',
 actions:[
  {k:'scoop',name:'舀茶分茶',x:50,y:36,r:10,say:'一手端著茶盞和盞托，一手拿長柄杓從罐裡舀。'},
  {k:'drink',name:'喝茶',x:10,y:62,r:10,say:'坐在凳子上，端起杯子喝一口。'},
  {k:'carry',name:'端盤子',x:70,y:30,r:9,say:'穿深色衣服的人雙手捧著大盤。'},
  {k:'wipe',name:'擦拭',x:82,y:56,r:10,say:'彎著腰，手裡拿一塊白布。'},
  {k:'arrange',name:'整理茶器',x:35,y:33,r:9,say:'穿黃衣的人在小桌前忙著。'}],
 things:[{t:'湯瓶',x:65,y:47},{t:'黑色盞托',x:54,y:54},{t:'長柄杓',x:47,y:40}]},
nian:{full:{img:'te_nian',w:1165,h:831,c:'宋劉松年〈攆茶圖〉'},
 img:'te_nian_prep',w:770,h:1100,c:'局部：備茶的兩個人',
 actions:[
  {k:'grind',name:'磨茶',x:30,y:80,r:14,say:'坐在矮凳上，推著茶磨。'},
  {k:'pour',name:'注湯',x:62,y:51,r:12,say:'站在桌邊，一手茶盞、一手茶瓶倒水。'},
  {k:'boil',name:'燒水',x:45,y:63,r:10,say:'風爐上的提把鍋在燒水（沒有人顧）。',person:false}],
 things:[{t:'茶磨',x:35,y:79},{t:'風爐和鍋',x:45,y:63},{t:'大水甕',x:77,y:49},{t:'茶桌',x:33,y:56}]},
wares:{
 tang:{img:'te_xing',w:1193,h:896,c:'唐・邢窯白釉玉璧足茶碗（9 世紀，口徑 14.4 公分）'},
 song:{img:'te_jian',w:1194,h:896,c:'南宋・建窯兔毫茶盞'},
 ming:{img:'te_mingcup',w:1193,h:792,c:'明末清初・青花赤壁賦圖茶鍾（口徑 8.6 公分）'},
 qing:{img:'te_yixing',w:1193,h:660,c:'清康熙・宜興胎畫琺瑯壺'},
 kama:{img:'te_kama',w:1193,h:894,c:'日本・和歌紋海棠形鐵茶釜（16～17 世紀）'},
 chaire:{img:'te_chaire',w:1193,h:894,c:'日本・瀨戶窯茶末罐 銘「老子」（17 世紀，高 7.9 公分）'},
 raku:{img:'te_raku',w:1193,h:896,c:'日本・黑樂茶碗「寒山」'},
 taiwan:{img:'te_gongfu',w:1193,h:903,c:'工夫茶朱泥小壺'}}
},
facts:{
exhibit:{name:'東亞茶文化展',room:'S202（2 樓）',units:['中國茶文化','日本茶文化','蒙藏奶茶','臺灣工夫茶'],sets:['明代茶寮','日本茶室','蒙藏奶茶區','現代茶席'],src:['https://media.taiwan.net.tw/zh-tw/portal/media/collection/48467_ph_20250526','https://travel.udn.com/travel/story/7210/9306120']},
tang:{t:'唐・煎茶（煮茶）',steps:[{n:'烤茶餅',tool:'火'},{n:'碾成末、過篩',tool:'碾、羅合'},{n:'燒水到第一滾，加鹽',tool:'風爐、鍑'},{n:'第二滾舀出一瓢水，攪出水渦，投入茶末',tool:'瓢、竹筴'},{n:'分到碗裡趁熱喝',tool:'碗'}],note:'《茶經》把水滾分三階段：魚眼泡、邊緣像連珠、波浪翻滾。',src:['https://www.gutenberg.org/cache/epub/23949/pg23949-images.html']},
song:{t:'宋・點茶',steps:[{n:'敲碎、碾茶',tool:'紙、茶碾或茶磨'},{n:'過細篩',tool:'茶羅'},{n:'先把茶盞溫熱',tool:'茶盞'},{n:'放茶粉，加一點水調勻',tool:'湯瓶'},{n:'邊加水邊擊打出泡沫',tool:'湯瓶、茶匙或茶筅'}],note:'蔡襄《茶錄》寫用茶匙擊拂；後來《大觀茶論》時期用茶筅。',src:['https://zh.wikisource.org/wiki/%E8%8C%B6%E9%8C%84']},
ming:{t:'明・泡茶',steps:[{n:'器具洗淨、保持乾燥',tool:'茶壺、茶杯'},{n:'炭火燒水',tool:'風爐、水壺'},{n:'熱水入壺，投茶葉，蓋好',tool:'茶壺'},{n:'等約三個呼吸，倒出再倒回，讓香味勻開',tool:'茶壺、盂'},{n:'分到小白杯',tool:'白瓷小杯'}],note:'依明代許次紓《茶疏》整理。',src:['https://zh.wikisource.org/wiki/%E8%8C%B6%E7%96%8F']},
heizhan:{say:'宋代好茶的泡沫要白。黑碗襯白沫，看得最清楚。建窯的碗胎厚，熱得久。',src:['https://zh.wikisource.org/wiki/%E8%8C%B6%E9%8C%84','https://digitalarchive.npm.gov.tw/Collection/Detail/76857?dep=U']},
doucha:{say:'比兩件事：泡沫白不白、撐得久不久。碗邊先露出水痕的人輸。',src:['https://zh.wikisource.org/wiki/%E8%8C%B6%E9%8C%84']},
tuancha:{say:'洪武二十四年（1391），朱元璋下令停做龍團茶餅，只進貢茶芽。理由是做團茶太勞民。',year:1391,src:['https://www.sohu.com/a/402056248_488249（轉引《明太祖實錄》卷 212）']},
matcha:{say:'日本僧人榮西 1191 年從宋朝回國，重新推廣喝茶，書中談到抹茶做法。千利休（1522～1591）完成「侘茶」：小茶室、樸素器物。樂家茶碗由長次郎在他指導下開始。',src:['https://ja.wikipedia.org/wiki/%E6%A0%84%E8%A5%BF','https://ja.wikipedia.org/wiki/%E5%8D%83%E5%88%A9%E4%BC%91','https://digitalarchive.npm.gov.tw/Collection/Detail/76778?dep=U']},
sencha:{say:'煎茶道用茶葉和小茶壺，不打茶粉。一般認為起點是江戶初期來日的隱元禪師；18 世紀賣茶翁在京都賣茶推廣。氣氛重視自在清談。',src:['https://ja.wikipedia.org/wiki/%E7%85%8E%E8%8C%B6%E9%81%93']},
gongfu:{say:'工夫茶從閩南、潮汕傳來。四寶：潮汕爐（燒火）、玉書煨（煮水）、孟臣罐（小壺）、若琛甌（小杯）。臺灣在 1970 年代又發展出現代茶藝。',steps:['備水起火、清潔器具','把茶葉放進小壺','等水燒好','沖熱水','刮掉泡沫','淋熱水在壺外','燙杯','輪流倒進小杯，濃淡才平均'],src:['https://hsianghsing.org/articles?slug=chaoshan-gongfu-cha','https://travel.udn.com/travel/story/7210/9306120','https://digitalarchive.npm.gov.tw/Collection/Detail/76848?dep=U']},
ferment:{order:[{t:'綠茶',d:'不發酵'},{t:'白茶',d:'輕微發酵'},{t:'黃茶',d:'輕微發酵（悶黃）'},{t:'青茶（烏龍）',d:'部分發酵'},{t:'紅茶',d:'全發酵'}],post:{t:'黑茶',d:'後發酵'},note:'白茶和黃茶誰前誰後，各家說法不一。互動不要把這兩個的先後當成唯一答案。臺灣包種茶發酵輕，白毫烏龍發酵最深。',src:['https://kmweb.moa.gov.tw/knowledge_view.php?id=2422','https://kmweb.moa.gov.tw/subject/subject.php?id=50853&print=Y','https://zh.wikipedia.org/wiki/%E8%8C%B6%E7%9A%84%E5%88%86%E9%A1%9E']}
}};

;
/* ch/l5.js */
// 第 5 節　東亞茶文化
{const D=window.D5||{},PIC=D.pics||{},x1=a=>Object.assign(a,{x:1});
const K='#3a2818';
const svg=(vb,body,cls='')=>`<svg viewBox="${vb}" class="${cls}" aria-hidden="true" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ───── 器具圖（100×100，同一種線條） ─────
const I={
cake:'<circle cx="50" cy="52" r="34" fill="#6f7a3a"/><circle cx="50" cy="52" r="7" fill="#e9d9b0"/><path d="M28 40l10 4M62 30l4 10M66 66l10-4M34 70l8-6" stroke="#c9c58a"/>',
mill:'<path d="M8 60q42 30 84 0l-6 16H14z" fill="#b9975f"/><path d="M14 62q36 18 72 0" /><circle cx="50" cy="44" r="23" fill="#d9c08a"/><circle cx="50" cy="44" r="4" fill="'+K+'"/><path d="M14 44h72" stroke-width="6"/>',
sieve:'<ellipse cx="50" cy="40" rx="36" ry="13" fill="#eadfc4"/><path d="M14 40v20c0 18 72 18 72 0V40" fill="#c9a46a"/><path d="M28 36l30 12M40 30l32 12M34 46l30-14M54 50l26-13" stroke-width="1.4"/><path d="M40 80v6M52 82v8M64 80v6" stroke="#6f7a3a"/>',
salt:'<path d="M22 46h56l-8 36H30z" fill="#fff"/><path d="M26 46q10-24 24-22t24 22z" fill="#eef4f6"/><path d="M44 34h2M56 36h2M50 28h2"/>',
powder:'<path d="M16 54h68q-6 30-34 30T16 54z" fill="#efe3c6"/><path d="M26 54q24-34 48 0z" fill="#8a9a45"/>',
ladle:'<path d="M52 56L86 14" stroke-width="7"/><path d="M14 56h44q0 26-22 26T14 56z" fill="#c9a46a"/><path d="M20 56q16-8 32 0" fill="#cfe7ea"/>',
chop:'<path d="M20 86L72 12M36 90L86 18" stroke="#a8742f" stroke-width="6"/>',
water:'<path d="M50 10C30 40 24 52 24 64a26 26 0 0052 0c0-12-6-24-26-54z" fill="#9fd3e0"/><path d="M36 64q0 12 12 16" stroke="#fff"/>',
bowl:'<path d="M12 40h76q-4 34-30 42H42Q16 74 12 40z" fill="#dfe9e2"/><path d="M38 82h24l2 8H36z" fill="#dfe9e2"/><ellipse cx="50" cy="40" rx="38" ry="8" fill="#b9d0c3"/>',
zhan:'<path d="M10 36h80L60 80H40z" fill="#241a18"/><path d="M40 80h20l3 9H37z" fill="#8a6a4a"/><ellipse cx="50" cy="36" rx="40" ry="8" fill="#3b2a26"/><path d="M30 46l6 16M44 46l3 22M62 46l-4 18M74 44l-8 14" stroke="#8a6a4a" stroke-width="1.5"/>',
kettle:'<path d="M34 34q-14 20-6 46h38q10-26-6-46l4-12H30z" fill="#e8e1cf"/><path d="M29 56Q10 50 8 20" stroke-width="5"/><path d="M68 40q24 2 16 22L68 68" stroke-width="5"/><ellipse cx="47" cy="20" rx="17" ry="5" fill="#cdbf9c"/>',
spoon:'<path d="M42 58L86 16" stroke-width="7"/><ellipse cx="30" cy="68" rx="20" ry="14" transform="rotate(-40 30 68)" fill="#c9a46a"/><ellipse cx="30" cy="68" rx="10" ry="6" transform="rotate(-40 30 68)" fill="#8a9a45"/>',
whisk:'<path d="M42 8h16v34H42z" fill="#d9b978"/><path d="M42 42C20 58 24 80 30 92M46 42C36 62 40 80 42 92M50 42v50M54 42c10 20 6 38 4 50M58 42c22 16 18 38 12 50" stroke="#a8742f"/><path d="M40 42h20" stroke-width="6"/>',
pot:'<path d="M22 46q-4 36 28 36t28-36q-6-14-28-14T22 46z" fill="#a4553a"/><path d="M24 54Q8 52 8 34" stroke="#a4553a" stroke-width="8"/><path d="M76 44q20 0 14 16t-16 14" stroke-width="5"/><path d="M36 33q14-10 28 0" fill="#8b442d"/><circle cx="50" cy="23" r="5" fill="#8b442d"/>',
leaf:'<path d="M20 76C14 40 44 18 84 18 84 58 58 84 20 76z" fill="#5f8a3c"/><path d="M20 76L68 34M38 60l-2-18M50 50l18 2" stroke="#d6e3a8"/>',
cups:'<path d="M6 46h28l-4 24H10z" fill="#fff"/><path d="M36 58h28l-4 24H40z" fill="#fff"/><path d="M66 46h28l-4 24H70z" fill="#fff"/><path d="M10 46h20M40 58h20M70 46h20" stroke="#4d7fa8"/>',
pitcher:'<path d="M26 26h44l-6 58H32z" fill="#eef6f4"/><path d="M26 26l-12-8M68 36q20 4 12 22L66 64" stroke-width="5"/><path d="M31 54h34l-3 26H34z" fill="#d9a441" stroke="none"/>',
gaiwan:'<path d="M20 48h60q-4 28-30 30-26-2-30-30z" fill="#fff"/><path d="M24 46q26-24 52 0z" fill="#fff"/><circle cx="50" cy="28" r="6" fill="#fff"/><ellipse cx="50" cy="84" rx="38" ry="7" fill="#cfe0ee"/><path d="M28 60q22 10 44 0" stroke="#4d7fa8"/>',
chawan:'<path d="M14 32h72q2 40-18 48H32Q12 72 14 32z" fill="#c98f63"/><ellipse cx="50" cy="32" rx="36" ry="9" fill="#7c8f3c"/><path d="M36 80v8h28v-8M22 50q28 12 56 0" />',
flower:'<path d="M34 62h32l-4 28H38z" fill="#6f8fa8"/><path d="M50 62V30M50 48q-16-2-20-14M50 42q16-2 18-14" stroke="#4f6b30"/><g fill="#f3a9b6"><circle cx="50" cy="22" r="11"/><circle cx="28" cy="30" r="8"/><circle cx="70" cy="24" r="8"/></g><circle cx="50" cy="22" r="3" fill="#ffd15c"/>',
scroll:'<path d="M26 14h48v72H26z" fill="#f6edd8"/><path d="M20 12h60M20 88h60" stroke-width="7"/><path d="M58 24v30M46 24v22" stroke-width="5"/><path d="M32 74q10-18 18-6t18-4" />',
incense:'<path d="M26 66h48q-2 24-24 24T26 66z" fill="#8c7a55"/><path d="M50 66V34" stroke="#a8742f"/><path d="M50 30q-12-8 0-12t0-14" stroke="#9aa" />',
sweet:'<ellipse cx="50" cy="70" rx="42" ry="14" fill="#cfe0ee"/><circle cx="34" cy="60" r="13" fill="#f3c5cf"/><circle cx="62" cy="62" r="13" fill="#cbdc9b"/><circle cx="49" cy="48" r="13" fill="#f6dc9a"/>',
stove:'<path d="M24 46h52l-8 42H32z" fill="#b06a45"/><path d="M42 68h16v12H42z" fill="#3a2818"/><path d="M36 44q4-18 14-24 0 12 8 14 2-6 6-8 6 10 0 18z" fill="#ffb03a"/>'};
const ico=id=>svg('0 0 100 100',I[id]);
// ───── 1 穿越時空喝茶去 ─────
const ERA=[
{k:'唐',t:'煎茶',p:'茶末放進鍋裡煮，像煮湯。',who:'第一組',col:'#8a4b1f',shelf:['salt','cake','ladle','sieve','bowl','mill','powder','water','whisk'],
 steps:[
 {tool:'cake',n:'烤茶餅',h:'茶餅受潮了，先拿去火上烤。',mode:'bake',v:'stove',ok:'烤好了，香氣出來了。'},
 {tool:'mill',n:'碾茶',h:'把烤過的茶餅變成碎末。',mode:'rub',v:'mill',g:'在碾槽上左右來回推',ok:'碾成細末了。'},
 {tool:'sieve',n:'篩茶',h:'顆粒大小不一，過一下篩。',mode:'rub',v:'sieve',g:'左右搖一搖篩子',ok:'只留下細細的茶末。'},
 {tool:'water',n:'燒水',h:'鍋子是空的。',mode:'put',v:'pot',ok:'水倒進鍑（大鍋）裡，開火。'},
 {tool:'salt',n:'一沸投鹽',h:'盯著泡泡。像魚眼睛那樣時，調味。',mode:'boil',from:0,req:1,v:'pot',ok:'加一點鹽。唐人喝茶是有鹹味的。'},
 {tool:'ladle',n:'二沸舀水',h:'等鍋邊泡泡像一串珠子，先舀出一瓢。',mode:'boil',from:1.4,req:2,v:'pot',ok:'舀出一瓢熱水，放旁邊備用。'},
 {tool:'powder',n:'投茶末',h:'水舀出來了，主角上場。',mode:'boil',from:2,req:2,hold:1,v:'pot',ok:'茶末下到水中央。'},
 {tool:'ladle',n:'三沸倒回',h:'等水大滾翻騰，把剛才那瓢倒回去。',mode:'boil',from:2.3,req:3,v:'pot',ok:'水靜下來，浮起漂亮的沫餑。'},
 {tool:'bowl',n:'分茶',h:'可以喝了。',mode:'put',v:'bowl',ok:'分到碗裡，泡沫也要平均分。'}],
 end:'唐代煎茶：烤、碾、篩、煮。陸羽《茶經》用泡泡大小分成「一沸、二沸、三沸」。',
 oops:{salt:'鹽撒得到處都是。你發明了「鹹茶餅乾」。',water:'水潑上去，茶餅游泳了。',whisk:'茶筅？那是幾百年後的宋代道具。穿越時空被抓包！',powder:'茶末還沒做出來呢，你手上是空氣。',bowl:'拿著空碗等茶，肚子先叫了。',cake:'整塊茶餅丟下去？煮成「茶餅火鍋」。',ladle:'舀了一瓢……空氣。',mill:'碾子壓上去，什麼也沒發生，只有你的手很痠。',sieve:'篩子放上去，整塊東西卡住了。'}},
{k:'宋',t:'點茶',p:'茶末放碗裡，沖水打出泡沫。',who:'第二組',col:'#3b2a55',shelf:['whisk','spoon','cake','salt','zhan','kettle','mill','sieve','pot'],
 steps:[
 {tool:'mill',n:'碾茶',h:'茶餅敲碎了，下一步要變成粉。',mode:'rub',v:'mill',g:'在碾槽上左右來回推',ok:'碾成粉了。'},
 {tool:'sieve',n:'羅茶',h:'宋人要的粉非常細。',mode:'rub',v:'sieve',g:'左右搖一搖茶羅',ok:'細得像抹茶。'},
 {tool:'kettle',n:'候湯',h:'拿湯瓶燒水。水不能太嫩，也不能太老。',mode:'boil',from:0,req:2,v:'pot',g:'聽到像一串珠子冒泡時，提起湯瓶',ok:'水溫剛剛好。'},
 {tool:'zhan',n:'熁盞',h:'碗是冰的，泡沫會消得快。先準備碗，把它溫熱。',mode:'put',v:'zhan',ok:'黑盞用熱水溫熱了。'},
 {tool:'spoon',n:'放茶末',h:'舀一匙茶粉進碗。',mode:'put',v:'zhan',ok:'茶粉進碗了。',after:{fill:'powder'}},
 {tool:'kettle',n:'調膏',h:'先加一點點熱水。',mode:'rub',v:'zhan',g:'畫圈圈，把茶粉調成膏',ok:'變成濃濃的茶膏。',after:{fill:'paste'}},
 {tool:'whisk',n:'注湯擊拂',h:'邊加水，邊用力打！',mode:'rub',v:'zhan',g:'快速左右來回刷',need:2.2,ok:'雪白泡沫浮上來了！',after:{fill:'foam'}}],
 end:'宋代點茶：碾、羅、候湯、熁盞、調膏、擊拂。早期用茶匙打，北宋後期改用茶筅。',
 oops:{salt:'宋人的點茶不加鹽。評審皺眉了。',cake:'把整塊茶餅放進去，茶筅哭了。',whisk:'茶筅先上場，只打出一陣風。',spoon:'匙子是空的，舀了個寂寞。',pot:'這是明朝以後的茶壺。你穿越過頭了！',kettle:'熱水沖下去，什麼都還沒有，只得到一碗熱水。',zhan:'碗拿出來了，但現在還不需要。',mill:'碗裡放碾子？很重，很不好喝。',sieve:'篩子套在碗上，像一頂帽子。'}},
{k:'明清',t:'泡茶',p:'整片茶葉放壺裡，熱水一沖。',who:'第三組',col:'#1f5a4a',shelf:['leaf','pitcher','mill','water','cups','pot','whisk','salt','kettle'],
 steps:[
 {tool:'water',n:'燒水',h:'先把水燒開。',mode:'boil',from:0,req:3,v:'pot',ask:'water',g:'水大滾了，再按一次「水」提起來',ok:'水滾了。'},
 {tool:'pot',n:'請出茶壺',h:'今天的主角是哪一個器具？',mode:'put',v:'teapot',ok:'紫砂小壺登場。'},
 {tool:'kettle',n:'溫壺',h:'壺是冷的。',mode:'put',v:'teapot',ok:'熱水淋過，壺暖了。'},
 {tool:'leaf',n:'投茶',h:'明朝以後不磨粉了。',mode:'put',v:'teapot',ok:'整片茶葉放進壺。',after:{fill:'leaf'}},
 {tool:'kettle',n:'沖水浸泡',h:'沖熱水，然後看好時間。',mode:'wait',v:'teapot',ok:'時間抓得剛剛好！'},
 {tool:'pitcher',n:'出湯',h:'先倒進公道杯，濃淡才會一樣。',mode:'put',v:'pitcher',ok:'茶湯倒進茶海（公道杯）。'},
 {tool:'cups',n:'分杯',h:'請客人喝茶。',mode:'put',v:'cups',ok:'一人一小杯，先聞香再喝。'}],
 end:'明清泡茶：明太祖下令改貢散茶後，沖泡漸漸成為主流。我們今天泡茶就是這一路。',
 oops:{mill:'好好的茶葉被你碾碎了，壺嘴塞住了。',whisk:'拿茶筅打茶葉，葉子飛滿桌。',salt:'加鹽？客人問你是不是在煮湯。',leaf:'茶葉撒在桌上，現在是「茶葉沙拉」。',pot:'壺拿起來了，但時機不對。',cups:'空杯子乾杯，好有禮貌。',pitcher:'公道杯裡空空的，一點也不公道。',kettle:'熱水沖到桌面，全班大叫「燙燙燙」。',water:'水淋下去，做了一次大掃除。'}}];
const NAME={cake:'茶餅',mill:'茶碾',sieve:'茶羅',salt:'鹽',powder:'茶末',ladle:'水瓢',water:'水',bowl:'茶碗',zhan:'黑釉盞',kettle:'熱水瓶',spoon:'茶匙',whisk:'茶筅',pot:'茶壺',leaf:'散茶葉',cups:'小杯',pitcher:'公道杯'};
const tname=(E,id)=>id==='kettle'&&E.k==='宋'?'湯瓶':id==='cake'&&E.k==='唐'?'茶餅':NAME[id];
const STAGE=['還沒滾','一沸：魚眼泡','二沸：泡泡連成珠','三沸：大浪翻滾','水煮老了'];
const LEN=6;
// 場景 1000×560
function scene(v,s){
 const table='<path d="M0 430h1000v130H0z" fill="#b98a55" stroke="none"/><path d="M0 430h1000M0 470h1000" />';
 const fire='<g class="l5-fire"><path d="M430 470q10-50 40-62 2 28 22 34 4-30 24-44 2 30 26 40 14 8 10 32z" fill="#ffb03a"/><path d="M465 470q6-28 30-36 2 18 16 20 10-4 14-12 14 16 8 28z" fill="#ffe27a" stroke="none"/></g>';
 const brazier=fire+'<path d="M340 440h320l-30 90H370z" fill="#a8603f"/><path d="M320 420h360v26H320z" fill="#7d452c"/>';
 let b='';
 if(v==='stove')b=brazier+`<g class="l5-cake"><circle cx="500" cy="300" r="118" fill="${s.cake||'#6f7a3a'}"/><circle cx="500" cy="300" r="22" fill="#e9d9b0"/></g><path d="M600 230L930 60M608 350L950 100" stroke="#8a6a3a" stroke-width="16"/>`+(s.smoke?'<g class="l5-steam" stroke="#666" stroke-width="12"><path d="M430 170q-40-40 0-80t0-70M520 160q-40-40 0-80t0-70"/></g>':'');
 else if(v==='mill')b=`<path d="M120 380q380 210 760 0l-50 130H170z" fill="#a8743f"/><path d="M170 390q330 150 660 0" stroke-width="8"/><g class="l5-powder" style="opacity:${s.p||0}"><path d="M300 450q200 70 400 0-60 30-200 34t-200-34z" fill="#8a9a45" stroke="none"/></g><g class="l5-chunk" style="opacity:${1-(s.p||0)}" fill="#6f7a3a"><path d="M370 440l30-22 26 30zM480 466l28-30 30 30zM590 446l34-18 8 36z"/></g><g class="l5-wheel" transform="translate(${500+(s.x||0)} ${340+Math.abs(s.x||0)*-.12})"><circle r="125" fill="#d9c08a"/><circle r="90"/><circle r="18" fill="${K}"/><path d="M-220 0h440" stroke-width="30" stroke="#7d5a30"/></g>`;
 else if(v==='sieve')b=`<g transform="translate(${s.x||0} 0)"><path d="M280 180v80c0 90 440 90 440 0v-80" fill="#c9a46a"/><ellipse cx="500" cy="180" rx="220" ry="60" fill="#eadfc4"/><path d="M330 160l280 56M400 135l290 52M340 210l290-72M460 232l230-64" stroke-width="2"/></g><g class="l5-fall" stroke="#6f7a3a" stroke-width="8" stroke-dasharray="3 26" style="opacity:${s.p?1:0}"><path d="M420 350v100M470 360v100M530 355v100M580 345v100"/></g><path d="M300 500q200-${20+90*(s.p||0)} 400 0z" fill="#8a9a45"/>`;
 else if(v==='pot'){b=brazier+`<path d="M200 180q10 250 300 250t300-250z" fill="#57534e"/><ellipse cx="500" cy="180" rx="300" ry="80" fill="#46423e"/><ellipse cx="500" cy="186" rx="268" ry="62" fill="${s.dry?'#2c2a28':s.tea?'#a89b4a':'#a9d7dd'}"/><path d="M200 190q-60 0-50 60 30 0 50-30M800 190q60 0 50 60-30 0-50-30" fill="#57534e"/><g class="l5-bub" stroke="#fff" stroke-width="3"></g>${s.foam?'<g fill="#eef3d8" stroke="none"><ellipse cx="500" cy="190" rx="190" ry="38"/><circle cx="380" cy="175" r="30"/><circle cx="600" cy="200" r="34"/><circle cx="520" cy="160" r="26"/></g>':''}`}
 else if(v==='zhan'){const f=s.fill;b=`<path d="M190 210q40 190 200 270h220q160-80 200-270z" fill="#241a18"/><path d="M400 480h200l20 50H380z" fill="#8a6a4a"/><ellipse cx="500" cy="210" rx="310" ry="82" fill="#3b2a26"/><ellipse cx="500" cy="216" rx="276" ry="64" fill="#17100f"/>${f==='powder'?'<path d="M400 236q100-90 200 0-100 30-200 0z" fill="#8a9a45"/>':f==='paste'?'<ellipse cx="500" cy="232" rx="140" ry="34" fill="#657a2c"/>':f==='foam'?`<g fill="#f7f5e8" stroke="none"><ellipse cx="500" cy="212" rx="268" ry="58"/>${Array.from({length:26},(_,i)=>`<circle cx="${260+i*19}" cy="${200+((i*37)%30)}" r="${12+(i*7)%16}"/>`).join('')}</g>`:''}<path d="M260 280l40 100M380 310l20 130M620 310l-20 120M740 280l-50 110" stroke="#8a6a4a" stroke-width="5"/>${s.tool==='whisk'?`<g transform="translate(${500+(s.x||0)} 40)"><g transform="scale(2.6) translate(-50 -8)">${I.whisk}</g></g><g fill="#f7f5e8" stroke="none" style="opacity:${s.p||0}"><ellipse cx="500" cy="216" rx="${260*(s.p||0)}" ry="${52*(s.p||0)}"/></g>`:''}`}
 else if(v==='bowl')b=[220,500,780].map(x=>`<g transform="translate(${x-130} 190) scale(2.6)">${I.bowl}<ellipse cx="50" cy="40" rx="32" ry="6" fill="#b9b35a"/><ellipse cx="50" cy="39" rx="22" ry="4" fill="#eef3d8" stroke="none"/></g>`).join('');
 else if(v==='teapot')b=`<ellipse cx="500" cy="470" rx="300" ry="50" fill="#d9c9a0"/><g transform="translate(240 40) scale(5.2)" stroke-width="1.2">${I.pot}</g>${s.fill==='leaf'?'<g transform="translate(720 300) scale(1.4)">'+I.leaf+'</g><g transform="translate(150 330) scale(1.1) rotate(30)">'+I.leaf+'</g>':''}<g class="l5-steam" stroke="#fff" stroke-width="12" style="opacity:${s.steam?1:0}"><path d="M430 120q-40-40 0-60t0-50M540 110q-40-40 0-60t0-40"/></g>`;
 else if(v==='pitcher')b=`<g transform="translate(260 40) scale(4.8)" stroke-width="1.2">${I.pitcher}</g>`;
 else if(v==='cups')b=`<path d="M100 420h800v50H100z" fill="#8a5a30"/>`+[140,390,640].map(x=>`<g transform="translate(${x} 190) scale(2.3)"><path d="M10 40h80L76 100H24z" fill="#fff"/><ellipse cx="50" cy="40" rx="40" ry="9" fill="#d9a441"/><path d="M20 64q30 8 60 0" stroke="#4d7fa8"/></g><g class="l5-steam" stroke="#fff" stroke-width="9"><path d="M${x+115} 250q-30-30 0-55t0-55"/></g>`).join('');
 else b=`<g stroke-dasharray="14 14" stroke="#8a6a3a"><ellipse cx="500" cy="420" rx="280" ry="70"/></g>`;
 return svg('0 0 1000 560',table+b,'l5-sc')}
const act1={t:'穿越時空喝茶去',m:8,n:['分三組，一組一個時代。其他組當評審，猜下一步。','故意讓學生做錯一次：問他「為什麼不行？」','最後比較：唐用「煮」、宋用「打」、明清用「泡」。'],d(root){
 let el;const fresh=()=>{root.innerHTML='';el=document.createElement('div');el.className='l5-host';root.append(el)};
 let tid=[],raf=0;const clear=()=>{tid.forEach(clearInterval);tid=[];cancelAnimationFrame(raf)};const done=new Set;
 const menu=()=>{clear();fresh();el.innerHTML=`${H('穿越時空喝茶去','選一個時空，走進那時候的廚房')}<div class="l5-eras">${ERA.map((E,i)=>`<button class="l5-era" data-e="${i}" style="--c:${E.col}"><span>${E.who}${done.has(i)?'　✓ 完成':''}</span><b>${E.k}<br>${E.t}</b><i>${E.p}</i><div>${E.shelf.filter(x=>E.steps.some(s=>s.tool===x)).slice(0,3).map(ico).join('')}</div></button>`).join('')}</div>`;el.onclick=e=>{const b=e.target.closest('[data-e]');if(b)play(+b.dataset.e)}};
 function play(ei){clear();fresh();let timer;const E=ERA[ei];let k=0,miss=0,state={},busy=false,heat=null,armed=false,rub=0,meter=0,hint=false;
  el.innerHTML=`<div class="l5-top"><h1>${E.k}代${E.t}的廚房</h1><ol class="l5-steps">${E.steps.map((_,i)=>`<li>${i+1}</li>`).join('')}</ol><button class="bt l" data-a="back">換時空</button></div><div class="l5-kit"><div class="l5-stage" data-drop="t" data-clip></div><div class="l5-side"><p class="l5-q"></p><div class="l5-ctl"></div><p class="l5-say" aria-live="polite"></p></div></div><div class="l5-shelf">${E.shelf.map(id=>`<div class="l5-tool" data-drag="${id}" role="button" tabindex="0">${ico(id)}<b>${tname(E,id)}</b></div>`).join('')}</div>`;
  const S=$('.l5-stage',el),Q=$('.l5-q',el),C=$('.l5-ctl',el),SAY=$('.l5-say',el);
  let view='',vis={};
  const draw=()=>{S.innerHTML=scene(view,vis)+(heat?`<div class="l5-badge"></div>`:'')};
  const stageNow=()=>Math.min(4,Math.floor(heat.t));
  const bubbles=()=>{const g=$('.l5-bub',S),b=$('.l5-badge',S);if(!heat)return;const s=stageNow();if(b){b.textContent=STAGE[s];b.dataset.s=s}if(!g)return;const n=[0,14,34,60,40][s],r=[0,7,11,26,32][s];let h='';for(let i=0;i<n;i++){const a=Math.random()*6.283,q=s===2?.82+Math.random()*.14:Math.sqrt(Math.random())*.9;h+=`<circle cx="${500+Math.cos(a)*262*q}" cy="${186+Math.sin(a)*58*q}" r="${r*(.55+Math.random()*.6)}"/>`}g.innerHTML=h};
  tid.push(setInterval(()=>{if(!heat||busy)return;const st0=E.steps[k];if(!st0)return;if(!heat.hold&&heat.t<4){heat.t+=.25/LEN*1;if(st0.req<3&&heat.t>=st0.req+1.6||heat.t>=4.6){say(`錯過了！泡泡已經太大。換一鍋水，再看一次。`,'bad');heat.t=st0.from}if(st0.req===3&&heat.t>=4){say('水煮老了！換一鍋，重新看。','bad');heat.t=st0.from}}bubbles()},250));
  const say=(t,c)=>{SAY.textContent=(c==='bad'?'✗ ':c==='ok'?'✓ ':'')+t;SAY.className='l5-say '+(c||'')};
  const begin=()=>{const s=E.steps[k];busy=false;armed=false;rub=0;hint=false;$$('.l5-steps li',el).forEach((li,i)=>{li.className=i<k?'y':i===k?'now':'';li.textContent=i<k?E.steps[i].n:i+1});
   if(!s)return finish();Q.innerHTML=`<small>第 ${k+1} 步</small>${s.h}`;
   if(s.mode==='boil'){heat=heat&&s.hold?{t:s.from,hold:1}:{t:s.from,hold:s.hold};view='pot';vis={tea:k>0&&E.k==='唐'&&E.steps[k-1].tool==='powder'};draw();bubbles();C.innerHTML=(s.g?`<p class="l5-g">${s.g}</p>`:'<p class="l5-g">看準泡泡，把器具拖進來</p>')+'<button class="bt l" data-a="hint">看提示</button>'}
   else{heat=null;draw();C.innerHTML='<p class="l5-g">從下面架子拖一樣器具到桌上</p><button class="bt l" data-a="hint">看提示</button>'}
   bubbles()};
  const next=()=>{const s=E.steps[k];busy=true;heat=s.mode==='boil'?heat:null;Object.assign(vis,s.after||{});say(s.ok,'ok');C.innerHTML=`<button class="bt g" data-a="next">${k<E.steps.length-1?'下一步':'看成果'}</button>`;draw();if(heat)bubbles()};
  const oops=id=>{miss++;S.classList.remove('shake');void S.offsetWidth;S.classList.add('shake');say(E.oops[id]||'這個現在用不上。','bad');
   const o=document.createElement('div');o.className='l5-oops';o.innerHTML=svg('0 0 100 100','<circle cx="50" cy="50" r="40" fill="#ffe08a"/><path d="M30 36l12 8-12 8M70 36l-12 8 12 8M34 72q8-10 16 0t16 0"/><path d="M82 14q10 14 0 18t0-18z" fill="#9fd3e0"/>')+'<b>哎呀！</b>';S.append(o);setTimeout(()=>o.remove(),1600)};
  const use=id=>{if(busy||k>=E.steps.length)return;const s=E.steps[k];if(armed)return;
   if(id!==s.tool)return oops(id);
   if(s.mode==='boil'){const n=stageNow();if(n<s.req){miss++;return say(`太早了！現在是「${STAGE[n]}」。再等等。`,'bad')}if(n>s.req&&!s.hold){miss++;heat.t=s.from;return say('太晚了，水太老。換一鍋重來。','bad')}
     if(E.k==='唐'){vis.tea=['powder','ladle'].includes(id)&&k>=6;if(k===7)vis.foam=1}draw();heat.hold=1;return next()}
   if(s.mode==='put'){view=s.v;vis=Object.assign(view==='zhan'?{fill:vis.fill}:{},{});if(s.n==='溫壺')vis.steam=1;if(id==='water'&&s.v==='pot')vis={};return next()}
   armed=true;view=s.v;const keep=vis.fill;vis={fill:keep,tool:id,p:0,x:0};if(s.mode==='bake'){meter=0;draw();C.innerHTML=`<p class="l5-g">盯著顏色。到綠色區就夾起來！</p><div class="l5-meter"><em style="left:55%;width:25%"></em><i></i></div><button class="bt g" data-a="take">夾起來！</button>`;say('火上烤著……');
      clearInterval(timer);const t=timer=setInterval(()=>{if(!armed||E.steps[k]!==s){clearInterval(t);return}meter+=1.1;const m=$('.l5-meter i',C);if(m)m.style.left=Math.min(99,meter)+'%';const c=meter<30?'#6f7a3a':meter<55?'#8b8a3c':meter<82?'#a9843a':meter<92?'#6b4520':'#1d1611';vis.cake=c;vis.smoke=meter>82;const cc=$('.l5-cake circle',S);if(cc)cc.setAttribute('fill',c);if(meter>=100){clearInterval(t);armed=false;miss++;draw();say('燒焦了！變成黑炭餅。再拖一次茶餅。','bad');C.innerHTML=''}},100);tid.push(t)}
    else if(s.mode==='rub'){draw();C.innerHTML=`<p class="l5-g">手指在桌面上：${s.g}</p><div class="meter"><i style="width:0"></i></div>`;say('動手！')}
    else if(s.mode==='wait'){meter=0;vis.steam=1;draw();C.innerHTML=`<p class="l5-g">茶在壺裡泡著。顏色到綠色區就出湯！</p><div class="l5-meter"><em style="left:50%;width:22%"></em><i></i></div><button class="bt g" data-a="take">出湯！</button>`;say('（示意：時間加快了）');
      clearInterval(timer);const t=timer=setInterval(()=>{if(!armed||E.steps[k]!==s){clearInterval(t);return}meter=Math.min(100,meter+1);const m=$('.l5-meter i',C);if(m)m.style.left=Math.min(99,meter)+'%'},100);tid.push(t)}};
  const rubbed=(dx,x)=>{const s=E.steps[k];rub+=Math.abs(dx);const need=S.clientWidth*4*(s.need||1),p=Math.min(1,rub/need);vis.p=p;vis.x=Math.max(-240,Math.min(240,x));const m=$('.meter i',C);if(m)m.style.width=p*100+'%';draw();if(p>=1){armed=false;vis.x=0;vis.tool='';if(s.v==='mill')vis.p=1;next()}};
  const finish=()=>{heat=null;done.add(ei);const ph=PIC.wares?.[['tang','song','ming'][ei]];if(ph)S.innerHTML=`<img class="l5-real" src="${pic(ph.img)}" alt="${ph.c}"><p class="l5-rcap">故宮藏品　${ph.c}</p>`;Q.innerHTML=`完成！<small>做錯 ${miss} 次　${miss?miss<3?'見習茶師':'廚房大冒險家':'一次過關，大師級！'}</small>`;C.innerHTML='<button class="bt g" data-a="back">換下一個時空</button>';say(E.end);SAY.classList.add('end')};
  let lx=null,pid=null,ly=0;
  S.onpointerdown=e=>{if(!armed||E.steps[k].mode!=='rub')return;pid=e.pointerId;lx=e.clientX;ly=e.clientY;try{S.setPointerCapture(pid)}catch{}};
  S.onpointermove=e=>{if(e.pointerId!==pid||lx==null||!armed)return;const r=S.getBoundingClientRect(),dx=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;rubbed(dx,(e.clientX-r.left)/r.width*1000-500)};
  S.onpointerup=S.onpointercancel=()=>{lx=null;pid=null};
  const shelf=$('.l5-shelf',el);
  dragger(el,{drop:(v,t)=>{if(t==='t')use(v)},tap:b=>{if(b.dataset.drag)use(b.dataset.drag)}});
  el.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;if(a==='back')return menu();if(a==='hint'){hint=true;say('提示：'+E.steps[k].n+'，用「'+tname(E,E.steps[k].tool)+'」')}if(a==='next'){k++;say('');begin()}if(a==='take'){const s=E.steps[k];if(!armed)return;const lo=s.mode==='bake'?55:50,hi=s.mode==='bake'?82:74;
     if(meter<lo){miss++;say(s.mode==='bake'?'還沒烤好，裡面還是軟的。再等一下。':'太早了！淡得像白開水。再等一下。','bad')}else if(meter>hi){miss++;armed=false;draw();C.innerHTML='';say(s.mode==='bake'?'烤過頭，焦味好重！再拖一次茶餅。':'泡太久，苦到皺眉！再沖一次。','bad')}else{armed=false;vis.smoke=0;next()}}};
  view='';draw();begin()}
 menu();return clear}};
// ───── 2 點茶大賽 ─────
function bowlCanvas(cv,white){const g=cv.getContext('2d');let S=0;const P=Array.from({length:900},()=>({a:Math.random()*6.283,q:Math.sqrt(Math.random()),r:Math.random(),o:Math.random()}));
 return{fit(){const d=Math.min(2,devicePixelRatio||1),r=cv.getBoundingClientRect();S=Math.round(Math.min(r.width,r.height)*d);cv.width=cv.height=S},
 draw(f,w,stir,art,white2){const c=S/2,R=c*.94,wh=white2??white;g.clearRect(0,0,S,S);
  g.beginPath();g.arc(c,c,R,0,6.29);g.fillStyle=wh?'#e9e6dc':'#1d1412';g.fill();g.lineWidth=S*.02;g.strokeStyle=wh?'#bdb6a4':'#8a6a4a';g.stroke();
  for(let i=0;i<60;i++){const a=i/60*6.283;g.beginPath();g.moveTo(c+Math.cos(a)*R*.86,c+Math.sin(a)*R*.86);g.lineTo(c+Math.cos(a)*R*.97,c+Math.sin(a)*R*.97);g.strokeStyle=wh?'rgba(140,130,110,.25)':'rgba(170,125,80,.35)';g.lineWidth=S*.006;g.stroke()}
  const T=R*.84;g.beginPath();g.arc(c,c,T,0,6.29);g.fillStyle=wh?'#d5d9a8':'#57611f';g.fill();
  if(f>.01){const mix=(a,b)=>a.map((v,i)=>Math.round(v+(b[i]-v)*w)),col=mix([176,184,104],[252,251,243]);const rad=T*Math.min(1,.25+f*1.1);
   g.beginPath();g.arc(c,c,rad,0,6.29);g.fillStyle=`rgba(${col},${Math.min(1,f*1.25)})`;g.fill();
   const n=Math.round(P.length*f);for(let i=0;i<n;i++){const p=P[i],a=p.a+(stir||0)*(1-p.q*.5),x=c+Math.cos(a)*p.q*rad*.97,y=c+Math.sin(a)*p.q*rad*.97,s=S*(.004+(1-w)*.022*p.r+.006*p.o);g.beginPath();g.arc(x,y,s,0,6.29);g.fillStyle=`rgba(255,255,250,${.25+w*.5*p.o})`;g.fill();g.lineWidth=S*.0022;g.strokeStyle=`rgba(90,100,40,${.45*(1-w*.8)})`;g.stroke()}
   if(f<.45){g.beginPath();g.arc(c,c,T*.985,0,6.29);g.strokeStyle=`rgba(190,200,120,${.9})`;g.lineWidth=S*.014;g.setLineDash([S*.03,S*.012]);g.stroke();g.setLineDash([])}}
  art?.(g,S)},get S(){return S}}}
const act2={t:'點茶大賽',m:7,n:['兩組各派一位「茶師」，左右同時比。時間到一起停手。','先問：手要怎麼動，泡沫才會又白又細？讓學生試。','結果看「誰的水痕先露出來」。這就是宋人鬥茶的判法。','黑盞是為了看白沫。可以按「換白碗看看」對照。','蔡襄《茶錄》寫用茶匙擊打，北宋後期才改用茶筅。'],d(el){
 let raf=0,last=0,mode='ready',left=0,dur=30,obs=0,white=false,L;
 el.innerHTML=`${H('點茶大賽','手指當茶筅，在黑盞裡快速來回刷。誰的泡沫又白又持久？')}<div class="l5-duel">${[0,1].map(i=>`<div class="l5-side2"><b>${i?'右':'左'}隊</b><div class="l5-cv"><canvas data-p="${i}" aria-label="${i?'右':'左'}隊茶盞"></canvas></div><div class="meter"><i></i></div><p class="l5-st"></p></div>`).join('')}<div class="l5-mid"><div class="l5-time">30</div><button class="bt g" data-a="go">開始擊拂</button><button class="bt l" data-a="dur">時間 30 秒</button><button class="bt l" data-a="white">換白碗看看</button><p class="l5-info">刷得快、刷得久，泡沫就濃。停手後泡沫會慢慢消。</p>${PIC.wares?`<figure class="l5-fg"><img src="${pic(PIC.wares.song.img)}" alt="建窯兔毫盞"><figcaption>真的宋代兔毫盞</figcaption></figure>`:''}</div></div>`;
 const cv=$$('canvas',el),B=cv.map(c=>bowlCanvas(c)),T=$('.l5-time',el),info=$('.l5-info',el);
 const mk=()=>({f:0,w:0,stir:0,sp:0,best:0,mark:0});L=[mk(),mk()];
 const P=new Map;
 cv.forEach((c,i)=>{c.onpointerdown=e=>{if(mode!=='play')return;try{c.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,{i,x:e.clientX,y:e.clientY,t:e.timeStamp,dx:0})};
  c.onpointermove=e=>{const p=P.get(e.pointerId);if(!p||mode!=='play')return;const dx=e.clientX-p.x,dy=e.clientY-p.y,d=Math.hypot(dx,dy),w=c.clientWidth,q=L[p.i],dt=Math.max(8,e.timeStamp-p.t);p.x=e.clientX;p.y=e.clientY;p.t=e.timeStamp;if(!d||d>w)return;const v=d/w/dt*1000;q.sp=q.sp*.8+v*.2;const rev=dx*p.dx<0?1.25:1;if(Math.abs(dx)>2)p.dx=dx;
   q.f=Math.min(1,q.f+d/w*.028*rev*Math.min(1.4,.4+q.sp/2.5));if(q.sp>1.6)q.w=Math.min(1,q.w+d/w*.016*rev);q.stir+=dx/w*.6};
  c.onpointerup=c.onpointercancel=e=>P.delete(e.pointerId)});
 const status=(q)=>q.f<.15?'稀稀的':q.f<.45?'起泡了':q.f<.75?(q.w>.5?'又細又白！':'很多泡，再快一點'):q.w>.7?'雪白厚實！':'很濃！';
 const paint=()=>L.forEach((q,i)=>{B[i].draw(q.f,q.w,q.stir,null,white);const s=cv[i].closest('.l5-side2');$('.meter i',s).style.width=(q.f*55+q.w*45)+'%';const p=$('.l5-st',s);p.textContent=q.win?`✓ 咬盞最久（第 ${q.mark} 秒才露水痕），獲勝！`:mode==='watch'||mode==='end'?(q.mark?`✗ 第 ${q.mark} 秒露出水痕`:'泡沫還撐著……'):status(q)});
 const end=()=>{mode='end';const [a,b]=L;const w=a.mark===b.mark?-1:a.mark>b.mark?0:1;const s=$$('.l5-side2',el);if(w>=0){s[w].classList.add('win');L[w].win=1}T.textContent=w<0?'平手':(w?'右':'左')+'隊勝';info.textContent='泡沫緊緊貼住碗邊，叫「咬盞」。水痕先出現的人輸。';$('[data-a=go]',el).textContent='再比一次'};
 const loop=t=>{const dt=Math.min(.1,(t-last)/1000||0);last=t;
  if(mode==='play'){left-=dt;T.textContent=Math.max(0,Math.ceil(left));L.forEach(q=>{q.f=Math.max(0,q.f-dt*(.022-.014*q.w)*(q.f>.05));q.sp*=.96;q.stir*=.97});if(left<=0){mode='watch';obs=0;P.clear();info.textContent='停手！盯著碗邊，看誰的水痕先出現。（示意：時間加快）';L.forEach(q=>q.q=q.f*.55+q.w*.45)}}
  else if(mode==='watch'){obs+=dt;L.forEach(q=>{if(q.mark)return void(q.f=Math.max(.12,q.f-dt*.03));const need=1+q.q*10;q.f=Math.max(0,q.f-dt*(q.q?q.f/need*.35:.1));if(obs>=need){q.mark=Math.max(1,Math.round(need*10));q.f=Math.min(q.f,.4)}});if(L.every(q=>q.mark))end();T.textContent=Math.round(obs*10)+' 秒'}
  paint();raf=requestAnimationFrame(loop)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='go'){L=[mk(),mk()];left=dur;mode='play';$$('.l5-side2',el).forEach(s=>s.classList.remove('win'));b.textContent='重新開始';info.textContent='刷！快速左右來回，兩隊同時。'}else if(a==='dur'){dur=dur===30?60:30;b.textContent=`時間 ${dur} 秒`;if(mode!=='play')T.textContent=dur}else if(a==='white'){white=!white;b.textContent=white?'換回黑盞':'換白碗看看';info.textContent=white?'白沫在白碗裡，看不清楚了吧？':'黑盞讓白沫超級明顯，所以鬥茶愛用黑盞。'}};
 const rz=()=>B.forEach(b=>b.fit());rz();addEventListener('resize',rz);raf=requestAnimationFrame(loop);
 return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rz)}}};
// ───── 4 茶葉變色龍 ─────
const TEA=[
 {to:4,n:'綠茶',f:'不發酵',ex:'龍井、三峽碧螺春',ar:['青草','海苔','板栗'],note:'摘下來很快加熱，讓葉子停止變化，所以保持綠色。'},
 {to:17,n:'文山包種茶',f:'輕發酵（約 8～15%）',ex:'臺北坪林一帶',ar:['蘭花','清香','嫩葉'],note:'做成條狀，花香清清的。'},
 {to:44,n:'凍頂烏龍茶',f:'部分發酵（約 20～30%）',ex:'南投鹿谷',ar:['熟果','焙火香','甘甜'],note:'揉成半球形，常再烘焙，喝起來回甘。'},
 {to:74,n:'東方美人茶',f:'重發酵（約 60%）',ex:'新竹、苗栗一帶',ar:['蜂蜜','熟果','花蜜'],note:'小綠葉蟬咬過的嫩芽，反而做出蜜香。'},
 {to:100,n:'紅茶',f:'全發酵（約 80% 以上）',ex:'南投日月潭',ar:['麥芽','焦糖','熟果'],note:'讓葉子充分氧化，葉子和茶湯都轉紅。'}];
const GUEST=[{q:'阿嬤喜歡清清的花香，不要太濃。',i:1},{q:'客人說：「我想喝蜂蜜一樣的果香茶。」',i:3},{q:'同學想看最紅的茶湯，要加牛奶做奶茶。',i:4},{q:'老師想喝「像剛摘下來」的青綠味道。',i:0},{q:'叔叔喜歡焙火香，喝完喉嚨甘甘的。',i:2}];
const mixc=(stops,v)=>{let i=0;while(i<stops.length-2&&v>stops[i+1][0])i++;const [a,x]=stops[i],[b,y]=stops[i+1],t=Math.max(0,Math.min(1,(v-a)/(b-a)));return '#'+[0,2,4].map(k=>Math.round(parseInt(x.substr(k,2),16)*(1-t)+parseInt(y.substr(k,2),16)*t).toString(16).padStart(2,'0')).join('')};
const LEAF=[[0,'4f8a32'],[12,'5f8f34'],[28,'7a8a36'],[60,'a5672c'],[100,'6b2a1c']],LIQ=[[0,'d6e58a'],[12,'e6e27a'],[28,'eec04a'],[60,'e08a2c'],[100,'a8321a']];
const teaOf=v=>TEA.findIndex(t=>v<=t.to);
const act4={t:'茶葉變色龍',m:5,n:['先讓學生拖滑桿，看葉子、茶湯怎麼變。','「發酵」其實主要是葉子裡的成分氧化，像切開的蘋果變色。','出題時請一組上台，其他組舉手表決。'],d(el){let v=0,q=null,qs=shuf(GUEST),got=0;
 el.innerHTML=`${H('茶葉變色龍','同一棵茶樹的葉子，只是「發酵」程度不同')}<div class="l5-tea"><div class="l5-fig">${svg('0 0 500 460','<g class="lf"><path d="M70 390C20 200 190 60 440 50 450 260 320 420 70 390z"/><path d="M70 390Q230 270 390 110M150 330l-30-90M220 270l-10-100M290 208l10-90M170 315l100 25M250 243l120 15M320 176l90 5" stroke="#f3eecb" stroke-width="5"/></g>','l5-leaf')}${svg('0 0 500 460','<ellipse cx="250" cy="420" rx="200" ry="30" fill="#cfd9d4"/><path d="M60 150h380q-20 210-130 260H190Q80 360 60 150z" fill="#fff"/><ellipse cx="250" cy="150" rx="190" ry="46" fill="#fff"/><ellipse class="liq" cx="250" cy="154" rx="168" ry="36"/><path d="M70 220q180 60 360 0" stroke="#4d7fa8" stroke-width="6"/><g stroke="#fff" stroke-width="10" class="l5-steam"><path d="M200 90q-30-30 0-50t0-40M300 90q-30-30 0-50t0-40"/></g>','l5-cup')}</div><div class="l5-card card"><p class="l5-pct"></p><h2></h2><div class="l5-arom"></div><p class="l5-ex"></p><p class="l5-note"></p></div></div><div class="l5-sl"><span>不發酵</span><input type="range" min="0" max="100" value="0" aria-label="發酵程度"><span>全發酵</span></div><div class="row l5-ask"></div>`;
 const R=$('input',el),ask=$('.l5-ask',el),card=$('.l5-card',el);
 const paint=()=>{const i=teaOf(v),t=TEA[i];$('.lf path',el).setAttribute('fill',mixc(LEAF,v));$('.liq',el).setAttribute('fill',mixc(LIQ,v));
  const hide=q!=null&&!q.done;card.classList.toggle('hide',hide);$('.l5-pct',el).textContent=`發酵約 ${v}%`;$('h2',card).textContent=hide?'？？？':t.n;$('.l5-arom',el).innerHTML=hide?'<span>看葉子、看茶湯，猜猜看</span>':t.ar.map(a=>`<span>${a}</span>`).join('');$('.l5-ex',el).textContent=hide?'':`${t.f}・${t.ex}`;$('.l5-note',el).textContent=hide?'':t.note};
 const foot=m=>{ask.innerHTML=q==null?'<button class="bt g" data-a="q">客人上門了！</button>':q.done?`<p class="say">${m}</p><button class="bt g" data-a="q">下一位客人</button><button class="bt l" data-a="free">自由玩</button>`:`<p class="say">${q.q}<br><small>${m||'把滑桿調到適合的位置'}</small></p><button class="bt g" data-a="ok">上茶！</button>`};
 R.oninput=()=>{v=+R.value;paint()};
 el.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;if(a==='q'){if(!qs.length)qs=shuf(GUEST);q={...qs.pop(),done:false};v=0;R.value=0;foot('')}else if(a==='free'){q=null;foot()}else if(a==='ok'){const i=teaOf(v);if(i===q.i){q.done=true;got++;foot(`✓ 客人笑了！是${TEA[i].n}。（已招待 ${got} 位）`)}else{card.classList.remove('shake');void card.offsetWidth;card.classList.add('shake');foot(`✗ 客人皺眉：「${i<q.i?'太青了，再多發酵一點':'太熟了，發酵少一點'}。」`)}}paint()};
 paint();foot()}};
// ───── 5 布置一席茶 ─────
const SEAT={中國:{tip:'蓋碗或茶壺配掛軸與香，像文人書房。',core:[['gaiwan','pot'],['cups','gaiwan']],bg:'#7a2e22'},日本:{tip:'茶碗、茶筅、一軸一花，越少越好。',core:[['chawan'],['whisk']],bg:'#6d6a4a'},臺灣:{tip:'小壺、公道杯、小杯，大家圍著聊天。',core:[['pot'],['pitcher'],['cups']],bg:'#2e5a63'}};
const WARE={pot:'茶壺',gaiwan:'蓋碗',pitcher:'茶海',cups:'小杯',chawan:'茶碗',whisk:'茶筅',stove:'風爐',flower:'花',scroll:'掛軸',incense:'香',sweet:'茶點'};
const CARD=[['剛考完試的同學','夏天'],['很久沒見的阿公','冬天'],['第一次來臺灣的外國朋友','春天'],['喜歡安靜的老師','秋天'],['吵吵鬧鬧的表弟妹','夏天'],['剛搬來的鄰居','春天'],['想寫詩的朋友','秋天'],['感冒剛好的媽媽','冬天']];
const SEASON={春天:'#f3a9b6',夏天:'#f7f7ff',秋天:'#e8a62c',冬天:'#d94a4a'};
const act5={t:'布置一席茶',m:7,n:['每組抽一張客人卡，決定中國、日本或臺灣席面。','拖器具到茶席上；點一下桌上的器具可以收回去。','完成後按「拍照展示」，請組員用一句話說主題。','沒有標準答案，點評只是參考。'],d(root){
 let kind='臺灣',card=shuf(CARD)[0],items=[],el;
 root.innerHTML='';el=document.createElement('div');el.className='l5-host';root.append(el);
 el.innerHTML=`<div class="l5-top"><h1>布置一席茶</h1><p class="l5-card5"></p><button class="bt l" data-a="card">換一張卡</button></div><div class="l5-seatrow">${Object.keys(SEAT).map(k=>`<button class="bt l" data-k="${k}">${k}席</button>`).join('')}<p class="l5-tip"></p></div><div class="l5-table" data-drop="t" data-clip></div><div class="l5-shelf s">${Object.keys(WARE).map(id=>`<div class="l5-tool" data-drag="${id}" role="button" tabindex="0">${ico(id)}<b>${WARE[id]}</b></div>`).join('')}</div><div class="row"><p class="say l5-com"></p><button class="bt l" data-a="clr">收拾桌面</button><button class="bt g" data-a="judge">品評一下</button><button class="bt g" data-a="snap">拍照展示</button></div>`;
 const Tb=$('.l5-table',el),com=$('.l5-com',el);
 const flowerIco=()=>ico('flower').replace('fill="#f3a9b6"',`fill="${SEASON[card[1]]}"`);
 const paint=()=>{Tb.style.setProperty('--mat',SEAT[kind].bg);Tb.innerHTML=`<div class="l5-wallz"></div><div class="l5-mat"></div>${items.map((it,i)=>`<button class="l5-it ${it.id}" data-i="${i}" style="left:${it.x}%;top:${it.y}%" aria-label="收回${WARE[it.id]}">${it.id==='flower'?flowerIco():ico(it.id)}</button>`).join('')}${items.length?'':'<p class="l5-empty">把器具拖到這裡<br>上面是牆（掛軸），下面是桌子</p>'}`;
  $('.l5-card5',el).innerHTML=`客人：<b>${card[0]}</b>　季節：<b>${card[1]}</b>`;$('.l5-tip',el).textContent=SEAT[kind].tip;$$('[data-k]',el).forEach(b=>b.classList.toggle('on',b.dataset.k===kind))};
 let px=50,py=65;
 const add=(id,x,y)=>{if(items.length>=14)return;if(x==null){const n=items.length;x=id==='scroll'?50:20+(n%5)*15;y=id==='scroll'?18:58+Math.floor(n/5)*16}y=id==='scroll'?Math.min(y,22):Math.max(48,y);items.push({id,x:Math.max(7,Math.min(93,x)),y:Math.min(84,y)});com.textContent='';paint()};
 el.addEventListener('pointerup',e=>{const r=Tb.getBoundingClientRect();px=(e.clientX-r.left)/r.width*100;py=(e.clientY-r.top)/r.height*100},true);
 dragger(el,{drop:(v,t)=>{if(t==='t')add(v,px,py)},tap:b=>{if(b.dataset.drag)add(b.dataset.drag)}});
 const judge=()=>{if(!items.length)return'桌上空空的。先放一件吧。';const has=i=>items.some(x=>x.id===i),at=i=>items.find(x=>x.id===i),n=items.length,out=[];
  const miss=SEAT[kind].core.filter(g=>!g.some(has));
  if(miss.length)out.push(`${kind}席還少了${miss.map(g=>WARE[g[0]]).join('、')}。`);else out.push(`✓ ${kind}席的主角都到齊了。`);
  if(kind==='日本'&&(has('gaiwan')||has('pitcher')))out.push('日本抹茶席用茶碗，蓋碗和茶海先收起來。');
  if(kind!=='日本'&&has('whisk'))out.push('茶筅是打抹茶用的，泡茶用不到。');
  if(n>9)out.push('東西太多了，留一點空白，眼睛才能休息。');else if(n>=4&&n<=7)out.push('✓ 留白剛剛好。');
  const a=at('pot')||at('gaiwan'),c=at('cups');if(a&&c){const d=Math.hypot(a.x-c.x,(a.y-c.y)*.5);out.push(d>40?'壺和杯離太遠，倒茶手會很痠。':d<9?'壺和杯擠在一起了，分開一點。':'✓ 倒茶的動線很順。')}
  if(has('flower')&&has('incense')&&Math.abs(at('flower').x-at('incense').x)<16)out.push('香離花太近，花香會被蓋掉。');
  else if(!has('flower')&&!has('scroll'))out.push(`加一朵${card[1]}的花，客人就知道主題了。`);else if(has('flower'))out.push(`✓ 這朵花有${card[1]}的感覺。`);
  return out.slice(0,3).join(' ')};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.k){kind=d.k;com.textContent='';paint()}else if(d.i!=null){items.splice(+d.i,1);paint()}else if(d.a==='card'){card=shuf(CARD.filter(c=>c!==card))[0];com.textContent='';paint()}else if(d.a==='clr'){items=[];com.textContent='';paint()}else if(d.a==='judge')com.textContent=judge();else if(d.a==='snap'){if(!items.length)return void(com.textContent='先擺幾樣東西再拍。');
   const o=document.createElement('button');o.className='l5-snap';o.dataset.a='close';o.innerHTML=`<div class="l5-photo" data-clip><div class="l5-table" style="--mat:${SEAT[kind].bg}">${Tb.innerHTML}</div><h2>${card[1]}・${kind}席</h2><p>招待：${card[0]}</p><p class="l5-pj">${judge()}</p></div><span>點一下關閉</span><i></i>`;el.append(o)}else if(d.a==='close')b.remove()};
 paint()}};
// ───── 7 泡沫上作畫 ─────
const WORDS=['魚','山','月亮','鳥','花','雲','船','葉子','房子','傘','貓','太陽','蝴蝶','樹'];
const act7=x1({t:'泡沫上作畫',m:5,n:['宋人能在茶沫上畫出圖案，叫「茶百戲」或「分茶」。','一人看題目畫，全班猜。圖案約 20 秒會散掉。','和今天的咖啡拉花比一比。'],d(el){let raf=0,strokes=[],word='',last=null,pid=null,keep=20;
 el.innerHTML=`${H('泡沫上作畫','茶百戲：用手指在茶沫上作畫。圖案會慢慢消失，快猜！')}<div class="l5-art"><div class="l5-cv"><canvas aria-label="茶沫畫布"></canvas></div><div class="col l5-artside"><button class="bt g" data-a="word">抽題目（只給畫的人看）</button><p class="l5-word">自由畫</p><button class="bt" data-a="ans">公布答案</button><button class="bt l" data-a="clr">重新打一碗</button><div class="meter"><i></i></div><p class="l5-left">圖案還在的時間</p><p class="l5-fact">宋代陶穀《清異錄》記載：有人注湯時，能讓茶沫出現禽獸蟲魚花草的圖樣，一下子就散掉。</p></div></div>`;
 const cv=$('canvas',el),B=bowlCanvas(cv),W=$('.l5-word',el),bar=$('.meter i',el);let t0=0,shown=true;
 const art=(g,S)=>{const now=performance.now();strokes=strokes.filter(p=>now-p.t<keep*1000);g.lineCap='round';for(let i=1;i<strokes.length;i++){const a=strokes[i-1],b=strokes[i];if(!b.c)continue;const k=(now-b.t)/(keep*1000),o=Math.max(0,1-k*k);g.strokeStyle=`rgba(96,104,34,${.9*o})`;g.lineWidth=S*(.016+k*.03);g.beginPath();const w=Math.sin(b.t/300+i)*S*.015*k;g.moveTo(a.x*S+w,a.y*S);g.lineTo(b.x*S+w,b.y*S+w);g.stroke()}};
 const loop=()=>{B.draw(.95,.9,0,art,false);const f=strokes.length?Math.max(0,1-(performance.now()-strokes[strokes.length-1].t)/(keep*1000)):0;bar.style.width=f*100+'%';raf=requestAnimationFrame(loop)};
 const pt=(e,c)=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(Math.hypot(x-.5,y-.5)>.38)return false;strokes.push({x,y,t:performance.now(),c});if(strokes.length>1500)strokes.shift();return true};
 cv.onpointerdown=e=>{pid=e.pointerId;try{cv.setPointerCapture(pid)}catch{}last=pt(e,false)};cv.onpointermove=e=>{if(e.pointerId===pid)last=pt(e,last)};cv.onpointerup=cv.onpointercancel=()=>{pid=null};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;if(a==='word'){word=shuf(WORDS.filter(w=>w!==word))[0];strokes=[];W.textContent=word;shown=true;b.textContent='蓋起來，開始畫';b.dataset.a='hide'}else if(a==='hide'){W.textContent='大家猜！';b.textContent='抽題目（只給畫的人看）';b.dataset.a='word'}else if(a==='ans'){W.textContent=word?`答案：${word}`:'還沒抽題目'}else if(a==='clr'){strokes=[]}};
 const rz=()=>B.fit();rz();addEventListener('resize',rz);loop();return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rz)}}});
// ───── 8 一字之差 ─────
const XY=(lo,la)=>[((lo+19)*6.1).toFixed(0),((66-la)*7.4).toFixed(0)];
const poly=a=>'M'+a.trim().split(' ').map(p=>XY(...p.split(',').map(Number)).join(' ')).join('L')+'Z';
const LAND=[
'-9,37 -9,43 -2,43.5 -4.5,48.5 2,51 8,54 8,57 11,58 12,55.5 19,54.5 24,59.5 30,60 22,60.5 22,65 40,66 150,66 143,59 135,55 141,53 140,48 130,42 129,35 126,35 125,39.5 121,40 118,39 122,37 119,35 122,31 120,26 114,22 110,21 106,20 109,13 105,9 101,13 99,9 103.5,1.5 98,8 98,16 94,16 90,22 87,21 80,15 80,8 77,8 73,17 72,21 67,25 57,25.5 50,30 48,30 51,25 56,26 60,22 55,17 44,12.5 39,21 35,28 33,29 35,33 36,37 27,37 26,41 23,40 23,36.5 19,42 13.5,45.5 14,42 18,40 16,38 10,44 3,43 0,39 -5,36',
'-6,36 -10,30 -17,21 -17,15 -8,4.5 9,4 9,0 12,-6 40,-6 41,-2 51,11 44,11 38,18 33,29 32,31 20,32 11,37 -2,35',
'-5,50 1,51 2,53 -2,56 -3,58.5 -6,58 -3,54 -5,52','130,31 132,34 136,33.5 140,35 141,41 140,41 137,37 133,35.5 130,34','140,42 145,43 142,45','95,5.5 106,-6 104,-6 95,3','105,-6 115,-7 114,-8.5 105,-7','109,1 117,7 119,1 116,-4 110,-3','120,18 122,18 124,13 121,14'].map(poly).join('');
const CITY=[
 {n:'日本',lo:139,la:36,w:'ちゃ cha',k:0,r:[[113,34],[128,37],[139,36]]},
 {n:'印度',lo:77,la:26,w:'chai',k:0,r:[[108,34],[88,42],[66,38],[77,26]]},
 {n:'伊朗（波斯）',lo:52,la:34,w:'chāy',k:0,r:[[108,34],[88,42],[67,40],[52,34]]},
 {n:'俄羅斯',lo:40,la:57,w:'чай chai',k:0,r:[[108,34],[105,48],[75,55],[40,57]]},
 {n:'土耳其',lo:33,la:40,w:'çay',k:0,r:[[108,34],[88,42],[55,37],[33,40]]},
 {n:'葡萄牙',dx:22,dy:36,lo:-8,la:40,w:'chá',k:0,sea:1,trap:1,r:[[113,22],[104,1],[80,3],[45,8],[18,-5],[-18,10],[-8,40]]},
 {n:'荷蘭',dx:42,dy:-22,lo:5,la:53,w:'thee',k:1,sea:1,r:[[118,24],[108,-5],[75,0],[40,-5],[10,-5],[-17,15],[-11,45],[5,53]]},
 {n:'英國',dx:-38,dy:-20,lo:-1,la:53,w:'tea',k:1,sea:1,r:[[118,24],[108,-5],[75,-2],[40,-5],[10,-5],[-18,17],[-10,48],[-1,53]]},
 {n:'法國',dx:-4,dy:46,lo:2,la:47,w:'thé',k:1,sea:1,r:[[118,24],[108,-5],[75,0],[10,-5],[-18,17],[-9,47],[2,47]]},
 {n:'德國',dx:52,dy:14,lo:11,la:51,w:'Tee',k:1,sea:1,r:[[118,24],[108,-5],[75,0],[10,-5],[-17,15],[-7,49],[5,53],[11,51]]}];
const route=pts=>{const p=pts.map(([a,b])=>XY(a,b).map(Number));let d=`M${p[0]}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],c=p[i+1];d+=c?` Q${b} ${(b[0]+c[0])/2},${(b[1]+c[1])/2}`:` L${b}`}return d};
const act8=x1({t:'一字之差',m:4,n:['先問：台語的「茶」怎麼唸？和英文 tea 像不像？','每個國家先猜 cha 還是 te，再點開看路線。','陸路多半是 cha，荷蘭人走海路從閩南帶走 te。葡萄牙是有趣的例外。'],d(el){const got={};let cur=null;
 el.innerHTML=`${H('一字之差：cha 還是 tea？','點一個地方，先猜他們怎麼叫「茶」')}<div class="l5-mapw"><div class="l5-map" data-clip></div><div class="col l5-mapside"><p class="l5-mq">點地圖上的一個點</p><div class="row l5-guess"></div><p class="l5-mr"></p><p class="l5-legend"><i class="a"></i>cha 系　<i class="b"></i>te 系<br>實線陸路、虛線海路（示意）</p></div></div>`;
 const M=$('.l5-map',el),mq=$('.l5-mq',el),G=$('.l5-guess',el),mr=$('.l5-mr',el);
 const col=k=>k?'#1f7a9a':'#b4521f';
 const draw=anim=>{const [ox,oy]=XY(113,34),[fx,fy]=XY(118,24.5);
  M.innerHTML=`<svg viewBox="0 0 1000 540" preserveAspectRatio="xMidYMid meet"><rect width="1000" height="540" fill="#cfe3e6"/><path d="${LAND}" fill="#efe4c4" stroke="#a48f60" stroke-width="2" stroke-linejoin="round"/>${Object.keys(got).map(i=>{const c=CITY[i];return `<path d="${route(c.r)}" pathLength="1" class="l5-rt ${c.sea?'sea':''} ${anim===+i?'go':''}" stroke="${col(c.k)}"/>`}).join('')}<circle cx="${ox}" cy="${oy}" r="24" fill="#4b5320" stroke="#fff" stroke-width="4"/><text x="${ox}" y="${+oy+8}" class="src">茶</text><text x="${+fx+12}" y="${+fy+22}" class="lb">閩南 tê</text><text x="${+ox-6}" y="${+oy-32}" class="lb">北方 chá</text>${CITY.map((c,i)=>{const [x,y]=XY(c.lo,c.la),g=got[i]!=null;return `<g class="pin ${cur===i?'on':''}" data-i="${i}"><circle cx="${x}" cy="${y}" r="30" fill="transparent" stroke="none"/><circle cx="${x}" cy="${y}" r="16" fill="${g?col(c.k):'#fff'}" stroke="${g?'#fff':'#4b5320'}" stroke-width="4"/>${g?`<text x="${+x+(c.dx||0)}" y="${+y+(c.dy??-22)}" class="w" fill="${col(c.k)}">${c.w.split(' ').pop()}</text>`:`<text x="${x}" y="${+y+7}" class="q">?</text>`}</g>`}).join('')}</svg>`};
 M.onclick=e=>{const g=e.target.closest('[data-i]');if(!g)return;cur=+g.dataset.i;const c=CITY[cur];mq.textContent=`${c.n}怎麼叫「茶」？`;if(got[cur]!=null){G.innerHTML='';mr.textContent=`${c.w}`}else{G.innerHTML='<button class="bt" data-g="0">cha 系</button><button class="bt" data-g="1">te 系</button>';mr.textContent=''}draw()};
 G.onclick=e=>{const b=e.target.closest('[data-g]');if(!b||cur==null)return;const c=CITY[cur],ok=+b.dataset.g===c.k;got[cur]=ok;G.innerHTML='';mq.textContent=`${c.n}：${c.w}`;const n=Object.keys(got).length,s=Object.values(got).filter(Boolean).length;
  mr.textContent=`${ok?'✓ 猜對了！':'✗ 猜錯了。'}${c.trap?'走海路卻叫 chá，因為葡萄牙人從澳門一帶學到廣東話的說法。':c.sea?'海路：荷蘭人從閩南語區帶走「tê」。':'這個字沿著陸路（或鄰近往來）傳過去。'}　猜對 ${s}／${n}${n===CITY.length?'　全部解開了！陸路多半 cha，海路多半 te。':''}`;draw(cur)};
 draw()}});
// ───── 3 畫裡的茶會 ─────
const PAINT=[
 {k:'nian',t:'攆茶圖',who:'宋・劉松年',tasks:[['grind','正在磨茶的人'],['pour','正在倒熱水的人'],['boil','正在燒水的爐子（沒有人顧）']]},
 {k:'wenhui',t:'文會圖',who:'傳宋徽宗',tasks:[['drink','正在喝茶的人'],['scoop','拿長柄杓舀茶的人'],['carry','雙手端盤子的人'],['wipe','拿布擦拭的人'],['arrange','在小桌前整理茶器的人']]}];
// 攆茶圖用全幅大圖：備茶局部剛好是原圖左半（580／1165），座標照比例換算
const KX=580/1165,NIAN=PIC.nian&&{...PIC.nian,img:PIC.nian.full.img,w:PIC.nian.full.w,h:PIC.nian.full.h,actions:PIC.nian.actions.map(a=>({...a,x:a.x*KX,r:a.r*KX}))};
const act3={t:'畫裡的茶會',m:6,n:['先讓學生遠看 20 秒：這群人在做什麼？','請一位學生上台，兩指放大、拖曳找人，再點一下。','攆茶圖看「備茶很費工」，文會圖看「誰在喝、誰在忙」。','畫裡沒有畫出篩茶和打泡沫，不用硬找。'],d(el){
 let p=0,k=0,miss=0,z=1,ox=0,oy=0,W=1,HH=1,done=false,d0=0,mv=0;const P=new Map;
 el.innerHTML=`${H('畫裡的茶會','放大、拖一拖，照任務卡把人找出來，點下去')}<div class="l5-paint"><div class="l5-side l5-task"><div class="l5-ptabs">${PAINT.map((x,i)=>`<button class="bt l" data-p="${i}">${x.t}</button>`).join('')}</div><p class="l5-q"></p><p class="l5-say" aria-live="polite"></p><div class="l5-ctl"><button class="bt g" data-a="next" hidden>下一張任務卡</button><button class="bt l" data-a="hint">給我提示</button></div></div><div class="l5-view" data-clip><div class="l5-inn"></div><div class="l5-zm"><button class="bt" data-z="1.6">放大</button><button class="bt" data-z="0.625">縮小</button><button class="bt" data-z="0">看全圖</button></div></div></div>`;
 const V=$('.l5-view',el),N=$('.l5-inn',el),Q=$('.l5-q',el),SAY=$('.l5-say',el),NX=$('[data-a=next]',el),HB=$('[data-a=hint]',el);
 const pc=()=>PAINT[p].k==='nian'?NIAN:PIC.wenhui,act=()=>pc().actions.find(a=>a.k===PAINT[p].tasks[k][0]);
 const lim=()=>{const a=V.clientWidth,b=V.clientHeight,w=W*z,h=HH*z;ox=w<=a?(a-w)/2:Math.min(0,Math.max(a-w,ox));oy=h<=b?(b-h)/2:Math.min(0,Math.max(b-h,oy));N.style.transform=`translate(${ox}px,${oy}px) scale(${z})`};
 const zoom=(n,cx,cy)=>{n=Math.min(4,Math.max(1,n));ox=cx-(cx-ox)*n/z;oy=cy-(cy-oy)*n/z;z=n;lim()};
 const fit=()=>{const m=pc(),f=Math.min(V.clientWidth/m.w,V.clientHeight/m.h);W=m.w*f;HH=m.h*f;N.style.width=W+'px';N.style.height=HH+'px';z=1;lim()};
 const ring=(a,c)=>{const d=a.r*2,o=document.createElement('div');o.className='l5-ring '+c;o.style.cssText=`left:${a.x}%;top:${a.y}%;width:${d}%`;if(c==='l5-ok')o.innerHTML=`<b>✓ ${a.name}</b>`;N.append(o);return o};
 const task=()=>{done=false;NX.hidden=true;HB.hidden=false;const T=PAINT[p].tasks;Q.innerHTML=`<small>任務 ${k+1}／${T.length}　${PAINT[p].who}〈${PAINT[p].t}〉</small>找出<br>${T[k][1]}`;SAY.textContent='';SAY.className='l5-say'};
 const load=()=>{k=0;miss=0;N.innerHTML=`<img src="${pic(pc().img)}" alt="${pc().c}">`;$$('[data-p]',el).forEach((b,i)=>b.classList.toggle('on',i===p));fit();task()};
 const tap=(cx,cy)=>{if(done)return;const x=(cx-ox)/z/W*100,y=(cy-oy)/z/HH*100;if(x<0||x>100||y<0||y>100)return;const a=act(),dist=Math.hypot(x-a.x,(y-a.y)*HH/W);
  if(dist<=a.r){done=true;$$('.l5-ring.l5-hint',N).forEach(q=>q.remove());ring(a,'l5-ok');SAY.textContent='✓ '+a.say;SAY.className='l5-say ok';HB.hidden=true;NX.hidden=false;NX.textContent=k<PAINT[p].tasks.length-1?'下一張任務卡':p===0?'換看文會圖':'換看攆茶圖';if(k===PAINT[p].tasks.length-1){SAY.textContent+=`　這張全找到了！點錯 ${miss} 次。`}}
  else{miss++;const other=pc().actions.find(o=>Math.hypot(x-o.x,(y-o.y)*HH/W)<=o.r);SAY.textContent=other?`✗ 這裡是在「${other.name}」，再找找！`:'✗ 不是這裡。放大看看每個人的手。';SAY.className='l5-say bad'}};
 const pt=e=>{const r=V.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 V.onpointerdown=e=>{if(e.target.closest('.l5-zm'))return;try{V.setPointerCapture(e.pointerId)}catch{}if(!P.size)mv=0;P.set(e.pointerId,pt(e));d0=0};
 V.onpointermove=e=>{if(!P.has(e.pointerId))return;const a=P.get(e.pointerId),b=pt(e);P.set(e.pointerId,b);if(P.size===1){mv+=Math.hypot(b[0]-a[0],b[1]-a[1]);ox+=b[0]-a[0];oy+=b[1]-a[1];lim()}else{const [u,v]=[...P.values()],D2=Math.hypot(u[0]-v[0],u[1]-v[1]);if(d0)zoom(z*D2/d0,(u[0]+v[0])/2,(u[1]+v[1])/2);d0=D2;mv=99}};
 V.onpointerup=e=>{if(!P.delete(e.pointerId))return;d0=0;if(mv<14&&!P.size)tap(...pt(e))};V.onpointercancel=e=>{P.delete(e.pointerId);d0=0};
 V.onwheel=e=>{e.preventDefault();zoom(z*(e.deltaY<0?1.2:1/1.2),...pt(e))};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.p!=null){p=+d.p;load()}else if(d.z!=null){+d.z?zoom(z*+d.z,V.clientWidth/2,V.clientHeight/2):(z=1,lim())}else if(d.a==='next'){$$('.l5-ring',N).forEach(q=>q.remove());if(++k>=PAINT[p].tasks.length){p=1-p;load()}else task()}else if(d.a==='hint'){const a=act();$$('.l5-ring.l5-hint',N).forEach(q=>q.remove());ring({x:a.x+(Math.random()-.5)*a.r,y:a.y+(Math.random()-.5)*a.r,r:a.r*1.8},'l5-hint');SAY.textContent='提示：虛線圈裡找找看。';SAY.className='l5-say'}};
 addEventListener('resize',fit);load();return()=>removeEventListener('resize',fit)}};
// ───── 6 誰是誰的茶碗 ─────
const BIN=['宋代','明清','日本','臺灣工夫茶'],BSUB=['點茶','泡茶','茶道與煎茶道','小壺小杯'];
const WARES=[['song',0,'黑黑的，有細細的毛紋。','建窯兔毫盞。宋人用黑盞襯白沫。'],['ming',1,'杯上畫著山水和文章。','青花赤壁賦茶鍾。沖泡茶葉，用小白杯。'],['qing',1,'紫砂上畫了四季花卉。','康熙宜興胎畫琺瑯壺。'],['raku',2,'手捏的黑碗，不太圓。','樂家茶碗「寒山」，喝抹茶用。'],['kama',2,'鐵做的，用來煮水。','日本和歌紋鐵茶釜。'],['chaire',2,'小小的罐子，裝茶粉。','瀨戶窯茶末罐，銘「老子」。'],['taiwan',3,'高不到十公分的紅泥小壺。','工夫茶朱泥小壺。']];
const act6={t:'誰是誰的茶碗',m:3,n:['全班比手勢：1 宋、2 明清、3 日本、4 臺灣。','請一人上台把卡片丟進那一區。','追問：「你看到什麼才這樣猜？」'],d(el){let q=shuf(WARES),i=0,score=0,wrong=false,lock=false;
 el.innerHTML=`${H('誰是誰的茶碗','這件器物該上哪一席？把照片丟過去')}<div class="l5-sort">${BIN.map((b,j)=>`<button class="l5-bin b${j}" data-drop="${j}"><b>${j+1}　${b}</b><span>${BSUB[j]}</span><div></div></button>`).join('')}<div class="l5-deck"></div><div class="l5-under"><p class="say" aria-live="polite"></p><div class="row"></div></div></div>`;
 const deck=$('.l5-deck',el),say=$('.say',el),row=$('.l5-under .row',el);
 const card=()=>{wrong=false;lock=false;const w=q[i];row.innerHTML='';say.textContent='';if(!w){deck.innerHTML=`<p class="word">${score}／${q.length}</p><p>一次就丟對的件數</p>`;say.textContent=score>5?'器物專家！看形狀就知道怎麼喝。':'看器形，想想它怎麼用。再來一次！';row.innerHTML='<button class="bt g" data-a="again">再玩一次</button>';return}
  const m=PIC.wares[w[0]];deck.innerHTML=`<div class="l5-ware" data-drag="${i}" tabindex="0"><img src="${pic(m.img)}" alt="待分類的器物"><p>${w[2]}</p></div>`;say.textContent=`第 ${i+1}／${q.length} 件`};
 const put=j=>{if(lock||!q[i])return;const w=q[i],alt=w[0]==='taiwan'&&j===1;if(j===w[1]||alt){lock=true;if(!wrong)score++;const b=$(`.l5-bin.b${w[1]} div`,el);b.insertAdjacentHTML('beforeend',`<img src="${pic(PIC.wares[w[0]].img)}" alt="">`);say.textContent='✓ '+(alt?'它是清末民初做的，沒錯！展覽裡它坐在臺灣工夫茶這一席。':w[3]);deck.innerHTML=`<div class="l5-ware"><img src="${pic(PIC.wares[w[0]].img)}" alt=""><p>${PIC.wares[w[0]].c}</p></div>`;row.innerHTML='<button class="bt g" data-a="next">下一件</button>'}else{wrong=true;const c=$('.l5-ware',el);c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');say.textContent=`✗ 不是${BIN[j]}。再看看形狀。`}};
 dragger(el,{drop:(v,t)=>{if(t!=null)put(+t)},tap:b=>{if(b.dataset.drop!=null)put(+b.dataset.drop)}});
 el.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a==='next'){i++;card()}else if(a==='again'){q=shuf(WARES);i=0;score=0;$$('.l5-bin div',el).forEach(d=>d.innerHTML='');card()}};
 card()}};
LES[5]={wall:'#4b5320',deep:'#22260c',home:'te_sanqing',homePos:'50% 50%',cover:{h:'一碗茶<br>走了一千年',p:'古人怎麼喝茶？為什麼有人拿黑碗比賽打泡沫？',img:'te_jian',pos:'50% 50%',alt:'建窯黑釉兔毫茶盞',n:['開場問：你今天喝茶了嗎？怎麼喝的？','按右下角「下一頁」開始。']},
items:D.items,quiz:D.quiz,acts:[act1,act2,act3,act4,act5,act6,act7,act8]}}

;
/* ch/d6.js */
// 第 6 節「揮翰學書」資料。圖片在 img/cl_*.jpg，出處與存疑見 notes/d6.md。
window.D6={
items:[
{t:'快雪時晴帖',d:'唐代摹本（原作東晉王羲之）・紙本・23×14.8公分',pos:'70% 50%',ext:'院藏延伸',src:'國立故宮博物院 故書000141',
 im:[{f:'cl_kuaixue',w:1150,h:942,c:'右邊是帖，左邊是趙孟頫寫的跋',s:[
  {x:50,y:19,t:'大大的「神」',n:'乾隆親筆，寫在帖的旁邊'},
  {x:83,y:50,t:'快雪時晴',n:'帖名就從這幾個字來'},
  {x:63,y:68,t:'山陰張侯',n:'另起一行寫的四個字'},
  {x:27,y:21,t:'古稀天子',n:'乾隆七十歲以後用的印'},
  {x:31,y:52,t:'趙孟頫跋',n:'元代大書家看完寫下心得'}]}],
 x:[['整封信只有短短幾行，字圓圓潤潤，不急不趕。','紅印章比字還搶眼，都是歷代收藏的人蓋的。'],
    ['下大雪後放晴，你會傳什麼訊息給朋友？','在別人的作品上寫字蓋章，你覺得可以嗎？'],
    ['這不是王羲之親筆，是唐代人先描出輪廓、再填墨的精摹本。','乾隆很寶貝它，和另外兩件帖合稱「三希」，收在三希堂。']]},
{t:'黃州寒食帖',d:'北宋蘇軾・紙本・34.2×199.5公分',pos:'70% 50%',ext:'院藏延伸',src:'國立故宮博物院 購書001001',
 im:[{f:'cl_hanshi',w:1300,h:491,c:'從右往左看，字越寫越大',s:[
  {x:87,y:35,t:'自我來黃州',n:'開頭字小小的，很平靜'},
  {x:78,y:40,t:'長長的「年」',n:'最後一筆拉得好長'},
  {x:23,y:20,t:'破灶',n:'爐灶破了，字突然變大'},
  {x:23,y:72,t:'濕葦',n:'拿濕蘆葦燒火，日子很苦'},
  {x:9,y:50,t:'銜紙',n:'「紙」的直畫像一把長劍'}]}],
 x:[['同一張紙上，字有大有小，像心情忽高忽低。','寫錯、漏掉的字，就直接在旁邊點掉或補上。'],
    ['心情不好的時候，你寫的字會變嗎？','哪一個字看起來最激動？為什麼？'],
    ['蘇軾因為「烏臺詩案」被貶到黃州，在那裡過了第三個寒食節。','後人把它叫「天下第三行書」。']]},
{t:'懷素自敘帖',d:'唐代大曆十二年（777）・紙本・28.3×755公分',pos:'60% 50%',ext:'院藏延伸',src:'國立故宮博物院 故書000062',
 im:[{f:'cl_zixu',w:1135,h:765,c:'卷子開頭：「懷素家長沙」',s:[
  {x:68,y:28,t:'懷素',n:'作者一開頭就自我介紹'},
  {x:54,y:36,t:'佛',n:'最後一直拉得長長的'},
  {x:42,y:55,t:'好筆翰',n:'意思是很喜歡寫字'},
  {x:17,y:36,t:'人',n:'兩三筆就寫完一個字'},
  {x:61,y:11,t:'乾隆御覽之寶',n:'皇帝看過的記號'}]}],
 x:[['線條細細圓圓，像鐵絲一樣繞來繞去。','字有大有小，一行常常歪歪斜斜，很有速度感。'],
    ['用手指跟著描一個字，你覺得他寫得多快？','看不懂的字，還能覺得好看嗎？'],
    ['懷素是長沙人，從小出家，很愛練字。','整卷超過七公尺半。紀錄說開頭幾行壞掉，由宋代蘇舜欽補寫。']]},
{t:'毛公鼎拓本',d:'西周青銅器銘文的拓片・橫披・65×125.4公分',pos:'50% 50%',ext:'院藏延伸',src:'國立故宮博物院 贈拓000299',
 im:[{f:'cl_maogong',w:1190,h:607,c:'中間是鼎的樣子，兩邊是鼎裡的字',s:[
  {x:50,y:41,t:'毛公鼎',n:'快三千年前的青銅器'},
  {x:20,y:49,t:'銘文',n:'原本鑄在鼎的肚子裡面'},
  {x:82,y:49,t:'滿滿的字',n:'黑底白字是拓出來的'},
  {x:96,y:23,t:'篆書題名',n:'民國時人寫的「毛公厝鼎」'}]}],
 x:[['拓片就是把紙蓋在器物上，拍墨把字印下來。','銘文線條粗細差不多，轉彎圓圓的，這是篆書的味道。'],
    ['古人為什麼要把字鑄在銅器上？','你認得出右邊大字的「公」和「鼎」嗎？'],
    ['鼎的本尊是故宮的鎮院名品之一。','這件拓本旁邊還有許多學者寫的題字。']]},
{t:'曹全碑拓本',d:'東漢中平二年（185）立碑・舊拓冊頁・每頁24×15公分',pos:'70% 50%',ext:'院藏延伸',src:'國立故宮博物院 贈拓000324',
 im:[{f:'cl_caoquan',w:983,h:794,c:'黑底白字，從右邊開始讀',s:[
  {x:86,y:21,t:'君諱全',n:'開頭介紹：這位先生名叫全'},
  {x:76,y:68,t:'人',n:'右下一筆往外翹起來'},
  {x:66,y:33,t:'先',n:'最後一筆像燕子尾巴'},
  {x:14,y:45,t:'缺損',n:'石頭或紙壞掉的地方'}]}],
 x:[['字扁扁寬寬，橫畫收尾常常往上挑。','一行一行剪開再貼成冊子，方便翻著練字。'],
    ['扁扁的字和你平常寫的字，哪裡不一樣？','刻在石頭上的字，為什麼要寫得端正？'],
    ['碑主曹全，字景完，是敦煌效穀人。','這塊碑到明代萬曆年間才出土。']]},
{t:'徽宗穠芳詩',d:'北宋徽宗趙佶・絹本・27.2×263.8公分',pos:'50% 50%',ext:'院藏延伸',src:'國立故宮博物院 中書000001',
 im:[{f:'cl_huizong',w:1190,h:809,c:'「零露霑如醉」和下一句的「殘」',s:[
  {x:84,y:25,t:'零',n:'撇和捺又細又長'},
  {x:68,y:47,t:'細長尖尖',n:'像刀刻一樣俐落'},
  {x:83,y:74,t:'露',n:'雨字頭的勾很明顯'},
  {x:46,y:74,t:'如',n:'一橫長長伸出去'},
  {x:17,y:24,t:'醉',n:'筆畫轉折處有重重一頓'}]}],
 x:[['筆畫瘦瘦硬硬，這種字叫「瘦金體」。','每個字都很大，一個字就像一幅畫。'],
    ['這種字像什麼？竹葉、刀子，還是別的？','很會寫字畫畫的人，就一定是好皇帝嗎？'],
    ['這是一首五個字一句的詩，寫花和蝴蝶。','瘦金體是宋徽宗自己發展出來的風格。']]},
{t:'四體千字文',d:'明代文徵明・1535至1536年寫成・手卷（草書段27.9×52.8公分）',pos:'50% 50%',ext:'院藏延伸',src:'國立故宮博物院 故書000104',
 im:[{f:'cl_sizi',w:1200,h:762,c:'四段各取一截拼在一起：篆、隸、草、楷',s:[
  {x:12,y:50,t:'篆書',n:'圓圓長長，像圖案'},
  {x:36,y:50,t:'隸書',n:'扁扁的，橫畫會翹'},
  {x:61,y:50,t:'草書',n:'連筆快寫，省掉很多畫'},
  {x:86,y:50,t:'楷書',n:'一筆一畫清清楚楚'}]}],
 x:[['同一篇千字文，換四種字體寫。','挑同一個字在四段裡找一找，樣子差很多。'],
    ['四種字體，你最想學哪一種？','要寫給全班看的公告，你會選哪一種？'],
    ['千字文是古代小朋友認字的課本，開頭是「天地玄黃」。','南院這間展廳的沉浸劇場，就是用這件作品發想的。']]}
],
quiz:[
 {p:100,q:'快雪時晴帖的作者原本是誰？',o:['王羲之','蘇軾','懷素'],a:0,e:'它是王羲之的信，現在看到的是唐代摹本。'},
 {p:100,q:'哪一種字體寫得最快、最常連筆？',o:['楷書','草書','篆書'],a:1,e:'草書省掉很多筆畫，寫起來很快。'},
 {p:100,q:'寒食帖是誰寫的？',o:['米芾','宋徽宗','蘇軾'],a:2,e:'蘇軾在黃州時寫下這兩首詩。'},
 {p:100,q:'「瘦金體」是哪位皇帝的字？',o:['宋徽宗','乾隆','唐太宗'],a:0,e:'宋徽宗的字瘦瘦硬硬，叫瘦金體。'},
 {p:100,q:'毛公鼎上的銘文屬於哪一類字體？',o:['行書','篆書','楷書'],a:1,e:'西周青銅器上的金文屬於篆書一系。'},
 {p:200,q:'快雪時晴帖旁邊那個大字「神」是誰寫的？',o:['王羲之','趙孟頫','乾隆'],a:2,e:'乾隆親筆寫下「神」字表示讚嘆。'},
 {p:200,q:'自敘帖的作者懷素，身分是什麼？',o:['出家人','大將軍','皇帝'],a:0,e:'懷素從小出家，是唐代的僧人。'},
 {p:200,q:'把紙蓋在石碑上、拍墨印出字，叫做什麼？',o:['描紅','拓印','刻印'],a:1,e:'這樣印出來的就是拓本，黑底白字。'},
 {p:200,q:'曹全碑的隸書有什麼特色？',o:['字瘦長、筆畫像刀','幾乎每字都連在一起','字扁扁的、橫畫尾巴翹'],a:2,e:'隸書字形偏扁，收筆常往外挑。'},
 {p:200,q:'寒食帖裡的兩首詩，是蘇軾在哪裡寫的？',o:['黃州','長沙','杭州'],a:0,e:'烏臺詩案後，他被貶到黃州。'},
 {p:300,q:'現在看到的快雪時晴帖是怎麼做出來的？',o:['王羲之親筆原件','先描輪廓再填墨','從石碑上拓下來'],a:1,e:'這種方法叫雙鉤廓填，是唐代的精摹本。'},
 {p:300,q:'常說的「天下三大行書」，寒食帖排第幾？',o:['第一','第二','第三'],a:2,e:'前面是蘭亭序和祭姪文稿。'},
 {p:300,q:'自敘帖開頭寫「懷素家」哪裡？',o:['長沙','長安','黃州'],a:0,e:'開頭是「懷素家長沙」。'},
 {p:300,q:'文徵明的四體千字文，沒有用哪一種字體？',o:['隸書','行書','篆書'],a:1,e:'四體是篆、隸、草、楷。'},
 {p:300,q:'下面哪兩件是「三希」裡的？',o:['黃州寒食帖和懷素自敘帖','蘭亭序和祭姪文稿','快雪時晴帖和中秋帖'],a:2,e:'三希是快雪時晴帖、中秋帖、伯遠帖。'}
],
pics:{
 five:[
  {f:'cl_zhuan_mao',style:'篆',char:'毛',from:'毛公鼎拓本題字'},
  {f:'cl_zhuan_gong',style:'篆',char:'公',from:'毛公鼎拓本題字'},
  {f:'cl_zhuan_cuo',style:'篆',char:'厝',from:'毛公鼎拓本題字'},
  {f:'cl_zhuan_ding',style:'篆',char:'鼎',from:'毛公鼎拓本題字'},
  {f:'cl_li_jun',style:'隸',char:'君',from:'曹全碑拓本'},
  {f:'cl_li_xian',style:'隸',char:'先',from:'曹全碑拓本'},
  {f:'cl_li_ren',style:'隸',char:'人',from:'曹全碑拓本'},
  {f:'cl_kai_ling',style:'楷',char:'零',from:'宋徽宗穠芳詩'},
  {f:'cl_kai_lu',style:'楷',char:'露',from:'宋徽宗穠芳詩'},
  {f:'cl_kai_zhan',style:'楷',char:'霑',from:'宋徽宗穠芳詩'},
  {f:'cl_kai_ru',style:'楷',char:'如',from:'宋徽宗穠芳詩'},
  {f:'cl_xing_kuai',style:'行',char:'快',from:'快雪時晴帖'},
  {f:'cl_xing_xue',style:'行',char:'雪',from:'快雪時晴帖'},
  {f:'cl_xing_chun',style:'行',char:'春',from:'黃州寒食帖'},
  {f:'cl_cao_jia',style:'草',char:'家',from:'懷素自敘帖'},
  {f:'cl_cao_chang',style:'草',char:'長',from:'懷素自敘帖'},
  {f:'cl_cao_bi',style:'草',char:'筆',from:'懷素自敘帖'}
 ],
 guess:[
  {f:'cl_cao_jia',char:'家',opts:['象','家','蒙'],from:'懷素自敘帖'},
  {f:'cl_cao_chang',char:'長',opts:['長','老','去'],from:'懷素自敘帖'},
  {f:'cl_cao_fo',char:'佛',opts:['作','何','佛'],from:'懷素自敘帖'},
  {f:'cl_cao_bi',char:'筆',opts:['筆','果','軍'],from:'懷素自敘帖'},
  {f:'cl_cao_hao',char:'好',opts:['妙','好','安'],from:'懷素自敘帖'},
  {f:'cl_cao_jian',char:'見',opts:['兒','光','見'],from:'懷素自敘帖'},
  {f:'cl_cao_ren',char:'人',opts:['入','人','八'],from:'懷素自敘帖'}
 ],
 hanshi:[
  {f:'cl_hs1',text:'自我來黃州',note:'字小、間距鬆，慢慢說起'},
  {f:'cl_hs2',text:'年年欲惜春',note:'「年」的直畫忽然拉長'},
  {f:'cl_hs3',text:'蕭瑟臥聞海棠花・污燕支雪',note:'生病聽著雨打花，筆畫忽粗忽細'},
  {f:'cl_hs4',text:'破灶燒濕葦',note:'字變大變重，「葦」拖出長長一筆'},
  {f:'cl_hs5',text:'銜紙',note:'「紙」的直畫拉到最長'},
  {f:'cl_hs6',text:'哭塗窮',note:'大字擠在一起，像忍不住喊出來'}
 ],
 seals:[
  {f:'cl_seal_guxi',name:'古稀天子',note:'圓印。乾隆七十歲以後用',from:'快雪時晴帖冊'},
  {f:'cl_seal_qianlong',name:'乾隆御覽之寶',note:'橢圓印。表示乾隆看過',from:'快雪時晴帖冊'},
  {f:'cl_seal_wufu',name:'五福五代堂古稀天子寶',note:'方印。乾隆晚年蓋的大印',from:'懷素自敘帖'},
  {f:'cl_seal_xuantong',name:'宣統御覽之寶',note:'橢圓印。末代皇帝溥儀的，不是乾隆',from:'快雪時晴帖冊'}
 ]
},
facts:{
 exhibit:{t:'南院2F S204常設展「揮翰學書—書法跨域新媒體展」，以臨摹、拓碑、沉浸劇場、筆畫互動為主。本節7件是院藏延伸，展廳不一定看得到原作。',src:['https://south.npm.gov.tw/ExhibitionsDetailC003110.aspx?Cond=4856521d-6e8e-4a08-94fb-7f0ae6ff4741&appname=Exhibition3112','https://reading.udn.com/read/story/122858/7615357']},
 five:{t:'常見順序是篆、隸、草、行、楷。篆書見於青銅器和秦代刻石；隸書為秦漢公文和石碑用字；草書、行書是為了寫得快；楷書漢末成形、魏晉普及，唐代成熟，是學書法的基礎。各體是重疊發展，不是一個結束才換下一個。',src:['https://hk.art.museum/Archive/resources/calligraphy_chi.pdf','https://www.cityu.edu.hk/lib/about/event/ex_calligraphy2/cursive_chi.htm']},
 kuaixue:{t:'唐代精摹本，用雙鉤廓填（先描輪廓再填墨）。乾隆在本幅與後副葉之間寫「神」字；乾隆11年起與中秋帖、伯遠帖收在三希堂。',src:['https://digitalarchive.npm.gov.tw/Collection/Detail/19?dep=P']},
 hanshi:{t:'1079年烏臺詩案後蘇軾被貶黃州；元豐五年（1082）第三個寒食節寫下兩首五言詩。',src:['https://digitalarchive.npm.gov.tw/Collection/Detail/14714?dep=P','https://www.npm.edu.tw/NewChineseArtDownload.ashx?bid=3990']},
 top3:{t:'「天下三大行書」是後人的說法：王羲之蘭亭序、顏真卿祭姪文稿、蘇軾寒食帖。',src:['https://n.yam.com/Article/20260516987342']},
 zixu:{t:'大曆十二年（777）寫成，懷素是長沙人，幼年出家。紀錄說開頭幾行殘損，由蘇舜欽補寫，學者看法不完全一致。',src:['https://digitalarchive.npm.gov.tw/Collection/Detail/14901?dep=P']},
 shoujin:{t:'穠芳詩為瘦金體大字楷書，是宋徽宗傳世作品中字最大的。',src:['https://digitalarchive.npm.gov.tw/Collection/Detail/13889?dep=P']}
}
};

;
/* ch/l6.js */
// 第 6 節　揮翰學書（資料在 d6.js）
{const D=window.D6||{},P=D.pics||{};
const x1=a=>Object.assign(a,{x:1});
const REM=()=>parseFloat(getComputedStyle(document.documentElement).fontSize);
const KAI='"DFKai-SB","BiauKai","Kaiti TC","標楷體","Noto Serif TC",serif';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bts=(name,list,cur)=>list.map(([v,t])=>`<button class="bt l6-s ${v===cur?'on':''}" data-${name}="${v}">${t}</button>`).join('');
const sizeCv=(c,w,h)=>{const d=Math.min(2,devicePixelRatio||1);c.width=Math.max(1,w*d);c.height=Math.max(1,h*d);c.style.width=w+'px';c.style.height=h+'px';const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);return g};

/* ── 毛筆引擎：多點觸控、快細飛白、慢粗墨暈、起筆收筆 ── */
function brush(area,ink,live,opt){const lg=()=>live.getContext('2d'),P2=new Map;
 const pos=e=>{const b=area.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 const dot=(g,x,y,r)=>{g.beginPath();g.arc(x,y,Math.max(.5,r),0,7);g.fill()};
 const nib=(g,x,y,w)=>{g.beginPath();g.ellipse(x,y,w*.62,w*.4,Math.PI/4,0,7);g.fill()};
 function seg(s,a,b,w0,w1,dry){const g=lg(),dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(!L)return;
  const n=Math.ceil(L/Math.max(1,Math.min(w0,w1)/8)),nx=-dy/L,ny=dx/L;g.fillStyle=g.strokeStyle=opt().color;
  if(dry<.3){for(let i=1;i<=n;i++){const t=i/n;dot(g,a[0]+dx*t,a[1]+dy*t,(w0+(w1-w0)*t)/2)}}
  else{dot(g,b[0],b[1],w1*.5*Math.max(0,.75-dry));g.lineCap='round';
   for(const h of s.hair){if(h.k<dry*.62&&Math.random()<.85)continue;g.lineWidth=Math.max(1.2,w1*h.t);const j=(Math.random()-.5)*w1*.04;g.beginPath();g.moveTo(a[0]+nx*w0*h.o,a[1]+ny*w0*h.o);g.lineTo(b[0]+nx*(w1*h.o+j),b[1]+ny*(w1*h.o+j));g.stroke()}}}
 function bleed(x,y,r,a){const g=lg();const gr=g.createRadialGradient(x,y,r*.5,x,y,r);const c=opt().halo;gr.addColorStop(0,`rgba(${c},${a})`);gr.addColorStop(1,`rgba(${c},0)`);g.save();g.globalCompositeOperation='destination-over';g.fillStyle=gr;dot(g,x,y,r);g.restore()}
 const down=e=>{if(e.target!==live)return;e.preventDefault();try{live.setPointerCapture(e.pointerId)}catch{}const p=pos(e),o=opt(),w=o.size*.75;
  const hair=Array.from({length:22},(_,i)=>({o:(i/21-.5)*.95+(Math.random()-.5)*.03,t:.06+Math.random()*.11,k:Math.random()}));
  P2.set(e.pointerId,{p,t:e.timeStamp,w,v:0,dry:0,hair,dir:[.7,.7],len:0,still:0});lg().fillStyle=o.color;nib(lg(),p[0],p[1],w*.88);o.onstart?.()};
 const move=e=>{const s=P2.get(e.pointerId);if(!s)return;for(const ev of (e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])){const p=pos(ev),dx=p[0]-s.p[0],dy=p[1]-s.p[1],L=Math.hypot(dx,dy);if(L<1.5)continue;
   const o=opt(),dt=Math.max(6,ev.timeStamp-s.t),v=L/dt/REM()*10;s.v=s.v*.6+v*.4; // v：每 10ms 走幾 rem
   let tw=o.size*Math.max(.34,Math.min(1.3,1.34-s.v*.45));if(ev.pointerType==='pen'&&ev.pressure)tw=o.size*(.25+ev.pressure*1.4);
   const w=s.w+(tw-s.w)*Math.min(.5,L/o.size),dry=Math.max(0,Math.min(1,(s.v-.9)/1.6));s.dry=s.dry*.5+dry*.5;
   seg(s,s.p,p,s.w,w,s.dry);if(s.v<.35&&Math.random()<.25)bleed(p[0],p[1],w*.75,.16);
   s.dir=[dx/L,dy/L];s.len+=L;s.p=p;s.w=w;s.t=ev.timeStamp;s.still=0}};
 const up=e=>{const s=P2.get(e.pointerId);if(!s)return;P2.delete(e.pointerId);const o=opt(),g=lg(),idle=e.timeStamp-s.t;g.fillStyle=o.color;
  if(s.len>o.size*.6){if(s.v>.8&&idle<90){let p=s.p,w=s.w;const n=9,step=Math.min(o.size*.22,s.v*o.size*.1);for(let i=0;i<n;i++){const q=[p[0]+s.dir[0]*step,p[1]+s.dir[1]*step],nw=w*.76;seg(s,p,q,w,nw,i>4?.5:0);p=q;w=nw}}
   else nib(g,s.p[0]+s.dir[0]*s.w*.06,s.p[1]+s.dir[1]*s.w*.06,s.w*.98)}
  if(!P2.size)commit()};
 const commit=()=>{const g=ink.getContext('2d'),o=opt();g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=o.alpha;g.drawImage(live,0,0);g.restore();const l=lg();l.save();l.setTransform(1,0,0,1,0,0);l.clearRect(0,0,live.width,live.height);l.restore();o.onend?.()};
 const iv=setInterval(()=>{const now=performance.now();for(const s of P2.values()){if(now-s.t>160&&s.still<26){s.still++;bleed(s.p[0],s.p[1],s.w*.55+s.still*s.w*.014,.09)}}},70);
 live.addEventListener('pointerdown',down);live.addEventListener('pointermove',move);live.addEventListener('pointerup',up);live.addEventListener('pointercancel',up);
 return{clear(){P2.clear();for(const c of [ink,live]){const g=c.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.restore()}},off(){clearInterval(iv);P2.clear()}}}

/* ── 1 毛筆暖身 ── */
const MODEL=['永','心','大','山','中','人','寒','快','樂'];
const warm={t:'毛筆暖身',m:6,n:['讓學生先亂畫三筆：很快一筆、很慢一筆、停著不動。問：線條哪裡不一樣？','「永」字有八種基本筆法，叫「永字八法」。','按「兩人一起寫」，可以兩位學生同時上台。'],d(el){
 let ch='永',two=0,sz=1,ink=0,grid=1,br=[];const SZ=[3.4,5.6,8.4],INK=[{color:'#14100e',halo:'20,16,14',alpha:1},{color:'#3a332e',halo:'58,51,46',alpha:.42}];
 el.innerHTML=`${H('毛筆暖身','手指就是毛筆：快一點會細、有飛白；慢一點會粗、墨會暈開')}<div class="grow l6-wr"><div class="l6-side col"><div class="l6-g2">${bts('ink',[[0,'濃墨'],[1,'淡墨']],0)}</div><div class="l6-g3">${bts('sz',[[0,'小筆'],[1,'中筆'],[2,'大筆']],1)}</div><p class="l6-lab">描紅的字</p><div class="l6-g5">${bts('ch',MODEL.map(c=>[c,c]),ch)}<button class="bt l6-s" data-ch="">無字</button></div><div class="l6-g2"><button class="bt l6-s on" data-grid>九宮格</button><button class="bt l6-s" data-two>兩人一起寫</button></div><button class="bt g" data-clear>換一張紙</button></div><div class="l6-desk"></div></div>`;
 const desk=$('.l6-desk',el);
 const bg=()=>{$$('.l6-sheet',desk).forEach(s=>{const c=$('.l6-bg',s),w=s.clientWidth,h=s.clientHeight,g=sizeCv(c,w,h),S=Math.min(w,h)*.92,x=(w-S)/2,y=(h-S)/2;
   if(grid){g.strokeStyle='#c0473a88';g.lineWidth=3;g.strokeRect(x,y,S,S);g.lineWidth=1.5;g.setLineDash([10,8]);for(let i=1;i<3;i++){g.beginPath();g.moveTo(x+S*i/3,y);g.lineTo(x+S*i/3,y+S);g.moveTo(x,y+S*i/3);g.lineTo(x+S,y+S*i/3);g.stroke()}g.setLineDash([])}
   if(ch){g.fillStyle='#d8453540';g.font=`${S*.82}px ${KAI}`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,w/2,h/2+S*.02)}})};
 const build=()=>{br.forEach(b=>b.off());desk.innerHTML=Array.from({length:two+1},()=>`<div class="l6-sheet" data-clip><canvas class="l6-bg"></canvas><canvas class="l6-ink"></canvas><canvas class="l6-live"></canvas></div>`).join('');
   br=$$('.l6-sheet',desk).map(s=>{const i=$('.l6-ink',s),l=$('.l6-live',s);sizeCv(i,s.clientWidth,s.clientHeight);sizeCv(l,s.clientWidth,s.clientHeight);l.style.opacity=INK[ink].alpha;return brush(s,i,l,()=>({...INK[ink],size:SZ[sz]*REM()}))});bg()};
 build();document.fonts?.ready.then(()=>desk.isConnected&&bg());
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,mark=k=>$$(`[data-${k}]`,el).forEach(q=>q.classList.toggle('on',q===b));
  if(d.ink!=null){ink=+d.ink;mark('ink');$$('.l6-live',el).forEach(l=>l.style.opacity=INK[ink].alpha)}else if(d.sz!=null){sz=+d.sz;mark('sz')}else if(d.ch!=null){ch=d.ch;mark('ch');br.forEach(x=>x.clear());bg()}
  else if('grid'in d){grid^=1;b.classList.toggle('on',!!grid);bg()}else if('two'in d){two^=1;b.classList.toggle('on',!!two);build()}else if('clear'in d)br.forEach(x=>x.clear())};
 return()=>br.forEach(b=>b.off())}};

/* ── 印章（示意） ── */
function seal(t,{white=true,shape='sq'}={}){const red='#b3261e',W=shape==='oval'||shape==='tall'?150:200,Hh=200,c=[...t];
 const id='s'+Math.random().toString(36).slice(2,8);
 const path=(m)=>shape==='circle'?`<ellipse cx="100" cy="100" rx="${96-m}" ry="${96-m}"/>`:shape==='oval'?`<ellipse cx="75" cy="100" rx="${72-m}" ry="${97-m}"/>`:shape==='tall'?`<rect x="${4+m}" y="${4+m}" width="${142-2*m}" height="${192-2*m}" rx="14"/>`:shape==='gourd'?`<path transform="translate(${100*m/100} ${100*m/100}) scale(${1-m/100})" d="M100 4C128 4 146 24 146 48C146 62 140 70 138 78C172 90 190 112 190 138C190 174 150 196 100 196S10 174 10 138C10 112 28 90 62 78C60 70 54 62 54 48C54 24 72 4 100 4Z"/>`:`<rect x="${4+m}" y="${4+m}" width="${192-2*m}" height="${192-2*m}" rx="8"/>`;
 let box=shape==='circle'?[36,36,128,128]:shape==='oval'?[30,32,90,136]:shape==='tall'?[20,20,110,160]:shape==='gourd'?[40,82,120,100]:[20,20,160,160];
 const n=c.length,cols=n>2||(n===2&&(shape==='oval'||shape==='tall')?0:n===2&&shape!=='sq')?2:1;
 let cells=[];const[bx,by,bw,bh]=box;
 if(n===1)cells=[[bx,by,bw,bh]];else if(n===2)cells=cols===2?[[bx+bw/2,by,bw/2,bh],[bx,by,bw/2,bh]]:[[bx,by,bw,bh/2],[bx,by+bh/2,bw,bh/2]];
 else if(n===3)cells=[[bx+bw/2,by,bw/2,bh],[bx,by,bw/2,bh/2],[bx,by+bh/2,bw/2,bh/2]];else cells=[[bx+bw/2,by,bw/2,bh/2],[bx+bw/2,by+bh/2,bw/2,bh/2],[bx,by,bw/2,bh/2],[bx,by+bh/2,bw/2,bh/2]];
 const txt=cells.map(([x,y,w,h],i)=>`<text transform="translate(${x+w/2} ${y+h/2}) scale(${w/100*.98} ${h/100*.98})" y="35" font-size="100" font-weight="900" text-anchor="middle" style="font-family:'Noto Serif TC',serif">${c[i]||''}</text>`).join('');
 const chips=`<g fill="#000">${[[30,6,3],[168,193,3.5],[194,60,2.5],[6,132,2.5],[100,197,1.8],[60,60,.9],[140,150,1.2]].map(([x,y,r])=>`<circle cx="${x*W/200}" cy="${y}" r="${r}"/>`).join('')}</g>`;
 return `<svg class="l6-seal" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="印章：${t}（示意）"><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${Hh}">${white?`<g fill="#fff">${path(0)}</g><g fill="#000">${txt}</g>`:`<g fill="none" stroke="#fff" stroke-width="11">${path(3)}</g><g fill="#fff">${txt}</g>`}${chips}</mask><rect width="${W}" height="${Hh}" fill="${red}" mask="url(#${id})"/></svg>`}

/* ── 2 五體快閃 ── */
const STY=['篆','隸','楷','行','草'];
const TIP={篆:['像畫畫','線條一樣粗，轉彎圓圓的'],隸:['扁扁有燕尾','字往左右攤開，橫畫尾巴翹起來'],楷:['站好','一筆一畫，清清楚楚'],行:['走路','有些筆畫連起來，還看得懂'],草:['跑步','省筆又連筆，常常認不出來']};
const five={t:'五體快閃',m:7,n:['先花 1 分鐘講口訣，每一體請全班跟著唸一次。','上台的學生可以兩人一起拖，台下喊答案。','楷書例字是宋徽宗的「瘦金體」，很瘦，但一筆一畫分明，仍然是楷書。'],d(el){
 let raf=0,items=[],queue=[],done=0,ok=0,miss=0,wrong={},conf={},spd=1,sel=null,last=0,next=0,paused=false,msg='',total=15;const DUR=[16,11,7];
 const stop=()=>{cancelAnimationFrame(raf);raf=0;items=[]};
 const intro=()=>{stop();el.innerHTML=`${H('五體快閃','先記口訣：篆像畫、隸扁扁、楷站好、行走路、草跑步')}<div class="five">${STY.map(s=>{const x=(P.five||[]).filter(q=>q.style===s)[s==='行'?2:0];return `<div class="fn l6-tip5"><h2>${s}書</h2><img src="${pic(x.f)}" alt="${s}書的「${x.char}」"><b>${TIP[s][0]}</b><p>${TIP[s][1]}</p></div>`}).join('')}</div><div class="row"><button class="bt g" data-start style="min-width:50rem">開始快閃</button></div>`};
 const start=()=>{stop();queue=shuf(STY.flatMap(s=>shuf((P.five||[]).filter(q=>q.style===s)).slice(0,3)));total=queue.length;done=ok=miss=0;wrong={};conf={};sel=null;msg='把字拖進對的籃子';paused=false;next=0;
  el.innerHTML=`<div class="l6-fh"><h1>五體快閃</h1><p class="say" id="l6msg">${msg}</p><p class="l6-score"></p><div class="row">${bts('spd',[[0,'慢'],[1,'中'],[2,'快']],spd)}<button class="bt l6-s" data-pause>暫停</button></div></div><div class="l6-arena" data-clip></div><div class="bins l6-bins">${STY.map(s=>`<button class="bin" data-bin="${s}"><h2>${s}</h2><em>${TIP[s][0]}</em><i></i></button>`).join('')}</div>`;
  score();last=performance.now();raf=requestAnimationFrame(loop)};
 const score=()=>{$('.l6-score',el).textContent=`✓ ${ok}　${done}／${total}`};
 const say=(t)=>{$('#l6msg',el).textContent=t};
 const spawn=()=>{const a=$('.l6-arena',el),q=queue.shift(),n=document.createElement('div');n.className='l6-fall';n.innerHTML=`<img src="${pic(q.f)}" alt="要分類的字">`;a.append(n);const w=n.offsetWidth;
  const used=items.map(i=>i.x);let x,k=0;do{x=Math.random()*(a.clientWidth-w)}while(k++<20&&used.some(u=>Math.abs(u-x)<w*1.2));const it={q,n,x,y:-n.offsetHeight*.3,held:null};items.push(it);place(it);
  n.onpointerdown=e=>{e.preventDefault();try{n.setPointerCapture(e.pointerId)}catch{}const r=n.getBoundingClientRect();it.held={id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top,x0:e.clientX,y0:e.clientY,moved:0};n.classList.add('hold')};
  n.onpointermove=e=>{const h=it.held;if(!h||h.id!==e.pointerId)return;if(Math.hypot(e.clientX-h.x0,e.clientY-h.y0)>12)h.moved=1;if(!h.moved)return;const b=a.getBoundingClientRect();it.x=e.clientX-b.left-h.dx;it.y=e.clientY-b.top-h.dy;place(it);hover(e)};
  n.onpointerup=e=>{const h=it.held;if(!h)return;it.held=null;n.classList.remove('hold');$$('.bin',el).forEach(b=>b.classList.remove('over'));
   if(!h.moved){select(sel===it?null:it);return}const bin=binAt(e.clientX,e.clientY);if(bin)judge(it,bin);else{it.y=Math.max(0,Math.min(it.y,a.clientHeight-n.offsetHeight-20))}};
  n.onpointercancel=()=>{it.held=null;n.classList.remove('hold')}};
 const place=it=>{it.n.style.transform=`translate(${it.x}px,${it.y}px)`};
 const binAt=(x,y)=>$$('.bin',el).find(b=>{const r=b.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top-30&&y<=r.bottom});
 const hover=e=>{const t=binAt(e.clientX,e.clientY);$$('.bin',el).forEach(b=>b.classList.toggle('over',b===t))};
 const select=it=>{sel=it;items.forEach(i=>i.n.classList.toggle('sel',i===it));if(it)say('再點下面的籃子')};
 const remove=it=>{it.n.remove();items=items.filter(i=>i!==it);if(sel===it)sel=null;done++;next=performance.now()+300;score();if(done>=total)setTimeout(()=>raf&&result(),1200)};
 const judge=(it,bin)=>{const s=bin.dataset.bin,t=it.q.style;if(s===t){ok++;say(`✓ 對了！「${it.q.char}」是${t}書`)}else{wrong[t]=(wrong[t]||0)+1;conf[t+'→'+s]=(conf[t+'→'+s]||0)+1;say(`✗ 「${it.q.char}」是${t}書：${TIP[t][0]}`)}
  const b=$(`[data-bin="${t}"]`,el),m=document.createElement('span');m.className=s===t?'y':'n';m.innerHTML=`<img src="${pic(it.q.f)}" alt="">${s===t?'✓':'✗'}`;$('i',b).append(m);remove(it)};
 const loop=now=>{const dt=Math.min(.1,(now-last)/1000);last=now;const a=$('.l6-arena',el);if(!a)return;
  if(!paused){if(queue.length&&items.length<(spd?2:1)&&now>next){spawn();next=now+DUR[spd]*450}
   for(const it of [...items]){if(it.held||it===sel)continue;it.y+=dt*(a.clientHeight)/DUR[spd];place(it);if(it.y>a.clientHeight-it.n.offsetHeight){miss++;say(`漏接了！「${it.q.char}」是${it.q.style}書`);remove(it)}}}
  raf=requestAnimationFrame(loop)};
 const result=()=>{stop();const worst=STY.filter(s=>wrong[s]).sort((a,b)=>wrong[b]-wrong[a]),pair=Object.entries(conf).sort((a,b)=>b[1]-a[1])[0],m=Math.max(1,...STY.map(s=>wrong[s]||0));
  el.innerHTML=`${H('快閃結算',`答對 ${ok}／${total}${miss?`，漏接 ${miss}`:''}`)}<div class="grow l6-rs">${STY.map(s=>`<div class="col ctr"><b class="l6-num">${wrong[s]||0}</b><div class="l6-bar" style="height:${(wrong[s]||0)/m*24+.6}rem"></div><h2>${s}書</h2><p>認錯次數</p></div>`).join('')}</div><p class="say">${worst.length?`最常認錯：${worst[0]}書。${pair?`最常把${pair[0].split('→')[0]}看成${pair[0].split('→')[1]}。`:''}記住：${worst[0]}書「${TIP[worst[0]][0]}」。`:miss?'拖進去的全對！下次再快一點。':'全部答對，五體高手！'}</p><div class="row"><button class="bt g" data-start>再玩一次</button><button class="bt l" data-intro>看口訣</button></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('start'in d)start();else if('intro'in d)intro();else if(d.spd!=null){spd=+d.spd;$$('[data-spd]',el).forEach(q=>q.classList.toggle('on',q===b))}else if('pause'in d){paused=!paused;b.textContent=paused?'繼續':'暫停'}else if(d.bin&&sel)judge(sel,b)};
 intro();return stop}};

/* ── 3 猜猜這是什麼字 ── */
const guess={t:'猜猜這是什麼字',m:5,n:['先請各組在字最模糊時舉手搶猜。','老師慢慢把滑桿往右拉，越早猜中分數越高。','答完問：草書省掉了哪些筆畫？'],d(el){
 let list=[],i=0,v=0,max=0,out=[],ok=false,total=0;
 const pts=()=>Math.max(100,500-Math.floor(max/20)*100-out.length*100);
 const init=()=>{list=shuf(P.guess||[]).slice(0,5);i=0;total=0;round()};
 const round=()=>{v=max=0;out=[];ok=false;const q=list[i];q._o=shuf(q.opts);
  el.innerHTML=`${H(`猜猜這是什麼字　${i+1}／${list.length}`,'草書單字，越早猜中，分數越高')}<div class="grow l6-gs"><div class="l6-gimg" data-clip><img src="${pic(q.f)}" alt="模糊的草書字"></div><div class="col l6-gr"><p class="l6-meter">現在猜中得<b></b></p><input type="range" min="0" max="100" value="0" aria-label="清晰度，往右拖更清楚"><p class="l6-lab">◀ 模糊　　　往右拖，慢慢變清楚　▶</p><div class="l6-g3 l6-opts">${q._o.map(o=>`<button class="bt" data-o="${o}">${o}</button>`).join('')}</div><p class="say"></p><div class="row l6-nx"></div><p class="l6-lab">累計 <span class="l6-tot">${total}</span> 分</p></div></div>`;
  $('input',el).oninput=e=>{v=+e.target.value;if(!ok)max=Math.max(max,v);paint()};paint()};
 const paint=()=>{const img=$('.l6-gimg img',el);img.style.filter=ok?'none':`blur(${((1-v/100)**1.4*7+(v<100?.15:0)).toFixed(2)}rem)`;const m=$('.l6-meter b',el);if(m)m.textContent=pts()+' 分'};
 const end=()=>{el.innerHTML=`${H('猜字結束')}<div class="col f1 ctr"><p class="pts" style="font-size:18rem">${total} 分</p><p class="say">滿分 ${list.length*500} 分。草書有固定的簡化規則，看熟了就認得。</p><div class="l6-gall">${list.map(q=>`<figure><img src="${pic(q.f)}" alt=""><figcaption>${q.char}</figcaption></figure>`).join('')}</div><button class="bt g" data-again>再玩一輪</button></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,q=list[i];
  if(d.o&&!ok){if(d.o===q.char){ok=true;const s=pts();total+=s;b.classList.add('ok');b.textContent=d.o+' ✓';$('.say',el).textContent=`答對，得 ${s} 分！出自${q.from}`;$('.l6-meter',el).innerHTML=`楷體寫法<span class="l6-kai">${q.char}</span>`;$('.l6-tot',el).textContent=total;$('.l6-gimg img',el).style.filter='none';$('.l6-nx',el).innerHTML=`<button class="bt g" data-next>${i<list.length-1?'下一個字':'看總分'}</button>`}
    else{out.push(d.o);b.classList.add('no');b.textContent=d.o+' ✗';b.disabled=true;$('.say',el).textContent='不是這個字，再看看';paint()}}
  else if('next'in d){++i<list.length?round():end()}else if('again'in d)init()};
 init()}};

/* ── 4 蘇軾的心情 ── */
const STORY=[['1079 年，蘇軾寫的詩文被說是在諷刺朝廷。他被抓進大牢，這叫「烏臺詩案」。','撿回一條命後，他被貶到黃州。詩一開頭：「自我來黃州」。'],
 ['到黃州後，他已經過了三個寒食節。','每年都想留住春天，春天還是走了。'],
 ['這年雨下個不停，冷得像秋天。他生著病，躺著聽雨。','漂亮的海棠花，被雨打落在泥裡。'],
 ['第二首詩，雨更大了。小屋像一條漁船。','廚房空空的，只能煮冷菜。灶是破的，蘆葦是濕的。'],
 ['他連寒食節到了都不知道。','直到看見烏鴉叼著燒剩的紙錢飛過，才想起來。'],
 ['想回朝廷，宮門有九重。想回家鄉掃墓，祖墳在萬里外。','想學古人走到絕路大哭，心卻像吹不起的冷灰。']];
const REF=[[1,1],[2,1],[2,2],[3,3],[3,2],[3,3]];// 看圖的教學判斷：大小、輕重
const LV=[['小','中','大'],['輕','中','重']];
const mood={t:'蘇軾的心情',m:9,n:['每段請一位學生上台拖心情點，並選字的大小、輕重。','說理由的句型：「我覺得他很＿＿，因為這裡的字＿＿」。','最後的虛線是依圖片做的教學判斷，不是標準答案。'],d(el){
 const Q=P.hanshi||[],n=Q.length;let k=0,m=Array(n).fill(null),sz=Array(n).fill(null),wt=Array(n).fill(null),drag=false;
 const X=i=>(n-i-.5)/n*1000,Y=v=>20+(1-v)*200;
 const curve=(vals,attr)=>{const p=vals.map((v,i)=>v==null?null:[X(i),Y(v)]).filter(Boolean);if(!p.length)return'';let d=`M${p[0]}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],c=(b[0]-a[0])/2;d+=`C${a[0]+c},${a[1]} ${b[0]-c},${b[1]} ${b}`}return`<path d="${d}" fill="none" ${attr} vector-effect="non-scaling-stroke"/>`};
 const chart=()=>{const s=$('.l6-chart svg',el);s.innerHTML=`${Q.map((_,i)=>`<rect x="${X(i)-500/n+3}" y="0" width="${1000/n-6}" height="240" fill="${i===k?'#ffd15c40':i<k?'#ffffff14':'#ffffff08'}"/>`).join('')}<path d="M0 120H1000" stroke="#fff4" stroke-dasharray="6 8" vector-effect="non-scaling-stroke"/>${curve(m,'stroke="#ffd15c" stroke-width="7" stroke-linecap="round"')}`;
  $('.l6-dots',el).innerHTML=m.map((v,i)=>v==null?'':`<i style="left:${X(i)/10}%;top:${Y(v)/2.4}%"></i>`).join('')};
 const ready=()=>m[k]!=null&&sz[k]!=null&&wt[k]!=null;
 const page=()=>{const q=Q[k];el.innerHTML=`<div class="l6-mh"><h1>蘇軾的心情　${k+1}／${n}</h1><p class="sub">看這一段字，在下面的格子裡上下拖出他的心情</p></div><div class="grow l6-md"><div class="l6-mimg" data-clip><img src="${pic(q.f)}" alt="寒食帖局部：${q.text}"></div><div class="col l6-story"><p class="l6-q">「${q.text}」</p>${STORY[k].map(t=>`<p>${t}</p>`).join('')}</div><div class="col l6-pick"><p class="l6-lab">字的大小</p><div class="l6-g3">${[1,2,3].map(v=>`<button class="bt l6-s ${sz[k]===v?'on':''}" data-sz="${v}">${LV[0][v-1]}</button>`).join('')}</div><p class="l6-lab">下筆輕重</p><div class="l6-g3">${[1,2,3].map(v=>`<button class="bt l6-s ${wt[k]===v?'on':''}" data-wt="${v}">${LV[1][v-1]}</button>`).join('')}</div><div class="row">${k?'<button class="bt l" data-prev>上一段</button>':''}<button class="bt g" data-next ${ready()?'':'disabled'}>${k<n-1?'下一段':'看我的曲線'}</button></div></div></div><div class="l6-cw"><div class="l6-ax"><b>很激動</b><b>很平靜</b></div><div class="l6-chart" data-clip><svg viewBox="0 0 1000 240" preserveAspectRatio="none"></svg><div class="l6-dots"></div></div></div>`;
  chart();const c=$('.l6-chart',el);const set=e=>{const r=c.getBoundingClientRect();m[k]=Math.max(0,Math.min(1,1-((e.clientY-r.top)/r.height*240-20)/200));chart();$('[data-next]',el).disabled=!ready()};
  c.onpointerdown=e=>{drag=true;try{c.setPointerCapture(e.pointerId)}catch{}set(e)};c.onpointermove=e=>drag&&set(e);c.onpointerup=c.onpointercancel=()=>drag=false};
 const final=()=>{const ref=REF.map(([a,b])=>(a+b-2)/4),same=Q.filter((_,i)=>Math.abs(sz[i]-REF[i][0])<=0&&Math.abs(wt[i]-REF[i][1])<=0).length;
  el.innerHTML=`${H('心情曲線疊上字形','從右往左看：金線是你們拖的心情，紅虛線是字的大小輕重')}<div class="l6-strip">${[...Q].map((q,i)=>`<figure style="order:${n-i}"><img src="${pic(q.f)}" alt="${q.text}"><figcaption><b>${q.text.split('・')[0]}</b>你們：${LV[0][sz[i]-1]}・${LV[1][wt[i]-1]}<br>參考：${LV[0][REF[i][0]-1]}・${LV[1][REF[i][1]-1]}</figcaption></figure>`).join('')}<svg viewBox="0 0 1000 240" preserveAspectRatio="none">${curve(m,'stroke="#000a" stroke-width="16" stroke-linecap="round"')}${curve(m,'stroke="#ffd15c" stroke-width="9" stroke-linecap="round"')}${curve(ref,'stroke="#fff" stroke-width="9"')}${curve(ref,'stroke="#d5261c" stroke-width="5" stroke-dasharray="14 10"')}</svg></div><p class="say">六段裡有 ${same} 段，大小輕重和參考完全一樣。字越寫越大、越重，像心情越壓越滿。後來他在黃州開墾東坡，自稱「東坡居士」。</p><div class="row"><button class="bt g" data-again>重畫一次</button><button class="bt l" data-prev2>回上一段</button></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.sz){sz[k]=+d.sz;$$('[data-sz]',el).forEach(q=>q.classList.toggle('on',q===b));$('[data-next]',el).disabled=!ready()}else if(d.wt){wt[k]=+d.wt;$$('[data-wt]',el).forEach(q=>q.classList.toggle('on',q===b));$('[data-next]',el).disabled=!ready()}
  else if('next'in d){if(k<n-1){k++;page()}else final()}else if('prev'in d){k--;page()}else if('prev2'in d)page();else if('again'in d){k=0;m.fill(null);sz.fill(null);wt.fill(null);page()}};
 page()}};

/* ── 5 皇帝蓋章蓋不停 ── 座標是圖 1150×942 的像素 */
const KW=1150,KH=942,CAT=['王羲之信裡的字','後人寫的字','後人蓋的章'];
const QS=[{r:[762,175,990,832],a:0,e:'這是王羲之寫給朋友的信：「快雪時晴」。現在看到的是唐代人描出來的摹本。'},
 {r:[505,115,645,305],a:1,e:'大大的「神」字是乾隆皇帝寫的，稱讚這件作品。'},
 {r:[252,150,378,264],a:2,e:'「古稀天子」圓印，乾隆七十歲以後用的。'},
 {r:[205,205,462,835],a:1,e:'元代書法家趙孟頫奉命寫的跋，寫在王羲之之後快一千年。'},
 {r:[688,490,752,795],a:0,e:'「山陰張侯」也是帖本身的四個字，和正文一起傳下來。'},
 {r:[64,618,144,698],a:2,e:'「乾隆御玩」：乾隆表示「我把玩過」。'},
 {r:[632,28,1062,150],a:1,e:'帖的上方是後人題的詩，署名「御筆」，是皇帝寫的。'}];
const BOXES={seal:[[268,320,352,432],[146,558,216,632],[66,720,142,800],[595,305,642,362],[578,408,646,506],[588,556,642,632],[590,760,640,842],[682,215,742,300],[672,330,752,422],[1000,370,1048,470],[1040,295,1068,350],[1055,480,1112,592],[1058,640,1112,718],[1072,755,1150,836],[484,696,530,796],[520,590,574,650]],
 qseal:[[250,148,378,264],[66,618,144,698],[1064,160,1150,300]]};
const LAY=[{t:'元代：趙孟頫寫跋',clean:[[148,170,575,842]]},{t:'歷代收藏家蓋收藏印',orig:BOXES.seal},{t:'清代：乾隆寫一個大大的「神」',orig:[[505,100,645,305]]},{t:'乾隆蓋上自己的印',orig:BOXES.qseal},{t:'題詩、題記越寫越多',clean:[[50,22,524,150],[628,22,1064,150],[56,165,148,560],[1068,300,1112,470]]},{t:'現在的樣子',orig:[[0,0,1150,942]]}];
const PINS=[{x:314,y:206,t:'古稀天子',n:'圓印。乾隆七十歲以後用的。',f:'cl_seal_guxi'},{x:1106,y:228,t:'乾隆御覽之寶',n:'橢圓印。表示乾隆看過。',f:'cl_seal_qianlong'},{x:104,y:657,t:'乾隆御玩',n:'方印。表示乾隆把玩欣賞過。'},{x:104,y:761,t:'歷代收藏印',n:'一代一代的收藏者，都想留下自己的記號。'}];
const slice=(f,[a,b,c,d])=>`<i style="left:${a/KW*100}%;top:${b/KH*100}%;width:${(c-a)/KW*100}%;height:${(d-b)/KH*100}%;background-image:url(${pic(f)});background-size:${KW/(c-a)*100}% ${KH/(d-b)*100}%;background-position:${a/(KW-(c-a)||1)*100}% ${b/(KH-(d-b)||1)*100}%"></i>`;
const boxCss=([a,b,c,d])=>`left:${a/KW*100}%;top:${b/KH*100}%;width:${(c-a)/KW*100}%;height:${(d-b)/KH*100}%`;
const emperor={t:'皇帝蓋章蓋不停',m:5,n:['先猜：框起來的地方，是王羲之時代就有的嗎？','拉滑桿時問：少了這些章，畫面有什麼不一樣？','最後討論：可以在古畫上蓋章嗎？兩邊都請人說理由。'],d(el){
 let tab=0,i=0,score=0,ans=null,lv=0,mine='靜觀',marks=[],vote=[0,0];const order=shuf(QS.map((_,j)=>j)).slice(0,5);
 const stage=inner=>`<div class="l6-kx"><div class="l6-fit" style="--r:${KW/KH}">${inner}</div></div>`;
 const img=`<img src="${pic('cl_kuaixue')}" alt="王羲之快雪時晴帖（唐人摹本）與後人的題跋印章">`;
 const draw=()=>{let left,right;
  if(tab===0){const end=i>=order.length,q=QS[order[Math.min(i,order.length-1)]];
   left=stage(img+(end?'':`<b class="l6-box" style="${boxCss(q.r)}"></b>`));
   right=end?`<p class="pts">${score}／${order.length}</p><p class="say">這張紙上，王羲之信裡的字其實只占一小塊。其他大多是後人加的。</p><button class="bt g" data-again>再猜一次</button>`:`<p class="l6-lab">第 ${i+1}／${order.length} 處：金框裡是什麼？</p>${CAT.map((c,j)=>`<button class="bt ${ans!=null&&j===q.a?'ok':ans===j?'no':''}" data-a="${j}" ${ans!=null?'disabled style="opacity:1"':''}>${c}${ans!=null&&j===q.a?'　✓':ans===j?'　✗':''}</button>`).join('')}${ans!=null?`<p class="say">${q.e}</p><button class="bt g" data-nextq>${i<order.length-1?'下一處':'看結果'}</button>`:''}`}
  else if(tab===1){left=stage(`<div class="l6-blank"></div>${slice('cl_l6_clean',[630,168,1068,842])}<div class="l6-layers"></div>${PINS.map((p,j)=>`<button class="l6-pin" data-pin="${j}" style="left:${p.x/KW*100}%;top:${p.y/KH*100}%" aria-label="${p.t}">？</button>`).join('')}`);
   right=`<p class="l6-lab">往右拉，看後人一步步加上去（示意）</p><input type="range" min="0" max="${LAY.length}" step="1" value="${lv}" aria-label="後人加上的印章與題字"><p class="l6-now"></p><div class="l6-info5"><p>滑到最右邊，點「？」看是誰的章。</p></div>`}
  else{left=stage(img+marks.map(mk).join(''));
   right=`<p class="l6-lab">換你當收藏家：選一枚章，點圖蓋下去</p><div class="l6-g3">${['靜觀','寶藏','到此一看'].map(t=>`<button class="bt l6-s ${mine===t?'on':''}" data-mine="${t}">${t}</button>`).join('')}</div><button class="bt l6-s" data-clear>把我的章拿掉</button><p class="l6-q">可以在古畫上蓋章嗎？</p><div class="l6-g2">${['可以','不可以'].map((t,j)=>`<button class="bt" data-vote="${j}">${t}<b>${vote[j]}</b> 票</button>`).join('')}</div><p>可以：印章記下誰收藏過，也成了作品歷史。<br>不可以：會蓋住畫面，原來的樣子回不去。</p><p>今天的博物館，不會再往文物上蓋章。</p>`}
  el.innerHTML=`<div class="l6-kh"><h1>皇帝蓋章蓋不停</h1><div class="row">${bts('tab',[[0,'① 猜是誰的'],[1,'② 章越蓋越多'],[2,'③ 你來收藏']],tab)}</div></div><div class="grow l6-kg">${left}<div class="col l6-kr">${right}</div></div>`;
  if(tab===1){const r=$('input',el);r.oninput=()=>{lv=+r.value;layers()};layers()}
  if(tab===2){const f=$('.l6-fit',el);f.onpointerdown=e=>{const b=f.getBoundingClientRect(),m={x:(e.clientX-b.left)/b.width*100,y:(e.clientY-b.top)/b.height*100,t:mine};marks.push(m);if(marks.length>20){marks.shift();$('.l6-mk',f).remove()}f.insertAdjacentHTML('beforeend',mk(m))}}};
 const mk=m=>`<span class="l6-mk" style="left:${m.x}%;top:${m.y}%">${seal(m.t,{white:m.t!=='靜觀',shape:'sq'})}</span>`;
 const layers=()=>{$('.l6-layers',el).innerHTML=LAY.slice(0,lv).map(l=>(l.clean||[]).map(r=>slice('cl_l6_clean',r)).join('')+(l.orig||[]).map(r=>slice('cl_kuaixue',r)).join('')).join('');$('.l6-now',el).textContent=lv?`${lv}／${LAY.length}　${LAY[lv-1].t}`:'0　只有王羲之那封信（摹本）';$$('.l6-pin',el).forEach(p=>p.hidden=lv<LAY.length)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.tab!=null){tab=+d.tab;draw()}else if(d.a!=null){ans=+d.a;if(ans===QS[order[i]].a)score++;draw()}else if('nextq'in d){i++;ans=null;draw()}else if('again'in d){i=0;score=0;ans=null;order.splice(0,5,...shuf(QS.map((_,j)=>j)).slice(0,5));draw()}
  else if(d.pin!=null){const p=PINS[+d.pin];$('.l6-info5',el).innerHTML=`${p.f?`<img src="${pic(p.f)}" alt="${p.t}">`:''}<p><b>${p.t}</b><br>${p.n}</p>`}
  else if(d.mine){mine=d.mine;$$('[data-mine]',el).forEach(q=>q.classList.toggle('on',q===b))}else if('clear'in d){marks=[];$$('.l6-mk',el).forEach(q=>q.remove())}else if(d.vote!=null){vote[+d.vote]++;$('b',b).textContent=vote[+d.vote]}};
 draw()}};

/* ── 6 替字配聲音 ── */
const box=(x,y,w,h)=>[[x,y-h],[x-w,y-h*.4],[x+w,y-h*.2],[x-w*.6,y+h*.2],[x+w*.7,y+h*.5],[x,y+h]];
const RH=[
 {t:'宋徽宗〈穠芳詩〉',style:'楷書',f:'cl_huizong',w:1190,h:809,beat:'slow',why:'一筆一畫分開寫，停頓清楚。',path:[[84,25],[84,73],[50,25],[50,73],[20,25],[20,73]].flatMap(([x,y])=>box(x,y,8,18))},
 {t:'王羲之〈快雪時晴帖〉',style:'行書',f:'cl_kuaixue',w:1150,h:942,crop:[630,168,1068,842],beat:'mid',why:'從容往下走，有的連、有的停。',path:[[83,[24,31,39,47,55,63,72,82]],[75.5,[24,32,40,48,57,66,74,84]],[68.5,[24,31,38,45]],[63,[57,64,72,80]]].flatMap(([x,ys])=>ys.flatMap(y=>[[x-1.6,y-2.4],[x+2,y-.6],[x-1.8,y+1],[x+.8,y+2.8]]))},
 {t:'懷素〈自敘帖〉',style:'狂草',f:'cl_zixu',w:1135,h:765,beat:'fast',why:'一氣連下去，忽大忽小，停不下來。',path:[[66,[18,33,48,64,82]],[54.5,[21,33,47,63,79,90]],[43,[20,36,50,65,83]],[33,[14,30,45,60,76,89]],[18.5,[15,33,51,64,82]],[6.5,[17,33,49,66,85]]].flatMap(([x,ys])=>ys.flatMap((y,i)=>{const s=i%2?-1:1;return[[x+s*1.5,y-6],[x-s*4,y-1],[x+s*4,y+1],[x-s*2,y+5]]}))}];
function beat(){let ac,tid,master;
 const stop=()=>{clearTimeout(tid);tid=0;if(master){try{master.disconnect()}catch{}master=null}};
 const hit=(t,f,v,d,type='sine')=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+d);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.02)};
 // [拍點(秒), 音高, 音量, 長度]
 const PAT={slow:{len:4,n:[[0,110,.9,.7],[1,200,.35,.25],[2,110,.8,.7],[3,200,.35,.25]]},
  mid:{len:2.4,n:[[0,130,.9,.4],[.6,260,.45,.18],[.9,260,.3,.15],[1.2,130,.8,.4],[1.8,260,.5,.18]]},
  fast:{len:3,n:[[0,150,.9,.2],[.14,300,.3,.1],[.28,300,.4,.1],[.42,330,.5,.1],[.56,150,.9,.3],[1.05,420,.6,.1],[1.15,420,.6,.1],[1.25,420,.7,.1],[1.35,110,1,.8],[2.2,300,.4,.1],[2.3,340,.5,.1],[2.4,390,.6,.1],[2.5,460,.7,.1],[2.62,140,1,.35]]}};
 return{stop,play(k,times=3){stop();try{ac=ac||new (window.AudioContext||webkitAudioContext)();ac.resume();master=ac.createGain();master.gain.value=.6;master.connect(ac.destination);const p=PAT[k],t0=ac.currentTime+.05;for(let r=0;r<times;r++)for(const [t,f,v,d] of p.n)hit(t0+r*p.len+t,f,v,d,k==='fast'?'triangle':'sine');if(times>40)return}catch{}},
  close(){stop();try{ac?.close()}catch{}ac=null}}}
const SPD={slow:'慢節奏',mid:'中節奏',fast:'快節奏'};
const rhythm={t:'替字配聲音',m:4,n:['三段節奏各放一次，全班閉眼聽。先不要看字。','讓學生用手打拍子，再決定配哪一件。沒有標準心情，但要說理由。','光點只示意「從右到左、由上到下」的順序，不是逐筆還原。老師版配法不是標準答案。'],d(el){
 const order=shuf(['slow','mid','fast']),B=beat();let cur=0,pick=[null,null,null],phase=0,raf=0,playing=-1,tm=0;
 const stopAll=()=>{cancelAnimationFrame(raf);raf=0;clearTimeout(tm);B.stop();playing=-1};
 const view=()=>{stopAll();
  el.innerHTML=`<div class="l6-rh">${H('替字配聲音',phase?'看光點走：眼睛跟著它，聽聽節奏':'先聽三段節奏，再替每件作品配一段')}<div class="row l6-snd">${order.map((k,i)=>`<button class="bt" data-play="${i}">▶ 節奏 ${'甲乙丙'[i]}</button>`).join('')}</div></div><div class="grow l6-works">${RH.map((w,i)=>`<div class="l6-work col"><div class="l6-img" data-clip><div class="l6-fit" style="--r:${w.crop?(w.crop[2]-w.crop[0])/(w.crop[3]-w.crop[1]):w.w/w.h}"><img src="${pic(w.f)}" alt="${w.t}" ${w.crop?`style="width:${w.w/(w.crop[2]-w.crop[0])*100}%;height:${w.h/(w.crop[3]-w.crop[1])*100}%;left:${-w.crop[0]/(w.crop[2]-w.crop[0])*100}%;top:${-w.crop[1]/(w.crop[3]-w.crop[1])*100}%;max-width:none"`:''}><svg viewBox="0 0 100 100" preserveAspectRatio="none"></svg><i class="l6-dot" hidden></i></div></div><p><b>${w.style}</b>　${w.t}</p>${phase?`<p class="l6-res">${order[pick[i]]===w.beat?'✓ 你們和老師版一樣：':'✗ 老師版配的是：'}${SPD[w.beat]}<small>${w.why}</small></p><button class="bt g" data-go="${i}">▶ 看書寫順序</button>`:`<div class="l6-g3">${[0,1,2].map(k=>`<button class="bt l6-s ${pick[i]===k?'on':''}" data-pk="${i},${k}">${'甲乙丙'[k]}</button>`).join('')}</div>`}</div>`).join('')}</div><div class="row">${phase?'<button class="bt l" data-again>重新配一次</button><span class="say">快慢、輕重、停頓：書法和音樂一樣有節奏。</span>':`<button class="bt g" data-done ${pick.includes(null)?'disabled':''}>公布配法</button>`}</div>`};
 const go=i=>{stopAll();$$('.l6-fit svg',el).forEach(q=>q.innerHTML='');$$('.l6-dot',el).forEach(q=>q.hidden=true);const w=RH[i],box=$$('.l6-fit',el)[i],svg=$('svg',box),dot=$('.l6-dot',box);const C=w.crop||[0,0,w.w,w.h],pts=w.path.map(([x,y])=>[(x*w.w/100-C[0])/(C[2]-C[0])*100,(y*w.h/100-C[1])/(C[3]-C[1])*100]),dur={slow:12000,mid:8000,fast:5000}[w.beat];
  B.play(w.beat,Math.ceil(dur/({slow:4,mid:2.4,fast:3}[w.beat]*1000)));
  const L=[0];for(let k=1;k<pts.length;k++){const a=pts[k-1],b=pts[k];L.push(L[k-1]+Math.hypot((b[0]-a[0])*(C[2]-C[0]),(b[1]-a[1])*(C[3]-C[1])))}const tot=L.at(-1);
  svg.innerHTML='<polyline fill="none" stroke="#e0362a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" opacity=".8"/>';const pl=svg.firstChild;dot.hidden=false;const t0=performance.now();
  const step=now=>{let u=Math.min(1,(now-t0)/dur);if(still)u=1;
   let e=u;if(w.beat==='fast')e=Math.min(1,Math.max(0,u+.035*Math.sin(u*38)));else if(w.beat==='slow')e=u+.012*Math.sin(u*75);e=Math.min(1,Math.max(0,e));
   const d=e*tot;let k=1;while(k<pts.length-1&&L[k]<d)k++;const f=(d-L[k-1])/((L[k]-L[k-1])||1),x=pts[k-1][0]+(pts[k][0]-pts[k-1][0])*f,y=pts[k-1][1]+(pts[k][1]-pts[k-1][1])*f;
   const from=d-tot*(w.beat==='slow'?.09:.06);let j=1;while(j<k&&L[j]<from)j++;pl.setAttribute('points',[...pts.slice(j,k),[x,y]].map(p=>p.join(',')).join(' '));dot.style.left=x+'%';dot.style.top=y+'%';if(u<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.play!=null){cancelAnimationFrame(raf);B.play(order[+d.play],2)}
  else if(d.pk){const[i,k]=d.pk.split(',').map(Number);pick[i]=k;$$(`[data-pk^="${i},"]`,el).forEach(q=>q.classList.toggle('on',q===b));const dn=$('[data-done]',el);if(dn)dn.disabled=pick.includes(null)}
  else if('done'in d){phase=1;view()}else if('again'in d){phase=0;pick=[null,null,null];view()}else if(d.go!=null)go(+d.go)};
 view();return()=>{stopAll();B.close()}}};

/* ── 7 刻一枚我的印章 ── */
const carve=x1({t:'刻一枚我的印章',m:6,n:['朱文：字是紅的。白文：字是白的，底是紅的。','古人的印章刻篆書，這裡用現代字型，只是示意。','請兩位學生上台各刻一枚，說說為什麼選這個字。'],d(el){
 const SUR=[...'陳林黃張李王吳劉蔡楊許鄭謝郭洪邱曾廖賴徐周葉蘇莊'],LUCK=['長樂','大吉','平安','如意','知足','康寧','好學','日新','心想事成','福壽'],TAIL=['','印','氏','之印','藏書'];
 let white=true,shape='sq',tab=0,sur='陳',tail='印',luck='長樂',count=0;const SH=[['sq','方'],['circle','圓'],['oval','橢圓'],['tall','長方'],['gourd','葫蘆']];
 const txt=()=>tab?luck:(sur+tail).slice(0,4);
 el.innerHTML=`${H('刻一枚我的印章','選一選，再點右邊的紙，蓋下去')}<div class="grow l6-cv"><div class="l6-set col"><div class="l6-g2">${bts('w',[[1,'白文'],[0,'朱文']],1)}</div><div class="l6-g5">${bts('sh',SH,'sq')}</div><div class="l6-g2">${bts('tab',[[0,'刻姓氏'],[1,'刻吉祥話']],0)}</div><div class="l6-words col"></div></div><div class="l6-pre col ctr"><p class="l6-lab">你的印章</p><div class="l6-big"></div><button class="bt l6-s" data-clear>換一張紙</button></div><div class="l6-sheet l6-paper" data-clip><span class="l6-tip">點這裡蓋章</span></div></div>`;
 const paper=$('.l6-paper',el);
 const words=()=>{$('.l6-words',el).innerHTML=tab?`<div class="l6-g2">${bts('lk',LUCK.map(t=>[t,t]),luck)}</div>`:`<div class="l6-g6">${bts('su',SUR.map(t=>[t,t]),sur)}</div><div class="l6-g5">${bts('tl',TAIL.map(t=>[t,t||'不加']),tail)}</div>`};
 const pre=()=>$('.l6-big',el).innerHTML=seal(txt(),{white,shape});words();pre();
 paper.onpointerdown=e=>{const b=paper.getBoundingClientRect(),s=17*REM(),d=document.createElement('div');d.className='l6-mark';d.innerHTML=seal(txt(),{white,shape});d.style.cssText=`left:${Math.min(b.width-s/2,Math.max(s/2,e.clientX-b.left))}px;top:${Math.min(b.height-s/2,Math.max(s/2,e.clientY-b.top))}px;width:${s}px;height:${s}px;--a:${(Math.random()*6-3).toFixed(1)}deg`;paper.append(d);$('.l6-tip',el).hidden=true;if(++count>30)$('.l6-mark',paper).remove()};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,mark=k=>$$(`[data-${k}]`,el).forEach(q=>q.classList.toggle('on',q===b));
  if(d.w!=null){white=d.w==='1';mark('w')}else if(d.sh){shape=d.sh;mark('sh')}else if(d.tab!=null){tab=+d.tab;mark('tab');words()}else if(d.su){sur=d.su;mark('su')}else if(d.tl!=null){tail=d.tl;mark('tl')}else if(d.lk){luck=d.lk;mark('lk')}else if('clear'in d){$$('.l6-mark',paper).forEach(x=>x.remove());$('.l6-tip',el).hidden=false;return}else return;pre()};
}});

/* ── 8 雙鉤高手 ── */
const hook=x1({t:'雙鉤高手',m:5,n:['雙鉤：沿字的邊緣描線。廓填：在框裡填墨。','王羲之的真跡都沒有留下來，今天看到的多是摹本和刻本。','問：描得再像，和原來寫的有什麼不一樣？'],d(el){
 const CH=['快','雪','永','和'];let ch='快',step=0,cv,g,mask,ink,edge=[],hit=[],S=0,W=0,HH=0,dpr=1,P2=new Map,score=[0,0];
 el.innerHTML=`${H('雙鉤高手','第一步描邊，第二步填墨，做出一個「複製字」')}<div class="grow l6-hk"><div class="l6-side col"><div class="l6-g4">${bts('ch',CH.map(c=>[c,c]),ch)}</div><p class="l6-steps"></p><button class="bt g" data-next></button><button class="bt l6-s" data-redo>這一步重來</button></div><div class="l6-sheet" data-clip><canvas class="l6-bg"></canvas><canvas class="l6-live"></canvas></div><div class="l6-info col"></div></div>`;
 const sheet=$('.l6-sheet',el),bgc=$('.l6-bg',el),top=$('.l6-live',el);
 const glyph=(x,color,dx=0)=>{x.fillStyle=color;x.font=`900 ${S}px ${KAI}`;x.textAlign='center';x.textBaseline='middle';x.fillText(ch,W/2+dx,HH/2+S*.03)};
 const off=()=>{const c=document.createElement('canvas');c.width=W*dpr;c.height=HH*dpr;const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return[c,x]};
 const paintBg=()=>{const x=sizeCv(bgc,W,HH);if(step<2)glyph(x,step?'#0000':'#8a7a6a55')};
 const info=()=>{const s=['① 沿著淡色字的邊緣描一圈','② 在你描的框裡塗墨，塗到滿','③ 完成！'];$('.l6-steps',el).textContent=s[step];$('[data-next]',el).textContent=['描好了，填墨','填好了，看結果','換一個字'][step];
  $('.l6-info',el).innerHTML=step<2?`<p class="l6-meter">${step?'填墨':'描邊'}完成度<b>0%</b></p><div class="meter"><i style="width:0"></i></div><p>唐代人把半透明的紙蓋在真跡上，用細線勾出字的邊，再填墨。這叫<b>雙鉤廓填</b>。</p>`:`<p class="l6-meter">描邊 <b>${score[0]}%</b></p><p class="l6-meter">填墨 <b>${score[1]}%</b></p><p class="say">${score[0]+score[1]>150?'唐代摹書手也要點頭了！':score[0]+score[1]>90?'很像了，細節再收一收。':'慢一點、貼著邊，會更像。'}</p><p>王羲之的真跡沒有流傳下來。靠著雙鉤廓填和刻帖，一千多年後我們還看得到他的字樣。</p>`};
 const meter=v=>{const b=$('.l6-info .l6-meter b',el);if(b){b.textContent=v+'%';$('.l6-info .meter i',el).style.width=v+'%'}};
 const reset=all=>{P2.clear();W=sheet.clientWidth;HH=sheet.clientHeight;dpr=Math.min(2,devicePixelRatio||1);S=Math.min(W,HH)*.86;g=sizeCv(top,W,HH);
  [mask,]=(()=>{const[c,x]=off();glyph(x,'#000');return[c]})();
  const data=mask.getContext('2d').getImageData(0,0,mask.width,mask.height).data,mw=mask.width,mh=mask.height,A=(x,y)=>x>=0&&y>=0&&x<mw&&y<mh&&data[((y|0)*mw+(x|0))*4+3]>127;
  edge=[];const k=Math.max(3,Math.round(6*dpr));for(let y=0;y<mh;y+=k)for(let x=0;x<mw;x+=k)if(A(x,y)&&!(A(x-k,y)&&A(x+k,y)&&A(x,y-k)&&A(x,y+k)))edge.push([x/dpr,y/dpr]);
  if(all){step=0;[ink,]=(()=>{const[c]=off();return[c]})();hit=new Array(edge.length).fill(0);score=[0,0]}paintBg();paintTop();info()};
 let strokes=[],fill;
 const paintTop=()=>{g.clearRect(0,0,W,HH);if(step>=1&&fill){g.drawImage(fill[0],0,0,W,HH)}g.strokeStyle=step===2?'#14100e':'#b3261e';g.lineWidth=step===2?1.2:Math.max(3,.35*REM());g.lineCap=g.lineJoin='round';for(const s of strokes){g.beginPath();s.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));if(s.length===1)g.lineTo(s[0][0]+.1,s[0][1]);g.stroke()}};
 const fresh=()=>{fill=off()};
 const cover=()=>{const d=fill[1].getImageData(0,0,fill[0].width,fill[0].height).data,m=mask.getContext('2d').getImageData(0,0,mask.width,mask.height).data;let a=0,n=0;for(let i=3;i<m.length;i+=4*13){if(m[i]>127){a++;if(d[i]>100)n++}}return a?Math.min(100,Math.round(n/a*108)):0};
 const pos=e=>{const b=top.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 const mark=(p)=>{const r=1.6*REM();edge.forEach((q,i)=>{if(!hit[i]&&Math.hypot(q[0]-p[0],q[1]-p[1])<r)hit[i]=1});score[0]=Math.round(hit.filter(Boolean).length/(edge.length||1)*100);
  // 亂塗不加分：線離字邊太遠會扣
  let far=0,tot=0;for(const s of strokes)for(let i=0;i<s.length;i+=3){tot++;if(!edge.some(q=>Math.abs(q[0]-s[i][0])<r&&Math.abs(q[1]-s[i][1])<r))far++}score[0]=Math.round(score[0]*(1-(tot?far/tot:0)))};
 const dab=(a,b)=>{const x=fill[1];x.save();x.strokeStyle='#14100e';x.lineCap='round';x.lineWidth=4.2*REM();x.beginPath();x.moveTo(...a);x.lineTo(b[0]+.1,b[1]);x.stroke();x.restore();x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(mask,0,0);x.restore()};
 top.onpointerdown=e=>{if(step>1)return;try{top.setPointerCapture(e.pointerId)}catch{}const p=pos(e);if(step===0){const s=[p];strokes.push(s);P2.set(e.pointerId,s)}else{P2.set(e.pointerId,[p]);dab(p,p)}paintTop()};
 top.onpointermove=e=>{const s=P2.get(e.pointerId);if(!s)return;const p=pos(e);if(step===0){s.push(p)}else{dab(s.at(-1),p);s[0]=p}paintTop()};
 top.onpointerup=top.onpointercancel=e=>{const s=P2.get(e.pointerId);if(!s)return;P2.delete(e.pointerId);if(step===0){for(const p of s)mark(p);meter(score[0])}else{score[1]=cover();meter(score[1])}};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.ch){ch=d.ch;$$('[data-ch]',el).forEach(q=>q.classList.toggle('on',q===b));strokes=[];fresh();reset(1)}
  else if('redo'in d){if(step===0){strokes=[];hit.fill(0);score[0]=0;paintTop();meter(0)}else if(step===1){fresh();score[1]=0;paintTop();meter(0)}else{strokes=[];fresh();reset(1)}}
  else if('next'in d){if(step===0){step=1;paintBg();paintTop();info()}else if(step===1){score[1]=cover();step=2;paintTop();info()}else{ch=CH[(CH.indexOf(ch)+1)%CH.length];$$('[data-ch]',el).forEach(q=>q.classList.toggle('on',q.dataset.ch===ch));strokes=[];fresh();reset(1)}}};
 const start=()=>{strokes=[];W=sheet.clientWidth;HH=sheet.clientHeight;dpr=Math.min(2,devicePixelRatio||1);fresh();reset(1)};
 start();document.fonts?.ready.then(()=>sheet.isConnected&&!strokes.length&&reset(1))}});

LES[6]={wall:'#3b3531',deep:'#1b1715',home:'cl_hs4',homePos:'50% 45%',
 cover:{h:'看不懂的字<br>也很好看',p:'一個字都認不得，為什麼還是覺得它很美？',img:'cl_zixu',pos:'62% 50%',alt:'懷素自敘帖開頭的草書',n:['先問：你看過最「看不懂」的字是什麼？','按右下角「下一頁」開始。']},
 items:D.items,quiz:D.quiz,acts:[warm,five,guess,mood,emperor,rhythm,carve,hook]};
}

;
/* ch/d8.js */
// 第 8 節　佛陀形影（內容組）。座標為百分比，原點在圖的左上角。
window.D8={
 "items": [
  {
   "t": "太和元年佛",
   "d": "北魏太和元年（477）・銅鎏金・高40.3公分",
   "pos": "50% 45%",
   "th": "bd_taihe",
   "ext": "院藏延伸",
   "src": "國立故宮博物院　購銅000117",
   "im": [
    {
     "f": "bd_taihe",
     "w": 740,
     "h": 988,
     "c": "北魏太和元年　釋迦牟尼佛坐像（正面）",
     "s": [
      {
       "x": 51,
       "y": 23,
       "t": "火焰背光",
       "n": "背後刻滿一圈圈往上竄的火焰。"
      },
      {
       "x": 51,
       "y": 41,
       "t": "肉髻",
       "n": "頭頂隆起的部分，是佛的特徵。"
      },
      {
       "x": 44,
       "y": 46,
       "t": "小坐佛",
       "n": "內圈排著幾尊小小的坐佛。"
      },
      {
       "x": 42,
       "y": 58,
       "t": "施無畏印",
       "n": "右手掌心向外，意思是別害怕。"
      },
      {
       "x": 64,
       "y": 63,
       "t": "握住衣角",
       "n": "左手抓著袈裟，不是禪定印。"
      },
      {
       "x": 38,
       "y": 77,
       "t": "護座獅子",
       "n": "座的兩邊各蹲著一隻小獅子。"
      }
     ]
    },
    {
     "f": "bd_taihe_back",
     "w": 740,
     "h": 988,
     "c": "背面：背光後面刻了一層層佛傳故事",
     "s": [
      {
       "x": 51,
       "y": 26,
       "t": "二佛並坐",
       "n": "塔裡兩尊佛並排坐，出自《法華經》。"
      },
      {
       "x": 34,
       "y": 30,
       "t": "對談",
       "n": "上層兩側是維摩詰和文殊的問答。"
      },
      {
       "x": 51,
       "y": 43,
       "t": "第一次說法",
       "n": "中層是佛在鹿野苑第一次說法。"
      },
      {
       "x": 53,
       "y": 58,
       "t": "誕生",
       "n": "下層是太子誕生的故事。"
      },
      {
       "x": 50,
       "y": 86,
       "t": "銘文",
       "n": "刻著年月日，還有造像人的心願。"
      }
     ]
    },
    {
     "f": "bd_taihe_birth",
     "w": 1150,
     "h": 504,
     "c": "背面下層放大：太子誕生和沐浴",
     "s": [
      {
       "x": 31,
       "y": 20,
       "t": "龍王",
       "n": "龍在上方吐水，為太子洗浴。"
      },
      {
       "x": 31,
       "y": 52,
       "t": "沐浴",
       "n": "剛出生的太子站著接受沐浴。"
      },
      {
       "x": 56,
       "y": 40,
       "t": "指天指地",
       "n": "一手向上、一手向下。"
      },
      {
       "x": 73,
       "y": 48,
       "t": "樹下誕生",
       "n": "摩耶夫人手扶著大樹。"
      }
     ]
    }
   ],
   "x": [
    [
     "先看正面：右手比什麼？左手抓什麼？",
     "再看背面：你能找到幾個小人？"
    ],
    [
     "為什麼要在看不到的背面刻這麼多故事？",
     "如果你是造像的人，想刻下什麼願望？"
    ],
    [
     "底座銘文寫著太和元年九月十日，在安熹縣（今河北定州一帶）造像。",
     "造像人希望家人平安，過世的親人能往生善處。"
    ]
   ]
  },
  {
   "t": "龍藏經",
   "d": "清康熙八年（1669）・磁青紙泥金・經葉約33×87.5公分",
   "pos": "50% 55%",
   "th": "bd_long_all",
   "src": "國立故宮博物院　清康熙《藏文龍藏經》",
   "im": [
    {
     "f": "bd_long_all",
     "w": 1300,
     "h": 667,
     "c": "龍藏經一函：護經板、經葉、經衣和捆經帶",
     "s": [
      {
       "x": 15,
       "y": 53,
       "t": "外護經板",
       "n": "厚木板上紅漆描金，保護整函。"
      },
      {
       "x": 42,
       "y": 15,
       "t": "經衣經被",
       "n": "黃色的布和棉被，一層層包住。"
      },
      {
       "x": 56,
       "y": 32,
       "t": "經葉",
       "n": "深藍色紙上寫金色藏文。"
      },
      {
       "x": 50,
       "y": 51,
       "t": "側面彩繪",
       "n": "一疊經葉的側面也畫了圖案。"
      },
      {
       "x": 56,
       "y": 72,
       "t": "內護經板",
       "n": "有佛畫像、金字和寶石。"
      },
      {
       "x": 91,
       "y": 44,
       "t": "捆經帶",
       "n": "彩色長帶把整函綁緊。"
      }
     ]
    },
    {
     "f": "bd_long_board",
     "w": 1085,
     "h": 287,
     "c": "內護經板：佛畫像、金色藏文和寶石",
     "s": [
      {
       "x": 46,
       "y": 13,
       "t": "經簾",
       "n": "紅色絲簾，蓋住畫像保護它。"
      },
      {
       "x": 18,
       "y": 52,
       "t": "彩繪尊像",
       "n": "金色拱框裡畫著佛教尊像。"
      },
      {
       "x": 48,
       "y": 50,
       "t": "金色藏文",
       "n": "凸起的金字，寫著禮敬的話。"
      },
      {
       "x": 31,
       "y": 70,
       "t": "寶石",
       "n": "邊框鑲著一顆顆彩色寶石。"
      },
      {
       "x": 77,
       "y": 48,
       "t": "紅色尊像",
       "n": "另一邊的尊像，顏色很鮮明。"
      }
     ]
    }
   ],
   "x": [
    [
     "數一數：一函經書包了哪些東西？",
     "找找看：寶石藏在哪裡？"
    ],
    [
     "為什麼經書要包這麼多層？",
     "你會怎麼保護最重要的一本書？"
    ],
    [
     "康熙年間，孝莊太皇太后下令修造這部藏文大藏經。",
     "全套一百零八函，南院一次展一函，每三個月換一函。"
    ]
   ]
  },
  {
   "t": "唐代觀音",
   "d": "唐（八世紀）・銅鎏金・高31公分",
   "pos": "50% 28%",
   "th": "bd_guanyin_tang",
   "ext": "院藏延伸",
   "src": "國立故宮博物院　購銅000126",
   "im": [
    {
     "f": "bd_guanyin_tang",
     "w": 465,
     "h": 988,
     "c": "唐　青銅鎏金觀音菩薩立像",
     "s": [
      {
       "x": 49,
       "y": 22,
       "t": "頭頂化佛",
       "n": "寶冠上坐著一尊小佛。"
      },
      {
       "x": 49,
       "y": 8,
       "t": "鏤空頭光",
       "n": "花草紋一圈，邊上冒著火焰。"
      },
      {
       "x": 26,
       "y": 34,
       "t": "楊柳枝",
       "n": "右手舉著楊柳枝。"
      },
      {
       "x": 66,
       "y": 58,
       "t": "寶瓶",
       "n": "左手提著小瓶子。"
      },
      {
       "x": 50,
       "y": 45,
       "t": "瓔珞",
       "n": "胸前掛著華麗的長項鍊。"
      },
      {
       "x": 33,
       "y": 71,
       "t": "天衣飄帶",
       "n": "飄帶垂到腳邊，好像有風。"
      }
     ]
    },
    {
     "f": "bd_guanyin_tang_face",
     "w": 905,
     "h": 988,
     "c": "臉部放大：圓臉、細長眼、嘴角微揚",
     "s": []
    }
   ],
   "x": [
    [
     "先找頭頂的小佛像。",
     "祂左右手各拿什麼？"
    ],
    [
     "菩薩和佛的打扮哪裡不同？",
     "這張臉給你什麼感覺？"
    ],
    [
     "頭頂有化佛、手拿楊枝和淨瓶，常用來辨認觀音。",
     "菩薩是發願幫助眾生的修行者。"
    ]
   ]
  },
  {
   "t": "粉彩說法佛",
   "d": "清・瓷胎粉彩描金・佛身高26.7公分",
   "pos": "50% 40%",
   "th": "bd_shuofa",
   "ext": "院藏延伸",
   "src": "國立故宮博物院　故瓷006922",
   "im": [
    {
     "f": "bd_shuofa",
     "w": 746,
     "h": 988,
     "c": "清　粉彩描金說法印佛像",
     "s": [
      {
       "x": 49,
       "y": 29,
       "t": "藍色螺髻",
       "n": "頭頂隆起，頭髮塗成藍色。"
      },
      {
       "x": 49,
       "y": 36,
       "t": "白毫",
       "n": "眉心中間的一點。"
      },
      {
       "x": 46,
       "y": 52,
       "t": "說法印",
       "n": "右手手指圍成一個圈。"
      },
      {
       "x": 50,
       "y": 69,
       "t": "下方的手",
       "n": "左手掌心向上，放在腿前。"
      },
      {
       "x": 63,
       "y": 57,
       "t": "橘紅袈裟",
       "n": "鮮亮的顏色是用彩釉燒出來的。"
      },
      {
       "x": 50,
       "y": 84,
       "t": "蓮花座",
       "n": "粉紅色的花瓣一層一層。"
      }
     ]
    },
    {
     "f": "bd_shuofa_hand",
     "w": 853,
     "h": 988,
     "c": "手部放大：手指結圈",
     "s": []
    }
   ],
   "x": [
    [
     "祂的兩隻手各在做什麼？",
     "和金屬佛像比，顏色有什麼不同？"
    ],
    [
     "手指圍成圈，像在做什麼？",
     "你說明一件事時，手會怎麼動？"
    ],
    [
     "說法印表示佛正在講說道理。",
     "這尊佛像是瓷做的，再用粉彩和金色裝飾。"
    ]
   ]
  },
  {
   "t": "伏虎羅漢",
   "d": "清早期・竹根雕・高約8公分",
   "pos": "50% 35%",
   "th": "bd_luohan",
   "ext": "院藏延伸",
   "src": "國立故宮博物院　故雕000171",
   "im": [
    {
     "f": "bd_luohan",
     "w": 1089,
     "h": 988,
     "c": "清　竹雕伏虎羅漢",
     "s": [
      {
       "x": 37,
       "y": 11,
       "t": "光頭",
       "n": "羅漢多是出家僧人的樣子。"
      },
      {
       "x": 43,
       "y": 27,
       "t": "張嘴大笑",
       "n": "表情生動，像在打呵欠或大喊。"
      },
      {
       "x": 49,
       "y": 54,
       "t": "交握雙手",
       "n": "兩手往前伸，手指交握。"
      },
      {
       "x": 70,
       "y": 65,
       "t": "踏虎",
       "n": "一隻腳踩在老虎背上。"
      },
      {
       "x": 68,
       "y": 76,
       "t": "老虎",
       "n": "張著嘴，樣子像民間布老虎。"
      },
      {
       "x": 16,
       "y": 78,
       "t": "岩石",
       "n": "竹根的孔洞，變成山石。"
      }
     ]
    }
   ],
   "x": [
    [
     "羅漢在做什麼表情？",
     "老虎在哪裡？牠兇不兇？"
    ],
    [
     "不到十公分，要怎麼刻出表情？",
     "猜猜看：這是什麼材料？"
    ],
    [
     "這件是用竹子的地下根莖雕成的。",
     "羅漢是佛陀弟子中修行有成的聖者。"
    ]
   ]
  },
  {
   "t": "天王護法",
   "d": "日本鎌倉時代或以後・銅鎏金・高約11公分",
   "pos": "50% 30%",
   "th": "bd_tian",
   "ext": "院藏延伸",
   "src": "國立故宮博物院　贈銅000304",
   "im": [
    {
     "f": "bd_tian",
     "w": 656,
     "h": 988,
     "c": "日本　銅鎏金天王立像",
     "s": [
      {
       "x": 56,
       "y": 19,
       "t": "高髮髻",
       "n": "頭髮高高束起。"
      },
      {
       "x": 52,
       "y": 27,
       "t": "皺眉瞪眼",
       "n": "表情威猛，用來守護佛法。"
      },
      {
       "x": 28,
       "y": 28,
       "t": "舉起的拳頭",
       "n": "拳頭高舉，好像要揮下去。"
      },
      {
       "x": 50,
       "y": 37,
       "t": "結實肌肉",
       "n": "露出胸膛，肌肉線條分明。"
      },
      {
       "x": 59,
       "y": 62,
       "t": "飛起的裙擺",
       "n": "身體一扭，衣角跟著甩開。"
      }
     ]
    }
   ],
   "x": [
    [
     "祂的眼睛和拳頭在做什麼？",
     "全班學祂的姿勢站三秒。"
    ],
    [
     "為什麼護法要做出兇兇的樣子？",
     "兇，一定是壞人嗎？"
    ],
    [
     "天王和護法的任務是守護佛法和眾生。",
     "許多天王穿盔甲，這一尊則露出強壯的上身。"
    ]
   ]
  },
  {
   "t": "誕生佛",
   "d": "日本南北朝（14世紀）或以後・青銅・高12.8公分",
   "pos": "50% 25%",
   "th": "bd_birth",
   "ext": "院藏延伸",
   "src": "國立故宮博物院　贈銅000308",
   "im": [
    {
     "f": "bd_birth",
     "w": 656,
     "h": 988,
     "c": "日本　青銅誕生佛立像",
     "s": [
      {
       "x": 45,
       "y": 14,
       "t": "右手指天",
       "n": "食指高高指向天空。"
      },
      {
       "x": 52,
       "y": 25,
       "t": "螺旋髮",
       "n": "頭髮是一顆顆小卷。"
      },
      {
       "x": 52,
       "y": 42,
       "t": "赤裸上身",
       "n": "表現剛出生的小太子。"
      },
      {
       "x": 49,
       "y": 53,
       "t": "裙帶結",
       "n": "腰間打了一個大結。"
      },
      {
       "x": 61,
       "y": 58,
       "t": "左手垂下",
       "n": "另一手放在身體旁。"
      },
      {
       "x": 50,
       "y": 83,
       "t": "蓮花座",
       "n": "站在蓮花座上。"
      }
     ]
    }
   ],
   "x": [
    [
     "兩隻手分別指向哪裡？",
     "和大佛像比，祂像幾歲？"
    ],
    [
     "為什麼要做小時候的佛？",
     "你的家人怎麼記住你出生那天？"
    ],
    [
     "傳說太子一出生就走了七步。",
     "農曆四月初八浴佛節，人們用香水為誕生佛沐浴。"
    ]
   ]
  }
 ],
 "quiz": [
  {
   "p": 100,
   "q": "佛像頭頂隆起的部分叫什麼？",
   "o": [
    "寶冠",
    "肉髻",
    "髮簪"
   ],
   "a": 1,
   "e": "頭頂隆起的叫肉髻，是佛的特徵。"
  },
  {
   "p": 100,
   "q": "右手掌心向外舉起，是什麼手印？",
   "o": [
    "施無畏印",
    "禪定印",
    "觸地印"
   ],
   "a": 0,
   "e": "施無畏印表示別害怕。"
  },
  {
   "p": 100,
   "q": "戴寶冠、掛瓔珞的，通常是誰？",
   "o": [
    "羅漢",
    "天王",
    "菩薩"
   ],
   "a": 2,
   "e": "菩薩常戴寶冠、瓔珞和飄帶。"
  },
  {
   "p": 100,
   "q": "文殊菩薩常見的坐騎是什麼？",
   "o": [
    "獅子",
    "大象",
    "白馬"
   ],
   "a": 0,
   "e": "文殊騎獅，普賢騎象。"
  },
  {
   "p": 100,
   "q": "龍藏經是用哪一種文字寫的？",
   "o": [
    "日文",
    "泰文",
    "藏文"
   ],
   "a": 2,
   "e": "龍藏經是藏文大藏經。"
  },
  {
   "p": 200,
   "q": "雙手相疊放在腿上，是什麼手印？",
   "o": [
    "說法印",
    "禪定印",
    "施無畏印"
   ],
   "a": 1,
   "e": "禪定印表示靜心修定。"
  },
  {
   "p": 200,
   "q": "觸地印是請誰來作證？",
   "o": [
    "大地",
    "月亮",
    "大象"
   ],
   "a": 0,
   "e": "佛陀以手觸地，請大地為修行作證。"
  },
  {
   "p": 200,
   "q": "龍藏經全套共有幾函？",
   "o": [
    "18函",
    "1008函",
    "108函"
   ],
   "a": 2,
   "e": "全套一百零八函。"
  },
  {
   "p": 200,
   "q": "龍藏經的金字寫在什麼顏色的紙上？",
   "o": [
    "大紅色",
    "深藍色",
    "雪白色"
   ],
   "a": 1,
   "e": "深藍色的磁青紙配上泥金字。"
  },
  {
   "p": 200,
   "q": "太和元年佛像是哪一個朝代做的？",
   "o": [
    "北魏",
    "唐代",
    "清代"
   ],
   "a": 0,
   "e": "太和是北魏的年號，元年是西元477年。"
  },
  {
   "p": 300,
   "q": "太和元年佛像的背面刻了什麼？",
   "o": [
    "山水風景",
    "佛傳與經典故事",
    "花鳥圖案"
   ],
   "a": 1,
   "e": "背面有二佛並坐、說法、誕生等故事。"
  },
  {
   "p": 300,
   "q": "佛像最早在哪兩個地區發展起來？",
   "o": [
    "京都和奈良",
    "長安和洛陽",
    "犍陀羅和秣菟羅"
   ],
   "a": 2,
   "e": "約西元一世紀起，兩地各自發展出佛像。"
  },
  {
   "p": 300,
   "q": "是誰下令修造這部康熙朝龍藏經？",
   "o": [
    "乾隆皇帝",
    "孝莊太皇太后",
    "慈禧太后"
   ],
   "a": 1,
   "e": "由康熙皇帝的祖母孝莊太皇太后下令。"
  },
  {
   "p": 300,
   "q": "一次展一函、三個月換一函，全部看完要幾年？",
   "o": [
    "9年",
    "54年",
    "27年"
   ],
   "a": 2,
   "e": "一年四函，108÷4＝27年。"
  },
  {
   "p": 300,
   "q": "伏虎羅漢是用什麼材料雕的？",
   "o": [
    "竹根",
    "象牙",
    "玉石"
   ],
   "a": 0,
   "e": "用竹子的地下根莖雕成。"
  }
 ],
 "cover": {
  "img": "bd_taihe_face",
  "pos": "50% 35%",
  "homePos": "50% 35%",
  "alt": "北魏太和元年佛像臉部"
 },
 "pics": {
  "role": {
   "fo": {
    "img": "bd_taihe",
    "cap": "佛：北魏太和元年釋迦牟尼佛"
   },
   "pusa": {
    "img": "bd_guanyin_tang",
    "cap": "菩薩：唐代觀音"
   },
   "luo": {
    "img": "bd_luohan",
    "cap": "羅漢：清代竹雕伏虎羅漢"
   },
   "tian": {
    "img": "bd_tian",
    "cap": "天王：日本護法像（這尊露出上身，沒穿盔甲）"
   }
  },
  "mudra": [
   {
    "k": "wuwei",
    "img": "bd_wuwei",
    "cap": "北魏太和元年佛：掌心向外，施無畏印"
   },
   {
    "k": "chanding",
    "img": "bd_chanding",
    "cap": "日本阿彌陀佛：雙手放腿上，手指相抵，禪定印"
   },
   {
    "k": "chudi",
    "img": "bd_chudi",
    "cap": "清代銅佛：右手向下碰到座面，觸地印"
   },
   {
    "k": "shuofa",
    "img": "bd_shuofa_hand",
    "cap": "清代粉彩佛像：手指圍成圈，說法印"
   },
   {
    "k": "yuyuan",
    "img": "bd_yuyuan",
    "cap": "韓國統一新羅佛：左手向下、掌心朝外，與願印（指尖有殘損）"
   }
  ],
  "travel": {
   "gan": {
    "img": "bd_gan_face",
    "cap": "犍陀羅・約1–2世紀・東京國立博物館（外館延伸）"
   },
   "mat": {
    "img": "bd_mat_face",
    "cap": "秣菟羅・笈多時期・印度秣菟羅博物館（外館延伸）"
   },
   "chn": {
    "img": "bd_taihe_face",
    "cap": "中國北魏・477年・故宮"
   },
   "kor": {
    "img": "bd_kor_face",
    "cap": "韓國統一新羅・故宮"
   },
   "jpn": {
    "img": "bd_jpn_face",
    "cap": "日本鎌倉或以後・故宮"
   },
   "sea": {
    "img": "bd_sea",
    "cap": "泰國・18世紀・故宮"
   }
  },
  "board": [
   {
    "img": "bd_long_board",
    "cap": "內護經板：畫像、金字和寶石",
    "pts": [
     {
      "x": 46,
      "y": 13,
      "t": "經簾",
      "n": "紅色絲簾，蓋住畫像保護它。"
     },
     {
      "x": 18,
      "y": 52,
      "t": "彩繪尊像",
      "n": "金色拱框裡畫著佛教尊像。"
     },
     {
      "x": 48,
      "y": 50,
      "t": "金色藏文",
      "n": "凸起的金字，寫著禮敬的話。"
     },
     {
      "x": 31,
      "y": 70,
      "t": "寶石",
      "n": "邊框鑲著一顆顆彩色寶石。"
     },
     {
      "x": 77,
      "y": 48,
      "t": "紅色尊像",
      "n": "另一邊的尊像，顏色很鮮明。"
     }
    ]
   },
   {
    "img": "bd_long_leaf",
    "cap": "一疊經葉：磁青紙上寫金字",
    "pts": [
     {
      "x": 50,
      "y": 30,
      "t": "金色藏文",
      "n": "用金粉調成的泥金書寫。"
     },
     {
      "x": 11,
      "y": 22,
      "t": "磁青紙",
      "n": "染成深藍色的厚紙。"
     },
     {
      "x": 48,
      "y": 77,
      "t": "側面圖案",
      "n": "整疊側面畫出吉祥圖案。"
     }
    ]
   },
   {
    "img": "bd_long_cover",
    "cap": "外護經板：紅漆描金",
    "pts": [
     {
      "x": 50,
      "y": 45,
      "t": "描金紋樣",
      "n": "紅底上畫滿細細的金色花紋。"
     },
     {
      "x": 42,
      "y": 91,
      "t": "雕花側邊",
      "n": "邊緣刻出立體的金色捲草。"
     }
    ]
   },
   {
    "img": "bd_long_strap",
    "cap": "捆經帶：把一整函綁緊",
    "pts": [
     {
      "x": 40,
      "y": 30,
      "t": "彩色織帶",
      "n": "一圈圈盤起來的長帶子。"
     },
     {
      "x": 64,
      "y": 62,
      "t": "帶頭",
      "n": "織帶末端的扣頭。"
     }
    ]
   }
  ],
  "ride": {
   "lion": {
    "img": "bd_lion",
    "cap": "韓國高麗　文殊騎獅像"
   },
   "elephant": {
    "img": "bd_elephant",
    "cap": "清《繡線佛像》：普賢坐在白象拉的寶座上"
   },
   "hou": {
    "img": "bd_hou",
    "cap": "元人《觀音大士》：觀音坐在金毛犼身上"
   }
  },
  "who": [
   {
    "img": "bd_taihe",
    "a": "佛",
    "cap": "北魏太和元年釋迦牟尼佛",
    "why": "頭頂有肉髻，穿袈裟，不戴首飾。"
   },
   {
    "img": "bd_shuofa",
    "a": "佛",
    "cap": "清代粉彩描金說法印佛像",
    "why": "肉髻、袈裟、不戴首飾。"
   },
   {
    "img": "bd_jpn",
    "a": "佛",
    "cap": "日本阿彌陀佛坐像",
    "why": "肉髻、素袈裟、雙手禪定。"
   },
   {
    "img": "bd_guanyin_tang",
    "a": "菩薩",
    "cap": "唐代觀音",
    "why": "寶冠、瓔珞、飄帶。"
   },
   {
    "img": "bd_lion",
    "a": "菩薩",
    "cap": "高麗文殊騎獅",
    "why": "寶冠、瓔珞，還有坐騎獅子。"
   },
   {
    "img": "bd_luohan",
    "a": "羅漢",
    "cap": "清代伏虎羅漢",
    "why": "光頭僧人的樣子，表情很生活化。"
   },
   {
    "img": "bd_tian",
    "a": "天王",
    "cap": "日本天王立像",
    "why": "怒目、舉拳，守護佛法。這尊沒穿盔甲。"
   }
  ]
 },
 "facts": {
  "long": {
   "sets": 108,
   "cycle": "每三個月換一函",
   "stats": [
    [
     "108",
     "函，是整套的數量"
    ],
    [
     "1669",
     "年，清康熙八年抄成"
    ],
    [
     "300～500",
     "多葉，一函的經葉"
    ],
    [
     "約50",
     "公斤，一函的重量"
    ]
   ]
  },
  "roles": [
   "佛：覺悟者。常見肉髻、袈裟、不戴首飾（也有戴寶冠的例外）。",
   "菩薩：發願幫助眾生。常戴寶冠、瓔珞、天衣。",
   "羅漢：佛弟子中的聖者，多為僧人樣子。",
   "天王、護法：守護佛法，多為武將或力士樣子。"
  ],
  "mudra": [
   "施無畏印：掌心向外舉起，使人不害怕。",
   "與願印：掌心向外朝下，滿足願望。",
   "禪定印：雙手放在腿上，靜心修定。",
   "觸地印：右手向下觸地，請大地作證。",
   "說法印：手指結圈，表示講說佛法。"
  ],
  "route": [
   "約西元一世紀起，犍陀羅和秣菟羅發展出佛像。",
   "經中亞絲路傳到中國，再到朝鮮半島和日本（約六世紀）。",
   "另一條路由印度傳向斯里蘭卡和東南亞。"
  ],
  "taihe": [
   "北魏太和元年（477）造，高40.3公分。",
   "背光背面：二佛並坐、文殊與維摩詰、初次說法、誕生。",
   "底座銘文記下日期、地點和造像心願。"
  ],
  "longzang": [
   "清康熙八年（1669）完成，孝莊太皇太后下令修造。",
   "全套108函，磁青紙上寫泥金藏文。",
   "每函約300到500多葉，約50公斤。",
   "內護經板有彩繪尊像，鑲寶石。",
   "南院一次展一函，每三個月換一函。"
  ],
  "ride": [
   "文殊騎獅，象徵智慧。",
   "普賢騎六牙白象，象徵實踐。",
   "觀音騎犼的樣子，明代以後常見。"
  ]
 }
};

;
/* ch/l8.js */
// 第 8 節　佛陀形影：互動（資料與圖片在 d8.js）
{
const D=window.D8||{};
const L=(n=[])=>{const t=[],iv=[];return{add:(f,ms)=>t.push(setTimeout(f,ms)),every:(f,ms)=>{const i=setInterval(f,ms);iv.push(i);return i},clear:()=>{t.forEach(clearTimeout);iv.forEach(clearInterval);t.length=iv.length=0;$$('.ghost').forEach(g=>g.remove())}}};
const S=(vb,body,cls='',a='')=>`<svg viewBox="${vb}" class="${cls}" ${a}>${body}</svg>`;
const INK='#4a2a14';
const again=(e,c='shake')=>{if(!e)return;e.classList.remove(c);void e.offsetWidth;e.classList.add(c)};

// ── 圖片設定（真圖）──
const PIC=D.pics||{};
const fig=(p,cls='')=>p&&p.img?`<figure class="l8-fig ${cls}"><div data-clip><img src="${pic(p.img)}" alt="${p.cap||''}" style="object-fit:${p.fit||'contain'};object-position:${p.pos||'50% 50%'}"></div>${p.cap?`<figcaption>${p.cap}</figcaption>`:''}</figure>`:'';

// ══ 共用：人物（變裝用） ══
const WEAR={
 robe:`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M104 262C130 236 168 222 190 220l8 30 52 36c14-20 24-40 28-60 34 14 54 40 62 82l20 190H52l12-180c6-30 20-46 40-56z" fill="#b4532a"/><path d="M190 222c-20 60-60 110-120 138M208 258c-26 72-70 124-138 162M250 288c-30 72-84 128-166 180M284 300c-18 80-60 140-132 196M322 314c-6 76-34 136-82 182" fill="none" stroke="#7c3113" stroke-width="5"/><path d="M190 220l8 30 52 36c14-20 24-40 28-60" fill="none" stroke="#e8a33d" stroke-width="10"/></g>`,
 scarf:`<g fill="none" stroke-linecap="round"><path d="M112 252C50 270 30 330 62 372s-2 72-24 98c-8 14 4 34 30 34" stroke="${INK}" stroke-width="30"/><path d="M288 252c62 18 82 78 50 120s2 72 24 98c8 14-4 34-30 34" stroke="${INK}" stroke-width="30"/><path d="M112 252C50 270 30 330 62 372s-2 72-24 98c-8 14 4 34 30 34" stroke="#2f8f83" stroke-width="22"/><path d="M288 252c62 18 82 78 50 120s2 72 24 98c8 14-4 34-30 34" stroke="#2f8f83" stroke-width="22"/><path d="M120 256c40 50 40 110 100 160 30 26 70 40 90 90" stroke="${INK}" stroke-width="24"/><path d="M120 256c40 50 40 110 100 160 30 26 70 40 90 90" stroke="#7cc4b4" stroke-width="16"/></g>`,
 armor:`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M112 244c40-24 136-24 176 0l-10 140H122z" fill="#8a97a6"/><path d="M122 384h156l26 122H96z" fill="#6d7a8c"/><path d="M128 270q18 18 36 0q18 18 36 0q18 18 36 0q18 18 36 0M126 302q18 18 37 0q18 18 37 0q18 18 37 0q18 18 37 0M124 334q19 18 38 0q19 18 38 0q19 18 38 0q19 18 38 0M112 420q22 20 44 0q22 20 44 0q22 20 44 0q22 20 44 0M104 460q24 20 48 0q24 20 48 0q24 20 48 0q24 20 48 0" fill="none" stroke="#e9eef4" stroke-width="4"/><circle cx="160" cy="288" r="26" fill="#e8a33d"/><circle cx="240" cy="288" r="26" fill="#e8a33d"/><path d="M122 366h156v30H122z" fill="#a3361f"/><circle cx="200" cy="381" r="24" fill="#e8a33d"/><path d="M118 244c-36-8-66 16-66 60l44 12c2-26 16-40 40-44zM282 244c36-8 66 16 66 60l-44 12c-2-26-16-40-40-44z" fill="#e8a33d"/><path d="M160 232q40 34 80 0l-8 30q-32 20-64 0z" fill="#a3361f"/></g>`,
 neck:`<g fill="none" stroke="#f0c24b" stroke-width="7" stroke-linecap="round"><path d="M156 238q44 62 88 0M140 250q14 110 60 130q46-20 60-130M200 380v60"/><g fill="#d8432f" stroke="${INK}" stroke-width="3"><circle cx="200" cy="270" r="14"/><circle cx="162" cy="326" r="9"/><circle cx="238" cy="326" r="9"/><circle cx="200" cy="384" r="16" fill="#3a78c2"/><path d="M200 434l12 20-12 22-12-22z"/></g><g fill="#fff3c4" stroke="${INK}" stroke-width="2"><circle cx="178" cy="267" r="6"/><circle cx="222" cy="267" r="6"/><circle cx="148" cy="290" r="6"/><circle cx="252" cy="290" r="6"/><circle cx="178" cy="362" r="6"/><circle cx="222" cy="362" r="6"/><circle cx="200" cy="414" r="6"/></g></g>`,
 usnisa:`<g fill="#28303f" stroke="${INK}" stroke-width="3"><path d="M128 130c-4-46 30-74 72-74s76 28 72 74c-20-22-44-30-72-30s-52 8-72 30z"/><path d="M164 64c0-52 72-52 72 0q-36-14-72 0z"/>${[[143,103],[158,84],[180,74],[204,71],[228,77],[248,92],[260,110],[170,101],[192,93],[218,93],[238,108],[182,46],[202,38],[222,48],[200,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#39455c" stroke="#8fa0c0"/>`).join('')}</g><circle cx="200" cy="122" r="5" fill="#fff" stroke="${INK}" stroke-width="2"/>`,
 crown:`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M126 112L112 52l34 30 8-62 26 50 20-62 20 62 26-50 8 62 34-30-14 60c-46-22-102-22-148 0z" fill="#f0c24b"/><path d="M124 112c46-24 106-24 152 0l-4 20c-46-20-98-20-144 0z" fill="#e8a33d"/><circle cx="200" cy="62" r="13" fill="#d8432f"/><circle cx="152" cy="80" r="9" fill="#3a78c2"/><circle cx="248" cy="80" r="9" fill="#3a78c2"/><circle cx="200" cy="110" r="8" fill="#2f8f83"/><path d="M126 122q-22 30-12 70M274 122q22 30 12 70" fill="none" stroke="#f0c24b" stroke-width="7"/></g>`,
 brow:`<g fill="#fff" stroke="${INK}" stroke-width="3"><path d="M188 136c-18-16-46-14-56 2-10 18-6 52-22 80 30-18 28-50 40-66 10-12 24-10 38-6zM212 136c18-16 46-14 56 2 10 18 6 52 22 80-30-18-28-50-40-66-10-12-24-10-38-6z"/></g>`,
 glare:`<g stroke="${INK}" stroke-linejoin="round"><path d="M138 140h50v34h-50zM212 140h50v34h-50z" fill="#f6d3b0" stroke="none"/><ellipse cx="165" cy="156" rx="18" ry="13" fill="#fff" stroke-width="4"/><ellipse cx="235" cy="156" rx="18" ry="13" fill="#fff" stroke-width="4"/><circle cx="167" cy="157" r="7" fill="${INK}" stroke="none"/><circle cx="233" cy="157" r="7" fill="${INK}" stroke="none"/><path d="M134 126l52 20M266 126l-52 20" stroke-width="10" stroke-linecap="round"/><path d="M168 196q32-16 64 0q-6 28-32 28t-32-28z" fill="#7a1f16" stroke-width="4"/><path d="M178 194l6 12 8-13M208 193l8 13 6-12" fill="#fff" stroke-width="2"/></g>`,
 pagoda:`<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" fill="#f0c24b"><path d="M318 290h64l-8 18h-48z"/><path d="M328 252h44v38h-44zM333 214h34v30h-34zM338 182h24v24h-24z"/><path d="M314 254q36-10 72 0l-8-12h-56zM320 215q30-9 60 0l-7-10h-46zM327 183q23-8 46 0l-6-10h-34zM350 140l10 34h-20z"/><path d="M341 262h18v28h-18z" fill="#7a3a10"/><ellipse cx="350" cy="320" rx="30" ry="14" fill="#f6d3b0"/></g>`
};
const PART={usnisa:['肉髻','95 30 210 115'],crown:['寶冠','105 10 190 135'],brow:['長眉','105 110 190 120'],glare:['怒目','125 115 150 115'],robe:['袈裟','50 215 300 270'],scarf:['天衣飄帶','20 240 360 270'],neck:['瓔珞','130 230 140 255'],armor:['盔甲','50 225 300 290'],pagoda:['寶塔','300 135 100 205']};
const ORDER=['robe','armor','scarf','neck','glare','brow','usnisa','crown','pagoda'];
const person=(set=[],cls='')=>S('0 0 400 520',`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M170 186h60v46c30 6 70 16 90 40 22 30 30 130 34 234H46c4-104 12-204 34-234 20-24 60-34 90-40z" fill="#f4ead8"/><ellipse cx="124" cy="168" rx="13" ry="42" fill="#f6d3b0"/><ellipse cx="276" cy="168" rx="13" ry="42" fill="#f6d3b0"/><path d="M128 130c0-46 30-70 72-70s72 24 72 70c0 56-30 100-72 100s-72-44-72-100z" fill="#f6d3b0"/></g><g fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"><path d="M146 142q20-12 40-3M214 139q20-9 40 3M150 160q15 9 32 0M218 160q17 9 32 0M200 148v30q-6 8-14 4M180 200q20 14 40 0"/></g>`+ORDER.filter(k=>set.includes(k)).map(k=>WEAR[k]).join(''),cls);

// ══ 1 變裝鏡 ══
const ROLE=[
 {k:'fo',n:'佛',need:['usnisa','robe'],hint:'覺悟的人。打扮最簡單，頭頂有一塊隆起。',ok:'佛穿樸素的袈裟，不戴首飾。頭頂隆起的叫「肉髻」，代表智慧。'},
 {k:'pusa',n:'菩薩',need:['crown','neck','scarf'],hint:'發願幫助大家。打扮像古印度的貴族。',ok:'菩薩常戴寶冠、掛瓔珞、披飄帶。瓔珞就是華麗的長項鍊。'},
 {k:'luo',n:'羅漢',need:['robe','brow'],hint:'佛陀的弟子。光頭僧人，有一位眉毛特別長。',ok:'羅漢多半是光頭僧人，表情和個性各不相同。長眉是其中一位的招牌。'},
 {k:'tian',n:'天王',need:['armor','glare','pagoda'],hint:'守護佛法的武將。要有氣勢，手上拿著法寶。',ok:'天王穿盔甲、瞪大眼，是守門的護衛。托塔的常是北方的多聞天王。'}];
const REAL1=PIC.role||{};
const act1={t:'佛菩薩變裝鏡',m:6,n:['請一位學生上台拖配件，全班當造型顧問。','可以拖到人身上，也可以直接點配件（再點一次脫掉）。','提醒：有例外。藏傳佛教有戴冠的佛；地藏菩薩常是光頭僧人的樣子。'],
d(el){let i=0,set=[],done=new Set(),ok=false,msg='';const T=L();
 const paint=()=>{const r=ROLE[i];
  el.innerHTML=`${H('變裝鏡','同一個人，換上配件就換了身分。')}<div class="l8-tabs">${ROLE.map((x,k)=>`<button class="bt ${k===i?'g':'l'}" data-r="${k}">${done.has(x.k)?'✓ ':''}變成${x.n}</button>`).join('')}</div><div class="grow"><div class="l8-mirror ${ok?'won':''}" data-drop="me">${person(set)}</div><div class="l8-side">${ok?`<div class="l8-reveal"><div class="col"><div class="card l8-win"><h2>✓ 變身成功：${r.n}</h2><p>${r.ok}</p></div><div class="row">${done.size<4?'<button class="bt g" data-nx>下一個身分</button>':'<p class="say">四種身分全部完成！</p><button class="bt" data-re>再玩一次</button>'}</div></div>${fig(REAL1[r.k])}</div>`:`<p class="l8-task"><b>任務：${r.n}</b>${r.hint}</p><div class="l8-parts">${ORDER.map(k=>`<button class="l8-part ${set.includes(k)?'on':''}" data-drag="${k}" aria-pressed="${set.includes(k)}">${S(PART[k][1],WEAR[k])}<span>${set.includes(k)?'✓ ':''}${PART[k][0]}</span></button>`).join('')}</div><p class="say" aria-live="polite">${msg}</p><div class="row"><button class="bt g" data-ck>照鏡子</button><button class="bt l" data-clr>全部脫掉</button></div>`}</div></div>`};
 const wear=(k,t)=>{if(ok)return;msg='';if(set.includes(k)){if(t)set=set.filter(x=>x!==k)}else set.push(k);
  if(k==='usnisa')set=set.filter(x=>x!=='crown');if(k==='crown')set=set.filter(x=>x!=='usnisa');paint()};
 dragger(el,{drop(k,to){if(to==='me')wear(k,false)},tap(b){const d=b.dataset;if(d.drag)return wear(d.drag,true);
  if(d.r!=null){i=+d.r;set=[];ok=false;msg='';return paint()}
  if('nx'in d){i=ROLE.findIndex(x=>!done.has(x.k));set=[];ok=false;return paint()}
  if('re'in d){done.clear();i=0;set=[];ok=false;return paint()}
  if('clr'in d){set=[];msg='';return paint()}
  if('ck'in d){const r=ROLE[i],ex=set.filter(x=>!r.need.includes(x)),lack=r.need.filter(x=>!set.includes(x));
   if(!ex.length&&!lack.length){ok=true;done.add(r.k)}else msg=ex.length?`✗ ${r.n}不用「${PART[ex[0]][0]}」，拿下來試試。`:`✗ 還差 ${lack.length} 樣。再看看任務說明。`;paint();if(!ok)again($('.l8-mirror',el))}}});
 paint();return T.clear}};

// ══ 共用：手 ══
const SKIN='#f2c99a',LINE='#7a4520';
const bez=(p,t)=>{let q=p.map(a=>a.slice());while(q.length>1)q=q.slice(1).map((b,i)=>[q[i][0]+(b[0]-q[i][0])*t,q[i][1]+(b[1]-q[i][1])*t]);return q[0]};
// 手指：中心線控制點、根部半徑、指尖半徑；根部不描邊，接得上手掌
function finger(p,r0,r1,o={}){const N=18,P=Array.from({length:N+1},(_,i)=>bez(p,i/N)),A=[],B=[];let na,ta;
 P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,t=i/N,r=r0+(r1-r0)*t+(t>.3&&t<.7?Math.sin((t-.3)/.4*Math.PI)*.6:0),n=[-dy/l,dx/l];A.push([q[0]+n[0]*r,q[1]+n[1]*r]);B.push([q[0]-n[0]*r,q[1]-n[1]*r]);if(i===N){na=n;ta=[dx/l,dy/l]}});
 const e=P[N],tip=[];for(let k=1;k<8;k++){const a=k/8*Math.PI;tip.push([e[0]+(na[0]*Math.cos(a)+ta[0]*Math.sin(a))*r1,e[1]+(na[1]*Math.cos(a)+ta[1]*Math.sin(a))*r1])}
 const d='M'+[...A,...tip,...B.reverse()].map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L');
 let x=`<path d="${d}" fill="${SKIN}" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
 const at=(t,len,bow)=>{const q=bez(p,t),b=bez(p,t+.02),dx=b[0]-q[0],dy=b[1]-q[1],l=Math.hypot(dx,dy),n=[-dy/l,dx/l],u=[dx/l,dy/l],r=(r0+(r1-r0)*t)*len;return`<path d="M${q[0]+n[0]*r} ${q[1]+n[1]*r}Q${q[0]+u[0]*bow} ${q[1]+u[1]*bow} ${q[0]-n[0]*r} ${q[1]-n[1]*r}" fill="none" stroke="${LINE}" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>`};
 if(o.back){x+=at(.42,.55,5)+at(.47,.45,5);const q=bez(p,.9),b=bez(p,.98),a=Math.atan2(b[1]-q[1],b[0]-q[0])*180/Math.PI;x+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${r1*1.05}" ry="${r1*.62}" transform="rotate(${a} ${q[0]} ${q[1]})" fill="#fbe3cb" stroke="${LINE}" stroke-width="2"/>`}
 else x+=at(.36,.7,-4)+at(.68,.7,-4);return x}
const solid=(d,c=SKIN)=>`<path d="${d}" fill="${c}" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"/>`;
const wheel=(x,y,r)=>`<g fill="none" stroke="#c4813a" stroke-width="2.5"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r*.3}"/>${[0,45,90,135].map(a=>`<path d="M${x-r} ${y}h${r*2}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`;
const cuff=(y=352)=>`<path d="M118 ${y}q84 20 160-2l26 70H92z" fill="#b4532a" stroke="${LINE}" stroke-width="3.5"/><path d="M118 ${y}q84 20 160-2" fill="none" stroke="#f0c24b" stroke-width="12"/>`;
// 直立的手（拇指在左）
const upHand=(back)=>solid('M160 420C160 350 156 330 146 300C132 272 130 228 138 188Q200 168 266 196C272 240 268 282 254 308C246 332 244 360 246 420Z')
 +finger([[149,272],[112,250],[100,215],[92,176]],27,13,{back})
 +finger([[160,205],[156,160],[152,120],[150,86]],18,13,{back})
 +finger([[192,198],[191,150],[190,100],[190,62]],18.5,13,{back})
 +finger([[224,202],[226,160],[228,115],[230,80]],18,12.5,{back})
 +finger([[252,212],[260,180],[266,145],[270,116]],15.5,11,{back})
 +(back?`<g fill="none" stroke="${LINE}" stroke-width="2.5" opacity=".45" stroke-linecap="round"><path d="M164 214q-2 30 8 70M196 206v70M226 210q0 30-8 66"/></g>`
 :`<g fill="none" stroke="${LINE}" stroke-width="2.8" opacity=".6" stroke-linecap="round"><path d="M150 232q48 22 108-6M146 252q40 12 80 6M150 236q34 36 26 92M176 322q32 8 62-4"/></g>${wheel(214,276,19)}`);
const ringHand=()=>solid('M160 420C160 350 156 330 146 300C132 272 130 228 138 190Q200 168 266 196C272 240 268 282 254 308C246 332 244 360 246 420Z')
 +finger([[192,198],[191,150],[190,100],[194,62]],18.5,13)+finger([[224,202],[228,160],[232,115],[238,80]],18,12.5)+finger([[252,212],[262,180],[270,145],[278,118]],15.5,11)
 +`<g fill="none" stroke="${LINE}" stroke-width="2.8" opacity=".6" stroke-linecap="round"><path d="M178 236q34 14 80-10M170 256q30 12 62 4M176 322q32 8 62-4"/></g>`
 +finger([[162,210],[150,130],[96,108],[88,178]],18,11)+finger([[154,284],[108,268],[74,230],[84,188]],26,12);
const HAND={
 wuwei:`<g transform="translate(400 0) scale(-1 1)">${upHand()}${cuff()}</g>`,
 yuyuan:`<g transform="translate(400 400) scale(-1 -1)">${upHand()}${cuff()}</g>`,
 chudi:`<path d="M-10 118Q120 70 260 96T420 150v60Q250 150 -10 190z" fill="#b4532a" stroke="${LINE}" stroke-width="3.5"/><path d="M10 150q120-40 250-14M40 180q100-30 190-18" fill="none" stroke="#7c3113" stroke-width="5"/><g transform="translate(400 402) scale(-1 -1)">${upHand(true)}${cuff()}</g><path d="M12 356h376" stroke="#8a5a2a" stroke-width="10" stroke-linecap="round"/><path d="M40 376h60M150 382h90M290 374h70" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><g stroke="#e8a33d" stroke-width="6" stroke-linecap="round"><path d="M150 340l-24-16M146 352h-30M262 340l24-16M268 352h30"/></g>`,
 chanding:`<path d="M6 310Q200 232 394 310Q380 386 200 390Q20 386 6 310z" fill="#b4532a" stroke="${LINE}" stroke-width="3.5"/><path d="M40 320q160 70 320 0M80 352q120 40 240 0" fill="none" stroke="#7c3113" stroke-width="5"/>`
  +solid('M398 250C340 250 320 262 290 268C250 262 230 272 226 298C232 326 270 336 312 326C340 320 366 322 398 326Z')
  +finger([[262,314],[200,336],[140,334],[82,308]],16,11)+finger([[268,296],[210,318],[150,316],[92,288]],16,11)+finger([[270,278],[214,296],[160,294],[110,268]],15,10)
  +solid('M2 236C60 236 80 248 110 254C150 250 174 262 176 286C170 314 130 320 88 310C60 304 34 306 2 310Z')
  +finger([[134,298],[200,322],[262,316],[320,288]],16,11)+finger([[134,280],[196,304],[258,296],[312,264]],16,11)+finger([[132,262],[190,280],[246,272],[292,244]],15,10)
  +finger([[112,268],[118,210],[150,164],[197,166]],21,11,{back:true})+finger([[288,278],[282,212],[250,164],[203,166]],21,11,{back:true})
  +`<g fill="#b4532a" stroke="${LINE}" stroke-width="3.5" stroke-linejoin="round"><path d="M-4 214q40 2 58 20q14 32-4 70q-22 20-54 22z"/><path d="M404 232q-40 2-58 18q-14 32 4 70q22 18 54 20z"/></g><path d="M54 234q14 32-4 70M346 250q-14 32 4 70" fill="none" stroke="#f0c24b" stroke-width="12"/>`,
 shuofa:`<g transform="translate(236 84) scale(-.66 .66)">${ringHand()}${cuff()}</g><g transform="translate(164 84) scale(.66)">${ringHand()}${cuff()}</g>`
};
// 小人偶：手放在哪裡
const SEAT=(dots)=>S('0 0 200 200',`<g fill="#8a6434" stroke="#f3e2c4" stroke-width="3" stroke-linejoin="round"><circle cx="100" cy="42" r="24"/><circle cx="100" cy="16" r="9"/><path d="M62 74q38-14 76 0l14 70q34 12 32 28q-84 24-168 0q-2-16 32-28z"/></g>${dots.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#ffd15c" stroke="#4a2a14" stroke-width="4"/>`).join('')}`,'l8-seat','aria-label="手的位置"');
const MUDRA=[
 {k:'wuwei',n:'施無畏印',say:'別怕，有我在。',how:'右手舉到胸前，手掌向外。',at:[[54,92]]},
 {k:'yuyuan',n:'與願印',say:'你的心願，我樂意幫忙。',how:'左手自然垂下，手掌向外攤開。',at:[[154,142]]},
 {k:'chudi',n:'觸地印',say:'請大地為我作證。',how:'右手放在膝前，手指向下碰地。',at:[[46,184]]},
 {k:'chanding',n:'禪定印',say:'我正在專心靜坐。',how:'兩手掌心向上，疊在腿上，拇指相碰。',at:[[100,150]]},
 {k:'shuofa',n:'說法印',say:'注意聽，我要開始講了。',how:'手放胸前，拇指和食指圍成圈。有的佛只舉一隻手。',at:[[80,104],[120,104]]}];
const hand=(k,cls='')=>S('0 0 400 400',HAND[k],'l8-hand '+cls,`role="img" aria-label="手勢圖"`);
const REAL2=PIC.mudra||[];
const act2={t:'手會說話',m:7,n:['先點五張卡認一遍，全班跟著老師一起比。','按「開始挑戰」：看圖 5 秒內擺出手勢，再猜它在說什麼。','左右是指佛像自己的左右：施無畏、觸地用右手，與願多用左手。學生面對圖時剛好相反。'],
d(el){const T=L();let sel=0,q=null,order=[],i=0,score=0,phase=0,left=0,pick=null,opts=[];
 const learn=()=>{T.clear();q=null;const m=MUDRA[sel];el.innerHTML=`${H('手會說話','佛像的手勢叫「手印」。點一點，跟著比比看。')}<div class="grow"><div class="l8-board">${hand(m.k)}${SEAT(m.at)}<span class="l8-tag">示意圖</span></div><div class="l8-side"><div class="card"><h2 class="l8-mn">${m.n}</h2><p class="l8-bub">「${m.say}」</p><p>怎麼比：${m.how}</p></div><div class="l8-five">${MUDRA.map((x,k)=>`<button class="l8-mc ${k===sel?'on':''}" data-m="${k}">${hand(x.k)}<span>${x.n.replace('印','')}</span></button>`).join('')}</div><div class="row"><button class="bt g" data-start>開始挑戰</button></div></div></div>`};
 const round=()=>{const m=order[i];phase=0;pick=null;left=5;opts=shuf([m,...shuf(MUDRA.filter(x=>x!==m)).slice(0,2)]);play();T.every(()=>{if(phase)return;left--;if(left<=0){phase=1;T.clear();play()}else{const c=$('.l8-count b',el);c&&(c.textContent=left);again($('.l8-count',el),'l8-pop')}},1000)};
 const play=()=>{const m=order[i];el.innerHTML=`${H(`手印挑戰　${i+1}／5`,'全班一起做：先比手勢，再猜意思。')}<div class="grow"><div class="l8-board">${hand(m.k,'l8-in')}${SEAT(m.at)}<span class="l8-tag">示意圖</span></div><div class="l8-side ctr">${phase===0?`<p class="word" style="font-size:7rem">照著比！</p><div class="l8-count"><b>${left}</b></div><p>${m.how}</p><button class="bt l" data-skip>大家比好了</button>`:`<p class="say">這個手勢在說什麼？</p><div class="col l8-opts">${opts.map((o,k)=>`<button class="bt ${pick!=null&&o===m?'ok':pick===k?'no':''}" data-o="${k}" ${pick!=null?'disabled style="opacity:1"':''}>${pick!=null&&o===m?'✓ ':pick===k?'✗ ':''}「${o.say}」</button>`).join('')}</div>${pick!=null?`<p class="say">${m.n}：${m.how}</p><button class="bt g" data-nx>${i<4?'下一個':REAL2.length?'看真的佛像':'看結果'}</button>`:''}`}</div></div>`};
 let j=0,shown=false;
 const real=()=>{const r=REAL2[j],m=MUDRA.find(x=>x.k===r.k);el.innerHTML=`${H(`真的佛像　${j+1}／${REAL2.length}`,'看手！祂比的是哪一種手印？')}<div class="grow">${fig({...r,cap:shown?r.cap:''},'f1')}<div class="l8-side ctr"><div class="l8-five l8-two">${MUDRA.map(x=>`<button class="l8-mc ${shown&&x===m?'ok':''}" data-g="${x.k}">${hand(x.k)}<span>${shown&&x===m?'✓ ':''}${x.n.replace('印','')}</span></button>`).join('')}</div><p class="say">${shown?`${m.n}：「${m.say}」`:pick?'✗ 再看一次手的位置。':'點一個答案'}</p>${shown?`<button class="bt g" data-rn>${j<REAL2.length-1?'下一尊':'看結果'}</button>`:''}</div></div>`};
 const end=()=>{el.innerHTML=`${H('挑戰完成',`全班猜對 ${score}／5 個。五種手印都比過了！`)}<div class="l8-all">${MUDRA.map(m=>`<div class="card">${hand(m.k)}<h2>${m.n}</h2><p>「${m.say}」</p></div>`).join('')}</div><div class="row"><button class="bt" data-back>回手印卡</button><button class="bt g" data-start>再挑戰一次</button></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.m!=null){sel=+d.m;learn()}else if('start'in d){T.clear();order=shuf(MUDRA);i=0;j=0;score=0;round()}else if('skip'in d){T.clear();phase=1;play()}
  else if(d.o!=null){pick=+d.o;if(opts[pick]===order[i])score++;play()}else if('nx'in d){if(i<4){i++;round()}else if(REAL2.length){j=0;shown=false;pick=null;real()}else end()}
  else if(d.g){if(shown)return;if(d.g===REAL2[j].k)shown=true;else pick=1;real()}else if('rn'in d){if(j<REAL2.length-1){j++;shown=false;pick=null;real()}else end()}else if('back'in d)learn()};
 learn();return T.clear}};

// ══ 共用：臉 ══
const REG=[
 {k:'gan',n:'犍陀羅',where:'今天的巴基斯坦一帶',lon:71.8,lat:34.3,see:['波浪捲髮、鼻梁高挺','衣褶厚又深，像希臘雕像'],p:{w:88,chin:336,eye:.62,arch:13,nose:15,nlen:80,mouth:25,lip:9,smile:1,stache:1,wavy:1,curl:0,cap:0,flame:0,skin:'#bfc0b4',hair:'#96998d',cloth:'#a9ab9f',both:1,fold:11,ripple:0}},
 {k:'mat',n:'秣菟羅',where:'印度北部',lon:77.7,lat:27.0,see:['臉飽滿、嘴唇厚','衣服薄薄貼在身上','早期常露出右肩'],p:{w:104,chin:322,eye:1,arch:23,nose:25,nlen:66,mouth:35,lip:15,smile:8,stache:0,wavy:0,curl:0,cap:1,flame:0,skin:'#d9997a',hair:'#bd7658',cloth:'#c98568',both:0,fold:3,ripple:0}},
 {k:'cen',n:'中亞',where:'絲路上的綠洲國家',lon:83,lat:41.6,see:['臉型圓潤、常有小鬍子','線條細，顏色鮮豔'],p:{w:101,chin:316,eye:.7,arch:19,nose:14,nlen:70,mouth:20,lip:10,smile:3,stache:.85,wavy:.8,curl:0,cap:0,flame:0,skin:'#ecd0ac',hair:'#355c8a',cloth:'#a8543a',both:1,fold:4,ripple:1}},
 {k:'chn',n:'中國',where:'黃河到長江流域',lon:112.4,lat:34.6,see:['臉方圓飽滿、眉眼細長','寬大的袍子，層層垂下'],p:{w:102,chin:328,eye:.34,arch:11,nose:17,nlen:72,mouth:24,lip:11,smile:6,stache:0,wavy:0,curl:1,cap:0,flame:0,skin:'#e3b95c',hair:'#38405a',cloth:'#c4913a',both:1,fold:8,ripple:0}},
 {k:'kor',n:'韓國',where:'朝鮮半島',lon:127.6,lat:37,see:['臉龐柔和，嘴角上揚','衣紋簡潔流暢'],p:{w:96,chin:324,eye:.28,arch:17,nose:15,nlen:70,mouth:25,lip:9,smile:12,stache:0,wavy:0,curl:1,cap:0,flame:0,skin:'#d8d2c4',hair:'#9b968a',cloth:'#c2bcad',both:1,fold:5,ripple:0}},
 {k:'jpn',n:'日本',where:'日本列島',lon:138,lat:35.6,see:['滿月般的圓臉、半閉眼','衣紋淺淺的，很安靜'],p:{w:109,chin:318,eye:.18,arch:21,nose:14,nlen:68,mouth:21,lip:8,smile:5,stache:0,wavy:0,curl:1,cap:0,flame:0,skin:'#cf9c50',hair:'#5a3f22',cloth:'#a87532',both:1,fold:3,ripple:1}},
 {k:'sea',n:'東南亞',where:'泰國、柬埔寨一帶',lon:103.8,lat:13.6,see:['眉弓彎彎、嘴唇寬','衣服薄薄貼身，頭上有高髻'],p:{w:86,chin:340,eye:.4,arch:31,nose:19,nlen:78,mouth:36,lip:13,smile:11,stache:0,wavy:0,curl:1,cap:0,flame:1,skin:'#a99a5e',hair:'#575230',cloth:'#8d7f46',both:0,fold:2,ripple:0}}];
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=W=>{const o={},tot=W.reduce((a,[,w])=>a+w,0);for(const k in W[0][0]){const v=W[0][0][k];o[k]=typeof v==='string'?'rgb('+[0,1,2].map(i=>Math.round(W.reduce((a,[p,w])=>a+hex(p[k])[i]*w,0)/tot)).join(',')+')':W.reduce((a,[p,w])=>a+p[k]*w,0)/tot}return o};
const curls=(rows,r)=>rows.map(([y,x0,x1,n])=>Array.from({length:n},(_,i)=>{const x=x0+(x1-x0)*i/(n-1),yy=y+Math.pow((x-200)/100,2)*16;return`<circle cx="${x}" cy="${yy}" r="${r}"/><circle cx="${x}" cy="${yy}" r="${r*.4}" fill="none"/>`}).join('')).join('');
// 眉眼、鼻、嘴、衣服可以分別來自不同參數
function face(e,n=e,m=e,c=e,base=e){const b=base,w=b.w,ch=b.chin,x0=200-w,x1=200+w;
 const outline=`M${x0} 180C${x0} 100 ${200-w*.6} 72 200 72S${x1} 100 ${x1} 180C${x1} 250 ${200+w*.66} ${ch} 200 ${ch}S${x0} 250 ${x0} 180Z`;
 const eye=(cx,s)=>{const o=4+e.eye*13;return`<path d="M${cx-30} 196Q${cx} ${196-o} ${cx+30} ${196-s*3}Q${cx} ${200+o*.6} ${cx-30} 196z" fill="#fffaf0"/><clipPath id="l8e${cx}${Math.round(o*10)}"><path d="M${cx-30} 196Q${cx} ${196-o} ${cx+30} ${196-s*3}Q${cx} ${200+o*.6} ${cx-30} 196z"/></clipPath><circle cx="${cx}" cy="${196}" r="10" fill="#33200f" stroke="none" clip-path="url(#l8e${cx}${Math.round(o*10)})"/><path d="M${cx-34} 197Q${cx} ${192-o*1.45} ${cx+34} 195" fill="none"/>`};
 const folds=()=>{const k=c.both,f=c.fold;let p='';
  if(k>.5)for(let i=0;i<5;i++){const y=378+i*30;p+=`<path d="M${128-i*16} ${y-24}Q200 ${y+46+i*4} ${272+i*16} ${y-24}"/>`}
  else for(let i=0;i<6;i++)p+=`<path d="M${322-i*26} ${364+i*4}Q${250-i*30} ${420+i*26} ${70-i*4} ${420+i*30}"/>`;
  return`<clipPath id="l8body"><path d="M168 280h64v46c60 8 120 26 140 66l16 130H12l16-130c20-40 80-58 140-66z"/></clipPath><g clip-path="url(#l8body)"><g fill="none" stroke="#0000004d" stroke-width="${f}" stroke-linecap="round">${p}</g>`+(f>6?`<g fill="none" stroke="#ffffff66" stroke-width="3" transform="translate(0 ${f*.8})">${p}</g>`:'')+(c.ripple>.5?`<g fill="none" stroke="#0000003d" stroke-width="2" transform="translate(0 13)">${p}</g>`:'')+'</g>'};
 const body=c.both>.5?`<path d="M168 280h64v46c60 8 120 26 140 66l16 130H12l16-130c20-40 80-58 140-66z" fill="${c.cloth}"/>${folds()}<path d="M150 330q50 62 100 0" fill="none" stroke-width="7"/>`
  :`<path d="M168 280h64v46c60 8 120 26 140 66l16 130H12l16-130c20-40 80-58 140-66z" fill="${b.skin}"/><path d="M236 328c56 10 116 30 136 64l16 130H12l4-70c80-10 180-52 220-124z" fill="${c.cloth}"/>${folds()}<path d="M236 328C196 400 96 442 16 452" fill="none" stroke-width="7"/>`;
 const op=v=>Math.max(0,Math.min(1,v)).toFixed(2);
 return `<g stroke="#3c2410" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}
 <path d="M172 ${ch-30}h56v${ 330-ch+30}q-28 14-56 0z" fill="${b.skin}"/><path d="M178 ${ch+16}q22 10 44 0M180 ${ch+30}q20 9 40 0" fill="none" stroke-width="2.5"/>
 <path d="M${x0+6} 176c-30-6-32 40-18 92 6 24 22 20 22 0l2-52M${x1-6} 176c30-6 32 40 18 92-6 24-22 20-22 0l-2-52" fill="${b.skin}"/>
 <path d="${outline}" fill="${b.skin}"/>
 <g fill="${b.hair}">
  <g opacity="${op(b.wavy)}"><ellipse cx="200" cy="54" rx="46" ry="36"/><path d="M${x0-2} 180C${x0-8} 86 150 68 200 68s${w+8} 18 ${w+2} 112C${x1-12} 138 ${x1-28} 120 ${x1-50} 114Q${225} 130 200 122Q${175} 130 ${x0+50} 114C${x0+28} 120 ${x0+12} 138 ${x0-2} 180z"/><path d="M162 50q19-18 38 0t38 0M168 70q16-12 32 0t32 0M${x0+18} 122q14-24 32-14t32-12q20 18 36 0 20 18 36 0 16 4 32 12t${w*2-204} 14M${x0+40} 96q20-18 38-4M${x1-78} 92q20-14 38 4" fill="none" stroke="#00000066"/></g>
  <g opacity="${op(b.cap)}"><path d="M${x0-2} 170C${x0-4} 88 150 70 200 70s${w+4} 18 ${w+2} 100c-30-44-64-54-102-54s-72 10-102 54z"/><path d="M162 78c-10-58 76-72 80-22 4 38-50 46-50 14 0-18 28-20 28-4" /></g>
  <g opacity="${op(b.curl)}"><path d="M${x0-2} 178C${x0-6} 86 150 68 200 68s${w+6} 18 ${w+2} 110c-24-46-58-58-102-60s-78 14-102 60z"/><path d="M152 80c0-60 96-60 96 0z"/>${curls([[96,138,262,9],[115,200-w+14,200+w-14,11],[76,146,254,7],[56,168,232,5],[40,186,214,3]],9.5)}</g>
  <g opacity="${op(b.flame)}"><path d="M200 -30c22 26 22 44 0 56-22-12-22-30 0-56z" fill="#e7b94a"/></g>
 </g>
 <path d="M188 ${141}a12 12 0 1024 0a12 12 0 10-24 0" fill="#fff6dc" stroke-width="2.5"/>
 <g fill="none" stroke-width="4"><path d="M${200-w+20} 184Q${158} ${180-e.arch*1.7} 190 172M${200+w-20} 184Q242 ${180-e.arch*1.7} 210 172"/></g>
 <g>${eye(158,-1)}<g transform="translate(400 0) scale(-1 1)">${eye(158,-1)}</g></g>
 <g fill="none"><path d="M190 172Q${194-n.nose*.15} 210 ${200-n.nose} ${172+n.nlen-6}Q${200-n.nose-4} ${172+n.nlen+6} ${200-n.nose*.4} ${172+n.nlen+4}Q200 ${172+n.nlen+12} ${200+n.nose*.4} ${172+n.nlen+4}Q${200+n.nose+4} ${172+n.nlen+6} ${200+n.nose} ${172+n.nlen-6}"/></g>
 <g transform="translate(0 ${(n.nlen-72)*.5})"><path opacity="${op(m.stache)}" d="M200 265q-18-10-${m.mouth+8} 6q-8 8-14 0q4 12 20 6q14-6 ${m.mouth+2} -12q${m.mouth-12} 6 ${m.mouth+2} 12q16 6 20-6q-6 8-14 0q-20-16-${m.mouth+8}-6z" fill="${b.hair}" stroke-width="2"/>
 <path d="M${200-m.mouth} ${280-m.smile*.6}Q${200-m.mouth*.4} ${275-m.lip*.7} 200 ${279-m.lip*.2}Q${200+m.mouth*.4} ${275-m.lip*.7} ${200+m.mouth} ${280-m.smile*.6}Q200 ${282+m.smile*.5+m.lip*1.5} ${200-m.mouth} ${280-m.smile*.6}z" fill="#b8604a" stroke-width="3"/><path d="M${200-m.mouth} ${280-m.smile*.6}Q200 ${284+m.smile*.3} ${200+m.mouth} ${280-m.smile*.6}" fill="none" stroke-width="2.5"/></g>
 </g>`}
const faceSVG=(...a)=>S('0 -36 400 556',face(...a),'l8-face','role="img" aria-label="佛像臉部示意圖" data-clip');

// ══ 3 一張臉的旅行 ══
const PX=(lon)=>(lon-58)*11.4, PY=(lat)=>(50-lat)*11.4;
const poly=a=>'M'+a.map(([x,y])=>`${PX(x).toFixed(0)} ${PY(y).toFixed(0)}`).join('L')+'Z';
const LAND=[[[56,52],[56,26],[62,25],[67,25],[70,21],[73,19],[74,14],[77,8],[80,11],[80.5,16],[86,20],[89,22],[92,22],[94,17],[97,16],[98.5,9],[101,3],[104,1.3],[103,5],[100,8],[99.5,11],[100.5,13.5],[103,10.5],[106,9],[109,12],[108,16],[106,19],[108,21.5],[111,21.5],[114,22.5],[118,24.5],[120,27],[122,30],[120,32],[121,35],[119,35],[122.5,37.5],[118,38],[118,39.5],[122,40.5],[125,39.5],[124.8,38],[126.5,36],[126.5,34.5],[129,35],[129.5,37],[128,39],[130,42],[135,43.5],[140,48],[141,52]],
 [[130,31],[131.5,31.5],[132,34],[135,33.5],[137,34.6],[140,35],[141,37],[141.5,41],[140,40],[137,37],[133,35.5],[130,33.5]],[[140,42],[143,42],[145,44],[142,45.5],[141,43]],
 [[80,9.8],[82,7.5],[80.5,6],[79.8,8]],[[95,5.5],[98,4],[104,-2],[106,-6],[101,-3]],[[109,1],[113,3],[117,7],[119,5],[118,1],[116,-4],[110,-3]],[[120.2,23],[121,25.2],[122,25],[121,22]],[[120,18.5],[122,18.3],[124,13],[121,14],[120,16]]];
const ROUTE=[['mat','gan'],['gan','cen'],['cen','chn'],['chn','kor'],['kor','jpn'],['mat','sea']];
const at=k=>{const r=REG.find(x=>x.k===k);return[PX(r.lon),PY(r.lat)]};
const LAB={gan:[-8,-58],mat:[-4,66],cen:[0,-56],chn:[0,-56],kor:[-8,-62],jpn:[6,70],sea:[0,66]};
const mapSVG=()=>S('0 0 1000 590',`<rect width="1000" height="590" fill="#bcd5d6"/><g fill="#ecdcb6" stroke="#8a6b3c" stroke-width="2.5" stroke-linejoin="round">${LAND.map(a=>`<path d="${poly(a)}"/>`).join('')}</g><g fill="#c9ab76" opacity=".8">${[[76,36],[81,33],[86,31],[92,30],[97,31],[80,37]].map(([x,y])=>`<path d="M${PX(x)-26} ${PY(y)+18}l26-36 26 36z"/>`).join('')}</g><g fill="none" stroke="#8a3d12" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round">${ROUTE.map(([a,b])=>{const [x,y]=at(a),[u,v]=at(b);return`<path d="M${x} ${y}Q${(x+u)/2} ${(y+v)/2-26} ${u} ${v}"/>`}).join('')}</g>${REG.map(r=>{const [x,y]=at(r.k),[dx,dy]=LAB[r.k],t=r.n,wd=t.length*30+22;return`<g class="l8-st" data-s="${r.k}"><circle cx="${x}" cy="${y}" r="40" fill="#0000"/><circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#8a3d12" stroke-width="6"/><rect x="${x+dx-wd/2}" y="${y+dy-23}" width="${wd}" height="46" rx="10" fill="#fffaf0" stroke="#8a3d12" stroke-width="3"/><text x="${x+dx}" y="${y+dy+10}" text-anchor="middle" font-size="29" font-weight="700" fill="#33200a">${t}</text></g>`}).join('')}<g class="l8-me"><circle r="50" fill="#ffd15c" stroke="#33200a" stroke-width="5"/><g fill="#6b4413"><circle cy="-30" r="7"/><circle cy="-13" r="17"/><path d="M-34 32q2-30 34-30t34 30q-34 14-68 0z"/></g></g><text x="984" y="574" text-anchor="end" font-size="27" fill="#33200a">示意地圖</text>`,'l8-map','role="img" aria-label="亞洲示意地圖"');
const REAL3=PIC.travel||{};
const act3={t:'一張臉的旅行',m:8,n:['請學生上台拖著小佛像走，全班觀察臉哪裡變了。','臉是簡化的示意圖，同一地區不同時代也差很多。','最後開「臉部混搭機」：先讓各組猜，再揭曉。'],
d(el){const T=L();let cur='gan',seen=new Set(['gan']),pos=at('gan'),raf=0,drag=false,mode=0;
 const stop=()=>{cancelAnimationFrame(raf);raf=0};
 const weights=([x,y])=>{const W=REG.map(r=>{const [u,v]=at(r.k);return[r.p,1/Math.pow((x-u)**2+(y-v)**2+60,2.4)]});return mix(W)};
 const draw=()=>{const me=$('.l8-me',el),fc=$('.l8-fbox',el);if(!me)return;me.setAttribute('transform',`translate(${pos[0]} ${pos[1]-4})`);const p=weights(pos);fc.innerHTML=faceSVG(p)};
 const info=()=>{const r=REG.find(x=>x.k===cur),p=REAL3[cur];$('.l8-info',el).innerHTML=`<div class="l8-stxt"><h2>${r.n}<small>${r.where}</small></h2>${r.see.map(s=>`<p>・${s}</p>`).join('')}</div>${p?fig(p,'f1'):''}`;const c=$('.l8-cnt',el);c.textContent=seen.size<7?`走過 ${seen.size}／7 站`:'✓ 七站都走過了'};
 const move=k=>{stop();cur=k;seen.add(k);const a=pos.slice(),b=at(k),t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches?1:700;info();const step=t=>{const u=Math.min(1,(t-t0)/dur),s=u*u*(3-2*u);pos=[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s];draw();raf=u<1?requestAnimationFrame(step):0};raf=requestAnimationFrame(step)};
 const travel=()=>{mode=0;el.innerHTML=`${H('一張臉的旅行','拖著小佛像走過亞洲，看祂的臉和衣服怎麼變。')}<div class="grow"><div class="l8-mapw">${mapSVG()}<div class="row"><b class="l8-cnt"></b><button class="bt g" data-mix>臉部混搭機</button></div></div><div class="l8-fcol"><div class="l8-fbox" data-clip></div><span class="l8-tag">示意圖</span></div><div class="l8-info"></div></div>`;
  const sv=$('.l8-map',el),pt=e=>{const q=sv.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(sv.getScreenCTM().inverse());return[Math.max(20,Math.min(980,r.x)),Math.max(20,Math.min(570,r.y))]};
  const near=()=>REG.map(r=>{const [u,v]=at(r.k);return[r.k,(pos[0]-u)**2+(pos[1]-v)**2]}).sort((a,b)=>a[1]-b[1])[0][0];
  sv.onpointerdown=e=>{if(!e.isPrimary)return;drag=true;stop();try{sv.setPointerCapture(e.pointerId)}catch{}pos=pt(e);draw()};
  sv.onpointermove=e=>{if(!drag)return;pos=pt(e);const k=near();if(k!==cur){cur=k;info()}draw()};
  sv.onpointerup=sv.onpointercancel=()=>{if(!drag)return;drag=false;move(near())};
  pos=at(cur);info();draw()};
 // 混搭機
 const SLOT=[['e','眉眼'],['n','鼻子'],['m','嘴巴'],['c','衣服']];let pickS={},guess=null,shown=false;
 const mixBase=P=>{const o=mix(['e','n','m','c'].map(k=>[P(k),1])),h=P('e');return Object.assign(o,{wavy:h.wavy,curl:h.curl,cap:h.cap,flame:h.flame,hair:h.hair})};
 const reroll=()=>{const r=shuf(REG.map((_,i)=>i));pickS={e:r[0],n:r[1],m:r[2],c:r[3]};guess=null;shown=false};
 const mixer=()=>{mode=1;stop();const P=k=>REG[pickS[k]].p,cnt={};SLOT.forEach(([k])=>cnt[pickS[k]]=(cnt[pickS[k]]||0)+1);const top=Math.max(...Object.values(cnt)),win=Object.keys(cnt).filter(k=>cnt[k]===top).map(Number);
  el.innerHTML=`${H('臉部混搭機','四個部位可以各選一個地區。混出來的臉，最像哪裡？')}<div class="grow"><div class="col l8-slots">${SLOT.map(([k,n])=>`<div class="l8-slot"><b>${n}</b><button class="bt" data-c="${k},-1" aria-label="${n}上一個">◀</button><span>${REG[pickS[k]].n}</span><button class="bt" data-c="${k},1" aria-label="${n}下一個">▶</button></div>`).join('')}<div class="row"><button class="bt" data-dice>隨機混搭</button><button class="bt l" data-map>回地圖</button></div></div><div class="l8-fcol"><div class="l8-fbox" data-clip>${faceSVG(P('e'),P('n'),P('m'),P('c'),mixBase(P))}</div><span class="l8-tag">示意圖</span></div><div class="col l8-guess"><p class="say">最像哪裡？先猜！</p><div class="l8-g7">${REG.map((r,i)=>`<button class="bt ${shown&&win.includes(i)?'ok':guess===i?'g':''}" data-g="${i}">${shown&&win.includes(i)?'✓ ':guess===i?(shown?'✗ ':'● '):''}${r.n}</button>`).join('')}</div>${shown?`<p class="card">${Object.entries(cnt).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${REG[k].n} ${v} 樣`).join('、')}。<br>${top>1?`成分最多的是${win.map(i=>REG[i].n).join('、')}。`:'四個地方各一樣，是一張「亞洲混血臉」！'}</p>`:'<button class="bt g" data-rev>揭曉成分</button>'}</div></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('mix'in d){reroll();mixer()}else if('map'in d)travel();else if('dice'in d){reroll();mixer()}else if(d.c){const [k,s]=d.c.split(',');pickS[k]=(pickS[k]+ +s+7)%7;shown=false;guess=null;mixer()}else if(d.g!=null){guess=+d.g;shown=false;mixer()}else if('rev'in d){shown=true;mixer()}};
 travel();return()=>{stop();T.clear()}}};

// ══ 4 打開龍藏經 ══
const BOOKF=Object.assign({sets:108,cycle:'每三個月換一函',stats:[['108','函，是整套的數量'],['1669','年，清康熙八年抄成']]},D.facts?.long||{});
const gold=(x,y,w,h,rows,seed=3)=>{let s=seed,r=()=>(s=(s*16807)%2147483647)/2147483647,o='';for(let i=0;i<rows;i++){const yy=y+h*(i+.5)/rows;let xx=x;o+=`<path d="M${x} ${yy-9}h${w}" stroke-width="1" opacity=".35"/>`;while(xx<x+w-20){const l=12+r()*14;o+=`<path d="M${xx} ${yy-8}h${l}M${xx+l*.3} ${yy-8}q${r()*8-4} ${8+r()*8} ${r()*10-2} ${10+r()*6}M${xx+l*.8} ${yy-8}v${6+r()*9}${r()>.6?`q-6 5-9 0`:''}"/>`;xx+=l+5+(r()>.82?14:0)}}return`<g fill="none" stroke="#f2cd62" stroke-width="3" stroke-linecap="round">${o}</g>`};
const gems=(a)=>a.map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}" stroke="#7a5a16" stroke-width="3"/>`).join('');
const niches=()=>[0,1,2].map(i=>{const x=250+i*180;return`<g stroke="#e9bc4a" stroke-width="7" fill="#7a1f16"><path d="M${x} 370v-120q0-78 70-90q70 12 70 90v120z"/></g><g fill="#e9bc4a"><circle cx="${x+70}" cy="232" r="24"/><circle cx="${x+70}" cy="204" r="9"/><path d="M${x+32} 340q0-74 38-74t38 74z"/><ellipse cx="${x+70}" cy="348" rx="52" ry="16"/></g>${gems([[x,370,'#2f8f83'],[x+140,370,'#d8432f'],[x+70,154,'#3a78c2'],[x+4,240,'#fff'],[x+136,240,'#fff']])}`}).join('');
const leafArt=(extra='')=>`<rect x="110" y="120" width="780" height="290" rx="6" fill="#141f4d" stroke="#e9bc4a" stroke-width="6"/><rect x="134" y="140" width="732" height="250" fill="none" stroke="#e9bc4a" stroke-width="2"/>${gold(160,150,680,230,6)}${extra}`;
const BASE=`<rect x="80" y="100" width="840" height="340" rx="10" fill="#8a4a1c" stroke="#3d1f08" stroke-width="6"/>`;
const board=()=>`<rect x="92" y="108" width="816" height="316" rx="12" fill="#a0301c" stroke="#3d1f08" stroke-width="6"/><rect x="128" y="136" width="744" height="260" fill="#141f4d" stroke="#e9bc4a" stroke-width="8"/>${niches()}<g fill="none" stroke="#e9bc4a" stroke-width="4"><path d="M145 170q30-24 60 0t30 40M855 170q-30-24-60 0t-30 40M145 370q34 10 50-20M855 370q-34 10-50-20"/></g>`;
const CURT=['#f2c230','#c8371f','#1f6f5f','#2b4fa0','#e9e2d0'],CN=['黃','紅','綠','藍','白'];
const STEP=[
 {k:'rope',t:'解開捆經帶',do:'按住帶結，往右拉。',info:'彩色長帶把整函綁緊。連經板帶經葉，一函約 50 公斤！'},
 {k:'cloth',t:'打開經衣',do:'抓住每一片布，往外拉開。',info:'經衣是包經書的布。包得好，可以擋灰塵和碰撞。'},
 {k:'board',t:'掀起護經板',do:'按住木板，往上抬。',info:'上下兩塊厚木板夾住經葉。內面畫了佛像，還鑲上寶石。'},
 {k:'curt',t:'掀開經簾',do:'一層一層往上撥。',info:'經簾是一片片絲織品，蓋在畫像上面保護它。'},
 {k:'leaf',t:'翻開經葉',do:'把最上面這一葉往上翻。',info:'深藍色的紙叫「磁青紙」，字是用金粉調成的「泥金」寫的。'}];
const act4={t:'打開龍藏經',m:8,n:['每一層請不同學生上台「動手」。動作放慢，像對待寶物。','每打開一層，先問：為什麼要包這麼多層？','包裝示意圖經過簡化，實際層次以展場與官方說明為準。','注意：新聞報導《龍藏經》2027/3/27～9/26 到高雄佛光山佛陀紀念館展出。這段期間要帶學生去看，先確認展出地點。'],
d(el){const T=L();let s=0,sub=0;
 const layers=()=>{let o=BASE;
  if(s>=4)return o+leafArt()+(s===4?`<g data-pull="up" data-d="200">${leafArt()}<text x="500" y="470" text-anchor="middle" class="l8-arw">▲ 往上翻</text></g>`:'');
  if(s===3){o+=`<rect x="128" y="136" width="744" height="260" fill="#141f4d" stroke="#e9bc4a" stroke-width="8"/>${niches()}`;for(let i=4;i>=sub;i--)o+=`<g ${i===sub?'data-pull="up" data-d="150"':''}><rect x="${124+i*3}" y="${132+i*3}" width="${752-i*6}" height="${268-i*3}" rx="8" fill="${CURT[i]}" stroke="#3d1f08" stroke-width="4"/><path d="M${140} ${160}h720M140 ${374}h720" stroke="#ffffff77" stroke-width="10" stroke-dasharray="6 12"/><text x="500" y="285" text-anchor="middle" font-size="42" font-weight="900" fill="${i===4?'#33200a':'#fff'}">第 ${i+1} 層　${CN[i]}色經簾</text></g>`;return o}
  if(s<=2)o+=s===2?`<g data-pull="up" data-d="170">${board()}<text x="500" y="485" text-anchor="middle" class="l8-arw">▲ 往上抬</text></g>`:board();
  if(s<=1){const F=[['left','M80 92H470L540 270 470 448H80z',150,280],['right','M920 92H530L460 270l70 178h390z',850,280],['up','M70 88H930L850 250Q500 330 150 250z',500,170],['down','M70 452H930L850 270Q500 200 150 270z',500,390]];
   const top=s===1?3-sub:3;F.forEach(([d,p,x,y],i)=>{if(i>top)return;const act=s===1&&i===top;o+=`<g ${act?`data-pull="${d}" data-d="170"`:''}><path d="${p}" fill="${['#d99a1e','#c98a17','#e3a82c','#eab53a'][i]}" stroke="#5c3a06" stroke-width="5" stroke-linejoin="round"/><g opacity=".45" fill="none" stroke="#7a4a05" stroke-width="3">${[-60,0,60].map(k=>{const u=x+(i>1?k*3:0),v=y+(i>1?0:k*1.6);return`<circle cx="${u}" cy="${v}" r="22"/><path d="M${u-14} ${v}q14-20 28 0q-14 20-28 0z"/>`}).join('')}</g></g>`});
   if(s===1){const [ax,ay,at_]={left:[165,285,'◀ 拉'],right:[835,285,'拉 ▶'],up:[500,135,'▲ 往上拉'],down:[500,425,'▼ 往下拉']}[F[top][0]];o+=`<text x="${ax}" y="${ay}" text-anchor="middle" class="l8-arw" pointer-events="none">${at_}</text>`}}
  if(s===0)o+=`<g stroke-linecap="round" fill="none">${[['#c8371f',300],['#1f6f5f',318]].map(([c,x])=>`<path d="M${x} 80v380" stroke="${c}" stroke-width="16"/>`).join('')}${['#f2c230','#c8371f','#1f6f5f','#2b4fa0','#fff'].map((c,i)=>`<path d="M70 ${250+i*10}H930" stroke="${c}" stroke-width="10"/>`).join('')}</g><g data-pull="right" data-d="260">${['#f2c230','#c8371f','#2b4fa0'].map((c,i)=>`<path d="M500 270c-70 ${-70+i*16}-110 ${40+i*10} 0 0c70 ${-70+i*16} 110 ${40+i*10} 0 0q${40+i*20} 40 ${80+i*24} ${90-i*10}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`).join('')}<circle cx="500" cy="270" r="44" fill="#ffd15c" stroke="#33200a" stroke-width="6"/><text x="500" y="283" text-anchor="middle" font-size="36" font-weight="900" fill="#33200a">拉</text><text x="700" y="455" text-anchor="middle" class="l8-arw">往右拉 ▶</text></g>`;
  return o};
 const done=()=>s>=5;
 const paint=()=>{el.innerHTML=`${H('打開《龍藏經》','一層一層打開。請小心，輕一點！')}<div class="grow"><div class="l8-desk" data-clip>${S('50 55 900 450',layers(),'l8-sutra','data-clip')}<span class="l8-tag">示意圖</span></div><div class="l8-side"><ol class="l8-steps ${done()?'fin':''}">${STEP.map((x,i)=>`<li class="${i<s?'did':i===s?'now':''}">${i<s?'✓':i+1}　${x.t}</li>`).join('')}</ol><div class="card">${done()?`<b>五層全部打開了！</b><p>包裝越仔細，代表越珍惜裡面的內容。</p>`:`<b>${STEP[s].do}</b><p>${STEP[s].info}</p>`}</div>${done()?'<button class="bt g" data-look>看護經板上的寶貝</button><button class="bt l" data-re>重新包好</button>':''}</div></div>`;bind()};
 const next=()=>{const k=STEP[s].k;if(k==='cloth'&&sub<3)sub++;else if(k==='curt'&&sub<4)sub++;else{s++;sub=0}paint()};
 const bind=()=>{const g=$('[data-pull]',el),sv=$('.l8-sutra',el);if(!g)return;let p0=null,v=0;const dir={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[g.dataset.pull],need=+g.dataset.d;
  const pt=e=>{const q=sv.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(sv.getScreenCTM().inverse())};
  sv.onpointerdown=e=>{if(!e.isPrimary||!e.target.closest('[data-pull]'))return;p0=pt(e);try{sv.setPointerCapture(e.pointerId)}catch{}g.style.transition='none'};
  sv.onpointermove=e=>{if(!p0)return;const q=pt(e);v=Math.max(0,(q.x-p0.x)*dir[0]+(q.y-p0.y)*dir[1]);g.style.transform=`translate(${dir[0]*v}px,${dir[1]*v}px)`;g.style.opacity=Math.max(.25,1-v/need*.5)};
  sv.onpointerup=sv.onpointercancel=()=>{if(!p0)return;p0=null;g.style.transition='.45s';if(v>need*.6){g.removeAttribute('data-pull');g.style.transform=`translate(${dir[0]*900}px,${dir[1]*600}px)`;g.style.opacity=0;T.add(next,420)}else{g.style.transform='';g.style.opacity=1}v=0}};
 const look=()=>{const P=PIC.board||[{img:'jinchi',cap:'下內護經板上的五尊金翅鳥',pts:[{x:12,y:50,t:'黃色金翅鳥',n:'五尊顏色都不同，先找找差在哪裡。'},{x:50,y:42,t:'白色金翅鳥',n:'嘴裡咬著蛇，雙手也抓著蛇。'},{x:87,y:6,t:'寶石',n:'金色拱框上鑲著一顆顆彩色寶石和珠子。'},{x:41,y:70,t:'紅色名牌',n:'牌子上用藏文寫著名字。'}]}];let k=0,hot=-1;
  const go=()=>{const p=P[k];el.innerHTML=`${H('護經板上的寶貝',`${p.cap}　點數字看細節。`)}<div class="grow"><div class="l8-look" data-clip><div class="l8-wrapimg"><img src="${pic(p.img)}" alt="${p.cap}">${(p.pts||[]).map((q,i)=>`<button class="l8-hs ${i===hot?'on':''}" data-h="${i}" style="left:${q.x}%;top:${q.y}%" aria-label="${q.t}">${i+1}</button>`).join('')}</div></div><div class="l8-stats">${BOOKF.stats.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div><p class="card l8-cap">${hot<0?'點圖上的數字，一個一個找。':`<b>${p.pts[hot].t}</b>　${p.pts[hot].n}`}</p><div class="row">${P.length>1?'<button class="bt" data-pn>換一張</button>':''}<button class="bt g" data-math>算算看：全部看完要幾年？</button><button class="bt l" data-re>重新包好</button></div>`;
   const im=$('.l8-wrapimg img',el),box=$('.l8-look',el),fit=()=>{if(!im.naturalWidth)return;const f=Math.min(box.clientWidth/im.naturalWidth,box.clientHeight/im.naturalHeight);im.style.width=im.naturalWidth*f+'px';im.style.height=im.naturalHeight*f+'px'};im.complete?fit():im.onload=fit};
  el.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.h!=null){hot=+d.h;go()}else if('pn'in d){k=(k+1)%P.length;hot=-1;go()}else if('math'in d)math();else if('re'in d)reset()};go()};
 const math=()=>{let got=null;const go=()=>{el.innerHTML=`${H('算算看',`展間裡一次展 1 函，${BOOKF.cycle}。${BOOKF.sets} 函全部看完，要幾年？`)}<div class="l8-grid108">${Array.from({length:BOOKF.sets},(_,i)=>`<i class="${got===27?(Math.floor(i/4)%2?'b':'a'):''}"></i>`).join('')}</div><div class="row">${[9,27,54].map(x=>`<button class="bt ${got===x?(x===27?'ok':'no'):''}" data-y="${x}">${got===x?(x===27?'✓ ':'✗ '):''}${x} 年</button>`).join('')}</div><p class="say">${got===27?'一年換 4 函，108 ÷ 4 ＝ 27 年！每一格是一函，四格就是一年。':got?'再想想：一年可以換幾次？':''}</p><div class="row"><button class="bt l" data-back>回護經板</button></div>`};
  el.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.y){got=+d.y;go()}else look()};go()};
 const reset=()=>{s=0;sub=0;el.onclick=main;paint()};
 const main=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if('look'in d)look();else if('re'in d)reset()};
 reset();return T.clear}};

// ══ 5 坐騎找主人 ══
const sil=(b,c='#1d1206')=>S('0 0 300 240',`<g fill="${c}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round">${b}</g>`,'l8-sil','role="img" aria-label="坐騎的影子"');
const ANI={
 lion:`<ellipse cx="170" cy="130" rx="74" ry="44"/><path d="M118 140l-8 66h26l12-52M150 156l6 50h24v-50M196 152l10 54h26l-8-60M224 140l20 60h24l-22-78" stroke-width="4"/><path d="M238 118q52 0 40-56q-4-18-18-22" fill="none" stroke-width="11"/><path d="M262 44c-24-6-24-36-6-38 2 14 16 6 22 20 6 16-4 22-16 18z"/><path d="M92 40l16 12 22-6 2 20 20 10-10 18 14 16-18 10 2 22-22 0-10 20-18-12-22 10-6-20-22-4 6-20-18-14 14-14-10-20 22-4 2-22 20 8z"/><path d="M58 92q-34 2-36 22l18 6-8 16q18 14 40 4z"/><path d="M76 46l-8-24 26 14M112 46l22-20 2 26"/>`,
 elephant:`<ellipse cx="175" cy="112" rx="88" ry="66"/><path d="M106 130h38v80h-38zM156 140h36v70h-36zM210 140h38v70h-38zM244 110h18v96h-18z"/><circle cx="96" cy="92" r="52"/><path d="M62 88C26 104 34 150 30 184c-2 22 12 32 30 26l-2-16c-10 4-12-2-10-12 6-32 6-58 34-60z"/><path d="M118 52c48-20 58 82 6 84z" stroke="#6b4a22" stroke-width="5"/><path d="M76 132q-6 34-48 34q34 14 70-20z" fill="#efe2c8" stroke="#efe2c8"/><path d="M262 90q22 20 18 74l-8 14" fill="none" stroke-width="8"/>`,
 hou:`<path d="M70 196q-6-44 36-54q20-52 92-44q68 10 70 62q2 32-26 36z"/><path d="M84 180l-60 16q-6 16 14 18h96M190 190l-36 20q0 12 16 12h80l10-30"/><circle cx="112" cy="94" r="38"/>${[[74,74],[78,110],[96,134],[128,134],[150,112],[154,80],[136,56],[106,48],[84,54],[166,100],[176,124],[160,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17"/>`).join('')}<path d="M94 62l-18-34 34 20M128 56l22-32 2 36M84 100q-40 4-40 26l20 4-6 16q22 8 36-12z"/><path d="M256 150q40-20 26-60q-6 20-26 14q16-26-2-44q0 26-26 34q26 16 8 46z"/>`,
 diting:`<path d="M134 96q64 4 86 60q18 48-8 56h-52l-4-26-14 26h-34q-10 0-2-12l16-16-6-60z"/><path d="M194 208h62q14-10-6-18l-32-4z"/><circle cx="112" cy="84" r="38"/><path d="M90 68q-44-4-60 24q-6 14 8 20l20 0q10 18 42 10z"/><path d="M100 54L84 2l34 46z"/><path d="M128 56q30-44 56-38q-6 40-36 62zM82 60q-28-28-50-22q2 28 36 40z"/><path d="M220 180q56 0 52-54q-2-26-18-30q14 30-6 44q-20 12-36 4z"/><path d="M132 106q30 8 24 40M128 122l26 26" fill="none" stroke-width="10"/>`
};
const PAW=(claw)=>`<ellipse cx="0" cy="14" rx="26" ry="21"/>${[[-29,-9],[-11,-26],[11,-26],[29,-9]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="13"/>${claw?`<path d="M${x-4} ${y-12}l${4+x*.12} -15l4 15z"/>`:''}`).join('')}`;
const trail=(one)=>S('0 0 300 240',`<g fill="#3d2408">${[[62,188,-10],[124,146,14],[170,90,-4],[236,58,16]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a+28}) scale(.82)">${one}</g>`).join('')}</g>`,'l8-sil','role="img" aria-label="腳印"');
const RIDE=[
 {k:'lion',own:'文殊',clue:trail(PAW(false)),ct:'看腳印：圓圓的肉墊，吼聲很響亮。',n:'獅子',why:'文殊代表智慧，常騎獅子。獅子吼比喻一開口就讓人清醒。'},
 {k:'elephant',own:'普賢',clue:trail('<ellipse rx="30" ry="32"/><g fill="#f3e6cc"><ellipse cx="-17" cy="-22" rx="7" ry="6"/><ellipse cx="0" cy="-27" rx="7" ry="6"/><ellipse cx="17" cy="-22" rx="7" ry="6"/></g>'),ct:'看腳印：又圓又大，一步一步很穩。',n:'六牙白象',why:'普賢代表實踐，騎六牙白象，像大象一樣踏實做事。'},
 {k:'hou',own:'觀音',clue:trail(PAW(true)),ct:'看腳印：有尖尖的爪子。牠有一身金色捲毛。',n:'金毛犼',why:'犼長得像獅子。觀音騎犼的樣子，明代以後常見。'},
 {k:'diting',own:'地藏',clue:S('0 0 300 240',`<g fill="none" stroke="#3d2408" stroke-width="12" stroke-linecap="round"><path d="M96 80c0-70 108-70 104 4-3 40-34 42-40 78-8 46-64 40-62 4"/><path d="M122 84c0-34 54-34 50 2-2 18-24 14-26 36"/><path d="M226 56q22 34 0 70M254 36q40 54 0 110M26 214h248"/></g>`,'l8-sil','role="img" aria-label="大耳朵貼地聽"'),ct:'聽線索：牠趴在地上一聽，就能分辨真假。',n:'諦聽',why:'傳說地藏身邊的諦聽能聽出真假。《西遊記》裡牠也出場辨認真假美猴王。'}];
const REAL5=PIC.ride||{};
const act5={t:'坐騎找主人',m:4,n:['先看腳印或線索猜，猜不出來再按「看影子」。','只看腳印就猜中，可以幫那一組多加分。','諦聽的故事來自民間傳說與小說。'],
d(el){const order=shuf(RIDE);let i=0,step=0,wrong=[],got=0;const owners=['文殊','普賢','觀音','地藏'];
 const paint=()=>{if(i>=4){el.innerHTML=`${H('坐騎找主人',`四位主人都找到了！其中 ${got} 題只看線索就猜中。`)}<div class="l8-all four4">${RIDE.map(r=>`<div class="card">${sil(ANI[r.k],'#6b4413')}<h2>${r.own}菩薩</h2><p>${r.n}</p></div>`).join('')}</div><div class="row"><button class="bt g" data-re>再玩一次</button></div>`;return}
  const r=order[i],ok=step===2,p=REAL5[r.k];
  el.innerHTML=`${H(`坐騎找主人　${i+1}／4`,'猜猜看：這是誰的坐騎？')}<div class="grow"><div class="l8-clue">${ok?(p?fig(p,'f1'):sil(ANI[r.k],'#6b4413')):step?sil(ANI[r.k]):r.clue}<p>${ok?`${r.n}`:step?'牠的影子':r.ct}</p></div><div class="l8-side ctr"><div class="l8-own">${owners.map(o=>`<button class="bt ${ok&&o===r.own?'ok':wrong.includes(o)?'no':''}" data-o="${o}">${ok&&o===r.own?'✓ ':wrong.includes(o)?'✗ ':''}${o}菩薩</button>`).join('')}</div>${ok?`<p class="card">${r.why}</p><button class="bt g" data-nx>${i<3?'下一隻':'看全部'}</button>`:step?'':'<button class="bt l" data-sh>看影子</button>'}</div></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,r=order[i];if('sh'in d)step=1;else if(d.o){if(step===2)return;if(d.o===r.own){if(!step&&!wrong.length)got++;step=2}else{wrong.includes(d.o)||wrong.push(d.o)}}else if('nx'in d){i++;step=0;wrong=[]}else if('re'in d){i=0;step=0;wrong=[];got=0}paint()};
 paint()}};

// ══ 6 三秒認身分 ══
const ROLES=['佛','菩薩','羅漢','天王'];
const WHY={佛:'肉髻、素面袈裟、不戴首飾。',菩薩:'寶冠、瓔珞、飄帶。',羅漢:'光頭僧人的樣子。',天王:'盔甲、怒目、手拿法寶。'};
const SYN=[{a:0,set:['robe','usnisa']},{a:1,set:['crown','neck','scarf']},{a:2,set:['robe','brow']},{a:3,set:['armor','glare','pagoda']},{a:1,set:['crown','neck']},{a:2,set:['robe']},{a:3,set:['armor','glare']},{a:1,set:['crown','scarf']}];
const act6={t:'三秒認身分',m:3,n:['圖只出現 3 秒！各組看完舉手搶答。','答完請學生說出看到的線索。','例外提醒：地藏菩薩常是光頭僧人的樣子。'],
d(el){const T=L(),real=(PIC.who||[]).map(x=>({...x,a:ROLES.indexOf(x.a)})).filter(x=>x.a>=0);const Q=(real.length>=6?shuf(real):[...shuf(real),...shuf(SYN)]).slice(0,6);let i=-1,phase=0,pick=null,score=0,left=3;
 const view=x=>x.img?fig({img:x.img,pos:x.pos,fit:x.fit,cap:phase===2?x.cap:''},'f1'):person(x.set,'l8-who');
 const paint=()=>{if(i<0){el.innerHTML=`${H('三秒認身分','圖片只出現 3 秒。佛、菩薩、羅漢，還是天王？')}<div class="col f1 ctr"><div class="l8-four">${ROLES.map((r,k)=>`<div class="card">${person(SYN[k].set)}<h2>${r}</h2></div>`).join('')}</div><button class="bt g" data-go style="min-width:40rem">開始搶答</button></div>`;return}
  if(i>=Q.length){el.innerHTML=`${H('搶答結束')}<div class="col f1 ctr"><p class="word">猜對 ${score}／${Q.length}</p><p class="say">認身分三步：看頭、看衣服、看手上的東西。</p><button class="bt g" data-go>再玩一次</button></div>`;return}
  const x=Q[i];el.innerHTML=`${H(`三秒認身分　${i+1}／${Q.length}`,phase===0?'看清楚！':phase===1?'圖蓋起來了，祂是誰？':'答案揭曉')}<div class="grow"><div class="l8-peek">${phase===1?`<div class="l8-cover"><b>？</b><button class="bt" data-peek>再看一次</button></div>`:view(x)}${phase===0?`<i class="l8-num">${left}</i>`:''}</div><div class="l8-side ctr"><div class="l8-own">${ROLES.map((r,k)=>`<button class="bt ${phase===2&&k===x.a?'ok':pick===k?'no':''}" data-a="${k}" ${phase?'':'disabled'}>${phase===2&&k===x.a?'✓ ':pick===k?'✗ ':''}${r}</button>`).join('')}</div>${phase===2?`<p class="card">${x.why||WHY[ROLES[x.a]]}</p><button class="bt g" data-nx>${i<Q.length-1?'下一題':'看成績'}</button>`:''}</div></div>`};
 const flash=()=>{T.clear();phase=0;left=3;paint();T.every(()=>{left--;if(left<=0){T.clear();phase=1;paint()}else{const n=$('.l8-num',el);n&&(n.textContent=left)}},1000)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if('go'in d){i=0;score=0;pick=null;flash()}else if('peek'in d)flash();else if(d.a!=null){if(phase!==1)return;pick=+d.a;if(pick===Q[i].a)score++;phase=2;paint()}else if('nx'in d){i++;pick=null;i<Q.length?flash():paint()}};
 paint();return T.clear}};

// ══ 7 修復師的選擇（加選） ══
const statue=(mode,m)=>{const stone='#c9c2b2',ln='#5a5142',mark=mode==='mark',nw=mark?'#efeadd':stone,nl=mark?'#8a3d12':ln;let arm='';
 if(mode!=='none'){const A={wuwei:['M122 254Q70 330 84 350L126 292',[128,290],.36,-1,1],yuyuan:['M122 254Q72 300 72 356',[72,350],.34,1,-1],chudi:['M122 254Q70 310 88 372',[88,366],.3,-1,-1]}[m],[d,[x,y],k,sx,sy]=A,dash=mark?'stroke-dasharray="10 7"':'';
  const h=upHand(m==='chudi').replaceAll(SKIN,nw).replaceAll('#c4813a',ln).replaceAll('#fbe3cb',nw).replaceAll(LINE,nl);
  arm=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="${nl}" stroke-width="44" ${dash}/><path d="${d}" stroke="${nw}" stroke-width="36"/></g><g transform="translate(${x} ${y}) scale(${k*sx} ${k*sy}) translate(-200 -390)">${h}</g>`}
 return S('0 0 400 520',`<g fill="${stone}" stroke="${ln}" stroke-width="4" stroke-linejoin="round"><path d="M40 470q160-40 320 0v34H40z" fill="#a89f8c"/><path d="M118 232q30-30 82-30t82 30l20 120q70 30 66 90q-168 44-336 0q-4-60 66-90z"/><path d="M178 160h44v50h-44z"/><ellipse cx="200" cy="118" rx="56" ry="68"/><ellipse cx="142" cy="132" rx="10" ry="34"/><ellipse cx="258" cy="132" rx="10" ry="34"/><path d="M144 100q0-58 56-58t56 58q-56-30-112 0z" fill="#8f887a"/><circle cx="200" cy="38" r="22" fill="#8f887a"/></g><g fill="none" stroke="${ln}" stroke-width="4" stroke-linecap="round"><path d="M168 122q12 8 26 0M206 122q14 8 26 0M200 124v24M184 166q16 10 32 0M128 240q40 90 150 130M122 290q40 70 120 96M96 436q104-40 208 0M282 232q-4 70-44 130"/></g>
 <g fill="${stone}" stroke="${ln}" stroke-width="4"><path d="M282 232c40 30 46 90 30 130l-60 34-26-30 50-34z"/><ellipse cx="226" cy="388" rx="40" ry="17"/></g>
 ${arm||`<path d="M118 232c-22 8-38 24-46 44l20 8-8 16 26-2-2 18 22-12 2-48z" fill="#e6dfcd" stroke="${ln}" stroke-width="4" stroke-linejoin="round"/>`}`,'l8-statue','role="img" aria-label="修復示意圖"')};
const FIX=[
 {k:'none',n:'不補，保持原樣',good:'看到的每一塊都是真的古物。不會猜錯。',bad:'觀眾看不出祂原本的手勢，也可能覺得少了什麼。'},
 {k:'same',n:'補到一模一樣',good:'外表完整，一眼就能欣賞整尊像。',bad:'分不出哪裡是新的。如果猜錯手勢，大家都會記錯。'},
 {k:'mark',n:'補，但看得出來',good:'能想像完整樣子，走近又分得出新舊。',bad:'看起來沒那麼漂亮；補的部分仍然是推測。'}];
const act7={t:'修復師的選擇',m:6,x:1,n:['沒有唯一正解，重點是說出理由。','先各組舉手投票，再一個一個看後果。','博物館常見原則：少動、可拆回、看得出哪裡是後來補的。'],
d(el){const v=[0,0,0];let cur=-1,m='wuwei',seen=new Set();
 const paint=()=>{const f=FIX[cur];el.innerHTML=`${H('修復師的選擇','這尊佛像斷了右手，你會怎麼做？')}<div class="grow"><div class="l8-stage">${statue(f?f.k:'none',m)}<span class="l8-tag">示意圖</span></div><div class="l8-side"><div class="l8-fix">${FIX.map((x,i)=>`<div class="${i===cur?'on':''}"><button class="bt ${i===cur?'g':''}" data-s="${i}">${seen.has(i)?'✓ ':''}${x.n}</button><button class="bt l8-v" data-v="${i},-1" aria-label="減一票">－</button><b>${v[i]} 票</b><button class="bt l8-v" data-v="${i},1" aria-label="加一票">＋</button></div>`).join('')}</div>${f?`${f.k!=='none'?`<div class="row l8-pickm"><b>手要比什麼？</b>${MUDRA.slice(0,3).map(x=>`<button class="bt ${m===x.k?'g':''}" data-m="${x.k}">${x.n.replace('印','')}</button>`).join('')}</div>`:''}<div class="card"><p><b>好處</b>　${f.good}</p><p><b>代價</b>　${f.bad}</p></div>`:`<p class="say">先投票，再點一種做法看看後果。</p>${fig(PIC.mudra?.some(x=>x.img==='bd_yuyuan')&&{img:'bd_yuyuan',cap:'真實例子：這尊韓國佛像的指尖缺損了'},'f1')}`}${seen.size===3?'<p class="card l8-tip"><b>修復師常守三件事：</b>盡量少動、以後拆得掉、看得出哪裡是新補的。</p>':''}</div></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.s!=null){cur=+d.s;seen.add(cur)}else if(d.v){const [i,s]=d.v.split(',').map(Number);v[i]=Math.max(0,v[i]+s)}else if(d.m)m=d.m;paint()};
 paint()}};

// ══ 8 佛像身上的記號（加選） ══
const MARK=[
 {t:'肉髻',q:'頭頂多出一塊，代表智慧。',x:200,y:48},
 {t:'白毫',q:'兩眉之間有一根捲起的白毛，傳說會放光。',x:200,y:141},
 {t:'螺髮',q:'頭髮一顆一顆，像小海螺向右捲。',x:140,y:108},
 {t:'長耳垂',q:'耳朵又長又大。想想：出家前戴過沉重的耳環。',x:88,y:240},
 {t:'頸三道',q:'脖子上有三條紋路。',x:200,y:352}];
const act8={t:'佛像身上的記號',m:5,x:1,n:['老師念線索，請學生上台點出位置。','佛經說佛有「三十二相」，這裡只找五個常畫出來的。','耳垂的解釋是常見說法，不是唯一答案。'],
d(el){const order=shuf(MARK);let i=0,miss=false,found=[],msg='',hit=null;const p=REG.find(r=>r.k==='chn').p;
 const paint=()=>{const c=order[i];el.innerHTML=`${H('佛像身上的記號','聽線索，在臉上點出來。')}<div class="grow"><div class="l8-tap">${S('0 -36 400 556',face(p)+found.map(f=>`<g><circle cx="${f.x}" cy="${f.y}" r="22" fill="none" stroke="#c8190f" stroke-width="6"/><circle cx="${f.x}" cy="${f.y}" r="22" fill="none" stroke="#fff" stroke-width="2"/></g>`).join(''),'l8-face','data-clip role="img" aria-label="佛像臉部，點出記號"')}<span class="l8-tag">示意圖</span></div><div class="l8-side ctr">${c?`<p class="card l8-q"><b>第 ${i+1}／5 個</b>${c.q}</p><p class="say">${msg}</p><button class="bt l" data-help>${miss?'圈出來給我看':'不知道，給提示'}</button>`:`<p class="word" style="font-size:6rem">✓ 五個都找到了</p><p class="say">下次看到佛像，先找這五個記號。</p><button class="bt g" data-re>再玩一次</button>`}<div class="l8-got">${MARK.map(m=>`<span class="${found.includes(m)?'y':''}">${found.includes(m)?'✓ '+m.t:'？'}</span>`).join('')}</div></div></div>`;
  const sv=$('.l8-tap svg',el);sv.onpointerup=e=>{const c=order[i];if(!c)return;const q=sv.createSVGPoint();q.x=e.clientX;q.y=e.clientY;const r=q.matrixTransform(sv.getScreenCTM().inverse());
   const near=(a,b)=>Math.hypot(r.x-a,r.y-b)<34;const ok=near(c.x,c.y)||(c.t==='長耳垂'&&near(312,240))||(c.t==='螺髮'&&r.y>52&&r.y<130&&Math.abs(r.x-200)<105&&Math.abs(r.x-200)>18)||(c.t==='頸三道'&&near(200,338));
   if(ok){found.push(c);i++;miss=false;msg=`✓ 這就是「${c.t}」！`}else{miss=true;msg='✗ 再找找看。'}paint()}};
 el.onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;const c=order[i];if('help'in d){if(!miss){miss=true;msg=`提示：它叫「${c.t}」。`}else{found.push(c);i++;miss=false;msg=`就在紅圈這裡：${c.t}。`}}else if('re'in d){i=0;found=[];miss=false;msg=''}paint()};
 paint()}};

// ══ 組裝 ══
const CV=D.cover||{};
LES[8]={wall:'#6b4413',deep:'#33200a',home:CV.img||'guanyin',homePos:CV.homePos||'50% 25%',cover:{h:'一張臉<br>走過半個亞洲',p:'同樣是佛像，為什麼到了不同地方，臉就不一樣？',img:CV.img||'guanyin',pos:CV.pos||'50% 22%',alt:CV.alt||'觀音像',n:['開場問：你看過的佛像，長得都一樣嗎？','這節是藝術與歷史課：看造型、看工藝，不談信不信。']},
items:D.items,quiz:D.quiz,acts:[act1,act2,act3,act4,act5,act6,act7,act8]};
}

;
/* ch/d9.js */
// 第 9 節資料：綜合複習題與策展互動用字卡（沒有 items，文物在執行時從第 1～8 節取得）
window.D9={
quiz:[
{p:100,q:'故宮南院在哪一個縣？',o:['嘉義縣','雲林縣','臺南縣'],a:0,e:'故宮南院在嘉義縣太保市。'},
{p:100,q:'翠玉白菜的菜葉上停著什麼？',o:['蜜蜂和蝴蝶','螽斯和蝗蟲','蜻蜓和瓢蟲'],a:1,e:'菜葉上有螽斯和蝗蟲兩隻昆蟲。'},
{p:100,q:'被稱為「書聖」的是哪一位？',o:['蘇軾','顏真卿','王羲之'],a:2,e:'王羲之是東晉書法家，代表作是〈蘭亭序〉。'},
{p:100,q:'青銅器剛做好的時候，多半是什麼顏色？',o:['金黃色','青綠色','黑色'],a:0,e:'青綠色是埋藏很久後生的鏽。'},
{p:100,q:'雞缸杯最有名的是哪個朝代的作品？',o:['宋代','明代','清代'],a:1,e:'明代成化年間的雞缸杯最有名。'},
{p:200,q:'書畫展場的燈光為什麼比較暗？',o:['為了省電','讓人想安靜','避免顏色褪掉'],a:2,e:'紙和絹怕光，光太強太久會褪色。'},
{p:200,q:'世界上第一本專門談茶的書是哪一本？',o:['《茶經》','《茶錄》','《大觀茶論》'],a:0,e:'唐代陸羽寫了《茶經》。'},
{p:200,q:'剔紅盒子上的圖案是怎麼做出來的？',o:['用紅筆畫上去','刷很多層漆再雕刻','把紅色石頭貼上去'],a:1,e:'一層一層刷漆，乾了再用刀雕。'},
{p:200,q:'佛像右手向下摸地，代表什麼時刻？',o:['剛出生','第一次說法','成道'],a:2,e:'這叫觸地印，請大地作證，佛陀成道了。'},
{p:200,q:'藏傳佛教的「唐卡」是什麼？',o:['可以捲起來的圖畫','喝茶用的杯子','銅做的樂器'],a:0,e:'唐卡是畫或繡在布上的圖像，捲起來好攜帶。'},
{p:300,q:'傳說中，甪端有什麼本領？',o:['會吐出泉水','懂各國語言','能在天上飛三年'],a:1,e:'甪端懂各國語言，明君在位時才出現。'},
{p:300,q:'「和合二仙」常說是哪兩位？',o:['李白和杜甫','伯牙和子期','寒山和拾得'],a:2,e:'寒山、拾得象徵相處和睦。'},
{p:300,q:'乾隆皇帝在哪裡看到七佛古鉢，回京後下令製作七佛器物？',o:['蘇州開元寺','西安大雁塔','杭州靈隱寺'],a:0,e:'他南巡時在蘇州開元寺看到。'},
{p:300,q:'瓷器底部寫「大明成化年製」，這叫什麼？',o:['題跋','年款','印譜'],a:1,e:'年款記下是哪個皇帝時候做的。'},
{p:300,q:'策展人最主要的工作是什麼？',o:['修補破掉的文物','在門口賣票','挑展品、排順序、說故事'],a:2,e:'同樣的文物，換個選法就是不同的展覽。'}],
// 觀眾卡：[名稱, 要替他想的事]
au:[['幼兒園小朋友','字要很少。可以學動作、找顏色。'],['第一次來臺灣的外國遊客','不能只靠中文。圖和手勢很重要。'],['視障朋友','用說的把形狀講清楚，想想能摸什麼。'],['只有十分鐘的爸爸','最精采的要放前面，一句話講重點。'],['爺爺奶奶','字要大，講他們熟悉的故事。'],['很容易無聊的國中生','要有謎題，讓他想找答案。'],['超愛動物的小孩','每一站都找得到一隻動物嗎？'],['正在準備大考的哥哥姊姊','給他加油打氣，也讓眼睛休息。']],
// 主題卡：[名稱, 提示]
th:[['會飛的','有翅膀的、飛在天上的、讓人覺得輕的。'],['看不見的那一面','背面、底部、裡面，藏了什麼？'],['紅色','紅色讓你想到什麼？'],['皇帝也會…','皇帝也會許願、喝茶、收藏、想家嗎？'],['怪怪的','哪一件讓你想問「這是什麼」？'],['小小的大功夫','東西不大，做起來超難。'],['祝你好運','誰在送祝福？祝什麼？'],['跟水有關','海、河、雨、茶，都算。']],
// 展名字卡
ti:[['跟著','偷看','尋找','飛進','別小看','原來是','一起找','皇帝的','我們的'],['神獸','紅色','翅膀','背面','怪東西','好運','寶貝','小不點','老故事'],['大冒險','的秘密','開派對','去散步','時光機','研究所','圖鑑','在這裡','不簡單']]
};

;
/* ch/l9.js */
// 第 9 節　出館：我來策展（資料在 d9.js；文物在執行時從第 1～8 節取得）
{const D=window.D9,x1=a=>Object.assign(a,{x:1});
const HC=['','#3f7fc4','#c2641f','#3567c9','#6f8f2f','#8a8a1f','#7a6a60','#1f8f7c','#b07a1c'];
const src=x=>pic(x.th||x.im[0].f);
const MAT=[['玉石寶石',/玉|翠|寶石|珠寶|石雕|石灰岩|砂岩/],['陶瓷',/瓷|陶器|窯|釉|紫砂/],['金屬',/銅|鎏金|金銅|鐵|銀/],['書畫紙布',/紙|絹|冊|卷|軸|帖|墨|唐卡|棉布|布上|貝葉/],['竹木牙漆',/竹|木|牙|漆/]];
const matOf=x=>{const s=x.d||'',t=x.t+s;if(/銅|鎏金/.test(s))return'金屬';for(const k of [1,0,4,3])if(MAT[k][1].test(s))return MAT[k][0];return (MAT.find(m=>m[1].test(t))||['其他'])[0]};
// 全部文物：某節還沒做好就跳過
const ALL=()=>{const o=[];for(let n=1;n<=8;n++){const L=LES[n];(L&&L.items||[]).forEach((x,i)=>{if(x&&x.im&&x.im[0]&&x.im[0].f)o.push({k:n+'.'+i,n,i,x,m:matOf(x)})})}return o};
const MAP=()=>Object.fromEntries(ALL().map(a=>[a.k,a]));
const hall=n=>NM[n]||('第 '+n+' 節');
const img=(a,cls='')=>`<img ${cls?`class="${cls}"`:''} src="${src(a.x)}" alt="${esc(a.x.t)}" style="object-position:${a.x.pos||'50% 50%'}" draggable="false">`;
// 小組資料
const G=g=>{st.cur9=st.cur9||[];const d=st.cur9[g]=st.cur9[g]||{};d.p=d.p||[];d.ti=d.ti||[null,null,null];return d};
const gi=()=>Math.min(5,st.g9||0);
const tabs=g=>`<div class="l9-tabs">${[0,1,2,3,4,5].map(i=>`<button class="bt ${i===g?'g':'l'}" data-g="${i}">${i+1} 組${(st.cur9?.[i]?.p?.length===5)?' ✓':''}</button>`).join('')}</div>`;
const title=d=>d.ti.some(x=>x!=null)?d.ti.map((v,i)=>v==null?'':D.ti[i][v]).join(''):'';
const picks=(d,M=MAP())=>d.p.map(k=>M[k]).filter(Boolean);
const demo=()=>{const by={};shuf(ALL()).forEach(a=>(by[a.n]=by[a.n]||[]).push(a));const o=[];for(let r=0;o.length<5&&r<9;r++)for(const n in by){if(by[n][r]&&o.length<5)o.push(by[n][r])}return o};

// ───── 1 九站大回顧 ─────
const review={t:'九站大回顧',m:6,n:['行李會一直轉。全班先喊「它住在哪一廳」，再請一位上台拖過去。','也可以先點行李，再點展廳。放錯兩次，正確的展廳會亮起來。','最後看長條圖：最不熟的那一廳，請大家回想一件那裡的文物。'],d(el){
 let bags,miss,done,sel=null,raf=0,off=0,last=0,down=false,msg,end=false,BW=0,SW=0;
 const reset=()=>{const by={};shuf(ALL()).forEach(a=>(by[a.n]=by[a.n]||[]).push(a));const hs=Object.keys(by),per=Math.max(2,Math.ceil(12/Math.max(1,hs.length)));bags=shuf(hs.flatMap(n=>by[n].slice(0,Math.min(per,hs.length>4?2:per))));miss={};done=[];sel=null;end=false;msg='它住在哪個展廳？全班喊出來，再把行李拖過去。'};
 const rooms=()=>FLOORS.map(([f,R])=>`<div class="l9-floor"><b>${f}</b>${R.filter(r=>r.no<9).map(r=>{const has=done.filter(a=>a.n===r.no);return `<div class="l9-room ${has.length?'got':''}" data-drop="${r.no}" tabindex="0" role="button" style="--c:${HC[r.no]}"><h3><em>${r.no}</em>${hall(r.no)}</h3><div>${has.map(a=>img(a)).join('')}</div></div>`}).join('')}${f==='1F'?'<div class="l9-room l9-here"><h3><em>9</em>你在這裡：出口</h3><div></div></div>':''}</div>`).join('');
 const belt=()=>bags.filter(a=>!done.includes(a)).map(a=>`<button class="l9-bag ${sel===a.k?'sel':''}" data-drag="${a.k}">${img(a)}<span>${esc(a.x.t)}</span></button>`).join('');
 const draw=()=>{if(end)return result();el.innerHTML=`<div class="l9-top">${H('九站大回顧',msg)}<span class="l9-count">已送達 <b>${done.length}</b>／${bags.length}</span><button class="bt l" data-a="end">提早結算</button></div><div class="l9-map">${rooms()}</div><div class="l9-belt" data-clip>${belt()}</div>`;place(0)};
 const place=dt=>{const b=$('.l9-belt',el);if(!b)return;const bs=$$('.l9-bag',b);if(!bs.length)return;SW=bs[0].offsetWidth*1.14;BW=Math.max(b.clientWidth+SW,SW*bs.length);off=(off+dt*SW*.00028)%BW;bs.forEach((e,i)=>{e.style.left=(((i*BW/bs.length+off)%BW)-SW)+'px'})};
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const loop=t=>{const dt=last?Math.min(60,t-last):0;last=t;if(!down&&!sel&&!still)place(dt);raf=requestAnimationFrame(loop)};
 const result=()=>{const rs=[...new Set(bags.map(a=>a.n))].map(n=>{const all=done.filter(a=>a.n===n),tot=bags.filter(a=>a.n===n).length,first=all.filter(a=>!miss[a.k]).length;return{n,r:first/tot,first,tot}}).sort((a,b)=>b.r-a.r||a.n-b.n);
  const hi=rs[0],lo=rs[rs.length-1],card=(t,h)=>{const a=bags.find(x=>x.n===h.n);return `<div class="card l9-res">${img(a)}<div><p>${t}</p><h2>${hall(h.n)}</h2><p>一次就送對 ${h.first}／${h.tot} 件</p></div></div>`};
  el.innerHTML=`${H('行李送達報告',hi.r===lo.r?'每一廳一樣熟！':'看看全班對哪一廳最有印象')}<div class="grow"><div class="col" style="flex:1;justify-content:center">${card('全班最熟',hi)}${card('還可以再認識',lo)}</div><div class="l9-bars" style="flex:1.2">${rs.slice().sort((a,b)=>a.n-b.n).map(h=>`<div><span>${h.n}　${hall(h.n)}</span><i><u style="width:${Math.max(2,h.r*100)}%;background:${HC[h.n]}"></u></i><b>${h.first}／${h.tot}</b></div>`).join('')}<p>小知識：回想時說得出「在哪裡看到的」，記憶會更牢。</p></div></div><div class="row"><button class="bt g" data-a="re">再轉一次</button></div>`};
 const put=(k,n)=>{const a=bags.find(b=>b.k===k);sel=null;if(!a||n==null||done.includes(a))return draw();if(+n===a.n){done.push(a);msg=`✓ ${a.x.t}住在「${hall(a.n)}」。`;if(done.length===bags.length)end=true;draw()}else{miss[k]=(miss[k]||0)+1;msg=`✗ ${a.x.t}不住「${hall(+n)}」，再想想。`;if(miss[k]>1)msg+=' 看亮起來的那一廳。';draw();if(miss[k]>1)$(`[data-drop="${a.n}"]`,el)?.classList.add('hint');$(`[data-drop="${n}"]`,el)?.classList.add('shake')}};
 reset();draw();
 dragger(el,{drop:(k,n)=>put(k,n),tap(b){const d=b.dataset;if(d.a==='end'){end=true;draw()}else if(d.a==='re'){reset();draw()}else if(d.drag){sel=sel===d.drag?null:d.drag;$$('.l9-bag',el).forEach(e=>e.classList.toggle('sel',e.dataset.drag===sel))}else if(d.drop&&sel)put(sel,d.drop)}});
 const dn=()=>down=true,up=()=>down=false;el.addEventListener('pointerdown',dn);addEventListener('pointerup',up);addEventListener('pointercancel',up);
 raf=requestAnimationFrame(loop);
 return()=>{cancelAnimationFrame(raf);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)}}};

// ───── 2 文物連連看 ─────
const CATS=[['材質','#ffd15c',['是玉石做的','是瓷器','有金屬','是紙或布','靠雕刻做成']],['顏色','#ff8a7a',['有紅色','有綠色','有白色','有金色','有藍色']],['動物','#8fe08f',['有鳥','有神獸','有水裡的生物','有蟲','有人物']],['用途','#8fd0ff',['拿來祝福','讓人欣賞','是實用的東西','跟信仰有關','跟讀書寫字有關']],['心情','#e6a8ff',['讓人想笑','很安靜','很熱鬧','很威風','有點怪']]];
const link={t:'文物連連看',m:7,n:['兩件文物來自不同展廳。給 20 秒，請兩三位說出共同點。','沒有標準答案，說得出「在哪裡看到」就算數。','網連得越密越好。問：哪一件是連最多線的「人氣王」？'],d(el){
 const M=MAP(),A=Object.values(M);let E=(st.net9||[]).filter(e=>M[e.a]&&M[e.b]),pair,cat=0,w=null,msg='',hi=E.length-1;
 const next=()=>{const deg={};E.forEach(e=>{deg[e.a]=1;deg[e.b]=1});const old=shuf(A.filter(a=>deg[a.k]))[0];const a=old&&Math.random()<.55?old:shuf(A)[0];let c=shuf(A.filter(b=>b.n!==a.n&&!E.some(e=>(e.a===a.k&&e.b===b.k)||(e.b===a.k&&e.a===b.k))));if(!c.length)c=shuf(A.filter(b=>b.k!==a.k));pair=[a,c[0]];w=null};
 const say=e=>`「${M[e.a].x.t}」和「${M[e.b].x.t}」都${CATS[e.c][2][e.w]??'有我們發現的共同點'}`;
 const net=()=>{const ks=[...new Set(E.flatMap(e=>[e.a,e.b]))].sort((a,b)=>M[a].n-M[b].n||M[a].i-M[b].i),N=ks.length,W=1000,Ht=760,r=N>16?38:N>10?48:62;
  const pos=Object.fromEntries(ks.map((k,i)=>{const t=-Math.PI/2+i/N*Math.PI*2+(N===2?Math.PI/2:0);return[k,[W/2+Math.cos(t)*(W/2-r-14),Ht/2+Math.sin(t)*(Ht/2-r-14)]]}));
  const deg={};E.forEach(e=>{deg[e.a]=(deg[e.a]||0)+1;deg[e.b]=(deg[e.b]||0)+1});
  return `<svg viewBox="0 0 ${W} ${Ht}" role="img" aria-label="文物關係網">${N?'':`<g fill="none" stroke="#ffffff38" stroke-width="3" stroke-dasharray="8 12"><circle cx="500" cy="380" r="260"/><path d="M500 120L747 460L253 300L747 300L253 460Z"/></g><text x="500" y="392" text-anchor="middle" fill="#fff" font-size="36" font-weight="700">第一條線，等你們來連</text>`}
  ${E.map((e,j)=>{const [x,y]=pos[e.a],[u,v]=pos[e.b],mx=(x+u)/2+(500-(x+u)/2)*.45,my=(y+v)/2+(380-(y+v)/2)*.45;return `<g data-e="${j}"><path d="M${x} ${y}Q${mx} ${my} ${u} ${v}" fill="none" stroke="transparent" stroke-width="30"/><path class="${j===hi?'l9-draw':''}" pathLength="1" d="M${x} ${y}Q${mx} ${my} ${u} ${v}" fill="none" stroke="${CATS[e.c][1]}" stroke-width="${j===hi?11:5}" stroke-linecap="round" opacity="${j===hi?1:.75}"/></g>`}).join('')}
  ${ks.map(k=>{const a=M[k],[x,y]=pos[k];return `<g data-n="${k}"><clipPath id="c${k.replace('.','_')}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><image href="${src(a.x)}" x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${k.replace('.','_')})"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${HC[a.n]}" stroke-width="7"/><circle cx="${x+r*.75}" cy="${y+r*.75}" r="19" fill="${HC[a.n]}" stroke="#fff" stroke-width="3"/><text x="${x+r*.75}" y="${y+r*.75+8}" text-anchor="middle" font-size="23" font-weight="900" fill="#fff">${a.n}</text></g>`}).join('')}</svg>`};
 const draw=()=>{const C=CATS[cat],halls=new Set(E.flatMap(e=>[M[e.a].n,M[e.b].n]));
  el.innerHTML=`${H('文物連連看','這兩件有什麼一樣？找到了，就連一條線。')}<div class="grow"><div class="col l9-left"><div class="l9-pair">${pair.map(a=>`<div>${img(a)}<b>${esc(a.x.t)}</b><span style="background:${HC[a.n]}">${a.n}　${hall(a.n)}</span></div>`).join('')}</div>
  <div class="l9-cats">${CATS.map((c,i)=>`<button class="bt ${i===cat?'':'l'}" data-c="${i}" style="border-bottom:.8rem solid ${c[1]}">${c[0]}</button>`).join('')}</div>
  <div class="l9-words">${C[2].map((t,i)=>`<button class="bt ${w===i?'g':'l'}" data-w="${i}">都${t}</button>`).join('')}<button class="bt ${w===99?'g':'l'}" data-w="99">別的（用說的）</button></div>
  <div class="row" style="flex-wrap:nowrap"><button class="bt g" data-a="go" ${w==null?'disabled':''} style="flex:1">連起來！</button><button class="bt" data-a="sk">換一組</button></div></div>
  <div class="col l9-net"><div class="l9-svg">${net()}</div><p class="say">${msg||(E[hi]?say(E[hi]):'圈圈的數字是展廳號碼，線的顏色是共同點的種類。')}</p><div class="row l9-stat"><span><b>${E.length}</b> 條線</span><span>串起 <b>${halls.size}</b> 個展廳</span><button class="bt l" data-a="clr" ${E.length?'':'disabled'}>清掉重畫</button></div></div></div>`};
 let sure=0;
 el.onclick=e=>{const n=e.target.closest('[data-n]'),g=e.target.closest('[data-e]'),b=e.target.closest('button');
  if(n){const k=n.dataset.n,L=E.filter(x=>x.a===k||x.b===k);msg=`「${M[k].x.t}」連了 ${L.length} 條線`;hi=E.indexOf(L[L.length-1])}else if(g){hi=+g.dataset.e;msg=''}else if(b){const d=b.dataset;if(d.c!=null){cat=+d.c;w=null}else if(d.w!=null)w=+d.w;else if(d.a==='sk'){next();msg=''}else if(d.a==='go'){E.push({a:pair[0].k,b:pair[1].k,c:cat,w});hi=E.length-1;st.net9=E;save();msg=say(E[hi])+'！';next()}else if(d.a==='clr'){if(!sure){sure=1;b.textContent='再按一次清掉';return}E=[];st.net9=E;hi=-1;msg='';sure=0;save()}}else return;draw()};
 next();draw()}};

// ───── 3 小組策展任務 ─────
const ORD=['開場','接著','高潮','轉彎','結尾'];
const curate={t:'小組策展任務',m:14,n:['按「開始計時」。建議：抽卡 1 分、挑文物 7 分、排順序 3 分、取展名 3 分。','每組按自己的組別按鈕，做到一半換組也不會不見。','追問：你的觀眾看得懂嗎？為什麼第一件放它？'],d(el){
 const M=MAP(),A=Object.values(M);let g=gi(),step=0,hf=0,mf='',pg=0,look=false,sel=null,pop=null,flip='';
 const d=()=>G(g),halls=[...new Set(A.map(a=>a.n))];
 const slots=(big)=>Array.from({length:5},(_,k)=>{const a=M[d().p[k]];return a?`<button class="l9-slot has ${sel===k&&big?'sel':''}" ${big?`data-drag="${k}" data-drop="${k}"`:`data-rm="${k}"`} aria-label="${k+1} ${esc(a.x.t)}">${img(a)}<span>${big?'':(k+1)+'　'}${esc(a.x.t)}</span></button>`:`<div class="l9-slot" ${big?`data-drop="${k}"`:''}><em>${k+1}</em></div>`}).join('');
 const body=()=>{const q=d();
  if(step===0){const card=(key,L,name,back)=>{const v=q[key];return `<button class="l9-card ${v!=null?'up':''} ${flip===key?'flip':''}" data-draw="${key}">${v!=null?`<small>${name}</small><h2>${L[v][0]}</h2><p>${L[v][1]}</p><em>再點一下重抽</em>`:`<svg viewBox="0 0 100 100" aria-hidden="true">${back}</svg><h2>抽${name}</h2>`}</button>`};
   return `<div class="grow l9-draws">${card('au',D.au,'觀眾卡','<g fill="none" stroke="#ffd15c" stroke-width="5" stroke-linecap="round"><circle cx="50" cy="32" r="17"/><path d="M16 88c2-22 16-32 34-32s32 10 34 32"/></g>')}${card('th',D.th,'主題卡','<path d="M50 10l11 26 28 3-21 19 6 28-24-15-24 15 6-28-21-19 28-3z" fill="none" stroke="#ffd15c" stroke-width="5" stroke-linejoin="round"/>')}</div><p class="say">${q.au!=null&&q.th!=null?`任務：替「${D.au[q.au][0]}」辦一個「${D.th[q.th][0]}」的展覽`:'兩張卡都抽到，任務才成立。'}</p>`}
  if(step===1){const L=A.filter(a=>(!hf||a.n===hf)&&(!mf||a.m===mf)),N=16,P=Math.max(1,Math.ceil(L.length/N));pg=Math.min(pg,P-1);
   return `<div class="l9-slots">${slots()}</div><div class="l9-filter"><span>展廳</span><button class="bt ${hf?'l':'g'}" data-h="0">全部</button>${halls.map(n=>`<button class="bt ${hf===n?'g':'l'}" data-h="${n}" aria-label="${hall(n)}">${n}</button>`).join('')}<span>材質</span><button class="bt ${mf?'g':'l'}" data-a="mat">${mf||'全部'} ▸</button><button class="bt ${look?'g':'l'}" data-a="look">${look?'放大看：開':'放大看'}</button></div>
   <div class="l9-grid">${L.slice(pg*N,pg*N+N).map(a=>{const k=q.p.indexOf(a.k);return `<button class="${k>=0?'on':''}" data-p="${a.k}">${img(a)}<span>${esc(a.x.t)}</span>${k>=0?`<b>${k+1}</b>`:''}</button>`}).join('')||'<p class="say">沒有符合的文物，換個條件。</p>'}</div>
   <div class="row l9-pager"><button class="bt l" data-a="pp" ${pg?'':'disabled'}>◀ 前一面牆</button><span>第 ${pg+1}／${P} 面牆，共 ${L.length} 件</span><button class="bt l" data-a="pn" ${pg+1<P?'':'disabled'}>下一面牆 ▶</button></div>`}
  if(step===2)return `<p class="say">拖一拖，或點兩件交換位置。想一想：先看誰？最後讓觀眾帶走什麼？</p><div class="l9-order">${Array.from({length:5},(_,k)=>`<div><h3>${ORD[k]}</h3>${slots(true).split(/(?=<(?:button|div) class="l9-slot)/)[k]}<div class="row"><button class="bt l" data-mv="${k},-1" ${k?'':'disabled'} aria-label="往前">◀</button><button class="bt l" data-mv="${k},1" ${k<4?'':'disabled'} aria-label="往後">▶</button></div></div>`).join('')}</div>`;
  return `<div class="l9-title"><p>${q.au!=null?`給「${D.au[q.au][0]}」`:'我們的展覽'}</p><h2>${esc(title(q))||'點三張字卡'}</h2></div><div class="l9-ti">${D.ti.map((L,c)=>`<div>${L.map((t,i)=>`<button class="bt ${q.ti[c]===i?'g':'l'}" data-ti="${c},${i}">${t}</button>`).join('')}</div>`).join('')}</div><div class="l9-slots">${slots()}</div>`};
 const draw=()=>{const q=d(),ok=[q.au!=null&&q.th!=null,q.p.length===5,q.p.length===5,q.ti.every(x=>x!=null)];
  el.innerHTML=`<div class="l9-bar">${tabs(g)}<button class="bt g" data-a="time">開始計時 14 分</button></div><div class="l9-steps">${['抽任務卡','挑 5 件','排順序','取展名'].map((t,i)=>`<button class="${i===step?'on':''}" data-s="${i}">${ok[i]?'✓':i+1}　${t}</button>`).join('')}<span>${q.au!=null?D.au[q.au][0]:'？'}　×　${q.th!=null?D.th[q.th][0]:'？'}　｜　已選 ${q.p.length}／5</span></div>${body()}${pop?`<div class="show" data-close>${`<img src="${pic(pop.x.im[0].f)}" alt="${esc(pop.x.t)}">`}<div class="col"><p class="sub">${pop.n}　${hall(pop.n)}　｜　${esc(pop.x.d)}</p><h2>${esc(pop.x.t)}</h2><p style="font-size:3.2rem">${pop.x.x?.[2]?.[1]?.[0]||''}</p><div class="row" style="justify-content:flex-start"><button class="bt g" data-a="add">${q.p.includes(pop.k)?'拿掉這件':'選這件'}</button><button class="bt" data-a="x">回文物牆</button></div></div></div>`:''}`;flip=''};
 const tog=k=>{const q=d(),i=q.p.indexOf(k);if(i>=0)q.p.splice(i,1);else if(q.p.length<5)q.p.push(k);else return false;save();return true};
 const swap=(a,b)=>{const p=d().p;if(a===b||!p[a])return;if(p[b])[p[a],p[b]]=[p[b],p[a]];else{const [v]=p.splice(a,1);p.push(v)}save()};
 dragger(el,{drop(a,b){if(b!=null)swap(+a,+b);sel=null;draw()},tap(b){const s=b.dataset,q=d();
  if(s.g!=null){g=st.g9=+s.g;sel=null;pg=0;pop=null;save()}else if(s.s!=null){step=+s.s;sel=null}else if(s.draw){const L=D[s.draw];let v;do v=Math.floor(Math.random()*L.length);while(v===q[s.draw]);q[s.draw]=v;flip=s.draw;save()}
  else if(s.h!=null){hf=+s.h;pg=0}else if(s.p){if(look)pop=M[s.p];else if(!tog(s.p)){draw();const e=$('.l9-slots',el);e.classList.add('shake');return}}else if(s.rm!=null){q.p.splice(+s.rm,1);save()}
  else if(s.mv){const [k,v]=s.mv.split(',').map(Number);swap(k,k+v)}else if(s.ti){const [c,i]=s.ti.split(',').map(Number);q.ti[c]=q.ti[c]===i?null:i;save()}
  else if(s.drag!=null){const k=+s.drag;if(sel==null)sel=k;else{swap(sel,k);sel=null}}else if(s.drop!=null){if(sel!=null)swap(sel,+s.drop);sel=null}
  else if(s.a==='time'){clock(14*60);return}else if(s.a==='mat'){const L=['',...MAT.map(m=>m[0]).filter(m=>A.some(a=>a.m===m))];mf=L[(L.indexOf(mf)+1)%L.length];pg=0}else if(s.a==='look')look=!look;else if(s.a==='pp')pg--;else if(s.a==='pn')pg++;else if(s.a==='add'){tog(pop.k);pop=null}else if(s.a==='x')pop=null;draw()}});
 draw()}};

// ───── 4 開展倒數：3D 展間 ─────
const WALLS=[['米白','#e8ded0'],['酒紅','#7a2438'],['墨綠','#1f4a40'],['藏青','#1f3358'],['灰','#8a8784'],['黑','#1b1719']];
const room={t:'開展倒數',m:10,n:['每組派一位當導覽員，按「導覽 1 分鐘」。左右滑動就能往下走。','先調牆色和燈光。問：書畫可以打很亮嗎？','聽的同學想一句回饋：「我最想再看＿＿，因為＿＿」。'],d(el){
 let g=gi(),at=0,dm=null,x0=null;
 el.innerHTML=`<div class="l9-bar">${tabs(g)}<span class="l9-gt"></span></div><div class="grow"><div class="l9-view" data-clip><div class="l9-world"></div><div class="l9-dim"></div><div class="l9-cap"></div><button class="l9-arr a" data-go="-1" aria-label="往回走">◀</button><button class="l9-arr b" data-go="1" aria-label="往前走">▶</button></div><div class="l9-ctl"></div></div>`;
 const view=$('.l9-view',el),world=$('.l9-world',el),ctl=$('.l9-ctl',el);
 const set=()=>{const q=G(g);q.w=q.w||{c:1,l:60,s:50,h:50};return q.w};
 const list=()=>{const L=picks(G(g));return L.length?L:(dm=dm||demo())};
 let geo;
 const build=()=>{const L=list(),w=set(),W=view.clientWidth,Hh=view.clientHeight,P=W*.62,hw=P*.55,hh=Hh*.45,gap=W*(.42+w.s/100*.42),n=L.length;
  const zEnd=-((n-1)*gap+Math.max(gap,P*.55)),z0=P*1.0,len=z0-zEnd+P*.2,col=WALLS[w.c][1],dark=w.c>0&&w.c!==4;
  geo={P,hw,gap,n,zEnd,hh};view.style.perspective=P+'px';
  const pl=(cls,wd,ht,tf,inner='',sty='')=>`<div class="${cls}" style="width:${wd}px;height:${ht}px;transform:${tf} translate(-50%,-50%);${sty}">${inner}</div>`;
  let s='';const seg=Math.ceil(len/(P*.5)),sl=len/seg;
  for(let k=0;k<seg;k++){const zc=zEnd+sl*(k+.5);
   for(const sd of[-1,1])s+=pl('l9-w',sl+2,hh*2,`translate3d(${sd*hw}px,0,${zc}px) rotateY(${-sd*90}deg)`,'',`background-color:${col}`);
   s+=pl('l9-fl',hw*2,sl+2,`translate3d(0,${hh}px,${zc}px) rotateX(90deg)`);
   s+=pl('l9-ce',hw*2,sl+2,`translate3d(0,${-hh}px,${zc}px) rotateX(-90deg)`)}
  s+=pl('l9-w l9-end',hw*2,hh*2,`translate3d(0,0,${zEnd}px)`,`<div style="font-size:${hw*.095}px;color:${dark?'#fff':'#2a1a14'}"><small>第 ${g+1} 組 策展</small><b>${esc(title(G(g)))||'我們的展覽'}</b><small>謝謝參觀</small></div>`,`background-color:${col}`);
  L.forEach((a,k)=>{const sd=k%2?1:-1,m=a.x.im[0],r=(m.w&&m.h)?m.w/m.h:1;let fh=hh*1.18,fw=fh*r;const mw=Math.min(W*.54,gap*1.7);if(fw>mw){fw=mw;fh=fw/r}
   const y=(50-w.h)/100*hh*.7-hh*.06;
   s+=pl('l9-fr',fw,fh,`translate3d(${sd*(hw-3)}px,${y}px,${-k*gap}px) rotateY(${-sd*90}deg)`,`<img src="${pic(m.f)}" alt="${esc(a.x.t)}">`);
   s+=pl('l9-lb',Math.max(fw,W*.24),hh*.15,`translate3d(${sd*(hw-4)}px,${y+fh/2+hh*.13}px,${-k*gap}px) rotateY(${-sd*90}deg)`,`<span style="font-size:${hh*.085}px">${k+1}　${esc(a.x.t)}</span>`)});
  world.innerHTML=s;cam(false);light()};
 const cam=(anim=true)=>{const {P,hw,gap,n,zEnd}=geo;at=Math.max(0,Math.min(n+1,at));let x=0,z=P*.75,yaw=0;
  if(at>=1&&at<=n){const k=at-1,sd=k%2?1:-1;x=sd*(hw-P);z=-k*gap;yaw=sd*90}else if(at>n)z=zEnd+P*1.02;
  world.style.transition=anim?'':'none';world.style.transform=`translateZ(${P}px) rotateY(${yaw}deg) translate3d(${-x}px,0,${-z}px)`;if(!anim){world.offsetWidth;world.style.transition=''}
  const L=list(),a=L[at-1];$('.l9-cap',el).innerHTML=at===0?'展間入口：左右滑動，走進去':a?`<b>${ORD[at-1]||''}</b>　${esc(a.x.t)}<small>${esc(a.x.d)}</small>`:'走到底了，謝謝參觀';
  $('[data-go="-1"]',el).hidden=at===0;$('[data-go="1"]',el).hidden=at>n};
 const light=()=>{const w=set(),lux=w.l,paper=list().some(a=>a.m==='書畫紙布');
  $('.l9-dim',el).style.opacity=Math.max(0,Math.min(.82,(80-lux)/90));
  view.classList.toggle('glare',lux>150);view.style.setProperty('--glare',Math.max(0,(lux-100)/300));
  const m=$('.l9-msg',el);if(!m)return;const bad=lux<30?'太暗了，觀眾看不清楚':paper&&lux>60?'✗ 這裡有書畫，太亮會褪色':lux>200?'✗ 太刺眼，文物也吃不消':'';
  m.textContent=bad||(paper?'✓ 書畫展場常用約 50':'✓ 亮度合理');m.className='l9-msg '+(bad?'bad':'');$('.l9-lux',el).textContent=lux};
 const panel=()=>{const w=set(),q=G(g),dmo=!picks(q).length;
  $('.l9-gt',el).innerHTML=dmo?'這組還沒選文物，先看<b>示範展間</b>':esc(title(q))||'（還沒取展名）';
  ctl.innerHTML=`<p>牆色</p><div class="l9-sw">${WALLS.map((c,i)=>`<button data-c="${i}" class="${w.c===i?'on':''}" style="background:${c[1]}" aria-label="${c[0]}">${w.c===i?'✓':''}</button>`).join('')}</div>
  <p>燈光 <b class="l9-lux">${w.l}</b> 勒克斯</p><input type="range" data-r="l" min="10" max="250" step="5" value="${w.l}" aria-label="燈光亮度"><p class="l9-msg"></p>
  <p>作品間距</p><input type="range" data-r="s" min="0" max="100" value="${w.s}" aria-label="作品間距"><p>掛的高度</p><input type="range" data-r="h" min="0" max="100" value="${w.h}" aria-label="掛的高度">
  <button class="bt g" data-a="t">導覽 1 分鐘</button>`;light()};
 const all=()=>{panel();build()};
 ctl.oninput=e=>{const r=e.target.dataset.r;if(!r)return;set()[r]=+e.target.value;save();if(r==='l')light();else{if(at===0||at>geo.n)at=1;build()}};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;if(s.g!=null){g=st.g9=+s.g;at=0;dm=null;save();el.querySelector('.l9-tabs').outerHTML=tabs(g);all()}else if(s.c!=null){set().c=+s.c;save();panel();build()}else if(s.go){at+=+s.go;cam()}else if(s.a==='t'){at=0;cam();clock(60)}};
 view.onpointerdown=e=>{if(!e.target.closest('button')){x0=e.clientX;try{view.setPointerCapture(e.pointerId)}catch{}}};
 view.onpointerup=e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50){at+=dx<0?1:-1;cam()}};
 view.onpointercancel=()=>x0=null;
 const rz=()=>build();addEventListener('resize',rz);all();
 return()=>removeEventListener('resize',rz)}};

// ───── 5 海報設計局 ─────
const PAL=[['酒紅金','#6d2747','#fff','#ffd15c'],['夜空藍','#14264a','#fff','#8fe0ff'],['宣紙米','#f2eadc','#2a1c14','#a8321f'],['翡翠綠','#0f5a48','#fff','#d8f57a'],['活力橘','#e8622c','#1c0d05','#fff6d8']];
const TPL=['滿版大圖','左右對開','五格拼貼','聚光圓窗','入場券'];
const poster={t:'海報設計局',m:6,n:['每組 1 分鐘：換版型、挑主圖和配色，按「全螢幕展示」。','問：走廊上三秒看到，看得懂展什麼嗎？','標題和底色對比要夠，後排才看得到。'],d(el){
 let g=gi(),dm=null,over=null;
 const set=()=>{const q=G(g);q.ps=q.ps||{t:0,m:0,c:0,z:1};return q.ps};
 const make=()=>{const q=G(g),s=set();let L=picks(q);if(!L.length)L=(dm=dm||demo());const hero=L[s.m%L.length],rest=L.filter(a=>a!==hero),p=PAL[s.c];
  const T=esc(title(q))||'我們的展覽',sub=(q.th!=null?`主題：${D.th[q.th][0]}`:'小小策展人特展'),to=q.au!=null?`獻給${D.au[q.au][0]}`:'歡迎大家',who=`班級策展練習　第 ${g+1} 組`;
  const pc=(a,c='')=>`<img class="${c}" src="${pic(a.x.im[0].f)}" alt="${esc(a.x.t)}" style="object-position:${a.x.pos||'50% 50%'}">`;
  const head=`<h2>${T}</h2>`,info=`<p class="s">${sub}</p><p class="s2">${to}</p>`;
  const B=[()=>`${pc(hero,'bg')}<div class="tx">${head}${info}<p class="who">${who}</p></div>`,
   ()=>`<div class="tx"><p class="who">${who}</p>${head}<i></i>${info}</div>${pc(hero,'bg')}`,
   ()=>`<div class="tx">${head}<p class="s">${sub}　｜　${to}</p></div><div class="mo">${[hero,...rest].map(a=>pc(a)).join('')}</div><p class="who">${who}</p>`,
   ()=>`<div class="tx">${head}${info}<p class="who">${who}</p></div><div class="ci">${pc(hero)}</div><div class="th">${rest.map(a=>pc(a)).join('')}</div>`,
   ()=>`<div class="stub">${pc(hero)}</div><div class="tx"><p class="who">入場券　ADMIT ONE</p>${head}${info}<p class="who">${who}</p></div><div class="num">№ ${String(g+1).padStart(3,'0')}</div>`];
  return `<div class="l9-poster t${s.t}" data-clip style="--pb:${p[1]};--pf:${p[2]};--pa:${p[3]};--z:${[.8,1,1.22][s.z]}">${B[s.t]()}</div>`};
 const draw=()=>{const s=set(),q=G(g),L=picks(q).length?picks(q):(dm=dm||demo());
  el.innerHTML=`<div class="l9-bar">${tabs(g)}<span class="l9-gt">${picks(q).length?'':'這組還沒選文物，先用示範圖'}</span></div><div class="grow"><div class="l9-stage">${make()}</div><div class="l9-ctl l9-pc"><p>版型</p><div class="l9-3">${TPL.map((t,i)=>`<button class="bt ${s.t===i?'g':'l'}" data-t="${i}">${t}</button>`).join('')}</div><p>主圖</p><div class="l9-main">${L.map((a,i)=>`<button class="${s.m%L.length===i?'on':''}" data-m="${i}" aria-label="${esc(a.x.t)}">${img(a)}</button>`).join('')}</div><p>配色</p><div class="l9-sw">${PAL.map((p,i)=>`<button data-c="${i}" class="${s.c===i?'on':''}" style="background:linear-gradient(135deg,${p[1]} 60%,${p[3]} 60%);color:${p[2]}" aria-label="${p[0]}">${s.c===i?'✓':''}</button>`).join('')}</div><p>標題大小</p><div class="l9-3">${['小','中','大'].map((t,i)=>`<button class="bt ${s.z===i?'g':'l'}" data-z="${i}">${t}</button>`).join('')}</div><button class="bt g" data-a="full">全螢幕展示</button></div></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,s=set();if(d.g!=null){g=st.g9=+d.g;dm=null}else if(d.t!=null)s.t=+d.t;else if(d.m!=null)s.m=+d.m;else if(d.c!=null)s.c=+d.c;else if(d.z!=null)s.z=+d.z;else if(d.a==='full'){over=document.createElement('button');over.className='l9-full';over.setAttribute('aria-label','關閉海報');over.innerHTML=make()+'<span>點一下關閉</span>';over.onclick=()=>{over.remove();over=null};document.body.append(over);return}save();draw()};
 draw();return()=>over?.remove()}};

// ───── 6 小小評審團（加選） ─────
const CRIT9=['主題清楚','順序有道理','介紹聽得懂','想再看一次'],GC=['#ffd15c','#7fe0c0','#8fd0ff','#ff9a86','#d9a8ff','#c6ef6a'];
const jury={t:'小小評審團',m:5,x:1,n:['聽完導覽再打分。全班舉手決定幾顆星，或請小評審上台點。','可以多送幾位評審的分數，圖會取平均。','先說一個優點，再說一個建議。'],d(el){
 let g=gi(),cur=[0,0,0,0],cmp=false;
 const avg=i=>{const J=st.cur9?.[i]?.js||[];return J.length?CRIT9.map((_,k)=>J.reduce((s,j)=>s+j[k],0)/J.length):null};
 const radar=()=>{const c=[340,300],R=215,pt=(k,v)=>{const a=-Math.PI/2+k*Math.PI/2;return[c[0]+Math.cos(a)*R*v/5,c[1]+Math.sin(a)*R*v/5]},poly=V=>V.map((v,k)=>pt(k,v).join()).join(' ');
  const shown=(cmp?[0,1,2,3,4,5]:[g]).map(i=>[i,(!cmp&&cur.some(Boolean))?cur:avg(i)]).filter(x=>x[1]);
  return `<svg viewBox="0 0 680 600" role="img" aria-label="雷達圖">${[1,2,3,4,5].map(v=>`<polygon points="${poly([v,v,v,v])}" fill="none" stroke="#ffffff${v===5?'99':'38'}" stroke-width="2"/>`).join('')}<path d="M${c[0]} ${c[1]-R}V${c[1]+R}M${c[0]-R} ${c[1]}H${c[0]+R}" stroke="#ffffff38" stroke-width="2"/>${shown.map(([i,V])=>`<polygon points="${poly(V)}" fill="${GC[i]}" fill-opacity="${cmp?.12:.4}" stroke="${GC[i]}" stroke-width="6" stroke-linejoin="round"/>${V.map((v,k)=>`<circle cx="${pt(k,v)[0]}" cy="${pt(k,v)[1]}" r="9" fill="${GC[i]}"/>`).join('')}`).join('')}<g fill="#fff" font-size="31" font-weight="700" text-anchor="middle"><text x="340" y="55">${CRIT9[0]}</text><text x="630" y="308" style="writing-mode:vertical-rl;letter-spacing:2px" dy="-6">${CRIT9[1]}</text><text x="340" y="563">${CRIT9[2]}</text><text x="50" y="302" style="writing-mode:vertical-rl;letter-spacing:2px">${CRIT9[3]}</text></g></svg>`};
 const draw=()=>{const J=G(g).js||[],done=[0,1,2,3,4,5].map(i=>[i,avg(i)]).filter(x=>x[1]).map(([i,v])=>[i,v.reduce((a,b)=>a+b)]).sort((a,b)=>b[1]-a[1]);
  el.innerHTML=`<div class="l9-bar">${tabs(g)}<button class="bt ${cmp?'g':'l'}" data-a="cmp">${cmp?'回到單組':'比較各組'}</button></div><div class="grow"><div class="col l9-score">${cmp?(done.length?done.map(([i,s])=>`<div class="l9-rank"><i style="background:${GC[i]}"></i><b>第 ${i+1} 組</b><span>${esc(title(G(i)))||'未命名展覽'}</span><em>${s.toFixed(1)} 分</em></div>`).join('')+'<p class="say">哪一組哪一項最凸？那就是它的強項。</p>':'<p class="say">還沒有任何一組拿到分數。</p>'):CRIT9.map((c,k)=>`<div class="l9-stars"><b>${c}</b>${[1,2,3,4,5].map(v=>`<button data-st="${k},${v}" class="${cur[k]>=v?'on':''}" aria-label="${c} ${v} 分">★</button>`).join('')}<em>${cur[k]||'－'}</em></div>`).join('')+`<div class="row"><button class="bt g" data-a="ok" ${cur.every(Boolean)?'':'disabled'}>送出這位評審的分數</button><button class="bt l" data-a="clr" ${J.length?'':'disabled'}>清掉本組</button></div><p class="say">${J.length?`第 ${g+1} 組已有 ${J.length} 位評審`:'四項都點星星，再送出'}</p>`}</div><div class="l9-radar">${radar()}</div></div>`};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.g!=null){g=st.g9=+d.g;cur=[0,0,0,0];cmp=false}else if(d.st){const [k,v]=d.st.split(',').map(Number);cur[k]=v}else if(d.a==='ok'){const q=G(g);(q.js=q.js||[]).push(cur);cur=[0,0,0,0]}else if(d.a==='clr')G(g).js=[];else if(d.a==='cmp')cmp=!cmp;save();draw()};
 draw()}};

// ───── 7 我的南院護照（加選） ─────
const AW=['大家的心頭好獎','最想帶回家獎','讓人哇一聲獎','最會說故事獎','越看越有趣獎','人氣第一獎','全班收藏獎','念念不忘獎'];
const passport={t:'我的南院護照',m:5,x:1,n:['一頁一頁翻。看到自己投的那件，請舉手。','沒投過票的那一節，可以現場補選一件。','最後一頁頒總冠軍獎，請一位同學念頒獎詞。'],d(el){
 let p=0,choose=0,dir='';
 const fav=no=>{const v=st.fav?.[no]||{},L=LES[no]?.items||[];let best=null;for(const k in v)if(v[k]>0&&L[k]?.im&&(!best||v[k]>v[best]))best=k;return best==null?null:{x:L[best],n:v[best],i:+best}};
 const stamp=(no,t)=>`<svg class="l9-stamp" viewBox="0 0 120 120" aria-hidden="true" style="color:${HC[no]}"><g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="55" stroke-width="5"/><circle cx="60" cy="60" r="46" stroke-width="2" stroke-dasharray="4 4"/></g><g fill="currentColor" text-anchor="middle" font-weight="900"><text x="60" y="44" font-size="16">第 ${no} 站</text><text x="60" y="73" font-size="27">${t}</text><text x="60" y="96" font-size="15">★ ★ ★</text></g></svg>`;
 const page=no=>{const L=LES[no],f=fav(no);let body;
  if(choose===no&&L?.items)body=`<p>舉手表決，點一件</p><div class="l9-pick">${L.items.map((x,i)=>`<button data-set="${no},${i}"><img src="${pic(x.th||x.im[0].f)}" alt="${esc(x.t)}"><span>${esc(x.t)}</span></button>`).join('')}</div>`;
  else if(f)body=`<div class="l9-ph"><img src="${pic(f.x.th||f.x.im[0].f)}" alt="${esc(f.x.t)}" style="object-position:${f.x.pos||'50% 50%'}">${stamp(no,'最愛')}</div><h3>${esc(f.x.t)}</h3><p class="aw">${AW[no-1]}　${f.n} 票</p>`;
  else body=`<div class="l9-ph empty">${L?`<img src="${pic(L.home||L.cover.img)}" alt="" onerror="this.remove()">`:''}<span>${L?.items?'這一站還沒蓋章':'展廳整理中'}</span></div>${L?.items?`<button class="bt g" data-ch="${no}">現場補選一件</button>`:''}`;
  return `<div class="l9-page"><h2><em style="background:${HC[no]}">${no}</em>${hall(no)}</h2>${body}</div>`};
 const champ=()=>{const F=[1,2,3,4,5,6,7,8].map(no=>[no,fav(no)]).filter(x=>x[1]),n=F.length;
  if(!n)return `<div class="l9-page"><h2>頒獎典禮</h2><div class="l9-ph empty"><img src="${pic('hero')}" alt=""><span>獎盃還在等主人</span></div></div><div class="l9-page"><h2>怎麼拿獎</h2><p class="big9">翻回前面，<br>按「現場補選」，<br>幫每一站選出最愛。</p></div>`;
  const [no,f]=F.slice().sort((a,b)=>b[1].n-a[1].n)[0];
  return `<div class="l9-page"><h2>全班總冠軍</h2><div class="l9-ph"><img src="${pic(f.x.th||f.x.im[0].f)}" alt="${esc(f.x.t)}">${stamp(no,'冠軍')}</div><h3>${esc(f.x.t)}</h3><p class="aw">${f.n} 票，來自「${hall(no)}」</p></div><div class="l9-page"><h2>蓋章紀錄　${n}／8 站</h2><div class="l9-all">${[1,2,3,4,5,6,7,8].map(k=>{const v=fav(k);return `<div>${v?`<img src="${pic(v.x.th||v.x.im[0].f)}" alt="${esc(v.x.t)}">`:'<i></i>'}<span>第 ${k} 站</span></div>`}).join('')}</div><p class="big9">${n===8?'八站全部集滿！':'還差 '+(8-n)+' 站就集滿了。'}<br>說一說：你會帶家人先看哪一件？</p></div>`};
 const draw=()=>{const inner=p===0?`<div class="l9-cover"><svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#ffd15c" stroke-width="4" stroke-linejoin="round"><circle cx="60" cy="60" r="54"/><path d="M28 52L60 30l32 22M34 52v34M50 52v34M70 52v34M86 52v34M26 90h68"/></g></svg><h2>我的南院護照</h2><p>九站走完，蓋了哪些章？</p><button class="bt g" data-go="1">打開護照</button></div>`:`<div class="l9-book">${p<5?page(p*2-1)+page(p*2):champ()}</div>`;
  el.innerHTML=`${H('我的南院護照',p===0?'每一節全班最愛的那一件':p<5?'點箭頭翻頁':'頒獎時間')}<div class="grow ctr l9-bk ${dir}">${inner}</div><div class="row">${p?`<button class="bt l" data-go="-1">◀ 上一頁</button><span>${p}／5</span><button class="bt" data-go="1" ${p<5?'':'disabled'}>下一頁 ▶</button>`:''}</div>`;dir=''};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.go){const v=+d.go;p=Math.max(0,Math.min(5,p+v));choose=0;dir=v>0?'fw':'bw'}else if(d.ch)choose=+d.ch;else if(d.set){const [no,i]=d.set.split(',').map(Number);st.fav[no]=st.fav[no]||{};st.fav[no][i]=1;choose=0;save()}draw()};
 draw()}};

LES[9]={wall:'#6d2747',deep:'#351021',home:'en_gate',homePos:'70% 48%',cover:{h:'這次換我<br>當策展人',p:'走完八個展廳，如果只能挑 5 件，你要展哪些？給誰看？',img:'en_gate',pos:'60% 50%',alt:'白天的故宮南院一館入口',n:['開場問：前面八節，你第一個想到哪一件？','今天每組要辦一個展覽，先分好組、選好導覽員。']},
quiz:D.quiz,acts:[review,link,curate,room,poster,jury,passport]};
}

;
