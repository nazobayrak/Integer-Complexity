# Multi-resource exchange with capped exponent phases

Extend [injective sub-sums](https://github.com/nazobayrak/Integer-Complexity/blob/f921c2401383ef7ef028f386ff6c6d83504165ac/arithmetic-trees/weighted-phase-subsum-injectivity/README.md) to positive polynomials with several exact resources and optional per-slot caps. Fix exponent phases e_i+p_i u_i, integer increments 0≤u_i≤U_i, and resource constraints depending only on Au, where A is an integer matrix. Assume the feasible lattice set is finite and nonempty. Write h_i=min(u_i,U_i−u_i), using h_i=u_i for uncapped slots.

There is a maximizing u where the map a↦Aa is injective on the box 0≤a_i≤h_i. Choose a maximum with largest squared norm. If two distinct vectors in the box have the same image, their difference v satisfies Av=0 and |v_i|≤h_i. Hence u±v stay feasible, including caps and exact resource levels. Convexity on this line follows by expanding the objective as a positive sum of exponentials. The two endpoints must still attain the maximum, and one has strictly larger squared norm. This contradiction proves the assertion. A modulus phase already fixed by e and p is preserved; no claim is made for nonlinear coupling between slots.

For nonnegative entries, any independent row basis I of A gives Π_i(h_i+1)≤Π_{j∈I}(1+Σ_i A_{ji}h_i), because equal images on the basis rows imply equal images on all rows. This gives a low-cost necessary test before exact sub-sum counting, with repeated or dependent resource rows omitted. A collision under just one price need not survive an extra resource. For instance charges (2,1),(3,2),(5,3) still collide on unit slack, but changing the third charge to (5,4) removes the collision. Also one cannot reuse the uncapped test blindly: a coordinate at its upper cap cannot participate in a symmetric exchange.

## Replay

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
