# An exact 2.28-defect inverse without full factorization

This specialization starts with [Altman–Zelinsky, Theorem 5.1](https://arxiv.org/pdf/1207.4841#page=14), which gives costed families for ordinary integer complexity below strict 12δ(2). [Altman's Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28) gives general finite efficient covers for fixed defect bounds. The result here is a concrete inversion and benchmark in one narrow window, not a replacement for the general theorem or a claim of a new asymptotic complexity class.

## Exact algorithm

The [pinned strict-2.28 reduction](https://github.com/nazobayrak/Integer-Complexity/blob/371a6c8878b5b69620cd7a8aeb6ed2bfe72c813c/dyadic-certificates/IC-141-Rminus1-defect-228/README.md) separates optimal expressions into zero, one, or two additive product blocks larger than 8192. For one large block n=W(F), F=y+a with a=1 or 2; for two large blocks choose one F and W=n/F. In either case a nonempty W has defect strictly below 1.281, which is inside the published catalogue, and the remaining checked low-defect quantity is y or F respectively. Previously the reduction enumerated every divisor W of n.

1. Write n=3^e q with 3 not dividing q. From the published families enumerate the finite constant rays and the ternary-free coefficients z=2^a(1+2^b 3^j) for a+b≤2, j≥1, stopping at z>q. The j=0 cases with nonzero b reduce to the already enumerated 3-free rays 1, 2, or 5. Keep candidate costs c with c−3log₃ z<1.281. For each z dividing q and each 0≤r≤e, propose W=z3^r at cost c+3r, using zero cost for empty W=1. This is exact for all the needed W: any W below the defect ceiling has an efficient catalogue representation, and every proposed W has a genuine expression. No stability assumption is used.
2. If all multiplicative blocks are small, n must be 8192-smooth. Let P be the product of all primes ≤8192; repeatedly divide the remainder by gcd(remainder,P). If a remainder greater than one becomes coprime to P, this branch is impossible, without factoring the remaining cofactor. If the remainder becomes one, factor only over the bounded small primes and use the complete divisor DAG with the exact small DP.
3. Take the least genuine candidate cost. For a trial t with t−3log₃ n<57/25, a candidate passes iff C(n)≤t, by completeness of the block reduction. Absence of a witness outside the strict trial window is not an exclusion. The code shares an exact cached threshold for 1.281 between both implementations, converting 3^(1000k−1281)<x^3000 into an integer cutoff by binary search; both adjacent boundary values are checked for k=2 through 130.

## Matched non-dyadic experiment

The product corpus is built from a·3^j+d (a∈{1,2,4}, d∈{1,2,5,7}, 8≤j≤17), small-factor shifts, pairs, and a triple control family. The reference factors the bounded seed values by exact trial division and combines their certified prime multisets, independently of the inversion. Both methods check every target on the same input list and agree on the entire candidate-cost vector.

* **4,738 distinct targets**, 2,340 divisible by 3; **14,214** trials at the exact integral logarithmic lower bound and the next two capacities.
* The strict published window tests 6,937 trials and rejects 6,817. The 2.28 window tests 11,675 and rejects 9,895, including every earlier rejection: **3,078 additional exclusions**. In-window passes certify an expression at trial. These are corpus results, not a count for all integers.
* Independent ordinary DP agrees on **1,951** controls through 10,000 whose true defect is below 2.28, including 228 above 8192. A further 489 distinct values constructed as products of two large low-defect factors have their witnessed budgets matched or improved.
* In nine same-host alternating Node 24 query passes the medians were **1.69 s** with known complete divisor lists and **1.21 s** with the inversion. Setup shared by the benchmark, including corpus creation, pre-factored reference lists and inverse coefficients, was 5.45 s; exact threshold prewarming is separate. Peak RSS was 206,032 KiB for the combined program, not an isolated per-method comparison. Timing is scope-specific and excludes factorization from the reference query time. The reference considered 574,082 divisor options; the inverse used 716,486 ternary-free divisibility checks but only 65,541 grouped candidate tests.

Copy the [pinned base replay](https://github.com/nazobayrak/Integer-Complexity/blob/371a6c8878b5b69620cd7a8aeb6ed2bfe72c813c/dyadic-certificates/IC-141-Rminus1-defect-228/replay.cjs) into source.cjs and run:

    node replay.cjs source.cjs > reproduced.json
    node -e 'const assert=require("node:assert/strict");const a=require("./results.json"),b=require("./reproduced.json");delete a.timing;delete b.timing;assert.deepEqual(a,b)'

The dyadic trial 2k−1 has defect kδ(2)−1, so this window applies directly only through k=30: exact power comparisons put k=30 below and k=31 above, and δ(2)>0. It can apply to near-growth descendants when they enter the certified window; this experiment supplies no bound for a new dyadic exponent.
