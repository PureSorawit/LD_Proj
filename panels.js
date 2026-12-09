window.PN=function(t,D){
if(!document.getElementById('pn-css')){const se=document.createElement('style');se.id='pn-css';se.textContent='.pn{font-size:13px;padding:4px 0;color:var(--text-primary)}.pn .ph{font-size:13px;color:var(--text-secondary);margin:12px 0 4px}.pn table{width:100%;border-collapse:collapse}.pn th{text-align:left;font-weight:500;font-size:12px;color:var(--text-secondary);padding:4px 6px;border-bottom:0.5px solid var(--border-strong)}.pn td{padding:5px 6px;border-bottom:0.5px solid var(--border);vertical-align:top;line-height:1.5}.pn .ln{margin-top:10px;line-height:1.6}.pn .neg{color:var(--text-danger)}.pn .ic{font-size:15px;vertical-align:-2px;margin-right:6px;color:var(--text-secondary)}.s{display:inline-block;margin:0 4px 0 0;vertical-align:middle}.fe{width:9px;height:9px;background:#5F5E5A;border-radius:2px}.cu{width:7px;height:7px;background:#E8853A;transform:rotate(45deg);margin-right:6px}.wd{width:12px;height:7px;background:#8B5A2B;border-radius:4px}.st{width:10px;height:8px;background:#9C9A92;border-radius:50% 40% 55% 45%}.co{width:9px;height:9px;background:#2C2C2A;border-radius:2px;position:relative;box-shadow:0 0 0 1px #888780}.co::after{content:"";position:absolute;width:3px;height:3px;background:#E8853A;border-radius:50%;right:1px;bottom:1px}.wa{width:8px;height:8px;background:#378ADD;border-radius:50% 0 50% 50%;transform:rotate(-45deg);margin-right:6px}.fo{width:10px;height:7px;background:#D9B56B;border-radius:50%}';document.head.appendChild(se)}
const HU={amber:'#EF9F27',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#B4B2A9',brown:'#A0703C'};const el=document.getElementById('pn');el.className='pn';
const I=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\{(fe|cu|wd|st|co|wa|fo)\}/g,(m,k)=>'<span class="s '+k+'"></span>').replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g,(m,n,c)=>'<i class="ti ti-'+n+' ic" aria-hidden="true"'+(c&&HU[c]?' style="color:'+HU[c]+'"':'')+'></i>').replace(/\[!(.*?)\]/g,'<span class="neg">$1</span>');
const F=v=>typeof v=='number'?v.toLocaleString():v;
const tb=(h,c,r)=>(h?'<div class="ph">'+I(h)+'</div>':'')+'<table>'+(c&&c.length?'<tr>'+c.map(x=>'<th>'+I(x)+'</th>').join('')+'</tr>':'')+r.map(x=>'<tr>'+x.map(y=>'<td>'+I(F(y))+'</td>').join('')+'</tr>').join('')+'</table>';
const MAT=['{fe}Iron','{cu}Copper','{wd}Wood','{st}Stone'];
const r1=x=>Math.round(x*10)/10;
const lw=(d,s)=>d<3?'[!'+s+']':s;
function sup(full){const c=D.co,w=D.wa,f=D.fo,dc=Math.floor(c[0]/c[2]),dw=r1(w[0]/w[2]),net=f[1]-f[2],df=net>0?Math.floor(f[0]/net):'∞';
return full?[['{co}Coal',F(c[0])+' / '+F(c[1]),c[2]+' parked · '+c[3]+'/h moving',lw(dc,'~'+dc+' days parked')+' · ~'+Math.floor(c[0]/c[3])+' h moving'],['{wa}Water',F(w[0])+' / '+F(w[1])+' L','~'+w[2]+' L',lw(dw,'~'+dw+' days')],['{fo}Food ('+f[3]+')','~'+F(f[0])+' kg','−'+f[1]+' eaten · +'+f[2]+' grown',lw(df,'~'+df+' days')+(f[4]?' ('+f[4]+')':'')]]
:[['{co}Coal',F(c[0])+' / '+F(c[1]),lw(dc,'~'+dc+' days')],['{wa}Water',F(w[0])+' / '+F(w[1])+' L',lw(dw,'~'+dw+' days')],['{fo}Food ('+f[3]+')','~'+F(f[0])+' kg',lw(df,'~'+df+' days')]]}
let h='';
h+='<div style="height:32px;display:flex;align-items:center;padding-right:48px;color:var(--text-secondary)">'+I(D.h||'')+'</div>';
if(t=='res'){h+='<div class="ln">'+I('{i:package:brown}')+'Cargo: '+F(D.cg[0])+' / '+F(D.cg[1])+'</div>';
h+=tb('Materials',['','Have','Today','Notes'],MAT.map((m,i)=>[m,D.R[i],D.td[i]||'—',D.nt[i]||'']));
h+=tb('Supplies',['','Have','Per day','Lasts'],sup(1));
h+=tb('Special items',['Item','Notes'],D.it);
h+='<div class="ln">'+I('{i:coins:amber}')+'Gate Marks: '+F(D.gm)+' · '+I('{i:sparkles:purple}')+'Rake\'s GP: '+F(D.gp)+'</div>'}
else if(t=='status'){const T=D.tr;
h+=tb('Train',[],[['{i:shield:blue}Hull',T[0]+'% (max '+T[1]+'%)'],['{i:train:gray}Carriages',T[2]+' / '+T[3]],['{i:bolt:amber}Power',T[4]+' / '+T[5]+' kW peak']].concat(D.dmg?[['{i:alert-triangle:red}Damaged',D.dmg]]:[]));
h+=tb('Supplies',[],sup(0));
h+=tb('Materials',[],MAT.map((m,i)=>[m,D.R[i]]).concat([['{i:package:brown}Cargo',F(D.cg[0])+' / '+F(D.cg[1])]]));
const P=D.pp;h+=tb('People',[],[['{i:users:purple}Named crew',P[0]],['{i:users-group:teal}Population',P[1]],['{i:'+({Low:'mood-sad:red',Steady:'mood-neutral:amber',High:'mood-smile:green'}[P[2]]||'mood-neutral:amber')+'}Morale',P[2]],['{i:bed:brown}Berths',P[3]+' / '+P[4]+(P[3]>=P[4]?' [!full]':'')]]);
h+='<div class="ln">'+I(D.rk)+'</div>'}
else{(D.s||[]).forEach(x=>h+=tb(x[0],x[1],x[2]))}
if(D.n)h+='<div class="ln">'+I(D.n)+'</div>';
el.innerHTML=h};
