# Exact minima in thirteen windows below powers of three

For L=2^j, 0≤j≤12, and every integer k≥L,
    
    min { C(3^k−d) : 1≤d≤3^(k−L) } = 3k+j−1.

The endpoint d=3^(k−L) attains the minimum. No uniqueness, priority, or larger-j claim is made. Subtraction describes the target; formulas only use ones, addition and multiplication.

## One upper witness and a uniform lower bound

At L=2^j, factor 3^L−1 as 2 times the product of (1+3^(2^i)) for 0≤i<j. The displayed positive formula uses exactly 2 + j + 3(2^j−1) ones. A factor of 3^(k−L) adds 3(k−L), with no cost when k=L. This realizes the stated endpoint cost.

For every offset in the window, the first L ternary digits of 3^k−d are twos: subtract d−1 from the string of k twos by digitwise complement, with d−1<3^(k−L). Thus the digit sum is at least 2L. Also the ratio of the target to 3^k is at least 1−3^(−L). At trial 3k+j−2, ordinary growth alone rules out j=0 and j=1; the trial defect is strictly below 0.1 at j=2 and below j−2+0.01 at 3≤j≤12. The exact comparisons are 3·80^30>81^30 and 3·728^300>729^300.

Use the [pinned cutoff-45 normalization and charge proof](https://github.com/nazobayrak/Integer-Complexity/blob/61085e81f111cb7c2dd47034236f7f0437948c9f/integer-complexity/near-ternary-power-windows/README.md). Each residual addition lowers available defect by at least the proven cutoff charge, and an expansion with A additions has at most 2^A terms. Each coefficient uses a subtuple of the nonternary atoms; that subtuple retains at most the original charge, so it is itself enumerated with at least the original allowance for A. Ternary powers do not increase digit sums, and carries cannot increase them. The checker rounds every charge **down** to a certified rational multiple of 1/10000 before enumerating, so it only broadens the possible atom tuples. It returns digit ceilings 1, 8, 16, 32, 80, 160, 320, 640, 1280, 2560 and 5120 for j=2 through 12, each strictly below 2L. Thus the cheaper trial is impossible throughout the window. [Altman's bounded-defect covers](https://arxiv.org/abs/1603.06122) explain why fixed-defect digit ceilings are natural; they do not supply the numerical ceilings used here.

## Solver controls

The replay confirms all 13 exact flips from an impossible budget to a constructive witness, using k=max(200,L). In particular C(3^200−3^72)=606 (605 is impossible), and C(3^4096−1)=12299. At k=200 the four widths 16,32,64,128 give costs 603,604,605,606. These even, often 3-divisible targets are useful large controls alongside odd inputs. Neither the bound on C(3^200−2^200) nor the dyadic endpoint changes.

    node replay.js | cmp - results.json
