# Leading coefficients at the quadratic half-growth transition

Use strict H_b={n:C(n)≤b, 2n>E(b)} with positive addition and multiplication and literal-one cost. We prove
```
b=3t+2:  |H_b| = (3/4)t² + O(t) = b²/12 + O(b).
b=3t+4:  |H_b| = (9/4)t² + O(t) = b²/4  + O(b).
```
The second line is the budget class b≡1 (the indexing puts E(b−2)=2·3^t). This sharpens the project’s [half-growth grammar](https://github.com/nazobayrak/Integer-Complexity/blob/cfadf4e071fe33be9cc7e7f30a451c8253e37d74/integer-complexity/half-growth-shell-width-transition/README.md) and [width staircase](https://github.com/nazobayrak/Integer-Complexity/blob/38be02269b4b39578c37d470a38e16e17ab73537/integer-complexity/growth-shell-width-staircase/README.md). The coefficient in budget class 1 is three times the coefficient in class 2. No claim about the leading linear coefficient in the other budget class.

## Rigidity of the two-site part

Use the direct half-growth grammar, including its finite-prefix assertions. Declare a unit addition site large only if its predecessor is at least 100. With two independent unbounded exponent indices, there must be two such unit sites: either two outer additions in separate product factors, or one nested in the other. The grammar gives at most two units of removal weight. A large +2 has weight two and only one free exponent. Any bounded predecessor of an outer site has bounded cost by the half-shell condition; for an inner site the same follows from its separate strict two-thirds condition. Thus moving bounded sites into the finite coefficient and cost profiles leaves O(b) possibilities whenever there are fewer than two large unit sites: the only free exponent before the exterior ternary scale costs O(b), and the remaining exact budget determines that exterior scale. Bounded, nonpure product prefixes have finitely many possibilities independent of b, by the normalized-ratio argument in the same grammar.

Remove both large added ones. In a nested pair remove the outer one first; the two ratios of before to after are each at most 101/100, using the original predecessors when their site is removed. At cost b−2 the reduced value is strictly greater than E(b−2)/(101/100)², since E(b)/2=E(b−2) in these two classes. The [strict four-fifths growth lists](https://github.com/nazobayrak/Integer-Complexity/blob/12f6596935accd6e52024194f05965b21319283c/integer-complexity/four-fifths-growth-shell/README.md) show that at these residual budgets (0 or 2 mod 3), every value short of the maximum is at most 8E(b−2)/9. The removal therefore leaves exactly E(b−2).

In the separated case the retained product consists of the external factor and the two predecessors. In the nested case it consists of the external factor, the factor multiplying the inner unit successor, and the inner predecessor. Each of the three factors divides E(b−2). Consequently, writing them as A=a·3^r, U=c·3^u, V=d·3^v, we have r+u+v=t and the coefficient list is either (1,1,1) in class 2 or (2,1,1),(1,2,1),(1,1,2) in class 1. The original is exactly A(U+1)(V+1) or A(U(V+1)+1). Conversely all these displayed forms with r≥0,u,v≥1 are attainable at the budget: start with the corresponding factorization of the maximum at cost b−2 and pay for two unit additions. For upper counting only, allowing u=0 or v=0 enlarges the catalogue by O(t). Discarding u=v in the product lane also costs only O(t).

## Counting distinct values rather than expressions

In the separated case with u≠v the ternary expansion has four nonzero digits at r,r+u,r+v,t. When the external coefficient is 1 or 2 and the predecessors have the same coefficient 1, only the unordered pair {u,v} matters, giving floor((t−1)²/4). When one predecessor has coefficient two it can be designated the first (c=2) without loss, and the middle digit 2 locates that exponent. This contributes t(t−1)/2−floor(t/2) additional distinct values in budget class 1. The two cases in class 1 do not overlap: external two gives four 2's, whereas the labelled predecessor gives two 2's.

In the nested case, the digits at r,r+u,t have coefficients a, ac, acd. They are in {1,2}, determine the coefficient placement and recover the exponents. This gives t(t−1)/2 per coefficient choice. They cannot collide with the four-digit product values. Hence the displayed nondegenerate families in the two classes have exactly floor((t−1)²/4)+t(t−1)/2 and floor((t−1)²/4)+2t(t−1)−floor(t/2) members, respectively. The grammar and rigidity proof leave at most O(t) outside the families. These count values, not attainable formula shapes or residue representatives.

## Replay

    node replay.js | cmp - results.json

Independent exact root DP compared the families at all 78 eligible budgets up to 135: 79,882 distinct structured members matched; the separate remainder was retained, not claimed to be absent. E.g. b=133 has 5,087 members, of which 4,032 lie in the displayed families. The replay covers only these budgets; the asymptotic error bound is the grammar argument above. This does not certify a dyadic exponent or transfer to shared circuits.
