# Reuse subset-sum masks while enumerating weighted phases

The [exact injectivity filter](https://github.com/nazobayrak/Integer-Complexity/blob/f921c2401383ef7ef028f386ff6c6d83504165ac/arithmetic-trees/weighted-phase-subsum-injectivity/README.md) initially reconstructs its bitset for each completed allocation. Keep an exact bitset for assigned nonanchor slots, sharing it across the anchored depth-first search. At a slot i with charge c_i, if the incoming mask is H, then its mask at increment j is the union of H shifted by k c_i for k=0,…,j. Moving from candidate j to j+1 requires just one shift of the unchanged H, not a fresh scan of the previous j shifts. If it intersects the prior union, every larger j in this loop still contains that collision, so break. The same monotone break applies to a pair conflict with an already fixed nonanchor coordinate. Filling the anchor still requires its own full exact mask extension after all other charges are fixed; a final conflict or collision rejects the allocation, not the exponent phase.

This is exact incremental computation of the same witness filter. The parser must use fixed exponent phases and positive period charges; it does not authorize skipping phase compatibility or using uncapped masks in a [capped multi-resource model](https://github.com/nazobayrak/Integer-Complexity/blob/bac3668fab677ee4160f5f93e4f9714f1451f9ef/arithmetic-trees/multi-resource-phase-injectivity/README.md).

## Matched benchmark

Save as replay.js and run node replay.js. All 901 maxima from the prior weighted cohort match scalar exhaustive search, and the incremental filter keeps the same 11,078 distinct allocations. Shifts decline from 71,456 in the per-leaf filter to 65,679 in the prefix reuse method, with 563 prefix stops. During depth-first recursion the prefix method needs at most one carried bitset per depth plus the local partial union, apart from deduplication and value tables used by both variants. Bit width is bounded by B+1; this is not a heap measurement or a runtime claim. No new frontier exclusion.

```js
function unique(c,u,s){
 let t=1n;
 for(let i=0;i<c.length;i++)if(u[i]){
  let next=t;
  for(let k=1;k<=u[i];k++){
   const z=t<<BigInt(c[i]*k);s.shifts++;
   if((z&next)!==0n)return false;
   next|=z;
  }
  t=next;
 }
 return true;
}
if(unique([2,3,5],[1,1,1],{shifts:0}))throw Error('three-way control');
let seed=538123;
const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0, (seed>>>8)%n);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const prod=(a,b)=>['*',a,b], sum=(a,b)=>['+',a,b];
function val(f,b){if(typeof f==='number')return b[f];if(typeof f==='bigint')return f;const a=val(f[1],b),c=val(f[2],b);return f[0]==='+'?a+c:a*c}
const arrays=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const count={cases:0,windows:0,brute:0,anchorsRaw:0,anchorsDistinct:0,screenedRaw:0,screenedDistinct:0,shifts:0,collisionCulls:0,injectiveDistinct:0,prefixDistinct:0,prefixShifts:0,prefixStops:0,conflicts:0,compares:0,unweightedControl:""};
function compare(f,p,w,base,B){
 const d=w.map((x,i)=>x*p[i]),n=d.length,idx=arrays(n,i=>i);
 const bound=d.map((x,i)=>idx.filter(j=>j!==i).reduce((m,j)=>Math.max(m,d[j]/gcd(x,d[j])),1));
 const v=idx.map(i=>arrays(1+Math.floor(B/d[i]),t=>3n**BigInt(base[i]+p[i]*t)));
 const carry=Array(n).fill(0);const evalv=()=>val(f,carry.map((x,i)=>v[i][x]));
 let all=0n,best=0n,screened=0n,inj=0n,prefixBest=0n;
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
   if(!short.has(K)){short.add(K);count.screenedDistinct++;const y=evalv();if(y>screened)screened=y;if(unique(d,carry,count)){count.injectiveDistinct++;if(y>inj)inj=y;}else count.collisionCulls++;}return;
  }
  if(i===k)return faster(i+1,left,k);
  for(let j=0;j<bound[i]&&j*d[i]<=left;j++){
   carry[i]=j;
   if(idx.some(t=>t<i&&t!==k&&pair(i,t))){count.conflicts++;continue;}
   faster(i+1,left-j*d[i],k);
  }
 }
 idx.forEach(k=>faster(0,B,k));
 const preSeen=new Set();
 function extend(mask,c,k){
  let result=mask;
  for(let j=1;j<=k;j++){const z=mask<<BigInt(c*j);count.prefixShifts++;if(z&result)return null;result|=z;}
  return result;
 }
 function prefix(i,left,k,mask){
  if(i===n){
   carry[k]=Math.floor(left/d[k]);
   if(idx.some(j=>j!==k&&carry[k]>=limits[k][j]&&carry[j]>=limits[j][k]))return;
   const id=String(carry);
   if(preSeen.has(id))return;
   preSeen.add(id);
   if(extend(mask,d[k],carry[k])===null)return;
   count.prefixDistinct++;const y=evalv();if(y>prefixBest)prefixBest=y;return;
  }
  if(i===k)return prefix(i+1,left,k,mask);
  let merged=mask;
  for(let j=0;j<bound[i]&&j*d[i]<=left;j++){
   carry[i]=j;
   if(idx.some(t=>t<i&&t!==k&&j>=limits[i][t]&&carry[t]>=limits[t][i]))break;
   if(j){const z=mask<<BigInt(j*d[i]);count.prefixShifts++;
     if(z&merged){count.prefixStops++;break;}merged|=z;}
   prefix(i+1,left-j*d[i],k,merged);
  }
 }
 idx.forEach(k=>prefix(0,B,k,1n));
 if(screened!==all||inj!==all||prefixBest!==all)throw Error('packing mismatch');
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
