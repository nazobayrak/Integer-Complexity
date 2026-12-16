# Exact finite axis-menu prices and sharp residue boundary antichains

Date: 2026-12-15. Scope: general positive weighted arithmetic trees, fixed reusable subtree menu with independent occurrences and product-only closure between atoms. No literal-one complexity or unrestricted-tree claims.

Sources in this repository:
- d59d795e76b68b4d561692e4fb1f65e43837a4c4, arithmetic-trees/general-two-prime-cost-cones/README.md: reduced-cost quotient graph and sufficient shifted-cone certificate.
- e0d00dc87b70a1aaf65974b9cb373248478b4224, research-tracks/ic-s63/2026-12-15-general-d-axis-diagonal-surcharge.md: exact single diagonal with equal axis lengths.
- 6b5c24e0eacb92cf527d551bda34d365e4b35ff2: S60 midpoint rotation and exterior versus lattice gap.
The extension here is an exact bounded search and necessary-and-sufficient boundary antichain for arbitrary efficient-axis menus in any finite number of prime coordinates. Novelty relative to the wider literature or every repository file is not claimed.

## Model and theorem

Fix distinct primes p_i, i=1,...,k, and positive integers d_i. For each reusable positive subtree j let v_j be its nonnegative integer valuation vector, and c_j>0 its augmented charge (actual subtree charge plus outer multiplication fee mu>0). For a nonempty product the actual cost is total augmented charge minus mu. Assume the menu includes designated axis atoms d_i e_i costing lambda_i d_i with lambda_i>0, and all other atoms have reduced charges epsilon_j=c_j-lambda dot v_j >=0. Equal-efficiency extras are permitted. The target q is a nonzero nonnegative integer vector. Let H(q) be its exact minimum augmented covering price; set H(0)=0 for the abstract covering recurrence (empty multiset).

Put M=product d_i, G=product Z/d_i Z. For extras only, let P be all nonnegative multiplicity vectors n with sum n_j < M. For each n put V=sum n_j v_j, E=sum n_j epsilon_j.

Theorem 1. An optimum exists with fewer than M extras. Its exact augmented price is
H(q)=min_{n in P} [ E+lambda dot V + sum_i lambda_i d_i max(0,ceil((q_i-V_i)/d_i)) ].

Proof. An axes-only cover exists; positive finite menu charges bound the atom count at any fixed cost, so a minimum is attained. List the extra atoms of any optimum in arbitrary order. If there are at least M, take M+1 partial sums (including zero) in G. A nonempty contiguous block has zero class. Its total actual valuation vector is sum_i a_i d_i e_i, with a_i nonnegative integers. Replace that block by a_i copies of the designated axes; cost cannot increase since every extra has nonnegative reduced charge. This strictly decreases extra count even when E=0. Continue until fewer than M remain. A block of zero valuation can simply be removed; q nonzero ensures the final product is nonempty. Conversely, every candidate in the formula is feasible by adjoining the indicated axis copies. This proves equality. The same replacement works for any covering multiset, not only a minimizer. A zero-sum-free restriction can shrink P, but is unnecessary. If there are m extras, at most binomial(M-1+m,m) multiplicity vectors suffice; no claim of polynomial complexity in the bit length of d_i.

## Exact quotient and exterior correction

Write [x]_d for the least nonnegative residue and r_i=[q_i]_{d_i}. Define
S_r(n)=E+sum_i lambda_i [V_i-r_i]_{d_i},
B_q(n)=sum_i lambda_i d_i max(0,floor((V_i-q_i)/d_i)).
Then the exact price identity is
H(q)=lambda dot q + min_{n in P}(S_r(n)+B_q(n)).
Indeed, V_i+d_i max(0,ceil((q_i-V_i)/d_i))-q_i equals [V_i-q_i]_{d_i}+d_i max(0,floor((V_i-q_i)/d_i)), by Euclidean division including negative differences.

The quotient lower bound is lambda dot q + L_r with L_r=min_{n in P} S_r(n). This is exactly the prior reduced-cost quotient graph distance: given extra atoms, the cheapest formal slack to match r consists of [V_i-r_i]_{d_i} copies of -e_i, each costing lambda_i; tight axes are zero-class zero-cost edges. For any quotient walk, remove cycles of extras whose total class is zero by the same partial-sum argument; the total extra displacement class and required canonical slack do not change, while E does not increase. Thus P suffices even for quotient minimization, including zero reduced charges.

Theorem 2 (sharp boundary). For each n minimizing S_r, define its corner
h_i(n)=max(r_i, V_i-[V_i-r_i]_{d_i}).
Each h_i is a nonnegative integer congruent to r_i. On the class r, the exact price equals its quotient lower bound if and only if q dominates at least one of these corners coordinatewise. Remove duplicate and dominated corners to obtain the minimal antichain C_r.

Proof. All S_r(n)>=L_r and B_q(n)>=0. A finite minimum attains L_r iff some n has S_r(n)=L_r and B_q(n)=0. Since lambda_i>0, the latter is equivalent to floor((V_i-q_i)/d_i)<=0 for all i, or q_i>=V_i-[V_i-r_i]_{d_i} for q of residue r. Together with q_i>=r_i this is exactly q>=h(n). Finite coordinatewise-minimal corners give the exact same union of orthants and are precisely the minimal elements of the equality set (including q=0 in the abstract recurrence). For actual nonempty products q=0 is excluded. This necessity strengthens a single shifted-cone sufficient certificate. The axes already span the full nonnegative cone, yet the exterior correction can remain strictly positive near its boundary. For a simple sufficient uniform interior condition, q_i >= (M-1) max_j v_{ji} for all i (maximum 0 if no extras) ensures B_q(n)=0 for every n. The antichain gives the exact classwise condition instead.

## Exact dominance of completion profiles

The [two-diagonal multiplicity theorem](../../research-tracks/ic-s63/2026-12-15-two-diagonal-multiplicity-dominance.md#exact-universal-pairwise-dominance-theorem) is a special case of the following axis-completion rule in any dimension. For any fixed extra multiset P let V_P be its displacement, c_P its augmented cost, and F_P(q)=c_P+sum_i A_i R_i(q_i−V_Pi), where A_i=lambda_i d_i and R_i(h)=max(0,ceil(h/d_i)). Then F_P(q)<=F_Q(q) for every nonnegative integral q, including the abstract empty demand, iff

    c_P+sum_i A_i R_i(V_Qi−V_Pi)<=c_Q.

Necessity is evaluation at q=V_Q. Sufficiency follows by adjoining to P the indicated nonnegative axis counts, covering V_Q at cost <=c_Q, and then adjoining Q's completion for any q. This proves transitivity and permits deleting dominated profiles before threshold queries, even at the exterior boundary where residue-only pruning may fail. Identical profiles need just one representative. This is pairwise dominance, not a claim that every undominated profile is necessary for the global lower envelope. If the empty demand is excluded, the necessity argument for V_Q=0 does not apply; retain the empty profile. The proof needs only nonnegative coordinate axes and positive axis costs, not strict reduced charges. It does not replace the sharp residue-boundary antichain theorem above: that theorem identifies where the quotient lower bound is attained, rather than comparing complete price functions.

## Two incomparable sharp corners with positive reduced charges

Take p=5, r=7, axes d=(3,3), lambda=(2,2), multiplication fee mu=1. The four permitted atoms are leaves 125,343,4375,12005, with respective actual declared costs 5,5,10,10. Thus vectors (3,0),(0,3),(4,1),(1,4), augmented costs 6,6,11,11, and the two extras have reduced charge 1. (Addition may have any positive fee; it is not permitted between menu atoms.)

In class (1,1), L=1: a single extra gives this cost with zero slack; no extras need slack (2,2) costing 8; two or more extras cost at least 2 reduced units. The only minimizing extra multiplicities use one of the two extras. Their corners are exactly (4,1) and (1,4). Therefore within class (1,1), the quotient bound fails precisely at (1,1); it is sharp at all other nonnegative thresholds of that class. At (1,1), bound=5 augmented, actual optimum=11 augmented (10 actual); each extra alone is feasible and axes alone require cost 12. At (4,1) and (1,4) the exact augmented cost is 11; at (4,4) it is 17, via a mixed atom plus the opposite axis. Both corners are necessary and incomparable, so no single shifted orthant describes this equality region. This example has no negative costs, sharing, or incompatible prime residues.

## Independent exact replay

Run the following JavaScript with Node. The executed checks compare the finite formula to a clipped-threshold DP, the quotient to Bellman-Ford using atom and slack edges, and the antichain membership to exact equality. Deterministic random fixtures include equal-efficiency extras. The executed output was 111 menus, 35448 nonzero queries, 23097 equalities, 12351 strict gaps, 1166 total minimal corners across classes, 47 menus with a zero-reduced-charge extra. This is a finite regression, not the proof or a speed benchmark.

```js
const mod=(x,d)=>(x%d+d)%d;
let seed=81239;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let menus=0,checks=0,strict=0,exact=0,corners=0,zero=0;
function run(d,l,extras,N){
 const k=d.length,M=d.reduce((a,b)=>a*b,1),A=d.map((x,i)=>({v:d.map((_,j)=>i===j?x:0),c:x*l[i]})),atoms=[...A,...extras],dot=(v,w)=>v.reduce((s,x,i)=>s+x*w[i],0);
 const idx=(v,b)=>v.reduce((s,x,i)=>s*b[i]+x,0), qs=(b)=>{let out=[];function rec(v){if(v.length===b.length){out.push(v);return}for(let x=0;x<b[v.length];x++)rec([...v,x])}rec([]);return out};
 const R=qs(d),Q=qs(d.map(()=>N+1)),b=d.map(()=>N+1),P=[];
 function en(i,left,v,e){if(i===extras.length){P.push({v,e});return}const a=extras[i],z=a.c-dot(a.v,l);for(let n=0;n<=left;n++)en(i+1,left-n,v.map((x,j)=>x+n*a.v[j]),e+n*z)}
 en(0,M-1,d.map(()=>0),0);
 const records=R.map(r=>{let L=Infinity,cs=[];for(const {v,e} of P){const z=e+dot(v.map((x,i)=>mod(x-r[i],d[i])),l);const h=v.map((x,i)=>Math.max(r[i],x-mod(x-r[i],d[i])));if(z<L){L=z;cs=[]}if(z===L)cs.push(h)}const uniq=[...new Map(cs.map(h=>[h.join(),h])).values()];const min=uniq.filter(h=>!uniq.some(g=>g!==h&&g.every((x,i)=>x<=h[i])));corners+=min.length;return {L,min}});
 const dist=Array(M).fill(Infinity);dist[0]=0;const edges=[...atoms.map(a=>({v:a.v,e:a.c-dot(a.v,l)})),...d.map((_,i)=>({v:d.map((_,j)=>i===j?-1:0),e:l[i]}))];
 for(let j=0;j<M;j++)for(const r of R)for(const a of edges){const u=idx(r,d),v=idx(r.map((x,i)=>mod(x+a.v[i],d[i])),d);dist[v]=Math.min(dist[v],dist[u]+a.e)}
 for(let i=0;i<M;i++)if(dist[i]!==records[i].L)throw Error("quotient");
 const D=Array(Q.length).fill(Infinity);D[0]=0;
 for(const q of Q){if(!q.some(Boolean))continue;const qi=idx(q,b);for(const a of atoms){const t=idx(q.map((x,i)=>Math.max(0,x-a.v[i])),b);if(t!==qi)D[qi]=Math.min(D[qi],a.c+D[t])}
 const f=Math.min(...P.map(({v,e})=>e+dot(v,l)+d.reduce((s,h,i)=>s+h*l[i]*Math.max(0,Math.ceil((q[i]-v[i])/h)),0)));
 const {L,min}=records[idx(q.map((x,i)=>mod(x,d[i])),d)],lb=dot(q,l)+L,ok=min.some(h=>h.every((x,i)=>x<=q[i]));
 if(f!==D[qi]||f<lb||ok!==(f===lb))throw Error(JSON.stringify({d,l,extras,q,f,dp:D[qi],lb,ok}));
 checks++;if(f===lb)exact++;else strict++}
 menus++;if(extras.some(a=>a.c===dot(a.v,l)))zero++;
 return {records,price:q=>D[idx(q,b)]};
}
const fixture=run([3,3],[2,2],[{v:[4,1],c:11},{v:[1,4],c:11}],12);
console.log({fixture:{class11:fixture.records[4],prices:[[1,1],[4,1],[1,4],[4,4]].map(q=>[q,fixture.price(q)])}});
for(let k of [2,3])for(let t=0;t<(k===2?80:30);t++){
 const d=Array.from({length:k},()=>2+rand(k===2?3:2)),l=d.map(()=>1+rand(4)),extras=Array.from({length:k===2?3:2},()=>{const v=d.map(x=>rand(2*x+2));if(!v.some(Boolean))v[0]=1;return {v,c:v.reduce((s,x,i)=>s+x*l[i],0)+rand(5)}});run(d,l,extras,k===2?12:8)}
console.log({menus,checks,exact,strict,corners,zero});
```

## Open next steps

For arbitrary tight bases not containing coordinate axes, a zero-class block need not have a nonnegative tight-coordinate expansion. The bounded replacement proof therefore does not apply directly. Seek an exact boundary decomposition for a general rational cone, or a finite-state method for computing the minimal antichains without enumerating all bounded multiplicities. Neither extension is claimed here.
