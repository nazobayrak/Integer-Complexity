# Coefficient 512: one additional additive layer gives the exact formula

For k,l≥2 and r≥0 let Q=(1+2·3^k)(1+512·3^l). Then
```
C(3^r Q)=3(r+k+l)+22.
```
The stable complexity is 3(k+l)+22. This extends the [128/256 residual ledger](https://github.com/nazobayrak/Integer-Complexity/tree/83ae34a4450dc8268e236256065a485120ebcfef/integer-complexity/mixed-ternary-two-by-128-and-256) beyond residual defect 1, where direct finitely many residual values are no longer sufficient. The decomposition is a concrete low-defect factor/addition argument in the spirit of [Altman's polynomial description](https://doi.org/10.1016/j.tcs.2016.09.005), but does not invoke that classification.

## Outer block and the second layer

The indicated expression gives the upper bound. A one-leaf improvement has defect <D=1+10ε, where ε=log₃(9/8), since Q>1024·3^(k+l). Flatten top multiplication into optimal additive blocks. The minimum positive defect is at least ε: every optimal additive block other than 2,3,4 has defect at least η=1−3log₃(7/6)>ε by the smaller-summand test, while 2 and 4 have defects ε and 2ε. Therefore any value of defect <ε is a power of 3 (an empty multiplier counts as 1).

If F>8192 is an outer block then F=x+y with x=1 or 2. For x≥4 the defect is ≥4−3log₃2>D; for x=3 and y≥4096 it is ≥3−3log₃(4099/4096)>D. In N=WF, if x=2 the combined defect of W,y is <D−2+3log₃(8193/8191)<ε. Then W and y are powers of 3, y>1 and Q would be 2 mod 3, impossible.

We are left with x=1. The combined defect of W,y is <R=10ε+3log₃(8193/8192). Although R>1, any additive block G>1024 inside their top products must be 1+z, because a smaller summand 2 with other summand ≥512 costs defect ≥2−3log₃(514/512)>R, and a smaller summand ≥3 costs ≥3−3log₃2>R. After peeling this G, the combined defect of z and all other blocks is <R−1+3log₃(1025/1024)<ε. They are all powers of 3. Thus G=1+3^j is even and cannot lie inside the odd W. This gives W=3^b and y=3^d(1+3^j), with j≥1. If d=0, then F=2+3^j≡2 mod 3, impossible. Otherwise the 3-free part of Q−1 would have to be 1+3^j. For unequal k,l its residue is 2 modulo 3, ruling this out. For k=l the part is 514+1024·3^k, so equality would require 513+1024·3^k to be a power of 3. The normalized numbers for k=2,3 are 1081 and 1043, while for k>3 the valuation is 3 and the normalized part exceeds 1. Thus the nested case is impossible.

## Bounded residual ledger

If no such G occurs, the replay enumerates admissible optimal additive blocks through 1024, exact normalized values and combined defects as in the prior packet. There are 29 odd/even pairs (w,v) possible for W=3^b w and y=3^d v, with max v=1024. Because y≥8192, d≥2. Therefore b=r and w≡Q≡1 mod 9. This leaves w=1, or the single exceptional pair (w,v)=(19,2). In the first case the normalized Q−1 exceeds 1024 by its explicit expansion, impossible. In the exceptional case the 3-free part of Q−19 must be 38:
- k=2 gives Q−19=19·512·3^l, whose normalized part is 9728.
- k,l≥3 gives Q−19≡−18 mod 27 and hence valuation 2. The putative equation then gives Q=19+38·9=361, too small.
- l=2 and k≥3 gives Q−19=4590+9218·3^k. The valuation is 3 (for k=3, 170+9218=9388 is prime to 3; for k>3 use 170 mod 3). The normalized part exceeds 38.

## No large outer block

Any odd block then has value ≤8191, and at most three blocks can be nonternary since 4η>D. Growth rules out k+l≥19. The exact replay computes ordinary costs through 8192, enumerates all small optimal additive blocks with defect below D, and excludes the remaining 120 (k,l) pairs against the complete normalized-product ledger. The comparisons use rational 3^defect. Taking the stable minimum is now justified by the ordinary equality for every r.

    node replay.js | cmp - results.json

This is positive literal-one arithmetic. It does not use the geometric wire result, change the dyadic frontier, or assert an all-coefficient formula.
