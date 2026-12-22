/* Choice card. Call CC(title, [[plan, hint], ...]), div id "cc". Data format, tested example and tips: ld/README.md */
window.CC=function(hd,ops){
const css='.cc{display:flex;flex-direction:column;gap:8px;padding:4px 0}.cc .hd{font-size:13px;color:var(--text-secondary);height:32px;display:flex;align-items:center}.op{display:flex;gap:12px;align-items:center;border:0.5px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface-2)}.op .n{font-size:13px;color:var(--text-secondary);width:14px;flex:none}.op .tx{flex:1;min-width:0}.op .pl{font-size:14px;line-height:1.5;color:var(--text-primary)}.op .ht{font-size:12px;line-height:1.5;color:var(--text-secondary);margin-top:2px}.bt{display:flex;gap:6px;flex:none}.bt button,.own button{box-sizing:border-box;height:32px;font-size:13px;padding:0 12px;border:0.5px solid var(--border-strong);border-radius:var(--radius);background:var(--surface-1);color:var(--text-primary);cursor:pointer}.own{display:flex;gap:8px;align-items:flex-start;margin-top:4px}.own textarea{box-sizing:border-box;display:block;flex:1;min-width:0;font:inherit;font-size:14px;line-height:1.5;padding:6px 10px;border:0.5px solid var(--border-strong);border-radius:var(--radius);background:var(--surface-2);color:var(--text-primary);resize:none;overflow:hidden}.cc .er{font-size:13px;color:var(--text-danger);min-height:16px}';
const se=document.createElement('style');se.textContent=css;document.head.appendChild(se);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const box=document.getElementById('cc');box.className='cc';
let h='<div class="hd">'+esc(hd||'What next?')+'</div>';
ops.forEach((o,i)=>{h+='<div class="op"><span class="n">'+(i+1)+'</span><div class="tx"><div class="pl">'+esc(o[0])+'</div>'+(o[1]?'<div class="ht">'+esc(o[1])+'</div>':'')+'</div><div class="bt"><button data-a="e" data-i="'+i+'">Edit</button><button data-a="g" data-i="'+i+'">Go</button></div></div>'});
h+='<div class="own"><textarea rows="1" placeholder="Write your own action, or click Edit above…"></textarea><button data-a="s">Go</button></div><div class="er"></div>';
box.innerHTML=h;
const t=box.querySelector('textarea'),er=box.querySelector('.er');
const fit=()=>{t.style.height='auto';t.style.height=(t.scrollHeight+1)+'px'};
fit();t.addEventListener('input',()=>{fit();er.textContent=''});
box.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a,i=+b.dataset.i;
if(a=='e'){t.value=ops[i][0];fit();t.focus()}
else if(a=='g')sendPrompt(ops[i][0]);
else if(a=='s'){const v=t.value.trim();if(!v){er.textContent='Type an action first';return}sendPrompt(v)}})};
