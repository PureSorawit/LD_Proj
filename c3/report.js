window.HR=function(D){
if(!document.getElementById('hr-css')){const se=document.createElement('style');se.id='hr-css';se.textContent='.hr{font-size:13px;padding:4px 0;color:var(--text-primary);line-height:1.5}.hr .top{min-height:32px;display:flex;align-items:center;padding-right:48px;color:var(--text-secondary)}'
+'.hr .mg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:4px 0}.hr .mc{background:var(--bg-neutral);border-radius:var(--radius);padding:10px 12px}.hr .ml{font-size:12px;color:var(--text-secondary)}.hr .mv{font-size:18px;font-weight:500}.hr .ms{font-size:12px;color:var(--text-secondary)}'
+'.hr .lv{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.hr .lu{display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:3px 9px;border-radius:var(--radius);background:var(--bg-success);color:var(--text-success)}'
+'.hr .ph{font-size:12px;color:var(--text-secondary);margin:12px 0 4px}.hr .tq{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:0.5px solid var(--border)}.hr .tq .k{flex:1;min-width:0;overflow-wrap:anywhere}.hr .tq .s{color:var(--text-secondary);font-size:12px}.hr .tq .r{flex:none;text-align:right}'
+'.hr .bar{display:flex;align-items:center;gap:8px;margin:5px 0}.hr .lb{flex:none;color:var(--text-secondary);font-size:12px}.hr .tr{flex:1;min-width:0;height:8px;border-radius:4px;background:var(--bg-neutral);overflow:hidden}.hr .tr span{display:block;height:100%;border-radius:4px}.hr .nu{flex:none;font-size:12px;min-width:64px;text-align:right}'
+'.hr .sp{margin-top:12px;padding:8px 10px;border-radius:var(--radius);background:var(--bg-warning);color:var(--text-warning)}.hr .ln{margin-top:10px;color:var(--text-secondary)}.hr .neg{color:var(--text-danger)}.hr .ic{font-size:15px;vertical-align:-2px;margin-right:6px}';document.head.appendChild(se)}
const el=document.getElementById('hr');el.className='hr';
const HU={amber:'#EF9F27',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#B4B2A9',brown:'#A0703C'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=s=>esc(s).replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g,(m,n,c)=>'<i class="ti ti-'+n+' ic" aria-hidden="true"'+(c&&HU[c]?' style="color:'+HU[c]+'"':'')+'></i>').replace(/\[!(.*?)\]/g,'<span class="neg">$1</span>');
const N=v=>typeof v=='number'?(Math.round(v*10)/10).toLocaleString():esc(v);
const BX=D.bars||[],LW=Math.max.apply(null,[4].concat(BX.map(x=>String(x[0]).length)))+1;
const bar=x=>{const p=x[2]>0?Math.max(0,Math.min(100,x[1]/x[2]*100)):0;return '<div class="bar"><span class="lb" style="width:'+LW+'ch">'+esc(x[0])+'</span><div class="tr"><span style="width:'+p.toFixed(1)+'%;background:'+(HU[x[3]]||'#888780')+'"></span></div><span class="nu">'+N(x[1])+' / '+N(x[2])+'</span></div>'};
let h='<div class="top">'+I(D.h||'Hunt report')+'</div>';
if((D.cards||[]).length)h+='<div class="mg">'+D.cards.map(c=>'<div class="mc"><div class="ml">'+esc(c[0])+'</div><div class="mv">'+N(c[1])+'</div>'+(c[2]?'<div class="ms">'+I(c[2])+'</div>':'')+'</div>').join('')+'</div>';
if((D.lv||[]).length)h+='<div class="lv">'+D.lv.map(l=>'<span class="lu"><i class="ti ti-arrow-up" aria-hidden="true"></i>'+esc(l[0])+' '+N(l[1])+' → '+N(l[2])+'</span>').join('')+'</div>';
h+=BX.map(bar).join('');
if((D.kills||[]).length)h+='<div class="ph">Kills</div>'+D.kills.map(k=>'<div class="tq"><span class="k">'+esc(k[0])+(k[2]?' <span class="s">'+I(k[2])+'</span>':'')+'</span><span class="r">×'+N(k[1])+'</span></div>').join('');
if(D.drops)h+='<div class="ph">Drops</div>'+(D.drops.length?D.drops.map(k=>'<div class="tq"><span class="k">'+I(k[0])+(k[2]?' <span class="s">'+I(k[2])+'</span>':'')+'</span><span class="r">×'+N(k[1])+'</span></div>').join(''):'<div class="tq"><span class="s">Nothing dropped.</span></div>');
if((D.res||[]).length)h+='<div class="ph">Before and after</div>'+D.res.map(r=>{const low=r[3]>0&&typeof r[2]=='number'&&r[2]/r[3]<=.25;return '<div class="tq"><span class="k">'+I(r[0])+'</span><span class="r">'+N(r[1])+' → <span class="'+(low?'neg':'')+'">'+N(r[2])+'</span>'+(r[3]!=null?' <span class="s">/ '+N(r[3])+'</span>':'')+'</span></div>'}).join('');
if(D.stop)h+='<div class="sp"><i class="ti ti-player-stop ic" aria-hidden="true"></i>'+I(D.stop)+'</div>';
if(D.n)h+='<div class="ln">'+I(D.n)+'</div>';
el.innerHTML=h};
