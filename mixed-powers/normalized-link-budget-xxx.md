# Chapter XXX — Sharp normalized link-defect budget and gate stratification
Conceptual continuation of Chapter XXIX and the 13:40 joint link/addition note. The Drive extension through k=140 supersedes the old frontier at 135. Its replay is reported in the extension record; this iteration did not replay the large archives. The v28 consolidated audit still lists the k=141 unit-branch obligations C(Q−1)≥274 and C(Q−2)≥273, where Q=(2^141−1)/7, for the root-specific target C_+(Q)≥275. No frontier closure is claimed.

## 1. Definitions and normalization
Let λ(x)=3 log_3 x, ε=2−λ(2)=log_3(9/8), δ(T)=L(T)−λ(value(T)). Work with an optimal positive read-once formula, normalize each value-4 subtree to 2×2, and remove unit products (which never occur in an optimum). Normalize 2 and 3 as literal sums. A gate means an occurrence, not a distinct integer value. Let τ(T) be the minimum size of an independent face of the cograph whose link has a power of three many facets (one allowed). The empty face is permitted. Let B(T) count all additive gates of value at least 5 in the normalized formula. No additive gate of value 6 occurs in an optimum, since C(6)=5 and all additive splits cost at least 6. For reference C(1),…,C(7)=1,2,3,4,5,5,6.

At products τ adds, because the link in a join of complexes is the join of the two links, and positive integer facet counts multiply to a power of three iff both are powers of three. At a sum with nonternary output, a nonempty face lies in one component, and its link there is unchanged. A nonternary child has τ≥1. A ternary child (including literal 1) has a one-vertex link certificate: for a positive power of three its optimal expression is a product of 3-blocks, by the zero-defect equality case, and deleting one 3-block by choosing a vertex leaves a ternary-power link. A literal one also has such a link. Therefore at a nonternary sum, τ_parent≤min(τ_a,τ_b) if both children are nonternary, and τ_parent≤1 if either is ternary. At a ternary output τ_parent=0. These are inequalities, not assumptions that a chosen minimal witness lifts through arbitrary sums.

## 2. Value-dependent local price
Put P(T)=δ(T)−ετ(T). Define q(n)=1−λ(n/(n−1)) and c=λ(6/5)=0.49786869856…. For n=5 set g(n)=c; for n≥7 set g(n)=q(n)−ε if n−1 is a power of three, and g(n)=q(n) otherwise.

Theorem. Every normalized optimal tree satisfies

    δ(T) ≥ ε τ(T) + Σ_{additive gates v of value n_v≥5} g(n_v).

The statement also applies to a formula minimizing cost among additive-root formulas of a specified value n≥7, with δ(T) defined by its actual leaf count rather than unrestricted C(n): all proper subtrees can be optimal and normalized without altering its root. This distinction is needed for the Q141 obligation.

Proof. At products P adds exactly. Canonical 2,3,4 have P=0; literal one P=1. At 5, every optimal split is 1+4 or 2+3. In both cases τ=1 and P=5−λ(5)−ε=c. At 1+b, b≥6, δ(T)−δ(b)=q(n); do not double-charge the literal leaf. If b is nonternary, τ(T)≤1≤τ(b), so P(T)−P(b)≥q(n). If b is ternary, τ(b)=0 and τ(T)≤1, so the difference is at least q(n)−ε. At a+b with a,b≥2 and n≥7, δ(T)−δ(a)−δ(b)=λ(ab/n). If at least one child is nonternary, τ(T)≤τ(a)+τ(b); thus P increases by at least λ(2(n−2)/n). This is at least q(n), since (2(n−2)/(n−1))^3≥3 for n≥7. If both are ternary, their product/sum ratio is at least 9/4 (3+3 is excluded). Hence the P-increment is at least λ(9/4)−ε≥λ(2)≥λ(2(n−2)/n)≥q(n). All statements remain valid if the sum output is ternary, where τ=0. Induction proves the result. For a root-specific optimum with n≥7, the same local last step holds with actual root cost and optimal proper subtrees; no zero-defect characterization of the nonoptimal root is required.

Stronger nonunit price. At every nonunit addition n≥5 the charge may be replaced by h(n)=λ(2(n−2)/n), including equality for 2+3. If both children are nonternary, an additional ε minoration is available because τ_parent≤min(τ_a,τ_b) and both child τ≥1. More generally use the exact increment λ(ab/n)+ε(τ_a+τ_b−τ_parent). At a unit addition use q(n)+ε(τ_b−τ_parent). The exact increments are valid for any normalized tree with the indicated small base cases, and sum to the total P after accounting for unpaired leaf slack. The g and h rules are safe lower prices, not independent quantities to add at the same node.

## 3. Sharp universal coefficient and rigidity
Let B5 count gates of value 5, and d=q(7)=0.57905801323…. The function q increases; for a power-of-three predecessor n≥10, q(n)−ε≥q(10)−ε>d. Consequently g(n)≥c for every counted gate, and g(n)≥d for every counted non-5 gate. Thus

    δ(T) ≥ ετ(T) + c B5 + d(B−B5).

In particular δ≥ετ+cB. The coefficient c is best possible with the τ coefficient fixed at ε, since n=5 attains equality (both displays). The non-5 coefficient d is also sharp, at 7=1+6 with τ=1. Equality in δ=ετ+cB for n>1 forces every noncanonical additive gate to have value 5; hence the normalized tree is an outer product of blocks of value 2,3,5, with the two possible optimal normalized displays of 5. Conversely each such product has the equality as a formula identity, if the full formula is optimal (not claiming all products of 2,3,5 are optimal). If n is coprime to 5 and a normalized optimal tree has a counted gate, at least one gate is non-5, yielding a strict gap of d−c. Near equality, the number of non-5 gates is bounded by (δ−ετ−cB)/(d−c). This is a concrete rigidity result in joint topology/size geometry, rather than just a limit on number of additions.

## 4. High gate budgets and finite frontier
For M≥7 let H count additive gates with value ≥M, U count those among H with both inputs >1. Define g_M=q(M)−ε, h_M=λ(2(M−2)/M). Then, using the maximum applicable price once per gate,

    δ ≥ ετ + c(B−H) + g_M(H−U) + h_M U.

For M=1024 all high prices exceed c. Root-specific actual g(n), h(n) or local prices may sharpen the same inequality by replacement. For pure k=141 with hypothetical cost ≤281 and an additive root (conditional on earlier pure equalities), δ≤141ε−1. Since τ≥1 and the root's predecessor 2^141−1 is not ternary, its price is q(2^141). Exact rational arithmetic gives B≤27, H≤15, U≤7. For Q141 and the residuals the following caps hold for a hypothetical cost at most the stated disallowed budget, after normalization (root additive for Q, arbitrary optimum for residuals):

| value | cost cap | B cap | H cap (M=1024) | U cap |
|---|---:|---:|---:|---:|
| 2^141 | 281 | 27 | 15 | 7 |
| Q | 274 | 23 | 13 | 6 |
| Q−1 | 273 | 22 | 12 | 5 |
| Q−2 | 272 | 20 | 11 | 5 |

The B caps use the additive-root price for 2^141 and Q. These are necessary caps, not an enumeration or an exclusion of any residual. In all four rows the target is nonternary. The table was checked by comparing rational powers: 3^δ=3^L/n³, 3^ε=9/8, 3^c=(6/5)^3, 3^q(n)=3((n−1)/n)^3, 3^h(n)=(2(n−2)/n)^3. In particular no large logarithm rounding is used for decisions.

## 5. Exact regression and integration
The companion Python script computes exact C(n) by full sum/factor recurrence through 1800, enumerates the possible (τ,π) pairs of normalized optimal trees, with π the minimum NONEMPTY ternary-link face size, and checks every local potential transition using Fraction. At products π=min(π_a+τ_b,τ_a+π_b); at sums π=min(π_a,π_b) and τ=0 for ternary output, else π. Leaves use (0,1). It checked 7607 normalized local transitions, 2633 distinct state pairs in total, with at most five per n; no exceptions. The 245 local additive equalities include both 5 displays, 7, and 3^j+1. This is regression evidence, not a substitute for the proof.

The earlier 13:40 theorem δ≥ε(τ+B_old) counts value-4 additive gates without normalization. This theorem is a sharpening in the normalized convention, NOT a claim that the same coefficient works when arbitrary 2+2 displays are retained. The asymptotic synthesis already has a retained-largest-child toll and bounded-defect forest; the new result instead charges ALL large additions together with a simultaneous ternary-link witness, including additions inside discarded branches. The existing gate-count envelope controls total numbers of plus and times gates; this ledger constrains the expensive subset of plus gates, so they may be combined if an independent count restriction is available. Do not treat these overlapping budgets as additive independent lower bounds.

Next: implement the resource vector (remaining exact price, B,H,U,τ) in a bounded-defect recursive query or template generator and benchmark against the current catalogue. At product split distribute the resources additively; at an addition apply the local price and the link recurrence. To exclude an arithmetic target need complete coverage, not merely these necessary inequalities. In particular a joint certificate relating hidden binary valuation to these refined prices is still missing; bounded defect alone does not bound hidden binary valuation (see order-defect synthesis). No novelty or literature priority claim, no code integration with v28, no independent large-certificate replay, and no improvement to C(Q±1) established here. Existing research files are preserved.

Source pointers (Drive): Extension through k = 140.md; homological-complexity-binary-rigidity-XXIX.md; Arithmetic Structure and Proofs — joint link and addition defect budget — 2026-12-13 13:40 CT; General Arithmetic Theory — sharp growth by gate count — 2026-12-13 13:10 CT; Asymptotic complexity and ternary digit rigidity — synthesis and proof audit; DAG-v10-to-v28-consolidated-audit-and-speedup-roadmap-2026-12-13.md; Integer Complexity Verification — exponent-141 residual screens — 2026-12-13 13:30 CT.
