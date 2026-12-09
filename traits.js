window.TT=function(D){
if(!document.getElementById('tt-css')){const se=document.createElement('style');se.id='tt-css';se.textContent='.tt{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;padding:4px 0}.tt .cd{border:0.5px solid var(--border);border-radius:12px;padding:12px;background:var(--surface-2);display:flex;flex-direction:column;gap:6px}.tt .g{font-size:12px;display:flex;align-items:center;gap:6px;color:var(--text-secondary)}.tt .d{width:8px;height:8px;border-radius:50%;border:0.5px solid var(--border-strong)}.tt .nm{font-size:15px;font-weight:500}.tt .ef{font-size:13px;line-height:1.5;color:var(--text-secondary);flex:1}.tt .bt{display:flex;gap:6px;margin-top:4px}.tt-h{font-size:13px;color:var(--text-secondary);margin-bottom:6px}';document.head.appendChild(se)}
const G={c:['Crude','#2C2C2A'],m:['Common','#D3D1C7'],u:['Uncommon','#639922'],r:['Rare','#378ADD'],e:['Epic','#7F77DD'],l:['Legendary','#EF9F27']};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=document.getElementById('tt');
let h=D.h?'<div class="tt-h">'+esc(D.h)+'</div>':'';h+='<div class="tt">';
D.c.forEach((x,i)=>{const g=G[x[1]]||G.m;h+='<div class="cd"><div class="g"><span class="d" style="background:'+g[1]+'"></span>'+g[0]+' · '+esc(x[2])+'</div><div class="nm">'+esc(x[0])+'</div><div class="ef">'+esc(x[3])+'</div><div class="bt"><button data-a="p" data-i="'+i+'">Pick ↗</button>'+(D.hold?'<button data-a="h" data-i="'+i+'">Hold</button>':'')+'</div></div>'});
el.innerHTML=h+'</div>';
el.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const x=D.c[+b.dataset.i];sendPrompt(b.dataset.a=='h'?'I hold '+x[0]+' for later.':'I pick '+x[0]+'.')})};
