window.RC=function(D){
if(!document.getElementById('rc-css')){const se=document.createElement('style');se.id='rc-css';se.textContent='.rc{font-size:13px;padding:4px 0;color:var(--text-primary);line-height:1.5}'
+'.rc .top{min-height:32px;display:flex;flex-direction:column;justify-content:center;padding-right:48px}.rc .nm{font-size:16px;font-weight:500}.rc .sub{font-size:12px;color:var(--text-secondary)}'
+'.rc .chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.rc .chip{display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:3px 9px;border:0.5px solid var(--border-strong);border-radius:var(--radius);background:var(--surface-2)}.rc .chip .k{color:var(--text-secondary)}.rc .chip b{font-weight:500}'
+'.rc .bar{display:flex;align-items:center;gap:8px;margin:5px 0}.rc .bar .lb{width:34px;flex:none;color:var(--text-secondary);font-size:12px}.rc .tr{flex:1;min-width:0;height:8px;border-radius:4px;background:var(--bg-neutral);overflow:hidden}.rc .tr span{display:block;height:100%;border-radius:4px}.rc .bar .nu{flex:none;font-size:12px;min-width:64px;text-align:right}'
+'.rc .tabs{display:flex;gap:6px;margin:12px 0 4px}.rc .tabs button{height:32px;font-size:13px;line-height:1!important;padding:0 12px!important;margin:0;display:inline-flex;align-items:center;gap:6px;box-sizing:border-box}.rc .tabs .on{background:var(--text-primary)!important;color:var(--surface-2)!important;border-color:var(--text-primary)!important}'
+'.rc .ph{font-size:12px;color:var(--text-secondary);margin:12px 0 6px}'
+'.rc .sg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.rc .st{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:var(--radius);background:var(--bg-neutral)}.rc .st i{font-size:18px;flex:none}.rc .st .sn{flex:1;min-width:0}.rc .st .sx{font-size:11px;color:var(--text-secondary)}.rc .st .sv{font-size:18px;font-weight:500;flex:none}'
+'.rc .af{display:flex;flex-wrap:wrap;gap:6px}.rc .el{display:inline-flex;align-items:center;gap:6px;font-size:12px;padding:3px 9px;border-radius:var(--radius);border:0.5px solid var(--border-strong);background:var(--surface-2)}.rc .el.no{border-style:dashed;color:var(--text-muted);background:transparent}.rc .dot{width:8px;height:8px;border-radius:50%;flex:none}.rc .el.no .dot{background:transparent!important;border:1px dashed var(--border-stronger);box-sizing:border-box}'
+'.rc .sk{border-bottom:0.5px solid var(--border)}.rc .sh{display:flex;align-items:center;gap:8px;padding:8px 0;cursor:pointer}.rc .sh .ch{font-size:16px;color:var(--text-secondary);flex:none}.rc .sh .sn{flex:1;min-width:0;overflow-wrap:anywhere}.rc .rk{flex:none;min-width:30px;text-align:center;font-size:12px;font-weight:500;padding:1px 6px;border-radius:var(--radius);border:0.5px solid currentColor;box-sizing:border-box}.rc .sh .tr{flex:none;width:72px}.rc .sh .pc{flex:none;width:36px;text-align:right;font-size:12px;color:var(--text-secondary)}.rc .sh .pw{flex:none;max-width:120px;text-align:right;font-size:12px;color:var(--text-secondary)}'
+'.rc .sb{padding:0 0 10px 24px;color:var(--text-secondary)}.rc .tq{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 0;color:var(--text-primary)}.rc .mk{flex:none;font-size:11px;padding:1px 7px;border-radius:var(--radius);border:0.5px solid currentColor}'
+'.rc .cd{border:0.5px solid var(--border);border-radius:12px;padding:10px 12px;background:var(--surface-2);margin-bottom:6px}.rc .cg{font-size:12px;display:flex;align-items:center;gap:6px;color:var(--text-secondary)}.rc .cn{font-size:14px;font-weight:500;margin-top:2px}.rc .ce{color:var(--text-secondary)}.rc .act{margin-left:auto;font-size:11px;padding:1px 7px;border-radius:var(--radius);background:var(--bg-success);color:var(--text-success)}'
+'.rc .ln{margin-top:10px;color:var(--text-secondary)}.rc .neg{color:var(--text-danger)}.rc .ic{font-size:15px;vertical-align:-2px;margin-right:6px}.rc .em{color:var(--text-secondary);padding:8px 0}';document.head.appendChild(se)}
const el=document.getElementById('rc');el.className='rc';
const HU={amber:'#EF9F27',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#B4B2A9',brown:'#A0703C'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const I=s=>esc(s).replace(/\{i:([a-z0-9-]+)(?::([a-z]+))?\}/g,(m,n,c)=>'<i class="ti ti-'+n+' ic" aria-hidden="true"'+(c&&HU[c]?' style="color:'+HU[c]+'"':'')+'></i>').replace(/\[!(.*?)\]/g,'<span class="neg">$1</span>');
const N=v=>typeof v=='number'?(Math.round(v*10)/10).toLocaleString():esc(v);
const CN=D.coin||[['p',100000],['g',1000],['s',10],['c',1]];
const M=v=>{if(typeof v!='number')return esc(v);v=Math.round(v);let a=Math.abs(v),o=[];CN.forEach(c=>{const k=Math.floor(a/c[1]);if(k){o.push(k.toLocaleString()+c[0]);a-=k*c[1]}});return (v<0?'−':'')+(o.join(' ')||'0'+CN[CN.length-1][0])};
const RKC={F:'#888780',E:'#1D9E75',D:'#639922',C:'#378ADD',B:'#7F77DD',A:'#D85A30',S:'#E24B4A',SS:'#E24B4A',SSS:'#EF9F27',EX:'#D4537E'};
const rkc=r=>RKC[String(r).replace(/[^A-Za-z]/g,'').toUpperCase()]||'#888780';
const rk=r=>'<span class="rk" style="color:'+rkc(r)+'">'+esc(r)+'</span>';
const SI=Object.assign({Strength:['barbell','#D85A30'],Agility:['feather','#1D9E75'],Vitality:['shield','#639922'],Mind:['brain','#7F77DD'],Spirit:['sparkles','#EF9F27']},D.si||{});
const EC=Object.assign({Fire:'#D85A30',Water:'#378ADD',Wind:'#1D9E75',Earth:'#A0703C',Light:'#EF9F27',Shadow:'#7F77DD',Lightning:'#FAC775',Ice:'#85B7EB',Wood:'#639922',Metal:'#B4B2A9',Life:'#97C459',Illusion:'#D4537E',Poison:'#3B6D11',Radiance:'#FAC775',Space:'#534AB7',Gravity:'#878787',Time:'#5DCAA5',Soul:'#ED93B1',Void:'#5E5E5E'},D.ec||{});
const GR={c:['Crude','#444441','#888780'],m:['Common','#D3D1C7',''],u:['Uncommon','#639922','#639922'],r:['Rare','#378ADD','#378ADD'],e:['Epic','#7F77DD','#7F77DD'],l:['Legendary','#D85A30','#D85A30'],y:['Mythic','#E24B4A','#E24B4A'],d:['Divine','#EF9F27','#EF9F27'],x:['Unique','#D4537E','#D4537E']};
const gr=g=>{let x=GR[g];if(!x)Object.keys(GR).forEach(k=>{if(GR[k][0]==g)x=GR[k]});return x||null};
const MK={L:['Learned','var(--text-secondary)'],P:['Practised','#378ADD'],M:['Mastered','#BA7517']};
const mk=m=>{const k=String(m||'').charAt(0).toUpperCase(),x=MK[k];return x?'<span class="mk" style="color:'+x[1]+'">'+x[0]+'</span>':'<span class="mk" style="color:var(--text-secondary)">'+esc(m)+'</span>'};
const BX=D.bars||[],LW=Math.max.apply(null,[2].concat(BX.map(x=>String(x[0]).length)))+1;const bar=(lb,ic,col,v)=>{if(!v)return'';const p=v[1]>0?Math.max(0,Math.min(100,v[0]/v[1]*100)):0;return '<div class="bar"><span class="lb" style="width:'+LW+'ch">'+esc(lb)+'</span><div class="tr"><span style="width:'+p.toFixed(1)+'%;background:'+col+'"></span></div><span class="nu'+(v[1]>0&&v[0]/v[1]<=.25?' neg':'')+'">'+N(v[0])+' / '+N(v[1])+'</span></div>'};
const SK=D.sk||[],TL=D.talents||[],TI=D.titles||[];
const nsk=SK.reduce((a,g)=>a+(g[1]||[]).length,0);
const TABS=[['r','Record']].concat(D.sk?[['s','Skills'+(nsk?' '+nsk:'')]]:[]).concat(D.talents||D.titles?[['t','Talents']]:[]);
let tab=({record:'r',skills:'s',talents:'t'})[D.tab]||'r';if(!TABS.some(x=>x[0]==tab))tab='r';
const open=new Set(D.open||[]);
function rec(){let h='';
if(D.stats&&D.stats.length){h+='<div class="ph">Stats</div><div class="sg">'+D.stats.map(s=>{const ic=SI[s[0]]||['circle','#888780'];return '<div class="st"><i class="ti ti-'+ic[0]+'" style="color:'+ic[1]+'" aria-hidden="true"></i><div class="sn">'+esc(s[0])+(s[2]?'<div class="sx">'+I(s[2])+'</div>':'')+'</div><span class="sv">'+N(s[1])+'</span></div>'}).join('')+'</div>'}
(D.aff||[]).forEach(g=>{h+='<div class="ph">'+esc(g[0])+'</div><div class="af">'+(g[1]||[]).map(a=>{const nm=typeof a=='string'?a:a[0],on=typeof a=='string'?1:a[1];return '<span class="el'+(on?'':' no')+'"><span class="dot" style="background:'+(EC[nm]||'#888780')+'"></span>'+esc(nm)+(typeof a!='string'&&a[2]?' <span style="color:var(--text-secondary)">'+esc(a[2])+'</span>':'')+'</span>'}).join('')+'</div>'});
(D.rows||[]).forEach(g=>{h+='<div class="ph">'+esc(g[0])+'</div>'+(g[1]||[]).map(r=>'<div class="tq"><span style="color:var(--text-secondary)">'+I(r[0])+'</span><span style="text-align:right">'+I(r[1])+'</span></div>').join('')});
return h||'<div class="em">Nothing recorded yet.</div>'}
function skl(){if(!nsk)return'<div class="em">No skills yet.</div>';let h='';
SK.forEach((g,gi)=>{if(g[0])h+='<div class="ph">'+esc(g[0])+'</div>';(g[1]||[]).forEach((s,si)=>{const id=gi+'/'+si,o=open.has(id)||open.has(s[0]),p=s[2],has=s[3]||(s[4]&&s[4].length);
h+='<div class="sk"><div class="sh" role="button" tabindex="0" aria-expanded="'+!!o+'" data-id="'+id+'">'+(has?'<i class="ti ti-chevron-'+(o?'down':'right')+' ch" aria-hidden="true"></i>':'<span class="ch" style="width:16px"></span>')+'<span class="sn">'+esc(s[0])+'</span>'+(typeof p=='number'?'<div class="tr"><span style="width:'+Math.max(0,Math.min(100,p)).toFixed(0)+'%;background:'+rkc(s[1])+'"></span></div><span class="pc">'+Math.round(p)+'%</span>':p?'<span class="pw">'+esc(p)+'</span>':'')+(s[1]?rk(s[1]):'')+'</div>';
if(o&&has){h+='<div class="sb">'+(s[3]?'<div>'+I(s[3])+'</div>':'')+(s[4]||[]).map(t=>'<div class="tq"><span>'+esc(t[0])+(t[2]?' <span style="color:var(--text-secondary)">· '+esc(t[2])+'</span>':'')+'</span>'+mk(t[1])+'</div>').join('')+'</div>'}
h+='</div>'})});return h}
function tal(){let h='';
if(TL.length){h+='<div class="ph">Talents</div>'+TL.map(t=>{const g=gr(t[1]);return '<div class="cd"><div class="cg">'+(g?'<span class="dot" style="border:0.5px solid var(--border-strong);background:'+g[1]+'"></span><span style="font-weight:500;'+(g[2]?'color:'+g[2]:'color:var(--text-primary)')+'">'+g[0]+'</span>':esc(t[1]||''))+'</div><div class="cn">'+esc(t[0])+'</div><div class="ce">'+I(t[2]||'')+'</div></div>'}).join('')}
if(TI.length){h+='<div class="ph">Titles</div>'+TI.map(t=>'<div class="cd"><div class="cg"><i class="ti ti-award" aria-hidden="true"></i>Title'+(t[2]?'<span class="act">Active</span>':'')+'</div><div class="cn">'+esc(t[0])+'</div><div class="ce">'+I(t[1]||'')+'</div></div>').join('')}
return h||'<div class="em">No talents or titles yet.</div>'}
function draw(){let h='<div class="top"><div class="nm">'+esc(D.name||D.h||'')+'</div>'+(D.sub?'<div class="sub">'+I(D.sub)+'</div>':'')+'</div>';
let c='';if(D.rank)c+='<span class="chip"><span class="k">Overall rank</span>'+rk(D.rank)+'</span>';if(D.cls)c+='<span class="chip"><span class="k">Class</span><b>'+esc(D.cls)+'</b></span>';if(D.cond)c+='<span class="chip"><span class="k">Condition</span><b>'+I(D.cond)+'</b></span>';if(D.money!=null)c+='<span class="chip"><i class="ti ti-coin" style="color:#EF9F27;font-size:15px" aria-hidden="true"></i><b>'+M(D.money)+'</b></span>';
if(c)h+='<div class="chips">'+c+'</div>';
h+=bar('HP','heart','#E24B4A',D.hp)+bar('MP','droplet','#378ADD',D.mp)+BX.map(x=>bar(x[0],'',HU[x[3]]||x[3]||'#888780',[x[1],x[2]])).join('');
if(TABS.length>1)h+='<div class="tabs" role="tablist">'+TABS.map(x=>'<button role="tab" aria-selected="'+(tab==x[0])+'" data-t="'+x[0]+'" class="'+(tab==x[0]?'on':'')+'">'+x[1]+'</button>').join('')+'</div>';
h+=tab=='s'?skl():tab=='t'?tal():rec();
if(D.n)h+='<div class="ln">'+I(D.n)+'</div>';
el.innerHTML=h}
const act=e=>{const b=e.target.closest('[data-t],[data-id]');if(!b)return;if(b.dataset.t)tab=b.dataset.t;else{const i=b.dataset.id,p=i.split('/'),s=((SK[+p[0]]||[])[1]||[])[+p[1]];if(s&&open.has(s[0])){open.delete(s[0]);open.delete(i)}else if(open.has(i))open.delete(i);else open.add(i)}draw()};
if(!el.dataset.rc){el.dataset.rc='1';el.addEventListener('click',e=>el._rc&&el._rc(e));el.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.closest('[data-id]')){e.preventDefault();el._rc&&el._rc(e)}})}
el._rc=act;
draw()};
