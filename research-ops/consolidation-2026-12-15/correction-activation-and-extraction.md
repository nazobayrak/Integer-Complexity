# Correction budgets, activation and extraction — canonical interfaces

Input snapshot [eea89a3](https://github.com/nazobayrak/Integer-Complexity/commit/eea89a3b6f3890dcb24831a1927b7f48281f5c47). These three branches share tree accounting and finite differences, but their optimization problems and quantifiers differ.

## 1. Retained-tree accounting is the common ledger

Use binary logs, κ=3/log₂3, β=2log₂3−3 and δ(E)=L(E)−κlog₂V(E). At a retained sum A+B (A<=B) put l=L(A), r=log₂(1+A/B). The local defect charge is l−κr and the binary gain charge is −(l−2r). At products the identities add. For a partial frontier with product P of retained boundary values, total discarded cost W and G=log₂(N/P)=sum r, the exact identities are

δ(root)=sum δ(boundary)+W−κG,

g(root)=sum g(boundary)−W+2G, where g(E)=2log₂V(E)−L(E).

These are the same accounting identity in different units; do not sum their charges as independent resources. See [common framework](../../integer-complexity/integer-complexity-framework.md) and [unified descent](../../contextual-descent/unified-descent-and-contextual-complexity.md).

- [Weighted correction budget](../../integer-complexity/weighted-correction-budget-hierarchy.md): with defect ceiling D, sufficiently large cutoff T, smaller summands bounded by m<T/2, and κlog₂(T/(T−m))=ell<1, each large correction costs at least (1−ell)l in defect. This bounds total omitted cost W, not all additive gates or the number of small factors. The exponent-141 applications remain root-specific and use inherited factorizations.
- [Small correction site](../../integer-complexity/local-size-of-a-correction-in-a-saving-region.md): if both boundary product and root are smooth and a region has positive additional saving, losing d threes gives W−2G<βd. A lower bound on the nonzero linear form G=h−d log₂3 forces one relatively small retained operand. This is a different consequence, not a uniform bound on all sites; smooth boundary is essential.
- [Value-sensitive defect ledger](../../integer-complexity/arithmetic-structure-and-proofs-value-sensitive-defect-ledger.md): the local charge includes a ternary-link witness invariant. Its stronger gated prices require normalized optimal formulas and cannot be added to the whole retained-tree charge as though independent.
- [Residual skeleton projection](../../integer-complexity/residual-skeleton-xxxii.md) converts a specific ternary-link witness into a sparse positive polynomial and residual formula; it is not a generic small-defect correction-tree enumeration. Preserve the link hypotheses and coefficient bounds.

## 2. Two different notions of activation

### Frozen-multiplier activation in constructive descent

[General digit-sensitive activation](../../contextual-descent/digit-sensitive-contextual-averaging.md) is the canonical occupancy theorem. A frozen multiplier with threshold B, support mass M and m active leaves is required by the specified digit insertion rule precisely when some connected carrier fragment has length >=B. Its integer start count U is zero if H<B, M+m(H−2B+1) if B<=H<2B−1, and min(N,M+H−2B+1) otherwise.

[Affine activation averaging](../../integer-complexity/affine-activation-averaging.md) assumes every carrier weight <=H. In the disjoint-interval case B>H/2, each weight is a positive multiple of B and therefore equals B. Hence m=M/B, independent of the descendant cut. This proves why the short-carrier optimizer needs only a scalar per original node, O(L) elementary arithmetic operations once digit prices are supplied; the long-carrier optimizer may need three statistics (m,l,Z). The interval counting proof now links to the general theorem, preserving this specialization, the entropy identity and independent checks. [Adaptive all-cut signed profiles](../../contextual-descent/adaptive-affine-cut-optimization.md) optimize a different fixed-window objective and need not share the same cut across windows.

### Exponent-variable activation in congruence sieves

[Budgeted congruence content](../../integer-complexity/budgeted-congruence-content-sieve.md): after an exponent shift, write P(Y)=P0+sum_I a_I Y_I with Y_i(0)=0,Y_i(1)=1. For a downward-closed feasible domain the gcd of differences is the gcd of all a_I whose Boolean corner is feasible. Read-once structure gives a weighted-degree gcd convolution; gcd alone over the union of feasible supports does not guarantee simultaneous compatibility.

[Joint support activation](../../integer-complexity/joint-activation-dual-sieve.md): every actual activation support V has cost at least w(V) and must satisfy gcd_{nonempty I subset V}(a_I)|Delta. Minimizing the activation cost over such supports is a stronger necessary condition, still not equality reachability. A joint modulus-witness union and fractional dual further constrain the same support. The generalized Newton difference lattice for arbitrary finite downward-closed domains preserves joint integer linear congruences but not exact feasible values. Its proof is valid beyond multilinearity; the fast coefficient convolution is not.

The [structural fixed-divisor fold](../../arithmetic-trees/general-prime-fixed-divisor-fold/README.md) is the budget-free collapse of the coefficient profile. For arbitrary independent domains with base values a,b and difference gcds g,h, the product difference gcd is gcd(bg,ah,gh), since the mixed difference (x−a)(y−b) is a signed sum of legal evaluations and all differences expand in these three terms. The fixed-divisor theorem includes the constant value via gcd(a,g); the exponent sieve needs the difference gcd alone. This is why the shared fold is reused without dropping the distinct domain assumptions. See also [structural divisibility synthesis](structural-divisibility-and-reconstruction.md).

## 3. Exposure and numerical divisibility are not interchangeable

[Marked-factor extraction](../../integer-complexity/marked-faces-and-factor-extraction.md) proves legal cost-preserving exposure of a displayed binary factor when the marked monomial minimum is positive. [Root correction extraction](../../integer-complexity/extraction-and-the-cost-of-the-root-correction.md) then uses the smaller smooth anchor to force the smaller summand's quotient to cost at least its old cost plus the original saving. This is an implication conditional on exposed factors, not on numerical valuation alone.

[Disjoint halving routes](../../integer-complexity/disjoint-halving-routes.md) instead packs obstruction routes through even nodes and constrains the costs of odd terminal pairs. The route packing number equals robust signed valuation but does not expose a factor for free. [Even-root halving](../../integer-complexity/halving-an-even-root-by-keeping-one-summand.md) constructs different positive corrections by keeping one displayed summand; its lower/upper-side gap bounds are not symmetric. [Exterior absorption and quotient bands](../../integer-complexity/proportional-quotient-and-exterior-absorption.md) can edit both product children at different quotient scales, unlike an affine cut; the finite grammar gives constructive upper prices and not unrestricted optimality.

## 4. Pruning record

The repeated short-carrier activation interval proof was replaced by the general activation-law reference; the repeated unbudgeted two-state gcd recurrence now points to the canonical fixed-divisor fold while preserving the finite-domain extension. The full original text remains in Git. The reviewed source files have distinct results, assumptions, examples or evidence; no whole file was deleted. No new numerical certificate or historical replay was executed.
