window.TR=function(D){
if(!document.getElementById('tr-css')){const se=document.createElement('style');se.id='tr-css';se.textContent='.tr{font-size:14px;padding:4px 0}.tr .hd{font-size:13px;color:var(--text-secondary);margin:12px 0 4px}.tr .row{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:0.5px solid var(--border)}.tr .tx{flex:1;min-width:0}.tr .ef{font-size:12px;color:var(--text-secondary);line-height:1.5}.tr .q{display:flex;align-items:center;gap:6px;flex:none}.tr .q button{width:30px;height:30px;padding:0;display:flex;align-items:center;justify-content:center}.tr .q input{width:64px;height:30px;text-align:center;font-size:13px}.tr .tot{margin-top:14px;padding:12px;border-radius:12px;background:var(--bg-neutral);font-size:13px;line-height:1.8}.tr .neg{color:var(--text-danger)}.tr .act{display:flex;gap:8px;margin-top:10px}';document.head.appendChild(se)}
const el=document.getElementById('tr');el.className='tr';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const F=v=>(Math.round(v*10)/10).toLocaleString();
const cur=D.cur||'GM';
let b=D.buy.map(()=>0),s=D.sell.map(()=>0);
function calc(){let g=D.gm,c=D.cg[0];D.buy.forEach((x,i)=>{g-=b[i]*x[1];c+=b[i]*(x[4]==null?1:x[4])});D.sell.forEach((x,i)=>{g+=s[i]*x[1];c-=s[i]*(x[3]==null?1:x[3])});return{g,c}}
const mx=(a,i)=>(a=='b'?D.buy[i]:D.sell[i])[2];const hid=x=>x?' style="visibility:hidden"':'';const q=(a,i,v)=>'<div class="q"><button aria-label="Less" data-a="'+a+'" data-i="'+i+'" data-d="-1"'+hid(v<=0)+'><i class="ti ti-minus"></i></button><input type="number" min="0" data-a="'+a+'" data-i="'+i+'" value="'+v+'"><button aria-label="More" data-a="'+a+'" data-i="'+i+'" data-d="1"'+hid(v>=mx(a,i))+'><i class="ti ti-plus"></i></button></div>';
const vis=(box,a,i,v)=>{const bs=box.querySelectorAll('button');bs[0].style.visibility=v<=0?'hidden':'';bs[1].style.visibility=v>=mx(a,i)?'hidden':''};
function draw(){let h='<div class="ef">'+esc(D.shop)+' · accepts '+esc(D.acc||cur)+(D.need?' · short of: '+esc(D.need):'')+'</div><div class="hd">Buy</div>';
D.buy.forEach((x,i)=>{h+='<div class="row"><div class="tx">'+esc(x[0])+'<div class="ef">'+F(x[1])+' '+cur+' each · stock '+F(x[2])+' · you own '+F(x[3])+'</div></div>'+q('b',i,b[i])+'</div>'});
h+='<div class="hd">Sell</div>';
D.sell.forEach((x,i)=>{h+='<div class="row"><div class="tx">'+esc(x[0])+'<div class="ef">they pay '+F(x[1])+' '+cur+' each · you own '+F(x[2])+'</div></div>'+q('s',i,s[i])+'</div>'});
el.innerHTML=h+'<div class="ef" style="margin-top:8px">Shift-click: ×10 step · Ctrl/Cmd-click: + to the most you can afford or own, − back to 0</div><div class="tot" id="trt"></div><div class="act"><button data-a="c">Clear</button><button data-a="k">Confirm deal ↗</button></div><div id="tre" style="font-size:13px;color:var(--text-danger);min-height:16px"></div>';tot()}
function tot(){const o=calc();document.getElementById('trt').innerHTML=cur+': '+F(D.gm)+' → <span class="'+(o.g<0?'neg':'')+'">'+F(o.g)+'</span><br>Cargo: '+F(D.cg[0])+' → <span class="'+(o.c>D.cg[1]?'neg':'')+'">'+F(o.c)+'</span> / '+F(D.cg[1])+'<br><span style="color:var(--text-'+(o.g<0||o.c>D.cg[1]?'danger':'secondary')+')">'+(o.g<0?'Short by '+F(-o.g)+' '+cur:o.c>D.cg[1]?'Not enough cargo space':'Deal possible')+'</span>'}
function set(a,i,v){const x=a=='b'?D.buy[i]:D.sell[i],mx=a=='b'?x[2]:x[2];v=Math.max(0,Math.min(mx,Math.round(v)||0));(a=='b'?b:s)[i]=v;return v}
el.addEventListener('click',ev=>{const bt=ev.target.closest('button');if(!bt)return;const a=bt.dataset.a,i=+bt.dataset.i;
if(a=='b'||a=='s'){const x=a=='b'?D.buy[i]:D.sell[i],st=(x[5]||(a=='s'?x[4]:0)||10)*(ev.shiftKey?10:1),dd=+bt.dataset.d,A=a=='b'?b:s;let v;if(ev.ctrlKey||ev.metaKey){if(dd<0)v=set(a,i,0);else if(a=='s')v=set(a,i,x[2]);else{v=set(a,i,x[2]);while(v>0){const o=calc();if(o.g>=0&&o.c<=D.cg[1])break;v=set(a,i,v-1)}}}else v=set(a,i,A[i]+dd*st);bt.parentNode.querySelector('input').value=v;vis(bt.parentNode,a,i,v);tot()}
else if(a=='c'){b=b.map(()=>0);s=s.map(()=>0);draw()}
else if(a=='k'){const o=calc(),e=document.getElementById('tre'),p=[];D.buy.forEach((x,i)=>{if(b[i])p.push('buy '+b[i]+' '+x[0]+' ('+F(b[i]*x[1])+' '+cur+')')});D.sell.forEach((x,i)=>{if(s[i])p.push('sell '+s[i]+' '+x[0]+' (+'+F(s[i]*x[1])+' '+cur+')')});
if(!p.length){e.textContent='Pick something first';return}if(o.g<0){e.textContent='Not enough '+cur;return}if(o.c>D.cg[1]){e.textContent='Not enough cargo space';return}
sendPrompt('Trade with '+D.shop+': '+p.join(', ')+'. '+cur+' '+F(D.gm)+' → '+F(o.g)+'.')}});
el.addEventListener('change',ev=>{const t=ev.target;if(t.tagName!='INPUT')return;t.value=set(t.dataset.a,+t.dataset.i,+t.value);vis(t.parentNode,t.dataset.a,+t.dataset.i,+t.value);tot()});
draw()};
