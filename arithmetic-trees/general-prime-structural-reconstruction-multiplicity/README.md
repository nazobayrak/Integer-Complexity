# Structural reconstruction, rotations, and local prime-adic multiplicity

2026-12-15. General arithmetic trees: independently variable leaf occurrences, no costs, menus, prescribed targets or sharing. Builds on 5f0d7aba3e2b3fee3adccd6eebe0b174a2e5bb82 (perturbation profiles), c2dd0b8ca19d1fc27d4ebcf11a00a1ef6011e16b (local valuation states), and the rotation motivation from e007e25fd082091957c9a49ca2d93c31b10ae9b1. No claim of priority in the literature; cograph/cotree decomposition is standard.

## A. Reconstruction from one prime

Let F_T be the multilinear read-once polynomial of a binary +/* tree. Graph G_T on named leaf occurrences has an edge ij iff LCA(i,j) is multiplication, equivalently the mixed partial is nonzero as a polynomial over Z. The disjoint-union/join recurrence and maximal-clique support description are the [canonical cotree lemma](../../dyadic-theory/graph-theory-incidence-and-matroid-framework.md#1-the-cotree-and-graph-packing-duality). Multilinearity and coefficient positivity make cooccurrence equivalent to the mixed-partial criterion.

For any fixed prime p let Z={x in F_p^n:F_T(x)=0}. Then ij is an edge iff some slice with all variables except i,j fixed has exactly 2p-1 points of Z. If LCA is addition the slice is affine in i,j, hence has 0,p,p^2 zeros. If LCA is multiplication, fix every sibling along the two paths below the LCA and the path above it to its operation's neutral value (0 for +, 1 for *). The disjoint sibling subtrees admit each desired value: choose any one leaf and neutralize its path recursively, or prove surjectivity by induction. The resulting polynomial is exactly x_i*x_j and has 2p-1 zeros, distinct from the affine possibilities for every p including 2. Positive integer assignments can realize every residue, including 0 via p. Hence the full Boolean divisibility oracle at one prime recovers G_T.

Apply [the canonical cotree reconstruction lemma, §1](../../dyadic-theory/graph-theory-incidence-and-matroid-framework.md#1-the-cotree-and-graph-packing-duality): connected components at disjoint unions and complement components at joins recover the flattened labeled tree uniquely up to associativity and commutativity. The new ingredient here is the one-prime zero-slice criterion above, not the reconstruction algorithm for a known cograph. In particular two independent-leaf trees on the same named variables have identical prime-divisibility functions for even one prime iff they are equivalent under those identities. This is oracle identifiability, not a polynomial query bound.

## B. Exact structural effect of mixed rotation

Use the [disjoint-hole interaction rule and local rotation identity](https://github.com/nazobayrak/Integer-Complexity/blob/a0cba8590360b26dc027aa8bd661cdb9db84e538/arithmetic-trees/general-prime-interaction-order/README.md). For the single-hole context C[u]=D*u+E, D is the product of multiplicative sibling values. Comparing (A+B)*C and A+B*C with local values a,b,c gives output difference D*a*(c-1). For any prime p, the exact valuation of the difference is v_p(D)+v_p(a)+v_p(c-1), taking v_p(0)=infinity. At each prime-power level q the rotation is invisible in full residues iff this sum>=q. For a finite set of primes the condition must hold at each independently; equivalently their modulus product divides the difference. This measures difference, not necessarily change in each output's valuation: if the difference has valuation d and one output has valuation <d both have that valuation; if one has valuation >d the other has valuation d; if one equals d the other has valuation >=d. At graph level the only changed edges are the complete bipartite set between leaves of A and C (removed going from (A+B)*C to A+B*C). Other pairs have unchanged LCA operation. The two local shapes have equal +/* counts and same ordered leaves, but no universal prime-divisibility equivalence, by A. These conclusions are about arbitrary positive trees, not menus. Reverse rotation has the opposite signed difference; if c=1 numerical outputs coincide.

## C. Multiplicity equals attainable prime-adic divisibility floor

At a residue point a in F_p^n, define m_T(a) as the least total degree of a nonzero term of the translated formal polynomial F_T(a+z) over F_p. It is 0 at a nonzero output. Independent leaves ensure the polynomial remains nonzero, so m is finite. Let v_T be F_T(a) in F_p. Then:
- leaf: m=0 if a_i!=0, else 1;
- multiplication: m=m_L+m_R (product of nonzero leading homogeneous forms is nonzero in a polynomial domain);
- addition: m=0 if v_L+v_R!=0; if both v_L=v_R=0 then m=min(m_L,m_R), because positive-degree terms of the two children have disjoint variables; if v_L=-v_R!=0 then m=1.

For the last assertion prove simultaneously by induction that every nonzero-valued subtree has at least one nonzero first derivative. Leaf trivial; at + at least one child has nonzero value, its derivative survives; at * both values nonzero and one child's nonzero derivative is multiplied by the other's nonzero value. Hence nonzero children in the cancellation case have nonzero linear terms, which cannot cancel across disjoint variable sets.

Theorem: every positive integer lift x of a satisfies p^m | F_T(x), and some such lift has valuation exactly m. For the first claim induct using the recurrence: multiplication adds lower bounds; sum of two zero-valued children has valuation at least their minimum; cancellation of two nonzero residues has valuation at least 1; the nonzero case needs nothing. For attainment choose any positive representative x. Some degree-m coefficient of F_T(a+z) is nonzero modulo p; the corresponding coefficient of F_T(x+p z) has valuation exactly m. The [canonical sparse perturbation profile theorem](../general-prime-structural-perturbation/README.md#minimum-attainable-prime-valuation-with-a-limited-number-of-changed-leaves) at h=1, support bound s=m, gives a Boolean increment with output valuation at most m. The preceding lower bound makes it exactly m. Thus m is the minimum on the full residue ball, and even on Boolean lifts of any chosen representative changing at most m leaves. The case m=0 uses the representative itself. This separates the tree-specific multiplicity lower bound from the general multilinear finite-difference attainment argument, which is proved once in the perturbation note.

**Smooth residue-ball lemma.** A unit partial derivative mod p makes the multilinear map, on any ball a+p^h Z_p^n (h≥1), Haar-uniform on F_T(a)+p^h Z_p: fixing the other lifts leaves an affine bijection in that variable. Equivalently each compatible output mod p^q (q≥h) has p^((q−h)(n−1)) input lifts mod p^q. All nonzero residues and smooth zeros satisfy this hypothesis by the derivative fact and m=1. Thus critical points lie on the zero fiber. At a singular zero (m≥2) every lift solves mod p^m, but some fail mod p^(m+1), by the floor theorem. This latter property is tree-specific (X²+p at 0 is a counterexample for general polynomials); it is not a full singular lifting law.

Example (a+b)(c+d): if both sums vanish mod p then m=2; if exactly one vanishes then m=1; if neither vanishes then m=0. At (a+b)(c+d)+e*f, with both products vanishing to order two, addition retains order two, since their degree-two polynomials involve disjoint variables. At a cancellation of two nonzero products order is one regardless of their deeper structure.

## Executed exact replay

Node script. All ordered binary shapes and +/-free +/* assignments for n=1..4, primes 2,3,5, all residue points, all Boolean p-increment lifts, all two-variable slices, and additional mixed rotation integer checks. Output: count=153, slices=9366, points=30246, lifts=472644, sing=1765, smooth=8990, rotations=18000. Zero mismatches. The proofs are independent of these finite checks.

```js
const vp=(x,p)=>{let k=0;while(x%p===0){x/=p;k++}return k};
function trees(a,b){if(b-a===1)return [{i:a}];let out=[];for(let k=a+1;k<b;k++)for(const l of trees(a,k))for(const r of trees(k,b))for(const op of ['+','*'])out.push({op,l,r});return out}
function ev(t,x){if(t.i!==undefined)return x[t.i];let a=ev(t.l,x),b=ev(t.r,x);return t.op==='+'?a+b:a*b}
function order(t,x,p){if(t.i!==undefined)return {v:x[t.i]%p,m:x[t.i]%p?0:1};let a=order(t.l,x,p),b=order(t.r,x,p),v=(t.op==='+'?a.v+b.v:a.v*b.v)%p;return {v,m:t.op==='*'?a.m+b.m:v?0:!a.v&&!b.v?Math.min(a.m,b.m):1}}
function leaves(t){return t.i!==undefined?[t.i]:[...leaves(t.l),...leaves(t.r)]}
function adj(t,i,j){let L=leaves(t.l),a=L.includes(i),b=L.includes(j);return a===b?adj(a?t.l:t.r,i,j):t.op==='*'}
function grid(n,p){let a=[];function rec(x){if(x.length===n){a.push(x);return}for(let j=1;j<=p;j++)rec([...x,j])}rec([]);return a}
let count=0,slices=0,points=0,lifts=0,sing=0,smooth=0,rotations=0;
for(let n=1;n<=4;n++)for(const t of trees(0,n))for(const p of [2,3,5]){
 count++;let G=grid(n,p);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let found=false;for(let x of grid(n-2,p)){let a=Array(n).fill(0),k=0;for(let u=0;u<n;u++)if(u!==i&&u!==j)a[u]=x[k++];let z=0;for(let u=1;u<=p;u++)for(let v=1;v<=p;v++){a[i]=u;a[j]=v;if(ev(t,a)%p===0)z++}slices++;if(z===2*p-1)found=true}if(found!==adj(t,i,j))throw Error("adj")}
 for(let x of G){let o=order(t,x,p),m=Infinity;for(let b=0;b<2**n;b++){let y=x.map((a,i)=>a+((b>>i)&1)*p);m=Math.min(m,vp(ev(t,y),p));lifts++}if(m!==o.m)throw Error("order");points++;if(o.m>=2)sing++;else if(o.m===1)smooth++}
}
for(let p of [2,3,5,7])for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=2;c<=10;c++)for(let d=1;d<=5;d++){let x=(a+b)*c*d+7,y=(a+b*c)*d+7;if(vp(x-y,p)!==vp(a,p)+vp(c-1,p)+vp(d,p))throw Error("rotation");rotations++}
console.log({count,slices,points,lifts,sing,smooth,rotations});
```

## Next questions

- Query complexity of reconstructing the reduced tree from the original black-box divisibility oracle remains open here. The later [controlled-scale inverse theorem](../general-prime-zeta-inverse-structure/README.md) and [controlled-persistence reconstruction](../general-prime-weighted-reconstruction-repeated-variable-torsion/README.md) each give binomial(n,2) pair experiments, but use different, stronger observation models.
- **Resolved in the independent-leaf model:** [local zeta distributions](../general-prime-local-zeta-distributions/README.md) give exact conditional Haar laws and capped valuation distributions in O(n Q^2) arithmetic operations without enumerating p^n residue points. The multiplicity proved here is the minimum attainable valuation, not the full law or the leading pole order.
- The nonzero derivative supports are precisely the cliques of G_T (including the empty set), by the interaction rule. The topology of minimum divisor-breaking perturbations remains distinct from the [prime-power nonforcing filtration](../general-prime-forcing-integral-persistence/README.md); the latter now has an [unweighted wedge and weighted persistence theorem](../general-prime-forcing-wedges-weighted-morse/README.md). Do not identify these two complexes without a proof.
- Repeated variables and sharing invalidate the disjoint-variable argument. [Repeated-variable realization](../general-prime-weighted-reconstruction-repeated-variable-torsion/README.md) shows arbitrary proper finite simplicial complexes can occur as nonforcing complexes, including an explicit integral 2-torsion example; sharp occurrence-count restrictions and analogues of the present multiplicity theorem remain open.
