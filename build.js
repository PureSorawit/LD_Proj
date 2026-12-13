window.BM=function(D){
let SUP=false;const HOLD=(R,CK)=>{let t=0,iv=0,rep=false;const stop=()=>{clearTimeout(t);clearInterval(iv);if(rep)SUP=true;rep=false};
R.addEventListener('pointerdown',e=>{const b=e.target.closest('button[data-d]');if(!b||e.ctrlKey||e.metaKey)return;const q='button[data-a="'+b.dataset.a+'"][data-i="'+b.dataset.i+'"][data-d="'+b.dataset.d+'"]',sh=e.shiftKey;
t=setTimeout(()=>{rep=true;let n=0;const tick=()=>{const x=R.querySelector(q);if(!x||x.style.visibility=='hidden'){stop();return}CK({target:x,shiftKey:sh});n++;iv=setTimeout(tick,n<6?110:n<20?70:45)};tick()},350)});
['pointerup','pointercancel','pointerleave'].forEach(x=>R.addEventListener(x,stop));R.addEventListener('contextmenu',e=>{if(e.target.closest('button[data-d]'))e.preventDefault()})};
const css='.w{font-size:14px;padding:4px 0}.hd{font-size:13px;color:var(--text-secondary);margin:14px 0 4px}.row{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:0.5px solid var(--border)}.tx{flex:1;min-width:0}.nm{font-size:14px;color:var(--text-primary)}.row.no .nm{color:var(--text-secondary)}.ef{font-size:12px;color:var(--text-secondary);line-height:1.5}.q{display:flex;align-items:center;gap:6px;flex:none}.q button{flex:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;width:30px;height:30px;padding:0;display:flex;align-items:center;justify-content:center}.v{min-width:52px;text-align:center;font-size:13px}.ok{font-size:12px;color:var(--text-success);flex:none}.d{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;vertical-align:middle;border:0.5px solid var(--border-strong)}.s{display:inline-block;margin:0 3px 0 7px;vertical-align:middle}.fe{width:9px;height:9px;background:#5F5E5A;border-radius:2px}.cu{width:7px;height:7px;background:#E8853A;transform:rotate(45deg)}.wd{width:12px;height:7px;background:#8B5A2B;border-radius:4px}.st{width:10px;height:8px;background:#9C9A92;border-radius:50% 40% 55% 45%}.co{width:9px;height:9px;background:#2C2C2A;border-radius:2px;box-shadow:inset 0 -3px 0 #D85A30}.tot{margin-top:14px;padding:12px;border-radius:12px;background:var(--bg-neutral);font-size:13px;line-height:1.8}.neg{color:var(--text-danger)}.act{display:flex;gap:8px;margin-top:10px}.cy{color:var(--text-success)}.cn{color:var(--text-danger)}.bar{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 2px}.bar button{height:30px;font-size:13px;padding:0 10px}.bar .on{background:var(--fill-accent);color:var(--on-accent);border-color:var(--fill-accent)}.fn{font-size:12px;color:var(--text-accent);margin:4px 0 0}.gh{display:flex;align-items:center;gap:8px;width:100%;height:40px;padding:0 12px;margin-top:8px;font-size:14px;text-align:left}.gh .c{margin-left:auto;font-size:12px;color:var(--text-secondary)}.gh .c.cy{color:var(--text-success)}.gb{padding:0 2px 4px 12px}.sub{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;padding:6px 10px;border-radius:var(--radius);margin:12px 0 2px}.su{background:var(--bg-accent);color:var(--text-accent)}.sb{background:var(--bg-success);color:var(--text-success)}.hv{display:inline-block;font-size:12px;padding:0 7px;border-radius:var(--radius);background:var(--bg-neutral);color:var(--text-secondary);margin-left:6px;line-height:20px}';
const se=document.createElement('style');se.textContent=css;document.head.appendChild(se);
const K=['fe','cu','wd','st'],NM=['Iron','Copper','Wood','Stone'],G={c:[.25,1,'#2C2C2A'],m:[.5,2,'#D3D1C7'],u:[1.5,3,'#639922'],r:[2,4,'#378ADD'],e:[3,5,'#7F77DD'],l:[4,6,'#D85A30'],y:[5,7,'#E24B4A'],d:[6,8,'#EF9F27']};
const F=v=>Number.isInteger(v)?v.toLocaleString():v.toFixed(2);
const ef=(s,x)=>s.map(t=>t[0]=='@coal'?Math.max(8,15-Math.floor(x/2))+' coal/h':t[0]=='@tasks'?(1+Math.floor((x-1)/3))+' task':t[0]=='@kq'?(x>=3?'Good':'Plain'):(t[3]||'')+F(t[0]+t[1]*(x-1))+(t[2]?' '+t[2]:'')).join(' · ');
const app=document.getElementById('app');
let bq=D.B.map(()=>0),ut=D.U.map(u=>u[3]),lv=0,FL=false;const op={};
const CAT=[['pw','Engine, power and supplies','ti-engine'],['df','Defense and combat','ti-shield'],['sn','Sensors and comms','ti-radar'],['in','Industry and mining','ti-pick'],['lv','Living and crew','ti-home'],['sg','Storage and carriages','ti-box'],['ot','Other','ti-dots']];
const CM={Engine:'pw',Generator:'pw','Coal Bunker':'pw','Water Tank':'pw',Battery:'pw','Solar Array':'pw',Armor:'df','Machine Gun':'df','Heavy MG':'df','Flame Projector':'df','Ember Thrower':'df','Decoy Flare':'df','Echo Bell':'df',Armory:'df','Threat Radar':'sn',Searchlight:'sn',"Crow's Nest":'sn','Resource Detector':'sn',Alice:'sn','Signal Tower':'sn','Mining Station':'in','Auto-Drill':'in',Furnace:'in',Workshop:'in','Repair Bay':'in','Research Bench':'in',Kitchen:'lv','Water Filter':'lv','Grow Beds':'lv',Lounge:'lv','Medical Bay':'lv',Bunks:'lv','Cargo Hold':'sg','Storage Bay':'sg',Carriage:'sg','Paddle Wheels':'pw','Refinery':'pw','Condenser':'pw','Rain Barrel':'pw','Wind Turbine':'pw','Spike Skirt':'df','Scrap Ram':'df','Sentry Gatling':'df','Smoke Launcher':'df','Bait Cage':'df','Signal Mirror Array':'sn','Spotter Kite':'sn','Ore Mill':'in','Ore Sled':'in','Field Camp':'in','Smokehouse':'in','Cold Cellar':'lv','Ash Mask Rack':'lv','Training Yard':'lv','Hidden Compartment':'sg','Hangar':'sg'};
const base=n=>n.replace(/ ([A-Z]|\d+)$/,'');
const cat=n=>(D.CAT&&D.CAT[n])||CM[n]||CM[base(n)]||'ot';
const own=n=>(D.own&&D.own[n]!=null)?D.own[n]:D.U.filter(u=>u[0]==n||base(u[0])==n).length;
const AR=D.ar||[500,200],WI=D.U.filter(u=>Array.isArray(u[6])&&/Iron/.test(u[6][2]||'')).length,WC=D.U.filter(u=>Array.isArray(u[6])&&/Coal/.test(u[6][2]||'')).length;
function uc(u,t,f){f=f==null?u[3]:f;const o=[0,0,0,0,0],g=G[u[1]],cp=u[4],bc=cp+5*(u[8]||0);for(let n=f;n<t;n++){const lv=n+1;let m=n*g[0];if(lv>cp){let k=0;[10,20,30,40,50].forEach(s=>{if(s>cp&&lv>s)k++});m=cp*g[0]*2**k}u[2].forEach((v,k)=>o[k]+=Math.round((v||0)*m));if(lv>bc){let k=0;[10,20,30,40,50].forEach(s=>{if(s>cp&&lv>s)k++});o[4]+=g[1]*3*2**k}}return o}
function cs(c,R){let h='';K.forEach((k,i)=>{if(c[i]){const sh=R&&c[i]>Math.max(0,R.r[i]);h+='<span class="s '+k+'"></span><span'+(sh?' class="neg"':'')+'>'+F(c[i])+'</span>'}});if(c[4]){const sh=R&&c[4]>Math.max(0,R.g);h+=' · <span'+(sh?' class="neg"':'')+'>'+c[4]+' GP</span>'}return h}
function chk(c,R){const s=[];K.forEach((k,i)=>{const x=(c[i]||0)-Math.max(0,R.r[i]);if(x>0)s.push('<span class="s '+k+'"></span>'+F(x))});const gx=(c[4]||0)-Math.max(0,R.g);if(gx>0)s.push(gx+' GP');return s}
const stl=(s,more)=>s.length?'<div class="ef cn"><i class="ti ti-circle-x" aria-hidden="true"></i> Short'+(more?' for one more':'')+': '+s.join(' ')+'</div>':'<div class="ef cy"><i class="ti ti-circle-check" aria-hidden="true"></i> Can afford '+(more?'one more':'it')+'</div>';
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
function ammo(ir){const wn=n=>n+' weapon'+(n==1?'':'s')+' use it',lo=(v,r,u)=>'<span class="neg"><i class="ti ti-alert-triangle" aria-hidden="true"></i> '+F(v)+' '+u+', below the '+F(r)+' ammo reserve</span>';
let h='Ammo after order: <span class="s fe"></span>'+(ir<AR[0]?lo(ir,AR[0],'Iron'):F(ir)+' Iron')+' · '+wn(WI);
if(D.co!=null)h+=' · <span class="s co"></span>'+(D.co<AR[1]?lo(D.co,AR[1],'Coal'):F(D.co)+' Coal')+' · '+wn(WC);return h}
function draw(){const L=D.lv,o=tot(),t=o.t,R={r:D.R.map((v,i)=>v-t[i]),g:D.gp-t[4],sl:D.sl-o.sl,rf:D.rf-o.rf};
const ls=lv?[]:chk(L[1],R);
let h='<div class="hd" style="height:32px;display:flex;align-items:center;margin-top:0;padding-right:48px">Train level</div><div class="row'+(ls.length?' no':'')+'"><div class="tx"><div class="nm">Level up Celestia · Lv '+(L[0]-1)+' → '+L[0]+'</div><div class="ef">'+L[2]+'</div><div class="ef">'+cs(L[1],lv?0:R)+'</div>'+(lv?'':stl(ls))+'</div>'+q('l',0,lv?'Lv '+L[0]:'—',!lv,lv>=1)+'</div>';
h+='<div class="bar"><button data-a="ea"><i class="ti ti-chevrons-down" aria-hidden="true"></i> Expand all</button><button data-a="ca"><i class="ti ti-chevrons-up" aria-hidden="true"></i> Collapse all</button><button data-a="f" class="'+(FL?'on':'')+'" aria-pressed="'+FL+'"><i class="ti '+(FL?'ti-check':'ti-filter')+'" aria-hidden="true"></i> Only affordable'+(FL?': on':'')+'</button></div>'+(FL?'<div class="fn">Filter on: showing only what you can afford (plus anything already in your order)</div>':'');
CAT.forEach(c=>{const g=c[0];let ub='',bb='',ok=0,n=0,sel=0;
D.U.forEach((u,i)=>{if(cat(u[0])!=g)return;n++;const tt=ut[i],more=tt>u[3];if(more)sel++;const s=chk(uc(u,tt+1,tt),R);if(!s.length)ok++;if(FL&&s.length&&!more)return;
const nx=more?tt:u[3]+1;const bc=u[4]+5*(u[8]||0);let note=nx>bc?' · Break Limit':nx>u[4]?' · Breakstone cap':'';if(u[6]&&nx>D.sv)note+=' · suppressed to Lv '+D.sv+' here';
ub+='<div class="row'+(s.length&&!more?' no':'')+'"><div class="tx"><div class="nm">'+dot(u[1])+u[0]+' <span class="ef">· Lv '+u[3]+' / '+u[4]+'</span></div><div class="ef">'+ef(u[5],u[3])+' → '+ef(u[5],nx)+note+'</div>'+(Array.isArray(u[6])?cw(u[6]):u[6]=='a'?ca:'')+'<div class="ef">'+(more?'Total '+cs(uc(u,nx)):'Next '+cs(uc(u,nx),R))+'</div>'+stl(s,more)+'</div>'+q('u',i,'Lv '+Math.max(tt,u[3]),tt<=u[3],tt>=99)+'</div>'});
D.B.forEach((b,i)=>{if(cat(b[0])!=g)return;n++;const k=bq[i],mx=b[6],hv=own(b[0]);if(k)sel++;let s=null;
if(mx&&k<mx){s=chk(b[2],R);if(b[3]=='s'&&b[4]>R.sl)s.push('no slots left');if(b[3]=='r'&&R.rf<1)s.push('no roof mount left')}
const can=s&&!s.length;if(can)ok++;if(FL&&!k&&!can)return;
bb+='<div class="row'+(s&&s.length&&!k?' no':'')+'"><div class="tx"><div class="nm">'+dot(b[1])+b[0]+' <span class="ef">· '+(b[3]=='s'?b[4]+' slot'+(b[4]>1?'s':''):'roof')+'</span><span class="hv">Have '+hv+(k?' → '+(hv+k):'')+'</span></div><div class="ef">'+b[5]+'</div>'+(b[8]?cw(b[8]):'')+'<div class="ef">'+cs(b[2],R)+'</div>'+(s?stl(s,k>0):'')+'</div>'+(mx?q('b',i,k,!k,k>=mx):'<span class="ef">at cap</span>')+'</div>'});
const wl=D.W.split('|').filter(w=>cat(w)==g);if(!FL)wl.forEach(w=>{bb+='<div class="row"><div class="tx"><div class="nm">'+w+'<span class="hv">Have 1</span></div></div><span class="ok"><i class="ti ti-check"></i> Built · train-wide</span></div>'});
if(!n&&!wl.length)return;const open=!!op[g];
h+='<button class="gh" data-a="g" data-g="'+g+'" aria-expanded="'+open+'"><i class="ti '+c[2]+'" aria-hidden="true"></i>'+c[1]+'<span class="c'+(ok?' cy':'')+'">'+ok+' of '+n+' affordable'+(sel?' · '+sel+' in order':'')+'</span><i class="ti ti-chevron-'+(open?'up':'down')+'" aria-hidden="true"></i></button>';
if(open)h+='<div class="gb">'+(ub?'<div class="sub su"><i class="ti ti-arrow-big-up" aria-hidden="true"></i>Upgrade</div>'+ub:'')+(bb?'<div class="sub sb"><i class="ti ti-hammer" aria-hidden="true"></i>Build new</div>'+bb:'')+(!ub&&!bb?'<div class="ef" style="padding:8px 0">Nothing affordable here right now</div>':'')+'</div>'});
let left='';K.forEach((k,i)=>{const r=R.r[i];left+='<span class="s '+k+'"></span><span class="'+(r<0?'neg':'')+'">'+F(r)+'</span>'});
const gl=R.g,sll=R.sl,rfl=R.rf,pk=D.pw+o.pw,ok=afford(o)&&sll>=0&&rfl>=0,none=t.every(v=>!v);
h+='<div class="tot"><div>Total cost: '+(cs(t)||'nothing yet')+'</div><div>Left after: '+left+' · <span class="'+(gl<0?'neg':'')+'">'+gl+' GP</span></div><div>Space left: <span class="'+(sll<0?'neg':'')+'">'+sll+' slots</span> · <span class="'+(rfl<0?'neg':'')+'">'+rfl+' roof</span></div><div>Power at peak: <span class="'+(pk>o.sup?'neg':'')+'">'+pk+' / '+o.sup+' kW</span> ('+D.so+' · '+D.ba+')</div><div>'+ammo(Math.max(0,R.r[0]))+'</div><div style="color:var(--text-'+(ok||none?(none?'secondary':'success'):'danger')+')">'+(none?'Pick something to build or upgrade':ok?'Affordable':'Not possible yet')+'</div></div><div class="ef" style="margin-top:8px">Shift-click: ×10 · Ctrl/Cmd-click: + to the most you can afford, − back to none</div><div class="act"><button data-a="c">Reset</button><button data-a="k">Confirm order ↗</button></div><div id="err" style="font-size:13px;color:var(--text-danger);min-height:16px"></div>';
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
if(a=='g')op[b.dataset.g]=!op[b.dataset.g];
else if(a=='ea')CAT.forEach(c=>op[c[0]]=true);
else if(a=='ca')CAT.forEach(c=>op[c[0]]=false);
else if(a=='f')FL=!FL;
else if(a=='b'){const mx=D.B[i][6];if(J){if(d<0)bq[i]=0;else while(bq[i]<mx){bq[i]++;if(!fits()){bq[i]--;break}}}else bq[i]=Math.max(0,Math.min(mx,bq[i]+d*S))}
else if(a=='u'){const u=D.U[i];if(J){if(d<0)ut[i]=u[3];else while(ut[i]<99){ut[i]++;if(!fits()){ut[i]--;break}}}else ut[i]=Math.max(u[3],Math.min(99,ut[i]+d*S))}
else if(a=='l')lv=Math.max(0,Math.min(1,lv+d));
else if(a=='c'){bq=D.B.map(()=>0);ut=D.U.map(u=>u[3]);lv=0}
else if(a=='k'){conf();return}
else return;
draw()};
app.addEventListener('click',e=>{if(SUP){SUP=false;return}CK(e)});HOLD(app,CK);
draw()};
