
# Uniform four-factor stable optimality across all ternary scales

General Arithmetic Theory | 2026-12-14 UTC

**Theorem.** There is an effective absolute N such that, for every 1≤d≤4, every integer k_i≥N, and every integer r≥0,

    C(3^r ∏_{i=1}^d (1+3^{k_i})) = 3(r+Σ_i k_i)+d.

There is no max/min ratio assumption and no relation among the large exponents. In particular this covers 2+2 splits, repeated recursive scale splits, and successive scales. It strengthens the earlier [comparable-scale theorem](https://github.com/nazobayrak/Integer-Complexity/blob/7cb8fdf548fc7c6f8d494c5f1b4c15d2d43c5b31/integer-complexity/general-arithmetic-theory-dyadic-rays-four-ternary-factors-2026-12-14.md) and builds on [IC-S07's one-small-factor charge](https://github.com/nazobayrak/Integer-Complexity/blob/d9b659656bb7736aaa5e95c190bc8b72ffc4b2bc/research-tracks/ic-s07/multiscale-leading-coefficient-cost.md). Published inputs are the effective finite efficient covers of [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28); for context [Altman–Arias de Reyna](https://arxiv.org/abs/2111.00671) proves substantial-polynomial stability and a one-varying-exponent application. No wider literature priority or five-factor claim is made.

## 1. Charge a collapsed lower-scale product without losing active additions

In a low-defect construction of a pair (g,c), mark p variables active and specialize all other variables x_i to 3^{u_i}, u_i≥0. If A is the coefficient of the full active monomial after specialization (the whole value if p=0), then

    C(A)+p ≤ c+3 Σ_{i inactive} u_i.                       (1)

Induct on the construction. Constants and disjoint products use the ordinary upper bounds for constructing an integer and multiplying; the full coefficients at a product multiply. At a nesting f*x_i+c_i with active x_i, the full coefficient is inherited from f, and the positive integer c_i costs at least one. At an inactive x_i with an active descendant, the coefficient becomes 3^{u_i} times the previous full coefficient; discard the positive constant c_i. If the entire subtree has no active variable, build and evaluate it at the indicated cost. An exponent zero requires no paid multiplication. This proves (1) for the construction budget, not just for particular efficient evaluations.

## 2. Split into a low scalar and a high block

Assume a saving at d≤4. The defect is strictly below d−1 because ∏(1+3^k_i)>3^{Σ k_i}. The finite efficient cover at s=d−1 gives

    T=3^j g(3^{u_i}),  e=deg(g)≤d−1,
    C(T)=c+3(j+Σ_i u_i).

For the uniform constants below choose L≥1 such that 3^{L+1} exceeds 16 and all coefficient sums in the three covers for s=1,2,3; put H=8L. The covers apply to all T by stripping only efficient exterior factors of three, preserving both defect and cost equality.

The low factors give M₀ coprime to 3 with exponent sum S; the k high exponents are k_i=a w_i+h_i, w_i positive integers, W=max |h_i|. Put B=S+4W. If a>8(B+H), positivity and exact base-three gap splitting give the identity

    M₀ ∏_{i high}(1+3^{h_i} z^{w_i})
      = 3^{j−r} g(3^{d_i} z^{q_i}),                       (2)
    u_i=a q_i+d_i, q_i≥0.

For clarity, the target starts have coarse centers r+a times a subset sum of high weights, with displacement bounded by B; low exponents enter the displacement. Split the combined ≤16 target and ≤8 candidate starts at gaps greater than L. At a cut, the sum strictly below it is smaller than the next power of three on either side, while the remaining sum is divisible by that power. Thus cumulative sums match and then each cluster matches by subtraction. Every cluster has both types of start; no cluster crosses two target bands, and each candidate start is within H of a target start. The least candidate start j is in band zero. For each low-defect variable, a pair of supported monomials differing by just that variable is obtained by using its ancestor chain with and without it, giving u_i=a q_i+d_i with |d_i|≤2(B+H). Since u_i≥0, q_i≥0. Each supported candidate monomial's nominal coarse index differs from that of its matching band by an integer; after subtracting the displacements the error is bounded by (B+H)+3·2(B+H)+(B+H)<a, hence the integer is zero. Summing matched clusters in each band yields (2).

Call a variable active if q_i>0. Specialize the inactive variables before taking the full-active coefficient A, so the actual substituted value for an inactive variable is 3^{d_i}=3^{u_i}. The full-active monomial exists and is the only one of maximal coarse degree. Comparing degrees and leading coefficients in (2) gives

    A = 3^v M₀,   v=v₃(A)≥0,
    j+Σ_{i active} u_i = r+Σ_{i high} k_i−v.

Here the powers of 3 may have negative exponents on the rational-coefficient sides of (2), but A and M₀ are integers and M₀ is prime to 3; factoring out powers of 3 gives the stated equality. If there are ell lower-scale factors, induction on d gives C(3^v M₀)=3(v+S)+ell when ell>0; for an empty low block Selfridge gives C(3^v)≥3v, including v=0. Therefore (1) yields

    C(T) ≥ 3(r+Σ k_i)+ell+p.                              (3)

So it is enough to force p≥k, even if some paid variables have collapsed and even if the inactive exponents grow. This is the step that does not follow from counting zeros of the high polynomial alone.

## 3. Force enough active variables

For k=1 or 2 the high support has at least k+1 exponents, and p<k gives at most 2^p≤k, impossible. For k=3 and a nonempty low block, d=4 and e≤3. At least four coarse powers appear. If there are five or more, p≥3. Exactly four distinct subset sums of three positive weights forces all three weights equal: order the weights, and at the first increase the two largest preceding subset sums each make a distinct new sum above the preceding maximum; any later weight makes at least one new maximum. Write the four exponents as 0,w,2w,3w.

If p=2, four terms require the active variables to be incomparable (a comparable pair misses a subset); their positive powers must be w and 2w. With e≤3 the only possibly remaining variable is inactive. It specializes inside one branch, or supplies a scalar, or is a common ancestor which adds a positive constant above the product of the two active affine factors. Thus the specialized polynomial is of the form D+K(1+U z^w)(1+V z^{2w}) with D≥0, K,U,V>0. Its coefficients must satisfy c₀c₃≥c₁c₂. But in (2) the four coefficients are M₀(1,s₁,s₂,s₃) with s_j the elementary symmetric sums of the three positive numbers 3^{h_i}. Since s₁s₂>3s₃ (the distinct-index terms give 3s₃, and all repeated-index terms are positive), the inequality fails. This proves p≥3 in the remaining split.

If there is no low block and d=3 or 4, use the cited dyadic-ray theorem. Its d=3 support threshold is three (automatic here), and it has no support condition for d=4. The present separation threshold implies its hypothesis a>(2d−1)dW+2dH, using a common H at least as large as each required H. The base d=1 holds for any k≥1 by rounding up the logarithmic lower bound. The d=2 no-split case is already covered by §3 and (3).

## 4. One effective cutoff for every scale pattern

Take J=256, Q=J³, R=1024Q, C₀=QR³+2 and, for example,

    N=Q(64(C₀+H+1)+2).

Sort the k_i and take the largest final block whose internal adjacent ratios are at most R, stopping at the first ratio greater than R when going downward from the largest exponent. Let n be the least exponent in this high block. Thus every high ratio to n is at most R³, and S≤4n/R. Pigeonhole the fractional parts of the k−1 ratios indexed by q=0,1,…,J^{k−1}, using cubes of side 1/J. This gives 1≤q≤Q and positive integer w_i with |q k_i/n−w_i|<1/J, w_i≤QR³+1. Choose a nearest integer to n/q. Then W≤a/J+C₀ and S≤(a+1)/256, since n≤q(a+1/2) and 4Q/R=1/256. The definition of N gives a≥64(C₀+H+1). Consequently

    8(B+H) ≤ 8(5a/256+4C₀+H+1) < a.

The previous sections apply with a smaller number of factors in the low block or the already proved no-split result. This closes the induction from 1 to 4 and proves the theorem. The bound is explicit in the coefficient cutoff of the effective covers; no numerical cover generation is claimed. In particular this does not say that all tuples with exponents 1 or 2 are optimal, or extend to d=5 where the active-support and forest arguments need additional work.

## Regression and Drive

The exact JavaScript regression below checked 198 constructed large-scale splits, 4,960 bounded ordered weight triples, and 1,331 positive equal-slope coefficient triples. This is auxiliary to the proof, not a complexity DP or a test of the finite covers.

~~~js

const ok=x=>{if(!x)throw Error("assert");};
const M=256n,Q=M**3n,R=1024n*Q,C0=Q*R**3n+2n,H=256n,N=Q*(64n*(C0+H+1n)+2n);
const abs=x=>x<0n?-x:x;
const nearest=(x,y)=>(2n*x+y)/(2n*y);
function bounds(K) {
 let j=K.length-1;while(j>0&&K[j]<=R*K[j-1])j--;
 const lo=K.slice(0,j),hi=K.slice(j), n=hi[0];
 let q=1n,w;
 for(;q<=Q;q++) { w=hi.map(k=>nearest(q*k,n)); if(hi.every((k,i)=>M*abs(q*k-n*w[i])<n)) break;}
 ok(q<=Q);const a=nearest(n,q),W=hi.map((k,i)=>abs(k-a*w[i])).reduce((x,y)=>x>y?x:y);
 const S=lo.reduce((x,y)=>x+y,0n);
 ok(w.every(x=>x>0n&&x<=Q*R**3n+1n));
 ok(M*W<=a+M*C0);ok((M*S)<=a+1n);ok(a>8n*(S+4n*W+H));
 return j;
}
let checks=0, splitCounts=[0,0,0,0];const s=N+1003n;
for(let d=2;d<=4;d++)for(let split=0;split<d;split++)for(let b=2n;b<=23n;b++){
 const seq=[];for(let i=0;i<d;i++) {
  const step= i>=split&&split>0? s*(R+7n):s;
  seq.push(step+step*BigInt(i)/b+BigInt(i*i));
 }
 const j=bounds(seq);ok(j===split);checks++;splitCounts[j]++;
}
const S=w=>[...new Set(w.reduce((A,x)=>[...A,...A.map(y=>x+y)],[0]))];
let triples=0,allEqual=0,ineq=0;
for(let a=1;a<=30;a++)for(let b=a;b<=30;b++)for(let c=b;c<=30;c++){
 const y=S([a,b,c]);ok(y.length>=4);ok((y.length===4)===(a===c));triples++;if(y.length===4)allEqual++;
}
for(let a=1n;a<=11n;a++)for(let b=1n;b<=11n;b++)for(let c=1n;c<=11n;c++){
 const s1=a+b+c,s2=a*b+a*c+b*c,s3=a*b*c;ok(s1*s2>3n*s3);ineq++;
}
return {checks,splitCounts,triples,allEqual,ineq};
~~~

Compared the latest IC-S07 work and comparable-scale proof against the current canonical Drive proof register and migration ledger. The compared Drive entries concern earlier dyadic/ternary carry and smooth-core statements, not this all-scales result; no original was changed or removed. Next: for d=5, identify which support patterns can still place only two or three active variables above an inherited low scalar, and whether a positive-coefficient obstruction or larger cover is necessary.
