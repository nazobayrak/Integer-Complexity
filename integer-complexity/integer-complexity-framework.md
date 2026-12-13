# A common framework for the integer-complexity conjectures

**Research question.** A formula is a tree built from 1, addition and multiplication. Its cost is its number of leaves. Can the arithmetic at its addition nodes ever make a power of two cheaper than two leaves per binary exponent? Can it make a mixed power cheaper than two leaves per binary exponent and three per ternary exponent?

The five conversations can use the same unit of analysis. At each addition retain the larger operand, record the *exact rational change* in its value, and charge all the leaves of the smaller operand. Multiplication then needs no correction. This gives an exact accounting identity, a way to combine computations with proofs on whole regions, and a specific obstruction that every counterexample must contain. A finite certificate below proves that obstruction for formulas of unrestricted size. The threshold 2,048 is a verified cutoff chosen for this investigation.

## 1. Define the target before choosing an invariant

Write N(E) for value, L(E) for displayed cost, and C(n) for the minimum cost among formulas with value n. For N = 2ᵃ3ᵇ > 1 let s(E) = 2a + 3b − L(E). A positive integer s is a counterexample. The pure conjecture fixes b = 0. The mixed conjecture allows both exponents to vary. Pure powers of three already attain the classical lower bound C(n) ≥ 3 log₃ n. That bound also gives the mixed claim for every b and 0 ≤ a ≤ 9, excluding N = 1, since (2 − 3 log₃ 2)a < 1.

Choose the **least numerical counterexample within the target family** and take an optimal expression. A nontrivial root product would split into two smaller members of that family. Their canonical lower bounds add to the root benchmark. Thus the root is an addition. A descent for the pure conjecture must stay within the pure family or appeal to a separate result excluding its new endpoint.

There is a second, complementary reduction. If one formula saves s > 0 at 2ᵃ3ᵇ, m copies multiplied together save ms at $2^{ma}3^{mb}$. Hence a bound s ≤ o(m) for **all formulas on each fixed ray of multiples**, as m → ∞, already implies the exact conjecture on that ray. The amplified witness has a multiplicative root. An asymptotic estimate proved only for least counterexamples or only for additive roots cannot automatically be applied to these copies. These two reductions address different quantifiers. [First-principles root argument](</workspace/Chat transcripts.txt:20282>)

For the pure-power target, a Fermat-product construction now gives an additive-root family with positive saving density from every single counterexample. The proof also resolves the small-surplus issue for the directional test below. [Additive-root amplification](</workspace/Additive-root amplification.md>)

## 2. An exact identity on the retained tree

Stop at values at most 4. At a multiplication, keep both children. At an addition above the cutoff write V = A + B with A ≤ B, keep B, and charge the entire displayed leaf cost ℓ of A. Ties may be resolved either way. The discarded subtrees and stopped blocks partition the original leaves. For an optimal expression, a stopped 2, 3 or 4 costs its canonical amount. A redundant factor 1 may always be removed before analyzing an optimal expression.

Give each prime p a real weight f(p), measured in leaves, with f(2) = 2 and f(3) = 3. Extend it by
$$
 f(n)=\sum_p v_p(n)f(p),\qquad f(1)=0,\qquad f(V/B)=f(V)-f(B).
$$
Each integer uses finitely many primes. Define the **excess at a retained addition** by
$$
 e_f(A,B)=f((A+B)/B)-\ell.
$$
Then for every formula with mixed-power value,
$$
 \boxed{\quad s(E)=\sum_{\text{retained additions}}e_f(A,B)
             +\sum_{\text{stopped blocks }Z}\bigl(f(N(Z))-L(Z)\bigr).\quad}
$$
The block terms are nonpositive for this cutoff. To prove the identity, telescope f from the root. Products add exactly. Every retained addition contributes its change in f, and the costs partition as above. At the smooth root f equals the canonical benchmark. The same proof works on a connected region with upper value V and retained boundary values Zⱼ. The net excess in that region is f(V/∏Zⱼ) minus the leaf costs discarded inside it. Region certificates can therefore be combined across disjoint sets of gates, even if they have different shapes.

**Why the choice of weights matters.** Take the weights of all primes above 3 to be zero. Writing Δₚ = vₚ(V) − vₚ(B), each term becomes 2Δ₂ + 3Δ₃ − ℓ. Restoring a weight on p > 3 redistributes the term f(p)Δₚ among the gates, with total zero at a smooth endpoint and smooth stopped blocks. This is the exact link between the prime-current and leaf-cost approaches. Prices can be chosen to cancel apparent local gains against losses elsewhere. The conjecture would follow from one assignment making every retained gate nonpositive. Region-dependent arguments offer a weaker sufficient condition when a single assignment fails. If neighboring regions use different weights, their boundary differences must also be charged.

For example, take 16 = 1 + 3(1 + 4), with the 3 and 4 built canonically. The formula costs nine leaves. With zero weight on 5, the gate 4 → 5 has excess −5 and the gate 15 → 16 has excess +4. Their sum is −1, the actual saving. Giving 5 weight 4½ instead makes each excess −½. This example shows exactly how the root can appear to save four leaves even when the full formula loses one. It also shows why a bound on a root valuation alone misses the cost of building the retained operand. [Prime-current construction](</workspace/Chat transcripts.txt:5529>)

## 3. A proved exclusion for bounded reduced ratios

**Theorem.** For each retained addition with actual output V ≥ 5, set
$$
 g=\gcd(A,B),\qquad x=A/g,\qquad y=B/g,\qquad u=x+y.
$$
If every such gate satisfies u ≤ 2,048, then a formula for 2ᵃ3ᵇ has
$$
 L(E)\ \ge\ 2a+3b+\frac{31}{128}\,h ,
$$
where h counts those retained additions. The number of leaves, the exponents a,b, the common factors g and all discarded-subtree sizes are unrestricted. In particular, a saving formula must contain a retained gate with reduced numerator at least 2,049. If there is just one large gate, it must pay for every small gate as well as the saving.

**Certificate.** Set f(p) to the tabulated integer price divided by 128 for primes through 2,048. Set f(p) = 2 log₂ p for larger primes. The growth bound and integrality give
$$
 \ell=L(A)\ge b(x)=\max(1,\lceil 3\log_3 x\rceil).
$$
In particular, this bound needs no assumption about how complexity changes on taking a divisor. Complete additivity gives f(V/B) = f(u) − f(y), independently of g. For all 637,790 coprime cases with 5 ≤ u ≤ 2,048 and 1 ≤ x ≤ u/2, exact integer arithmetic verifies
$$
 128\,[f(u)-f(u-x)-b(x)]\le -31.
$$
The largest value, −31, occurs at 735 + 1 = 736. For u = 2, 3, 4 the reduced pairs are (1,1), (1,2), (1,3). With actual output at least 5 their discarded operands cost at least 3, 2, 2 leaves respectively. Each case satisfies the same inequality. Summing gives the theorem. Optimization suggested the prices. The supplied checker proves the finite inequalities using only integer arithmetic and the standard Python library. [Certificate and verifier](../packages/supplementary-scripts/check_prime_certificate.py)

**What to do with a violating gate.** Fix these same prices on the full tree. Let H count gates in the certified range, and let U contain the other gates. Any saving witness must satisfy the exact necessary inequality
$$
 \sum_{i\in U}e_f(A_i,B_i)\ \ge\ s+31H/128.
$$
This is stronger than locating one large reduced ratio. It gives a numerical target for the entire unresolved part of that tree. A potentially cheap gate with a large positive excess is a candidate for pairing with the subtree that built its denominator. Extending the finite cutoff is useful for finding examples. Proving this compensation uniformly is the theoretical task.

**Every profitable gate is also strongly unbalanced.** Let κ = 3/log₂ 3 and α = 2/κ − 1 ≈ 0.0566417. The same certificate verifies the envelope κ log₂ p ≤ f(p) ≤ 2 log₂ p for every tabulated prime, by integer exponentiation. The extension beyond 2,048 obeys it automatically. Factorization extends it to every positive integer. At a gate of *any* size the growth bound now gives
$$
 e_f(A,B)\le 2\log_2 u-\kappa\log_2 y-\kappa\log_2 A
 =\kappa\log_2\!\left(\frac{u}{y}\frac{u^\alpha}{A}\right).
$$
Here A is the actual smaller operand, while u and y are reduced. Since u/y = (A+B)/B ≤ 2, every gate with positive excess has **both** u ≥ 2,049 **and** A < 2u^α. This applies anywhere in the retained tree. A least-counterexample assumption is unnecessary. Even for u = 1,000,000, the bound permits only A ≤ 4, and the sharper factor u/y can narrow it further.

The geometric branch has already supplied a name and formula for the quantity on the left side of this test. Its local contribution to geometric defect is Gᵢ = log₂(2AB/(A+B)). The upper bound becomes
$$
 e_f(A,B)\le \kappa\big(1+\alpha\log_2 u-G_i\big).
$$
This is a direct comparison of a prime-valuation excess with a geometric cost **at the same node**. It can be used without computing the signed distribution. Summing only the positive parts over large gates yields a necessary test independent of the chosen price table once the certificate has been verified:
$$
 \kappa\sum_{i:\,u_i>2048}[1+\alpha\log_2 u_i-G_i]_+
 \ \ge\ s+31H/128.
$$
Its looseness is informative. A long supply of almost free +1 corrections can pass the test. Their denominators and their placement in a legal tree are what the transport and descent arguments must address.

## 4. How the five research paths constrain the same object

| Path | What it measures on a candidate | How to use it in a proof |
|---|---|---|
| Exact complexity, finite search and doubling | Root correction A, leaf cost ℓ, and parity of the operands | Bound A with C(A) + C(B) and the growth bound. At the first pure counterexample, if A and B are both even, at least one half has C(2n) ≤ C(n). Such n exist. Use this as a branch filter. Exact enumeration tests candidate gates and proposed inequalities. Counting all parenthesizations answers a separate enumeration question. |
| Prime transport, directional moments and antichain packing | Prime changes Δₚ, reduced endpoints of a region, and the scales at which ternary resources become nonsmooth | Apply a regional precision inequality to V and ∏Zⱼ after dividing by their gcd. Use the surviving prime coordinates to decide which apparent gains can cancel. For simultaneous lower bounds on required cost, pack cuts with total weight at most one per leaf path. |
| Signed convolution, code and geometry | The distribution when leaf signs are varied, additive dimension d, robust 2-adic valuation r, and code weights | These are independent necessary conditions on the **same original formula**. Use them to constrain which favorable gate combinations are realizable. The product-of-sums rotation is an extremal comparison and can change the endpoint. Code dimension and the split valuation spectrum do not retain the full cost of arbitrary formulas. |
| Subtree spans, modular reflections and Laurent width | How much an explicit ternary construction can be shortened while preserving a residue and controlling displayed defect | At a troublesome region with clean sibling terminals, perform eligible pair reflections and compute the resulting width, cost and residue. Count this as descent only after proving that the resulting integer is a smaller member of the target family and still saves a leaf. |
| Cyclotomic torsion, carries and stabilization | Prime information lost over the rationals, hidden powers of 3, and whether an optimal expression can expose a ternary factor | Use integral quotient or Smith data on a specified polynomial realization. At a mixed endpoint test whether C(N) = 3 + C(N/3) is forced. Exposing such a factor eliminates a least mixed counterexample with b > 0 and N > 3. A fixed-a finite horizon, if validated, leaves the unbounded-a problem. |

Two connections deserve explicit proofs or tests.

**Geometric bounds can strengthen arithmetic bounds immediately.** In the pure case write j = d−a and η = a−r. The signed-convolution branch reports η ≥ j+2s+2ceil(λs), with λ = log(4/3)/log(9/8) ≈ 2.4425. The binary-carry branch separately reports j ≥ 7 for an additive-root expression when a ≥ 127. Together they would force η ≥ 15 for even one saved leaf. This condition concerns the gap between the endpoint's valuation and the least valuation among nonzero signed evaluations. It qualifies which spectra a candidate can have. It remains conditional here on the two transcript derivations. [Joint obstruction](</workspace/Chat transcripts.txt:13306>) · [Geometric excess argument](</workspace/Chat transcripts.txt:18512>)

**The two uses of antichains have different hypotheses.** The span argument averages over expanded terms in a *fixed* correction architecture. It controls the change of displayed defect under a specified deformation. The cut-packing argument maximizes compatible arithmetic demands on an *actual* retained tree. It controls repeated use of the same leaves. One gives a probability-weighted comparison, the other a packing bound. To combine them, exhibit the deformed tree, verify the endpoint and cost hypotheses, and evaluate the second bound on that tree. [Span comparison](</workspace/Chat transcripts.txt:733>) · [Cut packing](</workspace/Chat transcripts.txt:5050>)

## 5. Which proposed bridges survive the known examples?

**A large nonsmooth current can be cheap.** For k = 2ᵐ the Fermat product gives 2ᵏ = 1 + ∏_{j<m}(2^(2ʲ)+1). Its cost is 2k+m−1. The transcript computes a quadratic scalar current moment with only logarithmic aggregate loss. A proposed general upper bound on that scalar moment therefore fails. The denominator-building problem survives this example because the challenge concerns a *net saving*. The directional frontier Q counts ternary resource relative to available smooth mass and vanishes on the normalized Fermat example. That is a test passed by Q. It gives no universal bound by itself. [Fermat example and directional repair](</workspace/Chat transcripts.txt:9041>)

**Product cancellation changes frontier optimization.** With prime set {2,3}, define q(Z) = T_Z log₂ 3 − χ(Z) and Q(Z) = max(q(Z),0). At multiplication q adds exactly. A positive deficit can cancel a negative one. For the displayed subtree 10 = 9+1 retaining two ternary atoms, Q(10) = 2log₂ 3−1. For a binary-built 8, Q(8) = 0. Yet Q(80) = 0 since χ(80) = 4. If a frontier is allowed to stop at a product or descend, its optimum at XY must therefore compare Q(XY) with the sum of the two optimal child values. Simply replacing r by Q in an algorithm that *always* splits products can miss the optimum. A mandatory-splitting convention defines a different frontier family. This distinction matters before attempting a directional upper bound. [Imbalance frontier](</workspace/Chat transcripts.txt:10916>)

**The directional-moment proposal has a scale condition.** Put w = (T−b)log₂ 3 and K = log₂ N. Under the normalization and arithmetic hypotheses in the paste, the lower bound is about 0.444962 w² − o(K²). The proposed upper bound is c w Σρᵢ + o(K²), where Σρᵢ ≤ 0.107211w under positive saving. The threshold c < 4.15035 would create a contradiction along an applicable family with w bounded below by a positive fraction of K. The errors can exceed the main term when w/K tends to zero. A full proof also needs control in that regime, valid quantifiers for any claimed asymptotic family, and a treatment of finite exceptions. The tree identities and price certificate above have no such error term. [Directional target](</workspace/Chat transcripts.txt:11285>) For pure powers, amplification now supplies the required scale and handles a finite seed witness. The missing upper bound must apply to displayed saving formulas in that family. [Repaired quantifiers and padding obstruction](</workspace/Additive-root amplification.md>)

**Large torsion or many binary digits can also be cheap.** The cyclotomic family in the fifth paste has a binary construction with logarithmically many increments, many binary digits, and full evaluation torsion despite a trivial rational polynomial gcd. Thus rational common-factor tests can miss the entire arithmetic obstruction, and the size of a resultant alone cannot certify a saving. A productive use of a Smith quotient would distinguish torsion forced by the target from *additional* restrictions on a denominator built using surplus ternary atoms. This requires choosing and retaining a specific integral polynomial realization. Likewise a carry argument that exhibits inefficient amplification in a displayed expression has to account for optimal refactorization. [Integral quotient](</workspace/Chat transcripts.txt:22840>) · [Stabilization and carries](</workspace/Chat transcripts.txt:24068>)

## 6. A research program with explicit stopping conditions

1. **Use the price excess to pick the region.** On a candidate tree, mark every retained gate with positive excess. Each has u ≥ 2,049 and A < (u/y)u^α. Record the denominator y, the discarded cost, all prime-valuation changes, the subtree geometry, and the exact saving still to be accounted for. The smaller-summand and doubling lemmas can further restrict the actual root.
2. **Prove a regional inequality first on a tractable grammar.** Start with a retained path of large-ratio increments and smooth multipliers, with explicit boundary factors. A concrete sufficient inequality is f(V) − Σⱼf(Zⱼ) ≤ L_discarded for this region, using the same boundary prices as its neighbors. For a smooth boundary product P and a smooth root V the left side is exactly 2(v₂(V)−v₂(P)) + 3(v₃(V)−v₃(P)). This gives a precise benchmark for affine-path, cyclotomic and carry calculations. Try the Fermat and cyclotomic families before extending a lemma from paths to branching.
3. **Prove that favorable regions cover the gates that need them.** Assign each positive-excess gate to a region for which the inequality holds. A partition of the retained additions works directly by telescoping. A fractional cover must cover all positive excess and must avoid reusing the same negative excess more than once. Alternatively, use a modular transformation with a verified smaller saving endpoint. These are separate sufficient proofs of exclusion. If a proposed region cannot be certified, its uncovered boundary primes and its code or residue constraints are concrete data for the next lemma.
4. **Separate the pure and mixed endgames.** For pure endpoints, target admissible large-ratio gates that can attain the required 2-adic spectrum at an additive root. For mixed endpoints, first try to expose a factor 3 or produce a verified descent. The pasted stabilization bound, if independently validated, gives a finite test for each fixed a. A uniform proof still needs a mechanism across unbounded a. A bounded-modulus congruence, a finite menu and an asymptotic statement each need a separate argument to cover what lies beyond their range.

A second systematic route is to vary the prime prices. For a finite collection of reduced gates each inequality is linear in the unknown weights. If the system is infeasible, a nonnegative combination eliminating the free weights identifies a set of gates that defeats that relaxation. This supplies a specific list of ratios whose compatibility as an expression tree can be tested with divisibility, frontier and code constraints. A combination found in the relaxation need not have a legal tree realizing it, and a failure using only a lower bound for ℓ can disappear when the true cost is inserted. Feasible certificates at every cutoff, with valid small-block and dilation conditions, would suffice for the conjecture even if the chosen weights depend on the cutoff. Every individual counterexample is a finite tree.

## 7. Broader claims supported by the framework

For endpoints supported on a finite prime set S with proposed costs cₚ per prime exponent, prescribe f(p) = cₚ on S and leave other weights free. The exact regional identity continues to hold. A concrete analogue of the exclusion theorem requires valid terminal inequalities, an attainable benchmark, and its own gate certificate. This also gives a quick way to falsify an overbroad generalization. For example, 11² = 1 + (1+1+1)(1+1+1+1+1)(1+1)(1+1)(1+1). This costs 15, whereas the exact sum/product recurrence gives C(11) = 8, so two optimal copies cost 16. The base-cost linearity question therefore depends on the target primes.

The other generalization is independent of integer complexity. For any positive formula tree and any completely additive arithmetic function, the change across a pruned connected region equals the sum of its local rational changes. Dimension, residue collisions, Laurent width, currents and torsion can then constrain the *realizability* of those changes in the same tree. The unresolved mathematical step for powers of two and mixed powers is to show that every allowable arrangement of the remaining large, unbalanced gates pays back its apparent gain or gives a valid descent.

**Evidence.** The accounting identities, reduced-ratio exclusion, envelope comparison, small-product frontier example and ray implication have derivations here. The finite certificate was rerun with exact arithmetic. The research chats' stronger Diophantine, code-rigidity, modular-descent and stabilization results are used as attributed routes with their stated hypotheses. Several earlier definitions and parts of the histories were absent from the uploads. No claim of publication priority or full proof of either conjecture is made. [Original transcripts](</workspace/Chat transcripts.txt>) · [Indexed research guide](</workspace/Research guide.md>)
