
# Ternary extraction below 21 times the minimum positive defect

Arithmetic Structure and Proofs | 2026-12-14 UTC

This independently reproduces the small ternary-leader classification of [Altman, *Integer Complexity: Algorithms and Computational Results*, Theorem 12](https://math.colgate.edu/~integers/s45/s45.pdf#page=38), with an explicit infinite-tail argument and a short integer-only replay in place of the omitted good-cover computation. It is **not a new stability threshold**. The proof uses the much smaller published classification in [Altman–Zelinsky, Theorem 5.1 and Propositions 5.7–5.16](https://arxiv.org/pdf/1207.4841#page=19); that classification itself is not replayed here. No pure or mixed power frontier changes.

Write C(n) for integer complexity using ones, addition, and multiplication, δ(n)=C(n)−3 log₃(n), and ε=2−3 log₃(2). Call n>3 divisible by 3 **nonextractable** if C(n)<3+C(n/3).

**Theorem.** If δ(n)<21ε and n is nonextractable, then n=321 or n=2049. The minimum nonextractable defect equals δ(2049)=23−3 log₃(2049). This answers the next question in [the IC-09B additive-root report](https://github.com/nazobayrak/Integer-Complexity/blob/076c027019b8a72916d881d3c70a8f2df8d8091c/research-tracks/ic-09b/exact-first-ternary-block.md). In particular 33 is an optimal additive root, but is extractable: C(33)=11 and C(11)=8.

## Eliminate large additive roots

Let n=a+b≥2052, with a≤b, be a multiple of 3 and optimally expressed by the split. The defect identity and nonnegativity give
`δ(n)≥3 log₃(ab/(a+b))≥3 log₃(a/2)`.
Consequently a<2·3^(7ε)<5. If a≥3, then
`δ(n)≥3−3 log₃(2052/2048)>21ε`
since C(a)≥3, a≤4 and n≥2052.

If a=2, then b≡1 mod 3 and
`δ(b)=δ(n)−2+3 log₃(n/b)<21ε−2+3 log₃(2052/2050)<3ε`.
By the published B(3ε) list, a positive number coprime to 3 with this defect is 2 or 4, impossible for this b. Indeed any nonleader is divisible by 3.

If a=1, then b≡2 mod 3 and
`δ(b)<21ε−1+3 log₃(2052/2051)<12ε`.
The only unbounded family in the published B(12ε) list having residue 2 mod 3 is b=2(3^j+1), j≥4; the individual entries have b≤2048 and all other infinite families have residue 1. That family has C(b)=3j+3 by the same classification. But b+1=3(2·3^(j−1)+1) has an expression of cost at most 3j+3, strictly better than C(b)+1. Thus **no** large optimal additive root occurs in this defect interval, even before asking for nonextractability.

## Eliminate large product roots and check the finite part

The exact recurrence over all sums and nontrivial factor pairs through 2049 gives just the two nonextractable n>3 of defect <21ε: (n,C(n),C(n/3))=(321,18,16) and (2049,23,22). Both have defect at least 20ε. The replay also confirms the IC-09B finite check that 33 is the only optimal additive multiple of 3 in [6,33], but does not assert anything about priority of that separate statement.

If there is a larger nonextractable number in the interval, take the least such n. At an optimal product root n=uv, the factors have additive defects, both <21ε. A 3-valued factor, or a 3-divisible extractable factor, immediately yields an expression for n/3 at cost ≤C(n)−3. Otherwise some factor is 321 or 2049 by minimality. The other has defect at least ε (minimum positive defect by the published B(2ε) classification); the only positive integers of zero defect are positive powers of 3, which are ruled out by extraction. Therefore δ(n)≥20ε+ε, contradiction. This proves the classification without an infinite polynomial search. An exact cube-ratio comparison orders the two defects as δ(2049)<δ(321).

**Stable transfer.** An unstable n>1 with stable defect <21ε first stabilizes at 3^k n, k>0. Minimality of k makes that number nonextractable, hence 321 or 2049. Both have 3-adic valuation one. Conversely, the two exact drops prove instability of 107 and 683; their successors 321 and 2049 are stable, since a later first stabilization would be a larger nonextractable multiple of 9 in the interval. This recovers the known sharp strict threshold for n>1. The convention C(1)=1 makes 1 a separate exception.

## Exact replay

The code checks 1,049,600 additive pairs and 5,944 nontrivial factor pairs. It uses BigInt for every defect comparison. The infinite tail is the argument above, not an inference from sampling.

~~~js
const chk=(b)=>{if(!b)throw Error('check');};
const e=(n,k,j)=>{const x=BigInt(n),d=2*j-k;return d>=0?2n**BigInt(3*j)<3n**BigInt(d)*x**3n:3n**BigInt(-d)*2n**BigInt(3*j)<x**3n;};
const C=new Uint8Array(2050), A=new Uint8Array(2050);C[1]=1;let a=0,f=0;for(let n=2;n<=2049;n++){let v=n;for(let j=1;2*j<=n;j++){v=Math.min(v,C[j]+C[n-j]);a++;}A[n]=v;for(let j=2;j*j<=n;j++){if(n%j===0){v=Math.min(v,C[j]+C[n/j]);f++;}}C[n]=v;}
let low=[], add=[];for(let n=6;n<=2049;n+=3){if(C[n]<3+C[n/3]&&e(n,C[n],21))low.push([n,C[n],C[n/3]]);if(n<=33&&C[n]===A[n])add.push(n);}
chk(JSON.stringify(low)===JSON.stringify([[321,18,16],[2049,23,22]]));chk(JSON.stringify(add)==='[33]'&&C[33]===11&&C[11]===8);
chk(2n*3n**14n<5n*2n**21n);
chk(2n**63n*2048n**3n>3n**39n*2052n**3n);
chk(2n**54n*2050n**3n>3n**34n*2052n**3n);
chk(2n**27n*2051n**3n>3n**17n*2052n**3n);
chk(!e(321,18,20)&&!e(2049,23,20));chk(3n**5n*321n**3n<2049n**3n);
console.log(JSON.stringify({low,add,addPairs:a,factorPairs:f}));
~~~

## Drive reconciliation

Checked the canonical project proof register and current migration ledger. Its prime-compatibility section concerns division premiums and screening **below defect 2**, not this explicit ternary extraction proof. No duplicate full statement/proof/replay was identified in the compared material, so no Drive source was removed or edited. Next step: ask whether the same residue method can reach a wider leader interval without importing a higher published good cover, and isolate the first new anchor in the b≡2 branch before enumerating.
