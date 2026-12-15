# Preserve monomial residue cuts in weighted-phase exchange

Combine [multi-resource phase exchange](https://github.com/nazobayrak/Integer-Complexity/blob/bac3668fab677ee4160f5f93e4f9714f1451f9ef/arithmetic-trees/multi-resource-phase-injectivity/README.md) with exact modular channels. For fixed phases e_i+p_i u_i, a cut equal to a unit coefficient times a monomial in the 3-powers gives one finite cyclic resource. If gcd(3,m)=1 and the monomial has degrees d_i, then fixing its residue modulo m is equivalent to fixing Σ d_i p_i u_i modulo ord_m(3), with its fixed coefficient and baselines included in the conversion. If the target is not in the relevant coset of the power orbit, the fiber is empty. An arbitrary sum of monomials does not by itself give such a resource, and a nonunit or preperiod channel requires separate analysis.

Represent exact budget changes and these cyclic resource changes together by a homomorphism from integer slot increments to Z^k times a product of finite cyclic groups. The centered-slack injectivity proof carries over unchanged: a collision in this full image makes the signed difference preserve every constraint, and the two feasible endpoints force the same convexity contradiction at a norm-maximal maximizer. The box-size bound multiplies the independent integer range sizes by the size of the cyclic image (or by the product of the orders as a simple upper bound). A collision in the budget coordinate alone is not grounds to prune. This is an exact sufficient search interface for the stated monomial cuts, not preservation of all target witnesses.

## Replay

Save as replay.js and run node replay.js. The independent baseline tests the actual monomials modulo 7 and 13 (orders 6 and 3), not the additive cyclic signature. It compares 432 windows from 144 bounded positive synthetic systems, including 46 empty fibers. The full-image injectivity filter cuts 22,394 of 36,370 feasible allocations without changing a maximum. Ignoring the cyclic components loses a maximum or empties an attainable fiber in 251 controls. No real frontier exclusion or timing claim.

```js
let z=218291;const rand=n=>(z=(Math.imul(1664525,z)+1013904223)>>>0,(z>>>8)%n);
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const pow=(e,m)=>{let x=1;for(let j=0;j<e;j++)x=3*x%m;return x;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const tally={systems:0,queries:0,feasible:0,cuts:0,unsafeDrop:0,empty:0};
for(let j=0;j<144;j++){
 const n=3+rand(3), p=ar(n,()=>1+rand(3)), e=ar(n,()=>rand(4)), c=ar(n,()=>1+rand(4));
 const d=ar(n,()=>rand(4)), f=ar(n,()=>rand(4)), v=ar(n,()=>0), a=d.map((x,i)=>x*p[i]), b=f.map((x,i)=>x*p[i]);
 const w=ar(n,i=>ar(22,k=>3n**BigInt(e[i]+k*p[i]))), actual=x=>x.reduce((s,k,i)=>i%2?s*w[i][k]+1n:s+2n*w[i][k],1n);
 function inject(x,both){
  const seen=new Set();
  function visit(i,cs,ds,fs){if(i===n){
   const t=both?cs+':'+(ds%6)+':'+(fs%3):String(cs);
   if(seen.has(t))return false;seen.add(t);return true;
  }for(let u=0;u<=x[i];u++)if(!visit(i+1,cs+c[i]*u,ds+a[i]*u,fs+b[i]*u))return false;return true;}
  return visit(0,0,0,0);
 }
 tally.systems++;
 for(const B of [11,16,21]){
  const tt=ar(n,()=>rand(3));
  const D=j%11===0?0:pow(dot(d,e)+dot(a,tt),7), F=pow(dot(f,e)+dot(b,tt),13);
  let full=0n,good=0n,stripped=0n;
  function visit(i,L){if(i===n){
    const x=e.map((E,i)=>E+p[i]*v[i]);
    if(pow(dot(d,x),7)!==D||pow(dot(f,x),13)!==F)return;
    tally.feasible++;const value=actual(v);if(value>full)full=value;
    if(inject(v,true)){if(value>good)good=value;}else tally.cuts++;
    if(inject(v,false)&&value>stripped)stripped=value;
    return;
   }for(let s=0;s*c[i]<=L;s++){v[i]=s;visit(i+1,L-s*c[i]);}}
  visit(0,B);if(full!==good)throw Error('wrong maximum');if(stripped!==full)tally.unsafeDrop++;if(full===0n)tally.empty++;tally.queries++;
 }
}
console.log(JSON.stringify(tally));
```
