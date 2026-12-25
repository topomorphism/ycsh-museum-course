// 每個畫面：t 標題、m 建議分鐘、n 老師提示、d 繪製
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const st=(()=>{let d={};try{d=JSON.parse(localStorage.getItem('npmguide2')||'{}')}catch{}return Object.assign({teams:[0,0,0,0,0,0],n:6,max:30,used:[],seen:{},fav:{},votes:{},drawn:[]},d)})();
const save=()=>{try{localStorage.setItem('npmguide2',JSON.stringify(st))}catch{}};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
window.LES={}; // 各節課登記在這裡：LES[節次]={cover,wall,deep,items,quiz,acts}
const pic=n=>`img/${n}.jpg`,H=(t,s)=>`<div><h1>${t}</h1>${s?`<p class="sub">${s}</p>`:''}</div>`;
// 拖曳：手指拖到目標放開，或先點選、再點目標
function dragger(el,{drop,tap}){let g,src,x0,y0,over;const clear=()=>{g?.remove();g=null;src=null;over?.classList.remove('over');over=null};
  el.addEventListener('pointerdown',e=>{const s=e.target.closest('[data-drag]');if(!s||!e.isPrimary)return;src=s;x0=e.clientX;y0=e.clientY;try{el.setPointerCapture(e.pointerId)}catch{}});
  el.addEventListener('pointermove',e=>{if(!src)return;if(!g){if(Math.hypot(e.clientX-x0,e.clientY-y0)<14)return;const r=src.getBoundingClientRect();g=src.cloneNode(true);g.classList.add('ghost');g.style.width=r.width+'px';g.style.height=r.height+'px';document.body.append(g)}
    g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';const o=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop]');if(o!==over){over?.classList.remove('over');over=o;o?.classList.add('over')}});
  el.addEventListener('pointerup',e=>{const s=src,m=!!g;clear();if(m){const o=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop]');drop(s.dataset.drag,o?o.dataset.drop:null,s)}else{const h=document.elementFromPoint(e.clientX,e.clientY),b=h?.closest('[data-drag],[data-drop],button');b&&el.contains(b)&&tap(b)}});
  el.addEventListener('pointercancel',clear);
  el.addEventListener('keydown',e=>{const b=e.target.closest('[data-drag],[data-drop]');if(b&&e.key==='Enter'){e.preventDefault();tap(b)}})}
