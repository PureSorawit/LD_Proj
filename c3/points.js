window.PT=function(D){
if(!document.getElementById('pt-css')){const se=document.createElement('style');se.id='pt-css';se.textContent='.pt{font-size:14px;padding:4px 0;color:var(--text-primary);line-height:1.5}.pt .top{min-height:32px;display:flex;align-items:center;padding-right:48px;font-size:13px;color:var(--text-secondary)}'
+'.pt .sec{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;padding:6px 10px;border-radius:var(--radius);margin:12px 0 2px;background:var(--bg-accent);color:var(--text-accent)}.pt .sec .lf{margin-left:auto;font-weight:400;font-size:12px;white-space:nowrap}'
+'.pt .row{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:0.5px solid var(--border)}.pt .tx{flex:1;min-width:0;overflow-wrap:anywhere}.pt .ef{font-size:12px;color:var(--text-secondary)}'
+'.pt .fx{font-size:12px;margin-top:3px;color:var(--text-primary)}.pt .fx b{font-weight:500;display:inline-block;min-width:34px}.pt .fx .nw{color:var(--text-success)}.pt .fx .nx{color:var(--text-secondary)}.pt .q{display:flex;align-items:center;gap:6px;flex:none}.pt .q button{flex:none;width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;touch-action:manipulation}.pt .v{min-width:58px;text-align:center;font-size:13px;white-space:nowrap}.pt .up{color:var(--text-success);font-weight:500}'
+'.pt .act{display:flex;gap:8px;margin-top:12px}.pt .er{font-size:13px;color:var(--text-danger);min-height:16px}.pt .ln{margin-top:8px;font-size:13px;color:var(--text-secondary)}.pt .co{flex:none;font-size:12px;padding:2px 8px;border-radius:var(--radius);background:var(--bg-warning);color:var(--text-warning);white-space:nowrap}.pt .lf b{font-weight:500;font-size:14px}'
+'.pt .pv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin:6px 0 2px}.pt .pc{background:var(--bg-neutral);border-radius:var(--radius);padding:6px 10px;font-size:13px;display:flex;justify-content:space-between;gap:8px}.pt .pc .pl{color:var(--text-secondary)}.pt .pc.ch{background:var(--bg-success)}.pt .pc.ch .pn{color:var(--text-success);font-weight:500}';document.head.appendChild(se)}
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
const lvt=(x,L)=>{const t=x[5],m=x[2]==null?10:+x[2];if(!t||L<1||L>m)return'';let k=0;return esc(String(t[0]).replace(/\{\}/g,()=>{const v=t[1+k++]||[0,0];return v[1]==null?v[0]:(Math.round((v[0]+(m>1?(v[1]-v[0])*(L-1)/(m-1):0))*10)/10).toLocaleString()}))};const fx=(g,i)=>{const x=g.R[i];if(!x[5])return'';const L=x[1]+g.n[i],a=lvt(x,L),b=lvt(x,L+1);return '<div class="fx">'+(a?'<div'+(g.n[i]?' class="nw"':'')+'><b>Lv '+L+'</b> '+a+'</div>':'')+(b?'<div class="nx"><b>Lv '+(L+1)+'</b> '+b+'</div>':'<div class="nx">top level</div>')+'</div>'};
const row=(g,i)=>{const x=g.R[i],v=g.n[i],full=x[1]+v>=cap(g,i),nx=nxt(g,i),sub=(x[3]?esc(x[3]):'')+(v&&!g.lv?(x[3]?' · ':'')+'spent '+spent(g,i):''),co=g.lv?'':'<span class="co">'+(full?'max':'cost '+next(g,i))+'</span>';
return '<div class="row"><div class="tx">'+esc(x[0])+(sub?(g.lv&&x[5]?' <span class="ef">'+sub+'</span>':'<div class="ef">'+sub+'</div>'):'')+(nx?'<div class="ef">'+esc(nx)+'</div>':'')+fx(g,i)+'</div><div class="q"><button aria-label="Less '+esc(x[0])+'" data-k="'+g.k+'" data-i="'+i+'" data-d="-1"'+hid(v<=0)+'><i class="ti ti-minus" aria-hidden="true"></i></button><span class="v">'+(g.lv?'Lv '+esc(x[1])+' / '+cap(g,i):esc(x[1])+(bon(g,x)?'<span class="ef"> +'+bon(g,x)+' bonus</span>':''))+(v?' <span class="up">'+(g.lv||!bon(g,x)?'+'+v:'→ '+(x[1]+v))+'</span>':'')+'</span>'+co+'<button aria-label="More '+esc(x[0])+'" data-k="'+g.k+'" data-i="'+i+'" data-d="1"'+hid(!can(g,i))+'><i class="ti ti-plus" aria-hidden="true"></i></button></div></div>'};
const fl=Math.floor,P=D.pv;
const BO=(P&&P.bon)||{};const bon=(g,x)=>g.k=='a'?+BO[x[0]]||0:0;const der=(S,X)=>{const L=+P.lv||1,f=k=>S[k]||1,st=P.bow?f('DEX')+fl(f('STR')/5):f('STR')+fl(f('DEX')/5);
const R=[['Max HP',fl((35+5*L+(+P.hpf||0)*L*(L+1)/2)*(1+f('VIT')/100))],['Max SP',fl((10+L*(+P.spf||0))*(1+f('INT')/100))],
['ATK',st+fl(f('LUK')/3)+fl(L/4)+(+P.watk||0)],['MATK',f('INT')+fl(f('INT')/2)+fl(f('DEX')/5)+fl(f('LUK')/3)+fl(L/4)+(+P.wmatk||0)],
['DEF',(+P.hdef||0)+' + '+(fl(f('VIT')/2)+fl(f('AGI')/5)+fl(L/2))],['MDEF',(+P.hmdef||0)+' + '+(f('INT')+fl(f('VIT')/5)+fl(f('DEX')/5)+fl(L/4))],
['Hit',175+L+f('DEX')+fl(f('LUK')/3)],['Flee',100+L+f('AGI')+fl(f('LUK')/5)],['Crit',(fl((1+f('LUK')*0.3)*10)/10)+' %'],
['Attacks per round',Math.min(5,1+fl(f('AGI')/30))],['Carry weight',2000+30*f('STR')]];const mh=R[0][1],ms=R[1][1];R.splice(2,0,['HP back per round',1+fl(mh/200)+fl(f('VIT')/5)],['SP back per round',1+fl(ms/100)+fl(f('INT')/6)]);R.forEach(r=>{if(X[r[0]]&&typeof r[1]=='number')r[1]+=X[r[0]]});return R};
const NX={VIT:[['HP back per round','HP back per round']],INT:[['Max SP','Max SP'],['SP back per round','SP back per round']],AGI:[['Attacks per round','next attack per round']]};const nxt=(g,i)=>{const x=g.R[i],w=NX[x[0]];if(!P||g.k!='a'||!w)return'';const S={};g.R.forEach((y,j)=>{S[y[0]]=+y[1]+g.n[j]+bon(g,y)});const v=+x[1]+g.n[i],get=(d,n)=>{const T=Object.assign({},S);T[x[0]]+=d;return der(T,P.add||{}).find(r=>r[0]==n)[1]};return w.map(k=>{const a=get(0,k[0]);for(let d=1;v+d<=cap(g,i);d++)if(get(d,k[0])>a)return (k[0]==k[1]?'more '+k[1]:k[1])+' at '+x[0]+' '+(v+d);return''}).filter(Boolean).join(', ')};
const prev=()=>{if(!P)return'';const g=G[0],a={},b={};g.R.forEach((x,i)=>{a[x[0]]=+x[1]+bon(g,x);b[x[0]]=+x[1]+g.n[i]+bon(g,x)});const XA=Object.assign({},P.add||{}),XB=Object.assign({},XA),K=by('b');K.R.forEach((x,i)=>{const e=x[4];if(e&&K.n[i])Object.keys(e).forEach(k=>{const v=e[k]*K.n[i];if(k in b)b[k]+=v;else XB[k]=(XB[k]||0)+v})});const A=der(a,XA),B=der(b,XB);
return '<div class="sec"><i class="ti ti-eye" aria-hidden="true"></i>Preview<span class="lf">stats, skills and gear together</span></div><div class="pv">'+A.map((x,i)=>{const ch=String(x[1])!=String(B[i][1]);return '<div class="pc'+(ch?' ch':'')+'"><span class="pl">'+x[0]+'</span><span class="pn">'+(ch?x[1]+' → '+B[i][1]:x[1])+'</span></div>'}).join('')+'</div>'};
function draw(){let h='<div class="top">'+esc(D.h||'Spend points')+'</div>';
G.forEach(g=>{if(g.R.length)h+='<div class="sec"><i class="ti ti-'+g.ic+'" aria-hidden="true"></i>'+g.t+'<span class="lf"><b>'+left(g)+'</b> of '+g.pts+' points left</span></div>'+g.R.map((x,i)=>row(g,i)).join('')+(g.k=='a'?prev():'')});
h+='<div class="act"><button data-k="c">Reset</button><button data-k="k">Confirm ↗</button></div><div class="er" aria-live="polite" aria-atomic="true"></div>'+(D.n?'<div class="ln">'+esc(D.n)+'</div>':'');el.innerHTML=h}
el.onclick=ev=>{const t=ev.target.closest('button');if(!t)return;const k=t.dataset.k,i=+t.dataset.i;
if(k=='c'){G.forEach(g=>{g.n=g.n.map(()=>0)});draw()}
else if(k=='k'){const out=[];G.forEach(g=>{const p=[];g.R.forEach((x,i)=>{if(g.n[i])p.push(x[0]+' +'+g.n[i]+' ('+(g.lv?'Lv ':'')+x[1]+' → '+(x[1]+g.n[i])+')')});if(p.length)out.push('I spend '+g.say+' points: '+p.join(', ')+'. '+g.say.charAt(0).toUpperCase()+g.say.slice(1)+' points '+g.pts+' → '+left(g)+'.')});
if(!out.length){el.querySelector('.er').textContent='Pick something first';return}sendPrompt(out.join(' '))}
else{const g=by(k);if(!g)return;const d=+t.dataset.d;if(d>0&&!can(g,i))return;if(d<0&&g.n[i]<=0)return;g.n[i]+=d;draw()}};
draw()};
