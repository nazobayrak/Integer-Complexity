# Prime-divisor forcing, integral packing, and nonforcing topology

2026-12-15. General independently variable positive integer leaves, arbitrary binary +/* trees, no costs or fixed targets. Builds on 3f43bab74a15a29fab02c70ac2e1eab922000e5a (dual monomials and Newton polytopes), ddb492d38142e1bad11214307054e86a12cfb156 (controlled tropical minimum), and d48670fced9e2c71c975201398714794da41465d (interaction cograph). No literature-wide novelty claim. The result concerns lower bounds on leaf valuations, not conditioning all leaves to have specified EXACT valuations.

## 1. Minimum forcing sets and exact divisibility floors

Write C=M(T) for monomial supports and I=M(T^dual) for dual monomial supports, with + and * interchanged. Each original support meets each dual support in exactly one leaf. For a vector w of nonnegative integers let g_T(w) be the minimum of v_p(F_T(x)) over positive integer labels satisfying p^w_i | x_i. Then g_T(w)=min_{A in C} sum_{i in A} w_i. The lower bound follows termwise. To attain it, choose a minimizing monomial A and set x_i=p^w_i for i in A, x_i=p^(w_i+1) otherwise. All supports are inclusion-maximal cliques (hence an antichain); every other support has at least one leaf outside A. The chosen monomial is the unique term of minimum valuation, so there is no cancellation at that level. This is an explicit positive integer witness, not just an existence assertion from Haar distributions. It also works with integer weights in Q_p if desired.

A subset S forces p-divisibility for all assignments with p|x_i for i in S iff g_T(1_S)>=1, i.e. iff S hits every original support. Section 2 shows equivalence to containing a dual support. Dual supports themselves are an antichain, so they are precisely the inclusion-minimal forcing sets. In the interaction cograph these are the maximal independent sets. This is independent of p. If all valuations are required to equal w exactly rather than be at least w, the floor can differ (two odd leaves summed at p=2).

## 2. Integral forcing packing (and real relaxation)

For integer w>=0, let P_T(w) be the maximum number of dual supports B_1,...,B_q (repetition allowed) satisfying sum_j 1_Bj <= w coordinatewise. Then
P_T(w)=g_T(w)=min_{A in C} sum_{i in A} w_i.
The integral equality is exactly the complement-graph form of [the canonical cograph packing-covering theorem, §1, Theorem 1](https://github.com/nazobayrak/Integer-Complexity/blob/cd1b838ef4ef2d28031140c2d5a3d0d92c679bf8/dyadic-theory/graph-theory-incidence-and-matroid-framework.md#theorem-1-integral-packing-covering-duality). Apply it to the interaction cograph's complement, where maximal cliques are the dual supports. Section 1 above identifies its minimum covering weight with the guaranteed prime valuation. The canonical constructive proof uses min at original + gates and sum at original * gates (valid for arbitrary internal arities); the scalar maximum requires no support enumeration, although explicit output may have q copies. The fractional relaxation, forcing polyhedron, simultaneous-prime witness and topology below are retained as separate results.

Every fractional nonnegative dual-support packing of total mass q also obeys q<=sum_{i in A} w_i for every original support A, by the exact-one intersection property. For integer capacities the integral packing achieves this bound, so the fractional relaxation is exact. For real nonnegative capacities the same conclusion follows first for rational w by scaling integral packs, then for real w by rounding downward to rational vectors and using continuity of the finite minimum and compactness of feasible fractional packings (each dual support is nonempty so total mass bounded by sum w_i). Thus the dual packing LP has integral optimum for all integer capacity vectors, not merely a bounded test domain.

Equivalently for an integer q>=0, the real forcing polyhedron {w>=0: sum_{i in A} w_i>=q for every A in C} equals q P_dual + R^n_{>=0}. For q>0 take a fractional packing of total mass >=q, rescale it down to q, and use its weighted average as point of P_dual; reverse inclusion by exact-one intersection. At q=0 use the nonnegative orthant. Every integer point of this polyhedron dominates the sum of q dual-support incidence vectors. This is a capacitated covering/packing theorem, complementary to the earlier equality-slice Newton polytope theorem.

For finitely many distinct primes and independently specified lower bounds w^(p), the simultaneous guaranteed valuation floors are coordinatewise g_T(w^(p)); they can all be attained together by CRT, since for each p the minimizing labels specify residues modulo p^(g_T(w^(p))+1) and one may enlarge the local modulus to preserve every required leaf divisor. Positive representatives then preserve both lower bounds and exact root valuations. No analogous independence is claimed under upper magnitude bounds or shared variables.

## 3. Nonforcing complexes and their homotopy type

Let K_T={S subset leaves: S does not force p-divisibility}. It is a simplicial complex, possibly with ghost vertices; at a leaf K={empty}, the combinatorial (-1)-sphere (empty geometric realization). Let Delta_L,Delta_R be full simplices on the disjoint child leaves.

At an original multiplication root, a set forces iff at least one child restriction forces. Thus
K_(L*R)=K_L * K_R (simplicial join).
At an original addition root, forcing requires both child restrictions to force. Thus
K_(L+R)=(K_L * Delta_R) union (Delta_L * K_R).
The two subcomplexes on the right are contractible because each is a join with a nonempty full simplex (even when the other complex is {empty}). Their intersection is K_L*K_R. For a nonempty geometric intersection, inclusions of finite subcomplexes are cofibrations, so the ordinary union models the homotopy pushout of the two contractible spaces along the intersection, hence is homotopy equivalent to its unreduced suspension. If the intersection realization is empty, the union is two disjoint contractible components, homotopy equivalent to S^0. The simplicial complex {empty} is the identity for join, and the join of ordinary homotopy spheres is a homotopy sphere of dimension d_L+d_R+1.

Theorem. For a binary tree with a addition nodes, K_T is homotopy equivalent to S^(a-1), with a=0 interpreted as {empty}. Proof by induction: multiplication adds the child addition counts, while addition adds one more. The join and suspension dimension formulas give precisely a-1; the case both child complexes are {empty} is covered above. Thus its reduced integral homology is Z in degree a-1 and zero elsewhere, using augmented simplicial homology in degree -1. For nonbinary flattened trees replace a by sum over addition vertices of (arity-1); binary reassociation leaves this invariant. This does not assert homeomorphism to a sphere or purity.

Example T=ab+cd has K consisting of the two disjoint edges on {a,b} and {c,d}; homotopy S^0. T=(a+b)(c+d) has K the join of two S^0 complexes, a four-cycle S^1. Their dual operation counts are exchanged, and the general dimension of K_T plus the dimension of K_dual equals n-3 in the binary n-leaf case, with degree -1 convention.

## 4. Higher thresholds and Euler characteristic recursion

For q>=1 put K_T(q)={S:g_T(1_S)<q}, an increasing filtration of simplicial complexes. It has no dependence on p. The same spherical theorem is false for q>1: at the product of n>=3 leaves, g=|S|, so K_T(2) is n isolated vertices, with reduced H_0 of rank n-1. More generally K_T(q) for a pure product is the (q-2)-skeleton of the full simplex for 1<=q<=n+1 (q=1 gives {empty}); when q>n it is the full simplex.

For all trees define signed coefficient sequence E_T(k)=sum_{S:g_T(1_S)=k} (-1)^|S| and polynomial E_T(z). Then reduced Euler characteristic of K_T(q) is -sum_{k<q} E_T(k), including the empty face contribution. At a leaf E(z)=1-z. At product E(z)=E_L(z) E_R(z) because min monomial weights add and subset signs multiply. At sum define signed tails H_T(k)=sum_{j>=k} E_T(j); H_(L+R)(k)=H_L(k)H_R(k), since the minimum of the two child floors is >=k iff both are. Recover E(k)=H(k)-H(k+1). This gives exact Euler characteristics of every filtration stage without listing subsets. It does not compute all Betti numbers for q>1.

## 5. Executed replay

Exhaustive checks through five leaves, all ordered binary shapes/operation labels; capacities 0,1,2, primes 2,3, every binary increment vector above capacity. Independent recursive packing over all enumerated dual supports was compared to the minimum original support weight; positive integer arithmetic evaluations verify the guaranteed floor. Reduced Betti numbers over F_2 verified by augmented boundary ranks, and Euler identities checked across every threshold. Output: configs=275, weights=57909, evals=3590940, faces=3941, bettiChecks=1584, thresholdChecks=1584, no mismatches. The integral homotopy and real polyhedron claims follow from proofs, not the finite field regression.

```js
function trees(n){if(n===1)return [{n:1,op:"x"}];let out=[];for(let k=1;k<n;k++)for(let a of trees(k))for(let b of trees(n-k))for(let op of ["+","*"])out.push({n,op,a,b});return out}
function supports(t,off=0,dual=false){if(t.op==="x")return [1<<off];let a=supports(t.a,off,dual),b=supports(t.b,off+t.a.n,dual);return (t.op==="*")!==dual?a.flatMap(x=>b.map(y=>x|y)):[...a,...b]}
function ev(t,x,off=0){if(t.op==="x")return x[off];let a=ev(t.a,x,off),b=ev(t.b,x,off+t.a.n);return t.op==="+"?a+b:a*b}
function vp(x,p){if(x===0)return Infinity;let k=0;while(x%p===0){x/=p;k++}return k}
function plus(t){return t.op==="x"?0:plus(t.a)+plus(t.b)+(t.op==="+")}
function rank(cols){let basis=new Map();for(let x of cols){while(x){let k=x.toString(2).length-1;if(basis.has(k))x^=basis.get(k);else{basis.set(k,x);break}}}return basis.size}
let configs=0,weights=0,evals=0,faces=0,bettiChecks=0,thresholdChecks=0;
for(let n=1;n<=5;n++)for(let t of trees(n)){
 const C=supports(t),I=supports(t,0,true),pop=s=>s.toString(2).split("1").length-1;
 const K=Array.from({length:n+1},()=>[]);for(let s=0;s<(1<<n);s++)if(I.every(i=>(i&s)!==i)){K[pop(s)].push(s);faces++}
 let ranks=Array(n+2).fill(0);for(let k=1;k<=n;k++){let map=new Map(K[k-1].map((s,j)=>[s,j]));ranks[k]=rank(K[k].map(s=>{let c=0n;for(let i=0;i<n;i++)if(s>>i&1)c^=1n<<BigInt(map.get(s^(1<<i)));return c}))}
 for(let k=0;k<=n;k++){if(K[k].length-ranks[k]-ranks[k+1]!==+(k===plus(t)))throw Error("betti");bettiChecks++}
 let memo=new Map();
 function packing(w){let key=w.join();if(memo.has(key))return memo.get(key);let best=0;for(let i of I)if(w.every((v,j)=>!(i>>j&1)||v>0)){best=Math.max(best,1+packing(w.map((v,j)=>v-(i>>j&1))))}memo.set(key,best);return best}
 function grid(w){if(w.length<n){for(let j=0;j<=2;j++)grid([...w,j]);return}
 let m=Math.min(...C.map(s=>w.reduce((v,x,j)=>v+x*(s>>j&1),0)));if(packing(w)!==m)throw Error("packing");weights++;
 for(let p of [2,3]){let actual=Infinity;for(let s=0;s<1<<n;s++){let x=w.map((v,j)=>p**(v+(s>>j&1)));actual=Math.min(actual,vp(ev(t,x),p));evals++}if(actual!==m)throw Error("valuation")}
 }
 grid([]);
 let coeff=Array(n+1).fill(0);for(let s=0;s<1<<n;s++){let m=Math.min(...C.map(c=>pop(c&s)));coeff[m]+=(-1)**pop(s)}
 for(let q=1;q<=n+1;q++){let a=0;for(let s=0;s<1<<n;s++)if(Math.min(...C.map(c=>pop(c&s)))<q)a-=(-1)**pop(s);if(a!==-coeff.slice(0,q).reduce((a,b)=>a+b,0))throw Error("euler");thresholdChecks++}
 configs++;
}
console.log({configs,weights,evals,faces,bettiChecks,thresholdChecks});
```

The Euler regression compares direct signed counts, not an independently implemented tree recurrence; the recurrence follows from disjoint child leaf sets. Next: classify higher-level filtration homotopy and persistence; extend to exact prescribed valuations, where residue cancellation matters; compare the nonforcing complex to the clique complex from mixed derivatives.
