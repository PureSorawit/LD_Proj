window.BM=function(D){
let SUP=false;const HOLD=(R,CK)=>{let t=0,iv=0,rep=false;const stop=()=>{clearTimeout(t);clearInterval(iv);if(rep)SUP=true;rep=false};
R.addEventListener('pointerdown',e=>{const b=e.target.closest('button[data-d]');if(!b||e.ctrlKey||e.metaKey)return;const q='button[data-a="'+b.dataset.a+'"][data-i="'+b.dataset.i+'"][data-d="'+b.dataset.d+'"]',sh=e.shiftKey;
const t0=Date.now();t=setTimeout(()=>{rep=true;let n=0;const tick=()=>{const x=R.querySelector(q);if(!x||x.style.visibility=='hidden'){stop();return}CK({target:x,shiftKey:sh});n++;iv=setTimeout(tick,n<6?110:n<20?70:45)};tick()},350)});
['pointerup','pointercancel','pointerleave'].forEach(x=>R.addEventListener(x,stop));R.addEventListener('contextmenu',e=>{if(e.target.closest('button[data-d]'))e.preventDefault()})};
const css='.w{font-size:14px;padding:4px 0}.hd{font-size:13px;color:var(--text-secondary);margin:14px 0 4px}.row{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:0.5px solid var(--border)}.tx{flex:1;min-width:0}.nm{font-size:14px;color:var(--text-primary)}.ef{font-size:12px;color:var(--text-secondary);line-height:1.5}.q{display:flex;align-items:center;gap:6px;flex:none}.q button{flex:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;width:30px;height:30px;padding:0;display:flex;align-items:center;justify-content:center}.v{min-width:52px;text-align:center;font-size:13px}.ok{font-size:12px;color:var(--text-success);flex:none}.d{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:middle;border:0.5px solid var(--border-strong)}.s{display:inline-block;margin:0 3px 0 7px;vertical-align:middle}.fe{width:9px;height:9px;background:#5F5E5A;border-radius:2px}.cu{width:7px;height:7px;background:#E8853A;transform:rotate(45deg)}.wd{width:12px;height:7px;background:#8B5A2B;border-radius:4px}.st{width:10px;height:8px;background:#9C9A92;border-radius:50% 40% 55% 45%}.tot{margin-top:14px;padding:12px;border-radius:12px;background:var(--bg-neutral);font-size:13px;line-height:1.8}.neg{color:var(--text-danger)}.act{display:flex;gap:8px;margin-top:10px}';
const se=document.createElement('style');se.textContent=css;document.head.appendChild(se);
const K=['fe','cu','wd','st'],NM=['Iron','Copper','Wood','Stone'],G={c:[.5,1,'#2C2C2A'],m:[1,2,'#D3D1C7'],u:[1.5,3,'#639922'],r:[2,4,'#378ADD'],e:[3,5,'#7F77DD'],l:[4,6,'#EF9F27']};
const F=v=>Number.isInteger(v)?v.toLocaleString():v.toFixed(2);
const ef=(s,x)=>s.map(t=>t[0]=='@coal'?Math.max(8,15-Math.floor(x/2))+' coal/h':t[0]=='@tasks'?(1+Math.floor((x-1)/3))+' task':t[0]=='@kq'?(x>=3?'Good':'Plain'):(t[3]||'')+F(t[0]+t[1]*(x-1))+(t[2]?' '+t[2]:'')).join(' · ');
const app=document.getElementById('app');
let bq=D.B.map(()=>0),ut=D.U.map(u=>u[3]),lv=0;
function uc(u,t){const o=[0,0,0,0,0],g=G[u[1]];for(let n=u[3];n<t;n++){u[2].forEach((v,k)=>o[k]+=Math.round((v||0)*n*g[0]));if(n+1>u[4])o[4]+=g[1]*(n+1-u[4])}return o}
function cs(c){let h='';K.forEach((k,i)=>{if(c[i])h+='<span class="s '+k+'"></span>'+F(c[i])});if(c[4])h+=' · '+c[4]+' GP';return h}
const TY={k:['Kinetic','ti-focus-2','#B4B2A9'],f:['Fire','ti-flame','#D85A30'],e:['Energy','ti-bolt','#EF9F27'],c:['Corrosive','ti-droplet','#639922'],r:['Resonant','ti-wave-sine','#7F77DD'],lure:['Lure','ti-target-arrow','#1D9E75'],stun:['Stun','ti-bell-ringing','#7F77DD']};
const cw=c=>{const t=TY[c[0]]||['?','ti-help','#B4B2A9'];return '<div class="ef"><i class="ti '+t[1]+'" aria-hidden="true" style="color:'+t[2]+'"></i> '+t[0]+(c[1]?' · '+c[1]:'')+(c[2]?' · '+c[2]:'')+'</div>'};
const ca='<div class="ef"><i class="ti ti-shield" aria-hidden="true" style="color:#378ADD"></i> Blocks all damage types equally</div>';
const dot=g=>'<span class="d" style="background:'+G[g][2]+'"></span>';
const hid=x=>x?' style="visibility:hidden"':'';const q=(a,i,v,lo,hi)=>'<div class="q"><button aria-label="Less" data-a="'+a+'" data-i="'+i+'" data-d="-1"'+hid(lo)+'><i class="ti ti-minus"></i></button><span class="v">'+v+'</span><button aria-label="More" data-a="'+a+'" data-i="'+i+'" data-d="1"'+hid(hi)+'><i class="ti ti-plus"></i></button></div>';
function tot(){const t=[0,0,0,0,0];let sl=0,rf=0,pw=0,sup=D.sup;
D.B.forEach((b,i)=>{const n=bq[i];if(!n)return;b[2].forEach((v,k)=>t[k]+=(v||0)*n);if(b[3]=='s')sl+=b[4]*n;else rf+=n;pw+=(b[7]||0)*n});
D.U.forEach((u,i)=>{uc(u,ut[i]).forEach((v,k)=>t[k]+=v);if(u[7])sup+=u[7]*(ut[i]-u[3])});
if(lv)D.lv[1].forEach((v,k)=>t[k]+=v||0);return{t,sl,rf,pw,sup}}
const afford=o=>K.every((k,i)=>D.R[i]>=o.t[i])&&D.gp>=o.t[4];
function draw(){const L=D.lv;let h='<div class="hd" style="height:32px;display:flex;align-items:center;margin-top:0;padding-right:48px">Train level</div><div class="row"><div class="tx"><div class="nm">Level up Celestia · Lv '+(L[0]-1)+' → '+L[0]+'</div><div class="ef">'+L[2]+'</div><div class="ef">'+cs(L[1])+'</div></div>'+q('l',0,lv?'Lv '+L[0]:'—',!lv,lv>=1)+'</div><div class="hd">Build</div>';
D.B.forEach((b,i)=>{h+='<div class="row"><div class="tx"><div class="nm">'+dot(b[1])+b[0]+' <span class="ef">· '+(b[3]=='s'?b[4]+' slot'+(b[4]>1?'s':''):'roof')+'</span></div><div class="ef">'+b[5]+'</div>'+(b[8]?cw(b[8]):'')+'<div class="ef">'+cs(b[2])+'</div></div>'+(b[6]?q('b',i,bq[i],!bq[i],bq[i]>=b[6]):'<span class="ef">at cap</span>')+'</div>'});
D.W.split('|').forEach(n=>{h+='<div class="row"><div class="tx"><div class="nm">'+n+'</div></div><span class="ok"><i class="ti ti-check"></i> Built · train-wide</span></div>'});
h+='<div class="hd">Upgrade</div>';
D.U.forEach((u,i)=>{const t=ut[i],nx=t>u[3]?t:u[3]+1;let note=nx>u[4]?' · Break Limit':'';if(u[6]&&nx>D.sv)note+=' · suppressed to Lv '+D.sv+' here';
h+='<div class="row"><div class="tx"><div class="nm">'+dot(u[1])+u[0]+' <span class="ef">· Lv '+u[3]+' / '+u[4]+'</span></div><div class="ef">'+ef(u[5],u[3])+' → '+ef(u[5],nx)+note+'</div>'+(Array.isArray(u[6])?cw(u[6]):u[6]=='a'?ca:'')+'<div class="ef">'+(t>u[3]?'Total ':'Next ')+cs(uc(u,nx))+'</div></div>'+q('u',i,'Lv '+Math.max(t,u[3]),t<=u[3],t>=99)+'</div>'});
const o=tot(),t=o.t;let left='';K.forEach((k,i)=>{const r=D.R[i]-t[i];left+='<span class="s '+k+'"></span><span class="'+(r<0?'neg':'')+'">'+F(r)+'</span>'});
const gl=D.gp-t[4],sll=D.sl-o.sl,rfl=D.rf-o.rf,pk=D.pw+o.pw,ok=afford(o)&&sll>=0&&rfl>=0,none=t.every(v=>!v);
h+='<div class="tot"><div>Total cost: '+(cs(t)||'nothing yet')+'</div><div>Left after: '+left+' · <span class="'+(gl<0?'neg':'')+'">'+gl+' GP</span></div><div>Space left: <span class="'+(sll<0?'neg':'')+'">'+sll+' slots</span> · <span class="'+(rfl<0?'neg':'')+'">'+rfl+' roof</span></div><div>Power at peak: <span class="'+(pk>o.sup?'neg':'')+'">'+pk+' / '+o.sup+' kW</span> ('+D.so+' · '+D.ba+')</div><div>Iron left for MG ammo: '+F(Math.max(0,D.R[0]-t[0]))+' bursts</div><div style="color:var(--text-'+(ok||none?(none?'secondary':'success'):'danger')+')">'+(none?'Pick something to build or upgrade':ok?'Affordable':'Not possible yet')+'</div></div><div class="ef" style="margin-top:8px">Shift-click: ×10 · Ctrl/Cmd-click: + to the most you can afford, − back to none</div><div class="act"><button data-a="c">Reset</button><button data-a="k">Confirm order ↗</button></div><div id="err" style="font-size:13px;color:var(--text-danger);min-height:16px"></div>';
app.innerHTML=h}
function conf(){const o=tot(),p=[],e=document.getElementById('err');
const b=D.B.map((x,i)=>bq[i]?bq[i]+'× '+x[0]:'').filter(Boolean);if(b.length)p.push('Build: '+b.join(', '));
const u=D.U.map((x,i)=>ut[i]>x[3]?x[0]+' Lv '+x[3]+'→'+ut[i]:'').filter(Boolean);if(u.length)p.push('Upgrade: '+u.join(', '));
if(lv)p.push('Then level Celestia up to Lv '+D.lv[0]);
if(!p.length){e.textContent='Pick something first';return}
if(!afford(o)){e.textContent='Not enough materials for this order';return}
sendPrompt(p.join('. ')+'. Total: '+o.t.slice(0,4).map((v,i)=>v+' '+NM[i]).join(', ')+(o.t[4]?', '+o.t[4]+' GP':'')+'.')}
const fits=()=>{const o=tot();return afford(o)&&o.sl<=D.sl&&o.rf<=D.rf};
const CK=ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a,i=+b.dataset.i,d=+b.dataset.d,J=ev.ctrlKey||ev.metaKey,S=ev.shiftKey?10:1;
if(a=='b'){const mx=D.B[i][6];if(J){if(d<0)bq[i]=0;else while(bq[i]<mx){bq[i]++;if(!fits()){bq[i]--;break}}}else bq[i]=Math.max(0,Math.min(mx,bq[i]+d*S))}
else if(a=='u'){const u=D.U[i];if(J){if(d<0)ut[i]=u[3];else while(ut[i]<99){ut[i]++;if(!fits()){ut[i]--;break}}}else ut[i]=Math.max(u[3],Math.min(99,ut[i]+d*S))}
else if(a=='l')lv=Math.max(0,Math.min(1,lv+d));
else if(a=='c'){bq=D.B.map(()=>0);ut=D.U.map(u=>u[3]);lv=0}
else if(a=='k'){conf();return}
draw()};
app.addEventListener('click',e=>{if(SUP){SUP=false;return}CK(e)});HOLD(app,CK);
draw()};
