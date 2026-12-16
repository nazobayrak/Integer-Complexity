# A value-sensitive defect ledger for normalized optimal formulas

Sharp charges for large addition gates

Let T be an optimal read-once formula for n, with each value-four subtree written as 2×2. Let τ(T) be the minimum size of a face whose independence-complex link has a ternary-power number of facets. Put ε=2−3log₃2 and δ(n)=C(n)−3log₃n. The normalized Chapter XXX ledger charges each addition of output ≥5 the same α=3log₃(6/5)=ε+1−3log₃(5/4). The bottleneck is to separate the genuinely small gates without reusing the τ charge.

Theorem. For addition gates of output m≥5 set g(5)=α. No normalized optimal subtree with value 6 has additive root. For m≥7 set g(m)=1−3log₃(m/(m−1))−ε·[m−1 is a power of three]. Then δ(n)≥ετ(T)+Σg(m), summing over all addition occurrences of output ≥5.

Proof by local charges

Track F(T)=δ(value(T))−ετ(T). At products F adds. Stop at literal ones and at canonical 2 and 3: F≥0 there. At a sum of output m≥5 with a literal-one child, do not recurse into that leaf. The defect increment over the other child is 1−3log₃(m/(m−1)), and τ(parent)=1. If m=5, the other child is normalized 4 with τ=2, so the increment in F is exactly α. For m≥7, τ(other child)≥1 unless it is ternary, in which case it is zero. This gives the stated g(m). The ternary rigidity and minimum nonempty link-witness recursion are proved in [XXX §1](../arithmetic-trees/link-excess-and-prime-supported-core-xxx.md#1-definitions-and-sharp-local-gap).

At a sum a+b with both children ≥2, F changes by 3log₃(ab/(a+b))−ε(τ(parent)−τ₁−τ₂). The τ difference is at most one, and at most zero if one child is nonternary and the other ternary. It is at most −1 if both children are nonternary. These follow by choosing a ternary-link face in the appropriate child. For m≥8, ab≥2(m−2), so even subtracting ε gives at least 3log₃(3/2)−ε=1, which dominates g(m). At 7, the only splits with both operands ≥2 are 2+5 and 3+4. The former gives at least 3log₃(10/7)+ε>1, and the latter at least 3log₃(12/7)>1. At 5, the only such split is 2+3, for which the τ difference is zero and the charge is α. At 6, each additive split costs at least six leaves, but 2×3 costs five; thus 6 is not an additive root in an optimum. Induction proves the theorem.

Sharpness and a dyadic corollary

The minimum g(m) for m≥7 is β=1−3log₃(7/6)>α. For nonternary predecessors this is monotonicity; for ternary predecessors the first eligible m is 10 and g(10)>β, as checked by cubing rational quantities after exponentiating. The charge is tight at 5 and at 7=1+2×3. It is also tight at every 3^j+1 for j≥2 written as 1 plus a canonical ternary product: the maximum with 3j leaves is 3^j, so the displayed 3j+1 leaves are optimal. Thus the ternary predecessor correction cannot simply be deleted.

Let q count addition gates of output ≥5 and let s of those have output ≥7. Then δ(n)≥ετ+α(q−s)+βs. If an optimal normalized expression for 2^a3^b with a>0 has q=3, its τ is at least one and δ≤εa by the canonical upper construction. For s=0,1,2,3 the new necessary lower bounds on a are 15,16,17,18, verified exactly by comparing (9/8)^(a−1) with (216/125)^(3−s)(648/343)^s. It follows in particular that a q=3 smooth-core case with no value-five gates need only be tested from a=18. This excludes some bounded architectures, not every q=3 case or the main power conjecture.

Independent check and next step

Exact regression through n=1,200, including 3,334 optimal root decompositions after normalizing 4. For each attainable τ retain the maximum product of 3^g(m) over optimal decompositions. Terminal factors are one; at a sum multiply the two products by 3^g(n), and at a product simply multiply both products. At a nonternary sum τ=min(max(1,τ₁),max(1,τ₂)); at a ternary sum τ=0; at a product τ=τ₁+τ₂. All 1,723 retained states satisfy the inequality using rational cross-multiplication. The exact factors 3^g(m) are 216/125 at 5; for m≥7 they are 3((m−1)/m)^3, or (2(m−1)/m)^3/3 at a ternary predecessor. Numerical tests are not the proof.

The result strengthens a project ledger, not Altman’s numerical bounded-defect catalogue theorem. The latter (Theorem 4.9) covers efficiently represented leaders, not counts of particular gates in every optimum. No change to the exponent-141 certificate and no literature-priority claim. Next: integrate the factors 3^g(m) into the q=3 architecture sieve before its diophantine search; compare counts and check whether the five-term, split-support architecture forces s=3 mechanically.

Project: previous joint budget

Project: three-addition architecture and its normalized baseline

Altman, Representing Numbers of Bounded Defect, Theorem 4.9
