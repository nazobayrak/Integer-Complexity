# S66 follow-up: separated ports and prime-power cut profiles

Merge with S66 README (blob 2fde499d0711a5e2435959b4666e32d035894e11) and the grounded cycle matrix from [the grounded K4 theorem, row four](../../shared-circuits/grounded-k4.md). The OpenAI primary source (blob 0a77d073455e0aad605714aed0fc009598b633a6), proof of Theorem labelled thm:cut, already gives group-code cut rank |proj_S C||proj_T C|/|C| and credits Forney–Trott. We do not claim that general theorem as new. Specialization below permits computing separated-port profiles without materializing a tensor.

Let C={(x,Ax)} over R=Z/q. Split ports into S=(input I, output J) and complement (Ic,Jc). Projection to S has cardinality q^|I| |im A[J,Ic]|: after fixing x_I, subtract A[J,I]x_I from y_J. Similarly the complementary projection has q^|Ic| |im A[Jc,I]|. Since |C|=q^d, the exact flattening rank, over any field, is

rank_S = |im A[J,Ic]| |im A[Jc,I]|.

Empty matrices have image size 1. This also follows by local basis permutations removing the two same-side blocks; the remaining relation is a product of two crossed relation matrices. Thus at p^k the log_p cut rank is the sum of max(k-v_p(s),0) over nonzero Smith factors of the two crossed blocks. The eventual slope is their combined rational rank. The deficit from that slope times k is the sum of min(k,v_p(s)). Its limiting value measures total valuations, not necessarily the largest Smith factor of the full A. The all-input/all-output cut recovers the original S66 invariant. Other cuts may involve entirely different determinantal divisors.

OpenAI's group-code geometric formula (eq:code-cut, eq:unsigned-cut-rank) integrates log_2 cut rank against Gaussian projection thresholds, with coefficient sqrt(2pi)/2. Substitution of the crossed-block formula computes that functional on the separated relation tensor directly from submatrix Smith profiles. This is the source's geometric functional, not a claim that the minimum exact separated-wire realization equals it. Nor is an integral over cuts necessarily an injective encoding of Smith profiles. At fixed placement, subtracting the value from the corresponding integrated eventual slopes times k log_2 p gives a nonnegative weighted sum of truncated valuations. It is nondecreasing, concave in integer k, and eventually constant; this follows cutwise and there are finitely many cuts. For arbitrary placements these weights are geometric, not leaf counts.

## Grounded replay

Use W=[[1,1,1],[-2,-1,4],[2,-4,1]] as in S66. Across all 31 nontrivial unordered cuts of six ports, rank histograms (rank: multiplicity):
q=5: 5:8,25:19,125:4.
q=25: 25:6,125:2,625:13,3125:6,15625:4.
q=7: 7:6,49:16,343:9.
q=49: 49:6,2401:15,16807:1,117649:9.

These were enumerated by modular images of crossed blocks, not by dense tensor construction. In particular at q=5 some separated cuts have rank 125 although the grouped torsion-sensitive cut has rank 25. Therefore substituting the grouped rank for all geometric cuts is invalid.

Replay (Node):
```js
const A=[[1,1,1],[-2,-1,4],[2,-4,1]];
function im(rows,cols,q){
 let S=new Set();
 for(let t=0;t<q**cols.length;t++){
  let z=t,x=cols.map(()=>{let a=z%q;z=Math.floor(z/q);return a});
  S.add(rows.map(i=>((cols.reduce((s,j,k)=>s+A[i][j]*x[k],0)%q)+q)%q).join());
 }
 return S.size;
}
for(let q of [5,25,7,49]){
 let hist={};
 for(let m=1;m<32;m++){
  let I=[0,1,2].filter(i=>m>>i&1),J=[0,1,2].filter(i=>m>>(i+3)&1);
  let Ic=[0,1,2].filter(i=>!I.includes(i)),Jc=[0,1,2].filter(i=>!J.includes(i));
  let r=im(J,Ic,q)*im(Jc,I,q);hist[r]=(hist[r]||0)+1;
 }
 console.log(q,hist);
}
```

Scope: six reduced cycle ports; original full helper-port geometry is not invariant under nonlocal Smith/tree elimination. No full family replay, exact separated-wire upper bound, or integer-complexity claim. Repository search for 'Smith torsion cut rank' returned no results; not a comprehensive novelty audit. No shared index changes.
