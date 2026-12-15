# Eventual exact residue counts above half-maximal growth

For fixed 1/2<θ<1, fixed modulus m and b=3K+s, the number of distinct integers n≡u (mod m) with C(n)≤b and n>θE(b) is eventually **exactly affine in K on each class K mod p**, where p=ord_q(3), m=3^α q, (q,3)=1, and p=1 if q=1. The constant coefficient, not just the leading slope, is periodic. In particular exact nonemptiness is ultimately periodic, even in a zero-slope residue; the slope by itself still cannot certify an empty fiber.

## From the grammar to disjoint ranges

Use the [above-half exact grammar](https://github.com/nazobayrak/Integer-Complexity/blob/cfadf4e071fe33be9cc7e7f30a451c8253e37d74/integer-complexity/half-growth-shell-width-transition/README.md). For fixed θ, choose fixed cutoffs. After absorption of small nonpure atoms, either there is just a finite prefix times a pure ternary factor, or at most one large additive atom, of the form v·3^j+1 with v in a finite list of budgeted prefixes. Everything outside it is u·3^r with u in a separate finite list of budgeted prefixes. For each such choice the exact budget forces j+r=K+c for some fixed integer c, with j,r bounded below by fixed integers. Small bounded additive sites are included in the prefix. It is safe to include every syntactically constructible template of this form before testing the shell inequality: its cost is the stated cost regardless of how it was obtained. For a fixed s this gives finitely many forms D·3^K and
```
A·3^K + f·3^r,   lower ≤ r ≤ K+upper,
```
with fixed rational leading coefficients (denominators powers of 3). Absorb powers of 3 out of f into r, so f is a positive integer not divisible by 3. For A at or above θE(3K+s)/3^K, the whole interval passes. For A below it, the shell inequality cuts the interval to r≥K+c' with a constant c' (the threshold is fixed). This last case contributes only finitely many additional monomials D·3^K.

Choose a constant h large enough that for all families with r≤K−h the correction divided by 3^K is smaller than the least positive gap between distinct A coefficients. The remaining families with different A now have disjoint ranges. For the same A, different normalized f cannot collide, and identical (A,f) have a union of integer intervals. The unbounded intervals share a middle interval for large K, so their union eventually has one fixed lower endpoint and an upper endpoint K+constant. Put all removed tails r>K−h into the finite monomial list D·3^K and merge equal monomials. A monomial from this list can collide with a retained family only if D>A and D−A=f·3^j for some fixed integer j, since then r=K+j. For large K that index is above the fixed lower endpoint, and whether it is below the upper endpoint depends only on j and the constant shift. Thus discard monomials that eventually collide with a retained family, independently of K. The result is an exact disjoint union for all sufficiently large K.

Modulo 3^α all leading terms vanish for large K, and a bounded prefix of small r accounts for the preperiod. Modulo q, leading terms depend on K mod p and corrections on r mod p. Counting full periods and endpoint terms in each disjoint range gives affine counts on each K class, with both coefficients fixed for that class. Each monomial contributes a periodic indicator. This does not assert a new dyadic bound or transfer to shared circuits.

## Exact finite replay

    node replay.js | cmp - results.json

An independent exact root DP compares second differences of step p in K for matched modulus/residue cells, at five cutoffs and budgets through 222. It checks the additive and multiplicative inheritance hypotheses per budget rather than extrapolating them. All 128,170 late cells have zero second difference. For example, at θ=8/15 the observed scalar gains per unit K are 9, 20, 13 across the three cost classes; this replay does not compute a general onset bound or prove those particular offsets persist beyond its horizon. The eventual-affine statement follows from the disjoint-range proof, not the numerical differences. No new exponent is certified.
