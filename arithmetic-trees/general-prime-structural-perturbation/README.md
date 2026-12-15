# Prime-adic perturbation profiles of arbitrary arithmetic trees

2026-12-15. General tree structure and prime divisibility, not a fixed-menu or cost problem. Motivated by S59 local tied valuation and absolute residue state (c2dd0b8ca19d1fc27d4ebcf11a00a1ef6011e16b), and by the expansion viewpoint of 15e1e7d234dc7218af83ca8e71c6fbb2a260f745. The latter concerns a specialized application; here we impose no target, leaf alphabet, cost, or operation-count constraint.

## Model and structural coefficient theorem

Let T be any finite rooted binary +/* tree with independent variables indexed by leaf occurrences (even if numerical labels agree). Fix positive labels x_i, a prime p, and an integer h>=0. Write F_T(x+p^h z)=sum_S b_S prod_{i in S} z_i. All coefficients are nonnegative integers and the polynomial is multilinear by disjoint variable sets at every branch. Empty coefficient b_empty=F_T(x).

For nonempty S, take the subtree of ancestors of S, including the root. Call a vertex active if it has a descendant in S. Then b_S is zero exactly when some active addition has both children active. Otherwise
b_S=p^(h|S|) product_{W} F_W(x),
where W ranges over the inactive children of active multiplication vertices. At an active sum only the active child contributes. At a multiplication with one active child the other contributes its constant value; with two active children their coefficients multiply. At an active leaf the coefficient is p^h. Induction proves the formula; positivity ensures that no other zero coefficients occur.

Thus the valuation of a nonzero coefficient is h|S| plus the sum of valuations on the inactive multiplicative sibling subtrees. In particular the coefficient for a single leaf is p^h times the product of sibling values at the multiplication vertices along its root path; additive ancestors impose no factor. This is the exact structural transmission law for one independent leaf perturbation.

## Minimum attainable prime valuation with a limited number of changed leaves

Define A_T(j)=min_{|S|=j} v_p(b_S), with v_p(0)=infinity and min empty=infinity. For an arbitrary nonnegative integer s<=n,
R_T(s,h)=min {v_p(F_T(x+p^h z)) : z in Z_{>=0}^n, |supp z|<=s}.
Theorem: R_T(s,h)=min_{0<=j<=s} A_T(j); an optimizer always exists with every z_i in {0,1}.

Proof: each surviving monomial at a point supported on at most s leaves has degree <=s, hence all values have valuation at least m=min_{j<=s} A_T(j). Conversely choose S of size <=s with v_p(b_S)=m. Boolean finite differences give
b_S=sum_{U subset S} (-1)^(|S|-|U|) F_T(x+p^h 1_U).
If every term had valuation >m, the coefficient would too. Therefore some U attains valuation m. This argument works for every prime including 2; there is no assumption of generic labels. The minimum is finite since the unperturbed positive output is allowed. More generally the gcd of all these Boolean evaluations has p-adic valuation m, and equals the gcd of all degree<=s coefficients as integers, by the same triangular identities.

## Recurrence directly on tree shape

At each node V also evaluate its unperturbed integer y_V. For a leaf i, A(0)=v_p(x_i), A(1)=h. At a sum with children L,R, A(0)=v_p(y_L+y_R) (actual cancellation), and A(j)=min(A_L(j),A_R(j)) for j>=1 because nonconstant monomials use disjoint leaf variables. At multiplication A(j)=min_{a+b=j}(A_L(a)+A_R(b)) for all j>=0, since every monomial decomposes uniquely into disjoint child monomials. Missing indices are infinity. This is an exact min-plus convolution over degree at multiplication. Root resilience is the prefix minimum of the profile. The minimum number of changed leaves capable of destroying p^q divisibility is the smallest j with A_T(j)<q, or impossible if none exists. If j=0 the unperturbed output already fails; if finite and positive, no smaller support works, and the Boolean witness actually has support j. This measures fragility of an existing divisor, not the maximum achievable valuation or distribution.

Example p=5,h=1, T=(2+23)*(3+22)=625. Each additive factor has valuation 2. Root profile is (4,3,2,infinity,infinity). With zero changes root valuation is 4; one leaf increment by 5 gives 30*25=750, valuation 3; two increments in different factors give 30*30=900, valuation 2. Any number of such changes preserves divisibility by 25, since each sum remains divisible by 5. Thus two disjoint multiplicative branches produce an exact redundancy phenomenon. This is not tied to a chosen prime or particular labels.

## Exact replay

The following executed deterministic check compares the recursion with exhaustive Boolean evaluation for every support bound on 400 generated trees of sizes 1..8, primes 2,3,5,7, and h=0,1,2. Output: cases=4800, checks=26400, evals=306000, zero mismatches. Finite verification is not the proof.

```js
let seed=23941;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
const vp=(x,p)=>{if(!x)return Infinity;let e=0;while(x%p===0n){x/=p;e++}return e};
function tree(ids){if(ids.length===1)return {i:ids[0]};let k=1+rnd(ids.length-1);return {op:rnd(2)?'+':'*',l:tree(ids.slice(0,k)),r:tree(ids.slice(k))}}
function ev(t,x){if(t.i!==undefined)return x[t.i];let a=ev(t.l,x),b=ev(t.r,x);return t.op==='+'?a+b:a*b}
function profile(t,x,p,h){if(t.i!==undefined)return {v:x[t.i],a:[vp(x[t.i],p),h]};let l=profile(t.l,x,p,h),r=profile(t.r,x,p,h),v=t.op==='+'?l.v+r.v:l.v*r.v,a=Array(l.a.length+r.a.length-1).fill(Infinity);a[0]=vp(v,p);if(t.op==='+'){for(let j=1;j<a.length;j++)a[j]=Math.min(l.a[j]??Infinity,r.a[j]??Infinity)}else for(let i=0;i<l.a.length;i++)for(let j=0;j<r.a.length;j++)a[i+j]=Math.min(a[i+j],l.a[i]+r.a[j]);return {v,a}}
let cases=0,checks=0,evals=0;for(let n=1;n<=8;n++)for(let trial=0;trial<50;trial++){let t=tree(Array.from({length:n},(_,i)=>i)),x=Array.from({length:n},()=>BigInt(1+rnd(40)));for(let p of [2n,3n,5n,7n])for(let h=0;h<=2;h++){let step=p**BigInt(h),a=profile(t,x,p,h).a,ex=Array(n+1).fill(Infinity);for(let m=0;m<2**n;m++){let k=0;let y=x.map((v,i)=>{if(m>>i&1){k++;return v+step}return v});ex[k]=Math.min(ex[k],vp(ev(t,y),p));evals++}let l=Infinity,r=Infinity;for(let j=0;j<=n;j++){l=Math.min(l,a[j]);r=Math.min(r,ex[j]);if(l!==r)throw Error("mismatch");checks++}cases++}}
console.log({cases,checks,evals});
```

## Open structural directions

1. Classify prime-divisor resilience profiles under reassociation and mixed rotations; characterize the information recoverable about tree topology from the family of profiles over labels and primes.
2. Relate active leaf subsets to minimal prime-divisor breaking sets and their combinatorics; derive asymptotic and sharp structural bounds independent of particular numerical outputs.
3. Study the distribution (not merely minimum) of valuations under p-adic perturbation and the singular strata where several derivatives vanish. CRT separates independently selectable local residues, but common support constraints can couple different primes; no independence under a shared support bound is asserted.

No novelty claim against the broader literature. No sharing or tied leaf variables in the theorem; the independent-leaf assumption is essential to the coefficient formula and multilinearity. No cost optimization or target-specific certificates.
