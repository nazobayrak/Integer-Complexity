# General d-axis and diagonal price: exact surcharge and cooperative steps

Inputs: 76648c8a2a0aaeccf520a2e7c0783be20ceed1f1 (S63 two-prime binomial menu) and d59d795e76b68b4d561692e4fb1f65e43837a4c4 (finite-menu cone theorem). General positive weighted arithmetic trees, no literal-one model. We allow unequal axis charges, and separately identify symmetric-axis smallest examples.

## Hypotheses and exact price

Fix distinct primes p,r, integer d>=3, a reusable menu of three fixed positive subtrees with exact valuation vectors (d,0),(0,d),(1,1) and positive augmented charges A,B,C. A tree is a nonempty binary product of menu atoms, with independent occurrences, no other operations between atoms, and multiplication fee mu>0. Augmented charges are actual subtree charges plus mu; actual price is augmented total minus mu. Take integer nonnegative thresholds s,t, not both zero. Let H(s,t) denote minimum augmented covering cost. Assume C>(A+B)/d, so the diagonal reduced charge epsilon=C-(A+B)/d is strictly positive for the dual (A/d,B/d).

For k diagonal atoms, minimum cost is
F(k)=k C + A max(0,ceil((s-k)/d)) + B max(0,ceil((t-k)/d)).
If k>=d, replace d diagonal atoms by one of each axis atom. The valuation is unchanged and cost decreases by d C-A-B>0. Thus all optimum k satisfy 0<=k<d.

Write u=s mod d, v=t mod d and H0=A ceil(s/d)+B ceil(t/d). For 0<=k<d,
F(k)=H0+k C-A 1_{0<u<=k}-B 1_{0<v<=k}.
This also holds when either threshold is zero or smaller than k: the clipped ceiling is zero there. Between positive residues the cost strictly increases. Hence only k=0 and the nonzero members of {u,v} need be considered. The exact formula is
H=H0-max_{k in {0,u,v}} (A 1_{0<u<=k}+B 1_{0<v<=k}-k C).
In particular the finite minimum has at most three candidates independent of d and of thresholds.

## Joint surcharge, cone interpretation and subadditivity

Let a=A/d,b=B/d and use [x]_d for least nonnegative residue. Then
H(s,t)=a s+b t+D(u,v),
D(u,v)=min_{0<=k<d} {k epsilon+a[k-u]_d+b[k-v]_d}.
This follows directly from F by expanding the ceilings; all quantities are exact. Alternatively the tight lattice is d Z^2; reduced steps are the diagonal (1,1) of price epsilon and slack -e1,-e2 of prices a,b. A path with k diagonal steps needs at least [k-u]_d and [k-v]_d slack steps, and k can be reduced modulo d with a strict reduction in price. This gives exactly the quotient shortest distance. The witness is realizable at every nonnegative threshold by the clipped-ceiling formula: unlike the general cone theorem, no extra interior condition is needed. The surcharge D is subadditive on the finite quotient by concatenating shortest paths; no claim that it is additive or strictly subadditive in every direction.

## Necessary and sufficient strict improvements

For 0<u<v, diagonal steps strictly improve axis-only H0 iff u C<A OR v C<A+B. For 0<v<u swap A,B and u,v. For u=v=k>0, iff k C<A+B. If just u>0, iff u C<A; if just v>0 iff v C<B. If u=v=0, impossible. Equalities are ties, not strict improvements. These are all cases, proved by evaluating the at-most-three candidate formula. Some target has strict improvement iff C<A+B (witness (1,1)); if C>=A+B no possible saving exceeds A+B. Combined with positive reduced charge the nontrivial regime is (A+B)/d<C<A+B.

For equal residues k>0, D(k,k)=min(k epsilon,(d-k)(a+b)). Thus k consecutive diagonal steps improve exactly when k epsilon<(d-k)(a+b). A single diagonal step for k>=2 eliminates neither axis atom and strictly worsens cost. In particular the first collective improvement with no single-step improvement on equal positive residues is k=2, possible iff (A+B)/d<C<(A+B)/2. The interval is nonempty exactly for d>2. This also identifies why the d=2 example cannot exhibit a genuinely multi-diagonal optimum.

## Minimal cooperative witnesses (precise notions of minimality)

Call a target cooperative if both thresholds are positive, H<H0, but F(1)>=H0 (a single diagonal cannot improve). Among d>=3, the smallest d is 3; at d=2 no optimal k>=2 exists. No cooperative positive target of sum 2 exists, since (1,1) has only k=0,1 as relevant candidates. With unequal axis charges, sum 3 is possible: d=3, A=4,B=7,C=5, thresholds (1,2). Positive reduced charge 5-11/3=4/3. F(0)=11, F(1)=12, F(2)=10. Two diagonal atoms strictly improve while one worsens. This proves minimality in d and positive threshold sum (and number of useful steps); no minimization of numerical leaf values or arbitrary weight scales claimed.

In the symmetric case A=B=Q, positive threshold sum 3 gives (1,2) or (2,1). For cooperation one needs C>=Q and 2C<2Q simultaneously, impossible. Hence sum 4 is smallest for symmetric charges. At d=3,Q=6,C=5, target (2,2), F(0)=12,F(1)=17,F(2)=10, epsilon=1. All other k are dominated by removing triples. The same symmetric menu at (1,2) already has a two-step optimum (cost 10 versus one-step 11), but is not cooperative under the definition because one step improves the axis-only cost 12. This separates "requires multiple steps for optimum" from "no one-step gain at all."

## Positive weighted realizations
Use p=5,r=7, alpha=mu=1. A=(2+123)=125, B=(11+332)=343, C=(12+23)=35; all six labels are units at both primes. For asymmetric example declare leaf weights respectively (1,1),(2,3),(1,2), yielding augmented charges 4,7,5 (actual 3,6,4). For symmetric example use (2,2),(2,2),(1,2), yielding 6,6,5. Nonempty products of these three prescribed atoms only. At asymmetric (1,2) actual axis-only cost 10, one diagonal cost 11, two diagonal cost 9. At symmetric (2,2) actual costs 11,16,9. These are not unrestricted optimum costs.

## Exact replay (Node)
```js
const assert=x=>{if(!x)throw Error('check')};
function val(n,p){let k=0;while(n%p===0n){n/=p;k++}return k}
for(const [weights,costs] of [
 [[[1,1],[2,3],[1,2]],[4,7,5]],
 [[[2,2],[2,2],[1,2]],[6,6,5]]
]){
 const atoms=[[2,123],[11,332],[12,23]],vv=[[3,0],[0,3],[1,1]];
 atoms.forEach(([x,y],i)=>{assert([x,y].every(n=>n%5&&n%7));assert(val(x+y,5)===vv[i][0]&&val(x+y,7)===vv[i][1]);assert(weights[i][0]+weights[i][1]+2===costs[i])});
}
let checks=0,strict=0,coal=0;
for(let d=3;d<=9;d++)for(let A=3;A<=12;A++)for(let B=3;B<=12;B++)for(let C=1;C<=15;C++){
 if(d*C<=A+B)continue;
 let D=Array.from({length:17},()=>Array(17).fill(0));
 for(let s=0;s<=16;s++)for(let t=0;t<=16;t++){
  if(!s&&!t)continue;
  let z=[];if(s)z.push(A+D[Math.max(0,s-d)][t]);if(t)z.push(B+D[s][Math.max(0,t-d)]);
  z.push(C+D[Math.max(0,s-1)][Math.max(0,t-1)]);D[s][t]=Math.min(...z);
  let H0=A*Math.ceil(s/d)+B*Math.ceil(t/d),u=s%d,v=t%d;
  let ks=[0,...new Set([u,v].filter(x=>x>0))];
  let f=k=>k*C+A*Math.max(0,Math.ceil((s-k)/d))+B*Math.max(0,Math.ceil((t-k)/d));
  let h=Math.min(...ks.map(f)),h2=Math.min(...Array.from({length:d},(_,k)=>f(k)));
  assert(h===D[s][t]&&h===h2);
  checks++;if(h<H0)strict++;if(s&&t&&f(1)>=H0&&h<H0)coal++;
 }
}
assert(checks===2531520&&strict===460373&&coal===126480);
console.log({checks,strict,coal});
```
Executed the covering recurrence and both finite-minimum comparisons across all 2,531,520 nonzero threshold/configuration pairs in this turn, zero mismatches. Also checked both positive weighted realizations explicitly. Counts are for abstract charged menus, including charges not necessarily realizable by the specific alpha=mu=1 two-leaf realization. The combined replay script was not separately run as a file. No priority or unrestricted arithmetic-tree assertion. No changes outside S63; no new chats, Codex, Drive or shared indexes.
