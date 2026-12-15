# Two diagonal atoms: exact multiplicity-pair dominance before threshold queries

Inputs: S63 0f12e683e5f7264182a8f8e315d409dbd7ab3f9c (unequal-axis horizon), d59d795e76b68b4d561692e4fb1f65e43837a4c4 (two-prime cone). General positive weighted arithmetic trees only.

## Grammar and finite horizon

Fix distinct primes p,r and widths d,e>=2. The menu consists of axis subtrees with valuation vectors (d,0),(0,e), augmented charges A,B>0, and two diagonal subtrees with distinct strictly positive integer valuation vectors (u,v),(w,z), augmented charges C,D>0. Formulas are nonempty products of prescribed atoms with independent paid occurrences; no arbitrary operations between atoms. Augmented charge is actual subtree cost plus outer multiplication fee mu>0. Actual nonempty product price equals its augmented charge minus mu. Let a=A/d,b=B/e. Assume positive reduced charges C-au-bv>0 and D-aw-bz>0.

Write J1=lcm(d/gcd(d,u),e/gcd(e,v)), J2=lcm(d/gcd(d,w),e/gcd(e,z)). These are the orders of the diagonal vectors modulo dZ x eZ. A block of J1 copies of atom 1 can be replaced by J1*u/d first-axis atoms and J1*v/e second-axis atoms with the same valuation vector and strictly smaller charge. Ditto atom 2. Hence every optimal formula has multiplicities 0<=i<J1,0<=j<J2. This rectangular precomputation horizon is independent of thresholds. A further optional safe pruning: if a nonzero subpair of a pair has displacement in the axis lattice, replace it by nonnegative axis counts at a strict cost saving (sum of positive reduced charges). We do not use this extra pruning in the reported comparison.

For a pair P=(i,j) define x_P=iu+jw, y_P=iv+jz, c_P=iC+jD. For s,t>=0 not both zero, define R_m(h)=max(0,ceil(h/m)) and
F_P(s,t)=c_P+A R_d(s-x_P)+B R_e(t-y_P).
The exact augmented price H(s,t) is min F_P over the finite pair horizon. The (0,0) multiplicity pair is allowed, representing axis-only completion. We set H(0,0)=0 for the empty demand DP convention, not an actual nonempty product price.

## Exact universal pairwise dominance theorem

For pairs P,Q in the horizon, the following are equivalent:
1. F_P(s,t)<=F_Q(s,t) for every nonnegative integer threshold pair (not both zero).
2. c_P+A R_d(x_Q-x_P)+B R_e(y_Q-y_P)<=c_Q.

Proof of sufficiency: replace Q's diagonal product by P's diagonal product plus the least nonnegative counts of axis atoms required to cover Q's displacement. This supplies at least as much of both valuations, and costs no more, without using negative axis counts. Append Q's existing axis completion. Algebraically R_m(h+k)<=R_m(h)+R_m(k) for signed integers h,k (ceiling subadditivity and nonnegative clipping). For necessity take (s,t)=(x_Q,y_Q): F_Q=c_Q and F_P is exactly the expression in condition 2. If Q is the zero pair, no distinct pair dominates it since c_P>0, and each such pair fails universal dominance at a sufficiently small positive demand where Q can be cheaper? The following correction handles this special case without an assumption: condition 1 is interpreted on the nonnegative quadrant INCLUDING the auxiliary empty demand (0,0), for which F_Q(0,0)=0. On that domain equivalence holds for every pair, including Q=0. For Q nonzero its witnessing demand is nonzero since increments are positive. The algorithm retains Q=0 automatically. We make no necessity claim for domination of Q=0 if the empty demand is excluded.

The rule is stronger than comparing raw reduced charges and unlike residue-only pruning it remains valid at the boundary. For equal lattice residue pairs it specializes to charging positive displacement differences by exact integral axis replacements. Domination is transitive by composition of coverings; equivalently by subadditivity of R. Equal-cost domination requires P to have both coordinates >= Q. Sort by increasing c, then decreasing x+y, then lexicographic pair. Every possible strict dominator precedes its victim; identical displacement and cost can be represented by a single pair. Scan the sorted list, retain a pair only if no already retained pair dominates it. Removed pairs have a surviving covering representative, so the min over retained pairs equals H on every query rectangle. This gives a pairwise irredundant frontier, not a proof that every retained pair is necessary for the global lower envelope (several other pairs might jointly cover its different queries). Sorting plus the naive scan costs O(M^2) comparisons for M=J1*J2, with exact arithmetic. Query cost O(number retained), or tabulate all points of a finite threshold rectangle. It is a preprocessing/query tradeoff, not a claim of sublinear worst-case preprocessing.

## Concrete counterexample to keeping cheapest diagonal

Take primes 5 and 7, widths d=3,e=4, A=6,B=8,C=5,D=8; increments (1,1),(2,1). The common dual is (2,2); reduced charges respectively 1 and 2, so atom 1 is cheaper both in raw and reduced charge. Positive leaf realization: addition and multiplication fee 1 each; atoms (2+123)=125, (12+2389)=2401, (17+18)=35, (82+93)=175, leaf weight pairs (2,2),(3,3),(1,2),(3,3). All labels are units at both primes. Actual atom costs 5,7,4,7.

At threshold (2,1), axis-only price 14, cheapest-diagonal-only price 10, full price 8 (one atom 2). At (3,2), each single-diagonal subgrammar has minimum 14, but both together cost 13 (one of each); actual prices after subtracting mu=1 are 13 versus 12. These statements follow by the finite horizon formula or recurrence below. Thus even choosing one diagonal globally by cheapest reduced charge loses exact joint price, and choosing the better of the two separate subgrammars also fails. No global unrestricted-tree claim.

Each order is 12 in this example, giving 144 initial pairs. The universal dominance scan retains exactly (i,j)=(0,0),(1,0),(0,1),(2,0),(1,1),(2,1), in increasing charge order. This does not require target-specific pruning.

## Runnable exact replay (Node)

```js
'use strict';
const assert=x=>{if(!x)throw Error('check')};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const R=(x,d)=>Math.max(0,Math.ceil(x/d));
function val(n,p){let k=0;while(n%p===0){n/=p;k++}return k}
for(let [x,y,h,j,dx,dy,c] of [[2,123,2,2,3,0,6],[12,2389,3,3,0,4,8],[17,18,1,2,1,1,5],[82,93,3,3,2,1,8]]){
 assert([x,y].every(n=>n%5&&n%7));assert(val(x+y,5)===dx&&val(x+y,7)===dy&&h+j+2===c);
}
function test(d,e,A,B,u,v,C,w,z,D,H=12){
 assert(C*d*e>A*u*e+B*v*d&&D*d*e>A*w*e+B*z*d);
 let L=lcm(d/gcd(d,u),e/gcd(e,v)),M=lcm(d/gcd(d,w),e/gcd(e,z));
 let P=[];
 for(let i=0;i<L;i++)for(let j=0;j<M;j++)P.push({i,j,x:i*u+j*w,y:i*v+j*z,c:i*C+j*D});
 P.sort((p,q)=>p.c-q.c||q.x+q.y-p.x-p.y||p.i-q.i||p.j-q.j);
 let keep=[];
 for(let q of P)if(!keep.some(p=>p.c+A*R(q.x-p.x,d)+B*R(q.y-p.y,e)<=q.c))keep.push(q);
 let T=Array.from({length:H+1},()=>Array(H+1).fill(0)),atoms=[[d,0,A],[0,e,B],[u,v,C],[w,z,D]];
 let n=0,onlyCheapFails=0;
 for(let s=0;s<=H;s++)for(let t=0;t<=H;t++){
  if(!s&&!t)continue;
  T[s][t]=Math.min(...atoms.filter(([x,y])=>(s&&x)||(t&&y)).map(([x,y,c])=>c+T[Math.max(0,s-x)][Math.max(0,t-y)]));
  let f=p=>p.c+A*R(s-p.x,d)+B*R(t-p.y,e);
  let h=Math.min(...keep.map(f)),full=Math.min(...P.map(f));
  assert(h===T[s][t]&&full===h);
  if(Math.min(...P.filter(p=>p.j===0).map(f))>h)onlyCheapFails++;
  n++;
 }
 return {n,raw:P.length,kept:keep.length,onlyCheapFails,keep,T,P};
}
let totals={menus:0,n:0,raw:0,kept:0,onlyCheapFails:0};
for(let d=2;d<=5;d++)for(let e=2;e<=5;e++){
 if(d===e)continue;
 for(let A of [4,7])for(let B of [5,8])for(let [u,v,w,z] of [[1,1,2,1],[1,2,2,1],[2,1,1,3]])for(let h of [1,3]){
  let C=Math.floor(A*u/d+B*v/e)+h,D=Math.floor(A*w/d+B*z/e)+h+1;
  let q=test(d,e,A,B,u,v,C,w,z,D);totals.menus++;
  for(let k of ["n","raw","kept","onlyCheapFails"])totals[k]+=q[k];
 }
}
assert(totals.menus===288&&totals.n===48384&&totals.raw===31392&&totals.kept===1356&&totals.onlyCheapFails===5659);
let q=test(3,4,6,8,1,1,5,2,1,8);
assert(q.raw===144&&q.kept===6&&q.T[2][1]===8&&q.T[3][2]===13);
for(let [s,t,c1,c2] of [[2,1,10,8],[3,2,14,14]]){
 let f=p=>p.c+6*R(s-p.x,3)+8*R(t-p.y,4);
 assert(Math.min(...q.P.filter(p=>p.j===0).map(f))===c1);
 assert(Math.min(...q.P.filter(p=>p.i===0).map(f))===c2);
}
console.log(totals);
```

Executed the covering recurrence and pruned/unpruned comparison for 288 abstract charged menus across 48,384 nonzero threshold pairs (0..12 in each coordinate), zero mismatches. Total horizon pairs 31,392 reduced to 1,356. The 5,659 failures count dropping atom 2, not necessarily the cheapest in every abstract menu; only the explicit witness is claimed cheapest in both senses. The explicit witness prices and frontier were separately computed. All integers in the replay are within safe exact JS integer ranges. Combined script not separately executed as a file. No literature priority claim. Only this S63 file written; no Drive, shared indexes, Codex, or new chats.
