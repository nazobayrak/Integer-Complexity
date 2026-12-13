# A complete defect-two cover and exact lookup benchmark

From the literature guarantee to an explicit catalogue

Altman’s Theorem 4.9 provides finite cost-labelled efficient covers for fixed defect thresholds, after truncation. The previous lookup benchmark used handpicked templates. This note builds an explicit small complete cover for deciding δ(n)≤2 and returning C(n) on that promise. The cover is allowed to represent values outside the cutoff; it filters construction costs at query time rather than claiming to be a good cover in Altman’s narrower, template-level sense.

Put λ(x)=3log₃x and δ(x)=C(x)−λ(x). For an optimal sum a+b (a≤b) of defect at most 2, C(a)≤2+λ(2)<4, so a∈{1,2,3}. At a retained addition with b≥8, the defect change over the larger child is C(a)−λ((a+b)/b). For a=1 it is at least 1−λ(9/8)>2/3; for a=2 it is at least 2−λ(5/4)>4/3; for a=3 it is at least 3−λ(11/8)>2 and that case is impossible. These inequalities are exact by raising rational ratios to integer powers. At products the defects add and are nonnegative. Thus recursively retaining the larger child at each of these additions never raises its defect above the parent’s.

Stop at a literal or values at most 10 (the finite table gives the exact cost); every other addition has b≥8. Products decompose, and retained additions charge more than 2/3 for +1 and more than 4/3 for +2. Consequently there are at most two retained additions in the entire skeleton, and two of them must both be +1. Each stopped nonunit constant is a product of powers of 2, 3, 5, and 7 at exactly its optimal cost; the atom costs are 2,3,5,6 respectively. This is checked directly up to 10. Factor out all ternary powers along product segments into variable monomials. The total nonternary-atom defect is at most 2, 4/3, or 2/3 according as there are zero retained sums, one +1, or one +2 / two +1 sums.

Catalogue construction. Enumerate exponent totals of 2,5,7 with the indicated defect bound, and distribute each total among the monomial constants A,B,D in the following shapes, omitting unused constants: A; A(Bx+a), a∈{1,2}; A(B(Dx+1)y+1); A(Bx+1)(Dy+1). Every shape permits an external factor 3^j. Each variable denotes a ternary exponent, independently nonnegative. If the inner constant B or D of an innermost sum is an omitted unit, require its attached ternary exponent to be positive (absorb a factor of 3 into that coefficient and add three to its base cost). This prevents pretending a literal 1 costs zero. The standalone n=1 returns cost 1 separately. The public low-defect grammar has exactly these kinds of multiplication and f·x+constant steps; the restricted cover here has a separate completeness proof.

Every instance of an enumerated template gives a legal construction at the stored cost, and the preceding decomposition ensures that each optimum with δ≤2 occurs at its exact cost. Minimize over matching templates and keep the answer only when 3^(cost−2)≤n³ (negative exponents are vacuous for positive n). Thus it is an exact decision-plus-cost query on the promised sublevel. Dedupe identical coefficient vectors by minimum cost. For an atom total (u,v,w), set N₀=2^u5^v7^w and L₀=2u+5v+6w; a rational cap H/3 is the integer comparison 3^(3L₀−H)≤N₀^9.

Benchmark procedure

Use the identical fixed cover and source-style exponent-sum window in both implementations. The composition baseline enumerates all augmented exponent tuples in the window. The optimized lookup separates the external shift using Altman’s valuation bound, then fixes at most one exponent for degree one or solves the two-exponent cell using the previous square-root-free valuation rule for degree two. At each feasible match compare the supplied costs; whole-catalogue timing excludes building the catalogue, which is common to both methods. The baseline is a JavaScript reproduction of the composition scan, not measured Haskell execution.

Altman, Theorem 4.9 (efficient covers and truncation)

Altman, Lemma 6.1 and Appendix A (valuation bound and source window)

Prior lane source audit and square-root-free inversion

Independent counts and replay results

The exact atom cap yields 71 possible total nonternary products. Bounds u≤18, v≤3, w≤2 suffice for exponents of 2,5,7, since the next integer in each coordinate alone has defect greater than two. Deduplication retains 476 templates: 71 of degree zero, 231 of degree one and 174 of degree two. Two independent implementations of template construction gave those counts.

Exhaustive unrestricted integer-complexity DP for 1≤n≤3,500 agreed with the filtered catalogue on every n: 797 were in the defect-two sublevel and their returned costs all matched; the other 2,703 were correctly rejected. The DP directly checks all positive sums and proper products.

Both lookup implementations gave identical answers on 24 deterministic whole-cover queries. In insertion order, take degree-two templates numbered 11i starting at zero for 0≤i<12. Substitute k=8+i, l=9+(i mod 4), external j=i mod 3. Query both the generated value and that value plus 3^j. Insertion order uses lexicographic exponent totals (2,5,7), then lexicographic allocations to B and D, inserting the nested shape before the product shape and preserving first position on deduplication.

The composition scan evaluated 1,745,338 candidate tuples per batch; valuation inversion visited 18,436 external-shift/window cells per batch. Three alternating-order batches measured 446–447 ms for composition enumeration and 23–24 ms for valuation inversion in JavaScript BigInts with cached powers. This is a miss-heavy test (one accepted query); do not extrapolate the observed ~19× lookup ratio to other data or to catalogue construction. A longer workload at larger exponents was stopped before completion and supplies no timing or additional correctness claim.

Next: benchmark a balanced corpus using provably in-sublevel positive controls such as (3^k+1)(3^l+1), paired with independently labelled misses. Profile cover construction separately at a higher cutoff; the elementary two-correction argument does not carry over unchanged. No claim of improvement to general worst-case complexity or to the certified power frontier.
