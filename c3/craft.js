/* Arrow Crafting: compare and craft in one window. Call AC(D), div id "ac". */
window.AC=function(D){
if(!document.getElementById('ac-css')){const se=document.createElement('style');se.id='ac-css';se.textContent='.ac{font-size:14px;padding:4px 0;color:var(--text-primary);line-height:1.5}.ac .top{min-height:32px;display:flex;align-items:center;padding-right:48px;font-size:13px;color:var(--text-secondary)}'
+'.ac .it{border:0.5px solid var(--border);border-radius:12px;padding:10px 12px;margin-bottom:8px;background:var(--surface-2)}.ac .it.on{border-color:#378ADD}.ac .hd{display:flex;align-items:center;gap:8px}.ac .hd>i{font-size:18px;flex:none}.ac .nm{flex:1;min-width:0;font-weight:500}.ac .ef{font-size:12px;color:var(--text-secondary);font-weight:400}'
+'.ac .tg{flex:none;font-size:12px;padding:2px 8px;border-radius:var(--radius);background:var(--bg-neutral);color:var(--text-secondary);white-space:nowrap}.ac .tg.g{background:var(--bg-success);color:var(--text-success)}.ac .tg.b{background:var(--bg-danger);color:var(--text-danger)}'
+'.ac .vs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.ac .vs div{background:var(--bg-neutral);border-radius:var(--radius);padding:5px 10px;font-size:13px}.ac .vs span{display:block;font-size:12px;color:var(--text-secondary)}'
+'.ac .q{display:flex;align-items:center;gap:6px}.ac .q button{height:32px;min-height:0!important;padding:0 10px!important;margin:0;font-size:13px;line-height:1!important;display:inline-flex;align-items:center;justify-content:center;touch-action:manipulation}.ac .q input{width:64px!important;min-width:0!important;flex:none!important;height:32px;text-align:center;font-size:13px;padding:0 4px!important;box-sizing:border-box;-moz-appearance:textfield;appearance:textfield}.ac input::-webkit-outer-spin-button,.ac input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.ac .q .ef{margin-left:auto;text-align:right}'
+'.ac .tot{margin-top:4px;padding:12px;border-radius:12px;background:var(--bg-neutral);font-size:13px;line-height:1.8}.ac .up{color:var(--text-success)}.ac .neg{color:var(--text-danger)}.ac .act{display:flex;gap:8px;margin-top:10px}.ac .er{font-size:13px;color:var(--text-danger);min-height:16px}.ac .ln{margin-top:6px;font-size:13px;color:var(--text-secondary)}';document.head.appendChild(se)}
const el=document.getElementById('ac');el.className='ac';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const N=v=>(Math.round(v*10)/10).toLocaleString();
const PER=D.per||10,SPC=D.spc==null?10:D.spc,SP=D.sp||[0,0],AW=D.aw==null?.1:D.aw,OWN=D.arrows||{};
const diff=(r,n)=>n*(r[3]*(r[5]||0)-(r[2]||0));
const R=(D.r||[]).slice().sort((a,b)=>diff(b,1)-diff(a,1));let n=R.map(()=>0);
const ICN=[['fire','flame','#D85A30'],['crystal','droplet','#378ADD'],['stone','mountain','#A0703C'],['wind','wind','#1D9E75'],['silver','bow','#888780'],['iron','bow','#888780']];
const ic=a=>{const l=String(a).toLowerCase(),k=ICN.find(x=>l.indexOf(x[0])>=0)||['','bow','#A0703C'];return '<i class="ti ti-'+k[1]+'" style="color:'+k[2]+'" aria-hidden="true"></i>'};
const uses=i=>Math.ceil(n[i]/PER);
const hid=x=>x?' style="visibility:hidden"':'';
const line=i=>n[i]?'makes '+N(n[i]*R[i][3])+' '+esc(R[i][4]):'';
const sum=()=>{const u=n.reduce((a,x,i)=>a+uses(i),0),c=u*SPC,mk={};let gain=0,sell=0,w=0;R.forEach((r,i)=>{if(!n[i])return;mk[r[4]]=(mk[r[4]]||0)+n[i]*r[3];gain+=n[i]*r[3]*(r[5]||0);sell+=n[i]*(r[2]||0);w+=n[i]*r[3]*AW-n[i]*(r[6]==null?1:r[6])});return{u,c,mk,gain,sell,w}};
const rest=c=>{const m=c-SP[0];return m>0&&D.rg?Math.ceil(m/D.rg*10):0};
function tot(){const s=sum(),d=s.gain-s.sell,ks=Object.keys(s.mk),wt=D.wt?D.wt[0]+s.w:0,big=D.wt&&s.w>0&&wt>D.wt[1];let h='';
if(!s.u)h='Pick how much loot to turn into arrows.';
else{h=ks.map(k=>esc(k)+': '+(OWN[k]!=null?N(OWN[k])+' → ':'')+'<b style="font-weight:500">'+N((OWN[k]||0)+s.mk[k])+'</b>').join('<br>')+'<br>These arrows in a shop: '+N(s.gain)+'z<br>This loot sold: '+N(s.sell)+'z<br>'+(d>=0?'<span class="up">Crafting saves you '+N(d)+'z, if you use the arrows</span>':'<span class="neg">Selling the loot and buying arrows is '+N(-d)+'z better</span>')
+'<br>SP needed: '+s.c+' (you have '+SP[0]+')'+(s.c>SP[0]?' · <span class="neg">you must rest in between'+(rest(s.c)?', about '+rest(s.c)+' min':'')+'</span>':'')+'<br>Crafting time: '+s.u+' min'+(D.wt?'<br>Weight: '+N(D.wt[0])+' → <span class="'+(big?'neg':'')+'">'+N(wt)+'</span> / '+N(D.wt[1]):'')}
el.querySelector('.tot').innerHTML=h}
function row(i){const b=el.querySelector('[data-r="'+i+'"]');b.classList.toggle('on',n[i]>0);b.querySelector('.mk').innerHTML=line(i);b.querySelector('input').value=n[i];const q=b.querySelectorAll('.q button');q[0].style.visibility=n[i]<=0?'hidden':'';q[1].style.visibility=n[i]>=R[i][1]?'hidden':''}
function draw(){let h='<div class="top">'+esc(D.h||'Arrow Crafting')+'</div>';
R.forEach((r,i)=>{const d=diff(r,PER);h+='<div class="it" data-r="'+i+'"><div class="hd">'+ic(r[4])+'<div class="nm">'+esc(r[0])+' → '+esc(r[4])+' <span class="ef">you have '+N(r[1])+'</span></div><span class="tg '+(d>0?'g':d<0?'b':'')+'">'+(d>0?'saves '+N(d)+'z':d<0?'loses '+N(-d)+'z':'same value')+'</span></div>'
+'<div class="vs"><div><span>Sell '+PER+'</span>'+(r[2]?N(PER*r[2])+'z':'nobody buys it')+'</div><div><span>Craft '+PER+'</span>'+N(PER*r[3])+' arrows ('+(r[5]?N(PER*r[3]*r[5])+'z':'not in shops')+')</div></div>'
+(r[7]?'<div class="ef" style="margin:-2px 0 8px">'+esc(r[7])+'</div>':'')
+'<div class="q"><button aria-label="Less '+esc(r[0])+'" data-i="'+i+'" data-d="-1"'+hid(1)+'>−'+PER+'</button><input type="number" min="0" aria-label="How many '+esc(r[0])+'" data-i="'+i+'" value="0"><button aria-label="More '+esc(r[0])+'" data-i="'+i+'" data-d="1"'+hid(r[1]<=0)+'>+'+PER+'</button><button data-i="'+i+'" data-d="0">All</button><span class="ef mk"></span></div></div>'});
if(!R.length)h+='<div class="ln">You have no loot that makes arrows.</div>';
h+='<div class="tot" aria-live="polite" aria-atomic="true"></div><div class="act"><button data-k="c">Reset</button><button data-k="k">Craft ↗</button></div><div class="er" aria-live="polite" aria-atomic="true"></div>'+(D.n?'<div class="ln">'+esc(D.n)+'</div>':'');el.innerHTML=h;tot()}
const set=(i,v)=>{n[i]=Math.max(0,Math.min(R[i][1],Math.floor(+v)||0));el.querySelector('.er').textContent=''};
el.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.k=='c'){n=n.map(()=>0);draw();return}
if(b.dataset.k=='k'){const s=sum(),er=el.querySelector('.er');if(!s.u){er.textContent='Pick some loot first';return}if(D.wt&&s.w>0&&D.wt[0]+s.w>D.wt[1]){er.textContent='Too much to carry';return}
sendPrompt('I use Arrow Crafting: '+R.map((r,i)=>n[i]?n[i]+' '+r[0]+' → '+n[i]*r[3]+' '+r[4]:'').filter(Boolean).join(', ')+'. SP cost '+s.c+(s.c>SP[0]?', and I rest when my SP runs out':'')+'.');return}
const i=+b.dataset.i,d=+b.dataset.d;set(i,d?n[i]+d*PER:R[i][1]);row(i);tot()};
el.oninput=ev=>{const t=ev.target;if(t.tagName!='INPUT')return;const i=+t.dataset.i,raw=t.value;set(i,raw);row(i);if(raw==='')t.value='';tot()};
el.onchange=ev=>{const t=ev.target;if(t.tagName=='INPUT')row(+t.dataset.i)};
draw()};
