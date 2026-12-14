# Exact inversion of the published strict 12δ(2) catalogue

This is a controlled application of [Altman–Zelinsky, Theorem 5.1](https://arxiv.org/pdf/1207.4841#page=14), not a new low-defect classification. For trial budget k, restrict to k−3log₃n < 12δ(2). Then C(n)≤k if and only if a family in the theorem represents n with the indicated cost at most k. The forward implication uses the strict threshold at the optimum; the reverse has the explicit family cost. If a trial is outside the threshold, this checker does not reject on catalogue absence.

The threshold test is exactly 2^36·3^(k−24)<n³, moving a negative power to the opposite side. Strip the full power of three from n. The constant families then use a finite map of ternary-free coefficients. The additive family has ternary-free part 2^a(2^b3^l+1) for a+b≤2, b and l not both zero; test its six coefficient pairs by exact division and subtraction, then verify the remaining power of three. This inversion never uses subtraction as an allowed formula operation. The table includes 1 separately and pure nontrivial ternary powers have cost 3j. Duplicate descriptions are resolved by minimum cost.

## Matched tests

The non-dyadic corpus has 22,644 distinct positive numbers (w·3^j+d)·3^r with 6≤j≤60, 1≤w≤12, 1≤d≤25 coprime to 3, and r in {0,1,3}. Test the first three capacity budgets beginning at the exact growth lower bound for every target. There are 67,932 matched trials; 22,644 lie inside the wider strict defect window. Of the latter, 1,011 have a witnessed cost within trial, and 21,633 are rejected, **4,872 more** than the strict 26/25 subwindow with the same recognizer. Independently compute exact ordinary DP through 3,000: the complete 217-element low-defect subset has matching predicted costs, and no outside value is returned inside the window. All rejection lists are hashed by exact target:budget ID.

This is valuable when a recursive child budget is near its growth lower bound; it does not replace a general solver for high-defect large powers of two, and no dyadic exclusion was measured. No runtime claim. Run `node replay.js | cmp - results.json`.
