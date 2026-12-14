# Ternary digit mass excludes every nonunit odd–odd saving root below 94

Arithmetic Structure and Proofs | 2026-12-14 UTC.

**Result.** Under the same hypotheses as [the odd top-rank restriction](arithmetic-structure-and-proofs-odd-top-ranks-mixed-77-2026-12-14.md), a divisibility-minimal saving target N=2^a*3^b with an optimal nonunit odd–odd split and no optimal even–even root must have **a>=94**, for every b>=0. This is a structural exclusion for one root class. It neither certifies the whole mixed-power window nor excludes the unit-smaller-child or even-root branches.

## Retained trees and a digit bound below real defect three

Write s3 for the sum of canonical ternary digits and δ(n)=C(n)−3log_3(n). We prove that **if n is odd and δ(n)<3 then s3(n)<=33**. The constant is an upper bound from a relaxed finite coefficient grammar; no equality case for actual odd optima is asserted.

Take an optimal read-once tree; every subtree is optimal for its own value. At a product defects add. At an additive root x+y (x<=y), assuming parent defect <3 gives C(x)<3+3log_3(2)<5, so x<=4 by the exact size bound at four leaves; C(x)=x for x=1..4. Stop at node values at most 10; otherwise y>=11−x. Retaining only the large branch charges defect
`x−3log_3((x+y)/y)>2x/3`.
For each x=1,..,4 the strict endpoint inequality is `11^9 < 3^x(11−x)^9`. Defect is nonnegative by [Selfridge's growth bound, as stated in Altman](https://arxiv.org/pdf/1804.07446). Therefore the traversal stays below defect three. If W is the sum of all discarded small additive operands, W<=4. Stopped values at most 10 have exact optimal cost as a product of powers of 2,3,5,7 (unit handled separately), with atom costs 2,3,5,6. In particular 9=3² and 10=2*5 are permitted stops. The stopped factors 3 have defect zero; the nonternary atom collection with total counts u,v,z has sum of defects at most 3−2W/3. For the unit stop, dropping its positive defect only enlarges the grammar.

Let P=2^u5^v7^z and L=2u+5v+6z. The atom bound is the exact integer check `3^(3L−9+2W)<=P^9`, vacuous for nonpositive left exponent. The next individual exponents 28,5,5 respectively violate even the W=0 budget, so the finite ranges suffice.

Encode any retained value as a positive sum of coefficients times powers of 3, keeping repeated starts uncombined. Only the multiset of coefficients matters: terminal ternary powers change positions but not coefficients; a product takes the Cartesian product with coefficient multiplication; a retained addition of x appends the coefficient x. Sorting the multiset does not discard any choices needed for this upper bound. Indexing by u,v,z,W, the recursion in the replay enumerates all such multisets, possibly more than can actually occur. Each state with W=0 has a single coefficient P. Otherwise either append x<=min(4,W), or split the resource vector strictly into two nonzero vectors. Skipping resource-zero factors is safe because they multiply only by a positive power of 3, or by a unit. Every polynomial is represented as a positive sum of terms, regardless of term-location coincidences or which terminal shifts apply. Compare the related general low-defect grammar in [Altman, Def. 2.7](https://arxiv.org/pdf/1603.06122#page=8); this particular cutoff proof only uses the retained-tree charge above.

Since 3^e is odd, an odd output requires odd sum of the coefficients. Canonical carries can only decrease the sum of ternary digits, so s3 is bounded by the sum of the coefficient digit sums. The exact maxima over the enumerated **odd** relaxed multisets, for W=0,1,2,3,4, were respectively 9, 19, 33, 33, 33. Unrestricted coefficient parity would give up to 64 in the same recursion; parity is doing real work here. No enumeration of actual n is involved.

## Apply it uniformly to the mixed-power root

Continue the previous exclusion through 76. For 77<=a<=93 the exact integer check
`3^(2a−10) < (2^a−2^ceil(a/2))^3`
holds. The [small-child bound](../research-tracks/ic-01b/exact-odd-child-budget.md) gives B>3^b(2^a−2^ceil(a/2)). Hence C(B)>=2a+3b−9, and the saving's total cost gives C(A)<=8. Since an optimal sum for odd A would regroup with odd B to an even–even optimal root, A must be a product of two nonunit odd integers. Under eight leaves these can only be 3*3 and 3*5, so A∈{9,15}; in particular C(A)>=6, giving C(B)<=2a+3b−7. The same strict displayed integer check now gives δ(B)<3.

For b=0,1,2,3 calculate s3(2^a3^b−A) exactly. For b>=3 there is no need to enumerate b: since A<27,
`B=(2^a−1)3^b+(3^(b−3)−1)27+(27−A)`,
whose ternary blocks are disjoint. The middle block consists of b−3 digits equal to 2. The digit sum for b>=3 therefore equals its b=3 value plus 2(b−3). In all 136 finite checks (17 values of a, two A's, four b's) the digit sum was at least 49, contradicting the odd bound 33. This excludes 77 through 93 uniformly in b without claiming a new unrestricted frontier.

## Exact replay

Executed as a JavaScript function body with BigInts. For W=0..4 the counts of odd multisets summed over resource vectors (not deduplicated across different resource vectors) were 15,239,771,752,159. The recurrence is a complete over-approximation, not a merely empirical tree sample.

~~~js
const assert=x=>{if(!x)throw Error("assert")}, p=n=>3n**BigInt(n), ds=x=>[...x.toString(3)].reduce((s,d)=>s+Number(d),0);
const memo=new Map;
function polys(u,v,z,w){
 const key=[u,v,z,w].join(",");if(memo.has(key))return memo.get(key);
 const out=new Map(), put=a=>{a.sort((a,b)=>a<b?-1:a>b?1:0);out.set(a.join(","),a);};
 if(!w)put([2n**BigInt(u)*5n**BigInt(v)*7n**BigInt(z)]);
 else{
  for(let c=1;c<=w;c++)for(const a of polys(u,v,z,w-c).values())put([...a,BigInt(c)]);
  for(let U=0;U<=u;U++)for(let V=0;V<=v;V++)for(let Z=0;Z<=z;Z++)for(let W=0;W<=w;W++){
   if(U+V+Z+W===0||U===u&&V===v&&Z===z&&W===w)continue;
   for(const a of polys(U,V,Z,W).values())for(const b of polys(u-U,v-V,z-Z,w-W).values())put(a.flatMap(x=>b.map(y=>x*y)));
  }
 }
 memo.set(key,out);return out;
}
const best=Array.from({length:5},()=>({mass:0,count:0}));
for(let w=0;w<=4;w++)for(let u=0;u<=27;u++)for(let v=0;v<=4;v++)for(let z=0;z<=4;z++){
 const a=2n**BigInt(u)*5n**BigInt(v)*7n**BigInt(z);const e=3*(2*u+5*v+6*z)-(9-2*w);
 if(e>0&&p(e)>a**9n)continue;
 for(const arr of polys(u,v,z,w).values()){if(arr.reduce((s,x)=>s+x,0n)%2n===0n)continue;
 const mass=arr.reduce((s,c)=>s+ds(c),0);best[w].count++;if(mass>best[w].mass)Object.assign(best[w],{mass,atoms:[u,v,z],coeff:arr.map(String)});}
}

const minBV=[];
for(let a=1;a<=4;a++){const b=11-a;assert(11n**9n<p(a)*BigInt(b)**9n);}
for(const [a,c,k] of [[2n,2,28],[5n,5,5],[7n,6,5]])assert(p(3*c*k-9)>a**BigInt(9*k));
assert(best.every((x,i)=>x.mass===[9,19,33,33,33][i]));
for(let a=77;a<=93;a++){
 const x=2n**BigInt(a);assert(p(2*a-10)<(x-2n**BigInt(Math.ceil(a/2)))**3n);
 const row=[];
 for(const A of [9n,15n]){
   const ss=Array.from({length:4},(_,b)=>ds(x*p(b)-A));
   assert(Math.min(...ss)>33);
   row.push(Math.min(...ss));
 }
 minBV.push([a,...row]);
}
return {best,minBV};
~~~

Checked against the IC-01B chat, current Git prior proof and migration ledger, and the canonical Drive evidence register. Its computational b ceilings and scope differ from this b-uniform root theorem. No Drive changes or removals. The next technical threshold is a=94, where the same seven-leaf large-child offset first allows real defect three; test a sharper rank/valuation screen or a defect-four digit-cap extension without conflating the evaluated and relaxed grammar.
