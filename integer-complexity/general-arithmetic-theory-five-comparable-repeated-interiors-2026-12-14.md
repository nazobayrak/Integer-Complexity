# Five comparable ternary factors with repeated interior weights

General Arithmetic Theory, 2026-12-14 UTC.

**Theorem.** Let w=(w_1,...,w_5) be positive integer weights, and let S be their distinct subset sums. Suppose |S|≥10 and every member of S other than 0 and W=Σw_i has at least two representing subsets. Let k_i=a w_i+h_i≥1 for positive integer a and integer offsets h_i; set B=Σ|h_i|. Choose an efficient finite strict-defect-4 cover, let L≥1 have 3^(L+1) greater than 32 and the coefficient sum of every cover polynomial, and put H=48L. If a>10(B+H), then for every integer r≥0,
 
    C(3^r ∏(1+3^k_i)) = 3(r+Σk_i)+5.

In particular this is stable optimality on the comparable fixed ray (1,1,2,3,4) for all bounded offsets once a is large enough. It generalizes the [IC-S20 twelve-point pair-forest obstruction](https://github.com/nazobayrak/Integer-Complexity/blob/29bbbbf8068874388a8bed4e010c51a1cfc500cf/research-tracks/ic-s20/comparable-pair-forest.md) to all four-variable forests and supports as small as ten under the stated multiplicity condition.

## Cover and band reduction

The standard construction supplies the upper bound (omit 3^r when r=0). A saving has defect strictly below 4 because the target is strictly greater than 3^(r+Σk_i). As in the [pinned band lift](https://github.com/nazobayrak/Integer-Complexity/blob/33c2f8b86287e0a5f1d99e9ce6afb59d2b1b0e3f/integer-complexity/general-arithmetic-theory-three-active-band-transfer-2026-12-14.md), use [Altman's efficient finite covers, Theorem 4.9](https://arxiv.org/abs/1603.06122) to represent the target as 3^j g(3^u_i), with integer nonnegative j,u_i and low-defect polynomial of degree e≤4. The band lift uses no lower-product complexity assumption to obtain the polynomial identity: take the lower product to be 1 (there are five high factors), and B=Σ|h_i|. More explicitly, the 32 target starts and at most 16 candidate starts form clusters by cutting at gaps >L. Both sums below any cut are less than the next power of three because each coefficient sum is <3^(L+1); congruence modulo that power makes the lower sums equal. Hence each cluster matches and contains starts of both types. Spans ≤H cannot bridge the target centers r+aσ, separated by at least a−2B. Every candidate start is within B+H of its matched center. The lowest candidate start j is assigned to band zero. The difference of two supported monomial starts differing only in variable i gives u_i=a q_i+d_i with |d_i|≤2(B+H) and integer q_i≥0; such monomials exist by the low-defect operations (retain the introduction pair through later products and extensions). The band of each candidate monomial is then Σq_i over its variables, since the possible integer discrepancy has absolute value ≤(2e+2)(B+H)/a<1. Equality of cluster sums yields
`∏(1+3^h_i z^w_i)=3^(j−r)g(3^d_i z^q_i)`.
If at most three variables have q_i>0, positive specialization gives at most eight support points. Hence e=4, all four variables active, and no inactive extension is left.

## An exact obstruction in positive polynomials

For P=∏(1+β_i z^w_i) with β_i>0 write c_x=[z^x]P. Pairing each subset of weight x with its complement gives one contribution ∏β_i=c_0c_W per such subset to c_xc_(W−x). Thus at every interior support point we have c_xc_(W−x)>c_0c_W. This strict inequality is unchanged by a positive scalar.

A low-defect polynomial with all four variables active comes from positive constants, multiplication on disjoint variable sets, and extensions F x+c with a new variable. Its monomial supports are exactly ancestor-closed subsets of the associated rooted forest, by induction on those operations. A tree with root and child subtrees of support counts N_i has 1+∏N_i formal monomials, and disjoint trees multiply counts. For four vertices the only types with at least ten monomials are the four isolated vertices (16), one parent-child pair with two isolated vertices (12), and a three-vertex fork with one isolated vertex (10). Indeed the other component size partitions give 3·3=9, 4·2=8 for a chain plus singleton, or at most 1+2³=9 for a connected tree. Constants in products can be absorbed into positive coefficients.

* **Four isolated vertices.** Specialization is a product of four positive binomials up to scalar. Both endpoints have one representing subset. As 2|S|−2≥18>16, some interior weight must have exactly one subset. Its complement also has exactly one, and their coefficients satisfy equality, not strict inequality.
* **Fork and isolated vertex.** Ten terms must remain distinct. In the product of these two components, taking just the full monomial in one component and just the full monomial in the other produces an interior complementary pair whose coefficient product equals the endpoint product.
* **Pair and two isolated vertices.** Write the specialized shape as `(B+C z^u+D z^(u+v))(E+G z^s)(H+J z^t)`, with all coefficients and weights positive (here B,H are local coefficient names). Eight formal terms that use either extreme of the first factor constitute a three-binomial subproduct. They come in four complementary pairs, including the two actual endpoints; the other four formal terms use the middle of the first factor. An interior pair is spoiled if either of its exponents has multiplicity ≥2 among the twelve terms. The three interior pairs cannot all be spoiled when |S|≥10. To see this, count lost formal terms, i.e. the sum over occupied exponents of multiplicity minus one. Group exponents into orbits under x↦W−x. An orbit of size two containing k extreme-subproduct pairs has at least k terms at each exponent. If k≥2 it loses at least 2k−2≥k terms, so it pays for every spoiled pair in that orbit. With k=1 a spoiled pair costs at least one term, from a middle contribution. In a singleton orbit at W/2 there are at least 2k terms, hence a loss ≥2k−1≥k for k≥1. Orbits without pairs do not matter. The total loss is 12−|S|≤2. At least one of the three pairs therefore remains unique on both sides, giving equality by the three-binomial product identity. Contradiction.

This excludes every possible degree-four cover specialization, proving the theorem. There is no assumption that a given positive polynomial equality realizes a cost saving. No claim is made for supports of at most nine, patterns with an interior singleton, unbounded offsets outside the inequality, or a numerical cover coefficient bound.

## Exact regression (Node.js)

The replay below checks 98,304 forest-weight profiles (24 parent arrays with earlier parents, weights 1–8), of which 27,088 have at least ten points. It also checks 325 complementary inequalities for 32 target weight patterns satisfying the multiplicity and support hypotheses in that range. These finite tests are not the proof or an enumeration of the efficient cover.

~~~js
const ok=x=>{if(!x)throw Error("check")};
function add(P,e,c){P.set(e,(P.get(e)||0n)+c)}
function mul(P,Q){const R=new Map();for(const [a,x] of P)for(const [b,y] of Q)add(R,a+b,x*y);return R}
const W=Array.from({length:8},(_,i)=>i+1), one=()=>new Map([[0,1n]]);
let forests=0,profiles=0,high=0,targets=0,checks=0;
for(let a=-1;a<1;a++)for(let b=-1;b<2;b++)for(let c=-1;c<3;c++){const p=[-1,a,b,c];forests++;
for(const u of W)for(const v of W)for(const s of W)for(const t of W){const w=[u,v,s,t];profiles++;
const tree=i=>{let R=one();for(let j=i+1;j<4;j++)if(p[j]===i)R=mul(R,tree(j));const Q=new Map([[0,BigInt(2*i+1)]]);for(const[e,k] of R)add(Q,e+w[i],BigInt(3*i+2)*k);return Q};
let F=one();for(let i=0;i<4;i++)if(p[i]<0)F=mul(F,tree(i));
if(F.size<10)continue;high++;let M=w.reduce((x,y)=>x+y);
ok([...F].some(([j,m])=>0<j&&j<M&&F.has(M-j)&&m*F.get(M-j)===F.get(0)*F.get(M)));
}}
for(let a=1;a<=8;a++)for(let b=a;b<=8;b++)for(let c=b;c<=8;c++)for(let d=c;d<=8;d++)for(let e=d;e<=8;e++){
let m=one(),f=one(),w=[a,b,c,d,e],M=a+b+c+d+e;for(let i=0;i<5;i++){m=mul(m,new Map([[0,1n],[w[i],1n]]));f=mul(f,new Map([[0,1n],[w[i],BigInt(i+2)]]));}
if(m.size<10||[...m].some(([j,r])=>j>0&&j<M&&r===1n))continue;targets++;
for(const [j,v] of f)if(j>0&&j<M){ok(v*f.get(M-j)>f.get(0)*f.get(M));checks++;}
}
console.log({forests,profiles,high,targets,checks});
~~~

Drive reconciliation: the canonical proof register and private migration ledger were checked for overlapping material. This is a new comparable-band argument; no fully verified duplicate of it was identified in the relevant register packet. No Drive file was edited or removed.
