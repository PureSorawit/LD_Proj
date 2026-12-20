window.MN=function(D){
if(!document.getElementById('mn-css')){const se=document.createElement('style');se.id='mn-css';se.textContent='.mn{font-size:14px;padding:4px 0;color:var(--text-primary);line-height:1.5}.mn .top{min-height:32px;display:flex;align-items:center;padding-right:48px;font-size:13px;color:var(--text-secondary)}.mn .ph{font-size:12px;color:var(--text-secondary);margin:12px 0 6px}'
+'.mn .it{display:flex;align-items:center;gap:10px;border:0.5px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface-2);margin-bottom:6px;cursor:pointer}.mn .it:hover{border-color:var(--border-strong)}.mn .it.no{cursor:default;background:transparent;border-style:dashed}.mn .it>i{flex:none;font-size:18px;color:var(--text-secondary)}'
+'.mn .tx{flex:1;min-width:0;overflow-wrap:anywhere}.mn .sb{font-size:12px;color:var(--text-secondary)}.mn .it.no .lb{color:var(--text-secondary)}.mn .it.no .sb{color:var(--text-danger)}.mn .rt{flex:none;font-size:13px;text-align:right;white-space:nowrap}.mn .go{flex:none;font-size:16px;color:var(--text-secondary)}'
+'.mn .ln{margin-top:8px;font-size:13px;color:var(--text-secondary)}.mn .ic{font-size:15px;vertical-align:-2px;margin-right:6px}';document.head.appendChild(se)}
const el=document.getElementById('mn');el.className='mn';
const HU={amber:'#EF9F27',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#B4B2A9',brown:'#A0703C'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=s=>esc(s).replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g,(m,n,c)=>'<i class="ti ti-'+n+' ic" aria-hidden="true"'+(c&&HU[c]?' style="color:'+HU[c]+'"':'')+'></i>');
const S=D.s||[];
let h='<div class="top">'+I(D.h||'')+'</div>';
S.forEach((g,gi)=>{if(g[0])h+='<div class="ph">'+esc(g[0])+'</div>';(g[1]||[]).forEach((x,i)=>{const no=x[4],ic=/^[a-z0-9-]+$/.test(x[5]||'')?x[5]:'';
h+='<div class="it'+(no?' no':'')+'"'+(no?'':' role="button" tabindex="0" data-g="'+gi+'" data-i="'+i+'"')+'>'+(ic?'<i class="ti ti-'+ic+'" aria-hidden="true"></i>':'')+'<div class="tx"><div class="lb">'+esc(x[0])+'</div>'+(no||x[1]?'<div class="sb">'+esc(no||x[1])+'</div>':'')+'</div>'+(x[3]?'<span class="rt">'+esc(x[3])+'</span>':'')+(no?'':'<i class="ti ti-arrow-up-right go" aria-hidden="true"></i>')+'</div>'})});
if(D.n)h+='<div class="ln">'+I(D.n)+'</div>';
el.innerHTML=h;
const go=t=>{const b=t.closest('[data-g]');if(!b)return;const x=((S[+b.dataset.g]||[])[1]||[])[+b.dataset.i];if(x&&x[2])sendPrompt(x[2])};
el.onclick=ev=>go(ev.target);
el.onkeydown=ev=>{if((ev.key=='Enter'||ev.key==' ')&&ev.target.closest('[data-g]')){ev.preventDefault();go(ev.target)}}};
