# S66 finite fractional two-error placement separation

Read pinned cade02b4c8ffc41561ea56336c79190544fe6a75 shared-circuits/fractional-two-error-determinant-bound/README.md (blob 614b910ab8d5521dcc7ec36224bf0da514c18d88), and combine with S66 n43-simultaneous-placement.md and separated-cuts.md. Work only on six reduced ports, unit-spaced line, single wire-product exact local restriction to rational Z. No sums, physical helper placement, or leaf-count inference.

W=[[43,43,43],[-44,-43,130],[44,-130,43]]. Use k=2 at p=5,7 (moduli 25,49). Error model Y=Z+G+L with p^B Z,p^B L integral, G entrywise multiple of p^h, B=1,h=20, ||L||_F/||Y||_F<=1/10. Exact Y is admissible. Graph relation is a subgroup; each cut has disjoint equal-size all-one rectangles, by the coset description in S66. Thus pinned determinant theorem applies to each cut with rho<=1/100. Its coefficient is bounded below by the coefficient at rho=1/100, since the positive bracket decreases with rho.

Compare grouped order x0,x1,x2,y0,y1,y2 and alternating x0,y0,x1,y1,x2,y2. Crossed-block Smith enumeration gives ranks:
p=5 grouped [25,625,625,625,25], alternating [25,625,15625,625,25].
p=7 grouped [49,2401,16807,2401,49], alternating [49,2401,117649,2401,49].
Exact grouped costs 16 log2(5),17 log2(7); exact alternating 18 log2(5),18 log2(7).

The pinned lower bound gives c_p R at each cut, c_p=(.99/21)(20-log_p sqrt(11/9)). Numerically c5=.9399181696,c7=.9404263549. Summing log2 ceil(c_p R) gives grouped/alternating lower bounds 36.768942/41.411522 at 5 and 47.339022/50.146364 at 7. Exact grouped upper bounds 37.150850 and 47.725034. These decimals are descriptive, not the strict certificate.

Exact certificate: (11/9)^5<5<=p, hence log_p sqrt(11/9)<1/10. Therefore c_p>19701/21000>938/1000. Integer rank is at least ceil(938 R/1000). For alternating at 5 the product of these lower bounds is 2909000351808 > 152587890625=5^16. At 7 the product is 1185304851280620 > 232630513987207=7^17. Taking logs proves the strict ordering of approximate infima, since grouped exact realization is feasible under the at-most budget. Conservative gaps exceed 4.25 and 2.34 bit-distance units respectively. No claim of exact approximate minima or classification of all orders. The modular precision h is distinct from the relation modulus exponent k. The theorem is used as pinned, not the general preprint approximation theorem.

## Replay (Node)
```js
const assert=require('node:assert/strict');
const W=[[43,43,43],[-44,-43,130],[44,-130,43]];
const pick=(a,k)=>k===0?[[]]:a.flatMap((v,i)=>pick(a.slice(i+1),k-1).map(z=>[v,...z]));
const det=a=>a.length===0?1:a[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
const vg=(d,p)=>{if(!d)return Infinity;let j=0;while(d%p===0){d/=p;j++;}return j;};
const set=m=>[0,1,2].filter(i=>m>>i&1);
function ps(I,J,p){let last=0,out=[];for(let d=1;d<=Math.min(I.length,J.length);d++){let v=Infinity;for(const a of pick(J,d))for(const b of pick(I,d))v=Math.min(v,vg(det(a.map(i=>b.map(j=>W[i][j]))),p));if(v===Infinity)break;out.push(v-last);last=v;}return out;}
function ranks(p,o){let m=0;return o.slice(0,-1).map(i=>{m|=1<<i;return p**[...ps(set(m&7),set(~m>>3&7),p),...ps(set(~m&7),set(m>>3&7),p)].reduce((s,a)=>s+Math.max(2-a,0),0)});}
assert(11n**5n<5n*9n**5n);
assert(19701n*1000n>938n*21000n);
for(const p of [5,7]){
 const g=ranks(p,[0,1,2,3,4,5]),a=ranks(p,[0,3,1,4,2,5]);
 assert.deepEqual(g,p===5?[25,625,625,625,25]:[49,2401,16807,2401,49]);
 assert.deepEqual(a,p===5?[25,625,15625,625,25]:[49,2401,117649,2401,49]);
 const prod=x=>x.reduce((s,r)=>s*BigInt(r),1n);
 const lower=prod(a.map(r=>Math.floor((938*r+999)/1000)));
 assert(lower>prod(g));
 console.log(p,g,a,String(lower),String(prod(g)));
}
```
Core cut enumeration and integer products executed in JS in session; replay packages those computations with assertions. Full grounded realization and all-order approximate optimization not rerun. No other repository paths edited.
