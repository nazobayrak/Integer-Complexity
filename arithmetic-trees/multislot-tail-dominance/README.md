# Reusing a shared-slot vertex shortlist across budget windows

This combines the exact fixed-phase [sparse multi-slot fold](https://github.com/nazobayrak/Integer-Complexity/blob/397ded8de275d68120fbcc7e5acaba58c2ca117c/arithmetic-trees/sparse-multislot-vertex-fold/README.md) with the principle of reusing compiled phase state across queries in the [forward shell sweep](https://github.com/nazobayrak/Integer-Complexity/blob/2981c28bc2bc226c9c42fecf5edaa73fe264e8b0/integer-complexity/two-thirds-forward-orbit-sweep/README.md). Phase, lower representatives, eligible slots, and common period must stay fixed; only the upper bound on total spare periods changes. These are shared-slot budgets, not literal-one costs.

For each eligible slot i, substitute its baseline power times a formal t at every occurrence, and fix all other slots. Let P_i(t) = Σ c_{i,d} t^d, with nonnegative integer coefficients; P_i(1) is the same baseline V for all i. Put T_i(k) = Σ_{d≥k} c_{i,d} for k≥1. Summation by parts gives

    P_i(t) − V = Σ_{k≥1} T_i(k) (t^k − t^(k−1)).

If T_i(k) ≥ T_j(k) at every k, then P_i(t) ≥ P_j(t) for every real t≥1. Delete j from the exact vertex candidate list while retaining i or an undominated slot above it. Ties between identical tails keep the lowest ID. This is more permissive than comparing all positive-degree coefficients: x²+y at baseline (1,1) admits the tail comparison but not the coefficientwise comparison. It is not necessary at discrete t and is not a rule for deleting target witnesses. For x²+5y the maximizing slot switches between t=3 and t=9, so retaining only the winning slot from a different budget is unsound. The rule uses global polynomials: a locally dominated slot can occur again outside a subtree. It does not justify dropping a carry interface coordinate or changing phase compatibility.

At any selected budget w, use t=3^(p w), where p is the common period. The fixed-phase convexity bound and attainable vertex imply that the largest retained P_i is the exact maximum at that budget. Apply this only after a phase has been identified; a matching maximum does not imply any target witness. Do not assume peak memory or bit complexity improves: explicitly materializing coefficients and comparing tails pairwise can cost more than the sparse numeric fold on a single query.

## Replay

Save the JavaScript below as replay.js and run node replay.js. The synthetic corpus has 320 phases (some slots frozen), 679 eligible vertex slots before pruning, 403 after coefficientwise pruning, and 331 after tail pruning. All 1,600 maxima across five budget windows agree with direct vertex substitution and 14,311 exhaustive allocations. Zero new target exclusions, no endpoint and no wall-clock claim.

```js
let seed=97431;
function rng(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
function poly(n,b){
 if(typeof n==='number')return [b[n]];
 if(typeof n==='bigint')return [n];
 const a=poly(n[1],b),c=poly(n[2],b);
 if(n[0]==='+')return Array.from({length:Math.max(a.length,c.length)},(_,k)=>(a[k]??0n)+(c[k]??0n));
 const out=Array(a.length+c.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<c.length;j++)out[i+j]+=a[i]*c[j];
 return out;
}
const val=(a,t)=>a.reduceRight((v,c)=>v*t+c,0n);
const mul=(a,b)=>['*',a,b], add=(a,b)=>['+',a,b];
const equal=(a,b)=>{if(a!==b)throw Error('mismatch '+a+' '+b)};
const dom=(a,b,tail)=>{
 let d=0n;
 for(let j=Math.max(a.length,b.length)-1;j>0;j--){
  d=(tail?d:0n)+(a[j]??0n)-(b[j]??0n);
  if(d<0n)return false;
 }
 return true;
};
function repr(shape,b,i){
 function visit(n){
  if(typeof n==='number')return n===i?[0n,b[n]]:[b[n]];
  if(typeof n==='bigint')return [n];
  const a=visit(n[1]),c=visit(n[2]);
  const out=Array(n[0]==='+'?Math.max(a.length,c.length):a.length+c.length-1).fill(0n);
  if(n[0]==='+'){for(let j=0;j<out.length;j++)out[j]=(a[j]??0n)+(c[j]??0n);}
  else for(let j=0;j<a.length;j++)for(let k=0;k<c.length;k++)out[j+k]+=a[j]*c[k];
  return out;
 }return visit(shape);
}
function gen(d){if(!d||rng(5)===0)return rng(5)===0?BigInt(1+rng(9)):rng(4);return [rng(3)?'*':'+',gen(d-1),gen(d-1)]}
const scalar=(s,b)=>val(poly(s,b),1n);
const crossing=add(mul(0,0),mul(5n,1));
const sharp=add(mul(0,0),mul(1n,1));
for(const [s,t,i] of [[crossing,3n,1],[crossing,9n,0],[sharp,3n,0]]){
 const p=[repr(s,[1n,1n],0),repr(s,[1n,1n],1)];
 if(!(val(p[i],t)>val(p[1-i],t)))throw Error('bad control');
}
if(!dom(repr(sharp,[1n,1n],0),repr(sharp,[1n,1n],1),true)||dom(repr(sharp,[1n,1n],0),repr(sharp,[1n,1n],1),false))throw Error('bad dominance control');
const ids=[0,1,2,3];
const counts={phases:0,slots:0,coefficientSurvivors:0,tailSurvivors:0,maxima:0,allocations:0};
function max(a){return a.reduce((x,y)=>x>y?x:y);}
for(let q=0;q<320;q++){
 const f=gen(3+q%2), b=ids.map(()=>3n**BigInt(rng(5))), p=1+q%3;
 const elig=ids.filter(i=>(q%15+1)&(1<<i));
 const rows=Object.fromEntries(elig.map(i=>[i,repr(f,b,i)]));
 const keep=tail=>elig.filter(i=>!elig.some(j=>i!==j&&dom(rows[j],rows[i],tail)&&(!dom(rows[i],rows[j],tail)||j<i)));
 const c=keep(false),s=keep(true);
 counts.phases++;counts.slots+=elig.length;counts.coefficientSurvivors+=c.length;counts.tailSurvivors+=s.length;
 for(let w=0;w<=4;w++){
  const t=3n**BigInt(p*w);
  const direct=i=>scalar(f,b.map((v,j)=>j===i?t*v:v));
  for(const i of elig)equal(direct(i),val(rows[i],t));
  const M=max(elig.map(direct));
  equal(M,max(c.map(direct)));equal(M,max(s.map(direct)));
  let ms=0n;
  function walk(k,left,bb){if(k===elig.length){counts.allocations++;const z=scalar(f,bb);if(z>ms)ms=z;return}
   const i=elig[k];for(let h=0;h<=left;h++){bb[i]=b[i]*3n**BigInt(p*h);walk(k+1,left-h,bb)}bb[i]=b[i];
  }
  walk(0,w,[...b]);equal(M,ms);counts.maxima++;
 }
}
console.log(JSON.stringify(counts));
```
