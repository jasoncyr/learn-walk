(()=>{
const me=document.currentScript, root=me.dataset.root, cur=me.dataset.walk;
const ws=[...WALKS].sort((a,b)=>b.d.localeCompare(a.d));
let h='';
for(const w of ws){h+='<li><a href="'+root+'walks/'+w.k+'/index.html"'+(w.k===cur?' aria-current="page"':'')+'><small>'+w.d.replace(/-/g,'/')+'</small>'+w.t+'</a></li>'}
const a=document.createElement('aside');a.className='yr';a.id='yr';a.setAttribute('aria-label','全部走讀');
a.innerHTML='<div class="yr-h"><a href="'+root+'index.html">‹ 學習走讀</a><p>全部走讀・'+ws.length+' 場</p></div><ul>'+h+'</ul>';
const b=document.createElement('button');b.className='yr-b';b.type='button';b.textContent='☰ 全部走讀';b.setAttribute('aria-controls','yr');b.setAttribute('aria-expanded','false');
const set=o=>{a.classList.toggle('on',o);b.setAttribute('aria-expanded',o);b.textContent=o?'✕ 關閉':'☰ 全部走讀'};
b.onclick=()=>set(!a.classList.contains('on'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
document.body.append(a,b);
})();