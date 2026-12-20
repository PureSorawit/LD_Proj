window.PT=function(D){
if(!document.getElementById('pt-css')){const se=document.createElement('style');se.id='pt-css';se.textContent='.pt{font-size:14px;padding:4px 0;color:var(--text-primary);line-height:1.5}.pt .top{min-height:32px;display:flex;align-items:center;padding-right:48px;font-size:13px;color:var(--text-secondary)}'
+'.pt .sec{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;padding:6px 10px;border-radius:var(--radius);margin:12px 0 2px;background:var(--bg-accent);color:var(--text-accent)}.pt .sec .lf{margin-left:auto;font-weight:400;font-size:12px;white-space:nowrap}'
+'.pt .row{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:0.5px solid var(--border)}.pt .tx{flex:1;min-width:0;overflow-wrap:anywhere}.pt .ef{font-size:12px;color:var(--text-secondary)}'
+'.pt .q{display:flex;align-items:center;gap:6px;flex:none}.pt .q button{flex:none;width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;touch-action:manipulation}.pt .v{min-width:58px;text-align:center;font-size:13px;white-space:nowrap}.pt .up{color:var(--text-success);font-weight:500}'
+'.pt .act{display:flex;gap:8px;margin-top:12px}.pt .er{font-size:13px;color:var(--text-danger);min-height:16px}.pt .ln{margin-top:8px;font-size:13px;color:var(--text-secondary)}';document.head.appendChild(se)}
const el=document.getElementById('pt');el.className='pt';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ST=D.stats||[],SK=D.skills||[],SP=Math.max(0,+D.sp||0),KP=Math.max(0,+D.kp||0);
let a=ST.map(()=>0),b=SK.map(()=>0);
const used=x=>x.reduce((p,c)=>p+c,0);
const left=k=>k=='a'?SP-used(a):KP-used(b);
const room=(k,i)=>k=='a'?(ST[i][2]==null?40:+ST[i][2])-ST[i][1]:(+SK[i][2]||0)-SK[i][1];
const hid=x=>x?' style="visibility:hidden"':'';
const row=(k,i,x)=>{const v=(k=='a'?a:b)[i];return '<div class="row"><div class="tx">'+esc(x[0])+(x[3]?'<div class="ef">'+esc(x[3])+'</div>':'')+'</div><div class="q"><button aria-label="Less '+esc(x[0])+'" data-k="'+k+'" data-i="'+i+'" data-d="-1"'+hid(v<=0)+'><i class="ti ti-minus" aria-hidden="true"></i></button><span class="v">'+(k=='a'?esc(x[1]):'Lv '+esc(x[1])+' / '+esc(x[2]))+(v?' <span class="up">+'+v+'</span>':'')+'</span><button aria-label="More '+esc(x[0])+'" data-k="'+k+'" data-i="'+i+'" data-d="1"'+hid(v>=room(k,i)||left(k)<=0)+'><i class="ti ti-plus" aria-hidden="true"></i></button></div></div>'};
function draw(){let h='<div class="top">'+esc(D.h||'Spend points')+'</div>';
if(ST.length)h+='<div class="sec"><i class="ti ti-chart-bar" aria-hidden="true"></i>Stats<span class="lf">'+left('a')+' of '+SP+' points left</span></div>'+ST.map((x,i)=>row('a',i,x)).join('');
if(SK.length)h+='<div class="sec"><i class="ti ti-book" aria-hidden="true"></i>Skills<span class="lf">'+left('b')+' of '+KP+' points left</span></div>'+SK.map((x,i)=>row('b',i,x)).join('');
h+='<div class="act"><button data-k="c">Reset</button><button data-k="k">Confirm ↗</button></div><div class="er" aria-live="polite" aria-atomic="true"></div>'+(D.n?'<div class="ln">'+esc(D.n)+'</div>':'');el.innerHTML=h}
el.onclick=ev=>{const t=ev.target.closest('button');if(!t)return;const k=t.dataset.k,i=+t.dataset.i;
if(k=='c'){a=a.map(()=>0);b=b.map(()=>0);draw()}
else if(k=='k'){const p=[],q=[];ST.forEach((x,i)=>{if(a[i])p.push(x[0]+' +'+a[i]+' ('+x[1]+' → '+(x[1]+a[i])+')')});SK.forEach((x,i)=>{if(b[i])q.push(x[0]+' +'+b[i]+' (Lv '+x[1]+' → '+(x[1]+b[i])+')')});
if(!p.length&&!q.length){el.querySelector('.er').textContent='Pick something first';return}
sendPrompt((p.length?'I spend stat points: '+p.join(', ')+'.':'')+(p.length&&q.length?' ':'')+(q.length?'I spend skill points: '+q.join(', ')+'.':''))}
else if(k=='a'||k=='b'){const A=k=='a'?a:b,d=+t.dataset.d;if(d>0&&(left(k)<=0||A[i]>=room(k,i)))return;if(d<0&&A[i]<=0)return;A[i]+=d;draw()}};
draw()};
