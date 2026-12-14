# Uniform complexity bounds below ternary powers

Let C be ordinary integer complexity in the literal-one, addition-and-multiplication model. Set G_k=3^k−2^k; subtraction specifies the target and is not a gate.

**For every k≥161 and every integer 1≤d≤3^(k−161), C(3^k−d)≥3k+7. For G_k, the same last lower bound holds for every k≥246.** These are lower bounds, not optimal-cost claims. They do not change the separately certified C(G_200)≥608 or give a new pure-dyadic exponent.

## Numerical screen and proof

[Altman, Integer Complexity: Representing Numbers of Bounded Defect, Theorems 1.5 and 4.9](https://arxiv.org/pdf/1603.06122) covers bounded-defect numbers by finitely many low-defect polynomial evaluations at powers of three. In particular their ternary digit sums are bounded at each fixed defect ceiling. The numerical screen here independently quantifies that point for five ceilings with a matched cutoff comparison. It requires no polynomial-catalogue construction. It extends the [cutoff-seven screen](https://github.com/nazobayrak/Integer-Complexity/blob/96d3663001e0caebeefa0e720fe8ad7685364a7c/integer-complexity/adaptive-digit-expansion-bound/README.md), not a priority claim.

For M=7,16,45 use exact C(n) for 1≤n≤M from the root recurrence over unordered pairs. Normalize every maximal subtree of value ≤M by splitting each cost-preserving proper product recursively. Otherwise it remains an atom, with its full minimum cost. The recurrence checks that each nonunit indecomposable atom through M=45 is prime; the calculations just need the exact atom values/costs. Optimal subexpressions are optimal and omit multiplication by 1. Ignore the zero-defect atom 3; an isolated 1 lies outside the stated near-power range, and other units are counted in their parent additions. At a residual unit addition we pay at least q_M=1−3 log_3(1+1/M). At a nonunit addition with sum s>M, xy≥2(s−2), hence its charge 3 log_3(xy/s)≥3 log_3(2(M−1)/(M+1))>q_M. All positive atom defects are checked by 3^C(p)>p³.

A cost-labelled tuple of nonternary counts c_p and residual addition count A has charge lower bound sum c_p(C(p)−3 log_3 p)+A q_M. If the allowed defect is e+0.01, the exact integer comparison is

    3^(100e+1) (prod p^c_p)^(300) (M+1)^(300A)
      >= 3^(100(sum c_p C(p)+A)) M^(300A).

Increasing one count strictly increases the charge, justifying the count-loop breaks; q_M>1/2 so A≤2e. Expansion uses at most 2^A monomials, each with ternary digit sum bounded by the largest s_3(prod p^j_p) for 0≤j_p≤c_p. Multiplication by a power of 3 preserves this sum, and carrying only decreases the total. Maximizing that bound over affordable tuples gives B in the table:

| e | B at M=7 | B at M=16 | B at M=45 | Uniform L for M=45 | First all-tail gap k checked by M=45 |
|---:|---:|---:|---:|---:|---:|
| 2 | 20 | 16 | 16 | 9 | 16 |
| 3 | 64 | 40 | 32 | 17 | 23 |
| 4 | 192 | 80 | 80 | 41 | 61 |
| 5 | 640 | 256 | 160 | 81 | 119 |
| 6 | 1536 | 512 | 320 | 161 | 246 |

## Passing from a ceiling to a uniform window

When k≥L and 1≤d≤3^(k−L), the borrow-free complement of d−1 in the k-digit string of twos is 3^k−d. Thus s_3(3^k−d)≥2L. For L≥6 the target ratio to 3^k is at least 728/729, and 3·728^300>729^300 checks that the defect at the trial cost 3k+e is <e+0.01. Therefore 2L>B rules out the trial. This transfers to arbitrary offsets in each window; neither the identity of d nor an assumption about an optimal subtraction is needed.

For G_k and k≥16, use 3·(3^16−2^16)^300>3^4800 and monotonicity of G_k/3^k to bound the trial defect. Because 2^11<3^7, the complement identity gives s_3(G_k)≥8k/11−2. This gives an analytic tail after floor(11(B+2)/8)+1, with an exact finite descent in the replay. In the matched 485 gap inputs k=16..500 at trial excess e=6, M=7 excludes none, M=16 excludes 127, and M=45 excludes 266. These are exclusions at a trial budget, not exact values or a timing improvement.

## Separate negative control: parity of singleton factors

At the top product of a normalized formula, flatten the factors. If a factor rooted at plus contains m additions it contributes at most 2^(m−1)+1 monomials by splitting m−1 across its children. A singleton factor containing no atom 2 is necessarily even for the tested atom alphabets: both children are products of odd atoms (including possible 1). Thus the number of singleton factors is at most c_2+v_2(n), including for even n. This refines the formal monomial bound, but it removed no extra trial budgets in a matched control using the cutoff-seven screen: 4,411 already-screened impossible small budgets (n≤3500), 4,500 trials for offsets 1–20 with k=16..90, and 225 G_k trials in that same exponent range. All 3,499 exact small optima remain accepted. The control intentionally omits the stronger per-component arithmetic conditions of the separate 608 gap certificate. It supplies no practical reason to prioritize the singleton cap in the tested regime.

Run `node replay.js | cmp - results.json` and `node valuation-control.js | cmp - valuation-control-results.json`. Uses exact integer arithmetic and bound-only comparisons; a pass is not a construction. No shared index or Drive changes.
