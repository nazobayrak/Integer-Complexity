# An exact ternary digit-sum screen for integer complexity

For every positive integer n, let s(n) be its base-three digit sum and C(n) its ordinary integer complexity. Then
**s(n)·n^18 ≤ 3^(6C(n)).**
In particular a trial budget b is impossible if the left side exceeds 3^(6b). This is an all-input exact filter using only a digit sum and integer arithmetic. It is not an upper bound on complexity; passing the filter does not give an expression. No literature priority is claimed.

## Proof (canonical stronger coefficient)

The uniform bound is a consequence of the [sharp digit-sum theorem](../ternary-digit-sum-defect/README.md): delta(n) >= log_3(9/8) log_2 s(n). Indeed 9^6=531441>524288=2*8^6, so 6 log_3(9/8)>log_3 2 and hence 6 delta(n)>=log_3 s(n). Exponentiating gives exactly the integer screen above. Equality of the stronger coefficient at n=2 shows why the constant 6 in this integer screen is not the sharp real constant. The original direct induction is [preserved in Git](https://github.com/nazobayrak/Integer-Complexity/blob/c5cf3ee764ccb3f5178419fd2e9cab1edffb9580/integer-complexity/ternary-digit-sum-defect-bound/README.md); the matched benchmark below intentionally retains the original integer screen, rather than claiming to have rerun it with the stronger inequality. The later [cutoff-45 window bounds](../near-ternary-power-windows/README.md) also supersede the very conservative gap threshold below for the corresponding trial budgets.

## Exact comparison on matched budgets

Exhaustive integer complexity DP through 3500 labelled every (n,b) with 2≤n≤3500 and 1≤b<C(n). A separate exact three-residue magnitude recurrence through 35 supplies the modular baseline. Counts of excluded pairs: global integer-break maximum 67,162; modulus-3 maximum 69,493; digit-bound alone 67,803; union of modulus-3 and digit bounds 69,685. Thus there are 192 verified marginal exclusions beyond the three-residue maximum on these fixed inputs. The new filter rejected zero true optimum budgets. Example: n=75, b=12 has s=5 and is excluded by this inequality (exact C(75)=13), but not by the mod-3 maximum. A count comparison of two screens does not replace a matched solver timing. No k=141..200 dyadic trial budget 2k−1 was excluded by this filter alone; it does not advance the exact dyadic frontier.

## Larger gaps: superseded quantitative bounds

The [canonical sharp digit-sum theorem](../ternary-digit-sum-defect/README.md#powers-differences) gives the borrow-free complement identity and the stronger logarithmic lower bound for G_k=3^k−2^k. The [adaptive cutoff theorem](../adaptive-digit-expansion-bound/README.md#adaptive-asymptotic-bound) strengthens the logarithmic coefficient to 1 in base-two logarithms, with an O(log log log k) error. For explicit all-tail thresholds use the [cutoff-45 window table](../near-ternary-power-windows/README.md): in particular C(G_k)≥3k+3 for k≥16, superseding this note's earlier conservative k≥750,000 threshold. The weaker derivation and its exact integer estimates remain available in the [prior version](https://github.com/nazobayrak/Integer-Complexity/blob/aeeeba6964b8f752d0a4822ff92e4e3fcb3085bc/integer-complexity/ternary-digit-sum-defect-bound/README.md) via Git history (see also the pinned original direct proof above).

The historical replay in this directory still tests the original integer screen: it alone excludes b=3k, but not b=3k+2 for any of the 195 sampled exponents 6≤k≤200. These observations must not be reported as performance of the stronger later screens. None of these gap bounds is a pure-power-of-two certificate.

Replay: `node replay.js | cmp - results.json`. These tests support the stated finite applicability comparison; the induction and digit-complement argument establish the unbounded statements independently.
