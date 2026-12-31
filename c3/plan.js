/* The plan of the land from above (building system). TEST, sketch 2: every number and rule in here is only an example. Call PLN(D), div "pl".
   D.name; D.rooms: [name, icon:color, level, x, y, w, h, floor, what it is, 1 = open to the sky]. Levels: -2 deep, -1 cellar, 0 ground, 1 upstairs, 2 roof. He paints squares in any shape, names it, puts it on the plan, and shows all of it to the builder (one sentence). */
window.PLN=function(D){
const el=document.getElementById('pl');el.className='pl';
if(!document.getElementById('pl-css')){const s=document.createElement('style');s.id='pl-css';s.textContent=`.pl{font-size:13px;line-height:1.5;color:var(--text-primary);padding:4px 0}.pl b{font-weight:500}.pl .s{color:var(--text-secondary)}.pl .top{min-height:32px;padding-right:48px;display:flex;align-items:center;gap:2px 12px;flex-wrap:wrap}.pl .r{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;align-items:center}.pl .r:empty{display:none}
.pl button{box-sizing:border-box;height:32px!important;min-height:0!important;padding:0 10px!important;margin:0;font-size:13px!important;line-height:1!important;display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap}.pl button[aria-pressed=true]{background:var(--text-primary)!important;color:var(--surface-2)!important}.pl i.ti{font-size:16px}
.pl .cw{position:relative}.pl canvas{display:block;width:100%;image-rendering:pixelated;border-radius:var(--radius);cursor:pointer}.pl .cw.d canvas{touch-action:none;cursor:crosshair}.pl .lb{position:absolute;transform:translate(-50%,-50%);font-size:12px;line-height:1.2;padding:1px 6px;border-radius:4px;background:#fffd;color:#2b2b2b;pointer-events:none;text-align:center;max-width:32%;overflow-wrap:anywhere}
.pl .bx{background:var(--bg-neutral);border-radius:12px;padding:8px 12px;margin:8px 0;min-height:40px}.pl input{flex:1 1 180px;min-width:0;height:34px!important;font-size:13px;box-sizing:border-box;margin:0}.pl .er{color:var(--text-danger)}`;document.head.appendChild(s)}
const HU={amber:'#EF9F27',blue:'#378ADD',green:'#639922',red:'#E24B4A',purple:'#7F77DD',teal:'#1D9E75',coral:'#D85A30',pink:'#D4537E',gray:'#888780',brown:'#A0703C'},E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=16,ST=[[15,13],[22,13],[22,20]],LV=[[2,'Roof','building-arch:coral'],[1,'Upstairs','stairs-up:purple'],[0,'Ground','home:brown'],[-1,'Cellar','stairs-down:gray'],[-2,'Deeper','shovel:brown']];
const ic=(n,c)=>{const p=String(n).split(':');return '<i class="ti ti-'+E(p[0])+'" style="color:'+(HU[p[1]||c]||'inherit')+'" aria-hidden="true"></i>'};
el.innerHTML='<h2 class="sr-only">Plan of the land from above, on five levels. Paint squares in any shape, name them and show them to the builder.</h2><div class="top"><span>'+ic('map-2:teal')+' <b>'+E(D.name)+'</b></span><span class="s" data-i="free"></span></div><div class="r" data-i="lv"></div><div class="cw" data-i="cw"><canvas role="img" aria-label="Plan of the land from above"></canvas><div data-i="lbs"></div></div><div class="r" data-i="mode"></div><div class="bx" data-i="info" aria-live="polite" aria-atomic="true"></div><div class="r" data-i="nm"></div><div class="er" data-i="er" aria-live="polite"></div><div class="r" data-i="mine"></div>';
const $=i=>el.querySelector('[data-i="'+i+'"]'),cv=el.querySelector('canvas'),g=cv.getContext('2d');
const R=D.rooms.map(r=>({n:r[0],i:r[1],f:r[2],x:r[3],y:r[4],w:r[5],h:r[6],k:r[7],t:r[8],o:r[9]}));
let f=0,st=0,sel=null,mode='',drag=null;const P=new Set(),MY=[];
const land=()=>ST[st],key=(x,y)=>x+','+y,own=(x,y)=>x>=0&&y>=0&&x<land()[0]&&y<land()[1];
const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)},rnd=(x,y,q)=>{const v=Math.sin(x*127.1+y*311.7+q*74.7)*43758.5;return v-Math.floor(v)};
function grass(W,H){for(let y=0;y<H;y++)for(let x=0;x<W;x++){px(x*T,y*T,T,T,(x+y)%2?'#7fb35a':'#7aad56');for(let q=0;q<4;q++)px(x*T+rnd(x,y,q)*14,y*T+rnd(y,x,q+5)*14,1,2,q%2?'#699a49':'#93c46d');if(rnd(x,y,9)>.93)px(x*T+6,y*T+7,2,2,rnd(x,y,3)>.5?'#f4d35e':'#f1e4ef')}}
function earth(W,H){const a=f==-1?['#6b4f38','#66492f','#7d5f45','#58402b']:['#4d4a4a','#474444','#615d5c','#3a3737'];for(let y=0;y<H;y++)for(let x=0;x<W;x++){px(x*T,y*T,T,T,a[(x+y)%2]);for(let q=0;q<3;q++)px(x*T+rnd(x,y,q)*12,y*T+rnd(y,x,q+5)*13,2+q%2,2,a[2+q%2])}}
function tree(x,y){px(x*T+7,y*T+16,4,10,'#76512f');px(x*T+1,y*T+2,16,14,'#3f7a3a');px(x*T-1,y*T+5,20,8,'#3f7a3a');px(x*T+3,y*T+3,7,5,'#5b9a4d');px(x*T+11,y*T+8,2,2,'#d9483b');px(x*T+4,y*T+11,2,2,'#d9483b')}
function floor(r){for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++){const X=x*T,Y=y*T;
if(r.k=='wood'){px(X,Y,T,T,'#c99a62');for(let q=0;q<4;q++)px(X,Y+q*4+3,T,1,'#b08350');px(X+(y%2?4:11),Y,1,8,'#b08350')}
else if(r.k=='tile'){px(X,Y,T,T,'#dfe8ea');px(X+15,Y,1,T,'#bccbd0');px(X,Y+15,T,1,'#bccbd0');px(X+7,Y,1,T,'#cfdbde');px(X,Y+7,T,1,'#cfdbde')}
else if(r.k=='stone'){px(X,Y,T,T,'#a5a39c');px(X,Y+7,T,1,'#8d8b84');px(X,Y+15,T,1,'#8d8b84');px(X+(4+y*5)%16,Y,1,7,'#8d8b84');px(X+(11+y*3)%16,Y+8,1,7,'#8d8b84')}
else if(r.k=='soil'){px(X,Y,T,T,'#8a6440');px(X,Y+5,T,2,'#74512f');px(X,Y+13,T,2,'#74512f')}
else if(r.k=='yard'){px(X,Y,T,T,'#b9ce7c');if(rnd(x,y,1)>.5)px(X+4,Y+6,3,1,'#a3bb66')}}}
/* walls run round any shape */
function edge(C,c,w){for(const q of C){const [x,y]=q.split(',').map(Number),X=x*T,Y=y*T;if(!C.has(key(x,y-1)))px(X-1,Y-1,T+2,w,c);if(!C.has(key(x,y+1)))px(X-1,Y+T-w+1,T+2,w,c);if(!C.has(key(x-1,y)))px(X-1,Y-1,w,T+2,c);if(!C.has(key(x+1,y)))px(X+T-w+1,Y-1,w,T+2,c)}}
const cells=r=>{if(r.c)return r.c;const s=new Set();for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)s.add(key(x,y));return r.c=s};
function walls(r){if(!r.o)return edge(cells(r),'#5b4636',3);const X=r.x*T,Y=r.y*T,w=r.w*T,h=r.h*T;for(let x=0;x<w;x+=8){px(X+x,Y-3,3,7,'#8b5e36');px(X+x,Y+h-4,3,7,'#8b5e36')}for(let y=0;y<h;y+=8){px(X-1,Y+y,3,5,'#8b5e36');px(X+w-2,Y+y,3,5,'#8b5e36')}px(X,Y-1,w,1,'#a87848');px(X,Y+h-2,w,1,'#a87848')}
const gap=(x,y,v)=>v?px(x*T-2,y*T+2,4,12,'#e0b77f'):px(x*T+2,y*T-2,12,4,'#e0b77f');
const bed=(x,y,c)=>{px(x,y,22,30,'#6e4a2c');px(x+2,y+2,18,26,'#f4efe4');px(x+4,y+4,14,6,'#ffffff');px(x+2,y+12,18,16,c);px(x+2,y+12,18,3,'#ffffff66')},
table=(x,y,w,h)=>{px(x,y,w,h,'#7a4f2b');px(x+1,y+1,w-2,h-3,'#96653a')},chair=(x,y)=>{px(x,y,8,8,'#6e4a2c');px(x+1,y+1,6,5,'#c0503f')},
plant=(x,y,c)=>{px(x+2,y+3,4,5,'#3f7a3a');px(x,y+2,3,3,'#5b9a4d');px(x+5,y+1,3,3,'#5b9a4d');px(x+3,y,2,3,c)};
function stairs(x,y){for(let q=0;q<7;q++)px(x+q*4,y,3,14,q%2?'#a87848':'#8b5e36')}
function things(){if(f==0){px(20,35,44,12,'#8d8b84');px(24,37,9,8,'#4a4a48');px(26,39,5,4,'#e8743b');px(38,37,9,8,'#6b6b68');px(53,37,8,8,'#b5d4f4');
table(36,62,42,18);chair(38,52);chair(52,52);chair(66,52);chair(38,82);chair(52,82);chair(66,82);px(46,67,6,5,'#f4efe4');px(60,67,6,5,'#f4efe4');
px(101,38,38,30,'#7b8a90');px(104,41,32,24,'#7cc3e8');px(108,46,10,2,'#c5e8f7');px(120,56,9,2,'#c5e8f7');px(102,80,12,10,'#f4efe4');px(104,82,8,5,'#b5d4f4');
table(21,102,30,11);px(25,104,6,3,'#c9c9c4');px(36,103,8,5,'#d85a30');px(60,103,12,14,'#6b6b68');px(63,106,6,6,'#e8743b');px(22,128,10,10,'#8b5e36');px(34,130,8,8,'#a87848');
stairs(108,101);px(88,118,22,14,'#a83f3f');px(91,121,16,8,'#c86a55');gap(4,6);gap(6,4,1);gap(5,7,1);gap(6,9);
for(let y=0;y<9;y++)for(let x=0;x<6;x++)plant(164+x*10,19+y*8.6,['#d9483b','#f4d35e','#ffffff'][Math.floor(y/3)]);
px(168,120,28,20,'#8b5e36');px(166,116,32,8,'#c0503f');px(177,128,10,12,'#3a2a1c');px(202,146,18,14,'#6fb7dd');px(204,148,8,2,'#c5e8f7');px(174,152,12,9,'#f29bb0');px(176,150,8,3,'#f29bb0');px(177,155,2,2,'#3a2a1c');px(182,155,2,2,'#3a2a1c');
for(let y=9;y<13;y++){px(6*T+3,y*T,10,T,'#cdbf9d');px(6*T+5,y*T+6,5,3,'#b5a684')}tree(3,9.6);tree(8,9.8)}
else if(f==1){bed(22,38,'#d4537e');table(50,36,24,10);chair(58,47);px(22,78,9,14,'#7a4f2b');px(23,80,7,2,'#d85a30');px(23,84,7,2,'#378add');px(23,88,7,2,'#639922');px(44,66,24,16,'#cfa6d8');
bed(86,38,'#7f77dd');px(120,37,18,9,'#7a4f2b');px(122,60,14,12,'#9fc6b4');stairs(108,81);gap(5,5,1);gap(6,5)}}
/* what carries a square above the ground */
const built=l=>{const s=new Set();R.filter(r=>r.f==l&&!r.o).forEach(r=>cells(r).forEach(c=>s.add(c)));MY.filter(m=>m.f==l).forEach(m=>m.c.forEach(c=>s.add(c)));return s},house=built(0);
const air=(C,l)=>{if(l<1)return [];const b=built(l-1);return [...C].filter(c=>!b.has(c))};
const post=(x,y)=>{px(x*T-3,y*T-3,6,7,'#4a3626');px(x*T-2,y*T-3,3,5,'#a87848')};
function posts(C,l){const a=new Set(air(C,l)),s=new Set();for(const q of a){const [x,y]=q.split(',').map(Number);[[x,y],[x+1,y],[x,y+1],[x+1,y+1]].forEach(([u,v])=>{const n=[[u-1,v-1],[u,v-1],[u-1,v],[u,v]].filter(([p,r])=>C.has(key(p,r))).length;if(n==1||n==3||n&&!((u+v)%3))s.add(key(u,v))})}s.forEach(q=>{const [x,y]=q.split(',').map(Number);post(x,y)})}
const KF=l=>l<0?'stone':'wood';
function draw(){const [W,H]=land(),w=W+2,h=H+1;if(cv.width!=w*T||cv.height!=h*T){cv.width=w*T;cv.height=h*T}
if(f<0)earth(w,h);else grass(w,h);
if(f>0){g.fillStyle='#00000055';g.fillRect(0,0,w*T,h*T);built(f-1).forEach(c=>{const [x,y]=c.split(',').map(Number);px(x*T,y*T,T,T,f==2?(y%2?'#b5553f':'#a94c37'):'#b89a76');px(x*T,y*T+7,T,1,f==2?'#8d3c2b':'#a68862');if(f==2)px(x*T+(y%2?4:11),y*T,1,7,'#8d3c2b')});edge(built(f-1),'#5b4636',3)}
if(f<0){g.setLineDash([4,4]);g.strokeStyle='#ffffff88';g.lineWidth=1;g.strokeRect(T+.5,2*T+.5,8*T,7*T);g.setLineDash([])}
const L=R.filter(r=>r.f==f);L.forEach(floor);L.forEach(walls);things();
MY.filter(m=>m.f==f).forEach(m=>{posts(m.c,f);m.c.forEach(c=>{const [x,y]=c.split(',').map(Number);floor({x,y,w:1,h:1,k:KF(f)})});/* a terrace on pillars has a railing, a room has walls */ edge(m.c,'#5b4636',3);if(air(m.c,f).length==m.c.size)edge(m.c,'#c99a62',1)});
/* on the ground one sees what stands on pillars above */
if(f==0)MY.filter(m=>m.f==1).forEach(m=>{g.fillStyle='#0000002e';air(m.c,1).forEach(c=>{const [x,y]=c.split(',').map(Number);g.fillRect(x*T,y*T,T,T)});posts(m.c,1)});
g.fillStyle='#1c1c1caa';g.fillRect(W*T,0,2*T,h*T);g.fillRect(0,H*T,W*T,T);for(let y=0;y<H*T;y+=10)px(W*T-1,y,2,6,'#f4efe4');for(let x=0;x<W*T;x+=10)px(x,H*T-1,6,2,'#f4efe4');
if(sel&&sel.f==f){edge(sel.c||cells(sel),'#ffffff',4);edge(sel.c||cells(sel),'#185fa5',2)}
const Q=new Set(P);if(drag)box().forEach(c=>drag.m=='e'?Q.delete(c):Q.add(c));if(Q.size){posts(Q,f);Q.forEach(c=>{const [x,y]=c.split(',').map(Number);px(x*T,y*T,T,T,'#5dcaa5b8');px(x*T+15,y*T,1,T,'#08504155');px(x*T,y*T+15,T,1,'#08504155')});edge(Q,'#085041',2)}
if(drag&&drag.m=='e'){g.fillStyle='#e24b4a77';box().forEach(c=>{const [x,y]=c.split(',').map(Number);g.fillRect(x*T,y*T,T,T)})}
$('lbs').innerHTML=MY.filter(m=>m.f==f).map(m=>{const a=[...m.c].map(c=>c.split(',').map(Number)),X=a.reduce((s,c)=>s+c[0]+.5,0)/a.length,Y=a.reduce((s,c)=>s+c[1]+.5,0)/a.length;return '<span class="lb" style="left:'+(X/w*100).toFixed(1)+'%;top:'+(Y/h*100).toFixed(1)+'%">'+E(m.n)+'</span>'}).join('')}
const box=()=>{const o=[],[a,b,c,d]=[Math.min(drag.x,drag.u),Math.max(drag.x,drag.u),Math.min(drag.y,drag.v),Math.max(drag.y,drag.v)];for(let y=c;y<=d;y++)for(let x=a;x<=b;x++)if(own(x,y))o.push(key(x,y));return o};
const LN={2:'on the roof',1:'upstairs',0:'on the ground','-1':'in the cellar','-2':'deep below the cellar'};
const say=(C,l)=>{const a=[...C].map(c=>c.split(',').map(Number)),w=Math.max(...a.map(c=>c[0]))-Math.min(...a.map(c=>c[0]))+1,h=Math.max(...a.map(c=>c[1]))-Math.min(...a.map(c=>c[1]))+1;return C.size+' squares ('+w+' × '+h+(C.size<w*h?', own shape':'')+')'};
const facts=(C,l)=>{const o=[],p=air(C,l).length,u=R.filter(r=>r.f==l&&[...C].some(c=>cells(r).has(c))).map(r=>r.n),mm=MY.filter(m=>m.f==l&&[...C].some(c=>m.c.has(c))).map(m=>m.n),un=l<0?R.filter(r=>r.f==0&&[...C].some(c=>cells(r).has(c))).map(r=>r.n):[];if(p)o.push(p+' of them stand on pillars, the place below stays free');if(u.length+mm.length)o.push('changes what is there: '+u.concat(mm).join(', '));if(un.length)o.push('lies under: '+un.join(', '));if(l<0&&!un.length)o.push('dug under free land');return o};
const free=()=>{const b=new Set();R.filter(r=>r.f==0).forEach(r=>cells(r).forEach(c=>b.add(c)));MY.filter(m=>m.f==0).forEach(m=>m.c.forEach(c=>b.add(c)));return land()[0]*land()[1]-b.size};
const B=(d,p,h)=>'<button type="button" data-a="'+d+'"'+(p==null?'':' aria-pressed="'+p+'"')+'>'+h+'</button>';
function info(){$('info').innerHTML=P.size?ic('ruler-2:teal')+' <b>'+say(P,f)+', '+LN[f]+'</b>'+facts(P,f).map(x=>'<br><span class="s">'+E(x[0].toUpperCase()+x.slice(1))+'.</span>').join(''):mode?'<span class="s">'+(mode=='e'?'Drag over squares to take them away.':'Drag over the plan. Draw again to add more squares: any size, any shape.')+'</span>':sel?ic(sel.i)+' <b>'+E(sel.n)+'</b> <span class="s">'+(sel.c&&!sel.w?say(sel.c,sel.f):sel.w+' × '+sel.h+' squares')+'</span><br>'+E(sel.t):'<span class="s">Tap a room to see what it is, or tap Draw.</span>'}
function ui(){$('free').textContent=free()+' of '+land()[0]*land()[1]+' squares of land free';$('lv').innerHTML=LV.map(l=>B('l'+l[0],f==l[0],ic(l[2])+l[1])).join('');
$('mode').innerHTML=B('draw',mode=='p',ic('pencil:teal')+'Draw')+(P.size?B('erase',mode=='e',ic('eraser:pink')+'Erase')+B('clear',null,ic('x:red')+'Start over'):'')+B('land',null,ic('fence:green')+(st<2?'Buy more land':'Back to small land'));$('cw').className='cw'+(mode?' d':'');
if(P.size&&!el.querySelector('input'))$('nm').innerHTML='<label class="sr-only" for="pl-n">What should it be?</label><input id="pl-n" placeholder="What should it be? In your own words">'+B('put',null,ic('check:green')+'Put it on the plan');else if(!P.size){$('nm').innerHTML='';$('er').textContent=''}
$('mine').innerHTML=MY.length?'<span class="s">Your ideas:</span>'+MY.map((m,i)=>B('m'+i,sel==m,ic('bulb:amber')+E(m.n))).join('')+(sel&&MY.includes(sel)?B('del',null,ic('trash:red')+'Remove'):'')+B('send',null,ic('message:blue')+'Show the builder ↗'):'';info();draw()}
el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;$('er').textContent='';if(a[0]=='l'&&a!='land'){f=+a.slice(1);sel=null;P.clear()}else if(a=='draw'){mode=mode=='p'?'':'p';sel=null}else if(a=='erase')mode=mode=='e'?'p':'e';else if(a=='clear'){P.clear();mode='p'}else if(a=='land'){st=(st+1)%3;[...P].forEach(c=>{const [x,y]=c.split(',').map(Number);if(!own(x,y))P.delete(c)});if(!st)for(let i=MY.length;i--;)if([...MY[i].c].some(c=>!own(...c.split(',').map(Number)))){st=2;$('er').textContent='One of your ideas stands on that land.';break}}
else if(a=='put'){const t=el.querySelector('input').value.trim();if(!t){$('er').textContent='Write first what it should be.';el.querySelector('input').focus();return}const m={n:t,f,c:new Set(P),i:'bulb:amber'};m.t=[LN[f],...facts(m.c,f)].map(x=>x[0].toUpperCase()+x.slice(1)).join('. ')+'.';MY.push(m);P.clear();mode='';sel=m}
else if(a=='del'){MY.splice(MY.indexOf(sel),1);sel=null}else if(a[0]=='m'){const m=MY[+a.slice(1)];sel=sel==m?null:m;f=m.f;mode='';P.clear()}
else if(a=='send'){if(window.sendPrompt)sendPrompt('[Test of the plan] '+MY.map((m,i)=>(i+1)+'. '+m.n+': '+say(m.c,m.f)+', '+m.t.charAt(0).toLowerCase()+m.t.slice(1).replace(/\.$/,'')).join(' | ')+(st?' (with '+(st==1?'one more piece':'two more pieces')+' of land)':''));return}
ui();const k=el.querySelector('[data-a="'+a+'"]');if(k)k.focus({preventScroll:true})});
const at=e=>{const r=cv.getBoundingClientRect();return [Math.floor((e.clientX-r.left)/r.width*(land()[0]+2)),Math.floor((e.clientY-r.top)/r.height*(land()[1]+1))]};
cv.addEventListener('pointerdown',e=>{const [x,y]=at(e);if(!mode)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}drag={x,y,u:x,v:y,m:mode};draw()});
cv.addEventListener('pointermove',e=>{if(!drag)return;const [x,y]=at(e);if(x!=drag.u||y!=drag.v){drag.u=x;drag.v=y;draw()}});
const up=()=>{if(!drag)return;box().forEach(c=>drag.m=='e'?P.delete(c):P.add(c));drag=null;ui()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>{drag=null;draw()});
cv.addEventListener('click',e=>{if(mode)return;const [x,y]=at(e),k=key(x,y);sel=MY.find(m=>m.f==f&&m.c.has(k))||R.find(r=>r.f==f&&cells(r).has(k))||null;ui()});
ui()};
