# S62 — partial tensor bridge
Source: arithmetic-trees/608-six-two-exact-spare-exponent-envelope/replay.js at 81903f0084becbf5044e8105f340c4f57fdcd419, blob 8ea83ab57870d0dcff23e9193401ef3b901bf439. Both requested OpenAI preprint URLs inaccessible; no published theorem attributed or used.

For each normalized vertex F_v=1+c_v X_v product F_w, coefficient tensor in (Q^2)^{vertices} is u0 tensor constant-descendant tensor + c_v u1 tensor product child tensors. Constants embed with u0, addition is aligned addition, disjoint multiplication is tensor product, evaluation contracts with (1,3^e_v). Structural induction proves identity. Root versus descendant flattening has rank <=2, exactly 2 for nonempty descendants and positive coefficients, since descendant product is nonconstant. Forest split between components has rank 1. These are representation invariants only.

For simultaneous residue tuple r, use basis delta_(b,r) with grade b. Multiplication maps delta_(b,r) tensor delta_(d,t) to delta_(b+d,rt) if grade <=B, else zero. Addition of independent subexpressions similarly uses r+t; shift by 1 does not change grade. Exponent leaf sums delta_(e,rho(c*3^e)) for allowed e, singleton minimum enforcing 1+c*3^e>45. Recursively multiply children and exponent leaf then shift by 1. Forest product gives nonnegative counts of assignments by grade and tuple. Proof by induction; no cancellation. Minimum occupied grade of projected residue tensor is exactly inherited min-plus recursion, provided same exponent horizon and cutoff. Joint support implies marginal support, converse false.

Executed synthetic enumeration in JS: a,b in [1,2,4,47], B=0..8, Q=1..20000, all i,j>=0 with i+j<=B and both singleton values>45. 144 cases, 2880000 target-case comparisons. First independent-pass/joint-fail example a=1,b=47,B=7,Q=8524. Complete values [3936,11644,34768,104140,11712,34648,103456,35040,103660,105024] in lexicographic exponent order. Witnesses for [27,64,125,128,243] respectively [(4,2),(4,3),(7,0),(4,3),(4,2)]; neither 864 nor 3456 matches. Budget mask for i=4..7,j=0..3 is 1_{i+j<=7}, rank 4 over Q by reversing columns to triangular unit diagonal. Thus exact budget coupling cannot be expressed as one separable product; this is not a lower bound on integer complexity.

Replay of synthetic search:
```js
const mods=[27,64,125,128,243,864,3456];let cases=0,checks=0,collision=null;
for(const a of [1,2,4,47])for(const b of [1,2,4,47])for(let B=0;B<=8;B++){
let vals=[];for(let i=0;i<=B;i++)for(let j=0;j<=B-i;j++){let x=1+a*3**i,y=1+b*3**j;if(x>45&&y>45)vals.push([x*y,i,j]);}
let sets=mods.map(m=>new Set(vals.map(v=>v[0]%m)));cases++;
for(let q=1;q<=20000;q++){checks++;if(!collision&&sets.slice(0,5).every((s,k)=>s.has(q%mods[k]))&&!sets[6].has(q%3456))collision={a,b,B,q,vals,witness:mods.map(m=>vals.find(v=>v[0]%m===q%m)||null)};}
}console.log({cases,checks,collision});
```
Limitations: direct enumeration executed, not a separate implementation of inherited readTree or tensor contraction across corpus. No matched target placement or new exclusion for 3^200-2^200. No asymptotic spectrum theorem claimed. Evaluation can merge tensors, so no integer lower bound follows without universal coverage. No other files changed by this task.
