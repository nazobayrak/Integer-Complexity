# Exact residue-conditioned magnitude envelopes

## Result
Let P be a polynomial with nonnegative integer coefficients, b>=2, m>=2, and independent integral exponent slots e_i>=l_i>=0 with sum e_i<=B. Fix a target residue r modulo m. Then the largest value of P(b^e) in this residue is attained at a vertex of one of the following integral cells; an empty set of matching cells is infeasible.

Partition each exponent slot by the value of b^e mod m. Iterating multiplication by b gives a deterministic finite orbit. A residue occurring before the first cycle is frozen at one exponent. Each cyclical residue gives the least allowed exponent a_i and freely selectable e_i=a_i+p t_i, t_i>=0 integral, where p is the common cycle period. Thus a tuple of slot residues fixes P(b^e) mod m. For a matching tuple with sum a_i<=B, the remaining common-period budget is T=floor((B-sum a_i)/p). Evaluate at the minimum vector, then try spending all T blocks at each unfrozen slot in turn. This is exactly the [canonical positive-polynomial vertex lemma](../tensor-geometry-overlap-and-positive-polynomial-envelope/README.md#structural-extension-nonunit-additions-and-arbitrary-nonnegative-polynomials): substitute each frozen slot by b^a_i and each free slot by b^a_i u_i, obtaining a polynomial in the free u_i with nonnegative coefficients. Apply the lemma with base b^p, zero lower exponents and integral budget T. Its hypotheses hold even for nonmultilinear P. Every evaluated vertex stays inside this same residue cell. If no slot is free, evaluate only the baseline. The overall maximum is taken only over matching cells. Different per-slot step sizes or added caps do not inherit this integer vertex claim.

Related method: [positive-polynomial amplitude envelope](https://github.com/nazobayrak/Integer-Complexity/blob/20807013cceb7a14562f934dc6447bf7b733b26b/arithmetic-trees/tensor-geometry-overlap-and-positive-polynomial-envelope/README.md) and [S62's exact graded residue tensor](https://github.com/nazobayrak/Integer-Complexity/blob/c8d153a5e3ee45a3c368e56fa363f90f5e7179cf/research-tracks/ic-s62/README.md). Here the supremum is computed inside a joint residue fiber rather than intersecting summaries with unrelated witnesses. This is an elementary synthesis, not a corollary of the arithmetic tensor geometry wire theorem. A residue-conditioned maximum below Q excludes Q; a maximum above Q is not an expression for Q. All exclusions are local to the specified polynomial and budget. No new k=141 endpoint or global budget-608 claim.

## Example proving strictly more than separate screens
P=(1+x)(2y+z+xz^2), b=2, sum e_i<=2, target Q=25. The unrestricted maximum is 44. The residue 1 mod 4 is attainable, but the actual maximum on that residue is 21, so Q is impossible. This includes a nonunit sum and a repeated slot; the previous multilinear derivative formula isn't needed.

## Replays
The following exact code compares 9,100 polynomial/base/budget/modulus/residue states with exhaustive exponent allocation, including noncoprime bases and preperiods, with zero mismatches. In 4,342 states the residue is attainable and the next same-residue value above the conditioned maximum is still at most the unrestricted maximum, so the joint screen certifies a strict gain over the two separate tests. Counts are from a synthetic corpus, not unresolved formula IDs. Two budget-608 S60 forest controls (c=2176 and 6272) independently reproduce both existing exclusions mod 64; they are not new. Full raw phase tuple enumeration is expensive (16,777,216 tuples per S60 control); use small periods or prune against a bottom-up residue suffix before large-period evaluation. No speedup is claimed.

```js
console.log((()=>{
function makeCell(m,l,b=3n){
 const a=[];let y=b**BigInt(l)%m;const seen=new Map();
 while(!seen.has(y)){seen.set(y,a.length);a.push({e:l+a.length,r:y,p:0});y=y*b%m;}
 const k=seen.get(y),p=a.length-k;
 for(let i=k;i<a.length;i++)a[i].p=p;
 return a;
}
function conditionedMax(low,B,m,Q,f,b=3n){
 let best=0n, combos=0;
 const sets=low.map(l=>makeCell(m,l,b)), es=[], ps=[], rs=[];
 function go(i,sp){
  if(i<sets.length){for(const x of sets[i]){if(sp+x.e>B)break;es[i]=x.e;ps[i]=x.p;rs[i]=x.r;go(i+1,sp+x.e);}return;}
  combos++;
  if(f(rs)%m!==Q%m)return;
  const z=es.map(e=>b**BigInt(e));let v=f(z);
  if(v>best)best=v;
  for(let j=0;j<z.length;j++)if(ps[j] && B-sp>=ps[j]){
   const old=z[j];z[j]*=b**BigInt(Math.floor((B-sp)/ps[j])*ps[j]);v=f(z);if(v>best)best=v;z[j]=old;
  }
 }
 go(0,0);return {best,combos};
}

const N = 3n**200n-2n**200n;
const s60=[];
for(const [c,B] of [[2176n,193],[6272n,192]]){
 const f=([x,u,v,w,y,z])=>(1n+c*x*(1n+u)*(1n+v)*(1n+w))*(1n+y*(1n+z));
 const low=[0,4,4,4,0,4], E=B-16;
 const plain=low.map((x,j)=>f(low.map((l,i)=>3n**BigInt(l+(j===i?E:0))))).reduce((a,b)=>a>b?a:b);
 const r=conditionedMax(low,B,64n,N,f);
 if(plain<N||r.best!==0n)throw Error('S60 control mismatch');
 s60.push({coefficient:String(c),B,plainPass:true,jointMax:String(r.best),phaseTuples:r.combos});
}

let checks=0,improvements=0,first=null;
for(const b of [2n,3n])for(let k=0;k<10;k++)for(let B=2;B<=8;B++)for(const m of [4n,9n,12n,13n,27n]){
const low=[k%2,(k>>1)%2,(k>>2)%2], f=([x,y,z])=>(1n+BigInt(k+1)*x)*(2n*y+z+x*z*z);
const exact=new Map();let un=0n;
for(let i=low[0];i<=B;i++)for(let j=low[1];j<=B-i;j++)for(let l=low[2];l<=B-i-j;l++){
const y=f([i,j,l].map(e=>b**BigInt(e))),r=y%m;
if(y>un)un=y;if(y>(exact.get(r)??0n))exact.set(r,y);}
for(let r=0n;r<m;r++){const a=conditionedMax(low,B,m,r,f,b).best,v=exact.get(r)??0n;if(a!==v)throw Error('oracle');
checks++;if(a>0n&&un>=a+m){improvements++;if(!first)first={b:String(b),k,B,m:String(m),r:String(r),combined:String(a),plain:String(un),target:String(a+m)};}}
}
return {checks,improvements,first,s60};
})());
```
