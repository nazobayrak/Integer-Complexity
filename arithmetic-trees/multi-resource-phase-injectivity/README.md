# Multi-resource exchange with capped exponent phases

## Canonical centered-slack exchange theorem

Fix phases e_i+p_i u_i, integer increments 0≤u_i≤U_i (possibly uncapped), a positive polynomial in the resulting powers, and a finite nonempty feasible set defined by the box and constraints on a homomorphism A:Z^n→G to an abelian group. Put h_i=min(u_i,U_i−u_i), or h_i=u_i when uncapped.

A maximizing u of largest squared norm has a↦Aa injective on 0≤a≤h. Otherwise a collision gives nonzero v=a−b with Av=0 and |v_i|≤h_i. Both u±v stay feasible, preserving phases and resource images. The objective is convex on this line (a positive sum of exponentials), so both endpoints are maximizers. Their average squared norm exceeds that of u by ||v||², a contradiction.

For an integer matrix A with nonnegative entries, any independent row basis I gives Π_i(h_i+1)≤Π_{j∈I}(1+Σ_i A_{ji}h_i). For G=Z^k×C with C finite abelian, multiply the range bound of the nonnegative integer component by |C| (or the size of its attainable cyclic image). Equal integer basis rows imply equal full integer images. The one-row uncapped case gives Π_i(u_i+1)≤c·u+1; pair conflicts are collisions between (c_j/g)e_i and (c_i/g)e_j for g=gcd(c_i,c_j).

Charges (2,1),(3,2),(5,3) collide on unit slack; changing the third to (5,4) removes the collision. A capped coordinate at its upper bound has zero symmetric slack. Nonlinear constraints not encoded by A require separate preservation proofs; no claim that all maximizing or exact-target witnesses survive.

## Weighted phases with one budget

For compatible phases $e_i+p_i u_i$ with positive periods, remove frozen slots and let each extra period cost a positive integer $c_i$. Assume $c\cdot u\le B$ is the sole remaining constraint, with no individual caps. For a fixed expanded literal-one skeleton paying three ones per exponent step at each of $w_i$ occurrences, $c_i=3w_i p_i$. This prices only the specified skeleton.

**Corollary and algorithm.** By the theorem, one norm-maximal maximizer passes all three filters below. It also saturates each slot when the others are fixed, since an affordable increase preserves or improves the objective and increases squared norm.

1. **Anchor.** Put $a_{ij}=c_j/\gcd(c_i,c_j)$ and $t_i=\max(\{1\}\cup\{a_{ij}:j\ne i\})$. At most one coordinate can have $u_i\ge t_i$ by the pair collision above. Try each slot as anchor, enumerate $0\le u_i<t_i$ elsewhere and fill the anchor to the affordable limit. With no free slot evaluate once.
2. **Pair conflicts.** Reject a pair with $u_i\ge a_{ij}$ and $u_j\ge a_{ji}$, even before either reaches its largest threshold. Check the filled anchor too.
3. **All subset sums.** Reject any duplicate in the bounded sum map. Charges $(2,3,5)$ with $u=(1,1,1)$ pass every pair test but $2+3=5$.

Equal charges give the [pure-vertex rule](../sparse-multislot-vertex-fold/README.md). With unequal charges, $(3^x)^2(3^y)^3$ under $2x+3y\le5$ reaches 243 at $(1,1)$ while pure allocations reach at most 81.

**Prefix implementation.** For incoming bitset $H$ of attainable sums, the mask at increment $j$ is the union of $H$ shifted by $kc_i$ for $0\le k\le j$. Append one shift of the unchanged $H$ at a time. An intersection persists for larger $j$, so stop that loop. The same holds for conflicts with fixed nonanchor slots. Extend the filled anchor last. Each recursion depth carries a mask and partial union of width at most $B+1$, excluding deduplication and value tables. Under caps use the centered slack theorem above.

Run [the matched replay](../../code/weighted-phase.js) with **node code/weighted-phase.js**. It checks 180 synthetic shapes at five budgets plus the mixed optimum, comparing all maxima to exhaustive search and comparing the two injectivity filters allocation by allocation.

| Method | Occurrences | Distinct allocations | Bit shifts |
|---|---:|---:|---:|
| Exhaustive | 200,156 | 200,156 | — |
| Anchor | 43,725 | 29,105 | — |
| Pair filter | 18,167 | 12,274 | — |
| Full masks | — | 11,078 | 71,456 |
| Prefix masks | — | 11,078 | 65,679 |

The pair filter used 136,229 comparisons and rejected 22,581 branches or completed allocations. Full masks removed 1,196 more distinct allocations. Prefix masks stopped 563 loops early. These counts measure search work only.

## Capped multi-resource replay

Save as replay.js and run node replay.js. Check 192 positive synthetic shapes across 768 two-resource capped windows: 95,757 feasible allocations, 16,849 safely pruned by the centered slack condition, all maxima unchanged. Using u rather than centered slack under the caps instead loses the exact maximum in 339 of the same windows. This establishes the finite control and the scope of the structural theorem, not a wall-time gain or an integer-complexity endpoint.

```js
let s=65161;const r=n=>(s=(Math.imul(1664525,s)+1013904223)>>>0,(s>>>8)%n);
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i));
function unq(c,x){
 const set=new Set();
 function go(i,a,b){if(i===x.length){const k=a+':'+b;if(set.has(k))return false;set.add(k);return true;}
 for(let k=0;k<=x[i];k++)if(!go(i+1,a+k*c[i][0],b+k*c[i][1]))return false;
 return true;}
 return go(0,0,0);
}
if(unq([[2,1],[3,2],[5,3]],[1,1,1]))throw Error('three-slot control');
if(!unq([[2,1],[3,2],[5,4]],[1,1,1]))throw Error('extra constraint control');
const out={shapes:0,windows:0,feasible:0,cull:0,cappedUncappedDisagreements:0};
for(let j=0;j<192;j++){
 const n=3+r(3), c=A(n,()=>[1+r(3),1+r(3)]), U=A(n,()=>1+r(4));
 const bas=A(n,()=>r(3)), p=A(n,()=>1+r(2));
 const v=A(n,i=>A(U[i]+1,k=>3n**BigInt(bas[i]+p[i]*k)));
 const f=x=>x.reduce((a,k,i)=>(i+j)%2?a+v[i][k]:(a+1n)*v[i][k],1n);
 let x=A(n,()=>0);out.shapes++;
 for(const [L,M] of [[8,13],[13,8],[17,17],[23,21]]){
 let best=0n,ret=0n,wrong=0n;
 function loop(i,l,m){if(i===n){
   const y=f(x);if(y>best)best=y;out.feasible++;
   if(!unq(c,x.map((z,k)=>Math.min(z,U[k]-z))))out.cull++;
   else if(y>ret)ret=y;
   if(unq(c,x)&&y>wrong)wrong=y;return;}
  for(let k=0;k<=U[i]&&k*c[i][0]<=l&&k*c[i][1]<=m;k++){x[i]=k;loop(i+1,l-k*c[i][0],m-k*c[i][1]);}
 }
 loop(0,L,M);if(ret!==best)throw Error('maximum changed');if(wrong!==best)out.cappedUncappedDisagreements++;out.windows++;
 }
}
console.log(JSON.stringify(out));
```
