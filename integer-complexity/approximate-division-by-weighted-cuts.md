# Approximate division by weighted cuts

Assume N=2^k has the least exponent with optimal cost L=2k−s, s≥1. At every sum follow both children and at every product choose one child and freeze the other at its displayed positive value. Run to individual one-leaves. This is the division/deletion cut, dual to the additive selections in the valuation minimum. Each selected leaf has weight equal to the product of its frozen multiplicative siblings. The value is linear in the selected leaves, with no constant term, and the weights sum to N. Keeping a nonempty subset I and pruning the other selected leaves gives sum(I) for at most L−m+|I| leaves, where m counts the selected leaves. Zero branches are removed and redundant unit factors may be dropped.

Write C₀(e)=C(e) for e>0 and C₀(0)=0 for an omitted correction. For every q=2^j, 1≤j<k, and every nonempty I with sum(I)≤N/q, minimality gives
$$
 C₀(N/q-\operatorname{sum}(I))\ge m-|I|+s-2j.
$$
This tests the entire cheap neighborhood below each target. Any known upper bound on the cost of the gap suffices for descent if it is strictly smaller than the right side.

## An explicit arithmetic restriction on every cut

Take q≤m. Sort weights downwards, pad the list by at most q−1 zeros, and split into consecutive blocks of length q. Let D_q be the largest within-block difference between largest and smallest. Distribute one item per block into each of q bins, assigning the largest new item to the currently lightest bin, and so on. If the current range is R and the next block has range D, every pairwise difference after assignment is the difference of two numbers of the same sign and is bounded in magnitude by max(R,D). Thus the final range is at most D_q. Every bin has at least one real leaf and at most ceil(m/q). The lightest bin lies e below the integer average N/q, with 0≤e≤floor((q−1)D_q/q). The preceding inequality gives
$$
 C₀(e)\ge P_q=m-\lceil m/q\rceil+s-2j.
$$
For P_q≥2 this implies D_q≥(q/(q−1))2^((P_q−1)/3), since e≥2 and binary Horner gives C(e)≤3 log₂ e+1. For D_q=0, P_q>0 is impossible. At q=2, D₂≤2 gives e≤1 and excludes m≥6 for s≥1. At q=4, D₄≤4 gives e≤3, excluding m≥10 for s≥1. No assumption of a smooth root correction or of an exposed binary factor is required.

## Relation to carry and price

At an odd–odd root d+B=2^k, the gross carry there is k and the robust valuation is one. The gap k−1 can all arise at the root. The minimum-valuation cut records this even without a saving. Approximate division additionally prices the positive formula realizing the correction e.

At a distance-one root 1+UV with U,V odd and greater than one, a cut inside V leaving U frozen has all weights on that side multiples of U. For a nonempty retained sum Y≤2^(k−1), the residue of Y modulo U is 0 or 1. Since 2^k≡1 modulo U, e=2^(k−1)−Y is congruent to (U+1)/2 or (U−1)/2 modulo U. Thus e≥(U−1)/2. This lower bound on numerical size is not a complexity exclusion on its own, but it prevents an argument that every cut automatically hits or closely approximates half. Proving that some choice has sufficiently cheap e remains open.

## A factor-specific descent at distance one

For the same odd product, cut V alone. Suppose m≥3 selected leaves have weights with even multiplicity except for one value w of odd multiplicity. Pair equal weights and leave one w aside. Keeping one leaf of each pair constructs (V−w)/2, deletes (m+1)/2 selected leaves, and leaves a positive value. Since V and w are odd, c=(Uw+1)/2 is integral. Retain U and use the identity 2^(k−1)=U(V−w)/2+c. The original outer one is also removed. Necessarily
$$
 C(c)\ge (m+1)/2+s-1.
$$
In particular with w=1 a single cheap formula for (U+1)/2 excludes every such cut with (m+1)/2+s−1 exceeding its cost. This pays the carry imposed by the frozen factor directly. For a fixed U and w, arbitrarily many matched pairs cannot occur. No claim that arbitrary weights admit this pairing is needed.
