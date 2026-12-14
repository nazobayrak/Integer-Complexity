# S45 — nested valuation
Base: 9a76c179aef62876b33124208cbe488166306d18, arithmetic-trees/marked-atom-histogram-sieve README and replay inspected. No full census replay or marginal exclusion count claimed.

For odd N=M(1+Q), M odd divides N and v2(Q)=v2(N-M). If Q=B product_i(X_i+Y_i), with product-only children and r singleton additions, at most t singleton factors can contain an even atom when t even occurrences are available there. Every other factor is even. Thus v2(N-M)>=v2(B)+max(0,r-t). Even atoms in B consume inventory and contribute their valuations; external even atoms are impossible. More precisely each singleton with child valuations a,b has valuation min(a,b) if unequal, and at least a+1 if equal. This proof uses disjoint occurrences, not distinct literal values.

Control: N=3^200-2^200 has ternary digit sum 291, N mod 64=33, N mod 3=2, N mod 17=15. With one 17 and seven unit adds the term threshold is 59 since max coefficient digit sum is 5. The odd top product has no singleton; partitions 5+2 and 4+3 give at most 51 and 45 terms, so only a seven-add block is possible. Its root is a unit addition (under the given all-unit normalization). The child needs >=58 terms; six additions have maximum 64, and any nonsingleton top block reduces this to <=48 (a two-add block and four singleton blocks). Thus six singleton factors. No external 3 or 17, so M=1. Six odd+odd factors contradict v2(N-1)=5.

Sharp mixed-atom alternative (not a census): set Q=(1+17*81)(1+81)^(5-t)(1+2*81)^t, t=0,1,2, N'=1+Q. All seven additions are unit additions with large operands >45. Exactly one 17, t literal 2 occurrences, other atoms 3. All occurrences are disjoint. Q has 64 formal terms, N' 65. v2(Q)=6-t exactly, so the loss of one valuation per even occurrence cannot be improved universally even in this normalized shape. For t=2 replace one (1+81) by (1+243); v2(Q)=5 exactly. These are structural counterexamples, not representations of N or budget-608 witnesses. Coefficient digit sums for 1,2,4,17,34,68 are 1,2,2,5,4,6. The mixed examples meet the crude term threshold (65*5 or 65*6 >=291), but no claim of passing the marked spectrum or charge census. Exact checks below can be run in Node.

```js
const assert=require('node:assert/strict');
const v=x=>{let k=0;while(x%2n===0n){k++;x/=2n;}return k;};
const d=x=>{let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;};
const N=3n**200n-2n**200n;
assert.equal(d(N),291);assert.equal(N%64n,33n);
assert.equal(N%3n,2n);assert.equal(N%17n,15n);
for(let t=0;t<=2;t++){
 const Q=1378n*82n**BigInt(5-t)*163n**BigInt(t);
 assert.equal(v(Q),6-t);
}
assert.equal(v(1378n*244n*82n**2n*163n**2n),5);
assert.deepEqual([1n,2n,4n,17n,34n,68n].map(d),[1,2,2,5,4,6]);
```

Future exact screen: retain residue signatures of actual odd atom products modulo 2^(v2(N-M)+1), or enumerate allocations of even marks to the singleton children and B. A marked spectrum alone does not determine valuation: 1+81 and 1+243 have identical even-mark spectra but different valuations. Do not prune by coefficient dominance across differing residue signatures. No trial closure, dyadic bound, or new matched census count.
