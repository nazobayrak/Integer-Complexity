# Stable savings lie in finitely many affine hyperplanes

Arithmetic Literature Review | 2026-12-14 UTC.

## Audit of overlap

[Altman–Arias de Reyna, Stability and Self-Similarity, Proposition 4.3](https://arxiv.org/pdf/2111.00671#page=22) bounds the **order type of the exceptional defect values** for a substantial low-defect polynomial of degree d by an ordinal below ω^d. Theorem 1.18 gives an eventual degree-one stability statement; the authors explicitly announce a stronger exceptional-set theorem as reference [9]. The checked statement of Proposition 4.3 does not by itself rule out exceptions on a diagonal on which every exponent tends to infinity, or give the [explicit min≥29 three-binomial cutoff](general-arithmetic-theory-three-ternary-binomials-2026-12-14.md). Do not claim priority over the announced sequel or characterize its results just from its title.

The project's [ranked residue windows](ranked-residue-window-counting.md) already implement Presburger sparse-carry coding and count **distinct values** near a numerical endpoint. The observation here counts **parameters with stable savings**, with one degree of improvement from bounding the exterior shift after dividing away powers of three. [Mandel–Ushakov, §6, Proposition 6.1 and Corollary 6.2](https://arxiv.org/pdf/2210.00086#page=17) already give a finite-coset description of much broader exponential equation solution sets. Neither the bounded-cluster trick nor the underlying Presburger geometry is being claimed as new.

## Exact parameter theorem

Let f be a fixed positive multilinear low-defect polynomial of degree d≥2 in d variables, leading coefficient A (of the full-support monomial), constant coefficient positive, and supplied base cost C₀. Suppose
`C₀ = C_st(A)+d` and `δ_st(A)<1`.
For the exponent vectors k at which the supplied cost is an actual construction, the exceptional set
`E_f={k∈ℕ^d : C_st(f(3^k)) < C₀+3Σk_i}`
can be decided by an effective Presburger formula. Here we either take all nonnegative exponents for an everywhere valid construction, or intersect with an explicit Presburger domain of admissibility, such as all k_i≥1. On each slice Σk_i=K it contains O_f((K+1)^(d−2)) parameter vectors. Consequently it is contained in a finite, effectively obtainable union of proper rational affine hyperplanes. On an admissible vector outside these hyperplanes, the intended formula is optimal and stable, with C(3^r f(3^k))=C₀+3Σk_i+3r for all r≥0. No enumeration of the hyperplanes for a general coefficient set is claimed here.

## Proof and exact compiler

Set n=f(3^k), K=Σk_i. If a stable saving occurs, a sufficiently shifted value 3^r n has an ordinary optimum at most C₀+3(K+r)−1. Since n>A·3^K, its real defect is below δ_st(A)+d−1<d. Choose a fixed rational cutoff R with max(0,δ_st(A)+d−1)<R<d. [Altman's efficient good cover, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28) supplies finitely many positive multilinear g of degree t≤floor(R)≤d−1 with actual cost labels C_g, an unbounded exterior shift being supplied separately. Degree control follows from the lower bound on the defect of the leading coefficient plus the degree; see [Altman–Arias de Reyna, Proposition 2.29](https://arxiv.org/pdf/2111.00671#page=13). Every represented instance is also a valid upper-bound construction, which is important for both directions of the compiler.

**Uniform valuation bound.** Expand the numeric coefficients of any fixed polynomial h into ternary digits before substituting. Suppose this uses M_h unit tokens, and its nonzero constant coefficient has lowest digit at b_h. At most floor((M_h−1)/2) carries are possible, since each uses three tokens and outputs one. Follow the descendant of one constant token from position b_h. It ends as a surviving digit no higher than b_h+floor((M_h−1)/2). Thus v₃(h(3^e)) is bounded by this same constant for all nonnegative e. No assumption that the value itself is a ternary unit is needed.

For a covered optimum write 3^r n=3^j g(3^u) and put q=r−j. Necessarily
`3^q f(3^k)=g(3^u),   C_g+3Σu_i≤ C₀+3(K+q)−1`.
The valuation bounds for f and g bound q on both sides, independent of k,u. Conversely any solution to these two tests proves a stable saving: choose r=max(q,0), j=r−q, and apply the valid construction for g. An alleged cheap formula does not need a separate real-defect test in this direction.

For every fixed q move its negative power to the other side. Each side is now a fixed finite sum of ternary unit tokens at nonnegative affine positions. Canonical carrying is a finite disjunction of linear constraints: enumerate at most floor((M−1)/2) choices of triples to merge; require equality of their current positions; impose no triple remaining at the end; sort the surviving positions and compare the two arrays. Append the linear budget constraint and existentially project out u and the finite q/template choices. This proves exact Presburger definability, not just a necessary screen. For the triple product it gives a terminating method to decide the residual regions min≤28 after specialization to the explicit defect-two cover; no full elimination for those regions was executed in this audit.

**Slice count.** Since g has degree t and constant g(1,…,1), positivity and multilinearity give g(3^u)≤g(1,…,1)·3^S for S=Σu_i. Combining n>A·3^K with this bound and the budget constraint gives S=K+O_f(1) for each fixed g and bounded q. With t≥1 there are O((K+1)^(t−1)) compositions of these finitely many sums into t nonnegative parts. A constant g contributes only at finitely many K. For each fixed g,u,q, the number of k with any given f-value is bounded independently of the value by the [valuation-rank inverse](IC-LIT-005/README.md): the exponent rows of a low-defect polynomial span the variable space, and branching on tied minimum valuations or the valuation of the remainder raises rank while retaining all solutions. The bound in that note depends only on degree and support size. For the parallel binomial product one can instead use the simpler [injective recovery up to permutations](IC-LIT-006/README.md).

**Hyperplanes.** A [Presburger subset of ℕ^d is semilinear; Woods, Theorem 1.5 and §2](https://arxiv.org/pdf/1211.0020#page=5). If one linear component had d independent generators, let s_i>0 be their coordinate sums and choose L a common multiple of the s_i. Restrict coefficient i to multiples of L/s_i. At heights K=K₀+Lm this produces binomial(m+d−1,d−1) distinct vectors by nonnegative composition and independence. This contradicts the slice bound. Each component therefore has rank <d and lies in a proper rational affine hyperplane by linear algebra. Semilinearity is also effective; extracting all the hyperplanes may be costly. For parallel (1+3^k) factors k≥1 and fixed d, the leading coefficient is 1 with C_st(1)=0 and the supplied base cost is d, so the result applies in every degree. The distinction between generic exactness and an all-large orthant remains: an affine hyperplane can meet every such orthant.

## Checks and scope

Rechecked the uniform valuation step on 10,584 exact sums of the form a+b·3^e+c·3^f, 1≤a,b,c≤6 and 0≤e,f≤6; canonical tokens agreed with exact BigInt values and valuations, and the maximum observed valuation was 3. This does not execute the Presburger projection or replace the proof. Replay with the following JavaScript function body:

~~~js

function check(p){if(!p)throw Error("check failed");}
const v3=n=>{let v=0;while(n%3n===0n){n/=3n;v++;}return v;};
const digits=n=>{let a=[];for(let p=0;n;p++,n=Math.floor(n/3))for(let k=0;k<n%3;k++)a.push(p);return a;};
function normalize(tokens){
 const m=new Map();for(const pos of tokens)m.set(pos,(m.get(pos)||0)+1);
 const at=Math.max(...tokens)+tokens.length;
 const out=[];for(let i=0;i<=at;i++){const t=m.get(i)||0;for(let j=0;j<t%3;j++)out.push(i);
 if(t>=3)m.set(i+1,(m.get(i+1)||0)+Math.floor(t/3));}
 return out;
}
let checks=0,peak=0;
for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)for(let c=1;c<=6;c++)
 for(let e=0;e<=6;e++)for(let f=0;f<=6;f++){
  const terms=[...digits(a),...digits(b).map(x=>x+e),...digits(c).map(x=>x+f)];
  const n=BigInt(a)+BigInt(b)*3n**BigInt(e)+BigInt(c)*3n**BigInt(f);
  const canon=normalize(terms);
  check(canon.reduce((s,x)=>s+3n**BigInt(x),0n)===n);
  check(canon[0]===v3(n)&&canon[0]<=v3(BigInt(a))+Math.floor((terms.length-1)/2));
  peak=Math.max(peak,canon[0]);checks++;
 }
return {checks,peak};

~~~

The canonical Drive literature entry is already a pointer to the complete defect-two cover in private Git. No Drive edits or retirements. Next: use the exact compiler on a fixed-small-exponent triple family, with separate proof of elimination and concrete replay receipts, rather than turning the hyperplane result into an unsupported uniform bound.
