/* node shop_test.js: every town, 200 days */
const s=require('./shop.js'),bad=[];
for(const t in s.TOWN){let last='';for(let d=60;d<260;d++){const D={t,day:d,job:'Archer',lv:41,aw:0},r=s.shop(D),q=s.shop(D);if(JSON.stringify(r)!=JSON.stringify(q))bad.push('not the same twice '+t+d);
if(new Set(r.out.map(o=>o.place+o.b)).size!=r.out.length)bad.push('twice on one shelf '+t+d);
s.rows(D,r.out).forEach((w,i)=>{const o=r.out[i];if(!w[0]||!(w[1]>0)||!(w[2]>0)||w[4]==null||/undefined|NaN/.test(JSON.stringify(w)))bad.push('row '+t+d+JSON.stringify(w));if(Math.abs(o.p/(o.sl?1:o.x.p)-1)>.5&&!o.sl&&o.x.p>9&&!/Fresh Fish|Royal Jelly/.test(o.b))bad.push('price '+t+d+o.b+o.p)});
const h=r.out.find(o=>o.b=='Resin');if(h&&d<r.cart-1){const a=s.shop({...D,got:{Resin:[[d,h.n]]}}).out.find(o=>o.b=='Resin');if(a)bad.push('bought and still there '+t+d);const b=s.shop({...D,day:r.cart-1,got:{Resin:[[d,h.n]]}}).out.find(o=>o.b=='Resin');if(b)bad.push('back before the cart '+t+d)}}}
console.log(bad.length?bad.slice(0,20).join('\n'):'ALL OK: shops');process.exit(bad.length?1:0);
