# Exact complexity for 2-by-32 and 2-by-64 shifted ternary products

For a=5 or a=6, k,l≥2 and r≥0, set Q=(1+2·3^k)(1+2^a·3^l). Then
```
C(3^r Q)=3(r+k+l)+2a+4.
```
Consequently the stable complexity of Q is 3(k+l)+2a+4. These are respectively the 2-by-32 and 2-by-64 coefficient families. The proof extends [S57's coefficient-16 argument](https://github.com/nazobayrak/Integer-Complexity/blob/1dd2ca3e156e06b34aa4408f704fbc13c95282ea/research-tracks/ic-s57/two-by-sixteen-uniform.md). It bypasses, rather than ignores, S57's obstruction from the possible factor 5. No transfer to exponent 141 is asserted.

## Setup

The witness writes each factor as indicated using at most 2a+4 leaves in addition to the powers of 3. Suppose a formula saved at least one leaf. With ε=δ(2)=log₃(9/8), its optimal defect is strictly below D_a=1+(a+1)ε. This follows from Q>2^(a+1)·3^(k+l). Flatten the top multiplication of an optimal expression and discard units. Each block is an optimal additive-root expression (including the product consisting of one such block), and the defects sum.

## Large block gives an exact parity obstruction

Suppose a block F>128. If its smaller summand x≥4, its defect is at least 4−3log₃2>D_a, since C(x)≥4. If x=2 or 3, the other summand y≥64 gives a lower bound 2−3log₃(67/64)>D_a. Thus F=1+y, y≥128. Writing 3^rQ=WF, with W=1 interpreted as the empty multiplier of cost zero, the combined defect of W and y is below
```
R_a=(a+1)ε + 3 log₃(129/128).
```
Both defects are nonnegative, so each additive-root block in either factor has defect below R_a. Such a block is at most 13: with smaller summand one and y≥13 the defect is at least 1−3log₃(14/13)>R_a; with smaller summand two and y≥4 it is ≥2−3log₃(6/4)>R_a; and with smaller summand ≥3 the bound 3−3log₃2 already exceeds R_a. Exact costs through 13 verify the only qualifying additive blocks are 2,3,4,5 (a=5), or these plus 7,10 (a=6). On this list, factoring into 2,3,5,7 is defect-additive (in particular C(10)=C(2)+C(5)).

Because 3^rQ is odd, W is odd and y is even. The certificate checks R_a<8ε, R_a<2δ(5), R_a<δ(5)+2ε, and R_a<δ(7)+ε. Thus 7 is impossible, there can be at most one 5, and with a 5 the total two-exponent is exactly one. If a 5 belongs to W, write W=5·3^b and y=2·3^d. Since y≥128, d≥1, so removing the external power of 3 gives Q≡5 mod 3, contradicting Q≡1 mod 3. If the 5 belongs to y, then W=3^b, y=10·3^d with d≥1, so the 3-free part of Q−1 is 10.

With no 5, W=3^b and y=2^c·3^d with 1≤c≤7. The only way d=0 and y≥128 is y=128; then the 3-free part of WF is 43, too small to be Q. Thus d≥1, b=r, and the 3-free part of Q−1 is at most 128. But for k<l or l<k, its valuation is min(k,l) and the corresponding normalized value includes the term 2^(a+1)·3^max(k,l)>128. If k=l, the normalized value for a=5 is 34+64·3^k; for a=6 it is 22+128·3^(k−1), since 2+64=66 has valuation 1 and k≥2. Both exceed 128. This rules out both the smooth and the 5 cases.

## All-small branch: finite exact replay

If no block exceeds 128, every block is odd and hence ≤127. Strip true powers of 3 from the *values* after collecting blocks; this is not an assumption of stability or of cost-preserving division for arbitrary inputs. A standalone power-of-3 block uses exact cost 3d and contributes defect zero. Every other odd optimal additive block has defect at least η=1−3log₃(7/6), by the same summand check as S57; the only small exceptional roots are verified directly. Since the total defect is <D_a, at most two such blocks remain for a=5 and three for a=6. It follows that Q≤127² or Q≤127³ respectively. The magnitude inequality leaves three (k,l) pairs for a=5 and fifteen for a=6.

Enumerate the odd blocks through 127 that have an optimal additive root and δ<D_a, then all relevant products of those blocks under the defect and count limits. Exact integer arithmetic checks the strict comparisons by comparing 3^δ, strips 3-powers from each candidate product, and verifies that none of the eighteen targets match. The replay finds 17 and 23 candidate normalized products respectively, excluding the trivial empty product, which is 1 and cannot be a target. This enumeration is exhaustive, not a conjecture extrapolated from small k or r.

The result is proved at ordinary complexity for every r. Taking the minimum of C(3^rQ)−3r then gives stable complexity without an extra stabilization assumption.

    node replay.js | cmp - results.json

The underlying positive formulas and modular valuation screening are project mathematics, not consequences of the geometric-wire preprint.
