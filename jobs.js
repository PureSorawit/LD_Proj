window.JB=function(D){
let SUP=false;const HOLD=(R,CK)=>{let t=0,iv=0,rep=false;const stop=()=>{clearTimeout(t);clearInterval(iv);if(rep)SUP=true;rep=false};
R.addEventListener('pointerdown',e=>{const b=e.target.closest('button[data-d]');if(!b||e.ctrlKey||e.metaKey)return;const q='button[data-a="'+b.dataset.a+'"][data-i="'+b.dataset.i+'"][data-d="'+b.dataset.d+'"]',sh=e.shiftKey;
const t0=Date.now();t=setTimeout(()=>{rep=true;let n=0;const tick=()=>{const x=R.querySelector(q);if(!x||x.style.visibility=='hidden'){stop();return}CK({target:x,shiftKey:sh});n++;iv=setTimeout(tick,n<6?110:n<20?70:45)};tick()},350)});
['pointerup','pointercancel','pointerleave'].forEach(x=>R.addEventListener(x,stop));R.addEventListener('contextmenu',e=>{if(e.target.closest('button[data-d]'))e.preventDefault()})};
if(!document.getElementById('jb-css')){const se=document.createElement('style');se.id='jb-css';se.textContent='.jb{font-size:14px;padding:4px 0}.jb .row{display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:0.5px solid var(--border)}.jb .tx{flex:1;min-width:0}.jb .ef{font-size:12px;color:var(--text-secondary);line-height:1.5}.jb .q{display:flex;align-items:center;gap:6px;flex:none}.jb .q button{flex:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;width:30px;height:30px;padding:0;display:flex;align-items:center;justify-content:center}.jb .v{min-width:32px;text-align:center;font-size:14px}.jb .tot{margin-top:14px;padding:12px;border-radius:12px;background:var(--bg-neutral);font-size:13px;line-height:1.8}.jb .neg{color:var(--text-danger)}.jb .act{display:flex;gap:8px;margin-top:10px}';document.head.appendChild(se)}
const el=document.getElementById('jb');el.className='jb';
const XJ=D.xj||[],N=(D.jn||['Workers','Guards','Support']).concat(XJ.map(x=>x[0])),A=D.pop-(D.ex||0),J0=()=>[D.w,D.g,D.s].concat(XJ.map(x=>x[1]||0));let j=J0();const US=()=>A-j.reduce((a,b)=>a+b,0);
const need=()=>D.st?D.st.reduce((a,x)=>a+x[1],0):Math.ceil((D.pop+1)/(D.per||8));
const ore=()=>Math.round(Math.min(j[0],D.tools)*D.mine[0]*D.mine[1]*D.mine[2]);
const watch=()=>{for(const x of D.gd)if(j[1]>=x[0])return x[1];return 'no watch'};
const hid=x=>x?' style="visibility:hidden"':'';const q=i=>{const un=US();return '<div class="q"><button aria-label="Less" data-i="'+i+'" data-d="-1"'+hid(j[i]<=0)+'><i class="ti ti-minus"></i></button><span class="v">'+j[i]+'</span><button aria-label="More" data-i="'+i+'" data-d="1"'+hid(un<=0)+'><i class="ti ti-plus"></i></button></div>'};
function draw(){const un=US(),nd=need();
const ef=[ore()+' '+(D.mu||'ore/h hand mining')+(j[0]>D.tools?' · only '+D.tools+' have tools':'')+(D.wx?' · '+D.wx:''),watch(),'need '+nd+(D.st?' ('+D.st.map(x=>x[0]+' '+x[1]).join(' · ')+')':' for '+(D.pop+1)+' people')+(j[2]<nd?' · short':'')].concat(XJ.map((x,k)=>Array.isArray(x[4])?(Math.round(j[3+k]*x[4][0]*100)/100).toLocaleString()+' '+x[4][1]:(x[4]||'')));
const IC=[['ti-pick','#EF9F27'],['ti-shield','#378ADD'],['ti-heart-handshake','#D4537E']].concat(XJ.map(x=>['ti-'+(x[2]||'user'),x[3]||'#888780'])),ic=(c,col)=>'<i class="ti '+c+'" aria-hidden="true" style="color:'+col+';margin-right:6px;font-size:16px;vertical-align:-2px"></i>';
let h='<div style="height:32px;display:flex;align-items:center;font-size:13px;color:var(--text-secondary);padding-right:48px">'+(D.h||'Crew jobs')+'</div>';N.forEach((n,i)=>{h+='<div class="row"><div class="tx">'+ic(IC[i][0],IC[i][1])+n+'<div class="ef">'+ef[i]+'</div></div>'+q(i)+'</div>'});
h+='<div class="tot">'+ic('ti-user-question','#888780')+'Unassigned: <span class="'+(un<0?'neg':'')+'">'+un+'</span>'+(D.ex?' · '+ic('ti-bed','#A0703C')+'resting/injured: '+D.ex:'')+'<br>'+(j[2]<nd?'<span class="neg">Support short: morale drops one step</span>':'Morale: no penalty from jobs')+'</div>';
h+='<div class="ef" style="margin-top:8px">Shift-click: ×5 · Ctrl/Cmd-click: + takes everyone unassigned, − back to 0</div><div class="act"><button data-a="c">Reset</button><button data-a="a">Auto-balance</button><button data-a="k">Confirm ↗</button></div><div id="jbe" style="font-size:13px;color:var(--text-danger);min-height:16px"></div>';el.innerHTML=h}
const CK=ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a;
if(a=='c'){j=J0();draw()}
else if(a=='a'){const xs=j.slice(3),xt=xs.reduce((a,b)=>a+b,0),s=Math.min(need(),A),g=Math.min(D.g,A-s);j=[Math.max(0,A-s-g-xt),g,s].concat(xs);draw()}
else if(a=='k'){const un=US();if(un<0){document.getElementById('jbe').textContent='More jobs than people';return}sendPrompt('Jobs: '+N.map((n,i)=>n+' '+j[i]).join(', ')+(un?', '+un+' unassigned':'')+'.')}
else{const i=+b.dataset.i,dd=+b.dataset.d,un=US();if(ev.ctrlKey||ev.metaKey)j[i]=dd<0?0:j[i]+Math.max(0,un);else j[i]=Math.max(0,j[i]+dd*Math.min(ev.shiftKey?5:1,dd>0?Math.max(un,0):j[i]));draw()}};
el.addEventListener('click',e=>{if(SUP){SUP=false;return}CK(e)});HOLD(el,CK);
draw()};
