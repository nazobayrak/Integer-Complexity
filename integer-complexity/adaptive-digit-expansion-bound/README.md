# Adaptive digit expansion for small defect

**For G_k=3^k−2^k, this certifies C(G_k)≥3k+3 for k≥16, ≥3k+4 for k≥52, ≥3k+5 for k≥145, and ≥3k+6 for k≥494. In particular C(G_200)≥605.** The thresholds are sufficient, not necessarily minimal. No assertion of exact cost or improvement to C(2^k) is made.

## Published baseline and new comparison

[Altman, Integer Complexity: Representing Numbers of Bounded Defect, Theorems 1.5 and 4.9](https://arxiv.org/pdf/1603.06122#page=3) gives a finite cover by nonnegative low-defect polynomials evaluated at powers of 3. For each fixed defect ceiling, one can consequently bound the digit sum independently of magnitude by the maximum sum of the coefficient digit sums over its cover. That observation by itself does not give an explicit numerical cap as a function of the defect, without the catalogue being constructed. We instead use a different exact screen and compare it on matched ordinary-input budgets against the [S37 charged expansion](https://github.com/nazobayrak/Integer-Complexity/blob/fd7798c2a873ea40908f2ecef3a1599059e3037d/research-tracks/ic-s37/README.md). No novelty claim.

## Cutoff-seven charge

Take an optimal formula and collapse subtrees of value ≤7 into atoms, with 4 expanded as 2·2 and 6 as 2·3, at their genuine minimum costs. The atoms besides literal 1 have values 2,3,5,7 and costs 2,3,5,6. Defects add across multiplication. For a remaining addition 1+y, y≥7, charge at least q=1−3log_3(8/7)>1/2 (count the literal's cost in this charge, not separately). For x+y>7 with x,y≥2, the charge in addition to both child defects is 3log_3(xy/(x+y))≥3log_3(3/2)>1≥q, since for fixed sum s≥8, xy≥2(s−2). No multiplication by 1 occurs in an optimal expression. Thus D=δ(n)≥uδ(2)+vδ(5)+wδ(7)+Aq, where A is the count of remaining additions and u,v,w are nonternary atom counts. All three positive atom defects exceed 1/10.

Distributive expansion has at most 2^A terms (positive sums combine term counts, products multiply them). Multiplying a term by a power of 3 preserves its ternary digit sum; carrying can only lower the sum. Define M(u,v,w) as the exact largest digit sum of a coefficient 2^i5^j7^l over 0≤i≤u, 0≤j≤v, 0≤l≤w. Then s_3(n)≤M(u,v,w)·2^A. Given a trial budget b, for each atom count tuple take the smallest nonnegative A making this last inequality hold. This choice minimizes the charge; if none fits the other inequality, b is excluded. The checker compares integer powers only, including when b−2u−5v−6w−A is negative. For example the cutoff-seven inequality is equivalent to `3^(b−2u−5v−6w−A)·(2^u5^v7^w)^3·8^(3A) ≥ n^3·7^(3A)`, by multiplying through if the power of 3 is fractional.

## Matched benchmark on non-dyadic integers

As in the predecessor homogeneous corpus, exact unrestricted DP labels all n=2..3500 (including nondyadic targets); all 4,411 remaining impossible budgets after modulus-3 magnitude and [the preceding simple digit bound](https://github.com/nazobayrak/Integer-Complexity/blob/cf145283f91aa2d636b9f5a2928210d05c08c9a0/integer-complexity/ternary-digit-sum-defect-bound/README.md) are given to each screen. No algorithm reaches for an unproved horizon. S37's original (1+2u) majorant excluded 50; S37 with exact max ternary digit sum of (2^i) for (i≤u) excluded 433; cutoff seven excluded 743, including 310 not caught by the latter. Number of charged tuple checks: 6,324 / 8,165 / 33,994 respectively. No true optimal budget was rejected in any mode. The extra pruning costs extra tuple work; no wall-clock speedup is claimed. Dyadic finite rows were included in the same all-integer dataset, but this does not act as a new certificate near k=141 or 200.

## Gap thresholds and exact infinite tails

For k≥16 the trial defect at budget 3k+e is strictly below e+0.01 by the exact inequality `(3^16−2^16)^300 > 3^4799` and monotonicity of G_k/3^k. Enumerate all nonnegative tuples under the rational defect bound e+0.01 using the integer charge inequality raised to the 100th power. The safe outer bounds u+v+w≤10e, A≤2e follow from all atom defects >1/10 and q>1/2. Compute the maximum M·2^A. The borrow-free digit complement identity gives s_3(G_k)≥8k/11−2 because 2^11<3^7, so the calculated cap rules out all k after a finite threshold. The replay fills the finite bridge using exact input digit sums and the same charge screen.

| Trial cost | Digit sum cap | All k from this analytic cutoff | All k from this cutoff after finite replay |
|---:|---:|---:|---:|
| 3k+2 | 20 | 31 | 16 |
| 3k+3 | 64 | 91 | 52 |
| 3k+4 | 192 | 267 | 145 |
| 3k+5 | 640 | 883 | 494 |

In particular the trial budget 604 for G_200 is excluded. The test does not exclude 605.

## Adaptive asymptotic bound

More generally collapse all subtrees of value ≤M into exact-cost atoms, with M≥7. The same charge is now q_M=1−3log_3(1+1/M), since residual nonunit additions have charge ≥3log_3(2(M−1)/(M+1))≥1. Every atom of positive defect has defect ≥δ(2)>1/10: this follows, for example, by S37's cost-preserving normalization of 2, 3 and 4, its positive additive charge exceeding δ(2), and additivity at products. Zero-defect atoms are powers of 3 (the equality cases in the ordinary growth bound).

Let a count positive-defect atoms. A monomial after removing ternary powers has value at most M^a, hence digit sum ≤2+2a log_3 M. Choose M=max(7,ceil D). Since q_M≥1−3/M and D≤M, we get A≤D+6−a/10. Moreover (a2^{-a/10}≤10): with j=floor(a/10), bound by 10(j+1)/2^j≤10. Therefore
`s_3(n) ≤ 64(2+20log_3(max(7,ceil δ(n))))·2^δ(n)`.
Combining with linear digit sum in the gap gives **C(G_k) ≥ 3k + log_2 k − O(log log log k)** as k tends to infinity. For inversion, if δ≥log_2 k the claim holds already; otherwise the factor logarithmic in δ is O(log log k), which costs only O(log log log k) after taking log base 2. The difference between 3log_3(G_k) and 3k tends to zero. The coefficient 1 is a proved lower-bound coefficient, not claimed optimal.

Run `node replay.js | cmp - results.json`; all comparisons in the quantitative screen are exact. Timings and proof priority are not claimed. No Drive changes.
