# Exact conflict filtering for weighted phase allocation

The [weighted pair-exchange theorem](https://github.com/nazobayrak/Integer-Complexity/blob/e7c72e37bbae9ca255935c793fa5b170ec67eec9/arithmetic-trees/weighted-phase-pair-exchange/README.md) permits at most one high coordinate. Its proof gives a stronger simultaneous interface: for every pair i,j with period charges c_i,c_j, define a_{ij}=c_j/gcd(c_i,c_j). An allocation is in conflict if u_i≥a_{ij} and u_j≥a_{ji} for some pair. The thresholds depend on the other coordinate, not merely the slot's largest threshold. This works after fixing a compatible phase, under a single upper weighted budget, positive polynomial objective and no individual upper caps.

Choose a maximizing feasible integer allocation with maximal squared norm among the maxima. At any conflict, the two moves ±(a_{ij},−a_{ji}) are feasible, preserve total cost and preserve the named exponent phases. The objective is convex along that line because it is a nonnegative sum of exponentials. Both endpoints must therefore have the same maximum as the midpoint, and one has greater squared norm, a contradiction. This shows that one and the same maximizer has **no pair conflicts anywhere**; it is stronger than just allowing at most one coordinate above its largest pair threshold. Also this chosen maximum saturates every coordinate with the other ones fixed: increasing any coordinate if affordable cannot lower the objective and would increase squared norm. Consequently the anchor algorithm remains complete when discarding partial nonanchor tuples with conflicts, filling the anchor to the affordable limit, and discarding additional conflicts with that anchor. The proof does not imply every optimal witness is retained.

## Matched replay

Save as replay.js and run node replay.js. All 901 exact maxima from the previous cohort (including the weighted counterexample to pure vertices) match complete integer allocation. Candidate counts:

| Method | Candidate occurrences | Distinct evaluations |
|---|---:|---:|
| Exhaustive | 200,156 | 200,156 |
| Coarse anchor thresholds | 43,725 | 29,105 |
| Pair conflict filter | 18,167 | 12,274 |

The filter performs 136,229 pair comparisons and rejects 22,581 partial branches or complete anchored allocations. The smaller evaluation count is not a wall-clock claim. No extra memory budget, full integer-complexity classification, carry-interface deletion, or dyadic exclusion follows.

```js
let seed=538123;
const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0, (seed>>>8)%n);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const prod=(a,b)=>['*',a,b], sum=(a,b)=>['+',a,b];
function val(f,b){if(typeof f==='number')return b[f];if(typeof f==='bigint')return f;const a=val(f[1],b),c=val(f[2],b);return f[0]==='+'?a+c:a*c}
const arrays=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const count={cases:0,windows:0,brute:0,anchorsRaw:0,anchorsDistinct:0,screenedRaw:0,screenedDistinct:0,conflicts:0,compares:0,unweightedControl:""};
function compare(f,p,w,base,B){
 const d=w.map((x,i)=>x*p[i]),n=d.length,idx=arrays(n,i=>i);
 const bound=d.map((x,i)=>idx.filter(j=>j!==i).reduce((m,j)=>Math.max(m,d[j]/gcd(x,d[j])),1));
 const v=idx.map(i=>arrays(1+Math.floor(B/d[i]),t=>3n**BigInt(base[i]+p[i]*t)));
 const carry=Array(n).fill(0);const evalv=()=>val(f,carry.map((x,i)=>v[i][x]));
 let all=0n,best=0n,screened=0n;
 function slow(i,left){if(i===n){count.brute++;const y=evalv();if(y>all)all=y;return;}for(let j=0;j*d[i]<=left;j++){carry[i]=j;slow(i+1,left-j*d[i]);}}
 const seen=new Set();
 function fast(i,left,k){
  if(i===n){carry[k]=Math.floor(left/d[k]);count.anchorsRaw++;const K=String(carry);
   if(!seen.has(K)){seen.add(K);count.anchorsDistinct++;const y=evalv();if(y>best)best=y;}return;
  }
  if(i===k)return fast(i+1,left,k);
  for(let j=0;j<bound[i]&&j*d[i]<=left;j++){carry[i]=j;fast(i+1,left-j*d[i],k);}
 }
 slow(0,B);idx.forEach(k=>fast(0,B,k));
 const limits=d.map((x,i)=>idx.map(j=>d[j]/gcd(x,d[j])));
 const short=new Set();
 function pair(i,j){count.compares++;return carry[i]>=limits[i][j]&&carry[j]>=limits[j][i];}
 function faster(i,left,k){
  if(i===n){
   carry[k]=Math.floor(left/d[k]);
   if(idx.some(j=>j!==k&&pair(k,j))){count.conflicts++;return;}
   count.screenedRaw++;const K=String(carry);
   if(!short.has(K)){short.add(K);count.screenedDistinct++;const y=evalv();if(y>screened)screened=y;}return;
  }
  if(i===k)return faster(i+1,left,k);
  for(let j=0;j<bound[i]&&j*d[i]<=left;j++){
   carry[i]=j;
   if(idx.some(t=>t<i&&t!==k&&pair(i,t))){count.conflicts++;continue;}
   faster(i+1,left-j*d[i],k);
  }
 }
 idx.forEach(k=>faster(0,B,k));if(screened!==all)throw Error('packing mismatch');
 if(all!==best)throw Error('mismatch');
 count.windows++;return best;
}
const ctrl=prod(prod(0,0),prod(1,prod(1,1)));
if(compare(ctrl,[1,1],[2,3],[0,0],5)!==243n)throw Error('mixed vertex expected');
const anchorOnly=[val(ctrl,[9n,1n]),val(ctrl,[1n,3n])];
if(anchorOnly[0]!==81n||anchorOnly[1]!==27n)throw Error('control');
count.unweightedControl="243>81";
for(let q=0;q<180;q++){
 const n=2+rand(3), p=arrays(n,()=>1+rand(3)),w=arrays(n,()=>1+rand(4)),base=arrays(n,()=>rand(4));
 const factors=w.map((x,i)=>arrays(x,()=>i).reduce((g,j)=>prod(g,j),1n));
 let f=factors.reduce((g,x)=>rand(2)?sum(g,x):prod(g,x),1n);
 count.cases++;
 for(const B of [10,17,24,31,38])compare(f,p,w,base,B);
}
console.log(JSON.stringify(count));
```
