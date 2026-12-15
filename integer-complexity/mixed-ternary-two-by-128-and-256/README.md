# Exact complexity for 2-by-128 and 2-by-256 shifted ternary products

For a=7 or 8 and every k,l≥2, r≥0, let Q=(1+2·3^k)(1+2^a·3^l). Then
```
C(3^r Q)=3(r+k+l)+2a+4.
```
Thus the exact additive constants are 18 and 20, and the stable complexities follow for r→∞ (indeed all r give the same normalized cost). Together with the [32/64 packet](https://github.com/nazobayrak/Integer-Complexity/tree/bb58039b62553a1b9f0df431f80471ac994eff6f/integer-complexity/mixed-ternary-two-by-32-and-64) and [S57's lower-coefficient results](https://github.com/nazobayrak/Integer-Complexity/tree/1dd2ca3e156e06b34aa4408f704fbc13c95282ea/research-tracks/ic-s57), this covers the verified cases a=2 through 8. No dyadic claim.

## Exact two-profile residual ledger

The displayed upper bound is the natural formula. A cheaper competitor must have defect below D_a=1+(a+1)ε, with ε=log₃(9/8), because Q>2^(a+1)·3^(k+l). Flatten the optimal top multiplication; additive-root blocks have nonnegative defects summing to the defect of the target. Set Y=4096. If a block F>Y occurs, it must be 1+y: a smaller summand ≥4 gives defect at least 4−3log₃2>D_a; a smaller summand 2 or 3 has an opposite summand ≥2048 and gives defect at least 2−3log₃(2051/2048)>D_a. Hence y≥Y. In 3^rQ=WF, the total defect allowed for W and y is less than
```
R_a=(a+1)ε+3 log₃((Y+1)/Y) < 1.
```

Enumerate **normalized values together with their best permitted additive-block defect**, not a separate set of possible factors or a projected valuation class. For each admissible additive-root block in W or y:
- With smaller summand one the extra defect is at least 1−3log₃(1+1/u), where u is the larger summand. At the exact cutoff h this is at least R_a. Thus such a block is at most h (19 for a=7, 79 for a=8).
- A smaller summand 2 with larger summand ≥5 gives defect at least 2−3log₃(7/5)>R_a. The leftover small cases are checked exactly (6 has no optimal additive root).
- A smaller summand ≥3 gives defect at least 3−3log₃2>R_a.

Discard pure ternary-power blocks, which contribute defect zero after removing their exact cost and contribute normalized value one. For all other admissible blocks enumerate the multisets below total R_a. This terminates because the finite list has strictly positive defects. If different products normalize to the same integer, retain the least defect: this is an exact necessary profile ledger that can only make the paired filter more permissive. Certify all comparisons by comparing rational 3^defect, never logarithms. Pair an odd normalized multiplier w with an even normalized predecessor v at combined defect below R_a, using exact parity of N and 1+y. The replay finds all 14/19 allowed paired profiles, respectively. Every allowed odd multiplier congruent to 1 mod 9 is **w=1**. The largest possible v is respectively 256 and 512.

Write W=3^b w and y=3^d v. Since y≥4096 and 3v<4096, d≥2. Then 1+y≡1 mod 9, so b=r and Q≡w mod 9. As k,l≥2, Q≡1 mod 9. Thus w=1 and the 3-free part of Q−1 would have to be v. But if k≠l its valuation is min(k,l) and its 3-free part exceeds 2^(a+1)·3^max(k,l). If k=l, the valuation of 2+2^a is u=0 or 1 respectively; because k≥2, the 3-free part of Q−1 exceeds 2^(a+1)·3^(k−u). Both bounds exceed the residual profile cap. This excludes every large block.

## All-small branch

If all blocks are ≤4096, oddness bounds them by 4095. Every nonternary odd optimal additive block has defect at least η=1−3log₃(7/6), by the same elementary summand check as in S57, including the exact small cases. The trial allows at most three such blocks. Their normalized product is Q, so Q≤4095³. Growth alone settles k+l≥18. For the 105 exponent pairs below that cutoff in each family, the replay builds the full normalized product ledger: exact ordinary costs through 4096, exact optimal-additive-root flags, and all qualifying multisets below D_a. Neither target list intersects the corresponding 72-/95-entry table (which includes 1). Thus the lower bound holds for all r without assuming stability.

    node replay.js | cmp - results.json

The same residual-finiteness step stops being automatic at a=9: the large-block residual tends to 10ε>1, and the elementary +1 argument no longer gives a finite cap on additive-block values. This is a proof-method boundary, not a counterexample to the formula.
