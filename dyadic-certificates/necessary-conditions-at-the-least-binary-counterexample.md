# Necessary conditions at the least binary counterexample

Let N=2^k be the least power of two with C(N)=2k−s, s≥1. All formulas are trees and every occurrence of one costs one leaf. All proper subtrees of an optimal tree have optimal cost. The basic lower bound C(x)≥3 log₃ x gives s≤(2−3 log₃ 2)k, hence k≥10. A root product would have two smaller binary-power factors and would cost 2k. Therefore the root is additive.

## A unique large product after reassociating the top additions

Flatten the entire connected layer of additions starting at the root. Its summands are leaves or displayed nontrivial products. Any partition into groups of values X and Y gives XY≤3^((2k−s)/3), since each group's formula is available and the two leaf counts sum to 2k−s.

If no summand exceeds 2N/3, either one lies in [N/3,2N/3] or one can accumulate summands smaller than N/3 until first reaching N/3. In either case there is a partition with XY≥2N²/9. This contradicts the product bound: even at k=2, 2·4^k/9>3^((2k−1)/3), and the ratio grows by 4/3^(2/3)>1 per exponent.

Hence exactly one summand B exceeds 2N/3. It is a product. Write d=N−B for the sum of all remaining summands. Regrouping preserves cost, and d, B, and every grouping B=UV of its displayed factors are optimally represented. Thus C(d)+C(U)+C(V)=2k−s. In particular d(2^k−d)≤3^((2k−s)/3). Since B>N/2 this first gives d/N exponentially small in k; inserting that result into C(d)≤2k−s−3 log₃ B gives C(d)≤(2−3 log₃ 2)k−s+o(1).

## Reusing either factor at every lower binary exponent

Fix such a grouping B=UV and q=2^j with 1≤j<k and q≤V. Write V=qW+r, 0≤r<q. The positive integer c=(Ur+d)/q satisfies 2^(k−j)=UW+c. The quotient here is numerical division; the test does not assume V displays a binary shift. Minimality and the leaf budget give
$$
 C(W)+C(c)\ge C(V)+C(d)+s-2j.
$$
This is valid for either ordering of U and V. In particular, for odd d and j=1 the correction is (U+d)/2 and W=(V−1)/2. For even d, division of both d and B by a common power of two supplies the additional bound in the earlier doubling argument.

For odd U, let h be its multiplicative order for base 2, i.e. the least positive h with 2^h congruent to 1 modulo U. For every positive multiple i of h with i<k and 2^(k−i)>d, set V'=(2^(k−i)−d)/U. This is a positive integer since 2^k is congruent to d modulo U. Reusing exactly d and U at the smaller exponent gives C(V)−C(V')≤2i−s. This test needs no formula for subtracting d: any positive construction for V' gives the required comparison.

## Scope of previous restrictions

After normalizing the atoms of values 2, 3 and 4, the ternary atom count t and remaining addition count r satisfy t≥2r+ceil(s/(2 log₂ 3−3)). The geometric extraction lemma forces minimum marked degree zero for every choice of disjoint displayed binary atoms. These are finite tree conditions. The 94.34 percent prime-mass bound and the 89.28 percent growing-factor leaf bound are asymptotic and carry unspecified error thresholds. The 3E+4 descent requires that particular display. For an isolated hypothetical first counterexample use the finite conditions.

[Earlier distance and percentage results](</workspace/Research guide.md:36>) · [Marked factor extraction](</workspace/Marked faces and factor extraction.md:5>) · [Special ternary descent](</workspace/Tripling and halving the same displayed factor.md>)
