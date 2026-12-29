/* Opens the numbers of a window: C3D (base64) is locked with ChaCha20, the key stands only in the call: GO("KEY") */
window.GO=function(k){const R=(a,n)=>a<<n|a>>>32-n,B=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),K=new Uint32Array(B(k).buffer),
blk=c=>{const s=new Uint32Array([1634760805,857760878,2036477234,1797285236,...K,c,0,0,0]),x=s.slice(),q=(a,b,c,d)=>{x[a]+=x[b];x[d]=R(x[d]^x[a],16);x[c]+=x[d];x[b]=R(x[b]^x[c],12);x[a]+=x[b];x[d]=R(x[d]^x[a],8);x[c]+=x[d];x[b]=R(x[b]^x[c],7)};
for(let i=0;i<10;i++){q(0,4,8,12);q(1,5,9,13);q(2,6,10,14);q(3,7,11,15);q(0,5,10,15);q(1,6,11,12);q(2,7,8,13);q(3,4,9,14)}for(let i=0;i<16;i++)x[i]+=s[i];return new Uint8Array(x.buffer)};
window.C3X=(u)=>{const o=new Uint8Array(u.length);for(let i=0;i<u.length;i+=64){const b=blk(i/64);for(let j=0;j<64&&i+j<u.length;j++)o[i+j]=u[i+j]^b[j]}return o};
if(k&&window.C3D===undefined&&!window.C3T){let n=0;return void(window.C3T=setInterval(()=>{if(window.C3D!==undefined){clearInterval(C3T);window.C3T=0;GO(k)}else if(++n>400){clearInterval(C3T);window.C3T=0;document.body.insertAdjacentText('beforeend','The numbers did not come. Ask me to show the window again.')}},50))}
if(window.C3D===undefined)return;let d;try{d=JSON.parse(new TextDecoder().decode(C3X(B(C3D))))}catch(e){document.body.insertAdjacentText('beforeend','The numbers did not open');return}
(function r(n){if(window[d.f]&&(!['FT','ST'].includes(d.f)||window.C3K))window[d.f](d.d);else if(n<200)setTimeout(()=>r(n+1),50);else document.getElementById(d.id).textContent='The window did not load. Ask me to show it again.'})(0)};
