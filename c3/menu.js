/* Service menu: one tap = one order. Call MN(D), div id "mn". Tabs and details: c3/README.md */
window.MN=function(D){
if(!document.getElementById('mn-css')){const se=document.createElement('style');se.id='mn-css';se.textContent='.mn{font-size:14px;padding:4px 0;color:var(--text-primary);line-height:1.5}.mn .top{min-height:32px;display:flex;align-items:center;padding-right:104px;font-size:13px;color:var(--text-secondary)}.mn .ph{font-size:12px;color:var(--text-secondary);margin:12px 0 6px}'
+'.mn .it{display:flex;align-items:center;gap:10px;border:0.5px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface-2);margin-bottom:6px}.mn .it[data-g]{cursor:pointer}.mn .it[data-g]:hover{border-color:var(--border-strong)}.mn .it.no{background:transparent;border-style:dashed}.mn .it>i{flex:none;font-size:18px;color:var(--text-secondary)}'
+'.mn .tx{flex:1;min-width:0;overflow-wrap:anywhere}.mn .sb{font-size:12px;color:var(--text-secondary)}.mn .it.no .lb{color:var(--text-secondary)}.mn .wy{font-size:12px;color:var(--text-danger)}.mn .rt{flex:none;font-size:13px;text-align:right;white-space:nowrap}.mn .go{flex:none;font-size:16px;color:var(--text-secondary)}'
+'.mn .tb{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.mn .b{box-sizing:border-box;height:32px!important;min-height:0!important;font-size:13px!important;line-height:1!important;padding:0 12px!important;margin:0;display:inline-flex;align-items:center;justify-content:center;gap:6px}.mn .b[aria-selected=true]{background:var(--text-primary)!important;color:var(--surface-2)!important}.mn .dt{margin-top:6px;font-size:13px;color:var(--text-primary)}.mn .dt .b{margin-top:8px}'
+'.mn .ln{margin-top:8px;font-size:13px;color:var(--text-secondary)}.mn .ic{font-size:15px;vertical-align:-2px;margin-right:6px}';document.head.appendChild(se)}
const el=document.getElementById('mn');el.className='mn';
const HU={amber:'#EF9F27',gold:'#C98A12',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#B4B2A9',brown:'#A0703C'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=s=>esc(s).replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g,(m,n,c)=>'<i class="ti ti-'+n+' ic" aria-hidden="true"'+(c&&HU[c]?' style="color:'+HU[c]+'"':'')+'></i>');
const S=D.s||[],cnt=S.reduce((a,g)=>a+(g[1]||[]).length,0),T=D.tabs!=null?!!D.tabs:S.length>1&&cnt>11;let tab=Math.min(Math.max(0,+D.tab||0),Math.max(0,S.length-1)),op='';
const item=(x,gi,i)=>{const no=x[4],m=/^([a-z0-9-]+)(?::([a-z]+))?$/.exec(x[5]||''),k=gi+'.'+i,dt=x[6],o=op==k,act=dt||!no;
return '<div class="it'+(no?' no':'')+'"'+(act?' role="button" tabindex="0" data-g="'+gi+'" data-i="'+i+'"'+(dt?' aria-expanded="'+o+'"':''):'')+'>'+(x[5]==='px'&&window.C3I?C3I(x[0]):m?'<i class="ti ti-'+m[1]+'" aria-hidden="true"'+(HU[m[2]]?' style="color:'+HU[m[2]]+'"':'')+'></i>':'')+'<div class="tx"><div class="lb">'+esc(x[0])+'</div>'+(x[1]?'<div class="sb">'+esc(x[1])+'</div>':'')+(no?'<div class="wy">'+esc(no)+'</div>':'')+(dt&&o?'<div class="dt">'+I(dt)+(x[2]&&!no?'<div><button class="b" data-go="1">'+esc(D.b||'Take it')+' ↗</button></div>':'')+'</div>':'')+'</div>'+(x[3]?'<span class="rt">'+(/^[\d,. ]+z\b/.test(x[3])?'<i class="ti ti-circle-letter-z" style="color:#C98A12;vertical-align:-2px;font-size:1.15em" aria-hidden="true"></i> ':'')+esc(x[3])+'</span>':'')+(act?'<i class="ti ti-'+(dt?(o?'chevron-up':'chevron-down'):'arrow-up-right')+' go" aria-hidden="true"></i>':'')+'</div>'};
function draw(){let h='<div class="top">'+I(D.h||'')+'</div>';
if(T)h+='<div class="tb" role="tablist">'+S.map((g,i)=>'<button class="b" role="tab" data-t="'+i+'" aria-selected="'+(i==tab)+'">'+esc(g[0]||i+1)+' '+(g[1]||[]).length+'</button>').join('')+'</div>';
S.forEach((g,gi)=>{if(T&&gi!=tab)return;if(g[0]&&!T)h+='<div class="ph">'+esc(g[0])+'</div>';if(g[2])h+='<div class="sb" style="margin:0 0 6px">'+I(g[2])+'</div>';(g[1]||[]).forEach((x,i)=>h+=item(x,gi,i))});
if(D.n)h+='<div class="ln">'+I(D.n)+'</div>';el.innerHTML=h}
draw();
const go=(t,kb)=>{const tb=t.closest('[data-t]');if(tb){tab=+tb.dataset.t;op='';draw();if(kb)el.querySelector('[data-t="'+tab+'"]').focus();return}
const b=t.closest('[data-g]');if(!b)return;const g=b.dataset.g,i=b.dataset.i,x=((S[+g]||[])[1]||[])[+i];if(!x)return;
if(x[6]&&!t.closest('[data-go]')){if(t.closest('.dt'))return;op=op==g+'.'+i?'':g+'.'+i;draw();if(kb)el.querySelector('[data-g="'+g+'"][data-i="'+i+'"]').focus();return}
if(x[2]&&!x[4])sendPrompt(x[2])};
el.onclick=ev=>go(ev.target,!ev.detail);
el.onkeydown=ev=>{if((ev.key=='Enter'||ev.key==' ')&&!ev.target.closest('button')&&ev.target.closest('[data-g]')){ev.preventDefault();go(ev.target,1)}}};
