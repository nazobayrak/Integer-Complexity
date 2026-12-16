# Prime-adic output distributions, local zeta functions, and structural tail exponents

2026-12-15. General independently variable arithmetic trees with + and * only; no costs, fixed menus or targets. Follows d48670fced9e2c71c975201398714794da41465d (structural reconstruction and local multiplicity) and 5f0d7aba3e2b3fee3adccd6eebe0b174a2e5bb82 (perturbation). Haar random input is a model of independently uniform finite residues, not a claim about a specific deterministic labeling or bounded real integers. No literature-wide novelty claim.

## 1. Haar mixture theorem

Let U be Haar-uniform on Z_p, and G=v_p(U), so P(G=j)=(1-1/p)p^(-j), j>=0. Independent Haar leaf values are assigned. At every subtree F, its output law is p^K U with K a nonnegative integer random depth independent of U. The following are distributional recurrences, with all child random variables and fresh G independent:
- leaf: K=0;
- addition: K=min(K_L,K_R);
- multiplication: K=K_L+K_R+G.

Proof: condition on child depths. The sum of independent uniforms on nested additive subgroups is uniform on the larger subgroup (translation invariance). The product of two Haar uniforms, conditional on the valuation of one, is uniform on the subgroup with that valuation: multiplication by its unit part preserves Haar measure. Scaling by the two depths completes induction. None of these distributions has an atom at the integer 0; K and G are finite almost surely. The output valuation is K+G in law. The depth law is uniquely determined by the valuation distribution: if Z(t)=E[t^V], then E[t^K]=(1-t/p)Z(t)/(1-1/p). Thus K is an identifiable mixture parameter, not a deterministic property of a given assignment.

## 2. Local conditional distribution

Fix a residue point a in F_p^n and sample independent Haar lifts a_i+pZ_p. Evaluate every subtree residue r modulo p. Each nonzero-residue output is uniform on r+pZ_p, while each zero-residue output is p^K U with K>=1, and K follows:
- zero leaf: K=1;
- addition yielding zero from nonzero residues (opposite residues): K=1;
- addition of two zero-residue children: K=min(K_L,K_R);
- multiplication of a zero-residue and nonzero-residue child: K=K_zero;
- multiplication of two zero-residue children: K=K_L+K_R+G.
A nonzero output has valuation 0 deterministically.

Proof of the nonzero law: by the previous multiplicity theorem every nonzero-valued subtree has a first partial derivative nonzero mod p. Because each variable occurs once the polynomial is affine in that variable; fixing the others to arbitrary lifts of the prescribed residues leaves its coefficient a p-adic unit. The affine image of a uniform leaf coset is the entire prescribed output coset with Haar measure. For cancellation of two nonzero output cosets their independent sum is uniform on pZ_p. The other zero cases follow the centered-ball proof, since multiplication by an independent unit preserves a centered uniform ball. Children are independent because their leaf sets are disjoint.

The least possible value in the support of K is the formal multiplicity m from the previous theorem: the leaf, cancellation, minimum and addition recurrences agree (G has positive probability at zero). Consequently the local distribution refines the previously proved divisibility floor.

## 3. Exact truncated laws and rationality

Let Z(t)=E[t^V] for a global or conditional subtree. For a centered mixture with depth generating function D(t), Z(t)=(1-1/p)D(t)/(1-t/p). For a nonzero conditional subtree Z=1. At multiplication the valuation generating functions multiply (independent children). At centered addition the depth tail is the product of child depth tails: P(K>=j)=P(K_L>=j)P(K_R>=j). The same rules hold for all depths and valuations capped at Q, with all sums clipped at Q. A capped G has exact probabilities (p-1)/p^(j+1) at j<Q and p^(-Q) at Q. Thus the exact finite distribution can be computed with O(n Q^2) arithmetic operations by direct array convolution (not a bit-complexity claim); no enumeration of residue vectors is needed. Min can also use tail products in O(Q). Conditional laws require only a single residue point and subtree residue evaluations.

In fact Z(t) and D(t) are rational functions over Q, and their only possible finite poles belong to {p^j:j positive integer}. Proof by induction: delta distributions have polynomial generating functions; the geometric law has only pole p; sums of independent depths multiply generating functions. A rational generating function with these poles has coefficients, apart from a finitely supported sequence, that are finite sums of polynomials in j times p^(-s j), s positive integer, by partial fractions. Taking the tail of such a sequence preserves this form (geometrically weighted polynomial sums converge and have the same rate); multiplying tails adds the exponents s; taking successive differences to recover point masses preserves the form. These are the operations at minima. This proves rationality and the pole restriction; cancellations may remove poles, and no claim that every possible pole is realized is made.

## 4. Structural asymptotic theorem

Define r globally by leaf r=1, addition r=1, multiplication r=r_L+r_R. Equivalently flatten the root multiplication chain: r is the number of maximal top factors that are leaves or addition-rooted subtrees. Locally at residue a set r=0 for every nonzero subtree, r=1 for every zero leaf or zero addition-rooted subtree, and add r_L+r_R at zero product nodes. Equivalently r counts exactly the factors vanishing mod p in that same maximal top factorization.

For any global subtree, or local subtree with zero residue, there is a constant C>0 such that
P(V=q) ~ C q^(r-1) p^(-q) as q -> infinity.
Likewise P(V>=q) ~ C/(1-1/p) q^(r-1) p^(-q).
In particular the pole at t=p has order exactly r, and every other possible pole has strictly greater modulus. For a local nonzero output r=0 and Z=1 instead.

### Canonical pole and minimum calculus

For a rational probability generating function with poles only at p^j, a smallest pole p^s of order d is equivalent to point masses asymptotic to C q^(d−1)p^(−sq), C>0, by partial fractions. The tail has the same form with constant C/(1−p^(−s)), by geometric summation. Conversely differencing such a tail multiplies its constant by 1−p^(−s). For independent depths with smallest poles p^(s_i) of orders d_i, the minimum has smallest pole p^(Σs_i) of order 1+Σ(d_i−1): multiply tails, difference, and apply rationality from §3. Bounded depths instead make the minimum bounded. Products of generating functions multiply leading pole coefficients and add orders at a common smallest pole.

Apply this calculus inductively. A Haar leaf or fixed zero ball has a simple pole at p. At a centered addition, the child depths have tails O((q+1)^(r_i−1)p^(−q)) since V=K+G; their minimum has tail O((q+1)^(r_L+r_R−2)p^(−2q)), so E[p^K]<∞. Thus D is analytic at p and Z=(1−1/p)D/(1−t/p) has a simple pole there with point-mass constant (1−1/p)E[p^K]>0. Opposite nonzero cosets likewise give a fixed zero ball. At a product, multiply valuation generating functions; nonzero local factors have Z=1. The pole orders add, and if both factors have constants C_i and orders r_i>0 the new point-mass constant is C_L C_R (r_L−1)!(r_R−1)!/(r_L+r_R−1)!, by multiplying leading coefficients in (1−t/p)^(-r_i). This proves all claimed asymptotics, including the tail, without a separate convolution limit. The order r does not determine C or the full law.

## 5. Equal algebraic multiplicity, distinct statistical singularity

At the all-zero residue point compare T=(a+b)(c+d) with S=ab+cd, both four independent leaves. Both have multiplicity m=2, but r_T=2, r_S=1. In T the factors are independent uniform pZ_p, so V_T=2+G_1+G_2. In S each product has K=2+G, so K_S=2+min(G_1,G_2); the minimum has tail p^(-2j). For q>=2 exact point masses are
P(V_T=q)=(q-1)(1-1/p)^2 p^(-(q-2)),
P(V_S=q)=(1-1/p^2)p^(-(q-2))(1-p^(-(q-1))).
Both vanish for q<2. Therefore their equal algebraic multiplicity does not imply equal high-valuation asymptotics. Their ratio tends to infinity linearly in q. The distinction is structural: multiplication retains independent vanishing factors while addition resets the leading pole order to one.

## 6. Exact replay

The following executed Node replay exhausts every ordered binary tree with n<=4 for p=2,Q=3 and p=3,Q=2, and n<=3 for p=5,Q=2, all operation assignments and all residues modulo p^Q. It compares exact integer counts with rational mixture weights by cross multiplication, both conditional on each mod-p residue point and globally. Results: 113 configurations, 5246 local balls, 562790 evaluations, 16452 local checks, 390 global checks, zero mismatches. The proof of rationality and asymptotics is independent of finite tests.

```js
function trees(a,b){if(b-a===1)return [{i:a}];let out=[];for(let k=a+1;k<b;k++)for(const l of trees(a,k))for(const r of trees(k,b))for(const op of ['+','*'])out.push({op,l,r});return out}
function ev(t,x){if(t.i!==undefined)return x[t.i];let a=ev(t.l,x),b=ev(t.r,x);return t.op==='+'?a+b:a*b}
function vp(n,p,Q){let j=0;while(j<Q&&n%p===0){n/=p;j++}return j}
function grid(n,b,fn){let x=Array(n).fill(0);function rec(i){if(i===n){fn(x);return}for(let j=0;j<b;j++){x[i]=j;rec(i+1)}}rec(0)}
const arr=(Q)=>Array(Q+1).fill(0n);
function delta(Q,k){let w=arr(Q);w[k]=1n;return {w,e:0}}
function geom(p,Q){let w=arr(Q),b=BigInt(p);for(let j=0;j<Q;j++)w[j]=(b-1n)*b**BigInt(Q-j-1);w[Q]=1n;return {w,e:Q}}
function mix(A,B,Q,f){let w=arr(Q);for(let i=0;i<=Q;i++)for(let j=0;j<=Q;j++)w[f(i,j)]+=A.w[i]*B.w[j];return {w,e:A.e+B.e}}
function law(t,a,p,Q){if(t.i!==undefined){let r=a===null?0:a[t.i];return {r,d:delta(Q,a===null?0:1)}}let L=law(t.l,a,p,Q),R=law(t.r,a,p,Q),r=(t.op==='+'?L.r+R.r:L.r*R.r)%p;if(r)return {r,d:null};if(t.op==='+'){if(L.r||R.r)return {r,d:delta(Q,1)};return {r,d:mix(L.d,R.d,Q,Math.min)}}if(L.r||R.r)return {r,d:L.r?R.d:L.d};return {r,d:mix(mix(L.d,R.d,Q,(i,j)=>Math.min(Q,i+j)),geom(p,Q),Q,(i,j)=>Math.min(Q,i+j))}}
function dist(t,a,p,Q){let L=law(t,a,p,Q);return L.r?delta(Q,0):mix(L.d,geom(p,Q),Q,(i,j)=>Math.min(Q,i+j))}
let configs=0,balls=0,evals=0,checks=0,globalChecks=0;
for(let [p,Q,N] of [[2,3,4],[3,2,4],[5,2,3]])for(let n=1;n<=N;n++)for(let t of trees(0,n)){
 let B=p**Q,base=BigInt(p),key=x=>x.reduce((s,v)=>s*p+v%p,0),H=Array.from({length:p**n},()=>arr(Q)),G=arr(Q);
 grid(n,B,x=>{let v=vp(ev(t,x),p,Q);H[key(x)][v]++;G[v]++;evals++});
 grid(n,p,a=>{let D=dist(t,a,p,Q),h=H[key(a)];for(let j=0;j<=Q;j++){if(h[j]*base**BigInt(D.e)!==D.w[j]*base**BigInt((Q-1)*n))throw Error("local");checks++}balls++});
 let D=dist(t,null,p,Q);for(let j=0;j<=Q;j++){if(G[j]*base**BigInt(D.e)!==D.w[j]*base**BigInt(Q*n))throw Error("global");globalChecks++}configs++;
}
console.log({configs,balls,evals,checks,globalChecks});
```

## Next questions
- Derive a full recursive singular-stratum generating function counting (m,r) jointly over residue points; connect r to connected components of the complement of the interaction cograph and m to local active-support complexes.
- Characterize whether global local zeta laws across all primes distinguish reduced unlabeled trees, or identify exact collision families. Full divisibility oracle reconstructs, but distribution discards coordinate information.
- Multiple primes are independent under uniform CRT input; shared deterministic leaf constraints or restricted alphabets break that assumption. Repeated variables and signed coefficients also require separate treatment.
