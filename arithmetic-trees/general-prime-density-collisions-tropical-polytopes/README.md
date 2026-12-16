# Universal prime-density collisions and tropical clique polytopes of arithmetic trees

2026-12-15. Continuation of ddb492d38142e1bad11214307054e86a12cfb156 (inverse zeta laws and controlled scales), 74d76a6f5186f67b474226dc3db99b70a3c84b06 (Haar distributions), d48670fced9e2c71c975201398714794da41465d (interaction cograph). General independent-leaf +/* trees; no costs or targets. Standard graph/polytope concepts are used; no literature-wide novelty claim.

## 1. Exact all-prime collisions at level one

Put w=1-1/p and B_T(w)=P(K_T=0) for the global Haar mixture depth K. Then B_leaf=1, B_product=w B_L B_R, B_sum=B_L+B_R-B_L B_R. P(V=0)=w B_T(w). All B_T are integer polynomials; equality of prime-divisibility densities at infinitely many primes is equivalent to polynomial equality.

Let A be a product of two fresh leaves, B a product of three fresh leaves; repeated names in the following shapes always mean disjoint leaf copies. Set T=x*((A+A)*x*x+B), S=(B+A)*(B+A). Both have ten leaves and are distribution-reduced in the previous sense (flatten like operations, no addition has a leaf child). T has a leaf child at its multiplication root; S has two addition children. They are nonisomorphic. B_A=w, B_B=w^2. Direct expansion gives B_T=B_S=w^3(1+w-w^2)^2. This proves exact density collision for every prime, not merely numerical agreement at selected primes. Any independent outer context preserves equality at level one by the recurrence, e.g. multiply each by arbitrarily many new leaves for unbounded collision sizes.

They do NOT collide at the full zeta level. At p=2, the exact depth probabilities for K=0 and 1 are 1600/8192 and 2112/8192 for T, versus 200/1024 and 260/1024 for S. Convolve with an independent G with P(G=0)=1/2, P(G=1)=1/4. Thus P(V>=2)=371/512 for T, 372/512 for S. The two trees differ already modulo 4. This refutes rigidity of level-one densities, not the full distributional rigidity conjecture.

Enumeration over all reduced unordered trees through 15 leaves produced counts 1,1,1,2,3,6,10,20,37,74,144,295,594,1229,2540 (4957 total). There are 157 repeated polynomial signatures beyond their first occurrence (not a count of all unordered collision pairs). The first repeated signature in increasing leaf-count order occurs at 10 leaves, with the pair above; exhaustive only for the stated finite grammar/size range, no wider minimality claim.

## 2. Newton polytope and dual tree

Return to ALL independent-leaf trees, without distributional reduction. Let G be the interaction cograph, edges exactly multiplicative LCA. The [canonical cotree lemma (§1)](https://github.com/nazobayrak/Integer-Complexity/blob/cd1b838ef4ef2d28031140c2d5a3d0d92c679bf8/dyadic-theory/graph-theory-incidence-and-matroid-framework.md#1-the-cotree-and-graph-packing-duality) identifies monomial supports with maximal cliques (by inclusion), each with coefficient 1. Swapping + and * gives the dual tree with maximal independent sets as supports. Write C and I for these families.

Theorem A (inherited from the same lemma). Every C in C and I in I intersect in exactly one vertex.

Let P_T=conv{1_C:C in C} be the Newton polytope. Then
P_T = { x in R^n : x>=0, sum_{i in I} x_i=1 for every I in I }.
This is an equality of real polytopes, not just equality of their integer points.

Proof and Theorem B (integer decomposition). Both the real equality-slice formula and integer decomposition are consequences of the [canonical packing-polyhedron equivalence](../../dyadic-theory/graph-theory-incidence-and-matroid-framework.md#equivalent-newton-polytope-and-fractional-packing-statements). For integer m>=1 and a in m P_T integral, the integral packing theorem gives m clique indicators within a, and the independent-set equalities force all leftover coordinates to vanish. The support semigroup is therefore saturated in its real cone. This also agrees with the [intrinsic gate-coordinate decomposition](../../dyadic-theory/gram-matrix-tree-theory.md#7-lattice-polytopes) under its integral affine equivalence to leaf coordinates.

## 3. Prime-adic consequences and tropical faces

Let integer weights w_i (unrelated to the density variable above) control independent Haar scales p^{w_i}U_i. By the previous minimum-support theorem the attainable minimum valuation is min_{x in P_T} w dot x. Thus the dual-tree maximal-independent-set equations give an exact linear-program description, with integral optimizing monomials. No unrestricted complexity or computational speed claim. The integer decomposition theorem implies that any integral point of mP_T represents the aggregate exponent vector of m monomials (with repetitions) of F_T. Consequently every such point occurs in the formal support of F_T^m over the integers, since coefficients are positive; reduction modulo p may cancel coefficients and is NOT asserted to preserve that power support.

At a weight w, the minimizing monomials form an exposed face. They are exactly the supports of a pruned arithmetic tree: evaluate minimum weights at every node by leaf=w_i, addition=min, multiplication=sum; discard nonminimal children at each addition, retain all children at multiplication, suppress unary nodes. Induction proves the resulting polynomial equals the initial form, since all original coefficients are 1. The normalized scaled polynomial p^{-f(w)}F_T(p^{w_i}U_i) mod p equals that pruned tree evaluated mod p (negative weights are allowed in Q_p but the normalized polynomial is integral). In particular the probability of attaining the minimum valuation is exactly the probability that this pruned tree is a unit at p, which the B recurrence computes. This links tropical faces to actual prime statistics, not merely the formal lower bound. It does not assert equality of full valuations above that minimum; terms excluded by pruning can return at higher levels.

## 4. Reproducible exact checks

The following Node replay verifies the density enumeration and collision witness, then checks the support/polytope integer-point statements through five leaves. For the latter it enumerates all ordered binary shapes and both operations, 275 trees; 2149 clique/independent-set pairs and 65791 integer grid points in dilations 1 and 2, with 2563 feasible points, no mismatches. Checking integer points is not a substitute for the real-polytope proof.

```js
const L={s:"x",n:1,op:"x",ch:[],P:[1n]};let sets=[[],[L]];
function mul(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function comp(a){let c=a.map(v=>-v);c[0]+=1n;return c}
function gen(n,op){let pool=sets.slice(1,n).flat().filter(t=>t.op!==op&&(op!=="+"||t.op!=="x")).sort((a,b)=>a.s.localeCompare(b.s));let out=[];function rec(i,left,ch){if(left===0){if(ch.length>=2){let P=ch.reduce((a,t)=>mul(a,op==="+"?comp(t.P):t.P),[1n]);P=op==="+"?comp(P):[...Array(ch.length-1).fill(0n),...P];out.push({s:op+"("+ch.map(t=>t.s).join(",")+")",n,op,ch,P})}return}for(let j=i;j<pool.length;j++){let t=pool[j];if(t.n<=left)rec(j,left-t.n,[...ch,t])}}rec(0,n,[]);return out}
let M=new Map(),col=[];for(let n=1;n<=15;n++){if(n>1)sets[n]=[...gen(n,"+"),...gen(n,"*")];for(let t of sets[n]){let k=t.P.join(",");if(M.has(k))col.push([M.get(k).s,t.s,k,n]);else M.set(k,t)}}console.log({counts:sets.map(x=>x.length),ncoll:col.length,first:col[0]});
const Q=3;
function mix(A,B,op){let w=Array(Q+1).fill(0n);for(let i=0;i<=Q;i++)for(let j=0;j<=Q;j++)w[op==="+"?Math.min(i,j):Math.min(Q,i+j)]+=A.w[i]*B.w[j];return {w,d:A.d*B.d}}
let G={w:[4n,2n,1n,1n],d:8n},x={w:[1n,0n,0n,0n],d:1n};const product=(a,b)=>mix(mix(a,b,"*"),G,"*"),add=(a,b)=>mix(a,b,"+");let a=product(x,x),b=product(a,x),s=add(a,a),T=product(x,add(product(product(s,x),x),b)),S=product(add(b,a),add(b,a));
for(let [d,k] of [[T,371n],[S,372n]]){let V=mix(d,G,"*");if((V.w[2]+V.w[3])*512n!==k*V.d)throw Error("level 2")}
function trees(n){if(n===1)return [{n:1,op:"x"}];let out=[];for(let k=1;k<n;k++)for(let a of trees(k))for(let b of trees(n-k))for(let op of ["+","*"])out.push({n,op,a,b});return out}
function supports(t,off=0,dual=false){if(t.op==="x")return [1<<off];let a=supports(t.a,off,dual),b=supports(t.b,off+t.a.n,dual);return (t.op==="*")!==dual?a.flatMap(x=>b.map(y=>x|y)):[...a,...b]}
function vec(s,n){return Array.from({length:n},(_,i)=>(s>>i)&1)}
let configs=0,pairs=0,points=0,feas=0;for(let n=1;n<=5;n++)for(let t of trees(n)){let C=supports(t),I=supports(t,0,true),V=C.map(s=>vec(s,n));for(let c of C)for(let i of I){let v=c&i;if(!v||(v&(v-1)))throw Error("intersection");pairs++}for(let m=1;m<=2;m++){let dec=new Set();function rec(k,x){if(k===m){dec.add(x.join(","));return}for(let v of V)rec(k+1,x.map((a,j)=>a+v[j]))}rec(0,Array(n).fill(0));function grid(x){if(x.length===n){let f=I.every(s=>x.reduce((a,v,j)=>a+((s>>j)&1)*v,0)===m);if(f!==dec.has(x.join(",")))throw Error("polytope");points++;feas+=+f;return}for(let i=0;i<=m;i++)grid([...x,i])}grid([])}configs++}console.log({configs,pairs,points,feas});
```

The component computations were executed in this turn; the combined script is a reproducible compilation, not separately run as a file.

Next: exploit dual constraints to characterize prime-divisor forcing sets and the faces of the resilience filtration, then return to rigidity at all prime powers. Level-one collisions do not settle that conjecture.
