# IC S16: effective uniform ternary stability

Input: 74f87c7144a3e072031e2e0c730266ba67089a00, research-tracks/ic-s15/eventual-exact-cost-and-stability-synthesis-2026-12-14.md. We do not replay its subsequence proof. Instead we give a complete elementary charged-addend alternative to generating the degree-one cover.

**Theorem.** For j >= 129 and every r >= 0, C(3^r(33+32*3^j)) = 3(r+j)+12. This is a conservative sufficient onset, not a minimal one. Ordinary quotient optimality is outside scope.

Write delta(n)=C(n)-3 log_3(n), s=11-15 log_3(2). The known expression 1+32*(1+3^j) gives the upper bound (multiply by 3^r only when r>0). Any saving implies delta(n)<s<8/5; the last inequality follows from 2^75>3^47.

In an optimal expression every subtree is optimal. Multiplication adds defects exactly. At an addition a+b with a>=b, the exact defect identity is delta(a+b)=delta(a)+C(b)-3 log_3(1+b/a). Whenever the parent has defect <s, nonnegative delta(a) gives C(b)<s+3 log_3(2)<4, using 2^12>3^7. Thus b<=3 by the growth bound. If a>=100, the logarithmic correction is <1/10, by 103^30<3*100^30. Hence the addition charges >9/10 beyond delta(a), and b must equal 1 (otherwise the charge exceeds 19/10). In particular the retained child has smaller defect. Call these large additions.

Recursively split multiplication nodes, stop at addition nodes with a<100 (their values are <=102), stop at leaves, and at large additions retain the larger child and charge the increment just proved. Every visited node has defect <s by induction; the discarded small child of a large addition is exactly 1. The exact telescoping identity expresses root defect as sum of terminal defects plus large-addition charges. All summands nonnegative. Consequently at most one large addition occurs. The small terminal values are <=102, and each terminal not a positive power of 3 has defect >1/10. For 1 this is immediate. For 2..102 excluding 3,9,27,81, the exact DP check below proves n^30<3^(10*C(n)-1). Therefore there are at most 15 such terminals, with product <=102^15<3^64. Powers of 3 have zero defect and are collected into exponents. No bound on their number is required.

If no large addition occurs, n=3^e D with D<=102^15. Its prime-to-three part is at most D. For j>=2, v_3(N_j)=1 and the prime-to-three part of n is Q_j=11+32*3^(j-1), impossible for j>=129.

If one large addition occurs, flatten multiplication above and below it to get n=3^e D(E*3^u+1), with e,u>=0, positive D,E and DE<=102^15<3^64. Empty products equal 1. This covers every tree, not just a chosen set of linear pairs; no optimality assertion for the compressed constants is needed. If u<64, Q_j<=D(E*3^u+1)<=2 DE*3^u<2*3^127<3^128, impossible for j>=129. Otherwise u>=64, so the bracket is coprime to 3. Let D0=D/3^v_3(D). Removing the full power of 3 gives Q_j=D0(E*3^u+1). Reducing modulo 3^64 yields D0 congruent to 11, since j-1>=64. As 1<=D0<3^64, D0=11. But Q_j=11+32*3^(j-1) is not divisible by 11. Contradiction. This excludes every saving uniformly in r. The proof does not assume the eventual quotient formula or use finite tests of the target family.

## Exact replay

The following JavaScript was executed for the small terminal defect check and size bound; all comparisons passed. The recurrence is exhaustive by the optimal root split, with all unordered additive and nontrivial multiplicative pairs included.

```js
let C=[0,1];
for(let n=2;n<=102;n++){
  let c=n;
  for(let a=1;a<=n/2;a++) c=Math.min(c,C[a]+C[n-a]);
  for(let a=2;a*a<=n;a++) if(n%a===0) c=Math.min(c,C[a]+C[n/a]);
  C.push(c);
}
for(let n=2;n<=102;n++)
  if(![3,9,27,81].includes(n))
    if(!(BigInt(n)**30n<3n**BigInt(10*C[n]-1))) throw Error(String(n));
if(!(102n**15n<3n**64n)) throw Error("size");
if(!(2n**75n>3n**47n)) throw Error("s");
if(!(2n**12n>3n**7n)) throw Error("small addend");
if(!(103n**30n<3n*100n**30n)) throw Error("charge");
```

The Altman theorem 4.9 (arXiv:1603.06122) was inspected for context, but is not a dependency of this proof. The cutoff 100 and coarse size bound were chosen for simplicity; no minimal onset is claimed. No Drive or shared-index changes.
