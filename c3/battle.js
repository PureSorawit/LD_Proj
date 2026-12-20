window.BT=function(D){
if(!document.getElementById('bt-css')){const se=document.createElement('style');se.id='bt-css';se.textContent='.bt{font-size:13px;padding:4px 0;color:var(--text-primary);line-height:1.5}'
+'.bt .top{min-height:32px;display:flex;align-items:center;padding-right:48px;color:var(--text-secondary)}'
+'.bt .sd{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;padding:6px 10px;border-radius:var(--radius);margin:10px 0 2px}.bt .sa{background:var(--bg-accent);color:var(--text-accent)}.bt .se{background:var(--bg-danger);color:var(--text-danger)}.bt .sd .ct{margin-left:auto;font-weight:400;font-size:12px}'
+'.bt .u{padding:8px 0;border-bottom:0.5px solid var(--border)}.bt .u.dn .nm,.bt .u.dn .sb{color:var(--text-muted);text-decoration:line-through}'
+'.bt .hd{display:flex;align-items:center;gap:8px}.bt .nm{font-weight:500;overflow-wrap:anywhere}.bt .sb{font-size:12px;color:var(--text-secondary);flex:1;min-width:0}.bt .rk{flex:none;min-width:26px;text-align:center;font-size:12px;font-weight:500;padding:0 6px;border-radius:var(--radius);border:0.5px solid currentColor;box-sizing:border-box}'
+'.bt .cn{flex:none;font-size:11px;padding:1px 7px;border-radius:var(--radius);background:var(--bg-neutral);color:var(--text-secondary)}.bt .cn.bad{background:var(--bg-danger);color:var(--text-danger)}.bt .cn.warn{background:var(--bg-warning);color:var(--text-warning)}'
+'.bt .bar{display:flex;align-items:center;gap:8px;margin-top:4px}.bt .lb{flex:none;font-size:12px;color:var(--text-secondary)}.bt .tr{flex:1;min-width:0;height:7px;border-radius:4px;background:var(--bg-neutral);overflow:hidden}.bt .tr span{display:block;height:100%;border-radius:4px}.bt .nu{flex:none;font-size:12px;min-width:60px;text-align:right}.bt .wd{font-size:12px;color:var(--text-secondary);margin-top:2px}'
+'.bt .ln{margin-top:10px;color:var(--text-secondary)}.bt .neg{color:var(--text-danger)}.bt .ic{font-size:15px;vertical-align:-2px;margin-right:6px}';document.head.appendChild(se)}
const el=document.getElementById('bt');el.className='bt';
const HU={amber:'#EF9F27',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#B4B2A9',brown:'#A0703C'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=s=>esc(s).replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g,(m,n,c)=>'<i class="ti ti-'+n+' ic" aria-hidden="true"'+(c&&HU[c]?' style="color:'+HU[c]+'"':'')+'></i>').replace(/\[!(.*?)\]/g,'<span class="neg">$1</span>');
const N=v=>(Math.round(v*10)/10).toLocaleString();
const RKC={F:'#888780',E:'#1D9E75',D:'#639922',C:'#378ADD',B:'#7F77DD',A:'#D85A30',S:'#E24B4A',SS:'#E24B4A',SSS:'#EF9F27',EX:'#D4537E'};
const rk=r=>r?'<span class="rk" style="color:'+(RKC[String(r).replace(/[^A-Za-z]/g,'').toUpperCase()]||'#888780')+'">'+esc(r)+'</span>':'';
const LW=Math.max.apply(null,[2].concat((D.a||[]).concat(D.e||[]).reduce((a,u)=>a.concat((u[6]||[]).map(x=>String(x[0]).length)),[])))+1;
const bar=(lb,col,v)=>{if(v==null)return'';if(!Array.isArray(v))return '<div class="wd">'+esc(lb)+': '+I(v)+'</div>';const p=v[1]>0?Math.max(0,Math.min(100,v[0]/v[1]*100)):0;return '<div class="bar"><span class="lb" style="width:'+LW+'ch">'+esc(lb)+'</span><div class="tr"><span style="width:'+p.toFixed(1)+'%;background:'+col+'"></span></div><span class="nu'+(v[1]>0&&v[0]/v[1]<=.25?' neg':'')+'">'+N(v[0])+' / '+N(v[1])+'</span></div>'};
const BAD=/down|dead|dying|bleed|poison|burn|stun|broken|unconscious|fled|out/i,WRN=/hurt|tired|bruis|slow|afraid|shaken|weak|pinned/i;
const down=u=>(Array.isArray(u[2])&&u[2][0]<=0)||/^(down|dead|out|fled|unconscious)/i.test(String(u[4]||''));
const unit=u=>{const c=u[4]?String(u[4]):'';return '<div class="u'+(down(u)?' dn':'')+'"><div class="hd"><span class="nm">'+esc(u[0])+'</span><span class="sb">'+I(u[1]||'')+'</span>'+(c?'<span class="cn'+(BAD.test(c)?' bad':WRN.test(c)?' warn':'')+'">'+esc(c)+'</span>':'')+rk(u[5])+'</div>'+bar('HP','#E24B4A',u[2])+bar('MP','#378ADD',u[3])+(u[6]||[]).map(x=>bar(x[0],HU[x[3]]||'#888780',[x[1],x[2]])).join('')+'</div>'};
const side=(cls,ic,lb,us)=>{if(!us||!us.length)return'';const up=us.filter(u=>!down(u)).length;return '<div class="sd '+cls+'"><i class="ti ti-'+ic+'" aria-hidden="true"></i>'+esc(lb)+'<span class="ct">'+up+' of '+us.length+' standing</span></div>'+us.map(unit).join('')};
el.innerHTML='<div class="top">'+I(D.h||'')+'</div>'+side('sa','shield',D.la||'Your side',D.a)+side('se','swords',D.le||'Enemies',D.e)+(D.n?'<div class="ln">'+I(D.n)+'</div>':'')};
