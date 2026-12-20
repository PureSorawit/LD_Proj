window.PT=function(D){
if(!document.getElementById('pt-css')){const se=document.createElement('style');se.id='pt-css';se.textContent='.pt{font-size:14px;padding:4px 0;color:var(--text-primary);line-height:1.5}.pt .top{min-height:32px;display:flex;align-items:center;padding-right:48px;font-size:13px;color:var(--text-secondary)}'
+'.pt .sec{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;padding:6px 10px;border-radius:var(--radius);margin:12px 0 2px;background:var(--bg-accent);color:var(--text-accent)}.pt .sec .lf{margin-left:auto;font-weight:400;font-size:12px;white-space:nowrap}'
+'.pt .row{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:0.5px solid var(--border)}.pt .tx{flex:1;min-width:0;overflow-wrap:anywhere}.pt .ef{font-size:12px;color:var(--text-secondary)}'
+'.pt .q{display:flex;align-items:center;gap:6px;flex:none}.pt .q button{flex:none;width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;touch-action:manipulation}.pt .v{min-width:58px;text-align:center;font-size:13px;white-space:nowrap}.pt .up{color:var(--text-success);font-weight:500}'
+'.pt .act{display:flex;gap:8px;margin-top:12px}.pt .er{font-size:13px;color:var(--text-danger);min-height:16px}.pt .ln{margin-top:8px;font-size:13px;color:var(--text-secondary)}';document.head.appendChild(se)}
const el=document.getElementById('pt');el.className='pt';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ro=v=>v<100?Math.floor((v-1)/10)+2:16+4*Math.floor((v-100)/5);
const G=[{k:'a',t:'Stats',ic:'chart-bar',say:'stat',pts:Math.max(0,+D.sp||0),R:D.stats||[],cost:D.flat?()=>1:ro,dc:99,lv:0},
{k:'t',t:'Trait stats',ic:'sparkles',say:'trait',pts:Math.max(0,+D.tp||0),R:D.traits||[],cost:()=>1,dc:100,lv:0},
{k:'b',t:'Skills',ic:'book',say:'skill',pts:Math.max(0,+D.kp||0),R:D.skills||[],cost:()=>1,dc:10,lv:1}];
G.forEach(g=>{g.n=g.R.map(()=>0)});
const by=k=>G.find(g=>g.k==k);
const cap=(g,i)=>g.R[i][2]==null?g.dc:+g.R[i][2];
const spent=(g,i)=>{let c=0;for(let j=0;j<g.n[i];j++)c+=g.cost(g.R[i][1]+j);return c};
const used=g=>g.R.reduce((p,x,i)=>p+spent(g,i),0);
const left=g=>g.pts-used(g);
const next=(g,i)=>g.cost(g.R[i][1]+g.n[i]);
const can=(g,i)=>g.R[i][1]+g.n[i]<cap(g,i)&&left(g)>=next(g,i);
const hid=x=>x?' style="visibility:hidden"':'';
const row=(g,i)=>{const x=g.R[i],v=g.n[i],full=x[1]+v>=cap(g,i),sub=(x[3]?esc(x[3]):'')+(g.lv?'':(x[3]?' · ':'')+(full?'at the cap':'next +1 costs '+next(g,i)));
return '<div class="row"><div class="tx">'+esc(x[0])+(sub?'<div class="ef">'+sub+'</div>':'')+'</div><div class="q"><button aria-label="Less '+esc(x[0])+'" data-k="'+g.k+'" data-i="'+i+'" data-d="-1"'+hid(v<=0)+'><i class="ti ti-minus" aria-hidden="true"></i></button><span class="v">'+(g.lv?'Lv '+esc(x[1])+' / '+cap(g,i):esc(x[1]))+(v?' <span class="up">+'+v+'</span>':'')+'</span><button aria-label="More '+esc(x[0])+'" data-k="'+g.k+'" data-i="'+i+'" data-d="1"'+hid(!can(g,i))+'><i class="ti ti-plus" aria-hidden="true"></i></button></div></div>'};
function draw(){let h='<div class="top">'+esc(D.h||'Spend points')+'</div>';
G.forEach(g=>{if(g.R.length)h+='<div class="sec"><i class="ti ti-'+g.ic+'" aria-hidden="true"></i>'+g.t+'<span class="lf">'+left(g)+' of '+g.pts+' points left</span></div>'+g.R.map((x,i)=>row(g,i)).join('')});
h+='<div class="act"><button data-k="c">Reset</button><button data-k="k">Confirm ↗</button></div><div class="er" aria-live="polite" aria-atomic="true"></div>'+(D.n?'<div class="ln">'+esc(D.n)+'</div>':'');el.innerHTML=h}
el.onclick=ev=>{const t=ev.target.closest('button');if(!t)return;const k=t.dataset.k,i=+t.dataset.i;
if(k=='c'){G.forEach(g=>{g.n=g.n.map(()=>0)});draw()}
else if(k=='k'){const out=[];G.forEach(g=>{const p=[];g.R.forEach((x,i)=>{if(g.n[i])p.push(x[0]+' +'+g.n[i]+' ('+(g.lv?'Lv ':'')+x[1]+' → '+(x[1]+g.n[i])+')')});if(p.length)out.push('I spend '+g.say+' points: '+p.join(', ')+'. '+g.say.charAt(0).toUpperCase()+g.say.slice(1)+' points '+g.pts+' → '+left(g)+'.')});
if(!out.length){el.querySelector('.er').textContent='Pick something first';return}sendPrompt(out.join(' '))}
else{const g=by(k);if(!g)return;const d=+t.dataset.d;if(d>0&&!can(g,i))return;if(d<0&&g.n[i]<=0)return;g.n[i]+=d;draw()}};
draw()};
