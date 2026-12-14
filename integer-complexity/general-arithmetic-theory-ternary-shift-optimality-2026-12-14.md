# Exact complexity of 3^k + 2

General Arithmetic Theory | 2026-12-14 UTC.

**Result.** C(3^k + 2) = 3k + 2 for every integer k ≥ 1. This resolves the base-family question left open in the [ternary shift construction](../research-tracks/ic-09a/ternary-shift-square.md). The main step reuses the independently checked nondivisible-by-three bounds in [IC-09C](../research-tracks/ic-09c/symbolic-envelope-IC-20B.md), not a transfer from the two-factor theorem's residue-1 conclusion alone.

## Proof

Write 3^k as the product of k separate three-one sums, and then add two ones, proving the upper bound. For k≥11, suppose a formula for 3^k+2 costs at most l=3k+1. Pad using multiplication by literal one until it costs exactly l. Its value is not divisible by 3.

At a product root both child values are nondivisible by 3 and one child has at least 17 leaves. Apply Lemma B of the cited proof to that child: the cube of its value is at most (3/8) times three to its leaf count. Apply Lemma A to the other child, with constant 8/9. Their product then has cube at most (3/8)(8/9)3^l=3^(l−1), so has value at most 3^k, a contradiction.

At an additive root let i be the smaller child cost. If i=1, the larger child has value at most 3^k by the classical growth theorem. The sum is at most 3^k+1. If i≥2, convexity of 3^(t/3)+3^((l−t)/3) on 2≤t≤l−2 gives
`V/3^(l/3) ≤ 3^(−2/3)+3^(−(l−2)/3) < 0.491 < 3^(−1/3)`
for l≥34. Thus the sum is again too small. This shows more generally that every positive integer N not divisible by 3 with N>3^k+1 has C(N)≥3k+2 for k≥11.

For k=1,2,4,…,10 compute the exact residue-2 envelope modulo 3 at budget 3k+1 with the positive-tree recurrence, and compare to 3^k+2. At k=3 that envelope is 32, above the target 29, so use the complete sum/proper-divisor recurrence through 29; it gives C(29)=11. This illustrates a failed residue screen, not a failure of the theorem.

## Replay of all finite work

~~~js
const assert = require('node:assert/strict');
const D=Array.from({length:32},()=>[0n,0n,0n]); D[1][1]=1n;
for(let l=2;l<=31;l++) for(let i=1;i<=l/2;i++)
  for(const x of D[i]) if(x) for(const y of D[l-i]) if(y)
    for(const v of [x+y,x*y]) {const r=Number(v%3n);if(v>D[l][r])D[l][r]=v;}
for(let k=1;k<=10;k++) if(k!==3) assert(D[3*k+1][2]<3n**BigInt(k)+2n);
assert.equal(D[10][2],32n);
const C=[0,1];
for(let n=2;n<=29;n++){
  let best=n;
  for(let i=1;i<=Math.floor(n/2);i++) {
    best=Math.min(best,C[i]+C[n-i]);
    if(i>1&&n%i===0)best=Math.min(best,C[i]+C[n/i]);
  }
  C.push(best);
}
assert.equal(C[29],11);
~~~

The recurrence is exact because positive sums and products are monotone, preserve residue under replacing a child with a maximal witness in its residue, and every expression has a root split. Smaller budgets are included by padding with ones. Arithmetic was independently evaluated for the finite cases. The theorem gives no formula for arbitrary fixed shifts, and k=0 was intentionally not included (C(3)=3). No Drive edits: the related general-theory Drive entries are preserved canonical-Git pointers; this is new proof work in Git.

Next: quantify the same symbolic argument for fixed residues mod 9, where a ternary shift by a multiple of 3 does not become the same mod-3 problem.
