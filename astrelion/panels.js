window.PN=function(t,D){
if(!document.getElementById('pn-css')){const se=document.createElement('style');se.id='pn-css';se.textContent='.pn{font-size:13px;padding:4px 0;color:var(--text-primary)}.pn .ph{font-size:13px;color:var(--text-secondary);margin:12px 0 4px}.pn table{width:100%;border-collapse:collapse;table-layout:fixed}.pn td,.pn th{overflow-wrap:anywhere}.pn th{text-align:left;font-weight:500;font-size:12px;color:var(--text-secondary);padding:4px 6px;border-bottom:0.5px solid var(--border-strong)}.pn td{padding:5px 6px;border-bottom:0.5px solid var(--border);vertical-align:top;line-height:1.5}.pn .ln{margin-top:10px;line-height:1.6}.pn .neg{color:var(--text-danger)}.pn .ic{font-size:15px;vertical-align:-2px;margin-right:6px;color:var(--text-secondary)}';document.head.appendChild(se)}
const HU={amber:'#EF9F27',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#B4B2A9',brown:'#A0703C'};
const el=document.getElementById('pn');el.className='pn';
const CF=D.cfg||{};
const I=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g,(m,n,c)=>'<i class="ti ti-'+n+' ic" aria-hidden="true"'+(c&&HU[c]?' style="color:'+HU[c]+'"':'')+'></i>').replace(/\[!(.*?)\]/g,'<span class="neg">$1</span>');
const GR={Crude:'#888780',Common:'',Uncommon:'#639922',Rare:'#378ADD',Epic:'#7F77DD',Legendary:'#D85A30',Mythic:'#E24B4A',Divine:'#EF9F27',Unique:'#D4537E'},GD={Crude:'#444441',Common:'#D3D1C7'};Object.keys(CF.gr||{}).forEach(k=>{const g=CF.gr[k];GR[g[0]]=g[3]||'#888780'});
const GC=c=>{if(typeof c!='string')return null;const k=c.trim();if(!(k in GR))return null;return '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:middle;border:0.5px solid var(--border-strong);background:'+(GD[k]||GR[k])+'"></span><span style="'+(GR[k]?'color:'+GR[k]+';':'')+'font-weight:500">'+k+'</span>'};
const F=v=>typeof v=='number'?v.toLocaleString():v;
const WD={3:[36,32,32],4:[22,20,26,32],5:[28,14,12,34,12]};
const tb=(h,c,r,w)=>{const n=(c&&c.length)||(r[0]||[]).length,W=w||WD[n],cg=W?'<colgroup>'+W.map(x=>'<col style="width:'+x+'%">').join('')+'</colgroup>':'';return (h?'<div class="ph">'+I(h)+'</div>':'')+'<table>'+cg+(c&&c.length?'<tr>'+c.map(x=>'<th>'+I(x)+'</th>').join('')+'</tr>':'')+r.map(x=>'<tr>'+x.map(y=>'<td>'+(GC(y)||I(F(y)))+'</td>').join('')+'</tr>').join('')+'</table>'};
let h='<div style="height:32px;display:flex;align-items:center;padding-right:48px;color:var(--text-secondary)">'+I(D.h||'')+'</div>';
(D.s||[]).forEach(x=>h+=tb(x[0],x[1],x[2],x[3]));
if(D.n)h+='<div class="ln">'+I(D.n)+'</div>';
el.innerHTML=h};
